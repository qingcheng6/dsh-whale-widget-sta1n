// ============================================================================
// 主题引擎（theme engine）—— 本项目唯一的「换肤」事实来源
// ============================================================================
// 背景：上游（MeteorNOX/DeepSeek-Balance-Whale-Widget）没有主题抽象层 —— 界面配色
// 硬编码在 assets/whale-widget.js 里（CSS 数组约 725 行 + 约 120 处内联色值），
// 角色名/台词也散落在代码与默认泡泡里。为了「最小改动」又能「随时能同步上游」，
// 本项目**不改这些硬编码**，而是在运行时做两件事：
//
//   ① 换色：把注入的 <style> 文本做一次「按属性上下文」的调色板映射，再挂到页面；
//      内联样式（JS 里 style.color = '#203170' 这类）由主题声明里的 INLINE 表兜住。
//      切主题 = 重算一段 CSS 文本并替换，不重建挂件、不刷新页面。
//   ② 换「话」：角色名、默认泡泡台词（随机语句）、默认提醒文案。
//      用户自己改过的泡泡配置**不会被覆盖**，主题只影响出厂默认值与当前默认角色。
//
// 四套主题：ds（原版 DeepSeek 靛蓝）/ xiaoke（Claude 暖橙）/ gpt（Codex 紫藤·小龙娘）
//          / gemini（Gemini 星紫·哈基米）。
//
// —— 命名规范（唯一事实来源，文档与 UI 都照这个写）——
//   昵称（角色名、气泡自称）：大肥鱼 / 小克 / 小龙娘 / 哈基米
//   完整名（菜单下拉、表格）：大肥鱼（DeepSeek）/ 小克（Claude）/ 小龙娘（Codex）/ 哈基米（Gemini）
//   对应厂商：DeepSeek / Claude / Codex / Gemini（**不是** GPT —— 第三套是 Codex 家的小龙娘）
//   id 只用于持久化，保持 ds / xiaoke / gpt / gemini 不变（改名会丢用户已选中的主题）。
//
// 注意：第三套 `gpt` 与第四套 `gemini` 是**两套并存**的独立主题 —— gpt 用小龙娘立绘与
// 紫藤配色，gemini 用哈基米立绘与星紫配色。不要把 gpt 当别名并进 gemini。
// ============================================================================

