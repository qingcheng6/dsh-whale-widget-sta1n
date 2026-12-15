import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import vm from 'node:vm'

// 只读取真实实现片段，在内存里运行：没有浏览器、网络或真实 localStorage。
const client = fs.readFileSync(new URL('../assets/whale-widget.js', import.meta.url), 'utf8')
function fn(name) {
  const start = client.indexOf('function ' + name + '(')
  assert.ok(start >= 0, 'missing function ' + name)
  const end = client.indexOf('\n}', start)
  assert.ok(end > start, 'unterminated function ' + name)
  return client.slice(start, end + 2)
}
function between(a, b) {
  const s = client.indexOf(a)
  const e = client.indexOf(b, s)
  assert.ok(s >= 0 && e > s, 'missing block ' + a)
  return client.slice(s, e)
}
function storage(initial = {}) {
  const data = new Map(Object.entries(initial))
  return {
    data,
    getItem(k) { return data.has(k) ? data.get(k) : null },
    setItem(k, v) { data.set(k, String(v)) },
    removeItem(k) { data.delete(k) },
  }
}
const models = [
  { id: 'deepseek', name: 'DeepSeek', builtin: true, provider: 'deepseek', currency: 'CNY', balance: 88, todayUsage: 1.5, todayUsageCurrency: 'CNY' },
  { id: 'sta1n', name: 'STA1N 中转站', sta1n: true, currency: '🍪', balance: 1234.5, todayUsage: 67.89, todayUsageCurrency: '🍪' },
  { id: 'usd', name: 'OpenRouter', currency: 'USD', balance: 12.3, todayUsage: 4.5, todayUsageCurrency: 'USD' },
  { id: 'cny', name: 'Kimi', currency: 'CNY', balance: 0, todayUsage: 0, todayUsageCurrency: 'CNY' },
  { id: 'broken', name: '坏账户', currency: 'CNY', balance: null, todayUsage: 9.99, error: '余额获取失败' },
  { id: 'events', name: '仅事件账户', currency: 'USD', balance: null, todayUsage: 2, todayUsageCurrency: 'USD', balanceMode: 'events', hasBalanceApi: false },
  { id: 'legacy', name: '旧曲奇', currency: 'CNY1', balance: 5, todayUsage: 1, todayUsageCurrency: 'CNY1' },
]
const displayFns = ['dshwAccountModel', 'dshwAccountActive', 'dshwAccountAmountText', 'dshwAccountTodayText', 'dshwAccountLabel',
  'dshwAccountMarkRows', 'dshwAccountPick', 'dshwAccountSync', 'apiModelById', 'apiTodayCur', 'apiFmtMoney']
const bubbleFns = ['bubbleAmountText', 'bubbleTodayText', 'bubbleBonusText', 'bubbleRechargeText', 'bubbleRowContentOf']

