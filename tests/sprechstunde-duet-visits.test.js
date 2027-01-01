'use strict'
// Guards for the 66 consultations rewritten for everyday outpatient work: sim-701 to 718, 721 to 744, 801 to 818 and
// 821 to 826. They check structure, wording and compatibility. None of them is a medical approval.
const test = require('node:test')
const assert = require('node:assert/strict')
const { readFileSync } = require('node:fs')
const { join } = require('node:path')
const { pack, references } = require('../sprechstunde/pilot/catalogue.mjs')
const { fresh, model, record, restore } = require('../sprechstunde/pilot/session.mjs')
const { replay } = require('../sprechstunde/engine/index.mjs')
const { course, paths, statements } = require('../sprechstunde/simulations/checks.mjs')
const { judge, languages, review, viewFor } = require('../sprechstunde/shared/contract.mjs')

const range = (from, to) => Array.from({ length: to - from + 1 }, (_, i) => 'sim-' + (from + i))
const ids = [...range(701, 718), ...range(721, 744), ...range(801, 818), ...range(821, 826)]
const visits = ids.map(id => pack.find(d => d.id === id))
const each = (name, check) => test('duet: ' + name, () => { for (const d of visits) check(d) })
const only = ids => id => ids.includes(id)
const bare = d => replay(d, course(replay, d, { wanted: only([d.exam[0].id]) }), 0)
const full = d => replay(d, course(replay, d), 0)
const options = d => d.steps.flatMap(s => s.options.map(o => ({ ...o, step: s })))

// Logs written by the version before the rewrite, one complete and one minimal course per consultation.
const saved = JSON.parse(readFileSync(join(__dirname, 'sprechstunde-duet-saved-logs.json'), 'utf8'))
const decode = log => log.split(' ').map(word => {
  if (word === 'resume') return { type: 'resume' }
  if (word.startsWith('d')) { const [step, picks, confidence = null] = word.split(':'); return { type: 'commit', step, picks: picks.split('+'), confidence, day: 0 } }
  return { type: { q: 'ask', e: 'examine', i: 'test' }[word[0]], id: word }
})

test('duet: all 66 consultations are in the catalogue, unreviewed and playable in three languages', () => {
  assert.equal(visits.length, 66)
  for (const d of visits) {
    assert.ok(d?.version === 2 && d.status === review, d?.id)
    for (const state of [full(d), bare(d)]) for (const lang of languages) assert.equal(viewFor(d, state, lang).stage, 'done', d.id)
  }
})

test('duet: consultations saved before the rewrite still open, in any order of questions', () => {
  assert.deepEqual(Object.keys(saved), ids)
  for (const d of visits) for (const way of ['full', 'bare']) {
    const events = decode(saved[d.id][way])
    assert.equal(replay(d, events, 0).stage, 'done', `${d.id} ${way}`)
    let state = fresh()
    for (const { day, ...e } of events) state = record(state, d.id, e)
    state = restore(JSON.stringify(state))
    for (const lang of languages) assert.ok(model(state, d.id, lang).report, `${d.id} ${way} ${lang}`)
    // A question may be asked as soon as its own condition is met, so a log in another order stays valid.
    const asks = events.filter(e => e.type === 'ask'), log = []
    for (let left = [...asks].reverse(); left.length;) {
      const next = left.find(e => { try { replay(d, [...log, e], 0); return true } catch { return false } })
      assert.ok(next, `${d.id}: no way to ask ${left.map(e => e.id)}`)
      log.push(next); left = left.filter(e => e !== next)
    }
  }
})

each('a conditional question stays closed until its reason is known', d => {
  const conditional = d.history.filter(q => q.after)
  assert.ok(conditional.length >= (/^sim-82/.test(d.id) ? 1 : 2), d.id)
  const shown = JSON.stringify(viewFor(d, replay(d, [], 0), 'de'))
  const has = q => shown.includes(JSON.stringify(q.question.de).slice(1, -1))
  assert.ok(d.history.filter(q => !q.after).every(has), d.id + ' offers every other question at once')
  for (const q of conditional) {
    assert.ok(!has(q), `${d.id} ${q.id} is offered at once`)
    assert.throws(() => replay(d, [{ type: 'ask', id: q.id }], 0), undefined, `${d.id} ${q.id}`)
  }
})

each('previous treatment can be clarified, and nothing about a medicine is known without asking', d => {
  assert.ok(d.history.some(q => ['previous', 'adherence', 'application', 'medication'].includes(q.topic)), d.id)
  for (const m of d.meds) {
    const door = d.history.filter(q => q.med === m.id).map(q => q.id)
    assert.ok(door.length, `${d.id} ${m.id} has no question`)
    const view = viewFor(d, replay(d, course(replay, d, { wanted: id => !door.includes(id) }), 0), 'en')
    assert.ok(!view.meds.some(x => x.id === m.id), `${d.id} ${m.id} appears by itself`)
  }
})

each('every medicine carries an ingredient, a strength or a schedule', d => {
  for (const m of d.meds) {
    const told = m.rows.map(r => r.aspect), name = m.name.de
    assert.ok(told.some(a => ['ingredient', 'strength', 'regimen'].includes(a)) || /\d/.test(name), `${d.id} ${m.id} ${name}: ${told}`)
  }
})