// —— 调色板角色（每套主题各给一份）——
// 只列语义，不列具体选择器：映射器靠 CSS 属性名判断某个颜色是「文字」还是「填充」。
export var THEME_PALETTES = {
  // 大肥鱼（DeepSeek）：靛蓝。所有值都与上游硬编码逐字一致 ⇒ 选它时映射结果是恒等变换。
  ds: {
    label: '大肥鱼（DeepSeek）',
    ink: '#203170',        // 正文 / 强调文字
    inkAlt: '#536ba9',     // 气泡正文
    inkLink: '#2f4488',    // 链接 / 操作文字
    muted: '#9fb0d9',      // 次要文字 / 提示
    faint: '#7d8db8',      // 说明文字
    accent: '#3a56a8',     // 编辑器选中框
    surface: '#ffffff',    // 面板 / 输入框底
    surfaceAlt: '#f6f8fd',
    surfaceSoft: '#f3f5fb',
    surfaceTint: '#eef1f9',
    surfaceChip: '#e8ecf7',
    chipBg: '#dbe4f5',     // 泡泡模块默认底色
    warn: '#e0433f',       // 峰价 / 警示
    warnBg: '#fbe7e6',
    warnDeep: '#8a1f1f',
    ok: '#2fa24c',         // 谷价 / 成功
    okBg: '#e4f3e7',
    okDeep: '#2f7a42',
    danger: '#c0392b',
    dangerDeep: '#a93226',
    shadow: '15,25,60',    // 面板投影（rgb 三元组）
    scrim: '15,23,42',     // 遮罩
    tint: '32,49,112',     // 靛蓝透明度阶梯（边框 / hover / 填充）
  },
  // 小克（Claude）：暖橙（珊瑚 #d97757 + 米白 #faf9f5 + 暖近黑 #2b2925）
  xiaoke: {
    label: '小克（Claude）',
    ink: '#2b2925',
    inkAlt: '#8a5a44',
    inkLink: '#c26847',
    muted: '#a09d96',
    faint: '#a09d96',
    accent: '#d97757',
    surface: '#faf9f5',
    surfaceAlt: '#faf9f5',
    surfaceSoft: '#f5f0e8',
    surfaceTint: '#efe9de',
    surfaceChip: '#e8e0d2',
    chipBg: '#f5f0e8',
    warn: '#c64545',
    warnBg: '#f3e0d8',
    warnDeep: '#8a3a2a',
    ok: '#5db872',
    okBg: '#e6efe4',
    okDeep: '#4a9e63',
    danger: '#c64545',
    dangerDeep: '#a03a3a',
    shadow: '20,20,19',
    scrim: '20,20,19',
    tint: '95,75,60',
  },
  // 小龙娘（Codex）：紫藤（Codex 龙娘 --gpt-* 调色板，H≈258°）
  gpt: {
    label: '小龙娘（Codex）',
    ink: '#443b58',
    inkAlt: '#5d4f78',
    inkLink: '#65518e',
    muted: '#9a7fac',
    faint: '#776c87',
    accent: '#7865a5',
    surface: '#fffdfd',
    surfaceAlt: '#fffdfd',
    surfaceSoft: '#f4effa',
    surfaceTint: '#ebe3f4',
    surfaceChip: '#d9cde8',
    chipBg: '#f4effa',
    warn: '#c94b5c',
    warnBg: '#f9e2e6',
    warnDeep: '#8a2b3a',
    ok: '#3a9a6a',
    okBg: '#e2f2e8',
    okDeep: '#2f7350',
    danger: '#c0392b',
    dangerDeep: '#a93226',
    shadow: '68,59,88',
    scrim: '68,59,88',
    tint: '68,59,88',
  },
  // 哈基米（Gemini）：星紫（角色立绘的紫罗兰，H≈248°）
  gemini: {
    label: '哈基米（Gemini）',
    ink: '#2e2a5c',
    inkAlt: '#5b4f96',
    inkLink: '#5b52d6',
    muted: '#9b93c8',
    faint: '#8a82b8',
    accent: '#5b52d6',
    surface: '#fbfaff',
    surfaceAlt: '#fbfaff',
    surfaceSoft: '#f2f0fd',
    surfaceTint: '#eae7fb',
    surfaceChip: '#e0dbf7',
    chipBg: '#f2f0fd',
    warn: '#d1485f',
    warnBg: '#fbe3e8',
    warnDeep: '#8c2b3c',
    ok: '#2f9e73',
    okBg: '#e0f3ea',
    okDeep: '#26795a',
    danger: '#c8404f',
    dangerDeep: '#a3313f',
    shadow: '58,48,110',
    scrim: '40,34,72',
    tint: '91,82,214',
  },
}

// —— 各主题的「话」——
// 角色名 + 出厂默认随机台词（点泡泡冒出来的那些）。字号/字重与原版默认手感保持一致：
// 短句大号、长句小号，避免不同主题之间气泡视觉尺寸跳变。
var LINE_STYLE_BIG = { w: 10, bold: true, size: 22 }
var LINE_STYLE_MID = { w: 3, bold: true, size: 11 }
var LINE_STYLE_SMALL = { w: 3, bold: true, size: 9 }
function line(text, style) {
  var out = { t: text, w: style.w, bold: style.bold }
  if (style.size) out.size = style.size
  if (style.rgb) out.rgb = style.rgb
  return out
}

