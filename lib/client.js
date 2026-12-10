window.__ModuleLoader__.load({id:"dsh-dashboard",factory:require=>{var module={exports:{}};var exports=module.exports;
// Settings → Profile: the user's DeepSeek Harness profile and usage across every session.
// DSH client module format, no build step. The page is plain DOM (so the dev preview can mount it without React);
// only `apply` touches React and the DSH slots.

/* ================================================================== copy */
const MESSAGES = {
  en: {
    nav: 'Profile', title: 'Profile', intro: 'Your profile and usage, at a glance.', other: 'Other',
    toolNames: { computer: 'Computer Use', code: 'Code', terminal: 'Terminal', files: 'Files', web: 'Web', images: 'Images', agents: 'Agents', skills: 'Skills', mcp: 'MCP', planning: 'Planning', other: 'Other' },
    tabs: { profile: 'Profile', usage: 'Usage' },
    updated: 'Updated {time}', refresh: 'Refresh', loading: 'Loading', loadFailed: 'Couldn\'t load usage — {error}', retry: 'Retry',
    defaultName: 'user', edit: 'Edit', private: 'Private', public: 'Public', share: 'Copy',
    madePublic: 'Profile is public', madePrivate: 'Profile is private', copied: 'Copied', saved: 'Saved', saveFailed: 'Couldn\'t save — {error}',
    since: 'Since {date}', newHere: 'New here',
    renameHint: 'Rename', avatarHint: 'Change picture',
    stats: { tokens: 'Tokens', peak: 'Peak day', task: 'Longest task', longest: 'Best streak', current: 'Streak' },
    avg: 'avg {v}', days: n => (n === 1 ? '1 day' : `${n} days`),
    sec: { activity: 'Activity', rhythm: 'Rhythm', models: 'Models', tools: 'Tools', showcase: 'Showcase',
      trend: 'Trend', mix: 'Composition', weekly: 'Weekly', sessions: 'Conversations', toolTrend: 'Tool calls', replies: 'Replies' },
    heat: { daily: 'Daily', weekly: 'Weekly', cumulative: 'Total', less: 'Less', more: 'More', upcoming: 'Upcoming', none: 'Quiet day',
      sum30: '{tokens} in 30 days · {days} active days', best: 'Best week {tokens}', year: '{tokens} this year', weekOf: 'Week of {date}', through: 'Through {date}' },
    rhythm: { peakHour: 'Peak hour', busiest: 'Busiest day', avgTask: 'Average task', cache: 'Cache hit', byHour: 'By hour', byDay: 'By weekday' },
    models: { share: 'Share of tokens', effort: 'Reasoning', replies: n => `${n} replies` },
    tools: { empty: 'No tool calls yet', calls: 'calls' },
    showcaseEmpty: 'Feature your work here', addSite: 'Add site', remove: 'Remove',
    efforts: { low: 'Low', medium: 'Medium', high: 'High', max: 'Max', xhigh: 'Extra high', minimal: 'Minimal', none: 'None' },
    r7: '7D', r30: '30D', r90: '90D', all: 'All', byFeature: 'Feature', byModel: 'Model',
    features: { chats: 'Chats', subagents: 'Subagents', automations: 'Automations' },
    untitled: 'Untitled', empty: 'Nothing here yet', thisWeek: 'This week', vsPrev: 'vs. prior 7 days',
    mixKinds: { input: 'Fresh input', cacheRead: 'Cache read', cacheWrite: 'Cache write', output: 'Output' },
    cacheHit: 'Cache hit', total: 'Total',
    kpi: { tokens: 'Tokens', messages: 'Messages', toolCalls: 'Tool calls', activeDays: 'Active days' },
    wallet: { balance: 'Balance', bonus: 'Bonus', total: 'Total', currency: 'Currency', native: 'Account currency', asOf: 'rates {date}', approx: 'approximate rate', unavailable: 'Balance unavailable', signedOut: 'Sign in to DeepSeek to see your balance' },
    sheet: { title: 'Edit profile', upload: 'Upload image', remove: 'Remove', account: 'Use account picture', following: 'Following your DeepSeek account. Upload or drop an image to use your own.', drop: 'Drop an image here. Cropped square, kept on this computer.',
      name: 'Nickname', handle: 'Handle', bio: 'Bio', cancel: 'Cancel', save: 'Save', siteTitle: 'Add site', title2: 'Title', url: 'Address', add: 'Add', handleRule: 'Letters, digits, _ . - only' },
    notImage: 'Choose an image file', badImage: 'Couldn\'t read that image',
  },
  'zh-CN': {
    nav: '个人主页', title: '个人主页', intro: '你的资料与用量，一目了然。', other: '其他',
    toolNames: { computer: '电脑操作', code: '代码', terminal: '终端', files: '文件', web: '网页', images: '图像', agents: '代理', skills: '技能', mcp: 'MCP', planning: '规划', other: '其他' },
    tabs: { profile: '资料', usage: '用量' },
    updated: '更新于 {time}', refresh: '刷新', loading: '加载中', loadFailed: '用量加载失败：{error}', retry: '重试',
    defaultName: 'user', edit: '编辑', private: '私密', public: '公开', share: '复制',
    madePublic: '已设为公开', madePrivate: '已设为私密', copied: '已复制', saved: '已保存', saveFailed: '保存失败：{error}',
    since: '始于 {date}', newHere: '新用户',
    renameHint: '修改昵称', avatarHint: '更换头像',
    stats: { tokens: '累计 Token', peak: '单日峰值', task: '最长任务', longest: '最长连续', current: '当前连续' },
    avg: '平均 {v}', days: n => `${n} 天`,
    sec: { activity: '活跃', rhythm: '节律', models: '模型', tools: '工具', showcase: '展示',
      trend: '趋势', mix: '构成', weekly: '每周', sessions: '对话', toolTrend: '工具调用', replies: '回复' },
    heat: { daily: '每日', weekly: '每周', cumulative: '累计', less: '少', more: '多', upcoming: '尚未到来', none: '无活动',
      sum30: '近 30 天 {tokens} · 活跃 {days} 天', best: '最高一周 {tokens}', year: '今年 {tokens}', weekOf: '{date} 当周', through: '截至 {date}' },
    rhythm: { peakHour: '高峰时段', busiest: '最忙的一天', avgTask: '平均任务', cache: '缓存命中', byHour: '按小时', byDay: '按星期' },
    models: { share: 'Token 占比', effort: '推理强度', replies: n => `${n} 次回复` },
    tools: { empty: '还没有工具调用', calls: '次' },
    showcaseEmpty: '在这里展示你的作品', addSite: '添加网站', remove: '移除',
    efforts: { low: '低', medium: '中', high: '高', max: '最高', xhigh: '超高', minimal: '最低', none: '无' },
    r7: '7 天', r30: '30 天', r90: '90 天', all: '全部', byFeature: '功能', byModel: '模型',
    features: { chats: '对话', subagents: '子代理', automations: '自动任务' },
    untitled: '未命名', empty: '暂无数据', thisWeek: '本周', vsPrev: '较前 7 天',
    mixKinds: { input: '新输入', cacheRead: '缓存读取', cacheWrite: '缓存写入', output: '输出' },
    cacheHit: '缓存命中', total: '合计',
    kpi: { tokens: 'Token', messages: '消息', toolCalls: '工具调用', activeDays: '活跃天数' },
    wallet: { balance: '余额', bonus: '赠送', total: '合计', currency: '货币', native: '账户币种', asOf: '汇率 {date}', approx: '参考汇率', unavailable: '暂时无法获取余额', signedOut: '登录 DeepSeek 后查看余额' },
    sheet: { title: '编辑资料', upload: '上传图片', remove: '移除', account: '使用账户头像', following: '正在跟随 DeepSeek 账户。上传或拖入图片即可自定义。', drop: '也可拖入图片。裁成正方形，仅存于本机。',
      name: '昵称', handle: '用户名', bio: '简介', cancel: '取消', save: '保存', siteTitle: '添加网站', title2: '标题', url: '网址', add: '添加', handleRule: '仅限字母、数字、_ . -' },
    notImage: '请选择图片文件', badImage: '无法读取这张图片',
  },
}
const uiLocale = () => (/^zh/i.test(document.documentElement.lang || navigator.language || '') ? 'zh-CN' : 'en')
const t = () => MESSAGES[uiLocale()] ?? MESSAGES.en
const fill = (text, vars) => String(text).replace(/\{(\w+)\}/g, (m, k) => (vars[k] === undefined ? m : String(vars[k])))

/* ================================================================== styles */
const STYLES = `
.dshd { --t1: var(--dsw-alias-label-primary, #18191b); --t2: var(--dsw-alias-label-secondary, #50535a); --t3: var(--dsw-alias-label-tertiary, #8b8f97);
  --line: var(--dsw-alias-border-l2, rgba(15,20,30,.08)); --line2: var(--dsw-alias-border-l3, rgba(15,20,30,.12)); --line4: var(--dsw-alias-border-l4, rgba(15,20,30,.16));
  --panel: var(--dsw-alias-settings-card-fill, rgba(15,20,30,.025)); --panel-stroke: var(--dsw-alias-settings-card-stroke, var(--line));
  --hover: var(--dsw-alias-interactive-bg-hover, rgba(15,20,30,.05)); --layer: var(--dsw-alias-bg-layer-1, #fff); --module: var(--dsw-alias-bg-module-platform, rgba(15,20,30,.04));
  --accent: var(--dsw-alias-brand-primary, #4d6bfe); --warm: #e0692f; --up: var(--dsw-alias-state-success-primary, #2f9e6e); --down: var(--dsw-alias-state-error-primary, #e5484d);
  --serif: "Iowan Old Style", "New York", "Source Han Serif SC", "Songti SC", ui-serif, Georgia, serif;
  --mono: ui-monospace, "SF Mono", "JetBrains Mono", Menlo, monospace;
  --ghost: color-mix(in srgb, var(--t1) 6%, transparent); --ghost2: color-mix(in srgb, var(--t1) 12%, transparent);
  --h1: color-mix(in srgb, var(--accent) 22%, transparent); --h2: color-mix(in srgb, var(--accent) 45%, transparent);
  --h3: color-mix(in srgb, var(--accent) 72%, transparent); --h4: var(--accent);
  --c1: var(--accent); --c2: #e0763b; --c3: #2f9e6e; --c4: #c2549a; --c5: #7a5af8; --c6: #c59b16;
  --ease: cubic-bezier(.2,.8,.2,1);
  display: flex; flex-direction: column; max-width: 760px; color: var(--t1); padding-bottom: 56px; font-size: 13px; line-height: 20px; }
body[data-ds-dark-theme] .dshd { --warm: #ef7d4c; --c2: #ef8a55; --c3: #5fbf8f; --c4: #e283b8; --c5: #a990ff; --c6: #e2bb4f;
  --h1: color-mix(in srgb, var(--accent) 26%, transparent); --h2: color-mix(in srgb, var(--accent) 52%, transparent); --h3: color-mix(in srgb, var(--accent) 80%, transparent); --h4: color-mix(in srgb, var(--accent) 65%, white); }
.dshd *, .dshd *::before, .dshd *::after { box-sizing: border-box; }
.dshd button { font: inherit; color: inherit; }
.dshd-ico { width: 15px; height: 15px; fill: none; stroke: currentColor; stroke-width: 1.7; stroke-linecap: round; stroke-linejoin: round; flex: none; }
.dshd-heading { margin: 0; font-size: 18px; font-weight: 600; line-height: 26px; }
.dshd-intro { color: var(--t3); margin: 4px 0 0; }
.dshd-bar { position: relative; border-bottom: .5px solid var(--line); display: flex; align-items: flex-end; gap: 22px; margin-top: 16px; }
.dshd-tab { color: var(--t3); cursor: pointer; background: 0 0; border: 0; padding: 7px 1px 9px; transition: color .2s; }
.dshd-tab[data-active=true], .dshd-tab:hover { color: var(--t1); }
.dshd-ind { position: absolute; bottom: -1px; height: 2px; border-radius: 2px 2px 0 0; background: var(--t1); transition: left .35s var(--ease), width .35s var(--ease); }
.dshd-bar-side { margin-left: auto; display: flex; align-items: center; gap: 4px; padding-bottom: 6px; color: var(--t3); font-size: 12px; }
.dshd-iconbtn { width: 28px; height: 28px; border: 0; border-radius: 8px; background: transparent; display: inline-grid; place-items: center; color: var(--t2); cursor: pointer; transition: background .15s, color .15s; }
.dshd-iconbtn:hover:not(:disabled) { background: var(--hover); color: var(--t1); }
.dshd-iconbtn.spin .dshd-ico { animation: dshd-spin .8s linear infinite; }
@keyframes dshd-spin { to { transform: rotate(360deg); } }
.dshd-btn { display: inline-flex; align-items: center; justify-content: center; gap: 6px; height: 28px; padding: 0 11px; border-radius: 8px; border: .5px solid var(--line4); background: var(--layer); font-size: 12.5px; cursor: pointer; white-space: nowrap; transition: background .15s, transform .15s; }
.dshd-btn:hover { background: var(--hover); }
.dshd-btn:active { transform: scale(.97); }
.dshd-btn.ghost { border-color: transparent; background: transparent; color: var(--t2); }
.dshd-btn.ghost:hover { color: var(--t1); background: var(--hover); }
.dshd-btn .dshd-ico { width: 13px; height: 13px; }
.dshd-muted { color: var(--t3); }
.dshd-state { padding: 64px 0; text-align: center; color: var(--t3); display: grid; gap: 12px; justify-items: center; }
.dshd-skel { display: grid; gap: 14px; padding-top: 28px; }
.dshd-skel i { display: block; height: 14px; border-radius: 7px; background: linear-gradient(90deg, var(--ghost) 0%, var(--ghost2) 50%, var(--ghost) 100%) 0 0 / 200% 100%; animation: dshd-shimmer 1.4s linear infinite; }
@keyframes dshd-shimmer { to { background-position: -200% 0; } }
.dshd-view { animation: dshd-in .45s var(--ease); }
@keyframes dshd-in { from { opacity: 0; transform: translateY(6px); } }
.dshd-rv { opacity: 0; transform: translateY(14px); transition: opacity .7s var(--ease), transform .7s var(--ease); }
.dshd-rv.in { opacity: 1; transform: none; }
.dshd-rv.still { transition: none; }
.dshd-rv.still * { animation-duration: 0s !important; animation-delay: 0s !important; }
.dshd-view.kept { animation: none; }
.dshd-rv:not(.in) * { animation-play-state: paused !important; }
.dshd-num { font-variant-numeric: tabular-nums; }

/* identity */
.dshd-id { display: flex; gap: 22px; align-items: center; padding: 30px 0 26px; }
.dshd-avwrap { position: relative; flex: none; border: 0; padding: 0; border-radius: 50%; background: transparent; cursor: pointer; }
.dshd-avwrap::before { content: ""; position: absolute; inset: -5px; border-radius: 50%; padding: 1px;
  background: conic-gradient(from var(--a, 0deg), var(--accent), transparent 30%, transparent 70%, var(--warm), var(--accent));
  -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0); -webkit-mask-composite: xor; mask-composite: exclude; animation: dshd-orbit 8s linear infinite; opacity: .8; }
@property --a { syntax: '<angle>'; inherits: false; initial-value: 0deg; }
@keyframes dshd-orbit { to { --a: 360deg; } }
.dshd-avwrap .dshd-cam { position: absolute; inset: 0; border-radius: 50%; display: grid; place-items: center; background: rgba(0,0,0,.42); color: #fff; opacity: 0; transition: opacity .2s; }
.dshd-avwrap .dshd-cam .dshd-ico { width: 20px; height: 20px; }
.dshd-avwrap:hover .dshd-cam, .dshd-avwrap.drag .dshd-cam { opacity: 1; }
.dshd-avwrap .dshd-live { position: absolute; right: 3px; bottom: 3px; width: 14px; height: 14px; border-radius: 50%; background: var(--up); box-shadow: 0 0 0 3px var(--dsw-alias-bg-base, #fff); }
.dshd-avwrap .dshd-live::after { content: ""; position: absolute; inset: 0; border-radius: 50%; background: var(--up); animation: dshd-ping 2.4s var(--ease) infinite; }
@keyframes dshd-ping { 0% { transform: scale(1); opacity: .6; } 80%, 100% { transform: scale(2.4); opacity: 0; } }
.dshd-av { --s: 40px; width: var(--s); height: var(--s); border-radius: 50%; display: inline-grid; place-items: center; background: center / cover no-repeat; color: #fff; font-weight: 600; font-size: calc(var(--s) * .36); flex: none; overflow: hidden; user-select: none; text-shadow: 0 1px 2px rgba(0,0,0,.18); }
.dshd-av.xl { --s: 84px; } .dshd-av.lg { --s: 72px; }
.dshd-av.def { background: color-mix(in srgb, var(--dsw-alias-label-primary, #18191b) 9%, var(--dsw-alias-bg-layer-1, #fff)); color: color-mix(in srgb, var(--dsw-alias-label-primary, #18191b) 32%, var(--dsw-alias-bg-layer-1, #fff)); align-items: end; }
.dshd-av.def svg { width: 100%; height: 100%; fill: currentColor; display: block; }
.dshd-who { min-width: 0; flex: 1; }
.dshd-name { margin: 0 0 0 -5px; padding: 0 5px; font: 400 32px/1.1 var(--serif); letter-spacing: -.02em; border-radius: 6px; cursor: text; outline: none; width: fit-content; max-width: 100%; overflow-wrap: anywhere; transition: background .15s; }
.dshd-name:hover { background: var(--hover); }
.dshd-name[contenteditable=true], .dshd-name[contenteditable=plaintext-only] { background: var(--hover); box-shadow: 0 0 0 1px var(--accent); }
.dshd-sub { display: flex; gap: 8px; align-items: center; flex-wrap: wrap; margin-top: 6px; color: var(--t3); font-size: 12.5px; }
.dshd-sub .dot { width: 3px; height: 3px; border-radius: 50%; background: var(--line4); }
.dshd-bio { margin: 6px 0 0; font: italic 400 14.5px/1.45 var(--serif); color: var(--t2); }
.dshd-pill { display: inline-flex; align-items: center; gap: 4px; padding: 0 8px 0 6px; height: 20px; border-radius: 999px; background: var(--module); color: var(--t2); font-size: 11.5px; cursor: pointer; border: 0; transition: color .15s; }
.dshd-pill .dshd-ico { width: 11px; height: 11px; }
.dshd-pill:hover { color: var(--t1); }
.dshd-actions { display: flex; gap: 4px; align-self: flex-start; }

/* stats strip with micro charts */
.dshd-stats { display: grid; grid-template-columns: repeat(5, 1fr); border-top: 1px solid var(--t1); border-bottom: .5px solid var(--line); }
.dshd-stat { padding: 14px 14px 12px 0; display: flex; flex-direction: column; gap: 3px; min-width: 0; }
.dshd-stat + .dshd-stat { padding-left: 14px; border-left: .5px solid var(--line); }
.dshd-k { font-size: 10.5px; letter-spacing: .12em; text-transform: uppercase; color: var(--t3); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.dshd-stat .v { font: 400 26px/1.1 var(--serif); letter-spacing: -.015em; font-variant-numeric: tabular-nums; white-space: nowrap; }
.dshd-stat .s { font-size: 11px; color: var(--t3); font-family: var(--mono); letter-spacing: -.01em; }
.dshd-stat.live .v { color: var(--warm); }
.dshd-micro { height: 26px; margin-top: 6px; display: block; width: 100%; overflow: visible; }
.dshd-micro .ln { fill: none; stroke: var(--accent); stroke-width: 1.4; stroke-dasharray: 1; stroke-dashoffset: 1; animation: dshd-draw 1.4s var(--ease) .2s forwards; vector-effect: non-scaling-stroke; }
.dshd-micro .ar { fill: url(#dshd-spark); opacity: 0; animation: dshd-fade 1s ease .6s forwards; }
.dshd-micro .b { fill: var(--ghost2); transform-box: fill-box; transform-origin: 50% 100%; animation: dshd-grow .6s var(--ease) both; }
.dshd-micro .b.hi { fill: var(--warm); }
.dshd-track { position: relative; height: 4px; border-radius: 4px; background: var(--ghost); margin-top: 17px; }
.dshd-track i { position: absolute; inset: 0 auto 0 0; border-radius: inherit; background: var(--t1); width: var(--w); animation: dshd-widen 1.1s var(--ease) .2s both; }
.dshd-track b { position: absolute; top: -4px; width: 2px; height: 12px; border-radius: 2px; background: var(--accent); left: var(--m); }
.dshd-dots { display: grid; grid-template-columns: repeat(14, 1fr); gap: 3px; margin-top: 15px; }
.dshd-dots i { aspect-ratio: 1; border-radius: 50%; background: var(--ghost); animation: dshd-pop .4s var(--ease) both; }
.dshd-dots i.on { background: var(--accent); }
.dshd-dots i.now { background: var(--warm); box-shadow: 0 0 0 3px color-mix(in srgb, var(--warm) 25%, transparent); }
@keyframes dshd-pop { from { transform: scale(0); } }
@keyframes dshd-widen { from { width: 0; } }
@keyframes dshd-fade { to { opacity: 1; } }

/* sections */
.dshd-sec { margin-top: 48px; }
.dshd-head { display: flex; align-items: baseline; justify-content: space-between; gap: 12px; border-bottom: .5px solid var(--line2); padding-bottom: 10px; margin-bottom: 18px; }
.dshd-head h2 { margin: 0; display: flex; align-items: baseline; gap: 12px; font: 400 22px/1.2 var(--serif); letter-spacing: -.01em; }
.dshd-head h2 small { font: 500 10.5px/1 var(--mono); color: var(--t3); letter-spacing: .04em; }
.dshd-ctl { display: flex; gap: 8px; align-items: center; }
.dshd-seg { position: relative; display: inline-flex; padding: 2px; border-radius: 8px; background: var(--module); }
.dshd-seg button { position: relative; z-index: 1; border: 0; background: transparent; padding: 1px 9px; border-radius: 6px; color: var(--t3); font-size: 11.5px; line-height: 20px; cursor: pointer; transition: color .2s; }
.dshd-seg button:hover, .dshd-seg button[data-on=true] { color: var(--t1); }
.dshd-seg .knob { position: absolute; top: 2px; bottom: 2px; border-radius: 6px; background: var(--layer); box-shadow: 0 1px 2px rgba(0,0,0,.1), 0 0 0 .5px var(--line); transition: left .3s var(--ease), width .3s var(--ease); }
.dshd-grid2 { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
.dshd-panel { border-radius: 14px; background: var(--panel); border: .5px solid var(--panel-stroke); padding: 16px 18px; min-width: 0; position: relative; }
.dshd-panel-t { display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 8px; }
.dshd-cap { font-size: 12px; color: var(--t3); font-style: italic; font-family: var(--serif); }

/* heatmap */
.dshd-heat-scroll { overflow-x: auto; scrollbar-width: none; }
.dshd-heat { display: grid; grid-auto-flow: column; grid-template-rows: repeat(7, auto); grid-template-columns: repeat(var(--cols), 1fr); gap: 2.5px; min-width: 520px; }
.dshd-cell { display: block; aspect-ratio: 1; border-radius: 2.5px; background: var(--ghost); transition: background-color .45s ease var(--d, 0ms), transform .15s; }
.dshd-rv:not(.in) .dshd-heat .dshd-cell:not(.pad) { background: var(--ghost) !important; }
.dshd-cell.l1 { background: var(--h1); } .dshd-cell.l2 { background: var(--h2); } .dshd-cell.l3 { background: var(--h3); } .dshd-cell.l4 { background: var(--h4); }
.dshd-cell.on { background: var(--h3); } .dshd-cell.cap { background: var(--warm); }
.dshd-cell.fut { background: color-mix(in srgb, var(--t1) 2.5%, transparent); } .dshd-cell.pad { visibility: hidden; }
.dshd-cell.today { box-shadow: 0 0 0 1px var(--t1); }
.dshd-heat .dshd-cell:not(.pad):hover { transform: scale(1.5); position: relative; z-index: 2; }
.dshd-months { display: grid; grid-template-columns: repeat(var(--cols), 1fr); margin-top: 8px; font-size: 10.5px; color: var(--t3); min-width: 520px; letter-spacing: .02em; }
.dshd-months span { white-space: nowrap; }
.dshd-foot { display: flex; justify-content: space-between; align-items: center; gap: 12px; flex-wrap: wrap; margin-top: 12px; font: italic 13px/1.4 var(--serif); color: var(--t3); }
.dshd-legend { display: inline-flex; align-items: center; gap: 3px; font: 10.5px var(--mono); }
.dshd-legend .dshd-cell { width: 9px; height: 9px; }

/* rhythm */
.dshd-clock { display: block; width: 100%; max-width: 250px; margin: 0 auto; overflow: visible; }
.dshd-clock .ring { fill: none; stroke: var(--line); stroke-dasharray: 1 3; }
.dshd-clock .hr { stroke-linecap: round; stroke-width: 6.5; transition: opacity .2s; }
.dshd-clock .hr.z { stroke: var(--ghost2); stroke-width: 3; }
.dshd-clock:hover .hr:not(.focus) { opacity: .45; }
.dshd-clock .lab { fill: var(--t3); font: 10px var(--mono); text-anchor: middle; dominant-baseline: middle; }
.dshd-clock .cv { fill: var(--t1); font: 400 22px var(--serif); text-anchor: middle; }
.dshd-clock .ck { fill: var(--t3); font: 9.5px var(--mono); text-anchor: middle; letter-spacing: .08em; text-transform: uppercase; }
.dshd-clock .now { stroke: var(--warm); stroke-width: 1.5; stroke-linecap: round; }
.dshd-week { display: grid; grid-template-columns: repeat(7, 1fr); gap: 8px; align-items: end; height: 132px; padding-top: 10px; }
.dshd-week div { display: flex; flex-direction: column; align-items: center; gap: 6px; height: 100%; justify-content: flex-end; }
.dshd-week i { width: 100%; max-width: 22px; height: var(--h); min-height: 3px; border-radius: 5px; background: var(--ghost2); transform-origin: bottom; animation: dshd-grow .9s var(--ease) both; transition: background .2s; }
.dshd-week div.top i { background: var(--accent); }
.dshd-week div.today span { color: var(--t1); font-weight: 600; }
.dshd-week div:hover i { background: var(--h3); }
.dshd-week span { font: 10.5px var(--mono); color: var(--t3); }
.dshd-facts { display: grid; grid-template-columns: repeat(4, 1fr); margin-top: 14px; border-top: .5px solid var(--line); }
.dshd-fact { padding: 12px 12px 0 0; display: grid; gap: 2px; }
.dshd-fact + .dshd-fact { padding-left: 14px; border-left: .5px solid var(--line); }
.dshd-fact strong { font: 400 20px/1.2 var(--serif); font-variant-numeric: tabular-nums; }

/* donut + lists */
.dshd-donut { display: block; width: 100%; max-width: 200px; margin: 0 auto; overflow: visible; }
.dshd-donut .seg { fill: none; stroke-width: 16; transition: stroke-width .25s var(--ease), opacity .2s; cursor: pointer; }
.dshd-donut .seg:hover { stroke-width: 22; }
.dshd-donut:hover .seg:not(:hover) { opacity: .45; }
.dshd-donut .bg { fill: none; stroke: var(--ghost); stroke-width: 16; }
.dshd-donut .cv { fill: var(--t1); font: 400 24px var(--serif); text-anchor: middle; }
.dshd-donut .ck { fill: var(--t3); font: 9.5px var(--mono); text-anchor: middle; letter-spacing: .06em; }
.dshd-list { display: grid; gap: 2px; }
.dshd-li { display: grid; grid-template-columns: 10px 1fr auto; gap: 10px; align-items: center; padding: 7px 0; }
.dshd-li > i { width: 8px; height: 8px; border-radius: 50%; }
.dshd-li .n { display: grid; gap: 5px; min-width: 0; }
.dshd-li .n b { font-weight: 400; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dshd-li .n small { color: var(--t3); font-size: 11px; }
.dshd-li .bar { height: 3px; border-radius: 3px; background: var(--ghost); overflow: hidden; }
.dshd-li .bar i { display: block; height: 100%; width: var(--w); border-radius: inherit; background: var(--c); animation: dshd-widen 1.1s var(--ease) both; }
.dshd-li .v { font: 400 15px var(--serif); font-variant-numeric: tabular-nums; text-align: right; }
.dshd-li .v small { display: block; font: 10.5px var(--mono); color: var(--t3); }
.dshd-stack { display: flex; height: 10px; border-radius: 10px; overflow: hidden; gap: 2px; margin-top: 10px; }
.dshd-stack i { display: block; height: 100%; flex: var(--f) 0 0; background: var(--c); transform-origin: left; animation: dshd-scalex 1s var(--ease) both; }
@keyframes dshd-scalex { from { transform: scaleX(0); } }

/* treemap */
.dshd-tree { position: relative; height: 230px; }
.dshd-tile { position: absolute; border-radius: 8px; overflow: hidden; padding: 8px 10px; display: flex; flex-direction: column; justify-content: space-between;
  background: color-mix(in srgb, var(--c) 14%, transparent); box-shadow: inset 0 0 0 .5px color-mix(in srgb, var(--c) 35%, transparent);
  animation: dshd-tile .7s var(--ease) both; transition: background .2s; cursor: default; }
.dshd-tile:hover { background: color-mix(in srgb, var(--c) 24%, transparent); }
.dshd-tile b { font-weight: 500; font-size: 12px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; color: var(--t1); font-family: var(--mono); letter-spacing: -.02em; }
.dshd-tile span { font: 400 18px var(--serif); color: color-mix(in srgb, var(--c) 80%, var(--t1)); font-variant-numeric: tabular-nums; }
.dshd-tile.sm { padding: 5px 7px; } .dshd-tile.sm span { font-size: 13px; } .dshd-tile.xs b, .dshd-tile.xs span { display: none; }
@keyframes dshd-tile { from { opacity: 0; transform: scale(.92); } }
.dshd-chips { display: flex; flex-wrap: wrap; gap: 6px 14px; margin-top: 12px; font-size: 12px; color: var(--t2); }
.dshd-chips span { display: inline-flex; align-items: center; gap: 6px; }
.dshd-chips i { width: 8px; height: 8px; border-radius: 2px; }
.dshd-chips small { color: var(--t3); font-family: var(--mono); font-size: 10.5px; }

/* showcase */
.dshd-empty { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 28px 16px; border-radius: 14px; border: .5px dashed var(--line4); color: var(--t3); font: italic 14px var(--serif); }
.dshd-illus { position: relative; width: 150px; height: 58px; }
.dshd-illus span { position: absolute; top: 5px; width: 86px; height: 52px; border-radius: 8px; background: var(--layer); border: .5px solid var(--line2); transition: transform .4s var(--ease); }
.dshd-illus span:nth-child(1) { left: 0; transform: rotate(-6deg); opacity: .6; } .dshd-illus span:nth-child(2) { right: 0; transform: rotate(6deg); opacity: .6; }
.dshd-illus span:nth-child(3) { left: 32px; top: 0; height: 58px; display: grid; place-items: center; box-shadow: 0 8px 24px rgba(0,0,0,.12); color: var(--accent); }
.dshd-empty:hover .dshd-illus span:nth-child(1) { transform: rotate(-11deg) translateX(-6px); } .dshd-empty:hover .dshd-illus span:nth-child(2) { transform: rotate(11deg) translateX(6px); }
.dshd-sites { display: grid; grid-template-columns: repeat(auto-fill, minmax(190px, 1fr)); gap: 12px; }
.dshd-site { position: relative; display: block; border-radius: 12px; overflow: hidden; background: var(--panel); border: .5px solid var(--panel-stroke); color: inherit; text-decoration: none; transition: transform .25s var(--ease), box-shadow .25s; }
.dshd-site:hover { transform: translateY(-3px); box-shadow: 0 14px 32px rgba(0,0,0,.12); }
.dshd-site-thumb { height: 86px; display: grid; place-items: center; background: linear-gradient(135deg, hsl(var(--h) 70% 58%), hsl(calc(var(--h) + 50) 70% 46%)); color: rgba(255,255,255,.92); font: 400 34px var(--serif); }
.dshd-site-meta { padding: 9px 12px 11px; display: grid; gap: 1px; }
.dshd-site-meta b { font-weight: 500; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dshd-site-meta span { color: var(--t3); font: 11px var(--mono); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dshd-site-x { position: absolute; top: 7px; right: 7px; width: 24px; height: 24px; border-radius: 50%; display: grid; place-items: center; background: rgba(0,0,0,.42); color: #fff; border: 0; opacity: 0; cursor: pointer; transition: opacity .2s; }
.dshd-site-x .dshd-ico { width: 12px; height: 12px; }
.dshd-site:hover .dshd-site-x, .dshd-site-x:focus-visible { opacity: 1; }

/* usage */
.dshd-wallet-wrap { padding-top: 26px; }
.dshd-wallet { display: flex; gap: 28px; align-items: flex-end; flex-wrap: wrap; }
.dshd-wallet > div { display: grid; gap: 2px; }
.dshd-wallet > div.total { padding-left: 28px; border-left: .5px solid var(--line2); }
.dshd-wallet strong { font: 400 34px/1.1 var(--serif); letter-spacing: -.02em; font-variant-numeric: tabular-nums; white-space: nowrap; }
.dshd-wallet strong em { font-style: normal; color: var(--t3); font-size: .6em; margin-right: 4px; vertical-align: .25em; }
.dshd-select { margin-left: auto; display: grid; gap: 4px; }
.dshd-select select { appearance: none; height: 28px; padding: 0 28px 0 10px; border-radius: 8px; border: .5px solid var(--line4); color: var(--t1); font: 12.5px var(--mono);
  background: var(--layer) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%238b8f97' stroke-width='2' stroke-linecap='round'%3E%3Cpath d='M7 10l5 5 5-5'/%3E%3C/svg%3E") no-repeat right 8px center / 13px; cursor: pointer; max-width: 220px; }
.dshd-select select:focus-visible { outline: 2px solid var(--accent); outline-offset: 1px; }
.dshd-rate { margin-top: 8px; font: 10.5px var(--mono); color: var(--t3); letter-spacing: .02em; }
.dshd-note { color: var(--t3); font: italic 13px var(--serif); padding-top: 22px; }
.dshd-kpis { display: grid; grid-template-columns: repeat(4, 1fr); border-top: 1px solid var(--t1); border-bottom: .5px solid var(--line); margin-top: 22px; }
.dshd-kpi { padding: 14px 14px 12px 0; display: grid; gap: 3px; min-width: 0; }
.dshd-kpi + .dshd-kpi { padding-left: 14px; border-left: .5px solid var(--line); }
.dshd-kpi .v { font: 400 26px/1.1 var(--serif); font-variant-numeric: tabular-nums; }
.dshd-delta { font: 500 10.5px var(--mono); display: inline-flex; align-items: center; gap: 2px; color: var(--t3); }
.dshd-delta.up { color: var(--up); } .dshd-delta.down { color: var(--down); }
.dshd-chart { position: relative; min-height: 120px; }
.dshd-chart-empty { position: absolute; inset: 0 0 24px 40px; display: grid; place-items: center; color: var(--t3); font: italic 13px var(--serif); pointer-events: none; }
.dshd-svg { display: block; overflow: visible; }
.dshd-svg .grid { stroke: var(--line); stroke-width: 1; stroke-dasharray: 2 4; }
.dshd-svg .grid.base { stroke: var(--line2); stroke-dasharray: none; }
.dshd-svg .ylab, .dshd-svg .xlab { fill: var(--t3); font: 10px var(--mono); }
.dshd-svg .col { transform-box: fill-box; transform-origin: 50% 100%; animation: dshd-grow .8s var(--ease) both; transition: opacity .2s; }
@keyframes dshd-grow { from { transform: scaleY(0); } }
.dshd-svg.hovering .col:not(.active) { opacity: .3; }
.dshd-svg .wipe { animation: dshd-wipe 1.3s cubic-bezier(.65,0,.25,1) both; }
@keyframes dshd-wipe { from { clip-path: inset(-10px 100% -10px 0); } to { clip-path: inset(-10px -10px -10px 0); } }
.dshd-svg .edge { fill: none; stroke-width: 1.5; stroke-linejoin: round; }
.dshd-svg .line { fill: none; stroke-width: 1.7; stroke-linecap: round; stroke-linejoin: round; stroke-dasharray: 1; stroke-dashoffset: 1; animation: dshd-draw 1.2s cubic-bezier(.4,.1,.2,1) forwards; }
@keyframes dshd-draw { to { stroke-dashoffset: 0; } }
.dshd-svg .vline { stroke: var(--t3); stroke-width: 1; stroke-dasharray: 2 3; }
.dshd-svg .dot { stroke: var(--layer); stroke-width: 2; }
.dshd-svg .peak { fill: var(--t1); font: 400 13px var(--serif); text-anchor: middle; }
.dshd-legend2 { display: flex; flex-wrap: wrap; gap: 4px 18px; margin-top: 14px; font-size: 12px; color: var(--t2); }
.dshd-legend2 span { display: inline-flex; align-items: baseline; gap: 6px; }
.dshd-legend2 i { width: 8px; height: 8px; border-radius: 2px; align-self: center; }
.dshd-legend2 b { font: 400 14px var(--serif); color: var(--t1); font-variant-numeric: tabular-nums; }
.dshd-gauge { display: block; width: 150px; height: 150px; margin: 4px auto 0; overflow: visible; }
.dshd-gauge .bg { fill: none; stroke: var(--ghost); stroke-width: 10; }
.dshd-gauge .fg { fill: none; stroke: url(#dshd-gauge-grad); stroke-width: 10; stroke-linecap: round; }
.dshd-gauge .cv { fill: var(--t1); font: 400 30px var(--serif); text-anchor: middle; }
.dshd-gauge .ck { fill: var(--t3); font: 9.5px var(--mono); text-anchor: middle; letter-spacing: .08em; text-transform: uppercase; }
.dshd-mixrows { display: grid; gap: 12px; }
.dshd-mixrow { display: grid; grid-template-columns: 1fr auto; gap: 4px 12px; align-items: baseline; }
.dshd-mixrow span { color: var(--t2); display: inline-flex; gap: 7px; align-items: center; }
.dshd-mixrow span i { width: 8px; height: 8px; border-radius: 2px; }
.dshd-mixrow b { font: 400 16px var(--serif); font-variant-numeric: tabular-nums; }
.dshd-mixrow b small { font: 10.5px var(--mono); color: var(--t3); margin-left: 6px; }
.dshd-mixrow .bar { grid-column: 1 / -1; height: 4px; border-radius: 4px; background: var(--ghost); overflow: hidden; }
.dshd-mixrow .bar i { display: block; height: 100%; width: var(--w); background: var(--c); border-radius: inherit; animation: dshd-widen 1.2s var(--ease) both; }
.dshd-board { display: grid; }
.dshd-brow { display: grid; grid-template-columns: 26px 1fr 64px; gap: 10px; align-items: center; padding: 9px 0; border-bottom: .5px solid var(--line); }
.dshd-brow:last-child { border-bottom: 0; }
.dshd-brow .r { font: italic 13px var(--serif); color: var(--t3); }
.dshd-brow .n { display: grid; gap: 6px; min-width: 0; }
.dshd-brow .n b { font-weight: 400; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dshd-brow .n b small { color: var(--t3); font: 10.5px var(--mono); margin-left: 8px; }
.dshd-brow .bar { height: 5px; border-radius: 5px; background: var(--ghost); overflow: hidden; }
.dshd-brow .bar i { display: block; height: 100%; width: var(--w); border-radius: inherit; background: linear-gradient(90deg, var(--accent), color-mix(in srgb, var(--accent) 55%, var(--warm))); animation: dshd-widen 1.1s var(--ease) both; }
.dshd-brow .v { text-align: right; font: 400 15px var(--serif); font-variant-numeric: tabular-nums; }
.dshd-brow .v small { display: block; font: 10.5px var(--mono); color: var(--t3); }

/* sheet, tooltip, toast — outside .dshd, so tokens are repeated */
.dshd-sheet { width: min(440px, calc(100vw - 32px)); padding: 0; border: .5px solid var(--dsw-alias-border-l3, rgba(0,0,0,.12)); border-radius: 18px; background: var(--dsw-alias-bg-layer-1, #fff); color: var(--dsw-alias-label-primary, #18191b); box-shadow: 0 30px 80px rgba(0,0,0,.3); font-size: 13px; }
.dshd-sheet[open] { animation: dshd-sheet .35s cubic-bezier(.2,.9,.3,1.1); }
@keyframes dshd-sheet { from { opacity: 0; transform: translateY(10px) scale(.97); } }
.dshd-sheet::backdrop { background: var(--dsw-alias-bg-mask-1, rgba(0,0,0,.35)); backdrop-filter: blur(4px); }
.dshd-sheet form { padding: 18px 20px 18px; display: grid; gap: 14px; }
.dshd-sheet [hidden] { display: none !important; }
.dshd-sheet header { display: flex; justify-content: space-between; align-items: center; }
.dshd-sheet h3 { margin: 0; font: 400 20px "Iowan Old Style", "New York", "Songti SC", ui-serif, Georgia, serif; }
.dshd-sheet .row { display: flex; gap: 6px; flex-wrap: wrap; }
.dshd-sheet .hint { margin: 0; font-size: 11.5px; color: var(--dsw-alias-label-tertiary, #8b8f97); }
.dshd-editav { display: flex; gap: 16px; align-items: center; padding: 12px; border-radius: 14px; background: var(--dsw-alias-bg-module-platform, rgba(0,0,0,.04)); border: 1px dashed transparent; transition: border-color .2s; }
.dshd-editav.drag { border-color: var(--dsw-alias-brand-primary, #4d6bfe); }
.dshd-editav > div { display: grid; gap: 8px; min-width: 0; }
.dshd-field { display: grid; gap: 5px; }
.dshd-field > span { color: var(--dsw-alias-label-tertiary, #8b8f97); font-size: 10.5px; letter-spacing: .1em; text-transform: uppercase; }
.dshd-field input, .dshd-field textarea, .dshd-prefix { width: 100%; border: .5px solid var(--dsw-alias-border-l4, rgba(0,0,0,.16)); border-radius: 9px; background: var(--dsw-alias-bg-layer-3, transparent); color: inherit; font: inherit; padding: 7px 10px; outline: none; resize: none; transition: border-color .15s, box-shadow .15s; }
.dshd-field input:focus, .dshd-field textarea:focus, .dshd-prefix:focus-within { border-color: var(--dsw-alias-state-business-primary, #4d6bfe); box-shadow: 0 0 0 3px color-mix(in srgb, var(--dsw-alias-state-business-primary, #4d6bfe) 18%, transparent); }
.dshd-prefix { display: flex; align-items: center; padding: 0 0 0 10px; }
.dshd-prefix i { font-style: normal; color: var(--dsw-alias-label-tertiary, #8b8f97); }
.dshd-prefix input { border: 0 !important; box-shadow: none !important; background: none; padding-left: 3px; }
.dshd-sheet footer { display: flex; justify-content: flex-end; gap: 8px; }
.dshd-sheet .dshd-btn { height: 30px; padding: 0 12px; border-radius: 9px; border: .5px solid var(--dsw-alias-border-l4, rgba(0,0,0,.16)); background: transparent; cursor: pointer; color: inherit; font: inherit; display: inline-flex; align-items: center; }
.dshd-sheet .dshd-btn.primary { background: var(--dsw-alias-button-primary-fill, #18191b); color: var(--dsw-alias-label-primary-inverted, #fff); border-color: transparent; }
.dshd-sheet .dshd-iconbtn { width: 28px; height: 28px; border: 0; border-radius: 8px; background: transparent; display: grid; place-items: center; color: inherit; cursor: pointer; }
.dshd-sheet .dshd-ico { width: 15px; height: 15px; fill: none; stroke: currentColor; stroke-width: 1.7; stroke-linecap: round; }
.dshd-tip { position: fixed; left: 0; top: 0; z-index: 2147483000; pointer-events: none; min-width: 130px; padding: 8px 10px; border-radius: 10px; background: var(--dsw-alias-tooltip-bg, rgba(24,25,27,.94)); color: var(--dsw-alias-tooltip-label, #fff); font-size: 12px; line-height: 18px; box-shadow: 0 12px 32px rgba(0,0,0,.25); opacity: 0; transition: opacity .12s, transform .08s linear; backdrop-filter: blur(10px); }
.dshd-tip.show { opacity: 1; }
.dshd-tip .tt { font: 10.5px ui-monospace, "SF Mono", Menlo, monospace; opacity: .7; margin-bottom: 4px; letter-spacing: .02em; }
.dshd-tip .tr { display: flex; align-items: center; gap: 7px; }
.dshd-tip .tr i { width: 7px; height: 7px; border-radius: 2px; flex: none; }
.dshd-tip .tr span { opacity: .85; }
.dshd-tip .tr b { margin-left: auto; padding-left: 16px; font-weight: 500; font-variant-numeric: tabular-nums; }
.dshd-tip .tot { border-top: 1px solid rgba(255,255,255,.14); margin-top: 4px; padding-top: 4px; }
.dshd-toast { position: fixed; left: 50%; bottom: 28px; z-index: 2147483001; transform: translate(-50%, 16px); padding: 8px 14px; border-radius: 999px; background: var(--dsw-alias-toast-bg, rgba(24,25,27,.94)); color: var(--dsw-alias-toast-label, #fff); font-size: 12.5px; opacity: 0; pointer-events: none; transition: all .3s var(--ease, ease); box-shadow: 0 12px 34px rgba(0,0,0,.25); }
.dshd-toast.show { opacity: 1; transform: translate(-50%, 0); }

@media (max-width: 720px) {
  .dshd-stats { grid-template-columns: repeat(3, 1fr); }
  .dshd-stat:nth-child(4) { padding-left: 0; border-left: 0; }
  .dshd-grid2 { grid-template-columns: 1fr; }
  .dshd-kpis, .dshd-facts { grid-template-columns: repeat(2, 1fr); }
  .dshd-kpi:nth-child(3), .dshd-fact:nth-child(3) { padding-left: 0; border-left: 0; }
  .dshd-id { flex-wrap: wrap; }
}
@media (prefers-reduced-motion: reduce) {
  .dshd *, .dshd *::before, .dshd-sheet, .dshd-toast { animation: none !important; transition: none !important; }
  .dshd-rv { opacity: 1; transform: none; }
}
`

/* ================================================================== icons & helpers */
const ICONS = {
  pencil: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M14 6l4 4"/>',
  lock: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18"/>',
  copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
  camera: '<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',
  plus: '<path d="M12 5v14M5 12h14"/>', x: '<path d="M6 6l12 12M18 6L6 18"/>',
  refresh: '<path d="M20 11a8 8 0 1 0-2.3 5.7"/><path d="M20 4v7h-7"/>',
  up: '<path d="M7 14l5-5 5 5"/>', down: '<path d="M7 10l5 5 5-5"/>',
}
const icon = name => `<svg class="dshd-ico" viewBox="0 0 24 24" aria-hidden="true">${ICONS[name] ?? ''}</svg>`
const toolName = g => t().toolNames?.[g.key] ?? g.name
const TOOL_COLORS = { computer: '#4d6bfe', code: '#0d9488', terminal: '#2f9e6e', files: '#d49a1c', web: '#0ea5e9', images: '#c2549a', agents: '#7a5af8', skills: '#e0763b', mcp: '#0ea5a8', planning: '#64748b', other: '#8b8f97' }
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]))
const fmtTok = v => { v = Number(v) || 0; return v >= 1e9 ? +(v / 1e9).toFixed(v >= 1e10 ? 0 : 1) + 'B' : v >= 1e6 ? +(v / 1e6).toFixed(v >= 1e7 ? 0 : 1) + 'M' : v >= 1e3 ? +(v / 1e3).toFixed(v >= 1e4 ? 0 : 1) + 'K' : String(Math.round(v)) }
const fmtNum = v => Math.round(Number(v) || 0).toLocaleString(uiLocale())
const pct = v => (v > 0 && v < 0.001 ? '<0.1%' : `${Math.round(v * 1000) / 10}%`)
const fmtDur = ms => { ms = ms || 0; const m = Math.round(ms / 60000); if (m < 1) return `${Math.max(0, Math.round(ms / 1000))}s`; const h = Math.floor(m / 60); return h ? `${h}h ${String(m % 60).padStart(2, '0')}m` : `${m}m` }
const parseDay = key => { const [y, m, d] = key.split('-').map(Number); return new Date(y, m - 1, d) }
const dayKey = date => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
const md = date => date.toLocaleDateString(uiLocale(), { month: 'short', day: 'numeric' })
const mdy = date => date.toLocaleDateString(uiLocale(), { year: 'numeric', month: 'short', day: 'numeric' })
const addDays = (date, n) => new Date(date.getFullYear(), date.getMonth(), date.getDate() + n)
const sum = arr => arr.reduce((a, b) => a + (b || 0), 0)
const hueOf = s => [...String(s)].reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 360, 7)
const CURRENCIES = ['CNY', 'USD', 'EUR', 'GBP', 'JPY', 'HKD', 'TWD', 'SGD', 'KRW', 'AUD', 'CAD', 'CHF', 'INR', 'RUB']
/** Format money in `code` (narrow symbol for the account's own currency, unambiguous symbol for conversions) with its own decimals; sub-cent positives show as <0.01. */
function money(n, code, narrow = true) {
  const f = new Intl.NumberFormat(uiLocale(), { style: 'currency', currency: code, currencyDisplay: narrow ? 'narrowSymbol' : 'symbol' })
  const min = 10 ** -(f.resolvedOptions().maximumFractionDigits ?? 2)
  return n > 0 && n < min ? `<${f.format(min)}` : f.format(n)
}
/** Convert with USD-based rates; null when a rate is missing. */
const convert = (n, from, to, rates) => (from === to ? n : rates?.[from] > 0 && rates?.[to] > 0 ? n / rates[from] * rates[to] : null)
const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches
const SILHOUETTE = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="9.2" r="4.3"/><path d="M2.5 25c0-5.6 4.3-9.4 9.5-9.4s9.5 3.8 9.5 9.4z"/></svg>'
/** Paint an avatar: an uploaded image or account picture, else the gray person. */
function paintAvatar(node, av) {
  const pic = av?.type === 'image' || av?.type === 'url'
  node.classList.toggle('def', !pic)
  node.style.backgroundImage = pic ? `url("${String(av.src).replace(/"/g, '%22')}")` : ''
  node.innerHTML = pic ? '' : SILHOUETTE
}
function processImage(file) {
  return new Promise((res, rej) => {
    if (!file || !String(file.type).startsWith('image/')) return rej(new Error(t().notImage))
    const url = URL.createObjectURL(file)
    const img = new Image()
    img.onload = () => {
      const s = Math.min(img.naturalWidth, img.naturalHeight), out = 256
      const c = document.createElement('canvas'); c.width = c.height = out
      const g = c.getContext('2d'); g.imageSmoothingQuality = 'high'
      g.drawImage(img, (img.naturalWidth - s) / 2, (img.naturalHeight - s) / 2, s, s, 0, 0, out, out)
      URL.revokeObjectURL(url)
      let data = c.toDataURL('image/webp', 0.88)
      if (!data.startsWith('data:image/webp')) data = c.toDataURL('image/jpeg', 0.88)
      res(data)
    }
    img.onerror = () => { URL.revokeObjectURL(url); rej(new Error(t().badImage)) }
    img.src = url
  })
}
/** rAF tween 0 → 1 with ease-out-expo; instant under reduced motion. */
let instant = false
function tween(ms, fn) {
  if (reduced() || instant) { fn(1); return }
  const start = performance.now()
  const step = now => { const p = Math.min(1, (now - start) / ms); fn(p === 1 ? 1 : 1 - Math.pow(2, -10 * p)); if (p < 1) requestAnimationFrame(step) }
  requestAnimationFrame(step)
}
const FORMATS = { tok: fmtTok, num: fmtNum, pct: v => pct(v), dur: fmtDur, days: v => t().days(Math.round(v)), int: v => String(Math.round(v)) }
const count = (value, fmt) => `<span class="dshd-num" data-count="${value}" data-fmt="${fmt}">${esc(FORMATS[fmt](0))}</span>`

