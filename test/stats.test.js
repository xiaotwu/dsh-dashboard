import test from 'node:test'
import assert from 'node:assert/strict'
import { summarizeSession, aggregate, dayKey, toolGroup } from '../lib/stats.js'
import { sanitize } from '../lib/profile.js'

const T0 = new Date(2026, 11, 3, 10).getTime()
const ev = (type, time, data) => ({ type, time, data })
const usage = (inputTokens, outputTokens, cacheReadTokens = 0) => ({ inputTokens, outputTokens, cacheReadTokens, totalTokens: inputTokens + outputTokens + cacheReadTokens })

test('summarizes tokens, replies, tools and turn time from a session log', () => {
  const s = summarizeSession({ id: 'a', createdAt: T0, delegationDepth: 0 }, [
    ev('request/header', T0, { header: { config: { model: 'deepseek-v4', reasoningEffort: 'high' } } }),
    ev('turn/start', T0, { turn: 1 }),
    ev('user/message', T0, { source: { kind: 'user' } }),
    ev('user/message', T0, { source: { kind: 'time-context' } }),
    ev('assistant/message', T0 + 1000, { turn: 1, step: 1, message: { source: { model: 'deepseek-v4' } }, usage: usage(100, 20, 300) }),
    ev('tool/call', T0 + 1100, { turn: 1, step: 1, name: 'bash' }),
    ev('assistant/message', T0 + 2000, { turn: 1, step: 2, message: { source: { model: 'deepseek-v4' } }, usage: usage(10, 5) }),
    ev('session/title', T0 + 2100, { title: 'Hello' }),
    ev('turn/end', T0 + 60_000, { turn: 1 }),
  ])
  const d = s.days[dayKey(T0)]
  assert.equal(s.title, 'Hello')
  assert.equal(d.tokens, 435)
  assert.equal(d.replies, 2)
  assert.equal(d.userMessages, 1)
  assert.equal(d.tools.terminal, 1)
  assert.equal(s.longestTurnMs, 60_000)
  assert.deepEqual(s.efforts, { high: 2 })
  const at = new Date(T0 + 1000)
  assert.equal(s.clock[at.getDay() * 24 + at.getHours()], 435)
  assert.equal(s.turnMs, 60_000)
})

test('a later sample of the same step replaces the earlier one; a retry adds a new attempt', () => {
  const m = (time, u) => ev('assistant/message', time, { turn: 1, step: 1, message: { source: { model: 'x' } }, usage: u })
  const s = summarizeSession({ id: 'b' }, [m(T0, usage(10, 0)), m(T0, usage(30, 0)), ev('llm/retry-started', T0, { turn: 1, step: 1 }), m(T0, usage(5, 0))])
  assert.equal(s.days[dayKey(T0)].tokens, 35)
})

test('inherited events of a forked session are not counted again', () => {
  const s = summarizeSession({ id: 'c' }, [ev('assistant/message', T0, { turn: 1, step: 1, usage: usage(50, 0) }), ev('assistant/message', T0, { turn: 2, step: 1, usage: usage(7, 0) })], 1)
  assert.equal(s.days[dayKey(T0)].tokens, 7)
})

test('aggregate computes streaks, features and peak day', () => {
  const mk = (id, day, depth = 0) => summarizeSession({ id, delegationDepth: depth }, [ev('user/message', day, { source: { kind: 'user' } }), ev('assistant/message', day, { turn: 1, step: 1, usage: usage(100, 0) })])
  const day = n => new Date(2026, 11, n, 12).getTime()
  const a = aggregate([mk('1', day(1)), mk('2', day(2)), mk('3', day(3), 1), mk('4', day(5))], { now: day(5) })
  assert.equal(a.totals.longestStreak, 3)
  assert.equal(a.totals.currentStreak, 1)
  assert.equal(a.days[dayKey(day(3))].features.subagents, 100)
  assert.equal(a.totals.tokens, 400)
})

test('tool groups', () => {
  assert.equal(toolGroup('app_click').key, 'computer')
  assert.equal(toolGroup('mcp__x__bash').key, 'mcp')
  assert.equal(toolGroup('str_replace_editor').key, 'files')
  assert.equal(toolGroup('frobnicate').key, 'other')
  assert.equal(toolGroup('run_code').key, 'code')
  assert.equal(toolGroup('read_image').key, 'images')
  assert.equal(toolGroup('send_message').key, 'agents')
  assert.equal(toolGroup('working_directory').key, 'files')
  assert.equal(toolGroup('read').key, 'files')
})

test('profile patches are validated', () => {
  assert.deepEqual(sanitize({ name: '  小黑 ', handle: '@xiao.hei', evil: 1 }), { name: '小黑', handle: 'xiao.hei' })
  assert.throws(() => sanitize({ handle: 'bad handle!' }))
  assert.throws(() => sanitize({ avatar: { type: 'image', src: 'javascript:alert(1)' } }))
  assert.throws(() => sanitize({ sites: [{ title: 'x', url: 'file:///etc/passwd' }] }))
  assert.deepEqual(sanitize({ avatar: null }), { avatar: null })
  assert.throws(() => sanitize({ avatar: { type: 'preset', id: 1 } }))
})

