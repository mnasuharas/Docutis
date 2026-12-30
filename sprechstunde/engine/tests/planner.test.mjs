import test from 'node:test'
import assert from 'node:assert/strict'
import { planSession } from '../planner.mjs'
import { append, replay } from '../encounter.mjs'
import { decisionHistory, inbox } from '../journal.mjs'
import { counts, revisitPairs, transferLinks } from '../analysis.mjs'
import { suggest } from '../index.mjs'
import { viewFor } from '../../shared/contract.mjs'
import { ask, decided, examine, fixtures, packOf, random, reveal, visit } from './support.mjs'

const brief = plan => plan.items.map(i => i.kind + ' ' + i.id)

test('a new learner starts in pack order, and an unfinished visit comes back first', () => {
  assert.deepEqual(planSession({ pack: fixtures, visits: [], day: 0 }), {
    items: ['fx-001', 'fx-002', 'fx-003'].map(id => ({ kind: 'new', id, visit: null, reasonVisit: null })), nextDay: null
  })
  const visits = [visit('fx-002', 0, [ask('q01')])]
  assert.deepEqual(brief(planSession({ pack: fixtures, visits, day: 3, size: 2 })), ['resume fx-002', 'new fx-001'])
})

test('for one decision the first planned visit equals the public suggestion', () => {
  const pack = packOf(['history', 'safety', 'followup', 'history', 'followup'])
  for (const draft of pack) for (const reason of ['r01', 'r02']) for (const out of [[], ['fx-003'], ['fx-004', 'fx-005']]) {
    const events = decided(reason, 0)
    const plan = planSession({ pack, visits: [visit(draft.id, 0, events)], day: 0, size: 1, excludedIds: out })
    assert.equal(plan.items[0]?.id ?? null, suggest(pack, replay(draft, events, 0), out))
  }
})

test('equal actions with different reasons lead to different sessions', () => {
  const plan = reason => planSession({ pack: fixtures, visits: [visit('fx-001', 0, decided(reason, 0))], day: 0, size: 1 })
  assert.deepEqual([brief(plan('r01')), brief(plan('r02'))], [['transfer fx-002'], ['transfer fx-003']])
  assert.equal(plan('r01').items[0].reasonVisit, 0)
})

test('the newest open reason leads, and a reason is served once', () => {
  const pack = packOf(['safety', 'safety', 'followup', 'history', 'history', 'followup'])
  const visits = [visit('fx-001', 0, decided('r01', 0)), visit('fx-002', 1, decided('r02', 1))]
  assert.deepEqual(brief(planSession({ pack, visits, day: 1, size: 3 })), ['transfer fx-003', 'transfer fx-004', 'new fx-005'])
  visits.push(visit('fx-003', 2, [examine]))
  assert.deepEqual(brief(planSession({ pack, visits, day: 2, size: 3 })), ['resume fx-003', 'transfer fx-004', 'new fx-005'])
})

test('exclusions and lesion identity apply to every kind of visit', () => {
  const pack = packOf(['history', 'history', 'followup', 'safety', 'safety'])
  const links = ['L1', 'L1', 'L2', 'L3', 'L2'].map((lesion, i) => ({ id: pack[i].id, lesion, subject: null }))
  const visits = [visit('fx-001', 0, [...decided('r01', 0), reveal])]
  assert.deepEqual(brief(planSession({ pack, links, visits, day: 1 })), ['new fx-003', 'new fx-004'])
  assert.deepEqual(brief(planSession({ pack, links, visits, day: 1, excludedIds: ['fx-005'] })), ['new fx-004'])
  assert.deepEqual(brief(planSession({ pack, links, visits, day: 99 })), ['revisit fx-001', 'new fx-003', 'new fx-004'])
  assert.deepEqual(brief(planSession({ pack, links, visits, day: 99, excludedIds: ['fx-002'] })), ['new fx-003', 'new fx-004'])
  assert.deepEqual(brief(planSession({ pack, visits: [visit('fx-004', 0)], day: 0, excludedIds: ['fx-004'], size: 1 })), ['new fx-001'])
})

test('subjects alternate when the caller names them', () => {
  const pack = packOf(Array(6).fill('safety'))
  const links = ['hair', 'hair', 'hair', 'nail', 'nail', 'infection']
    .map((subject, i) => ({ id: pack[i].id, lesion: pack[i].id, subject }))
  assert.deepEqual(planSession({ pack, links, visits: [], day: 0, size: 6 }).items.map(i => i.id),
    ['fx-001', 'fx-004', 'fx-006', 'fx-002', 'fx-005', 'fx-003'])
  // A matching reason still decides first. The subject only chooses among the matches.
  const mixed = packOf(['safety', 'history', 'history', 'morphology'])
  const named = ['hair', 'hair', 'nail', 'nail'].map((subject, i) => ({ id: mixed[i].id, lesion: mixed[i].id, subject }))
  const visits = [visit('fx-001', 0, decided('r01', 0))]
  assert.deepEqual(brief(planSession({ pack: mixed, links: named, visits, day: 0, size: 1 })), ['transfer fx-003'])
})