/* ================================================================== chart kit */
const NS = 'http://www.w3.org/2000/svg'
const svgEl = (tag, attrs, parent) => { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); parent?.appendChild(e); return e }
let uid = 0
function niceTop(max, ticks) {
  const v = max / ticks; if (v <= 0) return ticks
  const p = 10 ** Math.floor(Math.log10(v)), n = v / p
  return (n <= 1 ? 1 : n <= 2 ? 2 : n <= 2.5 ? 2.5 : n <= 5 ? 5 : 10) * p * ticks
}
function monotone(pts) {
  const n = pts.length
  if (n < 3) return pts.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ',' + p[1].toFixed(1)).join('')
  const dx = [], m = [], tg = []
  for (let i = 0; i < n - 1; i++) { dx[i] = pts[i + 1][0] - pts[i][0]; m[i] = (pts[i + 1][1] - pts[i][1]) / dx[i] }
  tg[0] = m[0]; tg[n - 1] = m[n - 2]
  for (let i = 1; i < n - 1; i++) tg[i] = m[i - 1] * m[i] <= 0 ? 0 : (m[i - 1] + m[i]) / 2
  for (let i = 0; i < n - 1; i++) {
    if (m[i] === 0) { tg[i] = 0; tg[i + 1] = 0; continue }
    const a = tg[i] / m[i], b = tg[i + 1] / m[i], s = a * a + b * b
    if (s > 9) { const k = 3 / Math.sqrt(s); tg[i] = k * a * m[i]; tg[i + 1] = k * b * m[i] }
  }
  let d = `M${pts[0][0].toFixed(1)},${pts[0][1].toFixed(1)}`
  for (let i = 0; i < n - 1; i++) { const h = dx[i] / 3; d += `C${(pts[i][0] + h).toFixed(1)},${(pts[i][1] + h * tg[i]).toFixed(1)} ${(pts[i + 1][0] - h).toFixed(1)},${(pts[i + 1][1] - h * tg[i + 1]).toFixed(1)} ${pts[i + 1][0].toFixed(1)},${pts[i + 1][1].toFixed(1)}` }
  return d
}
/** Squarified treemap: items {value} sorted desc → rects {x, y, w, h}. */
function squarify(items, W, H) {
  const total = sum(items.map(i => i.value)) || 1
  const nodes = items.map(i => ({ ...i, area: i.value / total * W * H }))
  const out = []
  let x = 0, y = 0, w = W, h = H, rest = nodes
  const worst = (row, side) => { const s = sum(row.map(r => r.area)), mx = Math.max(...row.map(r => r.area)), mn = Math.min(...row.map(r => r.area)); return Math.max(side * side * mx / (s * s), (s * s) / (side * side * mn)) }
  while (rest.length) {
    const side = Math.min(w, h)
    let row = [rest[0]], i = 1
    while (i < rest.length && worst([...row, rest[i]], side) <= worst(row, side)) row.push(rest[i++])
    const s = sum(row.map(r => r.area))
    if (w >= h) { const cw = s / h; let cy = y; for (const r of row) { const rh = r.area / cw; out.push({ ...r, x, y: cy, w: cw, h: rh }); cy += rh } x += cw; w -= cw }
    else { const rh = s / w; let cx = x; for (const r of row) { const rw = r.area / rh; out.push({ ...r, x: cx, y, w: rw, h: rh }); cx += rw } y += rh; h -= rh }
    rest = rest.slice(i)
  }
  return out
}