function makeEnv(initial, extra = {}) {
  const calls = []
  const els = []
  class El {
    constructor(tag) {
      this.tagName = tag.toUpperCase()
      this.children = []
      this.attrs = {}
      this.style = {}
      this.handlers = {}
      this.className = ''
      this.textContent = ''
      this.type = ''
      this.title = ''
      this.offsetWidth = 0
      this.scrollWidth = 0
      this.clientWidth = 0
      els.push(this)
    }
    appendChild(c) { this.children.push(c); c.parentNode = this; return c }
    addEventListener(type, cb) { (this.handlers[type] ||= []).push(cb) }
    setAttribute(k, v) { this.attrs[k] = String(v) }
    getAttribute(k) { return k in this.attrs ? this.attrs[k] : null }
    fire(type, ev = {}) { for (const cb of this.handlers[type] || []) cb({ stopPropagation() {}, preventDefault() {}, target: this, ...ev }) }
    all() { return this.children.flatMap(c => [c, ...c.all()]) }
  }
  const document = {
    createElement(tag) { return new El(tag) },
    querySelectorAll(sel) {
      const all = [...els, ...panel ? panel.all() : []]
      if (sel.includes('accpick')) return all.filter(e => e.className.split(/\s+/).includes('dshwv-accpick') && e.getAttribute('data-account-id') !== null)
      return []
    },
  }
  const panel = new El('div')
  const ctx = {
    localStorage: storage(initial),
    apiModels: JSON.parse(JSON.stringify(models)),
    apiTemplates: [],
    apiModelsLoaded: true,
    apiModelsLoadFailed: false,
    apiModelsError: '',
    usageSet: null,
    usagePanel: panel,
    menuRow: () => new El('div'),
    menuLabel: (t) => { const e = new El('span'); e.textContent = t; return e },
    mkScrollCell: (t, cls) => { const e = new El('span'); e.className = cls || ''; e.textContent = t; return e },
    apiBtn: (t) => { const b = new El('button'); b.type = 'button'; b.textContent = t; return b },
    apiCodexRowText: () => '', apiPlanSummary: () => '', apiQuotaSummary: () => '',
    fmt: vm.runInNewContext('(' + fn('fmt') + ')'),
    document,
    dshwvThemeCss: (s) => s, dshwvThemeId: () => 'ds',
    apiSelectedFrameId: () => '', apiQuotaOf: () => null,
    state: { balance: 77, currency: 'CNY', todayUsage: 7, todayUsageCurrency: 'CNY', usageLabel: '本地估算', status: 'ok', bonusBalance: 8, rechargeBalance: 9 },
    shown: 55,
    dshwvSetTheme: (id, opts) => calls.push(['theme', id, !!(opts && opts.silent)]),
    closeMenu: () => calls.push(['closeMenu']),
    render: () => calls.push(['render']),
    sceneOpen: (kind, renderFn) => { calls.push(['scene', kind]); if (kind === 'custom' && renderFn) renderFn() },
    bubbleRenderDefault: () => calls.push(['default']), BUBBLE_MS: 5000,
    bubbleRenderModules: (mods) => calls.push(['modules', JSON.parse(JSON.stringify(mods))]),
    bubbleSeq: [{ kind: 'custom', modules: [{ type: 'balance' }, { type: 'today' }] }, { kind: 'random' }],
    BUBBLE_DEFAULT_ITEMS: [{ kind: 'custom', modules: [{ type: 'text', text: 'DeepSeek 余额' }, { type: 'balance', size: 20, rgb: 'indigo', tpl: '{balance_ds}' }] }],
    bubbleIsChoice: () => false, applyBubbleFrameFor: () => {}, pickRandomLines: () => ['下一句'],
    bubbleRoundOn: false, bubbleSeqIdx: 0, bubbleShown: false, bubbleScene: null, bubbleCfg: null,
    openApiModelPanel: (id) => calls.push(['modelPanel', id]),
    openApiModelMenu: (id) => calls.push(['modelMenu', id]),
    bubbleIsPeakCount: () => false, bubbleIsModelMod: () => false,
    bubbleContentText: (m, t) => t, bubbleCountTextOf: () => '', bubblePeakText: () => '', bubblePickLine: () => null,
  }
  Object.assign(ctx, extra)
  vm.createContext(ctx)
  vm.runInContext(between('// —— 余额气泡的当前账户', '// 模型列表回来后再核对记忆的账户'), ctx)
  vm.runInContext([...displayFns, ...bubbleFns].map(fn).join('\n'), ctx)
  vm.runInContext(fn('bubbleShowSeqNext'), ctx)
  return { ctx, calls, panel, document, els }
}

test('default is DeepSeek official CNY; switch shows each account own balance/today and currency', () => {
  const { ctx } = makeEnv()
  assert.equal(ctx.dshwAccountActive(), false)
  assert.equal(ctx.dshwAccountLabel(), 'DeepSeek 余额')
  // 旧气泡读取仍走 DeepSeek state：余额未切换成任何自定义账户
  assert.equal(ctx.bubbleRowContentOf({ type: 'balance' }).txt, '¥ 55.00')

  ctx.dshwAccountPick(ctx.apiModelById('sta1n'))
  assert.equal(ctx.dshwAccountId, 'sta1n')
  assert.equal(ctx.localStorage.getItem('dshw-account'), 'sta1n')
  assert.equal(ctx.dshwAccountLabel(), 'STA1N 余额')
  assert.match(ctx.bubbleRowContentOf({ type: 'balance' }).txt, /^🍪 1234\.50$/)
  assert.equal(ctx.bubbleRowContentOf({ type: 'today' }).txt, '今日已用 🍪 67.89')
  // 自定义账户不沿用 DeepSeek 赠金/充值数据
  assert.equal(ctx.bubbleBonusText(), '—')
  assert.equal(ctx.bubbleRechargeText(), '—')

  ctx.dshwAccountPick(ctx.apiModelById('usd'))
  assert.equal(ctx.dshwAccountAmountText(), '$ 12.30')
  assert.equal(ctx.dshwAccountTodayText(), '$ 4.50')
  assert.equal(ctx.bubbleRowContentOf({ type: 'balance' }).txt, '$ 12.30')

  ctx.dshwAccountPick(ctx.apiModelById('cny'))
  assert.equal(ctx.dshwAccountAmountText(), '¥ 0.00', 'a real zero balance is still shown as zero')

  ctx.dshwAccountPick(ctx.apiModelById('legacy'))
  assert.equal(ctx.dshwAccountAmountText(), '🍪 5.00')
  assert.equal(ctx.dshwAccountTodayText(), '🍪 1.00')
})

