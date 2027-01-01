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

// Points from the editorial review of 1 January 2027. They guard wording and paths, not medical correctness.
const visit = id => visits.find(d => d.id === id)
const option = (d, ref) => { const [s, o] = ref.split('.'); return d.steps.find(x => x.id === s).options.find(x => x.id === o) }
const said = x => JSON.stringify(x)
const play = (d, { skip = [], picks = {} } = {}) => replay(d, course(replay, d, {
  wanted: id => !skip.includes(id),
  choose: (step, open) => picks[step.id] ?? open.filter(o => o.grade === 'supported').slice(0, step.pick[1]).map(o => o.id).sort()
}), 0)

test('duet: sim-816 asks about the head after the fall, and the head scan follows from it', () => {
  const d = visit('sim-816'), ask = id => d.history.find(q => q.id === id)
  assert.match(ask('q14').question.de, /Kopf/)
  for (const word of [/bewusstlos/, /erbrochen/, /Kopfschmerzen/]) assert.match(ask('q15').question.de, word)
  assert.deepEqual([ask('q14').after, ask('q15').after], [{ asked: ['q13'] }, { asked: ['q14'] }])
  for (const q of ['q14', 'q15']) assert.ok(play(d).asked.includes(q), q + ' can be reached')
  const scan = d.tests.find(t => t.id === 'i05')
  assert.ok(/CT des Kopfes/.test(scan.label.de) && scan.grade === 'supported')
  // Nobody asked and nobody scanned: weaker feedback and a labelled adverse course. Either step prevents it.
  const blind = play(d, { skip: ['q14', 'i05'] }), story = state => viewFor(d, state, 'de').scene.text
  assert.equal(judge(option(d, 'd01.a01'), blind).grade, 'conditional')
  assert.match(story(blind), /^Ungünstiger Lehrverlauf:.*gestürzt/)
  for (const skip of [[], ['i05'], ['q14']]) {
    assert.equal(judge(option(d, 'd01.a01'), play(d, { skip })).grade, 'supported', said(skip))
    assert.doesNotMatch(story(play(d, { skip })), /^Ungünstig/, said(skip))
  }
})

test('duet: sim-816 calls 112, avoids morphine and names the disagreement about fentanyl', () => {
  const d = visit('sim-816')
  for (const l of languages) assert.match(option(d, 'd01.a01').label[l], /112/)
  const pain = option(d, 'd03.a02')
  assert.ok(/kein Morphin/.test(pain.label.de) && /Monitor/.test(pain.label.de) && /Hydromorphon/.test(pain.why.text.de))
  assert.ok(pain.why.refs.some(([k]) => k === 'ufen') && pain.why.refs.some(([k]) => k === 'uhym'))
  assert.ok(d.report.detail.some(s => /Pregabalin/.test(s.text.de) && /Hämodialyse/.test(s.text.de)))
  assert.match(said(d.gaps), /widersprechen sich aber bei Fentanyl/)
})

test('duet: sim-808 starts at 5 mg/kg and does not tie 10 mg/kg to the eye', () => {
  const d = visit('sim-808'), why = option(d, 'd03.a01').why.text
  for (const l of languages) assert.ok(/\b5 mg\/kg/.test(why[l]) && /\b10 mg\/kg/.test(why[l]), l)
  assert.match(why.de, /Auge allein verlangt keine 10 mg\/kg/)
  assert.match(why.de, /normaler Niere/)
})

test('duet: sim-802 keeps itch relief apart from treatment against the larva', () => {
  const d = visit('sim-802'), prednicarbate = option(d, 'd02.a01'), weaker = option(d, 'd02.a05')
  assert.equal(prednicarbate.why.basis, 'conditional')
  assert.match(prednicarbate.label.de, /Kein Wurmmittel.*Nur auf den Gang/)
  assert.match(prednicarbate.why.text.de, /tötet die Larve nicht.*zwingenden Grund/)
  assert.ok(weaker.grade === 'alternative' && /Hydrocortison/.test(weaker.label.de))
  for (const drug of ['d02.a02', 'd02.a03']) assert.equal(option(d, drug).grade, 'unsafe')
  assert.equal(judge(prednicarbate, play(d, { skip: ['q03'] })).grade, 'conditional')
})

test('duet: sim-728 treats one tablet as no trial, adapts gabapentin to the kidney and never offers an NSAID', () => {
  const d = visit('sim-728'), next = option(d, 'd04.a01')
  assert.match(d.history.find(q => q.id === 'q03').why.text.de, /kein Therapieversagen/)
  assert.match(option(d, 'd02.a01').why.text.de, /Paracetamol 500 mg fest alle 6 Stunden/)
  assert.ok(/Gabapentin 3-mal 100 mg/.test(next.label.de) && /24 bis 48/.test(next.label.de))
  assert.equal(judge(next, play(d, { skip: ['q14'] })).grade, 'conditional')
  assert.equal(option(d, 'd04.a05').grade, 'alternative')
  for (const s of d.steps) for (const o of s.options) if (['supported', 'alternative'].includes(o.grade)) assert.doesNotMatch(o.label.de, /ibuprofen|diclofenac/i)
})

test('duet: sim-821 and sim-822 send the eye to specialists today and name no hospital', () => {
  const baby = visit('sim-821'), rosacea = visit('sim-822')
  assert.match(option(baby, 'd01.a01').label.de, /Kinderaugenarzt oder Augenklinik/)
  assert.match(option(baby, 'd01.a01').why.text.de, /sofort, auch nachts/)
  assert.match(option(baby, 'd03.a01').why.text.de, /Zentrum mit Erfahrung/)
  assert.match(option(rosacea, 'd01.a01').label.de, /Augennotdienst oder in die Augenklinik.*nicht selbst am Steuer/)
  for (const d of [baby, rosacea]) assert.doesNotMatch(said(d), /(?:Universitätsklinikum|Uniklinik|Klinikum) [A-ZÄÖÜ]/)
})

test('duet: expired melanoma guidelines are shown as expired and never stand alone', () => {
  for (const [id, old, current] of [['sim-718', ['uMel', 'uEado'], 'uEsmo'], ['sim-744', ['ead'], 'esm'], ['sim-810', ['umel', 'uead'], 'uesm']]) {
    const rows = new Map(references(id, '2027-01-01').map(r => [r.id, r]))
    for (const key of old) assert.equal(rows.get(key)?.validity?.expired, true, `${id} ${key}`)
    assert.ok(rows.has(current) && !rows.get(current).validity?.expired, `${id} ${current}`)
    assert.match(said(visit(id).gaps), /31\.07\.2025.*Ende 2026/, id)
  }
})

test('duet: the editorial suggestions are listed and every question stays open', () => {
  for (const [folder, wanted] of [['upgrade-a', [718]], ['common', [728, 744]], ['upgrade-b', [802, 808, 810, 816]], ['primary24', [821, 822]]]) {
    const text = readFileSync(join(__dirname, '../sprechstunde', folder, 'physician-review-queue.md'), 'utf8')
    const rows = text.slice(text.indexOf('Editoryal öneriler, 1 Ocak 2027')).split('\n').filter(l => /^\| .*sim-\d{3}/.test(l))
    for (const n of wanted) assert.ok(rows.some(r => r.includes('sim-' + n)), `${folder} ${n}`)
    for (const r of rows) assert.match(r, /\| Açık \|$/)
  }
})
