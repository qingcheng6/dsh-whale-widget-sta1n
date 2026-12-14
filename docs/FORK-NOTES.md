# 改动说明（相对 MeteorNOX 的 dsh-whale-widget 0.4.2）

本包是 [`dsh-whale-widget`](https://github.com/MeteorNOX/DeepSeek-Balance-Whale-Widget) 的**修改版**，
用于让挂件正确显示 New API 类中转站（如 STA1N）的余额，并支持自定义货币符号。

原版全部功能保留：余额、今日已用、峰谷时段、泡泡点击序列、模块化内容、音效、自定义角色、
吸附翻转、Codex 本地统计等。下面只列出改动点。

## 代码改动

### 0.4.3：主题功能（四套外观）

新增一套运行时换肤，**没有改上游任何色值字面量**，因此仍可继续同步上游。

#### 角色名统一（0.4.3-sta1n.2 起；0.4.3-sta1n.4 起四套并存）

四套主题的正式角色名固定为 **大肥鱼**（`ds`）、**小克**（`xiaoke`）、**小龙娘**（`gpt`）、
**Gemini**（`gemini`），菜单与文档里不再出现「DeepSeek 鲸鱼 / 小克（Claude）/ GPT 小龙女」
这些旧称：

| 位置 | 改动 |
|---|---|
| `lib/theme.mjs` | `THEME_PALETTES[*].label`、`THEME_COPY[*].roleName` / `menuLabel`、`THEME_ART[*].name` 全部改成上面四个名字 |
| `assets/whale-widget.js` | `THEME_LABELS` / `THEME_ROLE_NAMES` 同步；`roleBtnLabel`、`currentRole` 与所有 ds 回退路径的角色名由「小鲸鱼」改为「大肥鱼」 |
| `lib/index.js` | 默认角色播种名改为「大肥鱼」 |
| 文案 | README / PROVENANCE / `docs/主题说明.md` / `package.json` 描述同步 |

**保留不动**：产品名「小鲸鱼挂件 / 小鲸鱼记账 / 小鲸鱼记账」属于上游品牌，不随主题改名。

#### 等待提示不再重复称呼（0.4.3-sta1n.2）

出厂默认的等待提示从「`正在等待老大回答`」改为「`[ 角色名 ]` + `正在等待回答`」：

- 第一行是对话名模块，带 `themeLabel: true` 标记 —— 显示的**不是** DSH 内部会话标题，而是
  当前主题的角色名（`bubbleSessionLabel(max, themeLabel)` → `dshwvThemeRoleName()`）；
- 第二行只说「正在等待回答 / 正在等待授权」，不再出现「老大」这类称呼；
- 普通自定义「对话名」模块不带该标记，仍然显示真实会话标题，行为不变；
- 宿主 `waitDefaultLines()` 与前端 `usageWaitDefaultLines()` 必须逐字段一致（有跨端一致性探针）。

| 文件 | 改动 |
|---|---|
| `lib/theme.mjs` | **新增**。四套调色板、四套出厂台词、CSS 调色板映射器（`themeCss`）、内联色映射（`themeInline`）、主题角色表。是「换肤」的唯一事实来源 |
| `lib/index.js` | 引入 `theme.mjs`；`.dshw-size.json` 增加 `theme` 键（读写双向）；新增 `ensureThemeRoles()`，启动时把主题立绘播种成预置角色 `theme_xiaoke` / `theme_gpt` / `theme_gemini`（幂等，走既有 `role-image.png` 通道，**不新增路由**） |
| `assets/whale-widget.js` | 前端主题引擎（`dshwvThemeCss` 等，与 `lib/theme.mjs` 同一套规则的副本）；注入样式表前先重着色；约 45 处内联色在赋值点包一层主题函数；菜单新增「主题」一行；`applyBubbleCfgSeq()` / `bubbleParseDefaultItems()` 接上台词替换；主题切换时重建运行序列 |
| `assets/xiaoke1.png`、`assets/gpt-chibi.png`、`assets/gemini-chibi.png` | 主题立绘，见 `PROVENANCE.md` 第二之二节（不商用）。0.4.3-sta1n.3 起 `assets/DSniang1.png` / `assets/xiaoke1.png` 换成新的 AI 生成图 |

#### 第四套主题 Gemini 登场（0.4.3-sta1n.3 / .4）

0.4.3-sta1n.3 曾把第三套 `gpt`（小龙娘，紫藤）整个改名成 `gemini`（星紫）。但用户要的是
**四套并存**，于是 0.4.3-sta1n.4 起 `gpt` 与 `gemini` 同时存在，新增的 `gemini` 走星紫配色与
Gemini 立绘。改动只在**标识、配色、立绘、台词**四处，换肤机制本身
（`themeCss` / `themeInline` / `dshwvApplyTheme`）一行未动：

| 位置 | 改动 |
|---|---|
| `lib/theme.mjs` | **新增** `gemini` 条目：调色板星紫（`accent #5b52d6`，H≈248°）、42 句台词；`THEME_IDS = ['ds','xiaoke','gpt','gemini']`；`THEME_ALIASES` 清空（两者不再互为别名） |
| `assets/whale-widget.js` | 同上同步（`THEME_PALETTES` / `THEME_LINES` / `THEME_IDS`）；`THEME_FRAME_LINE` / `THEME_FRAME_BG` / `THEME_SCHEME_MAP` 中 `gpt` 与 `gemini` 各一份分支 |
| `lib/index.js` | `ensureThemeRoles()` 的覆盖判定改成**内容哈希**：`roles.json` 的 `bundled` 记随包立绘 SHA-256，只有「现存文件 == 记录哈希」或「命中 `THEME_ART[*].legacy` 历史哈希」才覆盖；用户自己换过的图不动 |
| `assets/DSniang1.png`、`assets/xiaoke1.png` | 换成新的 AI 生成立绘（768×768，量化到 255 色） |
| `assets/gemini-chibi.png` | 新增；`gpt-chibi.png` **保留**（0.4.3-sta1n.3 曾删除，.4 恢复） |

台词替换的**关键坑**（0.4.3 首次提交后由用户实测发现并修复）：主题台词原本只挂在
`bubbleParseDefaultItems()` 上，而**用户已保存过泡泡配置**时走的是 `applyBubbleCfgSeq()`，
它直接引用 `bubbleCfg.items` 的 modules，不经过那条路径 ⇒ 表现为「配色/角色都换了，台词不变」。
现在两条路径都接上，并且「上一套主题的台词」也算「可替换」，主题之间互切才不会卡住。
回归用例见 `docs/主题说明.md` 末尾。

**气泡本体**同理有第二个坑（用户第二次实测发现）：气泡是内联 SVG + 跑马灯渐变，
`stroke=` / `fill=` 是 SVG 呈现属性、渐变是写死的 `rgb()` 三元组，**CSS 重着色对两者都无效**
⇒ 表现为「整体都换了，气泡还是蓝的」。现在：
`frameShapeAttrs()` 渲染时映射描边/底色（`frameThemeLine` / `frameThemeBg`），
`FRAME_CLASSIC_MARKUP` 由 `frameThemeMarkup()` 兜底，跑马灯由 `bubbleThemeScheme()` 在
**原有 16 套方案**里按色相换成同色系（不新增配色）。三处都**只在渲染时映射、不写回配置**，
所以切回 `ds` 逐字还原原版。回归用例：`regress_bubble.mjs` / `e2e_bubble_render.mjs`。

**气泡框重画**还有第三个坑（用户第三次实测发现，最隐蔽）：`applyBubbleFrameFor()` 有签名短路
`if (sig === frameAppliedSig && 已有 svg) return true`，而 `frameSigOf()` 原本只算 `[frame, override]`。
**换主题不改变框对象** ⇒ 签名不变 ⇒ 直接 return ⇒ SVG 永不重绘 ⇒ 映射逻辑根本没机会执行。
修法两处：`frameSigOf()` 把主题 id 并进签名；`dshwvApplyTheme()` 里显式 `frameInvalidateApplied()`
再重画一次。回归用例：`regress_frame_repaint.mjs`（修复前会明确失败：所有主题描边全是 `#203170`）。

主题怎么用、实现细节与自测命令见 **[`docs/主题说明.md`](主题说明.md)**。

### 0.4.3：下线 petpet 摸摸头动图

出厂默认第 2 步的并列选项 B（权重 1）会随机弹出 `bimg_petpet`（摸摸头 GIF），已整体下线。
做法是**运行序列过滤**（`bubbleDropRetiredSteps()` / `BUBBLE_RETIRED_IMG_IDS`），
不改出厂字面量、不删素材文件、不动内置图库 ⇒ 资源管理里仍可见、随时可手动用；
用户已保存配置里就算有它也不会显示；只剩这张图的整泡会被整步丢弃。
回归用例：`regress_petpet_removed.mjs`（同时断言第一泡 5 模块与全部台词未受影响）。

### 0.4.2：中转站适配（原有改动，下同）

#### `assets/whale-widget.js`（前端，约 110 行差异）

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
- 0.4.3 起自带四张主题立绘：`DSniang1.png` / `xiaoke1.png` / `gemini-chibi.png` 为维护者用 AI 工具生成；
  `gpt-chibi.png`（小龙娘）沿用上游 [Codex-Dragon-Companion](https://github.com/qingcheng6/Codex-Dragon-Companion)
  的授权。均按「原样提供、不商用、不再许可」随插件分发，详见 `PROVENANCE.md` 第二之二节。
- 只在 `docs/` 下新增两张**自绘的说明图**（`cover-themes.png` 四主题封面、`themes-bubbles.png`
  泡泡对比），由现有素材排版合成，不属于插件运行时素材，也不参与打包到 `assets/`。它们按 MIT 随文档分发。

## 文档结构（0.4.3-sta1n.2 之后）

- `README.md`：只讲两个重点 —— **四套内置主题**与**中转站余额**。安装、配置、限制收进折叠区，
  主题实现细节指向 `docs/主题说明.md`，避免首页变成第二份安装指南。
- `docs/cover-themes.png`：README 顶部封面（四张立绘并排 + 安装命令），同时用在 `docs/主题说明.md` 顶部。
- `docs/themes-bubbles.png`：同一块泡泡在四种主题下的配色与台词对比，用来解释「不是只换底色」。
- 原版海报 `assets/DSH2.png` 保留在 README 的折叠区里，作为「`ds` = 原版外观」的直观证据。
