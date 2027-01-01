import test from 'node:test'
import assert from 'node:assert/strict'
import { pack, references } from '../sprechstunde/pilot/catalogue.mjs'
import { replay } from '../sprechstunde/engine/index.mjs'
import { course, contentProblems, spoilers } from '../sprechstunde/simulations/checks.mjs'
import { viewFor, languages } from '../sprechstunde/shared/contract.mjs'
import { publications as pubsC, references as refsC } from '../sprechstunde/upgrade-c/evidence.mjs'
import { publications as pubsI } from '../sprechstunde/infections24/sources.mjs'
import { spoilers as spoilC } from '../sprechstunde/upgrade-c/spoilers.mjs'
import { spoilers as spoilI } from '../sprechstunde/infections24/spoilers.mjs'

Object.assign(spoilers, spoilC, spoilI)

const assigned = [
  ...Array.from({ length: 10 }, (_, i) => 'sim-' + (835 + i)),
  ...Array.from({ length: 24 }, (_, i) => 'sim-' + (891 + i))
]
const visit = id => pack.find(d => d.id === id)
const blob = (d, lang = 'de') => JSON.stringify(d)

test('assigned 34 visits stay V2 drafts and independently playable in three languages', () => {
  assert.equal(assigned.length, 34)
  for (const id of assigned) {
    const d = visit(id)
    assert.equal(d.version, 2, id)
    assert.equal(d.status, 'clinician review required', id)
    const pubs = id >= 'sim-891' && id <= 'sim-900' ? pubsI : pubsC
    assert.deepEqual(contentProblems(d, pubs), [], id)
    const done = replay(d, course(replay, d), 0)
    assert.equal(done.stage, 'done', id)
    for (const lang of languages) {
      const model = viewFor(d, done, lang)
      assert.equal(model.lang, lang)
      assert.ok(model.report.diagnosis.text)
      const start = JSON.stringify(viewFor(d, replay(d, [], 0), lang))
      for (const other of languages.filter(l => l !== lang))
        assert.ok(!start.includes(d.opening[other]), id + ' leaked ' + other)
    }
  }
})

test('upgrade-c labels no longer carry dummy length padding', () => {
  for (const id of assigned.filter(id => id < 'sim-891' || id > 'sim-900')) {
    const text = blob(visit(id))
    assert.equal(text.includes('bisherigen Verlauf notieren'), false, id)
    assert.equal(text.includes('Angaben der Patientin oder des Patienten prüfen'), false, id)
    assert.equal(text.includes('ohne die übrigen Befunde mitzuwerten'), false, id)
    assert.equal(text.includes('without weighing the other findings'), false, id)
    assert.equal(text.includes('diğer bulguları birlikte değerlendirmeden'), false, id)
  }
})

test('sim-840 keeps juvenile plantar wording, unknown cream and sole fungus as a remaining differential', () => {
  const d = visit('sim-840')
  assert.match(d.history.find(q => q.id === 'q03').note.text.tr, /ayak tabanı önünde/)
  assert.equal(d.history.find(q => q.id === 'q03').note.text.tr.includes('topuk yastığ'), false)
  assert.ok(d.history.some(q => q.id === 'q13' && q.after))
  assert.match(d.history.find(q => q.id === 'q13').answer.de, /weiß ich nicht/)
  assert.match(d.steps[0].options.find(o => o.id === 'a02').label.de, /Sohlen/)
  assert.equal(refsC('sim-840', '2027-01-01').find(s => s.id === 'tinea').validity.expired, true)
})

test('sim-844 does not force Darier rubbing in the toddler', () => {
  const d = visit('sim-844')
  assert.match(d.exam.find(e => e.id === 'e02').why.text.de, /nicht nötig/)
  assert.equal(d.steps.find(s => s.id === 'd02').options.find(o => o.id === 'a03').grade, 'unsafe')
  assert.match(d.gaps.map(g => g.de).join(' '), /013-058/)
})

test('sim-891 does not treat staphylococcal peeling as listed impetigo', () => {
  const d = visit('sim-891')
  const why = d.steps.find(s => s.id === 'd03').options.find(o => o.id === 'a01').why.text.de
  assert.match(why, /nicht als Impetigo/)
  assert.match(why, /§ 34/)
})

test('sim-896 keeps the expired zoster warning and cites the German zoster dose', () => {
  const d = visit('sim-896')
  assert.match(d.report.diagnosis.text.de, /abgelaufen/)
  assert.match(d.report.medication.text.de, /800 mg/)
  assert.match(d.report.medication.text.de, /5 mal täglich/)
  const refs = references('sim-896', '2027-01-01')
  assert.equal(refs.find(s => s.id === 'zoster').validity.expired, true)
  assert.equal(refs.find(s => s.id === 'zoster').validity.until, '2024-05-23')
  assert.ok(refs.some(s => s.id === 'fiaci'))
})

test('sim-898 isolation follows crust healing and systemic symptoms', () => {
  const why = visit('sim-898').steps.find(s => s.id === 'd03').options.find(o => o.id === 'a01').why.text.de
  assert.match(why, /Allgemeinsymptome/)
  assert.match(why, /Krusten/)
})

test('sim-901 does not equate an unclear childhood rash with proven severe allergy', () => {
  const d = visit('sim-901')
  const unsafe = d.steps.find(s => s.id === 'd02').options.find(o => o.id === 'a04')
  assert.equal(unsafe.grade, 'unsafe')
  assert.match(unsafe.why.text.de, /schwere Sofortreaktionen/)
  assert.match(d.report.safety[1].text.de, /kein automatisches Verbot/)
})

test('sim-905 asks for liver tests and CYP2D6 substrates before terbinafine', () => {
  const why = visit('sim-905').history.find(q => q.id === 'q07').why.text.de
  assert.match(why, /CYP2D6/)
  assert.match(why, /Leberfunktionstests/)
})

test('sim-909 treats waiting for the swab as unsafe when the child drinks poorly', () => {
  const opt = visit('sim-909').steps.find(s => s.id === 'd01').options.find(o => o.id === 'a04')
  assert.equal(opt.grade, 'unsafe')
})

test('sim-913 separates recurrent dosing from a first episode', () => {
  const d = visit('sim-913')
  const why = d.steps.find(s => s.id === 'd02').options.find(o => o.id === 'a01').why.text.de
  assert.match(why, /Rezidiv/)
  assert.match(why, /800 mg/)
  assert.match(why, /200 mg/)
  assert.match(d.report.detail[1].text.de, /erste Episode und Rezidiv/)
  assert.equal(refsC('sim-914', '2027-01-01').find(s => s.id === 'hpv').validity.expired, true)
})

test('expired assigned sources stay flagged after the hardening pass', () => {
  const flagged = assigned.flatMap(id => references(id, '2027-01-01').filter(s => s.validity?.expired).map(s => id + ':' + s.id))
  for (const key of ['sim-840:tinea', 'sim-896:zoster', 'sim-901:sau', 'sim-904:sau', 'sim-905:tinea', 'sim-906:tinea', 'sim-907:tinea', 'sim-914:hpv'])
    assert.ok(flagged.includes(key), key)
})