test('errors and missing data never show zero or another account', () => {
  const { ctx } = makeEnv({ 'dshw-account': 'broken' })
  assert.equal(ctx.dshwAccountId, 'broken')
  ctx.dshwAccountPick(ctx.apiModelById('broken'))
  assert.equal(ctx.bubbleRowContentOf({ type: 'balance' }).txt, '--')
  assert.equal(ctx.bubbleRowContentOf({ type: 'today' }).txt, '今日已用 --')
  ctx.dshwAccountPick(ctx.apiModelById('events'))
  assert.equal(ctx.dshwAccountAmountText(), '—')
  assert.equal(ctx.dshwAccountTodayText(), '$ 2.00')
  // 加载中/失败态不回落为 DeepSeek 余额
  ctx.apiModelsLoaded = false
  ctx.apiModelsLoadFailed = false
  assert.equal(ctx.dshwAccountAmountText(), '…')
  assert.equal(ctx.bubbleRowContentOf({ type: 'balance' }).txt, '…')
  ctx.apiModelsLoadFailed = true
  assert.equal(ctx.dshwAccountAmountText(), '--')
  assert.equal(ctx.dshwAccountTodayText(), '--')
})

test('picking closes menu immediately, opens balance bubble, restores DeepSeek theme only for builtin, persists; adding/deleting accounts', () => {
  const first = makeEnv()
  assert.deepEqual(first.calls, [])
  first.ctx.dshwAccountPick(first.ctx.apiModelById('sta1n'))
  assert.ok(first.calls.some(c => c[0] === 'closeMenu'))
  assert.ok(first.calls.some(c => c[0] === 'scene' && c[1] === 'custom'))
  assert.ok(first.calls.some(c => c[0] === 'modules' && c[1][0].type === 'balance'))
  assert.ok(!first.calls.some(c => c[0] === 'default'), 'account balance uses module renderer, not legacy three-line renderer')
  assert.equal(first.ctx.bubbleSeqIdx, 1)
  assert.equal(first.ctx.bubbleRoundOn, true)
  assert.ok(first.calls.some(c => c[0] === 'render'))
  assert.ok(!first.calls.some(c => c[0] === 'theme'), 'custom account keeps the current theme')

  // “刷新”：新环境从同一份 localStorage 恢复选中
  const reloaded = makeEnv({ 'dshw-account': first.ctx.localStorage.getItem('dshw-account') })
  assert.equal(reloaded.ctx.dshwAccountId, 'sta1n')
  assert.equal(reloaded.ctx.dshwAccountAmountText(), '🍪 1234.50')
  assert.equal(reloaded.ctx.bubbleRowContentOf({ type: 'today' }).txt, '今日已用 🍪 67.89')

  // 点 DeepSeek（内置）：清掉记忆、恢复 ds 主题，回到官方人民币
  reloaded.ctx.dshwAccountPick(reloaded.ctx.apiModelById('deepseek'))
  assert.equal(reloaded.ctx.dshwAccountId, '')
  assert.equal(reloaded.ctx.localStorage.getItem('dshw-account'), null)
  assert.ok(reloaded.calls.some(c => c[0] === 'theme' && c[1] === 'ds' && c[2] === true))
  assert.equal(reloaded.ctx.dshwAccountActive(), false)
  assert.equal(reloaded.ctx.bubbleRowContentOf({ type: 'balance' }).txt, '¥ 77.00')

  // 记忆的账户已被删除：自动回退 DeepSeek 并清掉记忆/主题
  const removed = makeEnv({ 'dshw-account': 'deleted-account' })
  removed.ctx.apiModels = removed.ctx.apiModels.filter(m => m.id !== 'deleted-account')
  removed.ctx.dshwAccountSync(false)
  assert.equal(removed.ctx.dshwAccountId, '')
  assert.equal(removed.ctx.localStorage.getItem('dshw-account'), null)
  assert.ok(removed.calls.some(c => c[0] === 'theme' && c[1] === 'ds'))
  assert.equal(removed.ctx.bubbleRowContentOf({ type: 'balance' }).txt, '¥ 77.00')
})

