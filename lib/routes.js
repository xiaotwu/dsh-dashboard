// HTTP handlers behind Settings → Profile. Shared by the host plugin (connection.fetch routes) and the dev server.
import { aggregate } from './stats.js'

export function json(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' },
  })
}

/**
 * @param {{ source: import('./sources.js').SessionSource, profile: import('./profile.js').ProfileStore, rates?: import('./rates.js').RateSource, log?: any }} deps
 * @returns {{ path: string, methods: string[], handle: (request: Request) => Promise<Response> }[]}
 */
export function handlers({ source, profile, rates, log = console }) {
  const wrap = fn => async request => {
    try { return json({ ok: true, ...(await fn(request)) }) } catch (error) {
      log.debug?.('dashboard: request failed', error)
      return json({ ok: false, error: error instanceof Error ? error.message : String(error) }, 400)
    }
  }
  return [
    {
      path: '/api/dashboard/stats', methods: ['GET'],
      handle: wrap(async () => ({ stats: aggregate(await source.summaries()) })),
    },
    {
      path: '/api/dashboard/rates', methods: ['GET'],
      handle: wrap(async () => ({ rates: rates ? await rates.get() : null })),
    },
    {
      path: '/api/dashboard/profile', methods: ['GET', 'POST'],
      handle: wrap(async request => {
        if (request.method === 'POST') {
          let patch = {}
          try { patch = await request.json() } catch { throw new Error('Invalid request body') }
          return { profile: await profile.update(patch) }
        }
        return { profile: await profile.get() }
      }),
    },
  ]
}
