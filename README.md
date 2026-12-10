# DeepSeek Harness Dashboard

**English** | [简体中文](README.zh-CN.md)

A DeepSeek Harness plugin that adds **Settings → Profile**: your profile and your usage across every conversation, drawn in DSH's own design tokens so it follows the app's light/dark theme and its language (English / 简体中文).

## Features

| Tab | What you see |
|---|---|
| **Profile** | Nickname, handle, bio and avatar. They follow your DeepSeek account until you set your own (signed out: `user` with a gray avatar); click the name to rename, click or drop an image on the avatar to upload one, clear or remove to go back. Lifetime tokens, peak day, longest task and streaks, each with a micro chart. A Daily / Weekly / Total activity calendar, a 24-hour rhythm clock and weekday bars, a model donut with reasoning-effort split, a treemap of the tools you call, and showcase sites. |
| **Usage** | DeepSeek balance and bonus credit in any of 14 currencies, with a converted total. Last-7-day figures with change against the previous week. Stacked trend by feature or model, token composition with cache-hit gauge, 12-week columns, top conversations, tool calls and replies by model. |

Charts animate in as they scroll into view, numbers count up, and everything respects *Reduce motion*.

## Where the numbers come from

| Figure | Source |
|---|---|
| Tokens | Provider-reported usage on each `assistant/message`; a later sample of the same step replaces the earlier one and a retried attempt counts again — the rule `@deepseek-ai/dsh-token-meter` uses for `tokenUsage`. |
| Messages | `user/message` events you wrote (`source.kind = "user"`); injected context is not counted. |
| Tasks | `turn/start` → `turn/end`: longest and average. |
| Rhythm | Tokens by local hour and weekday. |
| Features | Subagents: `delegationDepth > 0`. Automations: sessions that ran turns without a message from you (injected context such as time or skills doesn't count). Chats: the rest. |
| Tools | `tool/call` names, grouped (Code, Computer Use, Terminal, Files, Web, Images, Agents, Skills, MCP, Planning, Other). |
| Reasoning | `request/header` → `config.reasoningEffort`, counted per reply. |
| Account | DSH's account service (`remote.account.getProfile` / `getBalance`): default nickname and picture, balance and bonus wallets. |
| Exchange rates | [open.er-api.com](https://open.er-api.com) (keyless, USD base), cached for 12 hours, with a built-in table as fallback. Only the rates are requested — no account or usage data leaves your computer. |

Each session's durable log in `~/.dsh/sessions` is read directly and its summary cached by the file's size and modification time, so the page re-reads only conversations that changed; the host's `sessionQuery` service lists sessions and covers any without a log file there. Events a forked session inherited from its parent are not counted again.

## Install

In DeepSeek Harness, open **Plugins** and install from `github:xiaotwu/dsh-dashboard`, or run:

```bash
"/Applications/DeepSeek Harness.app/Contents/Resources/runtime/cli/bin/dsh" plugin --profile desktop add github:xiaotwu/dsh-dashboard
```

Restart DeepSeek Harness, then open **Settings → Profile**.

## Configuration

Optional, in your profile's `cordis.patch.yml`:

```yaml
- id: dashboard
  name: dsh-dashboard
  config:
    ratesUrl: ''      # '' = never fetch rates; use the built-in table
    sessionsDir: ~/.dsh/sessions
    dataDir: ~/.dsh/dashboard
```

## Files

```
~/.dsh/dashboard/profile.json     nickname, handle, bio, avatar (small data URL), visibility, showcase sites
~/.dsh/dashboard/summaries.json   per-session summary cache (safe to delete)
~/.dsh/dashboard/rates.json       exchange-rate cache
```

## Architecture

```
lib/index.js     Host (Cordis) plugin: authenticated routes /api/dashboard/{stats,profile,rates}
lib/sources.js   Session logs read from files (zstd JSONL), sessionQuery as backup, with the summary cache
lib/stats.js     Pure folds: one session → summary, all summaries → dashboard payload
lib/profile.js   Profile overrides, validated
lib/rates.js     Exchange rates: fetch, cache, fallback
lib/routes.js    Route handlers shared by the plugin and the dev server
lib/client.js    Settings → Profile (DSH client module, no build step, no dependencies)
scripts/dev.mjs  Dev preview; dev/index.html mimics the DSH Settings window
```

## Develop

```bash
node scripts/dev.mjs          # http://localhost:4318 — reads ~/.dsh/sessions, keeps edits in .dev-data/
node --test test/*.test.js
```

Needs Node.js 22.15+ for zstd, for example DSH's own runtime at `~/.dsh/dsh-runtimes/dsh-primary-runtime/dependencies/node/bin/node`.

## License

MIT
