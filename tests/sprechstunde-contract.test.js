'use strict'
const test = require('node:test')
const assert = require('node:assert/strict')
const { languages, validateDraft, validatePack, viewFor } = require('../sprechstunde/shared/contract.mjs')
const { fixtures, preview, states } = require('../sprechstunde/shared/fixtures.mjs')

const sample = () => ({ ...structuredClone(fixtures[0]), kind: 'simulation', id: 'sim-001' })
const at = (stage, name) => ({ id: 'sim-001', stage, late: [], ...structuredClone(states[name]) })
const mark = d => { // Every text gets a mark that names its place, so a leak can be located.
  const walk = (v, path) => { if (!v || typeof v !== 'object') return; if (typeof v.de === 'string') for (const l of languages) v[l] = `${path}:${l}`
    else for (const [k, x] of Object.entries(v)) walk(x, `${path}/${Array.isArray(v) ? x?.id ?? k : k}`) }
  walk(d, ''); return d
}

test('Sprechstunde: each stage discloses only what was obtained, in one language', () => {
  const d = mark(sample())
  for (const lang of languages) {
    const texts = (stage, name) => JSON.stringify(viewFor(d, at(stage, name), lang)).match(/\/[^"]*:(de|tr|en)/g)
    const allowed = { open: [/^\/(patient|opening)/, /^\/history\/q0[12]\/question/, /^\/exam\/e0[12]\/label/],
      assess: [/^\/(patient|opening)/, /^\/history\/q0[123]\/(question|answer|note)/, /^\/meds/, /^\/exam\/e0[12]\/label/, /^\/exam\/e01\/findings/, /^\/tests\/i0[12]\/label/, /^\/steps\/d01\/(prompt|options\/a0[123]\/label)/],
      waiting: [/^\/(patient|opening|followup\/when)/, /^\/history\/q02/, /^\/meds\/m01\/(name|rows\/0)/, /^\/exam\/e01/, /^\/tests\/i01\/label/, /^\/steps\/d0[12]\/(prompt|options\/a0[123]\/label)/] }
    for (const [name, stage] of [['open', 'open'], ['assess', 'open'], ['waiting', 'waiting']]) for (const x of texts(stage, name)) {
      assert.ok(x.endsWith(':' + lang), x)
      assert.ok(allowed[name].some(r => r.test(x)), `${name} shows ${x}`)
    }
    // German documentation comes with every language, nothing else crosses over.
    const last = viewFor(d, at('done', 'done'), lang)
    const { documentation, ...report } = last.report
    assert.ok(!JSON.stringify({ ...last, report }).match(/:(de|tr|en)"/g).some(x => !x.startsWith(':' + lang)))
    assert.deepEqual(Object.keys(documentation), lang === 'de' ? ['de'] : ['de', lang])
    assert.equal(preview('done', lang).kind, 'fixture')
  }
})

test('Sprechstunde: grades, weights, conditions and later visits never enter an open model', () => {
  for (const [stage, name] of [['open', 'assess'], ['waiting', 'waiting']]) {
    const keys = new Set(); JSON.stringify(viewFor(sample(), at(stage, name), 'de'), (k, v) => { keys.add(k); return v })
    for (const k of ['grade', 'why', 'weight', 'adjust', 'after', 'scenes', 'scene', 'report', 'skill', 'refs', 'gaps', 'conflicts']) assert.ok(!keys.has(k), k)
  }
})

test('Sprechstunde: unasked is never a negative, pending and unknown stay visible as such', () => {
  const v = viewFor(sample(), at('waiting', 'waiting'), 'de')
  assert.deepEqual(v.unasked, ['onset', 'adherence'])
  assert.equal(v.tests[0].status, 'pending')
  assert.ok(!('result' in v.tests[0]))
  assert.equal(v.meds[0].rows.find(r => r.aspect === 'use').value, null, 'use was not asked')
  const end = viewFor(sample(), at('done', 'done'), 'de').report
  assert.ok(end.documentation.de.unasked.includes('Wie oft genau?'))
  assert.ok(!end.documentation.de.history.some(x => /Selten/.test(x)), 'nothing unasked reaches the documentation')
  assert.deepEqual(end.history.missed.map(x => [x.id, x.safety]), [['q01', false], ['q03', true]])
})

test('Sprechstunde: the assessment of a choice depends on what was clarified', () => {
  const graded = asked => { const s = at('done', 'done'); s.asked = asked; return viewFor(sample(), s, 'en').steps[1].options.find(o => o.id === 'a01').grade }
  assert.equal(graded(['q02']), 'unsafe')
  assert.equal(graded(['q02', 'q03']), 'conditional')
})

test('Sprechstunde: a contradiction shows only when both sides are known', () => {
  const s = at('open', 'assess')
  assert.ok(viewFor(sample(), s, 'de').history[2].note.conflict)
  const d = sample(); d.history[2].note.conflicts = ['e02']
  assert.ok(!viewFor(d, s, 'de').history[2].note.conflict)
})

test('Sprechstunde: reject partial translations, review promotion, unsupported data and invalid references', () => {
  const broken = {
    'missing language': d => delete d.history[0].answer.de, 'empty text': d => { d.exam[0].label.en = ' ' }, markup: d => { d.opening.tr = '<strong>' },
    approval: d => { d.status = 'clinician reviewed' }, 'old version': d => { d.version = 1 }, 'readable id': d => { d.id = 'sim-melanoma' }, images: d => { d.images = [] },
    'unknown grade': d => { d.steps[0].options[0].grade = 'right' }, 'no defensible choice': d => d.steps[0].options.forEach(o => { o.grade = 'incomplete' }),
    'all choices at once': d => { d.steps[0].pick = [1, 3] }, 'duplicate choice': d => { d.steps[0].options[1].id = 'a01' }, 'unknown condition': d => { d.history[2].after = { asked: ['q77'] } },
    'circular question': d => { d.history[0].after = { asked: ['q03'] } }, 'guideline without source': d => { d.report.safety[0].basis = 'guideline' }, 'key question without reason': d => { delete d.history[0].why },
    'medicine nobody can find': d => { delete d.history[1].med }, 'negative delay': d => { d.followup.delayDays = -1 }, 'emergency that waits': d => { d.urgent = true },
    'review without general scene': d => { d.followup.scenes.pop() }, 'review without decision': d => { d.steps.pop() }, 'late result without review': d => { d.followup = null; d.steps.pop() }, 'no open point': d => { d.gaps = [] }
  }
  for (const [what, mutate] of Object.entries(broken)) { const d = sample(); mutate(d); assert.throws(() => validateDraft(d), TypeError, what) }
  assert.throws(() => validatePack([sample(), sample()]))
})

test('Sprechstunde: incompatible selections and forged end states fail closed', () => {
  const good = at('open', 'open')
  for (const patch of [{ id: 'sim-004' }, { stage: 'done' }, { stage: 'return' }, { stage: 'reveal' }, { asked: ['q98'] }, { asked: ['q01', 'q01'] }, { late: ['q01'] }, { score: 1 },
    { decisions: { d02: { picks: ['a01'], confidence: null } } }, { decisions: { d01: { picks: ['a09'], confidence: 'high' } } }, { decisions: { d01: { picks: ['a01'], confidence: null } } }])
    assert.throws(() => viewFor(sample(), { ...good, ...patch }, 'en'), TypeError, JSON.stringify(patch))
  assert.throws(() => viewFor(sample(), good, 'fr'))
})

test('Sprechstunde: the order of choices is stable and does not follow the source file', () => {
  const { simulations } = require('../sprechstunde/simulations/index.mjs'), { shuffled } = require('../sprechstunde/shared/contract.mjs')
  let first = 0, steps = 0
  for (const d of simulations) for (const s of d.steps) { const list = shuffled(d, s); steps++; if (list[0].id === s.options[0].id) first++
    assert.deepEqual(list, shuffled(d, s)) }
  assert.ok(first / steps < .5, `${first} of ${steps} keep the author’s first choice on top`)
})
