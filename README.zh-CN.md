# DeepSeek Harness Dashboard

[English](README.md) | **简体中文**

DeepSeek Harness 插件，在 **设置 → 个人主页** 中展示你的资料和全部对话的用量。界面使用 DSH 自带的设计变量，自动跟随应用的浅色 / 暗色主题和界面语言（English / 简体中文）。

## 功能

| 标签页 | 内容 |
|---|---|
| **资料** | 昵称、用户名、简介和头像。未自定义时跟随 DeepSeek 账户；未登录时显示 `user` 和灰色头像。点名字即可改名，点头像或把图片拖到头像上即可上传，清空或移除后恢复默认。累计 Token、单日峰值、最长任务和连续天数，各带一个小图表。每日 / 每周 / 累计活跃日历、24 小时节律钟和星期柱状图、模型环形图与推理强度分布、工具调用矩形树图，以及作品展示。 |
| **用量** | DeepSeek 余额和赠送额度，可换算成 14 种货币并显示合计。最近 7 天的数据及与前 7 天的对比。按功能或模型分层的趋势图、Token 构成与缓存命中率、12 周柱状图、用量最多的对话、工具调用和各模型回复数。 |

图表滚动到可见区域时以动画呈现，数字逐渐增长；系统开启「减弱动态效果」时不播放动画。

## 数据来源

| 指标 | 来源 |
|---|---|
| Token | 每条 `assistant/message` 上由模型服务商报告的用量。同一步骤后到的数据替换之前的，重试的请求另算一次，与 `@deepseek-ai/dsh-token-meter` 计算 `tokenUsage` 的规则相同。 |
| 消息 | 你本人发送的 `user/message`（`source.kind = "user"`），系统注入的上下文不计入。 |
| 任务 | `turn/start` 到 `turn/end` 的时长，取最长和平均。 |
| 节律 | 按本地时间的小时和星期统计的 Token。 |
| 功能 | 子代理：`delegationDepth > 0`。自动任务：运行了对话轮次、但没有你发送的消息的会话（时间、技能等注入的上下文不算）。其余为对话。 |
| 工具 | `tool/call` 的名称，按类别分组（代码、电脑操作、终端、文件、网页、图像、代理、技能、MCP、规划、其他）。 |
| 推理强度 | `request/header` 中的 `config.reasoningEffort`，按回复计数。 |
| 账户 | DSH 的账户服务（`remote.account.getProfile` / `getBalance`）：默认昵称和头像、余额和赠送额度。 |
| 汇率 | [open.er-api.com](https://open.er-api.com)（无需密钥，以美元为基准），缓存 12 小时，无法获取时使用内置汇率表。只请求汇率，不会把任何账户或用量数据发出你的电脑。 |

插件直接读取 `~/.dsh/sessions` 中每个会话的日志，并按文件大小和修改时间缓存摘要，因此每次只重新读取有变化的对话。主机的 `sessionQuery` 服务用于列出会话，并读取本地没有日志文件的会话。分叉会话从父会话继承的事件不会重复计数。

## 安装

在 DeepSeek Harness 中打开 **插件**，从 `github:xiaotwu/dsh-dashboard` 安装，或运行：

```bash
"/Applications/DeepSeek Harness.app/Contents/Resources/runtime/cli/bin/dsh" plugin --profile desktop add github:xiaotwu/dsh-dashboard
```

重启 DeepSeek Harness，然后打开 **设置 → 个人主页**。

## 配置

可选，在你的 profile 的 `cordis.patch.yml` 中设置：

```yaml
- id: dashboard
  name: dsh-dashboard
  config:
    ratesUrl: ''      # '' 表示不联网获取汇率，只用内置汇率表
    sessionsDir: ~/.dsh/sessions
    dataDir: ~/.dsh/dashboard
```

## 文件

```
~/.dsh/dashboard/profile.json     昵称、用户名、简介、头像（小尺寸 data URL）、可见性、展示的网站
~/.dsh/dashboard/summaries.json   各会话的摘要缓存（可以删除）
~/.dsh/dashboard/rates.json       汇率缓存
```

## 架构

```
lib/index.js     主机（Cordis）插件：需登录的路由 /api/dashboard/{stats,profile,rates}
lib/sources.js   读取会话日志（zstd JSONL），sessionQuery 作补充，并维护摘要缓存
lib/stats.js     纯函数汇总：单个会话 → 摘要，全部摘要 → 页面数据
lib/profile.js   资料的自定义项及校验
lib/rates.js     汇率：获取、缓存、兜底
lib/routes.js    插件和开发服务器共用的路由处理
lib/client.js    设置 → 个人主页（DSH 客户端模块，无需构建，无依赖）
scripts/dev.mjs  开发预览；dev/index.html 模拟 DSH 的设置窗口
```

## 开发

```bash
node scripts/dev.mjs          # http://localhost:4318，读取 ~/.dsh/sessions，修改保存在 .dev-data/
node --test test/*.test.js
```

需要 Node.js 22.15 及以上版本（用于 zstd），例如 DSH 自带的运行时 `~/.dsh/dsh-runtimes/dsh-primary-runtime/dependencies/node/bin/node`。

## 许可证

MIT
