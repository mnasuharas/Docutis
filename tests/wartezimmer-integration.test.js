'use strict'
const test = require('node:test')
const assert = require('node:assert/strict')
const { execFileSync } = require('node:child_process')
const { pack, full, short, originalShort, references } = require('../sprechstunde/pilot/catalogue.mjs')
const { level, mixed } = require('../sprechstunde/pilot/rotation.mjs')
const { figures } = require('../sprechstunde/pilot/illustrated.mjs')
const { fresh, restore, migrate, queue, model, record, acknowledge, again, nextId } = require('../sprechstunde/pilot/session.mjs')
const { course } = require('../sprechstunde/simulations/checks.mjs')
const { replay } = require('../sprechstunde/engine/encounter.mjs')
const ids = (start, count) => Array.from({ length: count }, (_, n) => 'sim-' + String(start + n).padStart(3, '0'))
const expected = [...ids(1,12), ...ids(701,18), ...ids(721,24), ...ids(751,12), ...ids(781,3), ...ids(801,18), ...ids(821,24), ...ids(851,20), ...ids(871,20), ...ids(891,24), ...ids(921,30)]
const langs = ['de','tr','en']
const events = d => d.version === 2 ? course(replay, d) : [
  ...d.history.map(q => ({ type:'ask', id:q.id })), { type:'examine' },
  { type:'commit', action:'a01', reason:'r01', confidence:'medium' }, ...(d.delayDays ? [{ type:'reveal' }] : [])
]
const play = (state, d, log = events(d)) => log.reduce((s, {day, ...e}) => record(s, d.id, e), state)

test('one enrolment per reconciled ID, with original evidence and three dedicated figures', () => {
  assert.deepEqual(pack.map(x => x.id), expected)
  assert.equal(full.length,205)
  assert.equal(short.length,0)
  assert.deepEqual(Object.keys(figures), ids(781,3))
  for (const d of pack) {
    assert.equal(d.status,'clinician review required')
    const links = d.sources ?? references(d.id, '2026-12-31').map(s => s.url)
    assert.ok(links.length && links.every(u => new URL(u).protocol === 'https:'), d.id)
  }
  execFileSync(process.execPath,[require.resolve('../scripts/sprechstunde-public.mjs')])
})

test('all 205 play independently and together, with deterministic trilingual restore', () => {
  let session = fresh()
  for (const d of pack) {
    const individual = play(fresh(), d)
    session = restore(JSON.stringify(play(session, d)))
    for (const lang of langs) {
      const first = model(fresh(), d.id, lang)
      assert.ok(!first.report && !first.sources && !first.result && !first.level && !first.history.some(q => q.answer))
      const done = model(session, d.id, lang)
      assert.deepEqual(done, model(individual, d.id, lang))
      if (d.version === 2) {
        assert.equal(done.stage, 'done')
        assert.ok(done.report.documentation.de.exam.length)
      } else {
        assert.equal(done.stage, 'revealed')
        assert.equal(done.result, d.result[lang])
      }
    }
    session = acknowledge(session, d.id)
    const next = nextId(session,d.id)
    if (!level(d.id) && pack.some(x => level(x.id) && !session.seen.includes(x.id))) assert.ok(level(next))
  }
  assert.equal(nextId(session, pack.at(-1).id), null)
  assert.equal(session.seen.length,205)
  assert.ok(queue(restore(JSON.stringify(session)), 'de').every(x => x.group === 'read'))
})

test('intakes rotate, keep the same order across languages and separate basic visits', () => {
  const starts = new Set()
  for (let day = 0; day < 40; day++) {
    const state = { ...fresh(), day }
    const rows = queue(state, 'de')
    assert.ok(rows.every(x => !('level' in x) && !('skill' in x) && !('sources' in x)))
    for (const lang of langs) assert.deepEqual(queue(state,lang).map(x=>x.id),rows.map(x=>x.id))
    starts.add(rows.slice(0,8).map(x=>x.id).join())
    const rest = pack.filter((_,i) => (day + i) % 4)
    for (const list of [rows, mixed(rest, day, 'sim-001')]) {
      assert.equal(list.length,new Set(list.map(x=>x.id)).size)
      for (let i=1;i<list.length;i++) if (!level(list[i-1].id)) assert.ok(level(list[i].id))
    }
  }
  assert.equal(starts.size,40)
})

