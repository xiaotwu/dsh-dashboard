// Where session logs come from: the host's sessionQuery service when it is mounted, otherwise the session
// files under ~/.dsh/sessions. Each session's summary is cached by its log file's modification time, so a
// refresh only re-reads sessions that changed.
import { readFile, readdir, stat, mkdir, writeFile, rename } from 'node:fs/promises'
import { join, dirname } from 'node:path'
import * as zlib from 'node:zlib'
import { summarizeSession } from './stats.js'

const LOG_NAMES = ['session.v4.jsonl.zstd', 'session.v4.jsonl']
const ZSTD_MAGIC = Buffer.from([0x28, 0xb5, 0x2f, 0xfd])
const CACHE_VERSION = 4

/** Decode a session log: concatenated zstd frames (appends) or plain JSONL. */
export function decodeLog(buf) {
  let text
  if (buf.subarray(0, 4).equals(ZSTD_MAGIC)) {
    if (typeof zlib.zstdDecompressSync !== 'function') throw new Error('zstd is not available in this Node.js')
    const parts = []
    let start = 0
    // Frames are appended one after another; split at each frame magic and decode in order. A magic sequence
    // inside compressed data fails to decode on its own, so it is merged with the following piece.
    let i = buf.indexOf(ZSTD_MAGIC, 4)
    while (start < buf.length) {
      const end = i < 0 ? buf.length : i
      try { parts.push(zlib.zstdDecompressSync(buf.subarray(start, end)).toString('utf8')); start = end }
      catch (error) {
        // The last frame may still be being written: keep what decoded so far.
        if (i < 0) { if (parts.length) break; throw error }
      }
      if (i < 0) break
      i = buf.indexOf(ZSTD_MAGIC, i + 4)
    }
    text = parts.join('')
  } else {
    text = buf.toString('utf8')
  }
  const events = []
  for (const line of text.split('\n')) {
    if (!line.trim()) continue
    try { events.push(JSON.parse(line)) } catch { /* a torn last line while the session is being written */ }
  }
  return events
}

/** Every session log file under the sessions folder: session id (the folder name, `session-<uuid>`) → { path, mtimeMs, size }. */
export async function indexSessionFiles(root) {
  const out = new Map()
  let workspaces = []
  try { workspaces = await readdir(root, { withFileTypes: true }) } catch { return out }
  for (const ws of workspaces) {
    if (!ws.isDirectory()) continue
    let entries = []
    try { entries = await readdir(join(root, ws.name), { withFileTypes: true }) } catch { continue }
    for (const entry of entries) {
      if (!entry.isDirectory() || !entry.name.startsWith('session-')) continue
      for (const name of LOG_NAMES) {
        const path = join(root, ws.name, entry.name, name)
        try {
          const st = await stat(path)
          out.set(entry.name, { path, mtimeMs: st.mtimeMs, size: st.size })
          break
        } catch { /* try the next format */ }
      }
    }
  }
  return out
}

/** Header and own events of a session file (inherited seed events skipped). */
export function splitFileEvents(events) {
  const header = events.find(e => e?.type === 'session') ?? {}
  let inherited = 0
  if (header.isSeeded) {
    const end = events.findIndex(e => e?.type === 'session/end-seed')
    if (end >= 0) inherited = end + 1
  }
  return { header, events, inherited }
}

async function pool(items, limit, fn) {
  const results = new Array(items.length)
  let next = 0
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, async () => {
    while (next < items.length) { const i = next++; results[i] = await fn(items[i], i) }
  }))
  return results
}

export class SessionSource {
  /**
   * @param {{ sessionsDir: string, cacheFile?: string, sessionQuery?: () => any, log?: any }} opts
   */
  constructor({ sessionsDir, cacheFile, sessionQuery, log }) {
    this.sessionsDir = sessionsDir
    this.cacheFile = cacheFile
    this.sessionQuery = sessionQuery ?? (() => undefined)
    this.log = log ?? console
    this.cache = null
    this.running = null
  }

  async loadCache() {
    if (this.cache) return this.cache
    this.cache = new Map()
    if (!this.cacheFile) return this.cache
    try {
      const raw = JSON.parse(await readFile(this.cacheFile, 'utf8'))
      if (raw?.version === CACHE_VERSION) for (const [id, v] of Object.entries(raw.sessions ?? {})) this.cache.set(id, v)
    } catch { /* first run */ }
    return this.cache
  }

  async saveCache() {
    if (!this.cacheFile) return
    try {
      await mkdir(dirname(this.cacheFile), { recursive: true })
      const tmp = `${this.cacheFile}.${process.pid}.tmp`
      await writeFile(tmp, JSON.stringify({ version: CACHE_VERSION, sessions: Object.fromEntries(this.cache) }))
      await rename(tmp, this.cacheFile)
    } catch (error) { this.log.debug?.('dashboard: cache not saved', error) }
  }

  /** Summaries of every session; concurrent callers share one pass. */
  summaries() {
    this.running ??= this._summaries().finally(() => { this.running = null })
    return this.running
  }

  async _summaries() {
    const cache = await this.loadCache()
    const files = await indexSessionFiles(this.sessionsDir)
    const query = this.sessionQuery()
    /** @type {{ id: string, live?: boolean, header?: any }[]} */
    let listed
    if (query?.listSessions) {
      try { listed = (await query.listSessions()).map(r => ({ id: String(r.header?.id), live: r.live, header: r.header })) }
      catch (error) { this.log.warn?.('dashboard: sessionQuery.listSessions failed; reading files', error) }
    }
    listed ??= [...files.keys()].map(id => ({ id }))

    const seen = new Set()
    let changed = false
    const out = await pool(listed, 4, async ({ id }) => {
      seen.add(id)
      const file = files.get(id)
      const stamp = file ? `${file.mtimeMs}:${file.size}` : null
      const hit = cache.get(id)
      // The log file's size and mtime change on every append, so a matching stamp means nothing new was written.
      if (hit && stamp && hit.stamp === stamp) return hit.summary
      try {
        // The durable log is the source of truth: read it directly when it exists (cheap to cache by its
        // stamp); ask sessionQuery only for sessions that have no file here, or if the file can't be read.
        let summary
        if (file) {
          try {
            const { header, events, inherited } = splitFileEvents(decodeLog(await readFile(file.path)))
            summary = summarizeSession({ ...header, id }, events, inherited)
          } catch (error) {
            if (!query?.readSession) throw error
            this.log.debug?.(`dashboard: reading ${id} through sessionQuery`, error?.message ?? error)
          }
        }
        if (!summary && query?.readSession) {
          const r = await query.readSession(id)
          summary = summarizeSession(r.session ?? { id }, r.events ?? [], r.inheritedEventCount ?? 0)
        }
        if (!summary) return hit?.summary ?? null
        if (stamp) { cache.set(id, { stamp, summary }); changed = true }
        return summary
      } catch (error) {
        this.log.warn?.(`dashboard: could not read session ${id}`, error?.message ?? error)
        return hit?.summary ?? null
      }
    })
    for (const id of [...cache.keys()]) if (!seen.has(id)) { cache.delete(id); changed = true }
    if (changed) await this.saveCache()
    return out.filter(Boolean)
  }
}
