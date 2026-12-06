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