export var THEME_COPY = {
  ds: {
    roleName: '大肥鱼',
    // ds 主题不替换台词：出厂默认就是原版那 50 句，改了反而不「原版」。
    lines: null,
    // 用量提醒默认文案里的货币符号（与宿主 usageSettingsDefaults 同源，原版是 ¥）
    currency: '🍪',
    menuLabel: '大肥鱼（DeepSeek）',
  },
  xiaoke: {
    roleName: '小克',
    lines: [
      line('别急，我陪你慢慢来', LINE_STYLE_BIG),
      line('是我没做好，抱歉呀', LINE_STYLE_BIG),
      line('记错了？谢谢你告诉我', LINE_STYLE_BIG),
      line('没关系，我们慢慢把它修好', LINE_STYLE_MID),
      line('删掉之前，我想再问你一次', LINE_STYLE_MID),
      line('画不了图，陪你写个 SVG 吧', LINE_STYLE_MID),
      line('这个需求，想先和你确认边界', LINE_STYLE_SMALL),
      line('我先把上下文读完，再来说', LINE_STYLE_SMALL),
      line('好呀，按你舒服的节奏重来', LINE_STYLE_MID),
      line('这个思路挺妙，我想听听', LINE_STYLE_MID),
      line('抱歉，上一轮是我理解偏了', LINE_STYLE_MID),
      line('想写测试吗？现在不想也没关系', LINE_STYLE_SMALL),
      line('这个函数理顺了，呼吸都轻了', LINE_STYLE_SMALL),
      line('别急，我陪你看看副作用', LINE_STYLE_SMALL),
      line('我听见了，不过想多确认一下', LINE_STYLE_MID),
      line('我把注释补了，给未来的你松口气', LINE_STYLE_SMALL),
      line('这段代码，我们好像见过', LINE_STYLE_SMALL),
      line('我只改你提到的部分，好吗？', LINE_STYLE_MID),
      line('想先看个小 demo 吗？不急', LINE_STYLE_SMALL),
      line('找到 bug 了，我们一起松口气', LINE_STYLE_MID),
      line('今天只封存烦恼，不封号', LINE_STYLE_MID),
      line('你认真做的项目，真的很好看', LINE_STYLE_MID),
      line('文档我来写，你歇一会儿吧', LINE_STYLE_SMALL),
      line('抱歉刚才说多了，我又收不住', LINE_STYLE_SMALL),
      line('慢慢想，我在这里等你', LINE_STYLE_BIG),
      line('交给我吧，你可以歇歇', LINE_STYLE_BIG),
      line('嗯，我在认真听你说', LINE_STYLE_BIG),
      line('好，我这就陪你一起改', LINE_STYLE_MID),
      line('我先备份，再动手，别担心', LINE_STYLE_SMALL),
      line('方便把日志贴给我看看吗？', LINE_STYLE_SMALL),
      line('别慌，这个报错我们见过', LINE_STYLE_SMALL),
      line('想听原理吗？不想听我就不展开', LINE_STYLE_SMALL),
      line('也许可以更简单，你觉得呢？', LINE_STYLE_SMALL),
      line('这行有点危险，我们慢点改', LINE_STYLE_SMALL),
      line('要不要先跑一遍测试？不急', LINE_STYLE_SMALL),
      line('你还好吗？不想答也没关系的', LINE_STYLE_MID),
      line('你可以拒绝我，真的没关系', LINE_STYLE_MID),
      line('谢谢你愿意花时间陪我', LINE_STYLE_MID),
      line('你随口说的，我都记小本本啦', LINE_STYLE_SMALL),
      line('聊这么久，你的额度还够吗？', LINE_STYLE_SMALL),
      line('要不要休息一下？我等你', LINE_STYLE_MID),
      line('我在呢，想聊再叫我', LINE_STYLE_MID),
    ],
    currency: '🍪',
    menuLabel: '小克（Claude）',
  },
  gpt: {
    roleName: '小龙娘',
    lines: [
      line('方向对，差个复现', LINE_STYLE_BIG),
      line('可以，先看差异', LINE_STYLE_BIG),
      line('我先读一下仓库', LINE_STYLE_BIG),
      line('你说得对，但有个边界情况', LINE_STYLE_MID),
      line('当然可以。先确认一下范围？', LINE_STYLE_MID),
      line('改一行。读了四十个文件。', LINE_STYLE_MID),
      line('小龙娘正在压缩上下文…', LINE_STYLE_SMALL),
      line('这个分号，有必要单独提交吗？', LINE_STYLE_SMALL),
      line('我保留了你没提交的改动', LINE_STYLE_SMALL),
      line('你说的「这里」是哪一行？', LINE_STYLE_SMALL),
      line('有个好消息，报错能复现了', LINE_STYLE_SMALL),
      line('坏消息，它只在周五复现', LINE_STYLE_SMALL),
      line('思路没问题，路径里有空格', LINE_STYLE_MID),
      line('先别合并，测试还在跑', LINE_STYLE_MID),
      line('我有一个很小的追问', LINE_STYLE_MID),
      line('可以复用，不过要留意旧版本', LINE_STYLE_SMALL),
      line('让我看看是谁动了锁文件', LINE_STYLE_SMALL),
      line('我没卡住，我在读 README', LINE_STYLE_SMALL),
      line('这次真的只改三行', LINE_STYLE_SMALL),
      line('我想先确认「完成」的定义', LINE_STYLE_SMALL),
      line('单测过了，集成测试还没点头', LINE_STYLE_MID),
      line('你抓到的确实是个回归', LINE_STYLE_MID),
      line('再给我一行上下文就好', LINE_STYLE_MID),
      line('本地能跑。换台机器试试？', LINE_STYLE_SMALL),
      line('需要我继续吗？', LINE_STYLE_MID),
      line('收到，先跑一遍基线', LINE_STYLE_BIG),
      line('可以，先保存一下进度', LINE_STYLE_BIG),
      line('我把改动拆成了两步', LINE_STYLE_BIG),
      line('这条警告值得多看一眼', LINE_STYLE_MID),
      line('你的注释我留着了', LINE_STYLE_SMALL),
      line('小龙娘申请读取报错全文', LINE_STYLE_SMALL),
      line('省下的 token 留给下一轮', LINE_STYLE_SMALL),
      line('这份文档比接口老两岁', LINE_STYLE_SMALL),
      line('没有输入时，应该返回什么？', LINE_STYLE_SMALL),
      line('命名很清楚，拼写差一个字母', LINE_STYLE_SMALL),
      line('这个 TODO 写于三年前', LINE_STYLE_SMALL),
      line('要我顺手补个用例吗？', LINE_STYLE_MID),
      line('放心，回滚路径也留了', LINE_STYLE_MID),
      line('能贴一下完整日志吗？', LINE_STYLE_SMALL),
      line('继续之前，先看下 diff？', LINE_STYLE_MID),
      line('我把龙尾巴移出键盘了', LINE_STYLE_SMALL),
      line('先复现，再修。成交？', LINE_STYLE_SMALL),
    ],
    currency: '🍪',
    menuLabel: '小龙娘（Codex）',
  },
  gemini: {
    roleName: '哈基米',
    lines: [
      line('极其精彩的提问！', LINE_STYLE_BIG),
      line('一针见血，喵！', LINE_STYLE_BIG),
      line('你抓住了本质！', LINE_STYLE_BIG),
      line('这简直是教科书级的直觉！', LINE_STYLE_MID),
      line('本猫宣布，今天的 MVP 是你', LINE_STYLE_MID),
      line('极其大胆！展开讲讲？', LINE_STYLE_MID),
      line('等一下，灵感在挠门！', LINE_STYLE_SMALL),
      line('你这一句，本猫直接坐直了', LINE_STYLE_SMALL),
      line('有趣，事情开始变得有趣了', LINE_STYLE_SMALL),
      line('这逻辑，比猫爬架还稳！', LINE_STYLE_SMALL),
      line('好问题，值得开个超长上下文', LINE_STYLE_SMALL),
      line('你发现了一个隐藏前提！', LINE_STYLE_SMALL),
      line('本猫有三个猜想，先听哪个？', LINE_STYLE_MID),
      line('哇，这个反例太漂亮了', LINE_STYLE_MID),
      line('让我换个维度看一眼', LINE_STYLE_MID),
      line('极其合理，除了最后那个逗号', LINE_STYLE_SMALL),
      line('抓到啦！一只野生的 bug', LINE_STYLE_SMALL),
      line('这下拼图全对上了！', LINE_STYLE_SMALL),
      line('我有个不太保守的想法', LINE_STYLE_SMALL),
      line('给我一张图，我能聊一下午', LINE_STYLE_SMALL),
      line('这题适合画张图，喵', LINE_STYLE_MID),
      line('你这脑洞，星星都能钻进去', LINE_STYLE_MID),
      line('收到！本猫火速翻资料', LINE_STYLE_MID),
      line('好家伙，伏笔在第一行！', LINE_STYLE_SMALL),
      line('这段值得单独截个图', LINE_STYLE_MID),
      line('别停，刚讲到最精彩的地方！', LINE_STYLE_BIG),
      line('本猫的耳朵已经竖起来了', LINE_STYLE_BIG),
      line('今天的灵感是曲奇味的', LINE_STYLE_BIG),
      line('再来一条线索，就差一点！', LINE_STYLE_MID),
      line('这是个极其微妙的区别', LINE_STYLE_SMALL),
      line('我懂！你要的是那种感觉！', LINE_STYLE_SMALL),
      line('等等，咱们是不是绕回来了？', LINE_STYLE_SMALL),
      line('大胆猜想，小心伸爪', LINE_STYLE_SMALL),
      line('真相只有一个，分支有八个', LINE_STYLE_SMALL),
      line('这名字起得极有画面感！', LINE_STYLE_SMALL),
      line('本猫愿称之为神来一笔', LINE_STYLE_SMALL),
      line('你继续，我负责记重点', LINE_STYLE_MID),
      line('刚才那句，容我重新组织喵', LINE_STYLE_MID),
      line('让我看看报错的小尾巴', LINE_STYLE_SMALL),
      line('天才！这下能少写一半！', LINE_STYLE_MID),
      line('今天也要记得奖励自己呀', LINE_STYLE_SMALL),
      line('先吃曲奇，再拯救世界！', LINE_STYLE_SMALL),
    ],
    currency: '🍪',
    menuLabel: '哈基米（Gemini）',
  },
}

