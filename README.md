# dsh-whale-widget-sta1n

DSH（DeepSeek Harness）右下角「小鲸鱼」余额挂件的中转站适配版。

**这是 [MeteorNOX/dsh-whale-widget](https://github.com/MeteorNOX/DeepSeek-Balance-Whale-Widget) 的修改版，不是原创项目。**
原版功能全部保留，本版只做了三件事：让余额能读中转站的 New API 接口、支持自定义货币符号（如 🍪）、
把每轮消耗与余额的单位统一。改动明细见 [docs/FORK-NOTES.md](docs/FORK-NOTES.md)，
与原作者原版的完整 diff 见 [CHANGES-vs-original.diff](CHANGES-vs-original.diff)。

**0.4.3 起另加一套主题**：原版 DeepSeek 靛蓝 / 小克 Claude 暖橙 / GPT 小龙女紫藤，菜单里随时切换，
配色、角色、台词一起换，已保存的泡泡配置不受影响。详见 **[docs/主题说明.md](docs/主题说明.md)**。

## 主题（0.4.3）

挂件菜单 → **主题** → 三选一，立即生效，不用刷新也不用重启。默认 `ds`，即**逐字节的原版外观**。

| 主题 | 主色 | 角色 |
|---|---|---|
| DeepSeek 鲸鱼（`ds`，默认） | 靛蓝 | 原版小鲸鱼 |
| 小克（`xiaoke`） | 珊瑚橙 | 小克 |
| GPT 小龙女（`gpt`） | 紫藤 | GPT 小龙女 |

主题立绘 `assets/xiaoke1.png`、`assets/gpt-chibi.png` **不用于任何商业用途**，
来源与许可范围见 [PROVENANCE.md](PROVENANCE.md)。

## 装之前请先卸原版

本包的包名是 `dsh-whale-widget-sta1n`，可以和原版共存——但会同时出现两个挂件。
建议只留一个：

```powershell
dsh plugin --profile web remove dsh-whale-widget
```

## 安装

### 从本仓库安装

```powershell
dsh plugin --profile web add github:qingcheng6/dsh-whale-widget-sta1n
```

装完重启 `dsh web`（或完全退出桌面客户端再打开），然后刷新页面。

### 从本地目录安装

把仓库下载到固定目录（**不要在临时目录**），然后：

```powershell
dsh plugin --profile web add link:D:\Plugins\dsh-whale-widget-sta1n
```

要装的是**包含 `package.json` 的那一层**。

### 官方桌面客户端（Electron）

桌面端读的是 `desktop` profile，`dsh plugin --profile desktop` 会被 CLI 拒绝（设计如此）。
请**在 DSH 会话里让 Agent 用内置的 `plugin_manager` 安装**，不要用上面的 `--profile web` 命令。

## 配置 API（必做）

装好后挂件默认显示的是**官方 DeepSeek** 余额。要换成你的中转站：

1. 点右下角小鲸鱼 → **「菜单」**（菜单按钮隐藏了的话：电脑端右键鲸鱼）
2. 点底部 **「- = 小鲸鱼记账 = -」**
3. 点 **「+ 添加模型（自定义 API）」**，按下表填

| 字段 | 填写内容 |
|---|---|
| 名称 | 随便填，会显示在挂件里 |
| 厂商模板 | **OpenAI 兼容中转站** |
| 币种 | **曲奇 🍪（10🍪 = 1 元）** |
| 凭据名 | 如 `MY_RELAY_API_KEY`（换一家站就换一个名字） |
| API key | 你的中转站 key |
| Base URL | 中转站地址，如 `https://xxx.ai`（**不带 `/v1`**，结尾不加斜杠） |
| 允许把凭据发送到自定义地址 | **必须勾上** |

展开 **「接口与字段（高级）」**：

| 字段 | 填写内容 |
|---|---|
| 余额接口 | `{base}/v1/dashboard/billing/subscription` |
| 请求头 | `Bearer {key}` |
| 请求方法 | `GET` |
| 余额字段 | `hard_limit_usd` ← 模板默认是 `data.total_credits`，**必须改** |
| 总量字段 | 留空 |
| 已用字段 | `unused_total_usage` ← **必须这样填**，否则已用被扣两次 |
| 数值乘数 | **`10`** |
| 用量接口 | `{base}/v1/dashboard/billing/usage` |
| 用量字段 | `total_usage` |
| 用量乘数 | **`0.1`** |
| 事件匹配 | 常用模型名，逗号分隔，如 `claude, gemini, deepseek` |
| 单价（可选） | 命中 `0.02` / 未命中 `1` / 输出 `4`，币种人民币 |

保存后点 **「测试连通性」** 验证。

完整步骤、报错对照表、避坑说明见 **[docs/安装与配置指南.md](docs/安装与配置指南.md)**。

## 让泡泡显示中转站

默认泡泡绑的是内置 DeepSeek。切换方法：
菜单 → **「按压泡泡设置」** → 「首次点击 · 编辑内容」→ 删掉旧的「总余额」模块 →
从调色板点 **「余额·你的中转站名称」** → 保存 → `Ctrl+F5`。

## 已知限制

- **每轮消耗是估算**：所有中转站模型共用一组单价（默认该站高峰档），闲时实际价是它的一半，
  所以闲时估算偏高约一倍；按次计费的模型（名字带 `[次]`）实际按次收费，与 token 估算有出入。
  **余额和今日已用以余额差为准，是准的。**
- **更新检查已停用**：本包没发布到 npm，原版逻辑会比对 npm 上的 `dsh-whale-widget` 并一直提示
  「可升级到 0.4.2」——一升级就把适配覆盖了。所以本版直接返回「无更新」，新版本请向分发者索取。

## 许可与署名

- 代码沿用原仓库 **MIT** 许可，版权归 **MeteorNOX**，见 [LICENSE](LICENSE)。
- `assets/` 下的图片、动图、音效与 `icon.png` **不在 MIT 范围内**，
  按原仓库 [PROVENANCE.md](PROVENANCE.md) 的说明「原样提供」，仅用于运行本插件，不授予再许可。
- 本修改版未新增美术素材。
- 原项目：<https://github.com/MeteorNOX/DeepSeek-Balance-Whale-Widget>

## 卸载

```powershell
dsh plugin --profile web remove dsh-whale-widget-sta1n
```

用户数据在 `%USERPROFILE%\.dsh\`（余额记录、泡泡配置、API key），卸载插件不会删除它们。
