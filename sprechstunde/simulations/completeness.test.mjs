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
  // Foundation: one clear question. Advanced: failure, contraindications or competing priorities decide the visit.
  assert.deepEqual(['foundation', 'resident', 'advanced'].map(l => simulations.filter(d => d.level === l).length), [2, 6, 4])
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

// ---- Second visits and early feedback must fit what this learner did
const by = id => simulations.find(d => d.id === id)
const picked = (steps, asked = [], examined = [], ordered = []) => ({ asked, examined, ordered, late: [], decisions: Object.fromEntries(Object.entries(steps).map(([k, v]) => [k, { picks: [v], confidence: null }])) })
const graded = (id, step, option, state) => judge(by(id).steps.find(s => s.id === step).options.find(o => o.id === option), state)

test('a plan that did harm at the first visit is not recommended again', () => {
  assert.equal(graded('sim-008', 'd05', 'a01', picked({ d03: 'a03' }, ['q09', 'q11'], [], ['i05'])).grade, 'conditional', 'slow pulse on terbinafine with metoprolol')
  assert.equal(graded('sim-009', 'd05', 'a01', picked({ d03: 'a02' }, ['q09'])).grade, 'conditional', 'too drowsy to drive')
  assert.equal(graded('sim-011', 'd05', 'a01', picked({ d02: 'a05' })).grade, 'unnecessary', 'the margin was already 1 cm')
  assert.match(graded('sim-004', 'd06', 'a03', picked({ d03: 'a01' })).why.text.en, /Pause methotrexate/)
  for (const o of ['a04', 'a05']) assert.match(graded('sim-007', 'd05', 'a01', picked({ d03: o })).why.text.en, /Hydrocortisone has to go first/)
  assert.equal(graded('sim-001', 'd05', 'a02', picked({ d02: 'a02' })).grade, 'incomplete', 'doxycycline was already given for the full time')
})

test('a missing safety check changes the grade of a drug, and a verbal all-clear does not replace it', () => {
  for (const o of ['a01', 'a02']) assert.equal(graded('sim-005', 'd05', o, picked({}, [], ['e06'])).grade, 'unsafe', o + ' without asking about pregnancy')
  assert.equal(graded('sim-008', 'd05', 'a01', picked({}, ['q09', 'q11'])).grade, 'conditional')
  assert.equal(graded('sim-008', 'd05', 'a01', picked({}, ['q09', 'q11'], [], ['i05'])).grade, 'supported')
})

test('immediate feedback in the emergency names nothing the learner has not obtained', () => {
  const d = by('sim-010'), step = (id, o) => [{ type: 'commit', step: id, picks: [o], confidence: d.steps.find(s => s.id === id).ranked ? 'low' : null, day: 0 }]
  const secret = { de: /Allopurinol|23 Tag|Nikolski|4 %/, tr: /[Aa]llopurinol|23 gün|Nikolsky|%4/, en: /[Aa]llopurinol|23 days|Nikolsky|4%/ }
  for (const plan of d.steps[1].options) for (const name of d.steps[2].options) for (const lang of languages) {
    const events = [...step('d01', 'a01'), { type: 'examine', id: 'e01' }, ...step('d02', plan.id), ...step('d03', name.id)]
    const v = viewFor(d, replay(d, events, 0), lang)
    for (const s of v.steps) for (const o of s.options) if (o.why) assert.doesNotMatch(JSON.stringify(o.why), secret[lang], s.id + '.' + o.id)
  }
})

test('Turkish decision labels cannot be misread as a prohibition', () => {
  // "silme" can mean "deletion" or "do not delete". The infinitive "silmek" cannot be misread.
  for (const d of simulations) for (const s of d.steps) for (const o of s.options)
    assert.doesNotMatch(o.label.tr, /(?:kes|sil|başla|ver|bırak|değiştir|iste|al|geç|düşür|söyle|ara|gönder|kapat)m[ea](?:[,.]|$)/, `${d.id} ${s.id}.${o.id}`)
})

test('a question asked after the decision does not improve that decision', () => {
  const d = by('sim-001'), d01 = { type: 'commit', step: 'd01', picks: ['a01', 'a02'], confidence: 'medium', day: 0 }
  const at = (id, picks, day = 0) => ({ type: 'commit', step: id, picks, confidence: null, day })
  const run = late => {
    const log = [{ type: 'examine', id: 'e01' }, d01, at('d02', ['a04'])], q = { type: 'ask', id: 'q09' }
    log.splice(late ? 3 : 1, 0, q)
    log.push(at('d03', ['a01', 'a02']), at('d04', ['a01']), { type: 'resume' }, at('d05', ['a02']))
    return viewFor(d, replay(d, log, 0), 'en').steps
  }
  const grade = (steps, id, o) => steps.find(s => s.id === id).options.find(x => x.id === o).grade
  assert.equal(grade(run(true), 'd02', 'a04'), 'unsafe')
  assert.equal(grade(run(false), 'd02', 'a04'), 'conditional')
})

test('sim-001 never presents missing contraception as a reason for doxycycline with adapalene', () => {
  const o = by('sim-001').steps.find(s => s.id === 'd05').options
  assert.equal(judge(o.find(x => x.id === 'a02'), picked({ d02: 'a01' })).grade, 'conditional', 'pregnancy never asked about')
  assert.match(judge(o.find(x => x.id === 'a02'), picked({ d02: 'a01' }, ['q09'])).why.text.en, /does not make this combination safe/)
  assert.match(judge(o.find(x => x.id === 'a01'), picked({ d02: 'a02' }, ['q09'])).why.text.en, /Stop doxycycline first/)
})
