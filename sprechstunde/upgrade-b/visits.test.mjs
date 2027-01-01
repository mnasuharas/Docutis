import test from 'node:test'
import assert from 'node:assert/strict'
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { judge, languages, review, topics, validatePack, viewFor } from '../shared/contract.mjs'
import { replay } from '../engine/index.mjs'
import { beforeDiscussion, contentProblems, course, paths, spoilers, statements } from '../simulations/checks.mjs'
import { publications as elsewhere } from '../simulations/evidence.mjs'
import { evidence as commonEvidence } from '../common/evidence.mjs'
import { publications as rarePublications } from '../rare/publications.mjs'
import { publications, references } from './evidence.mjs'
import { spoilers as mine } from './spoilers.mjs'
import { v2Visits } from './index.mjs'
import { sourceProblems } from './check-sources.mjs'
Object.assign(spoilers, mine)

const here = new URL('./', import.meta.url)
const range = (from, to) => Array.from({ length: to - from + 1 }, (_, i) => 'sim-' + (from + i))
const ids = [...range(801, 818), ...range(829, 834)]
const weak = ['incomplete', 'unnecessary', 'unsafe'], fine = ['supported', 'alternative', 'conditional']
const adverse = { de: 'Ungünstiger Lehrverlauf:', tr: 'Olumsuz öğretim seyri:', en: 'Adverse teaching course:' }
const thought = { de: 'Gedankenspiel:', tr: 'Düşünce deneyi:', en: 'Thought experiment:' }
const keysOf = d => new Set(Object.values(statements(d)).flatMap(s => s.refs.map(([key]) => key)))
const json = v => JSON.stringify(v).slice(1, -1)

// Every set of picks a step allows.
const picks = step => {
  const out = [], grow = (at, got) => {
    if (got.length >= step.pick[0]) out.push(got)
    if (got.length < step.pick[1]) for (let n = at; n < step.options.length; n++) grow(n + 1, [...got, step.options[n].id])
  }
  grow(0, [])
  return out
}
// Plays all combinations of first-visit decisions, once with a full and once with a bare work-up, and collects the follow-up shown.
const followUps = d => {
  const first = d.steps.filter(s => s.visit === 1), seen = []
  const ways = first.reduce((all, s) => all.flatMap(w => picks(s).map(p => ({ ...w, [s.id]: p }))), [{}])
  for (const wanted of [() => true, id => id === d.exam[0].id]) {
    const base = course(replay, d, { wanted }).filter(e => !['commit', 'resume'].includes(e.type))
    for (const way of ways) {
      const events = [...base, ...first.map(s => ({ type: 'commit', step: s.id, picks: way[s.id], confidence: s.ranked ? 'medium' : null, day: 0 })), ...(d.urgent ? [] : [{ type: 'resume' }])]
      const state = replay(d, events, 0)
      seen.push({ way, full: base.length > 1, state, view: viewFor(d, state, 'de') })
    }
  }
  return seen
}
const careful = (step, open) => {
  const order = ['supported', 'alternative', 'conditional', 'incomplete', 'unnecessary', 'unsafe']
  const best = [...open].sort((a, b) => order.indexOf(a.grade) - order.indexOf(b.grade)), good = best.filter(o => o.grade === 'supported')
  return (good.length >= step.pick[0] ? good.slice(0, step.pick[1]) : best.slice(0, step.pick[0])).map(o => o.id).sort()
}

test('twenty-four separate visits with the reserved ids', () => {
  validatePack(v2Visits)
  assert.deepEqual(v2Visits.map(d => d.id), ids)
  assert.deepEqual(Object.keys(mine), ids)
  for (const lang of languages) for (const pick of [d => d.opening, d => d.report.objective, d => d.report.takeaway.text, d => d.report.reconsider.text, d => d.patient.who])
    assert.equal(new Set(v2Visits.map(d => pick(d)[lang])).size, 24)
  for (const level of ['foundation', 'resident', 'advanced']) assert.ok(v2Visits.some(d => d.level === level), level)
  assert.deepEqual(v2Visits.filter(d => d.urgent).map(d => d.id), ['sim-808', 'sim-816'])
})

