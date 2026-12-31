'use strict'
const test = require('node:test')
const assert = require('node:assert/strict')
const { illustrated } = require('../sprechstunde/pilot/illustrated.mjs')
const { simulations } = require('../sprechstunde/simulations/index.mjs')
const { additional, fresh, restore, model, queue, record, nextId, acknowledge } = require('../sprechstunde/pilot/session.mjs')
const { languages } = require('../sprechstunde/shared/contract.mjs')
const commit = reason => ({ type:'commit', action:'a01', reason, confidence:'medium' })

test('pilot: every visit supports immediate reveal and a validated journal, with no premature result', () => {
  let state = fresh()
  for (const d of [...simulations, ...illustrated, ...additional]) {
    const id = d.id
    state = record(state, id, { type:'ask', id:'q01' })
    state = record(state, id, { type:'examine' })
    for (const lang of languages) {
      const v = model(state, id, lang)
      assert.equal(v.history[0].answer, d.history[0].answer[lang])
      assert.ok(!v.history[1].answer && !v.result && !v.sources && !v.feedback)
    }
    state = record(state, id, commit('r01'))
    if (d.delayDays) {
      assert.equal(model(state, id, 'de').stage, 'pending')
      assert.equal(acknowledge(state, id), state)
      state = record(state, id, { type:'reveal' })
    }
    assert.equal(model(state, id, 'tr').result, d.result.tr)
    state = restore(JSON.stringify(acknowledge(state, id)))
    assert.ok(!JSON.stringify(state).includes(d.result.tr))
  }
  assert.ok(queue(state,'tr').every(row => row.group === 'read'))
  assert.equal(nextId(state, illustrated.at(-1).id), null)
})

test('pilot: changing the reason changes the next patient, unread results survive reload', () => {
  const id = 'sim-001'
  const exam = record(fresh(), id, { type:'examine' })
  const pending = record(exam, id, commit('r01'))
  assert.equal(nextId(pending,id), 'sim-002')
  assert.equal(nextId(record(exam,id,commit('r02')),id), 'sim-010')
  assert.equal(queue(pending,'en')[0].group, 'waiting')
  const tomorrow = restore(JSON.stringify({ ...pending, day:1 }))
  assert.equal(queue(tomorrow,'en')[0].group, 'ready')
  assert.equal(queue(acknowledge(tomorrow,id),'en')[0].group, 'read')
  for (const broken of [{ seen:[id] }, { visits: pending.visits.concat(pending.visits) },
    { day:-1 }, { visits:[{ ...pending.visits[0], version:99 }] }, { rawState:'revealed' }]) {
    assert.throws(() => restore(JSON.stringify({ ...pending, ...broken })))
  }
})

test('physician handout stays separate and includes each simulation and editorial record', t => {
  const fs = require('node:fs')
  const path = require('node:path')
  const dir = fs.mkdtempSync(path.join(require('node:os').tmpdir(), 'docutis-review-'))
  t.after(() => fs.rmSync(dir, { recursive:true, force:true }))
  const target = path.join(dir, 'review.html')
  require('node:child_process').execFileSync(process.execPath, [require.resolve('../sprechstunde/pilot/review.mjs'), target])
  const html = fs.readFileSync(target, 'utf8')
  for (const d of [...simulations, ...illustrated, ...additional]) assert.ok(html.includes(d.id))
  for (const c of require('../sprechstunde/evidence/candidates.json')) assert.ok(html.includes(c.caseId))
  assert.doesNotMatch(html, /<script|<form|<img|\[object Object\]|\bundefined\b/i)
})

test('mixed queue is stable across languages and varies on the next day', () => {
  const { level } = require('../sprechstunde/pilot/rotation.mjs')
  const ids = (day, lang) => queue({ ...fresh(), day }, lang).map(v=>v.id)
  const all = ids(0, 'de')
  assert.equal(new Set(all).size, 69)
  assert.deepEqual(all, ids(0,'tr'))
  assert.deepEqual(all, ids(0,'en'))
  assert.notDeepEqual(all.slice(0,8), ids(1,'de').slice(0,8))
  for (let day=0; day<8; day++) {
    const rows = ids(day,'de')
    assert.ok(rows.every((id,i)=>!i || level(id) || level(rows[i-1])))
    assert.equal(new Set(rows.slice(0,8).map(level)).size,3)
  }
})

test('automatic next visit never chains two foundation visits over a full round', () => {
  const { level } = require('../sprechstunde/pilot/rotation.mjs')
  let s=fresh(), id='sim-001'
  while (id) {
    s=record(s,id,{type:'examine'})
    s=record(s,id,commit(s.visits.length % 2 ? 'r01':'r02'))
    const next=nextId(s,id)
    if (next) assert.ok(level(id) || level(next))
    id=next
  }
  assert.equal(s.visits.length,69)
})