test('unconfigured STA1N name opens its configuration without selecting it', () => {
  const { ctx, calls } = makeEnv({ 'dshw-account': 'usd' })
  const setup = { name: 'STA1N 中转站', setupSta1n: true }
  ctx.dshwAccountPick(setup)
  assert.deepEqual(calls, [['modelPanel', null]])
  assert.equal(ctx.dshwAccountId, 'usd')
  assert.equal(ctx.localStorage.getItem('dshw-account'), 'usd')
})

test('ledger names are native buttons with aria-current; settings button stays independent', () => {
  const { ctx, calls, panel, createElement } = makeEnv()
  const buildSrc = fn('buildUsageSettingsArea')
  vm.runInContext(buildSrc, ctx)
  // Simulate an unconfigured STA1N entry as rows are built by the real function.
  ctx.apiModels.push({ name: 'STA1N 中转站', setupSta1n: true })
  ctx.apiModelsLoaded = true
  ctx.buildUsageSettingsArea()
  const rows = panel.all().filter(e => e.className === 'dshwv-audiorow' && e.style.gridTemplateColumns)
  const rowOf = (text) => rows.find(r => r.all().some(e => e.className.split(/\s+/).includes('dshwv-accpick') && e.title.includes(text)))
  const buttonsOf = (row) => row.all().filter(e => e.tagName === 'BUTTON' && e.className.split(/\s+/).includes('dshwv-accpick'))
  assert.equal(rows.length, 8, '7 models + unconfigured STA1N')
  for (const row of rows) {
    const names = buttonsOf(row)
    assert.equal(names.length, 1)
    const name = names[0]
    assert.equal(name.tagName, 'BUTTON', 'native button is keyboard focusable/activatable')
    assert.equal(name.type, 'button')
    assert.ok(!name.disabled)
    if (name.attrs['data-account-id'] !== undefined) assert.equal(name.attrs['aria-current'], rowOf('DeepSeek') === row ? 'true' : 'false')
    const settings = row.all().filter(e => e.tagName === 'BUTTON' && e.textContent === '设置')
    assert.equal(settings.length, 1, 'each row keeps an independent settings button')
  }
  // 默认 DeepSeek（内置）是可识别的当前项
  assert.equal(buttonsOf(rowOf('DeepSeek'))[0].attrs['aria-current'], 'true')

  // Click STA1N name → menu closes immediately, STA1N becomes current, no settings menu opens.
  const sta = rowOf('STA1N 中转站') ? buttonsOf(rowOf('STA1N 中转站')).find(b => b.title.includes('立即查看')) : null
  assert.ok(sta)
  sta.fire('click')
  assert.equal(ctx.dshwAccountId, 'sta1n')
  assert.ok(calls.some(c => c[0] === 'closeMenu'))
  assert.ok(!calls.some(c => c[0] === 'modelMenu'))
  assert.equal(sta.attrs['aria-current'], 'true')
  const deepseekButtons = buttonsOf(rowOf('DeepSeek'))
  assert.equal(deepseekButtons[0].attrs['aria-current'], 'false')

  // Rebuild menu: only STA1N is marked current.
  panel.children.length = 0
  ctx.buildUsageSettingsArea()
  const rows2 = panel.all().filter(e => e.className === 'dshwv-audiorow' && e.style.gridTemplateColumns)
  const current = rows2.flatMap(buttonsOf).filter(b => b.attrs['aria-current'] === 'true')
  assert.equal(current.length, 1)
  assert.ok(current[0].title.includes('STA1N'))

  // Unconfigured STA1N name click opens configuration, not selection.
  const before = calls.length
  const unconfigured = rows2.flatMap(buttonsOf).find(b => b.title.startsWith('配置 STA1N'))
  assert.ok(unconfigured)
  unconfigured.fire('click')
  assert.deepEqual(calls.slice(before), [['modelPanel', null]])
  assert.equal(ctx.dshwAccountId, 'sta1n')

  // Settings button remains separately available for every configured row.
  const usdRow = rows2.find(r => r.all().some(e => e.className.split(/\s+/).includes('dshwv-accpick') && e.title.includes('OpenRouter')))
  assert.ok(usdRow, 'row lookup by label')
  const before2 = calls.length
  const usdSettings = usdRow.all().find(e => e.tagName === 'BUTTON' && e.textContent === '设置')
  assert.ok(usdSettings)
  usdSettings.fire('click')
  assert.deepEqual(calls.slice(before2), [['modelMenu', 'usd']])
  assert.equal(ctx.dshwAccountId, 'sta1n', 'opening settings does not change the selected account')
})

