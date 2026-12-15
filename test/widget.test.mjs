import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import vm from 'node:vm'
import { THEME_COPY, THEME_PALETTES } from '../lib/theme.mjs'

const host = fs.readFileSync(new URL('../lib/index.js', import.meta.url), 'utf8')
const client = fs.readFileSync(new URL('../assets/whale-widget.js', import.meta.url), 'utf8')
// Exercise the plugin's closure with in-memory ledgers and no DSH credentials or network.
const names = ['apiTemplateOf', 'pickJsonPath', 'apiNum', 'mergeNonEmpty', 'originOfUrl',
  'templateOrigins', 'credentialMayGoTo', 'isSta1n', 'usageSettingsDefaults', 'readUsageSettings',
  'fetchModelBalance', 'apiSaveModel', 'stripEmptyDeep']
const parts = names.map(name => {
  const start = host.search(new RegExp('^    (async )?function ' + name + '\\(', 'm'))
  assert.ok(start >= 0, name)
  const end = host.indexOf('\n    }', start)
  return host.slice(start, end + 6)
})
const source = host.slice(host.indexOf('const API_TEMPLATES ='), host.indexOf('\n}', host.indexOf('const API_TEMPLATES =')) + 2)
const models = [{ id: 'a', provider: 'sta1n', keyRef: 'STA1N_API_KEY' },
  { id: 'b', provider: 'openai_compat', baseUrl: 'https://sta1n.ai/' },
  { id: 'c', provider: 'openai_compat', baseUrl: 'https://sta1n.ai.example' }]
const saved = {}
const env = vm.createContext({ URL, API_BUILTIN_ID: 'deepseek', soundEventsDefaults: () => ({}),
  readUsageLedger: () => ({settings:{models:saved}}), readApiRegistry: () => ({models}),
  keyForDestination: () => ({key:'fixture'}), customPriceAt: 0, writeApiRegistry: () => true,
  ctx:{credentials:{set: async () => {}}} })
vm.runInContext([source,...parts].join('\n'),env)

test('STA1N defaults, legacy base URL, manual overrides and other sites', () => {
  const m = env.readUsageSettings().models
  for (const id of ['a','b']) {
    assert.equal(m[id].alert.on,true)
    assert.equal(m[id].alert.below,50)
    assert.equal(m[id].budget.on,true)
    assert.equal(m[id].budget.amount,100)
  }
  assert.equal(m.c.alert.below,5)
  assert.equal(m.c.budget.amount,10)
  saved.a = {alert:{on:false},budget:{amount:42}}
  const a = env.readUsageSettings().models.a
  assert.equal(a.alert.on,false)
  assert.equal(a.budget.amount,42)
})

test('billing scales, missing usage, zero and trusted origins', async () => {
  const t = env.apiTemplateOf('sta1n')
  assert.equal(t.currency,'🍪')
  assert.ok(env.credentialMayGoTo({},t,t.balance.usage.url))
  assert.ok(!env.credentialMayGoTo({},t,'https://sta1n.ai.example/'))
  for (const [model,expected] of [[models[0],45],[{...models[2],allowCustomHost:true},4.5]]) {
    env.apiFetchJson = url => url.endsWith('/usage') ? {total_usage:50} : {hard_limit_usd:5}
    assert.equal((await env.fetchModelBalance(model)).remaining,expected)
  }
  env.apiFetchJson = () => ({hard_limit_usd:5})
  assert.equal((await env.fetchModelBalance(models[0])).ok,false)
  env.apiFetchJson = () => ({hard_limit_usd:5,total_usage:500})
  assert.equal((await env.fetchModelBalance(models[0])).remaining,0)
})

test('independent references for multiple relay keys', async () => {
  const input = {provider:'sta1n',keyValue:'fixture'}
  assert.equal((await env.apiSaveModel(input)).ok,false)
  const r = await env.apiSaveModel({...input,keyRef:'STA1N_API_KEY_2'})
  assert.equal(r.keySaved,true)
  assert.equal(models.at(-1).currency,'🍪')
  assert.equal(models.at(-1).keyValue,undefined)
})

test('four menu labels and all built-in lines agree with the host', () => {
  const ui = {}
  vm.runInNewContext(client.slice(client.indexOf('var THEME_LABELS ='),client.indexOf('var THEME_ROLE_IMG =')),ui)
  for (const [id,copy] of Object.entries(THEME_COPY)) {
    assert.equal(ui.THEME_LABELS[id],THEME_PALETTES[id].label)
    assert.equal(ui.THEME_ROLE_NAMES[id],copy.roleName)
    assert.deepEqual(JSON.parse(JSON.stringify(ui.THEME_LINES[id])),copy.lines?.map(l=>[l.t,l.w,l.size]) ?? null)
  }
})
