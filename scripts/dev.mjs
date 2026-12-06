// Dev preview: serves a mock DeepSeek Harness Settings window (dev/index.html) with the real client module and
// the real host routes, reading this computer's ~/.dsh/sessions. Needs Node.js with zstd (22.15+).
//   node scripts/dev.mjs [port]
import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'
import { homedir } from 'node:os'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { ProfileStore } from '../lib/profile.js'
import { RateSource } from '../lib/rates.js'
import { handlers } from '../lib/routes.js'
import { SessionSource } from '../lib/sources.js'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const port = Number(process.argv[2] || process.env.PORT || 4318)
const dataDir = process.env.DSHD_DATA_DIR || join(ROOT, '.dev-data') // never touches the real ~/.dsh/dashboard
const source = new SessionSource({ sessionsDir: process.env.DSH_SESSIONS || join(homedir(), '.dsh', 'sessions'), cacheFile: join(dataDir, 'summaries.json') })
const routes = handlers({ source, profile: new ProfileStore(join(dataDir, 'profile.json')), rates: new RateSource({ file: join(dataDir, 'rates.json') }) })
const STATIC = { '/': ['dev/index.html', 'text/html'], '/lib/client.js': ['lib/client.js', 'text/javascript'] }

createServer(async (req, res) => {
  try {
    const url = new URL(req.url, `http://${req.headers.host}`)
    const route = routes.find(r => r.path === url.pathname && r.methods.includes(req.method))
    if (route) {
      const chunks = []
      for await (const c of req) chunks.push(c)
      const request = new Request(url, { method: req.method, headers: req.headers, body: req.method === 'GET' ? undefined : Buffer.concat(chunks) })
      const response = await route.handle(request)
      res.writeHead(response.status, Object.fromEntries(response.headers))
      res.end(Buffer.from(await response.arrayBuffer()))
      return
    }
    const file = STATIC[url.pathname]
    if (!file) { res.writeHead(404).end('not found'); return }
    res.writeHead(200, { 'content-type': `${file[1]}; charset=utf-8`, 'cache-control': 'no-store' })
    res.end(await readFile(join(ROOT, file[0])))
  } catch (error) {
    res.writeHead(500).end(String(error?.stack ?? error))
  }
}).listen(port, '127.0.0.1', () => console.log(`dsh-dashboard dev preview: http://localhost:${port}`))
