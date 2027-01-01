// All 205 visits: every scene can be reached, every second-visit step stays answerable, and the clinical corrections of the V3 pass stay in place.
// Anchors are option ids, grades, source keys and single clinical terms, never whole sentences.
'use strict'
const test = require('node:test')
const assert = require('node:assert/strict')
const loaded = Promise.all(['pilot/catalogue.mjs', 'shared/contract.mjs', 'simulations/checks.mjs'].map(f => import('../sprechstunde/' + f)))
  .then(([catalogue, contract, checks]) => ({ ...catalogue, ...contract, statements: checks.statements }))
const today = '2027-01-01'
const languages = ['de', 'tr', 'en']
const find = async n => (await loaded).pack.find(d => d.id === 'sim-' + n)
const option = (d, key) => { const [step, id] = key.split('.'); return d.steps.find(s => s.id === step)?.options.find(o => o.id === id) }

// Plays the decision space of a visit: all combinations where there are few, a fixed pseudo-random sample where there are many.
const limit = 8000
// `informed` keeps every question, examination and test on, so that only the decisions vary.
function explore(d, { judge, sceneOf }, visit, informed = false) {
  const facts = new Set(), steps = new Set(), lists = { asked: 'asked', examined: 'examined', tested: 'ordered' }
  const walk = c => { for (const [k, v] of Object.entries(c ?? {})) {
    if (k === 'not') walk(v)
    else if (k === 'all' || k === 'any') v.forEach(walk)
    else if (k === 'picked') v.forEach(x => steps.add(x.split('.')[0]))
    else v.forEach(x => facts.add(k + '|' + x))
  } }
  d.followup.scenes.forEach(s => walk(s.when))
  d.steps.forEach(s => s.options.forEach(o => (o.adjust ?? []).forEach(a => walk(a.when))))
  const atoms = [...facts], first = d.steps.filter(s => s.visit === 1)
  const choices = first.map(s => {
    const ids = s.options.map(o => o.id)
    if (!steps.has(s.id)) return [[ids[0]]]
    return [...ids.map(x => [x]), ...(s.pick[1] > 1 ? ids.flatMap((x, i) => ids.slice(i + 1).map(y => [x, y])) : [])]
  })
  const total = choices.reduce((n, c) => n * c.length, 1) * (informed ? 1 : 2 ** atoms.length)
  let seed = 7
  const random = n => { seed = (seed * 1103515245 + 12345) % 2147483648; return Math.floor(seed / 2147483648 * n) }
  for (let run = 0; run < Math.min(total, limit); run++) {
    let left = run
    const take = n => { if (total > limit) return random(n); const r = left % n; left = Math.floor(left / n); return r }
    const state = { id: d.id, stage: 'return', asked: [], examined: [], ordered: [], decisions: {}, late: [] }
    first.forEach((s, i) => { state.decisions[s.id] = { picks: choices[i][take(choices[i].length)] } })
    for (const a of atoms) if (informed || take(2)) { const [k, x] = a.split('|'); state[lists[k]].push(x) }
    visit(state, sceneOf(d, state), o => judge(o, state))
  }
}

test('205 visits are active and every one still asks for a clinician review', async () => {
  const { pack, short } = await loaded
  assert.equal(pack.length, 205)
  assert.equal(short.length, 0)
  for (const d of pack) assert.equal(d.status, 'clinician review required', d.id)
})

test('every follow-up scene and every adjusted grade can be reached, and a thorough first visit always leaves a supported option later', async () => {
  const all = await loaded, lost = []
  for (const d of all.pack) {
    const scenes = new Set(d.followup.scenes.map(s => s.id)), later = d.steps.filter(s => s.visit === 2)
    const adjusted = new Map(d.steps.flatMap(s => s.options.flatMap(o => (o.adjust ?? []).map((a, i) => [a, `${d.id} ${s.id}.${o.id} adjust ${i}`]))))
    const stuck = new Set()
    explore(d, all, (state, scene, grade) => {
      assert.ok(scene, d.id + ' has a scene for every course')
      scenes.delete(scene.id)
      d.steps.forEach(s => s.options.forEach(o => adjusted.delete(grade(o))))
    })
    explore(d, all, (state, scene, grade) => {
      for (const s of later) if (!s.options.some(o => grade(o).grade === 'supported')) stuck.add(`${d.id} ${scene.id} ${s.id}`)
    }, true)
    lost.push(...[...scenes].map(s => d.id + ' scene ' + s), ...adjusted.values(), ...stuck)
  }
  assert.deepEqual(lost, [])
})

