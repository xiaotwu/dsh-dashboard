// DeepSeek Harness Dashboard — host plugin.
// Serves Settings → Profile: usage figures folded from every session's log, and the user's profile overrides.
import { homedir } from 'node:os'
import { join } from 'node:path'
import { ProfileStore } from './profile.js'
import { RateSource } from './rates.js'
import { handlers } from './routes.js'
import { SessionSource } from './sources.js'

export const name = 'dsh-dashboard'
export const inject = []

export const DEFAULTS = {
  dataDir: join(homedir(), '.dsh', 'dashboard'),
  /** Keyless exchange-rate endpoint (USD base) for showing balances in other currencies; set to '' to use built-in rates only. */
  ratesUrl: 'https://open.er-api.com/v6/latest/USD',
  /** Where DeepSeek Harness keeps session logs; read only when sessionQuery is not mounted, and for change stamps. */
  sessionsDir: join(homedir(), '.dsh', 'sessions'),
}

/**
 * @param {import('@deepseek-ai/cordis').Context} ctx
 * @param {Partial<typeof DEFAULTS>} userConfig
 */
export function apply(ctx, userConfig = {}) {
  const config = { ...DEFAULTS, ...userConfig }
  const log = typeof ctx.logger === 'function' ? ctx.logger('dashboard') : (ctx.logger ?? console)

  // sessionQuery is optional: compositions without it fall back to reading the session files.
  let sessionQuery
  if (typeof ctx.inject === 'function') {
    try {
      ctx.inject(['sessionQuery'], (scope) => {
        sessionQuery = scope.sessionQuery
        scope.effect?.(() => () => { sessionQuery = undefined }, 'dsh-dashboard: sessionQuery')
      })
    } catch (error) { log.debug?.('dashboard: sessionQuery unavailable', error) }
  }

  const source = new SessionSource({
    sessionsDir: config.sessionsDir,
    cacheFile: join(config.dataDir, 'summaries.json'),
    sessionQuery: () => sessionQuery ?? ctx.get?.('sessionQuery'),
    log,
  })
  const profile = new ProfileStore(join(config.dataDir, 'profile.json'))
  const rates = new RateSource({ file: join(config.dataDir, 'rates.json'), url: config.ratesUrl || 'data:,', log })

  const mount = (connection) => {
    try {
      for (const h of handlers({ source, profile, rates, log })) {
        connection.fetch.register({ path: h.path, methods: h.methods, requestBody: 'buffered', fetch: h.handle })
      }
    } catch (error) { log.warn?.('dashboard: settings routes unavailable', error) }
  }
  if (typeof ctx.inject === 'function') ctx.inject(['connection'], (scope) => mount(scope.connection))
  else if (ctx.get?.('connection')?.fetch?.register) mount(ctx.get('connection'))
}