test('exchange rates: convert, and fall back to the built-in table when offline', async () => {
  const { RateSource, convert, BUILTIN } = await import('../lib/rates.js')
  assert.equal(convert(10, 'USD', 'USD', {}), 10)
  assert.equal(convert(7.1, 'CNY', 'USD', { USD: 1, CNY: 7.1 }), 1)
  assert.equal(convert(1, 'XXX', 'USD', { USD: 1 }), null)
  const src = new RateSource({ file: '/nonexistent-dir/rates.json', fetch: async () => { throw new Error('offline') }, log: {} })
  const r = await src.get()
  assert.equal(r.source, 'builtin')
  assert.equal(r.rates.CNY, BUILTIN.rates.CNY)
})

test('session files are keyed by their folder name, which is the session id, and cached by stamp', async () => {
  const { mkdtemp, mkdir, writeFile, rm, readFile } = await import('node:fs/promises')
  const { tmpdir } = await import('node:os')
  const { join } = await import('node:path')
  const { SessionSource, indexSessionFiles } = await import('../lib/sources.js')
  const dir = await mkdtemp(join(tmpdir(), 'dshd-'))
  try {
    const id = 'session-11111111-2222-3333-4444-555555555555'
    await mkdir(join(dir, 'ws', id), { recursive: true })
    const lines = [{ type: 'session', id, createdAt: T0 }, ev('user/message', T0, { source: { kind: 'user' } }), ev('assistant/message', T0, { turn: 1, step: 1, usage: usage(10, 5) })]
    await writeFile(join(dir, 'ws', id, 'session.v4.jsonl'), lines.map(l => JSON.stringify(l)).join('\n') + '\n')
    assert.deepEqual([...(await indexSessionFiles(dir)).keys()], [id])
    let reads = 0
    // sessionQuery lists the same id the file carries; the file is read once, then served from the cache.
    const query = { listSessions: async () => [{ header: { id }, live: true }], readSession: async () => { reads++; throw new Error('not used') } }
    const src = new SessionSource({ sessionsDir: dir, cacheFile: join(dir, 'cache.json'), sessionQuery: () => query, log: {} })
    const [a] = await src.summaries()
    assert.equal(a.id, id)
    assert.equal(Object.values(a.days)[0].tokens, 15)
    assert.equal(reads, 0)
    const cache = JSON.parse(await readFile(join(dir, 'cache.json'), 'utf8'))
    assert.ok(cache.sessions[id]?.stamp)
  } finally { await rm(dir, { recursive: true, force: true }) }
})

test('a torn last zstd frame keeps the frames before it', async () => {
  const zlib = await import('node:zlib')
  if (typeof zlib.zstdCompressSync !== 'function') return
  const { decodeLog } = await import('../lib/sources.js')
  const f1 = zlib.zstdCompressSync(Buffer.from(JSON.stringify({ type: 'session', id: 'x' }) + '\n'))
  const f2 = zlib.zstdCompressSync(Buffer.from(JSON.stringify({ type: 'turn/start' }) + '\n'))
  const events = decodeLog(Buffer.concat([f1, f2.subarray(0, f2.length - 3)]))
  assert.deepEqual(events.map(e => e.type), ['session'])
})

test('classification: injected context is not a trigger; names like constructor count normally', () => {
  const chat = summarizeSession({ id: 'c' }, [ev('user/message', T0, { source: { kind: 'time-context' } }), ev('user/message', T0, { source: { kind: 'user' } }), ev('turn/start', T0, { turn: 1 }), ev('turn/end', T0 + 1, { turn: 1 })])
  const auto = summarizeSession({ id: 'a' }, [ev('user/message', T0, { source: { kind: 'schedule' } }), ev('turn/start', T0, { turn: 1 }), ev('turn/end', T0 + 1, { turn: 1 })])
  const agg = aggregate([chat, auto])
  assert.deepEqual(agg.sessions.map(s => s.feature).sort(), ['automations', 'chats'])
  const odd = summarizeSession({ id: 'o' }, [ev('tool/call', T0, { name: 'constructor' }), ev('tool/call', T0, { name: '__proto__' }), ev('assistant/message', T0, { turn: 1, step: 1, message: { source: { model: 'toString' } }, usage: usage(1, 1) })])
  assert.equal(odd.tools.constructor, 1)
  assert.equal(odd.days[dayKey(T0)].models.toString, 2)
})

test('profile updates are serialized', async () => {
  const { mkdtemp, rm } = await import('node:fs/promises')
  const { tmpdir } = await import('node:os')
  const { join } = await import('node:path')
  const { ProfileStore } = await import('../lib/profile.js')
  const dir = await mkdtemp(join(tmpdir(), 'dshd-'))
  try {
    const store = new ProfileStore(join(dir, 'p.json'))
    await Promise.all([store.update({ name: 'A' }), store.update({ visibility: 'public' }), store.update({ bio: 'hi' })])
    assert.deepEqual(await store.get(), { name: 'A', visibility: 'public', bio: 'hi' })
  } finally { await rm(dir, { recursive: true, force: true }) }
})

test('rates: a failed fetch is not retried for a while', async () => {
  const { RateSource } = await import('../lib/rates.js')
  let calls = 0
  const src = new RateSource({ file: '/nonexistent-dir/rates.json', fetch: async () => { calls++; throw new Error('offline') }, log: {} })
  await src.get(); await src.get(); await src.get()
  assert.equal(calls, 1)
})