function makeCharts(tip) {
  const rows = (title, list, fmt, total = true) => `<div class="tt">${esc(title)}</div>` + list.map(r => `<div class="tr"><i style="background:${r.color}"></i><span>${esc(r.name)}</span><b>${fmt(r.v)}</b></div>`).join('') +
    (total && list.length > 1 ? `<div class="tr tot"><span>${esc(t().total)}</span><b>${fmt(sum(list.map(r => r.v)))}</b></div>` : '')
  function axes(el, { height, labels, top, xAt, yFmt = fmtTok }) {
    el.innerHTML = ''
    const W = Math.max(240, el.clientWidth), H = height, pad = { l: 38, r: 4, t: 14, b: 22 }
    const svg = svgEl('svg', { viewBox: `0 0 ${W} ${H}`, width: W, height: H, class: 'dshd-svg' }, el)
    const ph = H - pad.t - pad.b, pw = W - pad.l - pad.r
    const g = svgEl('g', {}, svg)
    for (let i = 0; i <= 3; i++) {
      const y = pad.t + ph * (1 - i / 3)
      svgEl('line', { x1: pad.l, x2: W - pad.r, y1: y, y2: y, class: 'grid' + (i ? '' : ' base') }, g)
      if (i) svgEl('text', { x: pad.l - 8, y: y + 3.5, 'text-anchor': 'end', class: 'ylab' }, g).textContent = yFmt(top * i / 3)
    }
    const n = labels.length, step = n <= 8 ? 1 : Math.ceil(n / 6), X = xAt({ pad, pw, n })
    labels.forEach((lb, i) => {
      const last = i === n - 1
      if ((!last && i % step) || (!last && n > 8 && n - 1 - i < step * 0.7)) return
      svgEl('text', { x: X(i), y: H - 4, 'text-anchor': n > 1 && i === 0 && xAt === edge ? 'start' : n > 1 && last && xAt === edge ? 'end' : 'middle', class: 'xlab' }, g).textContent = lb
    })
    return { svg, W, H, pad, ph, pw, X, base: pad.t + ph }
  }
  const edge = ({ pad, pw, n }) => i => (n === 1 ? pad.l + pw / 2 : pad.l + pw * i / (n - 1))
  const band = ({ pad, pw, n }) => i => pad.l + (pw / n) * (i + 0.5)
  const empty = (el, total) => { if (!total) el.insertAdjacentHTML('beforeend', `<div class="dshd-chart-empty">${esc(t().empty)}</div>`) }

  /** Stacked smooth areas with gradient fills, a wipe-in reveal and a crosshair. */
  function area(el, { labels, tips, series, height = 200, fmt = fmtTok }) {
    const n = labels.length
    // Empty series would draw their edge on top of the stack: leave them out of the drawing.
    if (series.some(s => sum(s.values))) series = series.filter(s => sum(s.values))
    const cum = labels.map((_, i) => { let a = 0; return series.map(s => (a += s.values[i] || 0)) })
    const top = niceTop(Math.max(1, ...cum.map(c => c[c.length - 1] ?? 0)), 3)
    const { svg, ph, pw, pad, X, base } = axes(el, { height, labels, top, xAt: edge })
    const Y = v => pad.t + ph * (1 - v / top)
    const id = 'dshd-a' + (++uid), defs = svgEl('defs', {}, svg)
    const g = svgEl('g', { class: 'wipe' }, svg)
    series.forEach((s, si) => {
      const upper = labels.map((_, i) => [X(i), Y(cum[i][si])])
      const lower = labels.map((_, i) => [X(i), si ? Y(cum[i][si - 1]) : base]).reverse()
      if (n === 1) { upper.unshift([pad.l, upper[0][1]]); upper.push([pad.l + pw, upper[upper.length - 1][1]]); lower.splice(0, 1, [pad.l + pw, lower[0][1]]); lower.push([pad.l, lower[0][1]]) }
      const gr = svgEl('linearGradient', { id: `${id}-${si}`, x1: 0, x2: 0, y1: 0, y2: 1 }, defs)
      svgEl('stop', { offset: 0, style: `stop-color:${s.color};stop-opacity:.42` }, gr)
      svgEl('stop', { offset: 1, style: `stop-color:${s.color};stop-opacity:.06` }, gr)
      const up = monotone(upper), lo = monotone(lower).replace(/^M/, 'L')
      svgEl('path', { d: `${up}${lo}Z`, fill: `url(#${id}-${si})` }, g)
      svgEl('path', { d: up, class: 'edge', style: `stroke:${s.color}` }, g)
    })
    // annotate the peak
    const totals = cum.map(c => c[c.length - 1] ?? 0), pk = totals.indexOf(Math.max(...totals))
    if (totals[pk] > 0 && n > 1) {
      svgEl('circle', { cx: X(pk), cy: Y(totals[pk]), r: 3, style: 'fill:var(--t1)' }, g)
      svgEl('text', { x: Math.min(Math.max(X(pk), pad.l + 20), pad.l + pw - 20), y: Y(totals[pk]) - 8, class: 'peak' }, g).textContent = fmt(totals[pk])
    }
    const guide = svgEl('g', { opacity: 0 }, svg)
    const vl = svgEl('line', { y1: pad.t, y2: base, class: 'vline' }, guide)
    const dots = series.map(s => svgEl('circle', { r: 3.5, class: 'dot', style: `fill:${s.color}` }, guide))
    const ov = svgEl('rect', { x: pad.l, y: 0, width: pw, height: base, fill: 'transparent' }, svg)
    ov.addEventListener('mousemove', e => {
      const box = svg.getBoundingClientRect(), x = (e.clientX - box.left) * (svg.viewBox.baseVal.width / box.width)
      const i = Math.max(0, Math.min(n - 1, Math.round(n === 1 ? 0 : (x - pad.l) / pw * (n - 1))))
      guide.setAttribute('opacity', 1); vl.setAttribute('x1', X(i)); vl.setAttribute('x2', X(i))
      dots.forEach((c, si) => { c.setAttribute('cx', X(i)); c.setAttribute('cy', Y(cum[i][si])) })
      tip.show(rows(tips[i], series.map(s => ({ name: s.name, color: s.color, v: s.values[i] || 0 })).reverse(), fmt), e)
    })
    ov.addEventListener('mouseleave', () => { guide.setAttribute('opacity', 0); tip.hide() })
    empty(el, sum(totals))
  }

  /** Columns (optionally stacked). `accent` paints the last column in the accent colour. */
  function columns(el, { labels, tips, series, height = 170, fmt = fmtTok, accentLast = false }) {
    const totals = labels.map((_, i) => sum(series.map(s => s.values[i])))
    const top = niceTop(Math.max(...totals, 1), 3)
    const { svg, pad, ph, pw, X, base } = axes(el, { height, labels, top, xAt: band })
    const n = labels.length, bw = Math.min((pw / n) * 0.56, 34)
    const id = 'dshd-c' + (++uid), defs = svgEl('defs', {}, svg), cols = svgEl('g', {}, svg)
    totals.forEach((tot, i) => {
      if (!tot) return
      const hgt = Math.max(2, ph * tot / top), x = X(i) - bw / 2, r = Math.min(5, bw / 3)
      svgEl('rect', { x, y: base - hgt, width: bw, height: hgt + r, rx: r }, svgEl('clipPath', { id: `${id}-${i}` }, defs))
      const g = svgEl('g', { class: 'col', 'clip-path': `url(#${id}-${i})`, 'data-i': i, style: `animation-delay:${i * 28}ms` }, cols)
      let acc = 0
      for (const s of series) {
        const v = s.values[i] || 0; if (!v) continue
        const h = hgt * v / tot
        const fillc = accentLast ? (i === n - 1 ? 'var(--accent)' : 'var(--ghost2)') : s.color
        svgEl('rect', { x, y: base - acc - h, width: bw, height: h + 0.5, style: `fill:${fillc}` }, g)
        acc += h
      }
    })
    const hov = svgEl('g', {}, svg)
    labels.forEach((_, i) => {
      svgEl('rect', { x: pad.l + (pw / n) * i, y: 0, width: pw / n, height: base, fill: 'transparent' }, hov).addEventListener('mousemove', e => {
        svg.classList.add('hovering')
        cols.querySelectorAll('.col').forEach(c => c.classList.toggle('active', +c.dataset.i === i))
        tip.show(rows(tips[i], series.filter(s => s.values[i]).map(s => ({ name: s.name, color: s.color, v: s.values[i] })), fmt), e)
      })
    })
    hov.addEventListener('mouseleave', () => { svg.classList.remove('hovering'); tip.hide() })
    empty(el, sum(totals))
  }

  /** Multi-line chart with a soft area under the first series. */
  function lines(el, { labels, tips, series, height = 170, fmt = fmtNum }) {
    const top = niceTop(Math.max(1, ...series.flatMap(s => s.values)), 3)
    const { svg, pad, ph, pw, X, base } = axes(el, { height, labels, top, xAt: edge, yFmt: v => fmtTok(v) })
    const n = labels.length, Y = v => pad.t + ph * (1 - v / top)
    const id = 'dshd-l' + (++uid), defs = svgEl('defs', {}, svg), g = svgEl('g', {}, svg)
    series.forEach((s, si) => {
      const d = monotone(s.values.map((v, i) => [X(i), Y(v)]))
      if (si === 0) {
        const gr = svgEl('linearGradient', { id, x1: 0, x2: 0, y1: 0, y2: 1 }, defs)
        svgEl('stop', { offset: 0, style: `stop-color:${s.color};stop-opacity:.2` }, gr)
        svgEl('stop', { offset: 1, style: `stop-color:${s.color};stop-opacity:0` }, gr)
        svgEl('path', { d: `${d}L${X(n - 1)},${base}L${X(0)},${base}Z`, fill: `url(#${id})`, class: 'wipe' }, g)
      }
      svgEl('path', { d, class: 'line', pathLength: 1, style: `stroke:${s.color};animation-delay:${si * 120}ms` }, g)
    })
    const guide = svgEl('g', { opacity: 0 }, svg)
    const vl = svgEl('line', { y1: pad.t, y2: base, class: 'vline' }, guide)
    const dots = series.map(s => svgEl('circle', { r: 3.5, class: 'dot', style: `fill:${s.color}` }, guide))
    const ov = svgEl('rect', { x: pad.l, y: 0, width: pw, height: base, fill: 'transparent' }, svg)
    ov.addEventListener('mousemove', e => {
      const box = svg.getBoundingClientRect(), x = (e.clientX - box.left) * (svg.viewBox.baseVal.width / box.width)
      const i = Math.max(0, Math.min(n - 1, Math.round(n === 1 ? 0 : (x - pad.l) / pw * (n - 1))))
      guide.setAttribute('opacity', 1); vl.setAttribute('x1', X(i)); vl.setAttribute('x2', X(i))
      dots.forEach((c, si) => { c.setAttribute('cx', X(i)); c.setAttribute('cy', Y(series[si].values[i])) })
      tip.show(rows(tips[i], series.map(s => ({ name: s.name, color: s.color, v: s.values[i] })), fmt), e)
    })
    ov.addEventListener('mouseleave', () => { guide.setAttribute('opacity', 0); tip.hide() })
    empty(el, sum(series.flatMap(s => s.values)))
  }

  /** Donut with sweep-in, hover focus and a live centre label. Returns a `play` function for the reveal. */
  function donut(el, { items, fmt = fmtTok, label }) {
    el.innerHTML = ''
    const svg = svgEl('svg', { viewBox: '0 0 200 200', class: 'dshd-donut' }, el)
    const C = 2 * Math.PI * 74, total = sum(items.map(i => i.value)) || 1
    svgEl('circle', { cx: 100, cy: 100, r: 74, class: 'bg' }, svg)
    const g = svgEl('g', { transform: 'rotate(-90 100 100)' }, svg)
    const gap = items.length > 1 ? 2.5 : 0
    let acc = 0
    const segs = items.map(it => {
      const len = Math.max(0, it.value / total * C - gap), off = acc
      acc += it.value / total * C
      const c = svgEl('circle', { cx: 100, cy: 100, r: 74, class: 'seg', style: `stroke:${it.color}`, 'stroke-dasharray': `0 ${C}`, 'stroke-dashoffset': -off }, g)
      return { c, len, it }
    })
    const cv = svgEl('text', { x: 100, y: 104, class: 'cv' }, svg); cv.textContent = fmt(total)
    const ck = svgEl('text', { x: 100, y: 124, class: 'ck' }, svg); ck.textContent = label
    segs.forEach(({ c, it }) => {
      c.addEventListener('mouseenter', () => { cv.textContent = pct(it.value / total); ck.textContent = it.name.length > 18 ? it.name.slice(0, 17) + '…' : it.name })
      c.addEventListener('mouseleave', () => { cv.textContent = fmt(total); ck.textContent = label })
    })
    return () => tween(1200, p => segs.forEach(({ c, len }) => c.setAttribute('stroke-dasharray', `${len * p} ${C}`)))
  }

  /** 24-hour polar bar clock. */
  function clock(el, { values, fmt = fmtTok, peakLabel }) {
    el.innerHTML = ''
    const svg = svgEl('svg', { viewBox: '0 0 240 240', class: 'dshd-clock' }, el)
    const cx = 120, r0 = 54, r1 = 102, max = Math.max(1, ...values)
    svgEl('circle', { cx, cy: cx, r: r0 - 8, class: 'ring' }, svg)
    svgEl('circle', { cx, cy: cx, r: r1 + 4, class: 'ring' }, svg)
    for (const [h, lab] of [[0, '00'], [6, '06'], [12, '12'], [18, '18']]) {
      const a = h / 24 * 2 * Math.PI - Math.PI / 2
      svgEl('text', { x: cx + Math.cos(a) * 113, y: cx + Math.sin(a) * 113, class: 'lab' }, svg).textContent = lab
    }
    const bars = values.map((v, h) => {
      const a = (h + 0.5) / 24 * 2 * Math.PI - Math.PI / 2, len = v > 0 ? Math.max(4, (v / max) * (r1 - r0)) : 0
      const ln = svgEl('line', { x1: cx + Math.cos(a) * r0, y1: cx + Math.sin(a) * r0, x2: cx + Math.cos(a) * r0, y2: cx + Math.sin(a) * r0, class: v > 0 ? 'hr' : 'hr z', style: v > 0 ? `stroke:color-mix(in srgb, var(--accent) ${35 + 65 * v / max}%, transparent)` : '' }, svg)
      if (!v) { ln.setAttribute('x2', cx + Math.cos(a) * (r0 + 2)); ln.setAttribute('y2', cx + Math.sin(a) * (r0 + 2)) }
      ln.addEventListener('mousemove', e => { ln.classList.add('focus'); tip.show(`<div class="tt">${String(h).padStart(2, '0')}:00 – ${String((h + 1) % 24).padStart(2, '0')}:00</div><div class="tr"><span>${fmt(v)}</span></div>`, e) })
      ln.addEventListener('mouseleave', () => { ln.classList.remove('focus'); tip.hide() })
      return { ln, a, len }
    })
    const nh = new Date().getHours() + new Date().getMinutes() / 60, na = nh / 24 * 2 * Math.PI - Math.PI / 2
    svgEl('line', { x1: cx + Math.cos(na) * (r1 + 1), y1: cx + Math.sin(na) * (r1 + 1), x2: cx + Math.cos(na) * (r1 + 8), y2: cx + Math.sin(na) * (r1 + 8), class: 'now' }, svg)
    const peak = values.indexOf(max)
    const cv = svgEl('text', { x: cx, y: cx + 6, class: 'cv' }, svg); cv.textContent = sum(values) ? `${String(peak).padStart(2, '0')}:00` : '—'
    svgEl('text', { x: cx, y: cx + 24, class: 'ck' }, svg).textContent = peakLabel
    return () => tween(1100, p => bars.forEach(({ ln, a, len }) => { if (!len) return; const r = r0 + len * p; ln.setAttribute('x2', cx + Math.cos(a) * r); ln.setAttribute('y2', cx + Math.sin(a) * r) }))
  }

  /** Progress ring. */
  function gauge(el, { value, label }) {
    el.innerHTML = ''
    const svg = svgEl('svg', { viewBox: '0 0 150 150', class: 'dshd-gauge' }, el)
    const defs = svgEl('defs', {}, svg), gr = svgEl('linearGradient', { id: 'dshd-gauge-grad', x1: 0, x2: 1, y1: 0, y2: 1 }, defs)
    svgEl('stop', { offset: 0, style: 'stop-color:var(--accent)' }, gr); svgEl('stop', { offset: 1, style: 'stop-color:color-mix(in srgb, var(--accent) 50%, var(--warm))' }, gr)
    const C = 2 * Math.PI * 62
    svgEl('circle', { cx: 75, cy: 75, r: 62, class: 'bg' }, svg)
    const fg = svgEl('circle', { cx: 75, cy: 75, r: 62, class: 'fg', transform: 'rotate(-90 75 75)', 'stroke-dasharray': `0 ${C}` }, svg)
    const cv = svgEl('text', { x: 75, y: 82, class: 'cv' }, svg); cv.textContent = value == null ? '—' : '0%'
    svgEl('text', { x: 75, y: 102, class: 'ck' }, svg).textContent = label
    return () => { if (value != null) tween(1300, p => { fg.setAttribute('stroke-dasharray', `${C * value * p} ${C}`); cv.textContent = `${Math.round(value * p * 100)}%` }) }
  }

  /** Squarified treemap of HTML tiles. */
  function treemap(el, { items, fmt = fmtNum }) {
    el.innerHTML = ''
    const W = Math.max(240, el.clientWidth), H = el.clientHeight || 230, G = 3
    const rects = squarify(items.filter(i => i.value > 0).sort((a, b) => b.value - a.value), W + G, H + G)
    el.innerHTML = rects.map((r, i) => {
      const w = r.w - G, h = r.h - G, size = w < 44 || h < 30 ? 'xs' : w < 90 || h < 52 ? 'sm' : ''
      return `<div class="dshd-tile ${size}" data-i="${i}" style="--c:${r.color};left:${r.x}px;top:${r.y}px;width:${w}px;height:${h}px;animation-delay:${i * 45}ms"><b>${esc(r.name)}</b><span>${esc(fmt(r.value))}</span></div>`
    }).join('')
    el.onmousemove = e => { const n = e.target.closest('.dshd-tile'); if (!n) return tip.hide(); const r = rects[+n.dataset.i]; tip.show(`<div class="tt">${esc(r.group)}</div><div class="tr"><i style="background:${r.color}"></i><span>${esc(r.name)}</span><b>${fmt(r.value)}</b></div>`, e) }
    el.onmouseleave = tip.hide
  }
  return { area, columns, lines, donut, clock, gauge, treemap }
}

