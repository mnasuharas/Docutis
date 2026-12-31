import test from 'node:test'
import assert from 'node:assert/strict'
import { judge, languages, review, topics, validatePack, viewFor } from '../shared/contract.mjs'
import { replay } from '../engine/index.mjs'
import { beforeDiscussion, contentProblems, course, paths, statements } from './checks.mjs'
import { evidence, publications, sourcesFor } from './evidence.mjs'
import { simulations } from './index.mjs'

const ids = Array.from({ length: 12 }, (_, i) => 'sim-' + String(i + 1).padStart(3, '0'))
const weak = ['incomplete', 'unnecessary', 'unsafe']

test('twelve separate visits with their own texts, objectives and structure', () => {
  validatePack(simulations)
  assert.deepEqual(simulations.map(d => d.id), ids)
  assert.deepEqual(Object.keys(evidence).sort(), ids)
  for (const lang of languages) for (const pick of [d => d.opening, d => d.report.objective, d => d.report.takeaway.text, d => d.steps[0].prompt])
    assert.ok(new Set(simulations.map(d => pick(d)[lang])).size >= 10)
  // No visit is a copy of the reference with other words.
  const shape = d => [d.history.map(q => q.topic), d.steps.map(s => s.kind + s.visit), d.exam.length, d.tests.length].join('|')
  assert.equal(new Set(simulations.map(shape)).size, ids.length)
  assert.deepEqual(simulations.filter(d => d.urgent).map(d => d.id), ['sim-010'])
  assert.ok(simulations.filter(d => d.level === 'resident').length >= 6, 'most visits address residents in training')
})

for (const d of simulations) {
  test(d.id + ' passes the content rules: languages, numbers, leakage, sources, wording and choice length', () => {
    assert.deepEqual(contentProblems(d, publications), [])
  })

  test(d.id + ' has a selective history with follow-up questions and a real decision space', () => {
    assert.ok(d.history.length >= 8 && d.history.length <= 18, `${d.history.length} questions`)
    assert.ok(new Set(d.history.map(q => q.topic)).size >= 6 && d.history.every(q => topics.includes(q.topic)))
    assert.ok(d.history.some(q => q.after), 'conditional question')
    assert.ok(d.history.some(q => !['safety', 'key'].includes(q.weight)), 'not everything matters equally')
    assert.ok(d.exam.length >= 3)
    assert.ok(d.exam.flatMap(e => e.findings).some(f => f.kind === 'negative'), 'pertinent negative')
    assert.ok(d.steps.length >= 3 && d.steps.every(s => s.options.length >= 4))
    const all = d.steps.flatMap(s => s.options)
    assert.ok(all.some(o => ['alternative', 'conditional'].includes(o.grade)), 'more than one defensible way')
    assert.ok(all.some(o => weak.includes(o.grade)))
    assert.ok(d.steps.some(s => s.options.filter(o => ['supported', 'alternative', 'conditional'].includes(o.grade)).length > 1))
  })

  test(d.id + ' identifies medicines only when asked and keeps gaps explicit', () => {
    for (const m of d.meds) {
      const keys = m.rows.map(r => r.aspect)
      // Either a row of its own or a name that states ingredient and strength.
      assert.ok(keys.includes('ingredient') || languages.every(l => /\d/.test(m.name[l])), m.id)
      assert.ok(['use', 'regimen', 'site', 'duration', 'start'].some(k => keys.includes(k)), m.id)
      const door = d.history.filter(q => q.med === m.id).map(q => q.id)
      const blind = viewFor(d, replay(d, course(replay, d, { wanted: id => !door.includes(id), stop: 'done' }), 0), 'de')
      assert.ok(!blind.meds.some(x => x.id === m.id))
      assert.equal(blind.report.medication ? blind.report.medication.identified : false, false)
    }
    assert.equal(d.report.medication === null, d.meds.length === 0)
  })

  test(d.id + ' can be finished with a careful and with a bare history, and names what was left out', () => {
    const full = replay(d, course(replay, d), 0), bare = replay(d, course(replay, d, { wanted: id => id === d.exam[0].id }), 0)
    for (const lang of languages) {
      const a = viewFor(d, full, lang).report, b = viewFor(d, bare, lang).report
      assert.deepEqual([a.history.missed, a.examination.missed], [[], []])
      assert.ok(b.history.missed.length > 2)
      assert.equal(b.documentation.de.history.length, 0)
      const heavy = d.history.filter(q => ['safety', 'key'].includes(q.weight)).length
      assert.equal(b.history.missed.length, heavy)
    }
  })

  test(d.id + ' answers every reachable choice, in every branch, with a reason of its own', () => {
    for (const s of d.steps) for (const o of s.options) {
      const events = course(replay, d, { choose: (step, open) => {
        const rest = open.map(x => x.id).filter(x => x !== o.id)
        return step.id === s.id && open.some(x => x.id === o.id) ? [o.id, ...rest].slice(0, step.pick[0]) : open.slice(0, step.pick[0]).map(x => x.id)
      } })
      const state = replay(d, events, 0), v = viewFor(d, state, 'tr')
      assert.equal(v.stage, 'done')
      if (state.decisions[s.id].picks.includes(o.id)) assert.equal(v.steps.find(x => x.id === s.id).options.find(x => x.id === o.id).grade, judge(o, state).grade)
      if (d.followup) assert.ok(v.scene.text)
    }
    const reasons = d.steps.flatMap(s => s.options.map(o => o.why.text.de))
    assert.equal(new Set(reasons).size, reasons.length)
  })

  test(d.id + ' keeps the discussion closed until the last decision', () => {
    const shown = new Set(d.steps.flatMap(s => s.options.map(o => o.label.de)))
    const all = paths(d), secret = Object.entries(all).filter(([p]) => /^report\.|\.why\.|^gaps/.test(p) && !beforeDiscussion(p, d) && !(/differentials.*name$/.test(p) && shown.has(all[p].de)))
    const events = course(replay, d), last = events.findLastIndex(e => e.type === 'commit')
    for (const n of [0, 1, Math.floor(last / 2), last]) for (const lang of languages) {
      const model = JSON.stringify(viewFor(d, replay(d, events.slice(0, n), 0), lang))
      for (const [path, value] of secret) if (!(d.urgent && /^steps\./.test(path)) && value[lang].length > 25) assert.ok(!model.includes(JSON.stringify(value[lang]).slice(1, -1)), `${path} at event ${n}`)
    }
  })

  test(d.id + ' cites registered sources for each clinical statement and stays unreviewed', () => {
    assert.equal(d.status, review)
    assert.equal(evidence[d.id].status, review)
    assert.deepEqual(Object.keys(evidence[d.id].fields), Object.keys(statements(d)))
    const list = Object.values(statements(d)), cited = list.filter(s => s.refs.length)
    assert.ok(cited.length / list.length > .6, `${cited.length} of ${list.length} statements cite a source`)
    assert.ok(list.some(s => s.basis === 'interpretation'), 'teaching interpretation is labelled')
    for (const s of sourcesFor(d.id, '2026-12-31')) { assert.match(s.url, /^https:\/\//); assert.ok(s.places.length); assert.doesNotMatch(s.version, /valid to/) }
  })
}

test('an expired guideline is marked from the day after its validity', () => {
  const of = day => sourcesFor('sim-007', day).find(s => s.id === 'ro').validity
  assert.deepEqual(of('2026-12-31'), { until: '2026-12-31', expired: false })
  assert.equal(of('2027-01-01').expired, true)
})
