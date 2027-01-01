'use strict'
const test = require('node:test')
const assert = require('node:assert/strict')
const { simulations } = require('../sprechstunde/simulations/index.mjs')
const { course } = require('../sprechstunde/simulations/checks.mjs')
const { replay } = require('../sprechstunde/engine/index.mjs')
const { acknowledge, again, fresh, migrate, model, nextId, queue, record, recover, restore } = require('../sprechstunde/pilot/session.mjs')
const { languages } = require('../sprechstunde/shared/contract.mjs')

const undated = ({ day, ...e }) => e
const play = (state, d, stop) => course(replay, d, { stop }).reduce((s, e) => record(s, d.id, undated(e)), state)

test('pilot: every visit runs to its end, survives reload and stores no clinical text', () => {
  let state = fresh()
  for (const d of simulations) {
    for (const e of course(replay, d)) {
      state = record(state, d.id, undated(e))
      if (model(state, d.id, 'de').stage !== 'done') assert.ok(!model(state, d.id, 'de').report)
    }
    for (const lang of languages) assert.equal(model(state, d.id, lang).report.summary.text, d.report.summary.text[lang])
    const raw = JSON.stringify(acknowledge(state, d.id))
    state = restore(raw)
    assert.ok(!raw.includes(d.opening.de) && !raw.includes(d.steps[0].options[0].label.de))
  }
  assert.ok(queue(state, 'tr').filter(row => row.group === 'read').length === simulations.length)
  const next = nextId(state, simulations.at(-1).id)
  assert.ok(queue(state,'de').some(row => row.id === next && row.group === 'new'))
  assert.equal(nextId(restore(JSON.stringify(state)), simulations.at(-1).id), next)
})

test('pilot: a review visit waits, opens by date or on request, and unread results survive reload', () => {
  const d = simulations.find(x => x.followup?.delayDays), of = s => queue(s, 'en').find(r => r.id === d.id)
  assert.equal(of(fresh()).group, 'new')
  assert.equal(of(record(fresh(), d.id, { type: 'ask', id: 'q01' })).group, 'resume')
  const waiting = play(fresh(), d, 'waiting')
  assert.equal(of(waiting).group, 'waiting')
  assert.equal(of(waiting).dueOn, d.followup.delayDays)
  assert.equal(acknowledge(waiting, d.id), waiting)
  const later = restore(JSON.stringify({ ...waiting, day: d.followup.delayDays }))
  assert.equal(of(later).group, 'ready')
  assert.throws(() => record(later, d.id, { type: 'resume' }))
  assert.equal(model(record(waiting, d.id, { type: 'resume' }), d.id, 'de').stage, 'return')
  const done = play(fresh(), d)
  assert.equal(of(done).group, 'ready')
  assert.equal(of(acknowledge(done, d.id)).group, 'read')
  assert.equal(of(again(acknowledge(done, d.id), d.id)).group, 'new')
  const v = waiting.visits[0]
  for (const broken of [{ seen: [d.id] }, { former: ['sim-999'] }, { visits: [v, v] }, { day: -1 }, { format: 1 }, { visits: [{ ...v, version: 99 }] }, { visits: [{ ...v, events: v.events.slice(1).reverse() }] }, { rawState: 'done' }])
    assert.throws(() => restore(JSON.stringify({ ...waiting, ...broken })), TypeError, JSON.stringify(broken).slice(0, 60))
})

test('pilot: sessions of the first version replay pending and unfinished work', () => {
  const visit = (id, events) => ({ id, version: 1, openedOn: 0, events })
  const old = { day: 3, seen: ['sim-002'], visits: [visit('sim-002', [{ type: 'examine' }, { type: 'commit', action: 'a01', reason: 'r01', confidence: 'low', day: 0 }]), visit('sim-004', [{ type: 'ask', id: 'q01' }]), visit('sim-999', [{ type: 'commit' }])] }
  const moved = migrate(JSON.stringify(old))
  assert.deepEqual(moved.visits, old.visits.slice(0, 2))
  assert.deepEqual(restore(JSON.stringify(moved)), moved)
  assert.equal(queue(moved, 'de').find(r => r.id === 'sim-004').group, 'resume')
  for (const raw of ['', '{', 'null', '[]', '{"visits":[null]}']) assert.deepEqual(migrate(raw), fresh())
})

test('physician handout stays separate and includes each simulation and editorial record', t => {
  const fs = require('node:fs')
  const path = require('node:path')
  const dir = fs.mkdtempSync(path.join(require('node:os').tmpdir(), 'docutis-review-'))
  t.after(() => fs.rmSync(dir, { recursive:true, force:true }))
  const target = path.join(dir, 'review.html')
  require('node:child_process').execFileSync(process.execPath, [require.resolve('../sprechstunde/pilot/review.mjs'), target])
  const html = fs.readFileSync(target, 'utf8')
  for (const d of simulations) assert.ok(html.includes(d.id) && html.includes(d.report.takeaway.text.de))
  for (const c of require('../sprechstunde/evidence/candidates.json')) assert.ok(html.includes(c.caseId))
  assert.doesNotMatch(html, /<script|<form|<img|\[object Object\]|\bundefined\b/i)
})

test('one damaged visit does not cost the others, and nothing unchecked is kept', () => {
  let state = record(fresh(), 'sim-001', { type: 'ask', id: 'q01' })
  state = record(state, 'sim-002', { type: 'ask', id: 'q01' })
  assert.deepEqual(recover(JSON.stringify(state)), { session: state, lost: false })
  const broken = structuredClone(state)
  broken.visits[0].events[0].id = 'q99'
  const found = recover(JSON.stringify(broken))
  assert.equal(found.lost, true)
  assert.deepEqual(found.session.visits, [state.visits[1]])
  for (const raw of ['{', 'null', '[]', '{"day":-1}', '{"visits":{}}']) assert.deepEqual(recover(raw), { session: fresh(), lost: true }, raw)
})
