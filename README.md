# dsh-whale-widget-sta1n

**DSH 右下角的记账小挂件 · 四主题版 · 可读中转站**

[![Release](https://img.shields.io/github/v/release/qingcheng6/dsh-whale-widget-sta1n?color=203170&label=release)](https://github.com/qingcheng6/dsh-whale-widget-sta1n/releases)
![License](https://img.shields.io/badge/license-MIT-blue)
![DSH](https://img.shields.io/badge/DSH-plugin-203170)
![主题](https://img.shields.io/badge/%E4%B8%BB%E9%A2%98-4%20%E5%A5%97-d97757)
![中转站](https://img.shields.io/badge/%E4%B8%AD%E8%BD%AC%E7%AB%99-New%20API-5b52d6)

[![四套内置主题](docs/cover-themes.png)](docs/主题说明.md)

<p align="center">
  <b>大肥鱼 靛蓝</b> · <b>小克 暖橙</b> · <b>小龙娘 紫藤</b> · <b>Gemini 星紫</b> —— 菜单里一点即换，配色、角色、台词一起换
</p>

---

## 这个版本有什么

两个重点，其余全部沿用原版：

**① 四套内置主题，随时切换。** 默认那套（`ds` 大肥鱼）是**逐字节的原版外观** —— 加了主题不会让
原版长出一点色差。另外三套是完整的画风替换，不是换个底色了事：

| 主题 | id | 主色 | 角色 | 顺带换掉的 |
|---|---|---|---|---|
| 大肥鱼 | `ds` | 靛蓝 `#203170` | 大肥鱼（原版） | —— |
| 小克 | `xiaoke` | 珊瑚橙 `#d97757` | 小克 | 气泡框、强调色、出厂台词 |
| 小龙娘 | `gpt` | 紫藤 `#7865a5` | 小龙娘 | 气泡框、强调色、出厂台词 |
| Gemini | `gemini` | 星紫 `#5b52d6` | Gemini | 气泡框、强调色、出厂台词 |

切换入口在挂件**菜单第一行「主题」**，选完立即生效，不刷新、不重启，**已保存的泡泡配置不会被改写**。

![同一块泡泡，四种配色与台词](docs/themes-bubbles.png)

<details>
<summary>想先看角色立绘？四张原图</summary>

| 大肥鱼 `ds` | 小克 `xiaoke` | 小龙娘 `gpt` | Gemini `gemini` |
|---|---|---|---|
| <img src="assets/DSniang1.png" width="170" alt="大肥鱼"> | <img src="assets/xiaoke1.png" width="170" alt="小克"> | <img src="assets/gpt-chibi.png" width="170" alt="小龙娘"> | <img src="assets/gemini-chibi.png" width="170" alt="Gemini"> |

</details>

<details>
<summary>原版（<code>ds</code>）长什么样 —— 原仓库海报，本版原样保留</summary>

![原版海报](assets/DSH2.png)

原版海报取自 [上游仓库](https://github.com/MeteorNOX/DeepSeek-Balance-Whale-Widget) 的 `assets/DSH2.png`，
未做任何改动。本版默认主题 `ds` 就是这张海报里的外观 —— 配色、鲸鱼、台词全部一致。

</details>

**② 余额能读中转站。** 原版只认官方 DeepSeek 余额；本版支持 New API 一类中转站的
`/v1/dashboard/billing/*` 接口，币种可自定义（默认 🍪，10🍪 = 1 元），每轮消耗与余额单位统一。
配置步骤见 [docs/安装与配置指南.md](docs/安装与配置指南.md)。

## 安装

```powershell
dsh plugin --profile web add github:qingcheng6/dsh-whale-widget-sta1n
```

装完重启 `dsh web`（桌面客户端则完全退出再打开），然后刷新页面。

不想联网拉仓库的话，[Releases](https://github.com/qingcheng6/dsh-whale-widget-sta1n/releases)
里有打好的 zip（`dsh-whale-widget-sta1n-v*.zip`），解开后按下面「从本地目录」装。

<details>
<summary>其它安装方式 / 桌面客户端</summary>

**从本地目录**：把仓库放到固定目录（**不要放临时目录**），要装的是**包含 `package.json` 的那一层**：

```powershell
dsh plugin --profile web add link:D:\Plugins\dsh-whale-widget-sta1n
```

**官方桌面客户端（Electron）**：桌面端读 `desktop` profile，`dsh plugin --profile desktop` 会被 CLI
拒绝（设计如此）。请在 DSH 会话里让 Agent 用内置的 `plugin_manager` 安装。

**先卸原版**：本包包名是 `dsh-whale-widget-sta1n`，可以和原版共存但会同时出现两个挂件：

```powershell
dsh plugin --profile web remove dsh-whale-widget
```

</details>

## 换成你的中转站

装好后默认显示**官方 DeepSeek** 余额。要换成中转站：点挂件 → **菜单** → 底部
**「- = 小鲸鱼记账 = -」** → **「+ 添加模型（自定义 API）」**，厂商模板选 **OpenAI 兼容中转站**，
币种选 **曲奇 🍪**，Base URL 填中转站地址（**不带 `/v1`**、结尾无斜杠），并勾上
**允许把凭据发送到自定义地址**。

展开「接口与字段（高级）」后有两处**必须改**：

| 字段 | 值 |
|---|---|
| 余额字段 | `hard_limit_usd`（模板默认是 `data.total_credits`） |
| 已用字段 | `unused_total_usage`（否则已用扣两次） |
| 数值乘数 | `10` |
| 用量乘数 | `0.1` |

完整字段表、报错对照与避坑说明：[docs/安装与配置指南.md](docs/安装与配置指南.md)。
保存后点 **「测试连通性」** 验证。

## 已知限制

- **每轮消耗是估算**：所有中转站模型共用一组单价（默认该站高峰档），闲时实际价约为一半，
  所以闲时估算偏高约一倍；按次计费的模型（名字带 `[次]`）与 token 估算有出入。
  **余额与今日已用以余额差为准，是准的。**
- **更新检查已停用**：本包没发布到 npm，原版逻辑会比对 npm 上的 `dsh-whale-widget` 并一直提示
  「可升级到 0.4.2」—— 一升级就把适配覆盖了。本版直接返回「无更新」。新版本请到
  [Releases](https://github.com/qingcheng6/dsh-whale-widget-sta1n/releases) 取，或重新执行一次安装命令。

## 主题怎么实现的（给改代码的人）

改动集中在三个文件，不动视觉层与窗口层：

- `lib/theme.mjs` —— 四套调色板、出厂台词、立绘登记表，以及把内联颜色/样式表按主题换算的函数；
- `assets/whale-widget.js` —— 菜单第一行「主题」、切换时重着色并重绘；
- `lib/index.js` —— 主题 id 的持久化与立绘路由。

`ds` 走的是恒等变换，所以「保留原版外观」不是承诺，是结构上必然的结果。三个实现坑（台词双路径、
SVG 呈现属性不认 `var()`、渲染签名短路导致不重绘）写在 [docs/主题说明.md](docs/主题说明.md#实现要点给以后改代码的人)。

## 许可与署名

- **这不是原创项目**，是 [MeteorNOX/dsh-whale-widget](https://github.com/MeteorNOX/DeepSeek-Balance-Whale-Widget)
  的修改版。代码沿用原仓库 **MIT**，版权归 **MeteorNOX**，见 [LICENSE](LICENSE)。
  与原版的完整 diff：[CHANGES-vs-original.diff](CHANGES-vs-original.diff)。
- `assets/` 下的图片、动图、音效与 `icon.png` **不在 MIT 范围内**，按 [PROVENANCE.md](PROVENANCE.md)
  的说明「原样提供」，仅用于运行本插件，不授予再许可。
- **主题立绘的来源与授权**：`DSniang1.png`（大肥鱼）、
  `xiaoke1.png`（小克）、`gemini-chibi.png`（Gemini）；`gpt-chibi.png`（小龙娘）沿用上游
  [Codex-Dragon-Companion](https://github.com/qingcheng6/Codex-Dragon-Companion) 的原始授权。
  前三张由本维护者用 AI 工具生成，**不用于商业用途**。它们与 `assets/` 其余美术素材一样
  「原样提供、不授予再许可」。想看纯原版：主题选 `ds`。详见 [PROVENANCE.md](PROVENANCE.md)。

## 卸载

```powershell
dsh plugin --profile web remove dsh-whale-widget-sta1n
```

用户数据在 `%USERPROFILE%\.dsh\`（余额记录、泡泡配置、API key），卸载插件不会删除。
