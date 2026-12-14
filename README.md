# 小鲸鱼记账挂件

**在 DSH 聊天窗口右下角，点一下角色就能看余额和今天花了多少钱。**

这款插件适用于 **DeepSeek Harness（DSH）网页版和桌面客户端**。默认查询 DeepSeek 官方余额，也支持兼容 New API 的中转站。

- **看花费**　每轮对话结束后，可以让角色弹出气泡，告诉你这一轮大约花了多少钱。
- **设提醒**　自己定好余额下限和每日预算，余额不足或花费达到预算时，角色会提醒你。
- **换风格**　大肥鱼的靛蓝、小克的暖橙、小龙娘的紫藤和 Gemini 的星紫，连同角色、气泡配色和默认台词一起切换。

## 四款主题预览

同一份余额，四种配色。下图以 STA1N 的曲奇 🍪 为单位，金额为示例。

![大肥鱼、小克、小龙娘和 Gemini 四款主题，椭圆气泡显示余额、今日已用和峰谷倒计时](docs/widget-preview.png)

### 操作截图（示例金额）

| 点击右下角的角色 | 打开菜单，选择第一行「主题」 |
| :---: | :---: |
| <img src="docs/balance.png" width="260" alt="余额气泡显示余额 86.20 元，今日已用 12.40 元"> | <img src="docs/themes.png" width="351" alt="主题下拉菜单中的大肥鱼、小克、小龙娘和 Gemini"> |

切换主题后，自己设置的气泡内容会保留。

欢迎使用我的邀请链接https://sta1n.ai/sign-up?aff=PdGJ
双方都会获得20🍪

## 安装到 DSH 网页版

在运行 DSH 的电脑上打开终端，复制下面这条命令，按回车。

```powershell
dsh plugin --profile web add github:qingcheng6/dsh-whale-widget-sta1n
```

安装完成后，重启 `dsh web` 并刷新聊天页面。看到右下角的大肥鱼，就可以点它查余额了。

---

<details>
<summary>桌面客户端怎么安装？</summary>

在 DSH 桌面客户端的聊天窗口里发送下面这句话，安装后完全退出客户端再重新打开。

> 请用内置的 `plugin_manager` 安装 GitHub 上的 `qingcheng6/dsh-whale-widget-sta1n` 插件。

</details>

<details>
<summary>怎么连接中转站？</summary>

只向你信任的中转站提供密钥。以下参数以使用曲奇计价的站点为例，其他站点请按实际计费规则填写。

装好后默认显示**官方 DeepSeek** 余额。要换成中转站：点挂件 → **菜单** → 底部
**「- = 小鲸鱼记账 = -」** → **「+ 添加模型（自定义 API）」**，厂商模板选 **OpenAI 兼容中转站**，
币种选 **曲奇 🍪**，Base URL 填中转站地址（**不带 `/v1`**、结尾无斜杠），并勾上
**允许把凭据发送到自定义地址**。

展开「接口与字段（高级）」，核对以下四项。

| 字段 | 值 |
|---|---|
| 余额字段 | `hard_limit_usd`（模板默认是 `data.total_credits`） |
| 已用字段 | `unused_total_usage`（否则已用扣两次） |
| 数值乘数 | `10` |
| 用量乘数 | `0.1` |

完整字段表、报错对照与避坑说明：[docs/安装与配置指南.md](docs/安装与配置指南.md)。
保存后点 **「测试连通性」** 验证。

</details>

<details>
<summary>费用估算、更新与卸载</summary>

中转站的每轮花费按统一单价估算，低价时段或按次收费时可能有偏差。实际扣费请以服务商账单为准。

插件不会自动检查更新。可在 [版本下载页](https://github.com/qingcheng6/dsh-whale-widget-sta1n/releases) 查看新版本。

**卸载网页版插件**

```powershell
dsh plugin --profile web remove dsh-whale-widget-sta1n
```

用户数据在 `%USERPROFILE%\.dsh\`（余额记录、泡泡配置、API key），卸载插件不会删除。

</details>

<details>
<summary>主题立绘与开发说明</summary>

| 大肥鱼 `ds` | 小克 `xiaoke` | 小龙娘 `gpt` | Gemini `gemini` |
|---|---|---|---|
| <img src="assets/DSniang1.png" width="170" alt="大肥鱼"> | <img src="assets/xiaoke1.png" width="170" alt="小克"> | <img src="assets/gpt-chibi.png" width="170" alt="小龙娘"> | <img src="assets/gemini-chibi.png" width="170" alt="Gemini"> |

[主题说明](docs/主题说明.md) · [安装与配置指南](docs/安装与配置指南.md)

主题配置见 [theme.mjs](lib/theme.mjs)，菜单交互见 [whale-widget.js](assets/whale-widget.js)。

</details>

<details>
<summary>原版仓库、作者与许可</summary>

- 本插件基于 [MeteorNOX/dsh-whale-widget](https://github.com/MeteorNOX/DeepSeek-Balance-Whale-Widget)
  修改。代码沿用原仓库 **MIT**，版权归 **MeteorNOX**，见 [LICENSE](LICENSE)。
  与原版的完整 diff：[CHANGES-vs-original.diff](CHANGES-vs-original.diff)。
- `assets/` 下的图片、动图、音效与 `icon.png` **不在 MIT 范围内**，按 [PROVENANCE.md](PROVENANCE.md)
  的说明「原样提供」，仅用于运行本插件，不授予再许可。
- **主题立绘的来源与授权**：`DSniang1.png`（大肥鱼）、
  `xiaoke1.png`（小克）、`gemini-chibi.png`（Gemini）；`gpt-chibi.png`（小龙娘）沿用上游
  [Codex-Dragon-Companion](https://github.com/qingcheng6/Codex-Dragon-Companion) 的原始授权。
  前三张由本维护者用 AI 工具生成，**不用于商业用途**。它们与 `assets/` 其余美术素材一样
  「原样提供、不授予再许可」。想看纯原版：主题选 `ds`。详见 [PROVENANCE.md](PROVENANCE.md)。

![原版仓库海报](assets/DSH2.png)

</details>