test('a saved relay binding cannot override the first balance bubble or replace later lines', () => {
  const items = [{kind:'custom', modules:[
    {type:'text', text:'STA1N 余额', size:8, bold:true, color:'#abcdef'},
    {type:'balance', modelId:'legacy', size:20, rgb:'indigo', bold:true, tpl:'{balance}', fontFamily:'Georgia'},
    {type:'today', modelId:'legacy', size:4, color:'#9fb0d9', tpl:'今日已用 {today}'},
    {type:'peak', size:2, peakStyle:'mini', peakColor:'#fff', peakRgb:'rouge', peakBgRgb:'bamboo'},
  ]}, {kind:'custom', modules:[{type:'text', text:'后续台词'}]}]
  const before = JSON.stringify(items)
  const {ctx,calls} = makeEnv({}, {bubbleSeq:items})
  ctx.bubbleShowSeqNext()
  assert.deepEqual(calls.at(-2),['scene','custom'])
  const mods = calls.at(-1)[1]
  assert.equal(mods[0].text, 'DeepSeek 余额')
  assert.ok(!('modelId' in mods[1]) && !('modelId' in mods[2]))
  assert.equal(mods[1].tpl, '{balance_ds}')
  assert.equal(mods[2].tpl, '今日已用 {expense_ds}')
  assert.deepEqual(mods[1], {type:'balance', size:20, rgb:'indigo', bold:true, tpl:'{balance_ds}', fontFamily:'Georgia'}, 'font/flow/bold inherited')
  assert.deepEqual(mods[2], {type:'today', size:4, color:'#9fb0d9', tpl:'今日已用 {expense_ds}'})
  assert.deepEqual(mods[3], items[0].modules[3], 'peak colors/marquee/background inherited')
  assert.equal(JSON.stringify(items), before, 'saved configuration is never modified')
  const next = calls.length
  ctx.bubbleShowSeqNext()
  assert.deepEqual(calls.slice(next, next + 2).map(c => c[0]), ['scene', 'modules'])
  assert.equal(calls[next][1], 'custom')
  assert.equal(calls[next + 1][1][0].text, '后续台词')
  assert.ok(!calls.some(c => c[0] === 'default'))
})

test('no balance layout falls back to BUBBLE_DEFAULT_ITEMS[0]; account pick and reload use custom renderer for both account kinds', () => {
  const fallback = [{ kind: 'custom', modules: [{ type: 'text', text: 'STA1N 余额' }, { type: 'today', modelId: 'old', tpl: '{today}' }] }]
  const first = makeEnv({}, { bubbleSeq: fallback })
  first.ctx.dshwAccountPick(first.ctx.apiModelById('sta1n'))
  assert.ok(first.calls.some(c => c[0] === 'modules' && c[1].some(m => m.type === 'balance' && m.rgb === 'indigo')))
  assert.ok(!first.calls.some(c => c[0] === 'default'))
  // 重载：从同一个存储恢复账户，点角色的首次气泡仍走模块链
  const reload = makeEnv({ 'dshw-account': 'sta1n' }, { bubbleSeq: fallback })
  reload.ctx.bubbleShowSeqNext()
  assert.ok(reload.calls.some(c => c[0] === 'scene' && c[1] === 'custom'))
  assert.ok(reload.calls.some(c => c[0] === 'modules' && c[1].some(m => m.type === 'balance')))
  // 内置 DeepSeek 也走同一链，且恢复 ds 主题但不动保存的气泡
  const ds = makeEnv({}, { bubbleSeq: fallback, dshwvThemeId: () => 'gpt' })
  ds.ctx.dshwAccountPick(ds.ctx.apiModelById('deepseek'))
  assert.ok(ds.calls.some(c => c[0] === 'theme' && c[1] === 'ds'))
  assert.ok(ds.calls.some(c => c[0] === 'scene' && c[1] === 'custom'))
  assert.ok(!ds.calls.some(c => c[0] === 'default'))
})

test('the desktop cookie preset uses size 17 without mutating the official or user layout', () => {
  const {ctx} = makeEnv({'dshw-account':'sta1n'})
  const item = {kind:'custom',modules:[{type:'balance',size:20,rgb:'indigo'}]}
  assert.equal(ctx.bubbleAccountFirstModules(item)[0].size,17)
  assert.equal(item.modules[0].size,20)
  item.modules[0].size = 14
  assert.equal(ctx.bubbleAccountFirstModules(item)[0].size,14)
  ctx.dshwAccountId = ''
  item.modules[0].size = 20
  assert.equal(ctx.bubbleAccountFirstModules(item)[0].size,20)
})
