# 小鲸鱼记账挂件 · STA1N 版

在 DeepSeek Harness 的聊天窗口里，点一下右下角的角色看余额，打开记账面板就能切换 **DeepSeek 官方账户和多个 New API 中转站**。

![大肥鱼（DeepSeek）显示曲奇余额，哈基米（Gemini）、小龙娘（Codex）和小克（Claude）分别展示内置台词](docs/widget-preview.png)

四套主题自带角色、配色和台词。在 **菜单 → 主题** 里切换即可。上图中大肥鱼已切换到 STA1N，金额为示例。首次使用默认显示 DeepSeek 官方余额（¥）。

## 先装到桌面端

在 **DeepSeek Harness 桌面端**新建对话，发送下面这句话。

> 请用内置的 `plugin_manager` 将 GitHub 插件 `github:qingcheng6/dsh-whale-widget-sta1n` 安装到 desktop 配置。若已安装原版 dsh-whale-widget，请先提示我，避免两个挂件重叠。

安装后从 **应用 → 退出** 完全关闭 DSH，再重新打开。右下角出现大肥鱼就可以用了。

<details>
<summary>桌面端命令行安装、网页版安装与更新</summary>

已配置 `dsh` 命令时，桌面端运行

```powershell
dsh plugin --profile desktop add github:qingcheng6/dsh-whale-widget-sta1n
```

网页版在运行 DSH 的电脑上执行

```powershell
dsh plugin --profile web add github:qingcheng6/dsh-whale-widget-sta1n
```

重启对应客户端或 Web 服务。已有旧版、需要固定版本或卸载时，见[安装与配置指南](docs/安装与配置指南.md)。

</details>

## 填一个 API key，接入 STA1N

打开 **挂件菜单 → 小鲸鱼记账 → STA1N 中转站 → 设置**，填入 STA1N 的 API key，点 **保存**。保存后点账户名，余额和今日用量会出现在气泡里。

![四套主题的账户切换菜单，选中的账户以主题色和白点标记](docs/setup.png)

**新增模型（自定义 API）** 也会优先选中 STA1N，默认使用曲奇 🍪，10 🍪 = 1 元。DeepSeek 官方账户保留原币种。要再接一个站点，选择 **New API / OpenAI 兼容中转站**，填入该站的地址和独立密钥。请先核对[接口与计费单位](docs/安装与配置指南.md#其他-new-api-中转站)。

### 点账户名切换气泡

首次使用时，气泡显示 **DeepSeek（内置）** 的人民币余额。配置好 API key 后，回到 **小鲸鱼记账**，直接点 **STA1N 中转站** 看 🍪 余额和今日用量。点 **DeepSeek（内置）** 即可切回人民币和大肥鱼（DeepSeek）主题。

**点名称切换，点设置改配置。** 切换后菜单保持打开，选中项会亮起当前主题色和白点。 无需手动编辑气泡。官方余额和中转站余额共用四套主题的流光字体、气泡框和峰谷倒计时。曲奇符号保持原色，紧贴金额。

![四套主题的余额气泡，分别展示 DeepSeek 人民币和 STA1N 曲奇示例金额](docs/balance-themes.png)

## 曲奇还剩多少，今天花了多少？

![STA1N 余额不高于 50 曲奇时提醒，今日已用达到 100 曲奇时提醒](docs/limits.png)

两项默认开启，点 **设置 → 编辑** 可分别改阈值或关闭。今日用量按挂件观察到的余额下降累计，每轮消耗按用量估算，最终以站点账单为准。

<details>
<summary>四套主题和内置台词</summary>

<img src="docs/themes.png" width="265" alt="主题下拉菜单的四个选项">

| 主题 | 配色 | 气泡 |
| --- | --- | --- |
| 大肥鱼（DeepSeek） | 靛蓝 | 保留原版 50 句 |
| 哈基米（Gemini） | 星紫 | “你这一句，本猫直接坐直了” |
| 小龙娘（Codex） | 紫藤 | “改一行。读了四十个文件。” |
| 小克（Claude） | 暖橙 | “今天只封存烦恼，不封号” |

每个新增角色各有 42 句。切换主题会保留自己写的内容。[主题说明](docs/主题说明.md)

</details>

[STA1N 邀请注册链接](https://sta1n.ai/sign-up?aff=PdGJ)（含作者邀请码，已有账户可直接使用）

## 来源与许可

基于 [MeteorNOX 的 DeepSeek Balance Whale Widget](https://github.com/MeteorNOX/DeepSeek-Balance-Whale-Widget) 0.4.2，保留原版的记账、气泡、音效和角色设置，增加四套主题、曲奇显示与 STA1N 快捷配置。[改动说明](docs/FORK-NOTES.md) · [版本记录](https://github.com/qingcheng6/dsh-whale-widget-sta1n/tags)

代码沿用 [MIT](LICENSE)。插画、图标和音效另有使用限制，详见[素材来源与许可](PROVENANCE.md)。小龙娘立绘来自 [Codex Dragon Companion](https://github.com/qingcheng6/Codex-Dragon-Companion)。