// Foreseeable harm or a dangerous delay. These options were once graded as merely incomplete or conditional.
const unsafe = {
  'delay of an emergency': ['714 d01.a04', '755 d03.a03', '806 d02.a02', '808 d01.a03', '816 d01.a03', '872 d02.a03', '875 d03.a03', '877 d03.a02', '879 d04.a02', '880 d02.a03', '889 d02.a02', '891 d01.a03', '891 d02.a02', '896 d01.a03', '898 d01.a03'],
  'delay of a suspected malignancy': ['011 d02.a04', '011 d03.a05', '744 d02.a04', '810 d05.a04', '811 d03.a03', '812 d02.a03', '851 d02.a03', '853 d04.a04', '854 d01.a03', '865 d01.a02', '867 d01.a03', '887 d02.a03', '914 d05.a02'],
  'wrong handling of a medicine': ['010 d02.a03', '010 d02.a04', '010 d05.a03', '703 d02.a03', '705 d02.a03', '732 d03.a04', '743 d02.a05', '756 d05.a02', '759 d02.a04', '808 d04.a03', '870 d01.a03', '876 d02.a03', '876 d02.a04', '888 d05.a02', '889 d05.a03', '909 d03.a05', '921 d05.a02'],
}
for (const [group, keys] of Object.entries(unsafe)) test('unsafe stays unsafe: ' + group, async () => {
  for (const key of keys) {
    const [n, place] = key.split(' '), o = option(await find(n), place)
    assert.equal(o?.grade, 'unsafe', key)
    languages.forEach(l => assert.ok(o.why.text[l].length > 20, key + ' gives a reason in ' + l))
  }
})

test('harmless detours are not graded as dangerous', async () => {
  for (const [key, grade] of Object.entries({
    '721 d02.a03': 'unnecessary', '739 d04.a03': 'unnecessary', '756 d04.a04': 'unnecessary', '841 d02.a02': 'unnecessary',
    '843 d02.a02': 'unnecessary', '902 d02.a03': 'unnecessary', '912 d02.a03': 'incomplete', '913 d02.a04': 'incomplete',
  })) { const [n, place] = key.split(' '); assert.equal(option(await find(n), place).grade, grade, key) }
})

test('low-dose methotrexate is weekly wherever a dose is given', async () => {
  const { pack, statements } = await loaded
  const weekly = { de: /Woche|wöchentlich/, tr: /hafta/i, en: /week/i }, dose = /(?:Methotrexat|Metotreksat|Methotrexate|MTX)\D{0,40}\d+(?:[.,]\d+)? ?(?:bis \d+ |ila \d+ |to \d+ )?mg\b/i
  for (const d of pack) for (const [path, s] of Object.entries(statements(d))) for (const l of languages) {
    const text = s.text?.[l] ?? ''
    if (dose.test(text)) assert.match(text, weekly[l], `${d.id} ${path} ${l}`)
  }
})

test('the current German guidelines carry the visits that depend on them', async () => {
  const { references } = await loaded
  const source = (n, key) => references('sim-' + n, today).find(r => r.id === key)
  for (const [n, key, number] of [['705', 'uBdDe', '013-071'], ['714', 'uBdDe', '013-071'], ['709', 'uVitDe', '013-093'], ['717', 'uOnyS1', '013-003']]) {
    const s = source(n, key)
    assert.ok(s, n + ' cites ' + key)
    assert.match(s.title, new RegExp(number))
    assert.notEqual(s.read, 'abstract', n)
  }
  assert.match(source('762', 'sleg').title, /060-008/)
  assert.match(source('011', 'akag').version, /^2021/)
})

test('sources whose own version text says expired are shown as expired, and expiry follows the calendar', async () => {
  const { pack, references } = await loaded
  for (const d of pack) for (const r of references(d.id, today))
    if (/\bexpired\b|historical|older text|not yet replaced/i.test(r.version)) assert.equal(r.validity?.expired, true, d.id + ' ' + r.id)
  const laser = day => references('sim-860', day).find(r => /013-095/.test(r.title)).validity
  assert.deepEqual([laser('2027-01-10').expired, laser('2027-01-11').expired], [false, true])
})

test('one source key never means two documents within a visit, and every place belongs to a listed source', async () => {
  const { pack, references, statements } = await loaded
  for (const d of pack) {
    const rows = references(d.id, today), keys = rows.map(r => r.id)
    assert.equal(new Set(keys).size, keys.length, d.id)
    for (const [path, s] of Object.entries(statements(d))) for (const [key] of s.refs ?? []) assert.ok(keys.includes(key), `${d.id} ${path} ${key}`)
  }
})

test('owner decisions of 2027-01-01 on the first treatment in sim-705 are kept', async () => {
  const d = await find('705')
  assert.deepEqual(['a01', 'a02', 'a03', 'a06'].map(id => option(d, 'd03.' + id).grade), ['alternative', 'alternative', 'alternative', 'supported'])
})

test('owner decisions of 2026-12 on sim-718, 802, 864, 870, 886 and 944 are kept', async () => {
  const grades = async n => (await find(n)).steps.flatMap(s => s.options.map(o => o.grade))
  for (const n of ['718', '802', '864', '870', '886', '944']) assert.ok((await grades(n)).includes('supported'), n)
  const stent = await find('870'), timing = stent.steps.flatMap(s => s.options)
  assert.ok(timing.some(o => o.grade === 'unsafe' && /Heparin/.test(o.label.de)), 'heparin bridging')
  const ivermectin = (await find('802')).steps.flatMap(s => s.options).find(o => /Ivermectin/.test(o.label.de))
  assert.equal(ivermectin.grade, 'unsafe')
})