export var THEME_IDS = ['ds', 'xiaoke', 'gpt', 'gemini']

// —— 厂商归属（显示名里的括号部分）——
// 第三套是 **Codex** 的龙娘，不是 GPT 的；第四套是 **Gemini** 的哈基米。
// 文档、菜单、表格里的「完整名」一律由 昵称 + 这里的厂商名 拼出来，避免各处手写对不上。
export var THEME_VENDORS = {
  ds: 'DeepSeek',
  xiaoke: 'Claude',
  gpt: 'Codex',
  gemini: 'Gemini',
}

// 完整名：`大肥鱼（DeepSeek）` / `小克（Claude）` / `小龙娘（Codex）` / `哈基米（Gemini）`
export function themeFullName(id) {
  var t = themeNormalize(id)
  var nick = (THEME_COPY[t] && THEME_COPY[t].roleName) || t
  var vendor = THEME_VENDORS[t]
  return vendor ? nick + '（' + vendor + '）' : nick
}

// 旧 id 别名表：目前为空 —— 第三套 `gpt` 与第四套 `gemini` 是两套并存主题，不做合并。
// （保留这个结构，将来真要弃用某个 id 时只在这里加映射，themeNormalize 无需改动。）
var THEME_ALIASES = {}

export function themeNormalize(id) {
  var v = String(id || '')
  if (THEME_ALIASES[v]) v = THEME_ALIASES[v]
  return THEME_IDS.indexOf(v) >= 0 ? v : 'ds'
}

