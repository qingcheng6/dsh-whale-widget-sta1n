# 改动说明（相对 MeteorNOX 的 dsh-whale-widget 0.4.2）

本包是 [`dsh-whale-widget`](https://github.com/MeteorNOX/DeepSeek-Balance-Whale-Widget) 的**修改版**，
用于让挂件正确显示 New API 类中转站（如 STA1N）的余额，并支持自定义货币符号。

原版全部功能保留：余额、今日已用、峰谷时段、泡泡点击序列、模块化内容、音效、自定义角色、
吸附翻转、Codex 本地统计等。下面只列出改动点。

## 代码改动

### `assets/whale-widget.js`（前端，约 110 行差异）

| 位置 | 改动 | 原因 |
|---|---|---|
| `apiFmtMoney` | 新增两个分支：`CNY1` 与「币种本身是 emoji」（如 `🍪`）都渲染成 `🍪 数值` | 原版只认 `CNY`/`USD`，其它币种走兜底 `数值 + 币种`，中转站会被拼成 `5040.85 CNY1` |
| `apiTodayCur` | 曲奇模型（`CNY1`）的「今日已用」跟随同一符号 | 否则同一行出现 `¥` 与 `🍪` 混用 |
| 泡泡文字渲染 | 把**任意位置**的 emoji 拆成独立 `<span class="dshwv-leadsym">` | 流光配色用 `color:transparent` + `background-clip:text` 裁剪渐变；彩色 emoji 参与裁剪后会变成单色剪影（「蓝色一坨」） |
| 同上的样式 | 符号层 `font-size:.86em`、负右边距、`-webkit-text-fill-color:initial !important` | emoji 默认按 1em 渲染，比同字号数字高；缩到 0.86em 与数字字高一致，负边距吃掉字形自带留白 |
| `bubbleRenderCostMods` | 每轮消耗金额 ×10 | 账本按人民币记账，曲奇模型的余额已按 10🍪=1元 换算，两处口径统一 |
| `runApiModelAlerts` | 阈值直接比较，不做 ÷10 | 余额数值本身已是 🍪，用户填的阈值也是 🍪 |
| `usageRemindDefaultLines` / `usageTurnCostDefaultLines` | 默认文案的 `¥` → `🍪` | 与宿主默认值保持一致，编辑器「恢复默认」不会退回人民币 |
| 币种下拉 | 增加「曲奇 🍪（10🍪 = 1 元）」选项 | 面板里编辑模型时不会被静默改回 `¥` |

### `lib/index.js`（宿主，8 行差异）

- `usageSettingsDefaults()` 里余额预警、今日预算、每轮消耗三处默认文案的 `¥` → `🍪`。
  **必须与前端默认值逐字段一致**，否则编辑器里的「恢复默认」会把符号改回人民币。

## 本发行版额外改动（发布需要，与原版功能无关）

| 文件 | 改动 | 原因 |
|---|---|---|
| `package.json` | `name` → `dsh-whale-widget-sta1n`，`version` → `0.4.2-sta1n.1` | 包名不同才能与原版共存，不会被当成同一个包 |
| `cordis.patch.yml` | 挂载 `id`/`name` 同步改名 | 挂载 id 与包名必须一致 |
| `lib/index.js` | 插件注册名、`user-agent` 改名 | 归属清晰 |
| `lib/index.js` | **停用更新检查**：`/dsh-whale/update-check.json` 不再联网，直接返回「无更新」 | 本包没发布到 npm；原版逻辑会比对 npm 上的 `dsh-whale-widget`，一直提示「可升级到 0.4.2」，用户一升级就把适配覆盖掉 |

## 已知限制

- **每轮消耗是估算，不是精确计费。** 所有中转站模型共用一组单价（`0.02 / 1 / 4` 元每百万 token，
  即该站高峰档）。闲时实际价格是它的一半，所以闲时估算偏高约一倍；按次计费的模型
  （如 `[次]` 开头的）实际按次收费，与 token 估算会有出入。**余额与今日已用以余额差为准，是准的。**
- **余额数值**：本站 `10🍪 = 1 元`。取值乘数 `total×10 / used×0.1` 正是按此换算，
  所以挂件显示的数字与站点面板的 🍪 数字一致。
- 站点余额接口是**延迟落库**的，刚发生的调用可能几秒后才反映到余额上。

## 未采用的方案

曾尝试按站点 `/api/pricing` 逐模型精确计价（token 比率 / 按次 / 分时段表达式三种），
代码见原工作区的 `lib/relay-pricing.mjs`。未合入本发行版的原因：

1. 站点按次计费模型的单价无法用实扣数据验证（余额接口精度不足，小额扣费读不出来）；
2. 需求已明确为「余额准确 + 每轮消耗估算即可」，精确计价不属于必要功能。

## 许可

- 代码沿用原仓库 **MIT** 许可，见 `LICENSE`（版权归 MeteorNOX）。
- `assets/` 下的图片、动图、音效与 `icon.png` **不在 MIT 范围内**，按原仓库 `PROVENANCE.md`
  的说明「原样提供」，仅用于运行本插件，不授予再许可。
- 本修改版未新增美术素材。