/** Inline micro charts for the stat strip. */
function microLine(values) {
  const n = values.length, max = Math.max(1, ...values)
  if (n < 2) return ''
  const pts = values.map((v, i) => [i / (n - 1) * 100, 24 - v / max * 22])
  const d = monotone(pts)
  return `<svg class="dshd-micro" viewBox="0 0 100 26" preserveAspectRatio="none"><defs><linearGradient id="dshd-spark" x1="0" x2="0" y1="0" y2="1"><stop offset="0" style="stop-color:var(--accent);stop-opacity:.28"/><stop offset="1" style="stop-color:var(--accent);stop-opacity:0"/></linearGradient></defs>
    <path class="ar" d="${d}L100,26L0,26Z"/><path class="ln" pathLength="1" d="${d}"/></svg>`
}
function microBars(values) {
  const n = values.length, max = Math.max(1, ...values), w = 100 / n
  const peak = values.indexOf(Math.max(...values))
  return `<svg class="dshd-micro" viewBox="0 0 100 26" preserveAspectRatio="none">${values.map((v, i) => {
    const h = v ? Math.max(1.5, v / max * 24) : 1
    return `<rect class="b ${i === peak && v ? 'hi' : ''}" x="${(i * w + w * 0.18).toFixed(2)}" y="${(26 - h).toFixed(2)}" width="${(w * 0.64).toFixed(2)}" height="${h.toFixed(2)}" rx=".6" style="animation-delay:${i * 18}ms"/>`
  }).join('')}</svg>`
}
const microDots = (n, live) => `<div class="dshd-dots">${Array.from({ length: 14 }, (_, i) => { const on = i >= 14 - Math.min(14, n); return `<i class="${on ? (live && i === 13 ? 'on now' : 'on') : ''}" style="animation-delay:${i * 35}ms"></i>` }).join('')}</div>`