test('the package holds text only: no picture, no generated page, static imports', () => {
  for (const f of readdirSync(here)) {
    assert.match(f, /\.(mjs|json|md)$/)
    assert.ok(statSync(new URL(f, here)).size < 200_000, f)
    const text = readFileSync(new URL(f, here), 'utf8')
    if (f !== 'visits.test.mjs') assert.doesNotMatch(text, /data:image\/|;base64,|\.(?:jpe?g|png|webp|gif)\b/i, f)
    if (/^(?:sim-\d+|index|evidence|spoilers)\.mjs$/.test(f)) assert.doesNotMatch(text, /node:|import\(|process\.|fetch\(/, f)
  }
})

test('references() has the shape of the catalogue and reports validity by date', () => {
  for (const d of v2Visits) {
    const rows = references(d.id, '2027-01-01')
    assert.deepEqual(rows.map(r => r.id).sort(), [...keysOf(d)].sort(), d.id)
    for (const r of rows) {
      assert.ok(r.title && /^(?:19|20)\d\d/.test(r.version) && /^https:\/\//.test(r.url) && r.places.length && !/valid to/.test(r.version), `${d.id} ${r.id}`)
      if (r.validity) assert.equal(r.validity.expired, r.validity.until < '2027-01-01')
    }
  }
  assert.deepEqual(references('sim-999', '2027-01-01'), [])
  const dated = v2Visits.flatMap(d => references(d.id, '2099-01-01')).filter(r => r.validity)
  assert.ok(dated.length && dated.every(r => r.validity.expired))
})

test('source keys neither collide with other packages nor stay unused', () => {
  const used = new Set(v2Visits.flatMap(d => [...keysOf(d)]))
  assert.deepEqual(Object.keys(publications).filter(k => !used.has(k)), [])
  for (const others of [elsewhere, rarePublications, commonEvidence.sources]) assert.deepEqual(Object.keys(publications).filter(k => others[k]), [])
})

test('every cited place exists in the article it names', () => assert.deepEqual(sourceProblems(v2Visits), []))

test('sources read only as an abstract are cited as such', () => {
  for (const d of v2Visits) for (const s of Object.values(statements(d))) for (const [key, place] of s.refs)
    if (/abstract only/.test(publications[key].title + publications[key].version)) assert.equal(place, 'Abstract', `${d.id} ${key}`)
})

test('the three languages carry the same content', () => {
  for (const d of v2Visits) for (const [path, v] of Object.entries(paths(d))) {
    for (const l of languages) assert.ok(v[l].trim() && v[l] === v[l].trim() && !/\s{2}/.test(v[l]), `${d.id} ${path} ${l}`)
    if (v.de.length < 80) continue
    const size = languages.map(l => v[l].length)
    assert.ok(Math.max(...size) / Math.min(...size) < 2, `${d.id} ${path} differs in length: ${size}`)
  }
})

test('Turkish decision labels cannot be misread as a prohibition', () => {
  for (const d of v2Visits) for (const s of d.steps) for (const o of s.options)
    assert.doesNotMatch(o.label.tr, /(?:kes|sil|başla|ver|bırak|değiştir|iste|al|geç|düşür|söyle|ara|gönder|kapat|sür)m[ea](?:[,.]|$)/, `${d.id} ${s.id}.${o.id}`)
})

for (const d of v2Visits) {
  test(d.id + ' passes the content rules: languages, numbers, leakage, sources, wording and choice length', () => {
    assert.deepEqual(contentProblems(d, publications), [])
  })

  test(d.id + ' has a selective history, an examination with negatives and a real decision space', () => {
    assert.ok(d.history.length >= 10 && d.history.length <= 16, `${d.history.length} questions`)
    assert.ok(new Set(d.history.map(q => q.topic)).size >= 6 && d.history.every(q => topics.includes(q.topic)))
    assert.ok(d.history.filter(q => q.after).length >= 2, 'conditional questions')
    assert.ok(d.history.some(q => !['safety', 'key'].includes(q.weight)), 'not everything matters equally')
    assert.ok(d.exam.length >= 3 && d.exam.flatMap(e => e.findings).some(f => f.kind === 'negative'), 'pertinent negative')
    assert.ok(d.tests.length >= 4 && d.tests.some(x => fine.includes(x.grade)) && d.tests.some(x => x.grade !== 'supported'), 'tests to order and tests to weigh')
    assert.ok(d.steps.length >= 4 && d.steps.every(s => s.options.length >= 4) && d.steps.some(s => s.visit === 2))
    assert.ok(d.steps.some(s => s.kind === 'management') && new Set(d.steps.map(s => s.kind)).size >= 3)
    assert.ok(d.steps.flatMap(s => s.options).some(o => o.grade === 'conditional'), 'more than one defensible way')
    assert.ok(d.report.differentials.length >= 3 && d.report.safety.length >= 3 && d.report.detail.length >= 3 && d.gaps.length >= 1)
  })

  test(d.id + ' reacts to what was asked, examined or ordered', () => {
    const rows = [...d.tests, ...d.steps.flatMap(s => s.options)].filter(x => x.adjust)
    assert.ok(rows.length >= 2, `${rows.length} adjusted answers`)
    for (const x of rows) for (const change of x.adjust) assert.ok(change.why.text.de !== x.why.text.de && /asked|examined|tested|picked/.test(JSON.stringify(change.when)), x.id)
  })

  test(d.id + ' identifies medicines only when asked', () => {
    for (const m of d.meds) {
      const door = d.history.filter(q => q.med === m.id).map(q => q.id)
      const blind = viewFor(d, replay(d, course(replay, d, { wanted: id => !door.includes(id), stop: 'done' }), 0), 'de')
      assert.ok(!blind.meds.some(x => x.id === m.id))
      assert.equal(blind.report.medication ? blind.report.medication.identified : false, false)
    }
    assert.equal(d.report.medication === null, d.meds.length === 0)
  })

  test(d.id + ' can be finished with a careful and with a bare work-up, and names what was left out', () => {
    const full = replay(d, course(replay, d), 0), bare = replay(d, course(replay, d, { wanted: id => id === d.exam[0].id }), 0)
    const heavy = d.history.filter(q => ['safety', 'key'].includes(q.weight)).length
    for (const lang of languages) {
      const a = viewFor(d, full, lang).report, b = viewFor(d, bare, lang).report
      assert.deepEqual([a.history.missed, a.examination.missed], [[], []])
      assert.equal(b.history.missed.length, heavy)
      assert.equal(b.documentation.de.history.length, 0)
    }
  })

  test(d.id + ' answers every reachable choice with a reason of its own', () => {
    for (const s of d.steps) for (const o of s.options) {
      const events = course(replay, d, { choose: (step, open) => {
        const rest = open.map(x => x.id).filter(x => x !== o.id)
        return step.id === s.id && open.some(x => x.id === o.id) ? [o.id, ...rest].slice(0, step.pick[0]) : open.slice(0, step.pick[0]).map(x => x.id)
      } })
      const state = replay(d, events, 0), v = viewFor(d, state, 'tr')
      assert.equal(v.stage, 'done')
      assert.ok(state.decisions[s.id].picks.includes(o.id), `${s.id}.${o.id} can be chosen`)
      assert.equal(v.steps.find(x => x.id === s.id).options.find(x => x.id === o.id).grade, judge(o, state).grade)
    }
    const reasons = d.steps.flatMap(s => s.options.map(o => o.why.text.de))
    assert.equal(new Set(reasons).size, reasons.length)
  })

  test(d.id + ' has a follow-up that depends on the first visit, and every follow-up can be reached', () => {
    const seen = followUps(d), shown = new Set(seen.map(x => x.view.scene.text))
    assert.ok(d.followup.scenes.length >= 3)
    for (const s of d.followup.scenes) assert.ok(shown.has(s.text.de), `${s.id} is never shown`)
    const state = replay(d, course(replay, d, { choose: careful }), 0), good = viewFor(d, state, 'de').scene.text
    assert.ok(!good.startsWith(adverse.de), 'careful work does not end in the adverse teaching course')
    // An adverse course is labelled as such in every language, and never follows from a careful first visit alone.
    for (const s of d.followup.scenes) assert.equal(new Set(languages.map(l => s.text[l].startsWith(adverse[l]))).size, 1, s.id)
    assert.ok(d.followup.scenes.some(s => s.text.de.startsWith(adverse.de)) && d.followup.scenes.some(s => !s.text.de.startsWith(adverse.de)))
    for (const l of languages) assert.ok(d.report.changes.text[l].startsWith(thought[l]), 'counterfactual is labelled')
  })

  test(d.id + ' never shows the result of a test that was not ordered', () => {
    const events = course(replay, d, { wanted: id => !/^i\d/.test(id) }), state = replay(d, events, 0)
    assert.equal(state.ordered.length, 0)
    for (const lang of languages) {
      const model = JSON.stringify(viewFor(d, state, lang)), told = JSON.stringify(paths({ followup: d.followup, report: d.report, steps: d.steps, exam: d.exam }))
      for (const x of d.tests) if (x.result.text[lang].length > 20) {
        const visible = model.includes(json(x.result.text[lang]))
        assert.ok(!visible || told.includes(json(x.result.text[lang])), `${x.id} ${lang}`)
      }
    }
    for (const s of d.followup.scenes) for (const x of d.tests) assert.ok(!JSON.stringify(s).includes(json(x.result.text.de)) || /tested/.test(JSON.stringify(s.when ?? '')), `${s.id} tells ${x.id}`)
  })

  test(d.id + ' hands over slow results at the second visit and not before', () => {
    assert.equal(d.urgent, d.followup.delayDays === 0)
    if (d.urgent) { // An emergency does not wait: the hospital calls the same evening.
      assert.ok(!course(replay, d).some(e => e.type === 'resume'))
      return
    }
    const all = course(replay, d), wait = all.findIndex((_, i) => replay(d, all.slice(0, i + 1), 0).stage === 'waiting')
    assert.ok(wait > 0, 'waiting stage')
    const before = viewFor(d, replay(d, all.slice(0, wait + 1), 0), 'en'), after = viewFor(d, replay(d, all, 0), 'en')
    for (const x of d.tests.filter(x => x.timing === 'later')) {
      if (x.result.text.en.length > 20) assert.ok(!JSON.stringify(before).includes(json(x.result.text.en)), `${x.id} is shown too early`)
      assert.ok(JSON.stringify(after).includes(json(x.result.text.en)), `${x.id} never arrives`)
    }
    assert.ok(before.appointment.delayDays === d.followup.delayDays && !before.report)
  })

  test(d.id + ' replays to the same view from a stored log', () => {
    const events = course(replay, d, { choose: careful }), stored = JSON.parse(JSON.stringify(events))
    for (const lang of languages) assert.deepEqual(viewFor(d, replay(d, stored, 0), lang), viewFor(d, replay(d, events, 0), lang))
    for (let n = 0; n <= events.length; n += 5) assert.ok(viewFor(d, replay(d, events.slice(0, n), 0), 'de').stage)
  })

  test(d.id + ' keeps the discussion closed until the last decision', () => {
    const shown = new Set(d.steps.flatMap(s => s.options.flatMap(o => languages.map(l => o.label[l]))))
    const all = paths(d), secret = Object.entries(all).filter(([p]) => /^report\.|\.why\.|^gaps/.test(p) && !beforeDiscussion(p, d) && !(/differentials.*name$/.test(p) && languages.some(l => [...shown].some(x => x.includes(all[p][l])))))
    const events = course(replay, d), last = events.findLastIndex(e => e.type === 'commit')
    for (const n of [0, 1, Math.floor(last / 2), last]) for (const lang of languages) {
      const model = JSON.stringify(viewFor(d, replay(d, events.slice(0, n), 0), lang))
      for (const [path, value] of secret) if (!(d.urgent && /^steps\./.test(path)) && value[lang].length > 25) assert.ok(!model.includes(json(value[lang])), `${path} at event ${n}`)
    }
  })

  test(d.id + ' cites sources for most clinical statements and stays unreviewed', () => {
    assert.equal(d.status, review)
    const list = Object.values(statements(d)), cited = list.filter(s => s.refs.length)
    assert.ok(cited.length / list.length > .5, `${cited.length} of ${list.length} statements cite a source`)
    assert.ok(list.some(s => s.basis === 'interpretation'), 'teaching interpretation is labelled')
    for (const key of keysOf(d)) assert.ok(publications[key], key)
    for (const s of list) assert.ok(s.basis !== 'guideline' || s.refs.length, 'a guideline statement names the guideline')
    for (const o of d.steps.flatMap(s => s.options)) assert.ok([...fine, ...weak].includes(o.grade))
  })
}