test('the previous subject is avoided even when it is the rarer one', () => {
  const pack = packOf(Array(5).fill('safety'))
  const links = ['hair', 'hair', 'nail', 'nail', 'hair'].map((subject, i) => ({ id: pack[i].id, lesion: pack[i].id, subject }))
  const visits = ['fx-001', 'fx-002', 'fx-003'].map(id => visit(id, 0, decided('r01', 0)))
  assert.deepEqual(brief(planSession({ pack, links, visits, day: 0, size: 1 })), ['new fx-005'])
})

test('a repeated case does not count as transfer to a new one', () => {
  const pack = packOf(['history', 'safety', 'history'])
  const visits = [visit('fx-001', 0, decided('r02', 0)), visit('fx-002', 1, decided('r01', 1)),
    visit('fx-001', 30, decided('r02', 30))]
  assert.deepEqual(planSession({ pack, visits, day: 30, size: 1 }).items,
    [{ kind: 'transfer', id: 'fx-003', visit: null, reasonVisit: 1 }])
  assert.deepEqual(transferLinks({ pack, visits, day: 40 }), [])
})

test('revisits wait for the result plus a growing gap and never precede it', () => {
  const pack = packOf(['safety'], [10])
  const plan = (visits, day) => planSession({ pack, visits, day })
  const once = [visit('fx-001', 0, decided('r01', 0))]
  assert.deepEqual(plan(once, 5), { items: [], nextDay: 10 })
  assert.deepEqual(plan(once, 10), { items: [], nextDay: 31 })
  assert.deepEqual(plan(once, 31), { items: [{ kind: 'revisit', id: 'fx-001', visit: 0, reasonVisit: null }], nextDay: null })
  // The day of an early reveal is unknown, so the gap is counted from the due day.
  const early = [visit('fx-001', 0, [...decided('r01', 0), reveal])]
  assert.deepEqual([plan(early, 30).items.length, plan(early, 31).items.length], [0, 1])
  const twice = [...once, visit('fx-001', 31, decided('r01', 31))]
  assert.deepEqual(plan(twice, 41), { items: [], nextDay: 86 })
  assert.deepEqual(planSession({ pack, visits: once, day: 99, revisitGaps: [] }), { items: [], nextDay: null })
})

test('one due revisit keeps its place, more follow only after unseen cases', () => {
  const pack = packOf(['safety', 'safety', 'history', 'followup', 'history'])
  const visits = [visit('fx-001', 0, decided('r01', 0)), visit('fx-002', 0, decided('r02', 0))]
  assert.deepEqual(brief(planSession({ pack, visits, day: 60, size: 2 })), ['transfer fx-004', 'revisit fx-001'])
  assert.deepEqual(brief(planSession({ pack, visits, day: 60, size: 1 })), ['transfer fx-004'])
  assert.deepEqual(brief(planSession({ pack, visits, day: 60, size: 9 })),
    ['transfer fx-004', 'transfer fx-003', 'revisit fx-001', 'new fx-005', 'revisit fx-002'])
})

test('invalid options are refused and extreme days stay safe', () => {
  const base = { pack: fixtures, visits: [], day: 0 }
  for (const patch of [{ size: 0 }, { size: 31 }, { size: 1.5 }, { size: '5' }, { revisitGaps: [0] }, { revisitGaps: 21 },
    { excludedIds: 'fx-001' }, { excludedIds: [null] }, { exclude: ['fx-001'] }, { day: -1 }, { pack: [] }]) {
    assert.throws(() => planSession({ ...base, ...patch }), TypeError, JSON.stringify(patch))
  }
  const last = Number.MAX_SAFE_INTEGER
  const visits = [visit('fx-001', last, decided('r01', last))]
  assert.equal(planSession({ ...base, visits, day: last }).nextDay, null)
})

