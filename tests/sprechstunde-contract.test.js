'use strict'
const test = require('node:test')
const assert = require('node:assert/strict')
const { languages, validateDraft, validatePack, viewFor } = require('../sprechstunde/shared/contract.mjs')
const { fixtures, preview } = require('../sprechstunde/shared/fixtures.mjs')

function sample() {
  return { ...structuredClone(fixtures[0]), kind: 'simulation', id: 'sim-001',
    sources: ['https://example.org/hidden-title'] }
}

test('Sprechstunde: disclose only the fields of the current stage in each language', () => {
  for (const lang of languages) {
    const d = sample()
    const state = { id: d.id, stage: 'history', asked: ['q02'], decision: null }
    const first = viewFor(d, state, lang)
    assert.equal(first.history[1].answer, d.history[1].answer[lang])
    assert.ok(!('answer' in first.history[0]))
    assert.deepEqual(Object.keys(first).sort(), ['complaint','history','id','kind','lang','stage'])
    state.stage = 'exam'
    const exam = viewFor(d, state, lang)
    assert.equal(exam.exam, d.exam[lang])
    assert.deepEqual(Object.keys(exam.reasons[0]), ['id','label'])
    for (const k of ['feedback','decision','result','sources','skill','delayDays']) assert.ok(!(k in exam))
    state.decision = { action: 'a01', reason: 'r01', confidence: 'low' }
    state.stage = 'pending'
    const pending = viewFor(d, state, lang)
    assert.equal(pending.feedback, d.feedback[lang])
    assert.ok(!('result' in pending) && !('sources' in pending))
    state.stage = 'revealed'
    const last = viewFor(d, state, lang)
    assert.equal(last.result, d.result[lang])
    assert.deepEqual(last.sources, d.sources)
    last.sources.pop()
    last.decision.action = 'a02'
    assert.equal(d.sources.length, 1)
    assert.equal(state.decision.action, 'a01')
    assert.equal(preview('revealed', lang).kind, 'fixture')
  }
})

test('Sprechstunde: reject partial translations, review promotion, unsupported data and invalid references', () => {
  for (const mutate of [
    d => delete d.history[0].answer.de, d => { d.exam.en = ' ' },
    d => { d.status = 'clinician reviewed' }, d => { d.id = 'sim-melanoma' },
    d => { d.images = [] }, d => { d.delayDays = -1 }, d => { d.actions[1].id = 'a01' },
    d => { d.sources = [] }, d => { d.sources = ['javascript:void(0)'] },
    d => { d.reasons[0].nextSkill = 'none' }, d => { d.feedback.tr = '<strong>' }
  ]) {
    const d = sample()
    mutate(d)
    assert.throws(() => validateDraft(d))
  }
  assert.throws(() => validatePack([sample(), sample()]))
})

test('Sprechstunde: incompatible selections and partial reveal states fail closed', () => {
  const d = sample()
  const state = { id: d.id, stage: 'history', asked: [], decision: null }
  for (const patch of [
    { id: 'sim-004' }, { stage: 'revealed' }, { asked: ['q98'] }, { asked: ['q01','q01'] },
    { decision: {} }, { stage: 'unknown' }, { stage: 'pending', decision: { action: 'a01', reason: 'r09', confidence: 'high' } }
  ]) assert.throws(() => viewFor(d, { ...state, ...patch }, 'en'))
  assert.throws(() => viewFor(d, state, 'fr'))
})

test('Sprechstunde: same action can lead to two distinct unseen fixture targets by rationale', () => {
  const [first, ...unseen] = fixtures
  const targets = first.reasons.map(r => unseen.find(d => d.skill === r.nextSkill)?.id)
  assert.deepEqual(targets, ['fx-002','fx-003'])
})