/* ================================================================== page */
const UI_KEY = 'dsh-dashboard.ui'
function mount(root, { api, account }) {
  const ui = Object.assign({ currency: 'native', tab: 'profile', heat: 'daily', hRange: 30, hGroup: 'feature', sRange: 30, tRange: 30, rRange: 30 }, (() => { try { return JSON.parse(localStorage.getItem(UI_KEY)) || {} } catch { return {} } })())
  // Saved state may come from an older version, or be edited by hand: keep only values the page knows.
  const DEFAULT_UI = { currency: 'native', tab: 'profile', heat: 'daily', hRange: 30, hGroup: 'feature', sRange: 30, tRange: 30, rRange: 30 }
  const allowed = { tab: ['profile', 'usage'], heat: ['daily', 'weekly', 'cumulative'], hGroup: ['feature', 'model'], hRange: [7, 30, 90], tRange: [7, 30, 90], rRange: [7, 30, 90], sRange: [7, 30, 90, 'all'], currency: ['native', ...CURRENCIES] }
  for (const k of Object.keys(ui)) if (!allowed[k] || !allowed[k].includes(ui[k])) ui[k] = DEFAULT_UI[k]
  for (const k of Object.keys(ui)) if (ui[k] === undefined) delete ui[k]
  const saveUi = () => { try { localStorage.setItem(UI_KEY, JSON.stringify(ui)) } catch { /* private mode */ } }
  const S = { stats: null, error: null, loading: false, profile: {}, account: null, balance: undefined, rates: null, fetchedAt: null }
  const disposers = []
  const on = (target, type, fn, opts) => { target.addEventListener(type, fn, opts); disposers.push(() => target.removeEventListener(type, fn, opts)) }

  const tipEl = Object.assign(document.createElement('div'), { className: 'dshd-tip' })
  const toastEl = Object.assign(document.createElement('div'), { className: 'dshd-toast' })
  document.body.append(tipEl, toastEl)
  disposers.push(() => { tipEl.remove(); toastEl.remove() })
  const tip = {
    show(html, e) {
      tipEl.innerHTML = html; tipEl.classList.add('show')
      const r = tipEl.getBoundingClientRect()
      let x = e.clientX + 14, y = e.clientY + 14
      if (x + r.width > innerWidth - 8) x = e.clientX - r.width - 14
      if (y + r.height > innerHeight - 8) y = e.clientY - r.height - 14
      tipEl.style.transform = `translate(${x}px, ${y}px)`
    },
    hide() { tipEl.classList.remove('show') },
  }
  let toastT
  const toast = msg => { toastEl.textContent = msg; toastEl.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => toastEl.classList.remove('show'), 2000) }
  const charts = makeCharts(tip)

  // Reveal-on-scroll: sections fade up, their CSS animations start, count-ups and tweens run once.
  const io = new IntersectionObserver(entries => {
    for (const e of entries) {
      if (!e.isIntersecting) continue
      const el = e.target
      io.unobserve(el)
      el.classList.add('in')
      el.querySelectorAll('[data-count]').forEach(runCount)
      ;(el._plays ?? []).forEach(fn => fn())
      el._plays = []
    }
  }, { threshold: 0.12 })
  disposers.push(() => io.disconnect())
  const observe = scope => scope.querySelectorAll('.dshd-rv:not(.in)').forEach(n => io.observe(n))
  /** Run `play` when `node`'s reveal section comes into view (now, if it already has). */
  const onReveal = (node, play) => {
    if (!play) return
    const sec = node.closest('.dshd-rv')
    if (sec && !sec.classList.contains('in')) { (sec._plays ??= []).push(play); return }
    // A section that was already on screen before a refresh shows its final state at once.
    instant = !!sec?.classList.contains('still'); try { play() } finally { instant = false }
  }
  function runCount(node) {
    const to = Number(node.dataset.count) || 0, f = FORMATS[node.dataset.fmt] ?? fmtNum
    tween(1100, p => { node.textContent = f(to * p) })
  }

  root.classList.add('dshd')
  root.innerHTML = `
    <h1 class="dshd-heading"></h1><p class="dshd-intro"></p>
    <div class="dshd-bar"><div class="dshd-tabs" role="tablist" style="display:flex;gap:22px"></div><span class="dshd-ind"></span><div class="dshd-bar-side"></div></div>
    <div class="dshd-body"></div>`
  const $ = s => root.querySelector(s)

  /* ---------- identity & data ---------- */
  const identity = () => {
    const p = S.profile, a = S.account
    return {
      name: p.name || a?.name || t().defaultName,
      avatar: p.avatar?.type === 'image' ? p.avatar : a?.avatarUrl ? { type: 'url', src: a.avatarUrl } : { type: 'default' },
      handle: p.handle || null, bio: p.bio || null, visibility: p.visibility === 'public' ? 'public' : 'private', sites: p.sites || [],
    }
  }
  async function saveProfile(patch, okMsg) {
    try { const r = await api('profile', patch); S.profile = r.profile || {}; render(true); if (okMsg) toast(okMsg) }
    catch (error) { toast(fill(t().saveFailed, { error: error.message })); render(true) }
  }
  async function load(force) {
    if (S.loading) return
    S.loading = true; S.error = null; renderBar()
    try {
      const [stats, prof] = await Promise.all([api('stats'), force && S.stats ? { profile: S.profile } : api('profile')])
      S.stats = stats.stats; S.profile = prof.profile || {}; S.fetchedAt = new Date()
    } catch (error) { S.error = error.message || String(error) }
    S.loading = false
    render(true)
  }
  async function loadAccount() {
    if (!account) return
    try {
      const r = await account(); if (!r) return
      S.account = r.profile ?? null; S.balance = r.balance
      if (r.balance?.status === 'ready' && !S.rates) S.rates = (await api('rates').catch(() => null))?.rates ?? null
      if (S.stats) render(true)
    }
    catch { S.balance = { status: 'failed' } }
  }
  const day = key => S.stats?.days?.[key]
  const keysEnding = (n, end = new Date()) => Array.from({ length: n }, (_, i) => dayKey(addDays(end, i - n + 1)))
  const color = i => `var(--c${(i % 6) + 1})`

  /* ---------- shell ---------- */
  function renderBar() {
    const s = t()
    $('.dshd-heading').textContent = s.title
    $('.dshd-intro').textContent = s.intro
    $('.dshd-tabs').innerHTML = ['profile', 'usage'].map(k => `<button class="dshd-tab" role="tab" aria-selected="${ui.tab === k}" data-tab="${k}" data-active="${ui.tab === k}">${esc(s.tabs[k])}</button>`).join('')
    $('.dshd-bar-side').innerHTML = `${S.fetchedAt ? esc(fill(s.updated, { time: S.fetchedAt.toLocaleTimeString(uiLocale(), { hour: '2-digit', minute: '2-digit' }) })) : ''}
      <button class="dshd-iconbtn ${S.loading ? 'spin' : ''}" data-act="refresh" title="${esc(s.refresh)}" aria-label="${esc(s.refresh)}">${icon('refresh')}</button>`
    requestAnimationFrame(moveInd)
  }
  function moveInd() {
    const a = root.querySelector('.dshd-tab[data-active=true]'), ind = $('.dshd-ind')
    if (!a || !ind) return
    ind.style.left = `${a.offsetLeft}px`; ind.style.width = `${a.offsetWidth}px`
  }
  function knobs(scope = root) {
    scope.querySelectorAll('.dshd-seg').forEach(seg => {
      let k = seg.querySelector('.knob'); if (!k) { k = document.createElement('span'); k.className = 'knob'; seg.prepend(k) }
      const b = seg.querySelector('button[data-on=true]'); if (!b) { k.style.width = '0'; return }
      k.style.left = `${b.offsetLeft}px`; k.style.width = `${b.offsetWidth}px`
    })
  }
  /** Rebuild the page. With `keep`, sections already revealed stay as they were (no replayed animation). */
  function render(keep = false) {
    renderBar()
    const body = $('.dshd-body'), s = t()
    const seen = keep && S.drawnTab === ui.tab ? [...body.querySelectorAll('.dshd-rv')].map(n => n.classList.contains('in')) : []
    if (!S.stats) {
      body.innerHTML = S.error
        ? `<div class="dshd-state">${esc(fill(s.loadFailed, { error: S.error }))}<button class="dshd-btn" data-act="refresh">${esc(s.retry)}</button></div>`
        : `<div class="dshd-skel"><i style="width:40%;height:30px"></i><i style="width:70%"></i><i></i><i style="width:85%"></i><i style="height:120px"></i></div>`
      return
    }
    body.innerHTML = `<div class="dshd-view ${seen.length ? 'kept' : ''}">${ui.tab === 'usage' ? usageHtml() : profileHtml()}</div>`
    body.querySelectorAll('.dshd-rv').forEach((n, i) => {
      if (!seen[i]) return
      n.classList.add('in', 'still')
      n.querySelectorAll('[data-count]').forEach(c => { c.textContent = (FORMATS[c.dataset.fmt] ?? fmtNum)(Number(c.dataset.count) || 0) })
    })
    S.drawnTab = ui.tab
    if (ui.tab === 'usage') drawUsage(); else drawProfile()
    knobs(); observe(body)
  }

  /* ---------- shared bits ---------- */
  const head = (no, title, ctl = '') => `<div class="dshd-head"><h2><small>${no}</small>${esc(title)}</h2>${ctl ? `<div class="dshd-ctl">${ctl}</div>` : ''}</div>`
  const seg = (ctl, opts) => `<div class="dshd-seg" data-ctl="${ctl}">${opts.map(([v, label]) => `<button data-v="${v}" data-on="${String(ui[ctl]) === String(v)}" aria-pressed="${String(ui[ctl]) === String(v)}">${esc(label)}</button>`).join('')}</div>`
  const ranges = (extra = []) => [[7, t().r7], [30, t().r30], [90, t().r90], ...extra]
  const labelsFor = keys => ({ labels: keys.map(k => md(parseDay(k))), tips: keys.map(k => mdy(parseDay(k))) })
  function modelSeries(keys, field) {
    const names = S.stats.models.map(m => m.name), top = names.slice(0, 5)
    const series = top.map((name, i) => ({ name, color: color(i), values: keys.map(k => day(k)?.[field]?.[name] || 0) }))
    if (names.length > 5) series.push({ name: t().other, color: 'var(--t3)', values: keys.map(k => sum(Object.entries(day(k)?.[field] || {}).filter(([n]) => !top.includes(n)).map(([, v]) => v))) })
    return series
  }

  /* ---------- profile tab ---------- */
  function profileHtml() {
    const s = t(), id = identity(), st = S.stats.totals
    const past = keysEnding(90).map(k => day(k)?.tokens || 0)
    let acc = st.tokens - sum(past)
    const cum = past.map(v => (acc += v))
    const last30 = keysEnding(30).map(k => day(k)?.tokens || 0)
    const since = st.firstDay ? fill(s.since, { date: parseDay(st.firstDay).toLocaleDateString(uiLocale(), { year: 'numeric', month: 'short' }) }) : s.newHere
    const ratio = st.longestTurnMs ? Math.min(1, st.avgTurnMs / st.longestTurnMs) : 0
    return `
      <section class="dshd-id dshd-rv">
        <button class="dshd-avwrap" data-act="edit" title="${esc(s.avatarHint)}"><span class="dshd-av xl" data-av></span><span class="dshd-cam">${icon('camera')}</span>${st.currentStreak > 0 ? '<span class="dshd-live"></span>' : ''}</button>
        <div class="dshd-who">
          <h2 class="dshd-name" data-name title="${esc(s.renameHint)}">${esc(id.name)}</h2>
          ${id.bio ? `<p class="dshd-bio">${esc(id.bio)}</p>` : ''}
          <div class="dshd-sub">${id.handle ? `<span>@${esc(id.handle)}</span><span class="dot"></span>` : ''}<span>${esc(since)}</span><span class="dot"></span>
            <button class="dshd-pill" data-act="visibility">${icon(id.visibility === 'public' ? 'globe' : 'lock')}${esc(id.visibility === 'public' ? s.public : s.private)}</button></div>
        </div>
        <div class="dshd-actions">
          <button class="dshd-btn" data-act="edit">${icon('pencil')}${esc(s.edit)}</button>
          <button class="dshd-iconbtn" data-act="share" title="${esc(s.share)}" aria-label="${esc(s.share)}">${icon('copy')}</button>
        </div>
      </section>
      <section class="dshd-stats dshd-rv">
        <div class="dshd-stat"><div class="dshd-k">${esc(s.stats.tokens)}</div><div class="v">${count(st.tokens, 'tok')}</div>${microLine(cum)}</div>
        <div class="dshd-stat"><div class="dshd-k">${esc(s.stats.peak)}</div><div class="v">${count(st.peakDay?.tokens || 0, 'tok')}</div>${microBars(last30)}</div>
        <div class="dshd-stat"><div class="dshd-k">${esc(s.stats.task)}</div><div class="v">${count(st.longestTurnMs, 'dur')}</div>
          <div class="dshd-track" style="--w:100%;--m:${(ratio * 100).toFixed(1)}%" title="${esc(fill(s.avg, { v: fmtDur(st.avgTurnMs) }))}"><i></i><b></b></div></div>
        <div class="dshd-stat"><div class="dshd-k">${esc(s.stats.longest)}</div><div class="v">${count(st.longestStreak, 'days')}</div>${microDots(st.longestStreak)}</div>
        <div class="dshd-stat ${st.currentStreak ? 'live' : ''}"><div class="dshd-k">${esc(s.stats.current)}</div><div class="v">${count(st.currentStreak, 'days')}</div>${microDots(st.currentStreak, true)}</div>
      </section>
      <section class="dshd-sec dshd-rv">${head('01', s.sec.activity, seg('heat', [['daily', s.heat.daily], ['weekly', s.heat.weekly], ['cumulative', s.heat.cumulative]]))}
        <div class="dshd-heat-scroll"><div class="dshd-heat"></div><div class="dshd-months"></div></div>
        <div class="dshd-foot"><span class="dshd-heat-sum"></span><span class="dshd-legend">${esc(s.heat.less)} <i class="dshd-cell"></i><i class="dshd-cell l1"></i><i class="dshd-cell l2"></i><i class="dshd-cell l3"></i><i class="dshd-cell l4"></i> ${esc(s.heat.more)}</span></div>
      </section>
      <section class="dshd-sec dshd-rv">${head('02', s.sec.rhythm)}
        <div class="dshd-grid2">
          <div class="dshd-panel"><div class="dshd-panel-t"><span class="dshd-k">${esc(s.rhythm.byHour)}</span></div><div data-chart="clock"></div></div>
          <div class="dshd-panel"><div class="dshd-panel-t"><span class="dshd-k">${esc(s.rhythm.byDay)}</span></div><div class="dshd-week" data-chart="week"></div>${factsHtml()}</div>
        </div>
      </section>
      <section class="dshd-sec dshd-rv">${head('03', s.sec.models)}
        <div class="dshd-grid2">
          <div class="dshd-panel"><div data-chart="donut"></div></div>
          <div class="dshd-panel">${modelListHtml()}</div>
        </div>
      </section>
      <section class="dshd-sec dshd-rv">${head('04', s.sec.tools)}
        ${S.stats.tools.length ? `<div class="dshd-tree" data-chart="tree"></div><div class="dshd-chips">${S.stats.tools.map(g => `<span><i style="background:${TOOL_COLORS[g.key] ?? TOOL_COLORS.other}"></i>${esc(toolName(g))} <small>${fmtNum(g.calls)}</small></span>`).join('')}</div>`
          : `<p class="dshd-note" style="padding:0">${esc(s.tools.empty)}</p>`}
      </section>
      <section class="dshd-sec dshd-rv">${head('05', s.sec.showcase, id.sites.length ? `<button class="dshd-btn ghost" data-act="add-site">${icon('plus')}${esc(s.addSite)}</button>` : '')}
        ${id.sites.length ? `<div class="dshd-sites">${id.sites.map((site, i) => {
          let host = site.url; try { host = new URL(site.url).host } catch { /* keep */ }
          return `<a class="dshd-site" href="${esc(site.url)}" target="_blank" rel="noopener noreferrer"><div class="dshd-site-thumb" style="--h:${hueOf(host)}">${esc(site.title.slice(0, 1).toUpperCase())}</div>
            <div class="dshd-site-meta"><b>${esc(site.title)}</b><span>${esc(host)}</span></div><button class="dshd-site-x" data-act="rm-site" data-i="${i}" aria-label="${esc(s.remove)}">${icon('x')}</button></a>`
        }).join('')}</div>`
          : `<div class="dshd-empty"><div class="dshd-illus" aria-hidden="true"><span></span><span></span><span>${icon('globe')}</span></div><span>${esc(s.showcaseEmpty)}</span><button class="dshd-btn" data-act="add-site">${icon('plus')}${esc(s.addSite)}</button></div>`}
      </section>`
  }
  const hours = () => Array.from({ length: 24 }, (_, h) => sum(Array.from({ length: 7 }, (_, d) => S.stats.clock?.[d * 24 + h] || 0)))
  const weekdays = () => Array.from({ length: 7 }, (_, d) => sum((S.stats.clock || []).slice(d * 24, d * 24 + 24)))
  function factsHtml() {
    const s = t(), st = S.stats.totals, hs = hours(), wd = weekdays()
    const ph = sum(hs) ? hs.indexOf(Math.max(...hs)) : null, bd = sum(wd) ? wd.indexOf(Math.max(...wd)) : null
    const dayName = d => new Date(2026, 0, 4 + d).toLocaleDateString(uiLocale(), { weekday: 'short' })
    const f = (k, v) => `<div class="dshd-fact"><span class="dshd-k">${esc(k)}</span><strong>${v}</strong></div>`
    return `<div class="dshd-facts" style="grid-template-columns:repeat(2,1fr)">
      ${f(s.rhythm.busiest, bd == null ? '—' : esc(dayName(bd)))}${f(s.rhythm.avgTask, count(st.avgTurnMs, 'dur'))}</div>`
  }
  function modelListHtml() {
    const s = t(), ms = S.stats.models.slice(0, 5), total = sum(S.stats.models.map(m => m.tokens)) || 1
    const efforts = S.stats.efforts, et = sum(efforts.map(e => e.replies)) || 1
    const shades = ['var(--accent)', 'color-mix(in srgb, var(--accent) 65%, transparent)', 'color-mix(in srgb, var(--accent) 40%, transparent)', 'var(--warm)', 'var(--ghost2)']
    return `<div class="dshd-panel-t"><span class="dshd-k">${esc(s.models.share)}</span></div>
      <div class="dshd-list">${ms.length ? ms.map((m, i) => `<div class="dshd-li"><i style="background:${color(i)}"></i>
        <div class="n"><b title="${esc(m.name)}">${esc(m.name)}</b><span class="bar" style="--c:${color(i)}"><i style="--w:${(m.tokens / total * 100).toFixed(1)}%;animation-delay:${i * 90}ms"></i></span></div>
        <div class="v">${pct(m.tokens / total)}<small>${fmtTok(m.tokens)}</small></div></div>`).join('') : `<p class="dshd-note" style="padding:0">${esc(s.empty)}</p>`}</div>
      ${efforts.length ? `<div class="dshd-panel-t" style="margin-top:16px"><span class="dshd-k">${esc(s.models.effort)}</span></div>
      <div class="dshd-stack">${efforts.map((e, i) => `<i style="--f:${e.replies};--c:${shades[i % shades.length]};animation-delay:${i * 80}ms" title="${esc(s.efforts[e.name] ?? e.name)} · ${pct(e.replies / et)}"></i>`).join('')}</div>
      <div class="dshd-chips" style="margin-top:8px">${efforts.map((e, i) => `<span><i style="background:${shades[i % shades.length]}"></i>${esc(s.efforts[e.name] ?? e.name)} <small>${pct(e.replies / et)}</small></span>`).join('')}</div>` : ''}`
  }
  function drawProfile() {
    const s = t(), id = identity()
    root.querySelectorAll('[data-av]').forEach(n => paintAvatar(n, id.avatar))
    drawHeat()
    // rhythm
    const clockEl = root.querySelector('[data-chart=clock]')
    onReveal(clockEl, charts.clock(clockEl, { values: hours(), peakLabel: s.rhythm.peakHour }))
    const wd = weekdays(), order = [1, 2, 3, 4, 5, 6, 0], max = Math.max(1, ...wd), top = wd.indexOf(Math.max(...wd)), today = new Date().getDay()
    root.querySelector('[data-chart=week]').innerHTML = order.map((d, i) => `<div class="${sum(wd) && d === top ? 'top' : ''} ${d === today ? 'today' : ''}" data-d="${d}">
      <i style="--h:${(wd[d] / max * 100).toFixed(1)}%;animation-delay:${i * 60}ms"></i><span>${esc(new Date(2026, 0, 4 + d).toLocaleDateString(uiLocale(), { weekday: 'narrow' }))}</span></div>`).join('')
    const weekEl = root.querySelector('[data-chart=week]')
    weekEl.onmousemove = e => { const c = e.target.closest('[data-d]'); if (!c) return tip.hide(); const d = +c.dataset.d; tip.show(`<div class="tt">${esc(new Date(2026, 0, 4 + d).toLocaleDateString(uiLocale(), { weekday: 'long' }))}</div><div class="tr"><span>${fmtTok(wd[d])}</span></div>`, e) }
    weekEl.onmouseleave = tip.hide
    // models
    const donutEl = root.querySelector('[data-chart=donut]')
    const ms = S.stats.models
    const items = ms.slice(0, 5).map((m, i) => ({ name: m.name, value: m.tokens, color: color(i) }))
    if (ms.length > 5) items.push({ name: t().other, value: sum(ms.slice(5).map(m => m.tokens)), color: 'var(--t3)' })
    onReveal(donutEl, charts.donut(donutEl, { items, label: s.kpi.tokens.toUpperCase() }))
    // tools
    const treeEl = root.querySelector('[data-chart=tree]')
    if (treeEl) charts.treemap(treeEl, { items: S.stats.tools.flatMap(g => g.top.map(x => ({ name: x.name, value: x.calls, color: TOOL_COLORS[g.key] ?? TOOL_COLORS.other, group: toolName(g) }))) })
    bindIdentity()
  }
  function bindIdentity() {
    const nameEl = root.querySelector('[data-name]')
    nameEl.addEventListener('click', () => {
      if (nameEl.isContentEditable) return
      nameEl.contentEditable = 'plaintext-only'
      if (nameEl.contentEditable !== 'plaintext-only') nameEl.contentEditable = 'true'
      nameEl.focus()
      const r = document.createRange(); r.selectNodeContents(nameEl); const sel = getSelection(); sel.removeAllRanges(); sel.addRange(r)
    })
    const finish = commit => {
      if (!nameEl.isContentEditable) return
      nameEl.contentEditable = 'false'
      const v = nameEl.textContent.replace(/\s+/g, ' ').trim().slice(0, 32)
      if (commit && !v && S.profile.name) saveProfile({ name: null }, t().saved)
      else if (commit && v && v !== identity().name) saveProfile({ name: v }, t().saved)
      else nameEl.textContent = identity().name
    }
    nameEl.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); finish(true) } if (e.key === 'Escape') { e.preventDefault(); finish(false) } })
    nameEl.addEventListener('blur', () => finish(true))
    bindDrop(root.querySelector('.dshd-avwrap'), f => processImage(f).then(src => saveProfile({ avatar: { type: 'image', src } }, t().saved)).catch(e => toast(e.message)))
  }
  function drawHeat() {
    const year = new Date().getFullYear(), first = new Date(year, 0, 1), firstDow = first.getDay()
    const nDays = Math.round((new Date(year + 1, 0, 1) - first) / 864e5)
    const cols = Math.ceil((nDays + firstDow) / 7), today = dayKey(new Date())
    const grid = root.querySelector('.dshd-heat'), months = root.querySelector('.dshd-months')
    if (!grid) return
    grid.style.setProperty('--cols', cols); months.style.setProperty('--cols', cols)
    const colDays = Array.from({ length: cols }, () => [])
    const vals = Object.entries(S.stats.days).filter(([k, d]) => k.startsWith(String(year)) && d.tokens > 0).map(([, d]) => d.tokens).sort((a, b) => a - b)
    const q = p => vals[Math.floor(p * (vals.length - 1))] || 0
    const th = [q(0.25), q(0.55), q(0.85)], top = vals[vals.length - 1]
    let html = ''
    const cells = []
    for (let i = 0; i < cols * 7; i++) {
      const di = i - firstDow, col = Math.floor(i / 7)
      if (di < 0 || di >= nDays) { html += '<i class="dshd-cell pad"></i>'; cells.push(null); continue }
      const key = dayKey(addDays(first, di)), tokens = day(key)?.tokens || 0, fut = key > today
      colDays[col].push({ key, tokens, fut })
      cells.push({ key, tokens, fut, col, row: i % 7 })
      html += `<i class="dshd-cell" style="--d:${col * 9}ms"></i>`
    }
    grid.innerHTML = html
    months.innerHTML = Array.from({ length: 12 }, (_, m) => {
      const doy = Math.round((new Date(year, m, 1) - first) / 864e5)
      return `<span style="grid-column:${Math.floor((doy + firstDow) / 7) + 1}">${esc(new Date(year, m, 1).toLocaleDateString(uiLocale(), { month: 'short' }))}</span>`
    }).join('')
    const nodes = grid.children
    let acc = 0
    const sums = colDays.map(ds => { const w = sum(ds.map(d => d.tokens)); acc += w; return ds.every(d => d.fut) ? 0 : ui.heat === 'weekly' ? w : acc })
    const maxSum = Math.max(1, ...sums)
    const heights = sums.map(v => (v > 0 ? Math.max(1, Math.round(v / maxSum * 7)) : 0))
    cells.forEach((c, i) => {
      if (!c) return
      let cls = 'dshd-cell'
      if (ui.heat === 'daily') cls += c.fut ? ' fut' : !c.tokens ? '' : ' l' + (c.tokens >= top ? 4 : c.tokens <= th[0] ? 1 : c.tokens <= th[1] ? 2 : c.tokens <= th[2] ? 3 : 4)
      else { const h = heights[c.col]; cls += c.row >= 7 - h ? (c.row === 7 - h ? ' on cap' : ' on') : c.fut ? ' fut' : '' }
      if (c.key === today && ui.heat === 'daily') cls += ' today'
      nodes[i].className = cls
    })
    const s = t()
    const active = Object.entries(S.stats.days).filter(([k, d]) => k.startsWith(String(year)) && k <= today && d.tokens > 0).length
    root.querySelector('.dshd-heat-sum').textContent = ui.heat === 'daily'
      ? fill(s.heat.sum30, { tokens: fmtTok(sum(keysEnding(30).map(k => day(k)?.tokens || 0))), days: active })
      : ui.heat === 'weekly' ? fill(s.heat.best, { tokens: fmtTok(Math.max(0, ...colDays.map(ds => sum(ds.map(d => d.tokens))))) })
        : fill(s.heat.year, { tokens: fmtTok(acc) })
    root.querySelector('.dshd-legend').style.visibility = ui.heat === 'daily' ? 'visible' : 'hidden'
    grid.onmousemove = e => {
      const c = cells[[...nodes].indexOf(e.target)]
      if (!c) return tip.hide()
      if (ui.heat === 'daily') tip.show(`<div class="tt">${esc(parseDay(c.key).toLocaleDateString(uiLocale(), { weekday: 'short', month: 'short', day: 'numeric' }))}</div><div class="tr"><span>${esc(c.fut ? s.heat.upcoming : c.tokens ? fmtNum(c.tokens) : s.heat.none)}</span></div>`, e)
      else {
        const ds = colDays[c.col]
        const label = ui.heat === 'weekly' ? fill(s.heat.weekOf, { date: md(parseDay(ds[0].key)) }) : fill(s.heat.through, { date: md(parseDay(ds[ds.length - 1].key)) })
        tip.show(`<div class="tt">${esc(label)}</div><div class="tr"><span>${fmtTok(sums[c.col])}</span></div>`, e)
      }
    }
    grid.onmouseleave = tip.hide
  }

  /* ---------- usage tab ---------- */
  function usageHtml() {
    const s = t()
    const cur = keysEnding(7).map(day), prev = keysEnding(7, addDays(new Date(), -7)).map(day)
    const kpi = (k, a, b, fmt, spark) => {
      const d = b ? (a - b) / b : null
      const delta = d == null || !Number.isFinite(d) ? `<span class="dshd-delta">—</span>` : `<span class="dshd-delta ${d >= 0 ? 'up' : 'down'}">${icon(d >= 0 ? 'up' : 'down')}${pct(Math.abs(d))}</span>`
      return `<div class="dshd-kpi"><span class="dshd-k">${esc(k)}</span><span class="v">${count(a, fmt)}</span>${delta}${microBars(spark)}</div>`
    }
    const f = field => [sum(cur.map(d => d?.[field])), sum(prev.map(d => d?.[field])), cur.map(d => d?.[field] || 0)]
    const [tA, tB, tS] = f('tokens'), [mA, mB, mS] = f('userMessages'), [cA, cB, cS] = f('toolCalls')
    const active = cur.filter(d => d?.tokens > 0).length, activePrev = prev.filter(d => d?.tokens > 0).length
    return `
      ${walletHtml()}
      <section class="dshd-kpis dshd-rv" title="${esc(s.vsPrev)}">
        ${kpi(s.kpi.tokens, tA, tB, 'tok', tS)}${kpi(s.kpi.messages, mA, mB, 'num', mS)}${kpi(s.kpi.toolCalls, cA, cB, 'num', cS)}${kpi(s.kpi.activeDays, active, activePrev, 'int', cur.map(d => (d?.tokens > 0 ? 1 : 0)))}
      </section>
      <section class="dshd-sec dshd-rv">${head('01', s.sec.trend, seg('hGroup', [['feature', s.byFeature], ['model', s.byModel]]) + seg('hRange', ranges()))}
        <div class="dshd-chart" data-chart="trend"></div><div class="dshd-legend2" data-legend="trend"></div></section>
      <section class="dshd-sec dshd-rv">${head('02', s.sec.mix, seg('hRange', ranges()))}
        <div class="dshd-grid2" style="grid-template-columns:200px 1fr;align-items:center"><div data-chart="gauge"></div><div class="dshd-mixrows" data-chart="mixrows"></div></div></section>
      <section class="dshd-sec dshd-rv">${head('03', s.sec.weekly)}<div class="dshd-chart" data-chart="weekly"></div></section>
      <section class="dshd-sec dshd-rv">${head('04', s.sec.sessions, seg('sRange', ranges([['all', s.all]])))}<div class="dshd-board" data-chart="board"></div></section>
      <section class="dshd-sec dshd-rv">${head('05', s.sec.toolTrend, seg('tRange', ranges()))}<div class="dshd-chart" data-chart="tools"></div><div class="dshd-legend2" data-legend="tools"></div></section>
      <section class="dshd-sec dshd-rv">${head('06', s.sec.replies, seg('rRange', ranges()))}<div class="dshd-chart" data-chart="replies"></div><div class="dshd-legend2" data-legend="replies"></div></section>`
  }
  function walletHtml() {
    const s = t(), b = S.balance
    if (b === undefined) return ''
    if (!b || b.status === 'signed-out') return `<p class="dshd-note">${esc(s.wallet.signedOut)}</p>`
    if (b.status !== 'ready') return `<p class="dshd-note">${esc(s.wallet.unavailable)}</p>`
    const wallets = [...(b.value || []).map(w => ({ k: s.wallet.balance, ...w })), ...(b.bonusWallets || []).filter(w => Number(w.balance) > 0).map(w => ({ k: s.wallet.bonus, ...w }))]
    if (!wallets.length) return ''
    const target = ui.currency, rates = S.rates?.rates
    const shown = w => {
      const n = Number(w.balance)
      if (!Number.isFinite(n)) return { text: String(w.balance) }
      if (target === 'native' || target === w.currency) return { text: money(n, w.currency) }
      const c = convert(n, w.currency, target, rates)
      return c == null ? { text: money(n, w.currency) } : { text: money(c, target, false), approx: true, orig: money(n, w.currency) }
    }
    const cells = wallets.map(w => ({ k: w.k, ...shown(w) }))
    if (target !== 'native' && wallets.length > 1) {
      const parts = wallets.map(w => convert(Number(w.balance), w.currency, target, rates))
      if (parts.every(v => v != null)) cells.push({ k: s.wallet.total, text: money(sum(parts), target, false), approx: wallets.some(w => w.currency !== target), total: true })
    }
    const native = wallets[0].currency
    const rateLine = target !== 'native' && target !== native && rates?.[native] && rates?.[target]
      ? `1 ${native} = ${(rates[target] / rates[native]).toLocaleString(uiLocale(), { maximumSignificantDigits: 4 })} ${target} · ${S.rates.source === 'builtin' ? s.wallet.approx : fill(s.wallet.asOf, { date: md(new Date(S.rates.updatedAt)) })}` : ''
    const names = (() => { try { return new Intl.DisplayNames([uiLocale()], { type: 'currency' }) } catch { return null } })()
    const opts = [['native', s.wallet.native], ...CURRENCIES.map(c => [c, `${c} · ${names?.of(c) ?? c}`])]
    return `<section class="dshd-wallet-wrap dshd-rv">
      <div class="dshd-wallet">${cells.map(c => `<div class="${c.total ? 'total' : ''}" ${c.orig ? `title="${esc(c.orig)}"` : ''}><span class="dshd-k">${esc(c.k)}</span><strong>${c.approx ? '<em>≈</em>' : ''}${esc(c.text)}</strong></div>`).join('')}
        <label class="dshd-select"><span class="dshd-k">${esc(s.wallet.currency)}</span><select data-select="currency" aria-label="${esc(s.wallet.currency)}">${opts.map(([v, l]) => `<option value="${v}" ${v === target ? 'selected' : ''}>${esc(l)}</option>`).join('')}</select></label>
      </div>${rateLine ? `<div class="dshd-rate">${esc(rateLine)}</div>` : ''}</section>`
  }
  const legend2 = (el, series) => { el.innerHTML = series.map(x => `<span><i style="background:${x.color}"></i>${esc(x.name)} <b>${fmtTok(sum(x.values))}</b></span>`).join('') }
  const lazy = (sel, draw) => { const el = root.querySelector(sel); if (el) draw(el) }
  function drawUsage(only) {
    const s = t()
    const want = k => !only || only === k
    if (want('trend')) lazy('[data-chart=trend]', el => {
      const keys = keysEnding(ui.hRange)
      const series = ui.hGroup === 'model' ? modelSeries(keys, 'models')
        : S.stats.features.map((f, i) => ({ name: s.features[f.key] ?? f.name, color: color(i), values: keys.map(k => day(k)?.features?.[f.key] || 0) }))
      charts.area(el, { ...labelsFor(keys), series, height: 210 })
      legend2(root.querySelector('[data-legend=trend]'), series)
    })
    if (want('trend') || want('mix')) lazy('[data-chart=gauge]', el => {
      const keys = keysEnding(ui.hRange)
      const kinds = [['input', 'var(--c2)'], ['cacheRead', 'var(--c1)'], ['cacheWrite', 'var(--c5)'], ['output', 'var(--c3)']]
      const vals = kinds.map(([k]) => sum(keys.map(d => day(d)?.[k])))
      const prompt = vals[0] + vals[1] + vals[2], total = sum(vals) || 1
      onReveal(el, charts.gauge(el, { value: prompt ? vals[1] / prompt : null, label: s.cacheHit }))
      root.querySelector('[data-chart=mixrows]').innerHTML = kinds.map(([k, c], i) => `<div class="dshd-mixrow"><span><i style="background:${c}"></i>${esc(s.mixKinds[k])}</span>
        <b>${fmtTok(vals[i])}<small>${pct(vals[i] / total)}</small></b><span class="bar"><i style="--w:${(vals[i] / total * 100).toFixed(2)}%;--c:${c};animation-delay:${i * 90}ms"></i></span></div>`).join('')
    })
    if (!only) lazy('[data-chart=weekly]', el => {
      const now = new Date(), monday = addDays(now, -((now.getDay() + 6) % 7))
      const weeks = Array.from({ length: 12 }, (_, w) => addDays(monday, -7 * (11 - w)))
      const values = weeks.map(st => sum(Array.from({ length: 7 }, (_, i) => day(dayKey(addDays(st, i)))?.tokens)))
      charts.columns(el, { labels: weeks.map(w => md(w)), tips: weeks.map((w, i) => (i === 11 ? t().thisWeek : `${md(w)} – ${md(addDays(w, 6))}`)), series: [{ name: s.kpi.tokens, color: 'var(--accent)', values }], height: 170, accentLast: true })
    })
    if (want('board')) lazy('[data-chart=board]', el => {
      const sk = ui.sRange === 'all' ? null : new Set(keysEnding(Number(ui.sRange)))
      const rows = S.stats.sessions.map(x => ({ ...x, used: sk ? sum(Object.entries(x.days).filter(([k]) => sk.has(k)).map(([, v]) => v)) : x.tokens })).filter(x => x.used > 0).sort((a, b) => b.used - a.used).slice(0, 6)
      const total = sum(rows.map(r => r.used)) || 1, max = rows[0]?.used || 1
      el.innerHTML = rows.length ? rows.map((r, i) => `<div class="dshd-brow"><span class="r">${String(i + 1).padStart(2, '0')}</span>
        <div class="n"><b title="${esc(r.title || s.untitled)}">${esc(r.title || s.untitled)}<small>${esc(s.features[r.feature] ?? r.feature)}</small></b><span class="bar"><i style="--w:${(r.used / max * 100).toFixed(1)}%;animation-delay:${i * 80}ms"></i></span></div>
        <div class="v">${fmtTok(r.used)}<small>${pct(r.used / total)}</small></div></div>`).join('')
        : `<p class="dshd-note">${esc(s.empty)}</p>`
    })
    if (want('tools')) lazy('[data-chart=tools]', el => {
      const keys = keysEnding(ui.tRange)
      const ts = S.stats.toolGroups.filter(g => keys.some(k => day(k)?.tools?.[g.key])).map(g => ({ name: toolName(g), color: TOOL_COLORS[g.key] ?? TOOL_COLORS.other, values: keys.map(k => day(k)?.tools?.[g.key] || 0) }))
      charts.area(el, { ...labelsFor(keys), series: ts.length ? ts : [{ name: s.kpi.toolCalls, color: 'var(--t3)', values: keys.map(() => 0) }], height: 180, fmt: fmtNum })
      root.querySelector('[data-legend=tools]').innerHTML = ts.map(x => `<span><i style="background:${x.color}"></i>${esc(x.name)} <b>${fmtNum(sum(x.values))}</b></span>`).join('')
    })
    if (want('replies')) lazy('[data-chart=replies]', el => {
      const keys = keysEnding(ui.rRange), rs = modelSeries(keys, 'modelReplies')
      charts.lines(el, { ...labelsFor(keys), series: rs.length ? rs : [{ name: s.kpi.messages, color: 'var(--t3)', values: keys.map(() => 0) }], height: 170 })
      root.querySelector('[data-legend=replies]').innerHTML = rs.map(x => `<span><i style="background:${x.color}"></i>${esc(x.name)} <b>${fmtNum(sum(x.values))}</b></span>`).join('')
    })
  }

  /* ---------- dialogs ---------- */
  function sheet(html) {
    const d = document.createElement('dialog')
    d.className = 'dshd-sheet'
    d.innerHTML = html
    document.body.append(d)
    d.addEventListener('close', () => setTimeout(() => d.remove(), 0))
    d.addEventListener('click', e => { if (e.target === d) d.close('cancel') })
    disposers.push(() => d.remove())
    d.showModal()
    return d
  }
  function openEdit() {
    const s = t(), id = identity(), sh = s.sheet
    // null follows the DeepSeek account (or the default); only an uploaded image overrides it.
    let draft = S.profile.avatar?.type === 'image' ? { ...S.profile.avatar } : null
    const fallbackName = S.account?.name || t().defaultName
    const d = sheet(`<form method="dialog">
      <header><h3>${esc(sh.title)}</h3><button class="dshd-iconbtn" value="cancel" formnovalidate aria-label="${esc(sh.cancel)}">${icon('x')}</button></header>
      <div class="dshd-editav"><span class="dshd-av lg" data-prev></span><div>
        <div class="row"><label class="dshd-btn">${esc(sh.upload)}<input type="file" accept="image/*" hidden></label><button type="button" class="dshd-btn" data-act="reset"></button></div>
        <p class="hint" data-hint></p></div></div>
      <label class="dshd-field"><span>${esc(sh.name)}</span><input name="name" maxlength="32" autocomplete="off" value="${esc(S.profile.name || '')}" placeholder="${esc(fallbackName)}"></label>
      <label class="dshd-field"><span>${esc(sh.handle)}</span><div class="dshd-prefix"><i>@</i><input name="handle" maxlength="24" pattern="[A-Za-z0-9_.\\-]+" title="${esc(sh.handleRule)}" autocomplete="off" value="${esc(id.handle || '')}"></div></label>
      <label class="dshd-field"><span>${esc(sh.bio)}</span><textarea name="bio" rows="2" maxlength="120">${esc(id.bio || '')}</textarea></label>
      <footer><button class="dshd-btn" value="cancel" formnovalidate>${esc(sh.cancel)}</button><button class="dshd-btn primary" value="save">${esc(sh.save)}</button></footer></form>`)
    const form = d.querySelector('form'), reset = d.querySelector('[data-act=reset]')
    const paint = () => {
      paintAvatar(d.querySelector('[data-prev]'), draft || (S.account?.avatarUrl ? { type: 'url', src: S.account.avatarUrl } : { type: 'default' }))
      // Only an uploaded picture can be undone: back to the account picture, or to the default.
      reset.hidden = !draft
      reset.textContent = S.account?.avatarUrl ? sh.account : sh.remove
      d.querySelector('[data-hint]').textContent = draft ? sh.drop : (S.account?.avatarUrl ? sh.following : sh.drop)
    }
    paint()
    reset.addEventListener('click', () => { draft = null; paint() })
    const useFile = f => processImage(f).then(src => { draft = { type: 'image', src }; paint() }).catch(e => toast(e.message))
    d.querySelector('input[type=file]').addEventListener('change', e => { useFile(e.target.files[0]); e.target.value = '' })
    bindDrop(d.querySelector('.dshd-editav'), useFile)
    d.addEventListener('close', () => {
      if (d.returnValue !== 'save') return
      saveProfile({ name: form.name.value.trim() || null, handle: form.handle.value.trim() || null, bio: form.bio.value.trim() || null, avatar: draft }, t().saved)
    })
  }
  function openSite() {
    const sh = t().sheet
    const d = sheet(`<form method="dialog">
      <header><h3>${esc(sh.siteTitle)}</h3><button class="dshd-iconbtn" value="cancel" formnovalidate aria-label="${esc(sh.cancel)}">${icon('x')}</button></header>
      <label class="dshd-field"><span>${esc(sh.title2)}</span><input name="title" maxlength="40" required></label>
      <label class="dshd-field"><span>${esc(sh.url)}</span><input name="url" type="url" required placeholder="https://"></label>
      <footer><button class="dshd-btn" value="cancel" formnovalidate>${esc(sh.cancel)}</button><button class="dshd-btn primary" value="save">${esc(sh.add)}</button></footer></form>`)
    d.addEventListener('close', () => {
      if (d.returnValue !== 'save') return
      const f = d.querySelector('form')
      saveProfile({ sites: [...identity().sites, { title: f.title.value.trim(), url: f.url.value.trim() }] }, t().saved)
    })
  }
  function bindDrop(target, onFile) {
    target.addEventListener('dragover', e => { e.preventDefault(); target.classList.add('drag') })
    target.addEventListener('dragleave', () => target.classList.remove('drag'))
    target.addEventListener('drop', e => { e.preventDefault(); target.classList.remove('drag'); const f = e.dataTransfer?.files?.[0]; if (f) onFile(f) })
  }

  /* ---------- events ---------- */
  const SEG_DRAW = { hRange: null, hGroup: 'trend', sRange: 'board', tRange: 'tools', rRange: 'replies' }
  on(root, 'click', e => {
    const tab = e.target.closest('.dshd-tab')
    if (tab) { if (ui.tab !== tab.dataset.tab) { ui.tab = tab.dataset.tab; saveUi(); tip.hide(); render() } return }
    const segBtn = e.target.closest('[data-ctl] button')
    if (segBtn) {
      const k = segBtn.parentElement.dataset.ctl, v = segBtn.dataset.v
      ui[k] = /^\d+$/.test(v) ? Number(v) : v
      saveUi()
      root.querySelectorAll(`[data-ctl="${k}"]`).forEach(c => c.closest('.dshd-rv')?.classList.remove('still'))
      root.querySelectorAll(`[data-ctl="${k}"] button`).forEach(b => { b.dataset.on = String(b.dataset.v === v); b.setAttribute('aria-pressed', b.dataset.v === v) })
      knobs()
      if (k === 'heat') drawHeat()
      else if (k === 'hRange') { drawUsage('trend') }
      else drawUsage(SEG_DRAW[k])
      return
    }
    const act = e.target.closest('[data-act]')?.dataset.act
    if (!act) return
    if (act === 'refresh') { load(true); loadAccount() }
    else if (act === 'edit') openEdit()
    else if (act === 'add-site') openSite()
    else if (act === 'rm-site') { e.preventDefault(); const i = +e.target.closest('[data-i]').dataset.i; saveProfile({ sites: identity().sites.filter((_, j) => j !== i) }) }
    else if (act === 'visibility') { const pub = identity().visibility !== 'public'; saveProfile({ visibility: pub ? 'public' : 'private' }, pub ? t().madePublic : t().madePrivate) }
    else if (act === 'share') {
      const st = S.stats.totals, s = t()
      const text = `${identity().name} · DeepSeek Harness — ${fmtTok(st.tokens)} tokens · ${s.stats.longest} ${s.days(st.longestStreak)} · ${s.stats.current} ${s.days(st.currentStreak)}`
      navigator.clipboard?.writeText(text).then(() => toast(s.copied), () => toast(text))
    }
  })
  on(root, 'change', e => {
    const sel = e.target.closest('[data-select=currency]')
    if (!sel) return
    ui.currency = sel.value; saveUi()
    const old = root.querySelector('.dshd-wallet-wrap')
    if (!old) return
    const tmp = document.createElement('div'); tmp.innerHTML = walletHtml()
    const next = tmp.firstElementChild; next.classList.add('in'); old.replaceWith(next)
    next.querySelectorAll('strong').forEach((n, i) => n.animate?.([{ opacity: 0, transform: 'translateY(6px)' }, { opacity: 1, transform: 'none' }], { duration: 420, delay: i * 60, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'backwards' }))
  })
  // Redraw width-dependent charts when the pane is resized; re-render on a DSH language change.
  let rT, lastW = 0
  const ro = new ResizeObserver(([entry]) => {
    const w = Math.round(entry.contentRect.width)
    if (Math.abs(w - lastW) < 2) return
    lastW = w
    clearTimeout(rT)
    rT = setTimeout(() => { moveInd(); knobs(); if (!S.stats) return; if (ui.tab === 'usage') drawUsage(); else { const tr = root.querySelector('[data-chart=tree]'); if (tr) charts.treemap(tr, { items: S.stats.tools.flatMap(g => g.top.map(x => ({ name: x.name, value: x.calls, color: TOOL_COLORS[g.key] ?? TOOL_COLORS.other, group: toolName(g) }))) }) } }, 150)
  })
  ro.observe(root); disposers.push(() => ro.disconnect())
  let lang = uiLocale()
  const mo = new MutationObserver(() => { if (uiLocale() !== lang) { lang = uiLocale(); render(true) } })
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] }); disposers.push(() => mo.disconnect())
  on(window, 'focus', () => { if (S.fetchedAt && Date.now() - S.fetchedAt > 60_000) load(true) })

  render()
  load(false)
  loadAccount()
  return () => { disposers.splice(0).forEach(fn => { try { fn() } catch { /* already gone */ } }); clearTimeout(toastT); root.innerHTML = ''; root.classList.remove('dshd') }
}