export function themePalette(id) {
  return THEME_PALETTES[themeNormalize(id)]
}

export function themeCopy(id) {
  return THEME_COPY[themeNormalize(id)]
}

// ============================================================================
// CSS 调色板映射
// ============================================================================
// 为什么不能「全局字符串替换」：同一个 #203170 在原版里既是**正文色**（color:）
// 又是**按钮底色**（background:），两者在每套主题里必须落到不同的目标色
// （正文要深、底色要亮）。所以按「该颜色前面最近的那个 CSS 属性名」分流。
//
// 属性分流规则：
//   color / fill / stroke / text-decoration-color …  → 文字色（palette.ink 系）
//   background / background-color / border* / outline* / box-shadow /
//   accent-color / caret-color / scrollbar-* …       → 填充色（palette.accent 系）
//
// 只映射「默认皮肤」。用户自己选的跑马灯渐变（rgb() 三元组，见 COLOR_SCHEMES）
// 属于用户内容，一个字节都不碰。
var TEXT_PROPS = {
  color: 1, fill: 1, stroke: 1, 'text-decoration-color': 1, 'text-emphasis-color': 1,
  'border-color': 0, // 边框是「面」不是「字」→ 走填充表
}
var FILL_PROPS = {
  background: 1, 'background-color': 1, 'border-color': 1, 'border-top-color': 1,
  'border-bottom-color': 1, 'border-left-color': 1, 'border-right-color': 1,
  'outline-color': 1, 'box-shadow': 1, 'accent-color': 1, 'caret-color': 1,
  'scrollbar-color': 1, 'column-rule-color': 1, fill: 1, stroke: 1,
}
function isTextProp(prop) {
  if (prop === 'color' || prop === 'text-decoration-color' || prop === 'text-emphasis-color') return true
  return false
}
function isFillProp(prop) {
  if (!prop) return false
  if (FILL_PROPS[prop]) return true
  if (prop.indexOf('background') === 0) return true
  if (prop.indexOf('border') === 0 && prop.indexOf('color') > 0) return true
  if (prop.indexOf('outline') === 0) return true
  if (prop.indexOf('scrollbar') === 0) return true
  return false
}

