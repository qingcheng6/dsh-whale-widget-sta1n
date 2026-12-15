# 素材来源与许可范围（PROVENANCE）

本仓库的**代码**按 MIT 许可（见 [`LICENSE`](LICENSE)）。`assets/` 目录下的**美术素材**（图片 / 动图 / 音效）**不在 MIT 覆盖范围内**，按下面的说明「原样提供」。

## 一、许可范围

| 范围 | 许可 |
|---|---|
| `lib/`、`cordis.patch.yml`、`package.json`、文档与维护脚本 | **MIT**（见 `LICENSE`） |
| `icon.png`（插件列表图标） | **不适用 MIT**：与 `assets/` 下的美术素材同属"原样提供"，仅用于标识本插件；不授予再许可，也不声明为原创作品。 |
| `assets/**`（图片 / 动图 / 音效） | **不适用 MIT**：由维护者提供或使用 AI 工具生成，按 **as-is** 随插件分发，仅用于运行本插件；不授予再许可，也不声明为原创作品。 |

这样划分的原因：代码可以明确授权，而美术素材的来源与权利状态往往无法百分之百举证 —— 与其给一个站不住的授权，不如如实标注范围，并承诺收到权利主张就处理（见第四节）。

## 二、逐项来源

| 文件 | 来源 / 说明 |
|---|---|
| `DSniang1.png`（鲸鱼本体，气泡由代码绘制） | **AI 工具生成**的图像，经人工挑选与裁切。生成工具与原始出处**已不可考**（文件内元数据已被剥离，见第三节）。 |
| `icon.png`（插件列表图标，256×256 PNG 含透明） | 由现有素材裁切 / 缩放而来（源头同 `DSniang1.png` 系列，AI 工具生成、出处不可考）。已剥离全部内嵌元数据，块序列仅 `IHDR / IDAT / IEND`。 |
| `DSniang02.png` | 同上（备用整图，兼容旧版手动安装路径）。 |
| `DSH2.png`（README 顶部展示图） | 由维护者自行设计与排版（使用在线设计工具），2026-09 替换为清理版（已剥离全部内嵌元数据）。 |
| `rua.gif`、`bubble-petpet.gif` | 内置动图素材。 |
| `bubble-money1.gif` | 内置泡泡图（余额预警默认内容的配图）。 |
| `Ya1.mp3` / `Ya2.mp3`、`D1.mp3` / `D2.mp3` | 内置音效（按压 / 松开）。 |
| `minecraft-exp-orb.wav`、`task-end-a.wav` | 内置任务结束音（Minecraft·经验球 / 预设 A）。 |

## 二之二、主题立绘（0.4.3 新增，**不用于商业用途**）

主题功能（见 [`docs/主题说明.md`](docs/主题说明.md)）自带四张角色立绘。**这四张图都仅用于个人、非商业的
自用与免费分享，不得用于任何商业用途**；代码的 MIT 许可**不覆盖**这四张图。
四张立绘对应的主题是：大肥鱼（DeepSeek）、小克（Claude）、小龙娘（**Codex**）、哈基米（Gemini）。
其中第三套小龙娘（`gpt`）沿用上游 [Codex-Dragon-Companion](https://github.com/qingcheng6/Codex-Dragon-Companion)
的 `gpt-chibi.png`（768×768），授权随原仓库。

| 文件 | 来源 | 许可 |
|---|---|---|
| `DSniang1.png`（大肥鱼 · DeepSeek，768×768 RGBA） | 0.4.3-sta1n.3 起换成本维护者用 AI 工具生成的新立绘（原版 0.4.3-sta1n.2 以前那张同源，出处在第一节） | 同第一节：AI 生成、**as-is 随插件分发**，不商用、不再许可 |
| `xiaoke1.png`（小克 · Claude，768×768 RGBA） | 0.4.3-sta1n.3 起换成本维护者用 AI 工具生成的新立绘。**0.4.3-sta1n.0 ~ .2 用的是**二创项目 [aklnaaw/dsh-xiaoke-widget](https://github.com/aklnaaw/dsh-xiaoke-widget) 的 `assets/xiaoke1.png`（当时 610×610，CC BY-NC-SA 4.0） | 现行：AI 生成、**as-is 随插件分发**。历史那张的署名保留在此，其 CC BY-NC-SA 4.0 许可不受影响 |
| `gemini-chibi.png`（哈基米 · Gemini，768×768 RGBA） | 0.4.3-sta1n.3 新增，本维护者用 AI 工具生成 | **as-is 随插件分发**，不商用、不再许可 |
| `gpt-chibi.png`（小龙娘 · Codex，768×768 RGBA） | 来自上游 [qingcheng6/Codex-Dragon-Companion](https://github.com/qingcheng6/Codex-Dragon-Companion)，0.4.3-sta1n.4 起随本仓库一并分发 | 随原仓库授权；**as-is 随插件分发**，不商用、不再许可 |

处理原则与 `assets/**` 其余素材一致：**as-is 随插件分发、不声明为本项目原创、不授予再许可**。
若你是权利人并认为上述使用不当，请按第四节开 issue，我们会核实后立即替换或移除。

主题数量：0.4.3-sta1n.2 及以前是 `ds` / `xiaoke` / `gpt` 三套；0.4.3-sta1n.3 曾把第三套 `gpt`
改名成 `gemini`；**0.4.3-sta1n.4 起 `gpt` 与 `gemini` 并存**，共四套 —— `gpt` 用小龙娘立绘与紫藤配色，
`gemini` 用哈基米立绘与星紫配色。

只想要原版外观：把主题设为 `ds` 即可 —— 那套主题**不使用** `xiaoke1.png` / `gpt-chibi.png` /
`gemini-chibi.png`，角色回到大肥鱼。

## 三、元数据清理

图片素材曾内嵌过设计工具的 XMP 归属信息（工具名、模板名、账号 id，甚至第三方品牌名）。自 **0.3.1** 起，随包 PNG **一律剥离** `eXIf` / `iTXt` / `tEXt` / `zTXt` 元数据块，只保留渲染必需的 `IHDR` / `sRGB` / `gAMA` / `pHYs` / `IDAT` / `IEND`。

- 复核：解析每个 PNG 的块序列，确认不再有文本 / EXIF 块；
- 剥离：逐块重写，不触碰像素数据（IHDR/IDAT/IEND 原样保留），因此画面完全不变。

## 四、权利主张 / Takedown

如果你认为 `assets/` 中有素材侵犯了你的权利，请在本仓库开一条 issue，说明**文件名**与**依据**，我们会在核实后**立即替换或移除**，不附加其它条件。我们也欢迎直接提供可自由再分发的替代素材。