each('no supported answer prescribes a nameless cream, gel or antibiotic', d => {
  const vague = { de: /\b(?:Steroid|Cortison|Kortison|Glucocorticoid|Antibiotika|Pilz)-?(?:creme|salbe|lotion|gel)\b|\b(?:topisches|ein stärkeres|mittelstarkes) (?:Antibiotikum|Steroid)\b/i, en: /\b(?:steroid|cortisone|antibiotic|antifungal) (?:cream|ointment|lotion|gel)\b|\btopical (?:antibiotic|steroid)\b/i }
  for (const o of options(d)) if (o.grade === 'supported' && o.step.kind === 'management') for (const l of ['de', 'en'])
    assert.doesNotMatch(o.label[l], vague[l], `${d.id} ${o.step.id}.${o.id}`)
})

each('the same decision is judged by what was asked and examined', d => {
  const adjusted = options(d).filter(o => o.adjust?.length)
  assert.ok(adjusted.length >= 2, `${d.id}: ${adjusted.length} answers depend on the work-up`)
  const poor = bare(d), rich = full(d)
  const moved = adjusted.filter(o => judge(o, poor).why.text.de !== judge(o, rich).why.text.de)
  assert.ok(moved.length >= 1, `${d.id} gives the same feedback with and without a work-up`)
  const reasons = options(d).flatMap(o => [o.why, ...(o.adjust ?? []).map(a => a.why)]).map(w => w.text.de)
  assert.equal(new Set(reasons).size, reasons.length, `${d.id} repeats a reason`)
})

each('prompts ask for a decision and do not name the diagnosis', d => {
  for (const s of d.steps) {
    assert.doesNotMatch(s.prompt.de, /(?:wie lautet|was ist) die diagnose/i, `${d.id} ${s.id}`)
    assert.doesNotMatch(s.prompt.en, /what is the diagnosis/i, `${d.id} ${s.id}`)
  }
  const first = d.steps.find(s => s.kind === 'differential')
  if (first) assert.ok(first.options.length >= 4 && first.options.some(o => o.grade !== 'supported'), d.id)
})

test('duet: the best answer is not recognisable by its length', () => {
  const steps = visits.flatMap(d => d.steps.map(s => [d.id, s]))
  for (const lang of languages) {
    const longest = steps.filter(([, s]) => {
      const size = good => Math.max(0, ...s.options.filter(o => (o.grade === 'supported') === good).map(o => o.label[lang].length))
      return size(true) > size(false)
    })
    assert.ok(longest.length / steps.length < .2, `${lang}: ${longest.length} of ${steps.length}`)
  }
})

each('the second visit reacts to the first', d => {
  const first = d.steps.filter(s => s.visit === 1), worst = ['unsafe', 'incomplete', 'unnecessary', 'conditional', 'alternative', 'supported']
  const play = (choose, wanted) => viewFor(d, replay(d, course(replay, d, { choose, wanted }), 0), 'de').scene?.text
  const best = (step, open) => {
    const good = open.filter(o => o.grade === 'supported'), rest = [...open].sort((a, b) => worst.indexOf(b.grade) - worst.indexOf(a.grade))
    return (good.length >= step.pick[0] ? good.slice(0, step.pick[1]) : rest.slice(0, step.pick[0])).map(o => o.id).sort()
  }
  const poor = (step, open) => [...open].sort((a, b) => worst.indexOf(a.grade) - worst.indexOf(b.grade)).slice(0, step.pick[0]).map(o => o.id).sort()
  assert.ok(first.length && play(best) && play(best) !== play(poor, only([d.exam[0].id])), d.id)
})

each('the written record holds only what was asked and found', d => {
  const notes = state => viewFor(d, state, 'de').report.documentation.de
  const empty = notes(bare(d)), rich = notes(full(d))
  assert.equal(empty.history.length, 0, d.id)
  assert.equal(rich.history.length, d.history.length, d.id)
  const last = replay(d, course(replay, d, { wanted: id => id !== 'q01' && !d.history.find(q => q.id === id)?.after }), 0)
  assert.ok(notes(last).history.length < rich.history.length && !JSON.stringify(notes(last).history).includes(JSON.stringify((d.history[0].note.text ?? d.history[0].note).de).slice(1, -1)), d.id)
})

each('every text exists in three languages with the same figures', d => {
  for (const [path, v] of Object.entries(paths(d))) for (const l of languages) {
    assert.ok(v[l]?.trim(), `${d.id} ${path} ${l}`)
    assert.deepEqual((v[l].match(/\d+/g) ?? []).sort(), (v.de.match(/\d+/g) ?? []).sort(), `${d.id} ${path} ${l}`)
  }
})

each('every cited source is listed with the place it is cited for', d => {
  const rows = new Map(references(d.id, '2027-01-01').map(r => [r.id, r]))
  for (const s of Object.values(statements(d))) for (const [key] of s.refs) assert.ok(rows.has(key), `${d.id} ${key}`)
  for (const r of rows.values()) assert.ok(/^https:\/\//.test(r.url) && r.places.length, `${d.id} ${r.id}`)
  assert.ok(d.gaps.length, d.id + ' names its open questions')
})

test('duet: the physician lists name every consultation', () => {
  const lists = { 'upgrade-a': [701, 718], common: [721, 744], 'upgrade-b': [801, 818], primary24: [821, 826] }
  for (const [folder, [from, to]] of Object.entries(lists)) {
    const text = readFileSync(join(__dirname, '../sprechstunde', folder, 'physician-review-queue.md'), 'utf8')
    for (let n = from; n <= to; n++) assert.ok(text.includes(String(n)), `${folder}: ${n}`)
  }
})
