// Pure folds: one session's event log → a compact summary, and many summaries → the dashboard payload.
// Nothing here touches the disk or the host, so the same code runs in the plugin, the dev server and tests.

/** Local calendar day (YYYY-MM-DD) of a millisecond timestamp. */
export function dayKey(ms) {
  const d = new Date(ms)
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

/** Tool name → the group shown in "Top tools" and Tool activity. First match wins. */
export const TOOL_GROUPS = [
  { key: 'mcp', name: 'MCP', test: n => /^mcp__/i.test(n) },
  { key: 'computer', name: 'Computer Use', test: n => /^(app_|browser_|computer|screenshot|request_access|request_full_control|release_full_control|list_granted_applications|list_apps|open_application|switch_display|check_permissions|left_click|right_click|middle_click|double_click|triple_click|mouse_move|left_mouse|scroll$|type$|key$|hold_key|zoom$|cursor_position|wait$|read_clipboard|write_clipboard|hand_over_to_user)/i.test(n) },
  { key: 'code', name: 'Code', test: n => /^(run_code|execute_code|code_|python|repl|notebook)/i.test(n) },
  { key: 'terminal', name: 'Terminal', test: n => /(bash|terminal|pwsh|shell|^exec)/i.test(n) },
  { key: 'images', name: 'Images', test: n => /image/i.test(n) },
  { key: 'files', name: 'Files', test: n => /(^read|^write|^edit$|str_replace|^fs_|file|glob|grep|^ls$|^view|apply_patch|workspace|working_directory)/i.test(n) },
  { key: 'web', name: 'Web', test: n => /(web_search|web_fetch|^fetch|^search)/i.test(n) },
  { key: 'agents', name: 'Agents', test: n => /(subagent|agent|team|spawn|fork|send_message)/i.test(n) },
  { key: 'skills', name: 'Skills', test: n => /skill/i.test(n) },
  { key: 'planning', name: 'Planning', test: n => /(todo|plan|goal|ask_user|question|schedule|job)/i.test(n) },
]
export const OTHER_GROUP = { key: 'other', name: 'Other' }
export const toolGroup = name => TOOL_GROUPS.find(g => g.test(String(name))) ?? OTHER_GROUP

/** Tokens one assistant message reports: the provider total, else the sum of its buckets. */
function usageTokens(u) {
  const input = u.inputTokens ?? 0, output = u.outputTokens ?? 0
  const cacheRead = u.cacheReadTokens ?? 0, cacheWrite = u.cacheWriteTokens ?? 0
  const total = Number.isFinite(u.totalTokens) && u.totalTokens > 0 ? u.totalTokens : input + output + cacheRead + cacheWrite
  return { input, output, cacheRead, cacheWrite, total }
}

/** Add to a counter keyed by data from the log (tool and model names): own keys only, never the prototype. */
const bump = (obj, key, n = 1) => { if (key === '__proto__') return; obj[key] = (Object.hasOwn(obj, key) ? obj[key] : 0) + n }
const dayBucket = (days, key) => (days[key] ??= { tokens: 0, input: 0, output: 0, cacheRead: 0, cacheWrite: 0, replies: 0, userMessages: 0, toolCalls: 0, models: {}, modelReplies: {}, tools: {}, turns: 0 })

/**
 * Summarize one session.
 * @param {object} header - the session header (id, createdAt, cwd, delegationDepth, agentPreset, isSeeded).
 * @param {object[]} events - the session's events, oldest first.
 * @param {number} [inherited] - leading events inherited from a parent session (not counted again).
 */
export function summarizeSession(header, events, inherited = 0) {
  const s = {
    id: String(header.id), createdAt: header.createdAt ?? null, cwd: header.cwd ?? null,
    depth: header.delegationDepth ?? 0, preset: header.agentPreset ?? null,
    title: null, firstSource: null, hasUser: false, turns: 0, longestTurnMs: 0, turnMs: 0, lastTime: header.createdAt ?? 0,
    days: {}, efforts: {}, tools: {}, clock: {},
  }
  const turnStart = new Map()
  let effort = null
  // Retried attempts each bill; a later sample for the same turn/step replaces the previous one.
  let last = null
  for (let i = Math.max(0, inherited); i < events.length; i++) {
    const ev = events[i]
    if (!ev || typeof ev !== 'object') continue
    const t = Number(ev.time) || 0
    if (t > s.lastTime) s.lastTime = t
    const d = ev.data ?? {}
    switch (ev.type) {
      case 'session/title':
        if (typeof d.title === 'string' && d.title.trim()) s.title = d.title.trim()
        break
      case 'request/header':
        effort = d.header?.config?.reasoningEffort ?? effort
        break
      case 'turn/start':
        turnStart.set(d.turn, t)
        break
      case 'turn/end': {
        const st = turnStart.get(d.turn)
        if (st !== undefined && t >= st) {
          s.longestTurnMs = Math.max(s.longestTurnMs, t - st)
          s.turnMs += t - st
          s.turns++
          dayBucket(s.days, dayKey(st)).turns++
        }
        break
      }
      case 'user/message': {
        const kind = d.source?.kind
        s.firstSource ??= kind === 'user' ? 'user' : (kind ?? null)
        if (kind === 'user') { s.hasUser = true; dayBucket(s.days, dayKey(t)).userMessages++ }
        break
      }
      case 'llm/retry-started':
        last = null
        break
      case 'assistant/message': {
        if (!d.usage) break
        const u = usageTokens(d.usage)
        const day = dayBucket(s.days, dayKey(t))
        const model = d.message?.source?.model ?? 'unknown'
        const same = last && last.turn === d.turn && last.step === d.step
        const prev = same ? last.u : null
        const add = (k, v) => { day[k] += v - (prev ? prev[k] : 0) }
        add('input', u.input); add('output', u.output); add('cacheRead', u.cacheRead); add('cacheWrite', u.cacheWrite)
        const delta = u.total - (prev ? prev.total : 0)
        day.tokens += delta
        { const at = new Date(t); bump(s.clock, at.getDay() * 24 + at.getHours(), delta) }
        bump(day.models, model, delta)
        if (!same) { day.replies++; bump(day.modelReplies, model); if (effort) bump(s.efforts, effort) }
        last = { turn: d.turn, step: d.step, u }
        break
      }
      case 'tool/call': {
        const name = String(d.name ?? 'unknown')
        const day = dayBucket(s.days, dayKey(t))
        day.toolCalls++
        bump(day.tools, toolGroup(name).key)
        bump(s.tools, name)
        break
      }
      default:
    }
  }
  return s
}

/** Which feature a session counts under. */
export function featureOf(s) {
  if (s.depth > 0) return 'subagents'
  // Context the harness injects (time, skills, working directory…) is not a trigger: a session is a chat when
  // you wrote in it, and an automation when it ran turns that nothing you wrote started.
  if (!s.hasUser && s.turns > 0) return 'automations'
  return 'chats'
}
export const FEATURES = [
  { key: 'chats', name: 'Chats' },
  { key: 'subagents', name: 'Subagents' },
  { key: 'automations', name: 'Automations' },
]

/**
 * Fold session summaries into the dashboard payload.
 * @param {ReturnType<typeof summarizeSession>[]} summaries
 * @param {{ now?: number }} [opts]
 */
export function aggregate(summaries, { now = Date.now() } = {}) {
  const days = {}
  const models = {}, modelReplies = {}, efforts = {}, tools = {}, toolGroups = {}
  let longestTurnMs = 0, turns = 0, turnMs = 0
  const clock = new Array(168).fill(0)
  const sessions = []
  for (const s of summaries) {
    const feature = featureOf(s)
    let tokens = 0
    const sessionDays = {}
    for (const [key, b] of Object.entries(s.days)) {
      const day = days[key] ??= { tokens: 0, input: 0, output: 0, cacheRead: 0, cacheWrite: 0, replies: 0, userMessages: 0, toolCalls: 0, turns: 0, features: {}, models: {}, modelReplies: {}, tools: {} }
      for (const k of ['tokens', 'input', 'output', 'cacheRead', 'cacheWrite', 'replies', 'userMessages', 'toolCalls', 'turns']) day[k] += b[k]
      bump(day.features, feature, b.tokens)
      for (const [m, v] of Object.entries(b.models)) { bump(day.models, m, v); bump(models, m, v) }
      for (const [m, v] of Object.entries(b.modelReplies)) { bump(day.modelReplies, m, v); bump(modelReplies, m, v) }
      for (const [g, v] of Object.entries(b.tools)) { bump(day.tools, g, v); bump(toolGroups, g, v) }
      tokens += b.tokens
      if (b.tokens) sessionDays[key] = b.tokens
    }
    for (const [e, v] of Object.entries(s.efforts)) bump(efforts, e, v)
    for (const [n, v] of Object.entries(s.tools)) bump(tools, n, v)
    longestTurnMs = Math.max(longestTurnMs, s.longestTurnMs)
    turns += s.turns
    turnMs += s.turnMs ?? 0
    for (const [k, v] of Object.entries(s.clock ?? {})) clock[+k] += v
    sessions.push({ id: s.id, title: s.title, feature, tokens, turns: s.turns, lastTime: s.lastTime, days: sessionDays })
  }

  const keys = Object.keys(days).sort()
  const total = k => keys.reduce((a, d) => a + days[d][k], 0)
  // Streaks count consecutive local days with any token use; the current one may start yesterday.
  const active = new Set(keys.filter(k => days[k].tokens > 0 || days[k].userMessages > 0))
  let longestStreak = 0, run = 0, prev = null
  for (const k of [...active].sort()) {
    run = prev && dayKey(new Date(prev + 'T12:00:00').getTime() + 864e5) === k ? run + 1 : 1
    longestStreak = Math.max(longestStreak, run); prev = k
  }
  let currentStreak = 0
  const cursor = new Date(now); cursor.setHours(12, 0, 0, 0)
  if (!active.has(dayKey(cursor.getTime()))) cursor.setDate(cursor.getDate() - 1)
  while (active.has(dayKey(cursor.getTime()))) { currentStreak++; cursor.setDate(cursor.getDate() - 1) }
  let peak = { date: null, tokens: 0 }
  for (const k of keys) if (days[k].tokens > peak.tokens) peak = { date: k, tokens: days[k].tokens }
  const input = total('input'), cacheRead = total('cacheRead')

  const sortDesc = obj => Object.entries(obj).sort((a, b) => b[1] - a[1])
  const groupName = key => (TOOL_GROUPS.find(g => g.key === key) ?? OTHER_GROUP).name
  const topTools = sortDesc(toolGroups).map(([key, calls]) => ({
    key, name: groupName(key), calls,
    top: sortDesc(tools).filter(([n]) => toolGroup(n).key === key).slice(0, 5).map(([name, c]) => ({ name, calls: c })),
  }))
  sessions.sort((a, b) => b.tokens - a.tokens)
  // Rankings are computed per range in the page: send the top sessions overall plus every session active
  // in the last 90 days, so a small recent conversation is not dropped from the 7-day ranking.
  const recentFrom = dayKey(now - 90 * 864e5)
  const shown = sessions.filter((x, i) => i < 200 || Object.keys(x.days).some(k => k >= recentFrom))

  return {
    generatedAt: now,
    today: dayKey(now),
    totals: {
      tokens: total('tokens'), input, output: total('output'), cacheRead, cacheWrite: total('cacheWrite'),
      replies: total('replies'), userMessages: total('userMessages'), toolCalls: total('toolCalls'),
      sessions: summaries.length, turns, activeDays: active.size, firstDay: keys[0] ?? null,
      peakDay: peak, longestTurnMs, avgTurnMs: turns ? turnMs / turns : 0, longestStreak, currentStreak,
      cacheHitRate: input + cacheRead + total('cacheWrite') > 0 ? cacheRead / (input + cacheRead + total('cacheWrite')) : null,
    },
    days,
    /** Tokens by local weekday (0 = Sunday) × hour: index dow * 24 + hour. */
    clock,
    features: FEATURES,
    models: sortDesc(models).map(([name, tokens]) => ({ name, tokens, replies: modelReplies[name] ?? 0 })),
    efforts: sortDesc(efforts).map(([name, replies]) => ({ name, replies })),
    tools: topTools,
    toolGroups: [...TOOL_GROUPS, OTHER_GROUP].map(({ key, name }) => ({ key, name })),
    sessions: shown,
  }
}