/* ================================================================== DSH integration */
const api = async (path, payload) => {
  const url = new URL(`api/dashboard/${path}`, document.baseURI).toString()
  const res = await fetch(url, payload === undefined
    ? { credentials: 'same-origin', cache: 'no-store' }
    : { method: 'POST', credentials: 'same-origin', headers: { 'content-type': 'application/json' }, body: JSON.stringify(payload) })
  const body = await res.json().catch(() => ({ ok: false, error: `HTTP ${res.status}` }))
  if (!res.ok || body.ok === false) throw new Error(body.error || `HTTP ${res.status}`)
  return body
}
let accountService
/** The signed-in DeepSeek account's profile and wallets, through DSH's own account service when it is mounted. */
async function readAccount() {
  const acc = accountService
  if (!acc?.getProfile) return null
  const client = { version: 'dsh-dashboard', locale: uiLocale(), timezoneOffsetSeconds: -new Date().getTimezoneOffset() * 60 }
  const [p, b] = await Promise.allSettled([acc.getProfile(client), acc.getBalance?.(client)])
  const profile = p.status === 'fulfilled' && p.value?.ok && p.value.value?.status === 'ready' ? p.value.value.value : null
  let balance
  if (b.status === 'fulfilled' && b.value?.ok) balance = b.value.value?.status === 'ready' ? b.value.value : { status: b.value.value?.status ?? 'failed' }
  else if (b.status === 'fulfilled' && b.value && !b.value.ok) balance = { status: 'signed-out' }
  else balance = { status: 'failed' }
  return { profile, balance }
}