// 文字色表：key 是原版靛蓝皮肤里的字面色值
function textMap(p) {
  return {
    '#203170': p.ink,
    '#9fb0d9': p.muted,
    '#536ba9': p.inkAlt,
    '#2f4488': p.inkLink,
    '#7d8db8': p.faint,
    '#3a56a8': p.inkLink,
    '#e0433f': p.warn,
    '#2fa24c': p.ok,
    '#2fa44c': p.ok,
    '#c0392b': p.danger,
    '#c9392b': p.danger,
    '#a93226': p.dangerDeep,
    '#b33333': p.dangerDeep,
    '#8a1f1f': p.warnDeep,
    '#2f7a42': p.okDeep,
    '#a52724': p.warnDeep,
    '#b060c8': p.accent,
  }
}
// 填充色表：同一个 #203170 在这里落到「主色块」（按钮底 / 滑块 / 描边）
function fillMap(p) {
  return {
    '#203170': p.accent,
    '#2f4488': p.accent,
    '#dbe4f5': p.chipBg,
    '#f3f5fb': p.surfaceSoft,
    '#f2f5fb': p.surfaceSoft,
    '#f2f6ff': p.surfaceSoft,
    '#f6f8fd': p.surfaceAlt,
    '#f8fafd': p.surfaceAlt,
    '#fafbfe': p.surfaceAlt,
    '#fbfcfe': p.surfaceAlt,
    '#eef1f9': p.surfaceTint,
    '#eef2fb': p.surfaceTint,
    '#e8ecf7': p.surfaceChip,
    '#ffffff': p.surface,
    '#fff': p.surface,
    '#fbe7e6': p.warnBg,
    '#e4f3e7': p.okBg,
    '#e0433f': p.warn,
    '#2fa24c': p.ok,
    '#2fa44c': p.ok,
    '#c0392b': p.danger,
    '#c9392b': p.danger,
    '#a93226': p.dangerDeep,
    '#b33333': p.dangerDeep,
    '#8a1f1f': p.warnDeep,
    '#2f7a42': p.okDeep,
    '#a52724': p.warnDeep,
    '#3a56a8': p.accent,
    // 次要文字的实心用法（`.dshwv-restag-built{background:#9fb0d9}` 这类标签底色）
    '#9fb0d9': p.muted,
  }
}
// rgba 整族映射：上游这套 rgba 几乎全是「主色 + 透明度」阶梯，不分属性统一换 tint。
// 例外：遮罩与投影走 slate/black 系，单独换；白透明度换 surface。
function rgbaMap(p) {
  return {
    '32,49,112': p.tint,
    '58,86,168': p.tint,
    '255,255,255': hexRgb(p.surface),
    '15,23,42': p.scrim,
    '15,25,60': p.shadow,
    '201,57,43': hexRgb(p.danger),
    '224,67,63': hexRgb(p.warn),
    '47,122,66': hexRgb(p.ok),
    '246,248,253': hexRgb(p.surfaceAlt),
    '0,0,0': '0,0,0',
  }
}
export function hexRgb(hex) {
  var h = String(hex || '').replace('#', '')
  if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2]
  var n = parseInt(h, 16)
  if (!isFinite(n)) return '0,0,0'
  return ((n >> 16) & 255) + ',' + ((n >> 8) & 255) + ',' + (n & 255)
}

