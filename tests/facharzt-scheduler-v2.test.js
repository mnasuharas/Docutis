const { test, before } = require('node:test')
const assert = require('node:assert/strict')
let engine, day, quotas
const now = Date.UTC(2026, 0, 5, 18)
before(async () => {
  engine = await import('../fach/engine.mjs')
  day = engine.day
  quotas = (await import('../fach/engine/session-planner.mjs')).quotas
})
const q = (id, topic, skill = 'dx', objective = true, more = {}) =>
  engine.prepare({ id, topic, skill, level: 1, ...(objective ? { options: ['a', 'b', 'c'], a: 'a' } : {}), ...more })
let run = 0
const e = (x, result, at = now, name = 'r' + ++run) => ({ id: x.id, rev: x.rev, result, at, run: name })
const days = (x, log) => (engine.evidence(x, log, now).due - log.at(-1).at) / day

test('intervals: unaided success grows 7, 21, 45, 90 and stays at 90', () => {
  const a = q('a', 't')
  const log = []
  let at = now
  for (const expected of [7, 21, 45, 90, 90, 90]) {
    log.push(e(a, 'right', at))
    assert.equal(days(a, log), expected)
    at += expected * day
  }
})
test('intervals: self-rated recall is more cautious, 7, 14, 30', () => {
  const a = q('a', 't', 'dx', false)
  const log = []
  let at = now
  for (const expected of [7, 14, 30, 30]) {
    log.push(e(a, 'self', at))
    assert.equal(days(a, log), expected)
    at += expected * day
  }
})
test('intervals: practising every day does not stretch the schedule', () => {
  const a = q('a', 't')
  const log = Array.from({ length: 30 }, (_, i) => e(a, 'right', now + i * day))
  assert.equal(days(a, log), 21)
})
test('intervals: late reviews are not punished and a long successful pause skips one step', () => {
  const a = q('a', 't')
  assert.equal(days(a, [e(a, 'right'), e(a, 'right', now + 9 * day)]), 21)
  assert.equal(days(a, [e(a, 'right'), e(a, 'right', now + 400 * day)]), 45)
})
test('intervals: failure shortens, uncertainty stays short, recovery climbs again', () => {
  const a = q('a', 't')
  const log = [0, 7, 28].map((d) => e(a, 'right', now + d * day))
  log.push(e(a, 'wrong', now + 73 * day))
  assert.equal(days(a, log), 1)
  log.push(e(a, 'right', now + 74 * day))
  assert.equal(days(a, log), 7)
  log.push(e(a, 'right', now + 81 * day))
  assert.equal(days(a, log), 21)
  assert.equal(days(a, [e(a, 'unsure')]), 3)
})
test('intervals: contextual practice never shortens an earned interval', () => {
  const a = q('a', 't', 'dd')
  const log = [e(a, 'right'), e(a, 'right', now + 7 * day), e(a, 'hint', now + 10 * day, 'h'), e(a, 'right', now + 10 * day, 'h')]
  assert.equal(engine.evidence(a, log, now).due, now + 28 * day)
})
test('an answered question is never left overdue', () => {
  const a = q('a', 't')
  for (const result of ['right', 'wrong', 'unsure', 'self'])
    for (const help of [null, 'hint', 'reveal']) {
      const at = now + 30 * day
      const log = [e(a, 'wrong'), e(a, 'reveal', at - 60000), ...(help ? [e(a, help, at, 'z')] : []), e(a, result, at, 'z')]
      assert.equal(engine.evidence(a, log, at).ready, false, result + help)
    }
})
test('24 hours are elapsed time, on the days the clocks change too', () => {
  const zone = process.env.TZ
  process.env.TZ = 'Europe/Berlin'
  try {
    const a = q('a', 't')
    const spring = new Date(2026, 2, 28, 20).getTime()
    const next = new Date(2026, 2, 29, 20).getTime()
    assert.equal(next - spring, 23 * 3600000)
    assert.equal(engine.evidence(a, [e(a, 'right', spring), e(a, 'right', next)], next).wins, 1)
    assert.equal(engine.evidence(a, [e(a, 'right', spring), e(a, 'right', spring + day)], next).wins, 2)
    const autumn = new Date(2026, 9, 24, 20).getTime()
    assert.equal(engine.evidence(a, [e(a, 'wrong', autumn)], new Date(2026, 9, 25, 19).getTime()).ready, true)
  } finally {
    if (zone === undefined) delete process.env.TZ
    else process.env.TZ = zone
  }
})
test('review urgency separates upcoming, due, overdue and corrective', () => {
  const a = q('a', 't')
  const at = (d, result = 'right') => engine.evidence(a, [e(a, result)], now + d * day).reviewUrgency
  assert.deepEqual([at(1), at(7), at(11), at(1, 'wrong')], ['upcoming', 'due', 'overdue', 'corrective'])
  assert.equal(engine.evidence(a, [], now).reviewUrgency, 'none')
})