exports.mount = (root, deps) => mount(root, { api, account: readAccount, ...deps })
exports.STYLES = STYLES
exports.inject = ['slots']
exports.apply = function apply(ctx) {
  const React = require('react')
  const h = React.createElement
  const style = document.createElement('style')
  style.dataset.plugin = 'dsh-dashboard'
  style.textContent = STYLES
  document.head.append(style)
  ctx.effect(() => () => { style.remove() }, 'dsh-dashboard: styles')
  try {
    ctx.inject(['remote'], (scope) => {
      accountService = scope.remote?.account
      scope.effect?.(() => () => { accountService = undefined }, 'dsh-dashboard: account')
    })
  } catch { /* no remote service in this composition */ }

  function ProfileSection() {
    const ref = React.useRef(null)
    React.useEffect(() => mount(ref.current, { api, account: readAccount }), [])
    return h('div', { ref })
  }
  function NavIcon({ size, active }) {
    const s = size ?? 16
    return h('svg', { width: s, height: s, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: active ? 2 : 1.7, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true },
      h('circle', { cx: 12, cy: 8, r: 3.6 }), h('path', { d: 'M4.5 20c1.4-3.6 4.2-5.4 7.5-5.4s6.1 1.8 7.5 5.4' }), h('path', { d: 'M18 3.5l.7 1.5 1.6.2-1.2 1.1.3 1.6-1.4-.8-1.4.8.3-1.6-1.2-1.1 1.6-.2z', fill: active ? 'currentColor' : 'none', strokeWidth: 1.2 }))
  }
  ctx.slots.inject('settings.section', () => ctx.slots.register({ name: 'settings.section', id: 'dsh-dashboard', order: 12, label: () => t().nav }, ProfileSection))
  ctx.slots.inject('settings.section.icon', () => ctx.slots.register({ name: 'settings.section.icon', id: 'dsh-dashboard' }, NavIcon))
}
return module.exports}});
