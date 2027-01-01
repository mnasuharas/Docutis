import test from 'node:test'
import assert from 'node:assert/strict'
import { validatePack, viewFor, languages } from '../shared/contract.mjs'
import { validatePack as validateShort, viewFor as viewShort } from '../compact/contract.mjs'
import { replay } from '../engine/encounter.mjs'
import { replay as replayShort } from '../compact/encounter.mjs'
import { contentProblems, course, spoilers } from '../simulations/checks.mjs'
import { publications, matrix } from './sources.mjs'
import { spoilers as mine } from './spoilers.mjs'
import { readFileSync, readdirSync } from 'node:fs'
import { v2Visits, compactVisits, visits } from './index.mjs'

Object.assign(spoilers, mine)

const ids = Array.from({ length: 24 }, (_, i) => 'sim-' + (891 + i))

test('twenty four visits in the reserved range, ten detailed and fourteen compact', () => {
  assert.deepEqual(visits.map(v => v.id), ids)
  assert.equal(v2Visits.length, 10)
  assert.equal(compactVisits.length, 14)
  validatePack(v2Visits)
  validateShort(compactVisits)
  for (const d of visits) assert.equal(d.status, 'clinician review required')
})

test('every source entry is complete and every visit cites known sources', () => {
  for (const [key, pub] of Object.entries(publications)) {
    assert.ok(pub.title && pub.version && pub.section, key)
    assert.equal(new URL(pub.url).protocol, 'https:')
  }
  for (const d of v2Visits) {
    assert.ok(matrix[d.id]?.length, d.id)
    for (const key of matrix[d.id]) assert.ok(publications[key], d.id + ' ' + key)
    assert.deepEqual(contentProblems(d, publications), [])
  }
  for (const d of compactVisits) {
    assert.ok(d.sources.length)
    for (const url of d.sources) assert.equal(new URL(url).protocol, 'https:')
  }
})

test('three languages are present and a language mode shows only that language', () => {
  for (const d of v2Visits) {
    const state = replay(d, [], 0)
    for (const lang of languages) {
      const model = viewFor(d, state, lang)
      assert.equal(model.opening, d.opening[lang])
      assert.equal(model.lang, lang)
      assert.ok(!model.report)
      const blob = JSON.stringify(model)
      for (const other of languages.filter(l => l !== lang)) {
        assert.ok(!blob.includes(d.opening[other]), d.id + ' leaked ' + other)
      }
    }
  }
  for (const d of compactVisits) {
    const state = replayShort(d, [], 0)
    for (const lang of languages) {
      const model = viewShort(d, state, lang)
      assert.equal(model.complaint, d.complaint[lang])
      assert.ok(!model.result)
      assert.ok(!JSON.stringify(model).includes(d.result[lang === 'de' ? 'en' : 'de']))
    }
  }
})

test('diagnosis words stay out of the compact opening, history and examination', () => {
  for (const d of compactVisits) {
    const re = mine[d.id]
    const texts = [d.complaint, d.exam, ...d.history.flatMap(q => [q.question, q.answer])]
    for (const label of texts) for (const lang of languages) {
      const hit = label[lang].match(re)
      assert.equal(hit, null, d.id + ' ' + lang + ' ' + (hit && hit[0]))
    }
  }
})

test('detailed visits can be replayed and compact decisions stay valid', () => {
  for (const d of v2Visits) {
    const events = course(replay, d)
    const done = replay(d, events, 0)
    assert.equal(done.stage, 'done')
    const model = viewFor(d, done, 'en')
    assert.ok(model.report.diagnosis.text)
  }
  for (const d of compactVisits) {
    const events = [
      { type: 'ask', id: 'q01' },
      { type: 'examine' },
      { type: 'commit', action: 'a01', reason: 'r01', confidence: 'medium', day: 0 }
    ]
    const state = replayShort(d, events, 0)
    assert.ok(['pending', 'revealed'].includes(state.stage))
    if (state.stage === 'pending') {
      const revealed = replayShort(d, [...events, { type: 'reveal' }], 0)
      assert.equal(revealed.stage, 'revealed')
      assert.equal(viewShort(d, revealed, 'tr').result, d.result.tr)
    }
  }
})

test('photo manifests stay metadata only and unapproved', () => {
  const files = readdirSync(new URL('.', import.meta.url))
  assert.equal(files.some(name => /\.(jpe?g|png|webp|gif|pdf)$/i.test(name)), false)
  const candidates = JSON.parse(readFileSync(new URL('./photo-candidates.json', import.meta.url), 'utf8'))
  const rejected = JSON.parse(readFileSync(new URL('./photo-rejected.json', import.meta.url), 'utf8'))
  assert.ok(candidates.candidates.length)
  assert.ok(rejected.rejected.length)
  for (const row of candidates.candidates) {
    assert.equal(row.reviewStatus === 'clinician review required' || row.reviewStatus === 'not proposed', true)
    assert.notEqual(row.disposition, 'approved')
    assert.equal(new URL(row.articleUrl).protocol, 'https:')
  }
})

test('digits match across languages in compact visits', () => {
  const digits = s => (s.match(/\d+/g) ?? []).sort().join()
  for (const d of compactVisits) {
    const labels = [d.complaint, d.exam, d.feedback, d.result, ...d.history.flatMap(q => [q.question, q.answer]), ...d.actions.map(a => a.label), ...d.reasons.map(r => r.label)]
    for (const label of labels) {
      assert.equal(digits(label.tr), digits(label.de), d.id)
      assert.equal(digits(label.en), digits(label.de), d.id)
    }
  }
})