const topics = Array.from({ length: 12 }, (_, i) => ({ id: 't' + i, priority: 1 + (i % 3) }))
const skills = ['dx', 'tx', 'dd', 'follow']
const bank = () => topics.flatMap((t) => skills.map((s, i) => q(t.id + s, t.id, s, i % 2 === 0)))
const look = (items, log, at) => engine.overview(topics, items, log, at)
test('quotas follow the targets and always fill the session', () => {
  assert.deepEqual(quotas(20), { review: 8, new: 7, consolidation: 5, early: 0 })
  for (let n = 0; n < 40; n++) assert.equal(Object.values(quotas(n)).reduce((a, b) => a + b, 0), n)
})
test('planning is deterministic, unique and leaves its input unchanged', () => {
  const items = bank()
  const view = look(items, items.slice(0, 20).map((x, i) => e(x, i % 3 ? 'self' : 'wrong')), now + 8 * day)
  const copy = JSON.stringify(view)
  const a = engine.plan(view, 15), b = engine.plan(view, 15)
  assert.deepEqual(a, b)
  assert.equal(JSON.stringify(view), copy)
  assert.equal(new Set(a.map((r) => r.id)).size, 15)
})
test('mixed sessions combine review with new material and avoid repeating a topic', () => {
  const items = bank()
  const view = look(items, items.slice(0, 24).map((x) => e(x, x.options ? 'right' : 'self')), now + 8 * day)
  const out = engine.plan(view, 15)
  const kinds = out.map((r) => r.bucket)
  assert.ok(kinds.filter((k) => k === 'review').length >= 6)
  assert.ok(kinds.filter((k) => k === 'new').length >= 2)
  assert.ok(out.every((r, i) => !i || r.topic !== out[i - 1].topic))
  assert.ok(new Set(out.map((r) => r.skill)).size >= 3)
  assert.equal(out[0].bucket, 'review')
  assert.ok(out.every((r) => r.reasons.length))
})
test('new core topics still appear behind a large backlog, and the oldest review is always served', () => {
  const items = bank()
  const done = items.filter((x) => !['t0', 't1'].includes(x.topic))
  const log = done.map((x, i) => e(x, 'wrong', now + i * 3600000))
  const out = engine.plan(look(items, log, now + 90 * day), 7)
  assert.ok(out.some((r) => r.reasons.includes('core_topic_unseen')))
  assert.ok(out.some((r) => r.id === done[0].id))
})
test('one topic cannot fill a mixed session while other subjects have questions', () => {
  const heavy = Array.from({ length: 12 }, (_, i) => q('h' + i, 't0', 's' + i))
  const items = [...heavy, ...bank().filter((x) => x.topic !== 't0')]
  const log = heavy.map((x) => e(x, 'wrong'))
  const out = engine.plan(look(items, log, now + 9 * day), 7)
  assert.equal(out.filter((r) => r.topic === 't0').length, 2)
  assert.equal(engine.plan(look(items, log, now + 9 * day), 20, (r) => r.ready).length, 12)
})
test('a recent error outranks a routine review', () => {
  const items = [q('a', 't0'), q('b', 't3')]
  const view = look(items, [e(items[0], 'right', now), e(items[1], 'wrong', now + 6 * day)], now + 7 * day)
  assert.deepEqual(engine.plan(view, 1).map((r) => [r.id, r.reasons[0]]), [['b', 'recent_error']])
})
test('a partly practised core topic makes room for other subjects', () => {
  const items = [...skills.map((s) => q('core' + s, 't0', s)), q('other', 't1')]
  const log = items.slice(0, 3).map((x) => e(x, 'right'))
  const out = engine.plan(look(items, log, now + 2 * day), 1)
  assert.equal(out[0].id, 'other')
})
test('filters are exact: review only, topic only, competency only, gaps only, objective only', () => {
  const items = bank()
  const view = look(items, items.slice(0, 20).map((x, i) => e(x, i % 4 ? 'self' : 'wrong')), now + 2 * day)
  for (const test of [(r) => r.ready, (r) => r.gap, (r) => r.options, (r) => r.skill === 'tx']) {
    const eligible = view.flatMap((t) => t.rows).filter(test).length
    const out = engine.plan(view, 500, test)
    assert.equal(out.length, eligible)
    assert.ok(out.every(test))
  }
  const single = engine.plan([view[4]])
  assert.equal(single.length, 4)
  assert.ok(single.every((r) => r.topic === 't4'))
})
test('too little material returns fewer questions', () => {
  const view = look([q('a', 't0')], [], now)
  assert.equal(engine.plan(view, 20).length, 1)
  assert.deepEqual(engine.plan(view, 20, () => false), [])
  assert.deepEqual(engine.plan(view, 0), [])
  assert.deepEqual(engine.plan([], 5), [])
})
test('one lesion appears once per session', () => {
  const items = [q('a', 't0', 'dx', true, { lesion: 'L' }), q('b', 't1', 'dx', true, { lesion: 'L' }), q('c', 't2')]
  assert.equal(engine.plan(look(items, [], now), 3).length, 2)
})
test('questions answered in the last day come last', () => {
  const items = bank()
  const view = look(items, items.slice(0, 40).map((x) => e(x, 'wrong')), now + 3600000)
  assert.ok(engine.plan(view, 8).every((r) => !r.count))
  assert.equal(engine.plan(view, 48).length, 48)
})
test('the target mix can be changed without changing the default call', () => {
  const items = bank()
  const view = look(items, items.slice(0, 24).map((x) => e(x, 'self')), now + 8 * day)
  const out = engine.plan(view, 10, undefined, { mix: { new: 1 } })
  assert.ok(out.every((r) => r.bucket === 'new'))
})