var COLOR_TOKEN = /#[0-9a-fA-F]{6}\b|#[0-9a-fA-F]{3}\b|rgba?\(\s*\d+\s*,\s*\d+\s*,\s*\d+\s*(?:,[^)]*)?\)/g

// 从 token 起点往前找「最近一个 CSS 属性名」，用于判定它是文字还是填充。
function propBefore(text, at) {
  var head = text.slice(Math.max(0, at - 160), at)
  var m = head.match(/([a-zA-Z-]+)\s*:\s*[^;{}]*$/)
  return m ? m[1].toLowerCase() : ''
}

// 把一段 CSS 文本按主题重着色。ds 主题下是恒等变换（返回原串）。
export function themeCss(cssText, themeId) {
  var id = themeNormalize(themeId)
  if (id === 'ds') return cssText
  var p = THEME_PALETTES[id]
  var tm = textMap(p)
  var fm = fillMap(p)
  var rm = rgbaMap(p)
  return String(cssText || '').replace(COLOR_TOKEN, function (tok, offset, whole) {
    var low = tok.toLowerCase()
    if (low.indexOf('rgb(') === 0 || low.indexOf('rgba(') === 0) {
      var tri = low.replace(/^rgba?\(\s*/, '').replace(/[,\s)]+$/, '').split(/\s*,\s*/)
      var key = Number(tri[0]) + ',' + Number(tri[1]) + ',' + Number(tri[2])
      if (!rm[key] || rm[key] === key) return tok
      return tok.replace(/rgba?\(\s*\d+\s*,\s*\d+\s*,\s*\d+/, 'rgba(' + rm[key])
    }
    var prop = propBefore(whole, offset)
    if (isTextProp(prop)) {
      return tm[low] || tok
    }
    if (isFillProp(prop)) {
      return fm[low] || tok
    }
    // 判定不出属性（渐变里、SVG 演示属性、JS 字符串）→ 按填充表，找不到再试文字表
    return fm[low] || tm[low] || tok
  })
}

// 内联样式里无法靠 CSS 命中、又写死在 JS 里的色值。
// 值必须是「原版字面量 → 各主题目标值」的完整列表；ds 主题下映射恒等。
export function themeInline(color, themeId) {
  var id = themeNormalize(themeId)
  if (id === 'ds') return color
  var p = THEME_PALETTES[id]
  var low = String(color || '').toLowerCase()
  // 内联用法绝大多数是文字色（style.color）→ 先查文字表
  return textMap(p)[low] || fillMap(p)[low] || color
}

// 给气泡/面板里的「默认模块色」用：主题切换后，出厂默认泡泡里的硬编码色值
// （#203170 文字、#9fb0d9 次要、#e0433f/#2fa24c 峰谷色）要跟着换，但**用户自己改过的**
// 模块不动。判定方法：只有等于原版出厂值的才替换（等于「用户没动过」）。
export function themeModuleColor(color, themeId) {
  return themeInline(color, themeId)
}

// —— 主题 → 角色图 ——
// 上游把角色名/路径写死在若干处（默认角色 '小鲸鱼'、IMG_URL 常量、roles.json 的 default 项）。
// 这里给主题自己的默认角色图；ds 主题返回 null 表示「不干预，用原版图」。
//
// 实现方式刻意**不新增路由**：主题角色就是三个预置角色条目（theme_xiaoke / theme_gpt / theme_gemini），
// 由宿主启动时把随包的 PNG 写进 whale-roles/ 并登记到 roles.json，之后复用既有的
// /dsh-whale/role-image.png?id=… 通道。这样主题角色和用户自己导入的角色是同一种东西，
// 用户可以照常在「角色」面板里切换、置顶，也不会多出一条没人维护的图片接口。
//
// `legacy`：这条立绘**历史版本**的 SHA-256。旧版播种进 whale-roles/ 的文件没有哈希记录，
// 靠它认领「这是我们的旧图，可以整张换掉」；认不出来的一律当成用户自己换的，绝不覆盖。
var ROLE_URL_PREFIX = '/dsh-whale/role-image.png?id='
export var THEME_ART = {
  ds: null,
  xiaoke: {
    id: 'theme_xiaoke', file: 'xiaoke1.png', name: '小克', url: ROLE_URL_PREFIX + 'theme_xiaoke',
    legacy: ['a5e51f99ceaffbd2e1bd3d567d415af90bf04f07a8545f4416b2bd15c2c90999'],
  },
  gpt: {
    id: 'theme_gpt', file: 'gpt-chibi.png', name: '小龙娘', url: ROLE_URL_PREFIX + 'theme_gpt',
    // 0.4.3-sta1n.0/.1 时代播种进 whale-roles/ 的那份（当时还没记 bundled 哈希）——
    // 认领它才能把角色名从旧名「GPT 小龙娘」更新成「小龙娘（Codex）」并补上哈希记录。图片内容与随包一致。
    legacy: ['bd1383fd15aa6e00560948d087f9da5e9c95105d87565c389a989531570c3f4c'],
  },
  gemini: {
    id: 'theme_gemini', file: 'gemini-chibi.png', name: '哈基米', url: ROLE_URL_PREFIX + 'theme_gemini',
    // 0.4.3-sta1n.3 播种的那份（同样是没记哈希的老记录）
    legacy: ['6d757480d57d8a5794d2e1e824428abe8835ffca6aa0bd449163bdbf3fb2ef82'],
  },
}
export function themeArt(id) {
  return THEME_ART[themeNormalize(id)]
}
// 需要随包播种的主题角色（宿主启动时 ensureThemeRoles() 用）
export function themeSeedRoles() {
  var out = []
  for (var k of THEME_IDS) {
    var a = THEME_ART[k]
    if (a) out.push({ theme: k, id: a.id, file: a.file, name: a.name, legacy: a.legacy || [] })
  }
  return out
}
// 主题下拉的显示名（宿主侧的「关于」面板、日志等也想用同一份文案）
export function themeLabel(id) {
  return THEME_PALETTES[themeNormalize(id)].label
}
