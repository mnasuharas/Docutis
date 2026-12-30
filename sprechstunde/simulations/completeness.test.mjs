import test from 'node:test'
import assert from 'node:assert/strict'
import { languages, review, validatePack, viewFor } from '../shared/contract.mjs'
import { simulations } from './index.mjs'
import { companions } from './companions.mjs'
import { evidence } from './evidence.mjs'

const ids = Array.from({ length: 12 }, (_, i) => 'sim-' + String(i + 1).padStart(3, '0'))
const notices = { de: 'Fiktiver Lehrfall', tr: 'Kurgusal eğitim vakası', en: 'Hypothetical teaching case' }

test('sequential, independently reviewable teaching cases with companions and evidence', () => {
  validatePack(simulations)
  assert.deepEqual(simulations.map(d => d.id), ids)
  assert.deepEqual(Object.keys(companions).sort(), ids)
  assert.deepEqual(Object.keys(evidence).sort(), ids)
  assert.deepEqual(languages, ['de', 'tr', 'en'])
  for (const lang of languages) {
    for (const field of ['complaint', 'feedback', 'result']) {
      assert.equal(new Set(simulations.map(d => d[field][lang])).size, ids.length)
    }
  }
})

function translated(label) {
  assert.deepEqual(Object.keys(label).sort(), [...languages].sort())
  assert.equal(new Set(Object.values(label)).size, languages.length)
  for (const lang of languages) {
    const value = label[lang]
    assert.equal(typeof value, 'string')
    assert.ok(value.trim() && value.trim() === value)
    assert.doesNotMatch(value, /[<>�]|\b(TODO|TBD|undefined)\b/)
    assert.deepEqual(value.match(/\d+/g), label.de.match(/\d+/g), value)
  }
}

for (const d of simulations) {
  const c = companions[d.id]
  test(d.id + ' complete simulation and distinct decisions with viable onward routes', () => {
    for (const entry of [d, c]) {
      assert.equal(entry.kind, 'simulation')
      assert.equal(entry.id, d.id)
      assert.equal(entry.status, review)
    }
    for (const [rows, field] of [[d.history, 'question'], [d.actions, 'label'], [d.reasons, 'label']]) {
      assert.equal(rows.length, 3)
      for (const lang of languages) {
        assert.equal(new Set(rows.map(row => row[field][lang])).size, rows.length)
      }
    }
    assert.equal(new Set(d.reasons.map(r => r.nextSkill)).size, d.reasons.length)
    for (const reason of d.reasons) {
      assert.ok(simulations.some(other => other.id !== d.id && other.skill === reason.nextSkill))
    }
    if (['sim-010', 'sim-011'].includes(d.id)) assert.equal(d.delayDays, 0)
    else assert.ok(d.delayDays > 0)
  })

  test(d.id + ' DE/TR/EN presence, wording and numeral checks in both layers', () => {
    assert.ok([2, 3].includes(c.oberarzt.length))
    for (const label of [
      d.complaint, d.exam, d.feedback, d.result,
      ...d.history.flatMap(row => [row.question, row.answer]),
      ...d.actions.map(row => row.label), ...d.reasons.map(row => row.label),
      ...c.oberarzt, c.teachBack.speaker, c.teachBack.prompt, c.teachBack.flawedInference,
      c.whatIf.hypothetical, c.whatIf.discussion, c.befund, c.therapy
    ]) translated(label)
    for (const lang of languages) {
      assert.ok(d.complaint[lang].startsWith(notices[lang] + ' · '))
      const diagnoses = /akne|acne|ekzem|egzama|eczema|tine[a]|psoria|telogen|skabies|uyuz|scabies|rosazea|rozase|rosacea|onychom|onikom|urticaria|ürtiker|urtikaria|stevens|melanom|kerion/i
      assert.doesNotMatch(d.complaint[lang], diagnoses)
      assert.doesNotMatch(d.feedback[lang], diagnoses)
      assert.match(d.feedback[lang], /\?$/)
      assert.notEqual(c.whatIf.hypothetical[lang], c.whatIf.discussion[lang])
      for (const q of [...c.oberarzt, c.teachBack.prompt, c.therapy]) assert.match(q[lang], /\?/)
    }
  })

  test(d.id + ' blind views omit unasked answers, routing, companions and discussion', () => {
    const decision = { action: d.actions[0].id, reason: d.reasons[0].id, confidence: 'medium' }
    for (const lang of languages) {
      const view = (stage, asked, choice = null) =>
        viewFor(d, { id: d.id, stage, asked, decision: choice }, lang)
      const opening = view('history', [])
      assert.ok(!('exam' in opening) && opening.history.every(row => !('answer' in row)))
      const exam = view('exam', [d.history[1].id])
      assert.deepEqual(exam.history.filter(row => 'answer' in row).map(row => row.answer),
        [d.history[1].answer[lang]])
      assert.ok(exam.reasons.every(row => !('nextSkill' in row)))
      const pending = view('pending', [], decision)
      assert.equal(pending.feedback, d.feedback[lang])
      for (const model of [opening, exam, pending]) {
        for (const key of ['result', 'sources', 'teachBack', 'whatIf', 'befund', 'therapy', 'oberarzt']) {
          assert.ok(!(key in model))
        }
        assert.ok(!JSON.stringify(model).includes(d.result[lang]))
      }
      const revealed = view('revealed', [], decision)
      assert.equal(revealed.result, d.result[lang])
      assert.deepEqual(revealed.sources, d.sources)
    }
  })

  test(d.id + ' field citations cover actual row IDs and match the full source list', () => {
    const { status, fields, gaps, checkedOn } = evidence[d.id]
    assert.equal(status, review)
    assert.match(checkedOn, /^\d{4}-\d{2}-\d{2}$/)
    assert.ok(gaps.length && gaps.every(gap => gap.trim()))
    const expected = ['complaint', 'exam', 'feedback', 'result', 'oberarzt', 'teachBack.prompt',
      'teachBack.flawedInference', 'whatIf.hypothetical', 'whatIf.discussion', 'befund', 'therapy']
    for (const field of ['history', 'actions', 'reasons']) {
      for (const row of d[field]) expected.push(field + '.' + row.id)
    }
    assert.deepEqual(Object.keys(fields).sort(), expected.sort())
    const cited = new Set()
    for (const refs of Object.values(fields)) {
      assert.ok(refs.length)
      for (const { title, version, locator, url } of refs) {
        assert.ok(title.trim() && locator.trim())
        assert.match(version, /20\d{2}/)
        assert.equal(new URL(url).protocol, 'https:')
        cited.add(url)
      }
    }
    assert.deepEqual([...cited].sort(), [...d.sources].sort())
  })
}