// Plays planned sessions the way a caller would: UI events in, append, replay, next plan.
function play({ pack, links, seed, sessions, size }) {
  const roll = random(seed), visits = [], plans = []
  let day = 0
  for (let s = 0; s < sessions; s++) {
    const plan = planSession({ pack, links, visits, day, size })
    plans.push({ day, ...plan })
    for (const item of plan.items) {
      if (item.kind !== 'resume') visits.push(visit(item.id, day))
      const row = visits[item.visit !== null && item.kind === 'resume' ? item.visit : visits.length - 1]
      const draft = pack.find(d => d.id === row.id)
      const send = event => { row.events = append(draft, row.events, event, day) }
      const stage = () => replay(draft, row.events, day).stage
      if (stage() === 'history') {
        const asked = replay(draft, row.events, day).asked
        for (const q of draft.history) if (!asked.includes(q.id) && roll(2)) send(ask(q.id))
        if (!roll(6)) continue // Leaves the visit unfinished.
        send(examine)
      }
      const pick = list => list[roll(list.length)]
      send({ type: 'commit', action: pick(draft.actions).id, reason: pick(draft.reasons).id, confidence: pick(['low', 'medium', 'high']) })
      if (stage() === 'pending' && !roll(4)) send(reveal)
      for (const lang of ['de', 'tr', 'en']) viewFor(draft, replay(draft, row.events, day), lang)
    }
    day = plan.nextDay !== null && roll(2) ? plan.nextDay : day + 1 + roll(12)
  }
  return { visits, plans, day }
}

test('200 seeded courses keep every rule and repeat exactly', () => {
  const skills = ['history', 'morphology', 'differential', 'safety', 'followup', 'communication']
  for (let seed = 1; seed <= 200; seed++) {
    const roll = random(seed), n = 3 + roll(10)
    const pack = packOf(Array.from({ length: n }, () => skills[roll(6)]), Array.from({ length: n }, () => roll(15)))
    const links = pack.filter(() => roll(3)).map(d => ({ id: d.id, lesion: 'L' + roll(n), subject: ['hair', 'nail', null][roll(3)] }))
    const setup = { pack, links, seed, sessions: 14, size: 1 + roll(5) }
    const run = play(setup)
    assert.deepEqual(play(setup), run)
    const lesion = id => links.find(l => l.id === id)?.lesion ?? id
    for (const { items } of run.plans) {
      assert.ok(items.length <= setup.size)
      assert.equal(new Set(items.map(i => lesion(i.id))).size, items.length)
    }
    // Unseen lesions are shown once as such, and all of them are reached.
    const fresh = run.plans.flatMap(p => p.items).filter(i => ['new', 'transfer'].includes(i.kind)).map(i => lesion(i.id))
    assert.equal(new Set(fresh).size, fresh.length)
    if (run.plans.some(p => p.items.length < setup.size)) {
      assert.deepEqual(new Set(fresh), new Set(pack.map(d => lesion(d.id))))
    }
    const input = { pack, links, visits: run.visits, day: run.day }
    const total = counts(input), box = inbox(input)
    assert.equal(decisionHistory(input).length, total.decided)
    assert.equal(box.waiting.length, total.results.waiting)
    assert.equal(box.arrived.length, total.results.scheduled)
  }
})

test('a course over several sessions with the shared fixtures', () => {
  const pack = fixtures, visits = []
  const plan = day => planSession({ pack, visits, day, size: 2 })
  const see = (id, day, reason) => {
    const draft = pack.find(d => d.id === id)
    let events = append(draft, [], ask('q01'), day)
    events = append(draft, events, examine, day)
    visits.push(visit(id, day, append(draft, events, { type: 'commit', action: 'a01', reason, confidence: 'low' }, day)))
  }
  // Day 0: the stated reason of the first visit chooses the second one.
  assert.deepEqual(brief(plan(0)), ['new fx-001', 'new fx-002'])
  see('fx-001', 0, 'r02')
  assert.deepEqual(brief(plan(0)), ['transfer fx-003', 'new fx-002'])
  see('fx-003', 0, 'r01')
  assert.equal(inbox({ pack, visits, day: 1 }).waiting.length, 2)
  // Day 2: both results arrive before the open reason leads to the last unseen case.
  assert.equal(plan(0).nextDay, 2)
  assert.deepEqual(inbox({ pack, visits, day: 2, since: 0 }).arrived.map(r => r.id), ['fx-001', 'fx-003'])
  assert.deepEqual(brief(plan(2)), ['transfer fx-002'])
  see('fx-002', 2, 'r01')
  // The pack is used up until the first delayed revisit.
  assert.deepEqual(plan(4), { items: [], nextDay: 23 })
  assert.deepEqual(brief(plan(23)), ['revisit fx-001', 'revisit fx-003'])
  see('fx-001', 23, 'r01')
  assert.deepEqual(revisitPairs({ pack, visits, day: 25 })[0].rationale, ['r02', 'r01'])
  assert.deepEqual(decisionHistory({ pack, visits, day: 25 }).map(r => r.exposure), ['first', 'first', 'first', 'repeat'])
})