test('old and new logs coexist without replacing pending results, answers or receipts', () => {
  const old = ids(1,12).concat(ids(781,3)).map(id => ({
    id, version:1, openedOn:0, events:[{type:'ask',id:'q01'}]
  }))
  old[12].events.push({type:'examine'}, {type:'commit', action:'a01', reason:'r01', confidence:'low', day:0})
  const migrated = migrate(JSON.stringify({ day:0, visits:old, seen:[] }))
  assert.deepEqual(migrated.visits,old)
  const active = record(migrated,'sim-721',{type:'ask',id:'q01'})
  assert.equal(queue(active,'tr').find(r=>r.id==='sim-781').group,'waiting')
  const later = restore(JSON.stringify({...active,day:1}))
  assert.equal(queue(later,'de').find(r=>r.id==='sim-781').group,'ready')
  assert.equal(model(later,'sim-781','en').sources.length,1)
  assert.equal(model(again(later,'sim-001'),'sim-001','de').stage,'open')
  assert.equal(model(later,'sim-001','de').stage,'history')
  assert.equal(model(later,'sim-721','de').history[0].answer,full.find(d=>d.id==='sim-721').history[0].answer.de)
})

test('safety and missing specimens are explicit, without disclosing a diagnosis at intake', () => {
  const visit = (n, omit, pick) => {
    const d = full.find(x => x.id === 'sim-' + n)
    const log = course(replay,d,{ wanted:id=>id!==omit,choose:s=>[s.id==='d02'?pick:'a01'],stop:'waiting' })
    return model(play(fresh(),d,log),d.id,'de')
  }
  assert.ok(visit(728,'i01','a01').stop.length)
  assert.ok(!visit(739,'i01','a02').stop)
  for(const n of [732,733,734,744]) {
    const d = full.find(x => x.id === 'sim-' + n)
    const s = play(fresh(),d,course(replay,d,{wanted:id=>id!=='i01'}))
    assert.match(model(s,d.id,'de').scene.text,/nicht dokumentiert/)
  }
})

test('additional clinic visits preserve all three answers, keep sources blind and reveal urgent care without delay', () => {
  const cases = originalShort.filter(d => ids(801,18).includes(d.id))
  assert.equal(cases.length,18)
  assert.equal(new Set(cases.map(d => d.sources[0])).size,18)
  for(const lang of langs) {
    assert.equal(new Set(pack.map(d => (d.opening ?? d.complaint)[lang])).size,pack.length)
    for(const d of cases) {
      const log = events(d)
      const before = migrate(JSON.stringify({day:0, seen:[], visits:[{id:d.id, version:1, openedOn:0, events:log.slice(0,4)}]}))
      const exam = model(before,d.id,lang)
      assert.equal(exam.stage,'exam')
      assert.equal(exam.history.length,3)
      assert.ok(exam.history.every((q,i) => q.answer === d.history[i].answer[lang]))
      assert.ok(!exam.result && !exam.sources && !figures[d.id])
      for(const action of d.actions) for(const reason of d.reasons) {
        const state = record(before,d.id,{type:'commit',action:action.id,reason:reason.id,confidence:'high'})
        const decision = model(state,d.id,lang)
        if (['sim-808','sim-816'].includes(d.id)) assert.equal(decision.stage,'revealed')
        const end = decision.stage === 'pending' ? record(state,d.id,{type:'reveal'}) : state
        assert.deepEqual(model(end,d.id,lang).sources,d.sources)
      }
    }
  }
})
