// The user's own profile overrides: nickname, handle, bio, avatar and showcase sites.
// Kept in ~/.dsh/dashboard/profile.json so the desktop app and every browser client see the same profile.
import { readFile, writeFile, mkdir, rename } from 'node:fs/promises'
import { dirname } from 'node:path'

export const MAX_AVATAR_BYTES = 400_000
const AVATAR = /^data:image\/(png|jpeg|webp|gif);base64,[A-Za-z0-9+/=]+$/

const clean = (v, max) => (typeof v === 'string' ? v.replace(/[\u0000-\u001f]/g, ' ').trim().slice(0, max) : undefined)

/** Validate a profile patch from the settings page; unknown fields are dropped. */
export function sanitize(patch) {
  const out = {}
  if (!patch || typeof patch !== 'object') return out
  if ('name' in patch) out.name = clean(patch.name, 32) || null
  if ('handle' in patch) {
    const h = clean(patch.handle, 24)?.replace(/^@/, '')
    if (h && !/^[A-Za-z0-9_.-]+$/.test(h)) throw new Error('A handle may use letters, digits, _ . and - only')
    out.handle = h || null
  }
  if ('bio' in patch) out.bio = clean(patch.bio, 120) || null
  if ('avatar' in patch) {
    const a = patch.avatar
    if (a === null) out.avatar = null
    else if (a?.type === 'image' && typeof a.src === 'string' && AVATAR.test(a.src)) {
      if (a.src.length > MAX_AVATAR_BYTES * 1.37) throw new Error('That image is too large')
      out.avatar = { type: 'image', src: a.src }
    } else throw new Error('Unsupported avatar')
  }
  if ('visibility' in patch) out.visibility = patch.visibility === 'public' ? 'public' : 'private'
  if ('sites' in patch) {
    if (!Array.isArray(patch.sites)) throw new Error('sites must be a list')
    out.sites = patch.sites.slice(0, 12).map(s => {
      const title = clean(s?.title, 40)
      let url
      try { url = new URL(String(s?.url)) } catch { throw new Error('Invalid site address') }
      if (!/^https?:$/.test(url.protocol)) throw new Error('Only http(s) sites can be featured')
      if (!title) throw new Error('A site needs a title')
      return { title, url: url.toString() }
    })
  }
  return out
}

export class ProfileStore {
  constructor(file) { this.file = file; this.value = null; this.queue = Promise.resolve() }

  async get() {
    if (this.value) return this.value
    try { this.value = JSON.parse(await readFile(this.file, 'utf8')) } catch { this.value = {} }
    return this.value
  }

  /** Updates run one after another, so two quick edits (rename, then visibility) can't overwrite each other. */
  update(patch) {
    const run = this.queue.then(() => this._update(patch))
    this.queue = run.catch(() => {})
    return run
  }

  async _update(patch) {
    const next = { ...(await this.get()), ...sanitize(patch) }
    for (const k of Object.keys(next)) if (next[k] === null) delete next[k]
    await mkdir(dirname(this.file), { recursive: true })
    const tmp = `${this.file}.${process.pid}.tmp`
    await writeFile(tmp, JSON.stringify(next, null, 2), { mode: 0o600 })
    await rename(tmp, this.file)
    this.value = next
    return next
  }
}
