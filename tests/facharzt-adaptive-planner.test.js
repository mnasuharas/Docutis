const { test, before } = require('node:test')
const assert = require('node:assert/strict')

let engine, day, adaptivePlan, intake, rhythm, confidenceSignals, alternative, followUp, buildExam, topics, questions
const now = Date.UTC(2026, 0, 5, 18)
before(async () => {
  engine = await import('../fach/engine.mjs')
  day = engine.day
  ;({ adaptivePlan, intake, rhythm } = await import('../fach/adaptive/planner.mjs'))
  ;({ confidenceSignals } = await import('../fach/adaptive/signals.mjs'))
  ;({ alternative, followUp } = await import('../fach/adaptive/transfer.mjs'))
  ;({ buildExam } = await import('../fach/exam-engine.mjs'))
  ;({ topics } = await import('../fach/curriculum.mjs'))
  ;({ questions } = await import('../fach/data.mjs'))
})
const q = (id, topic, skill = 'dx', more = {}) => engine.prepare({ id, topic, skill, level: 1, options: [['a'], ['b']], a: ['a'], ...more })
let run = 0
const e = (x, result, at = now, name = 'r' + ++run) => ({ id: x.id, rev: x.rev, result, at, run: name })
const subjects = (...ids) => ids.map((id) => ({ id, priority: 1, group: id }))
const view = (ids, items, log, at = now) => engine.overview(subjects(...ids), items, log, at)
const exam = (items, endedAt, runId = 'x') => ({ runId, endedAt, items: items.map(([x, status, confidence]) => ({ id: x.id, rev: x.rev, status, confidence })) })
const ids = (r) => r.questions.map((x) => x.id)
const freeze = (o) => {
  if (o && typeof o === 'object' && !Object.isFrozen(o)) {
    Object.freeze(o)
    Object.values(o).forEach(freeze)
  }
  return o
}

test('same input, same session, and no input is changed', () => {
  const log = questions.slice(0, 200).map((x, i) => e(x, i % 3 ? (x.options ? 'right' : 'self') : 'wrong', now - ((i % 20) + 1) * day))
  const all = freeze(engine.overview(topics, questions, log, now))
  const history = freeze([exam(questions.slice(0, 10).map((x) => [x, 'wrong', 'high']), now - day)])
  const a = adaptivePlan(all, 15, { history, now })
  assert.deepEqual(a, adaptivePlan(all, 15, { history, now }))
  assert.equal(new Set(ids(a)).size, 15)
  for (const x of a.questions) {
    assert.ok(x.reasons.length, x.id)
    assert.ok(questions.some((y) => y.id === x.id && y.rev === x.rev))
  }
})
test('empty, tiny and invalid requests stay safe', () => {
  assert.deepEqual(adaptivePlan([], 10).questions, [])
  assert.deepEqual(adaptivePlan([], 10).diagnostics.shortages, ['questions'])
  const all = view(['t'], [q('a', 't')], [])
  assert.deepEqual(ids(adaptivePlan(all, 10)), ['a'])
  for (const n of [0, -3, NaN]) assert.equal(adaptivePlan(all, n).questions.length, 0)
})
test('a new learner meets a different topic with every question', () => {
  const r = adaptivePlan(engine.overview(topics, questions, [], now), 15, { now })
  assert.equal(new Set(r.questions.map((x) => x.topic)).size, 15)
  assert.ok(r.questions.every((x) => x.lane === 'exploration' && x.reasons.includes('unseen_topic') && x.basis.limited))
})
test('intake falls smoothly as reviews fill the coming days, and is zero when they are full', () => {
  const items = Array.from({ length: 120 }, (_, i) => q('i' + i, 'i' + i))
  // The last question of each day keeps a daily rhythm. It is not due within eight days.
  const daily = Array.from({ length: 14 }, (_, i) => q('d' + i, 'd' + i))
  const log = daily.flatMap((x, i) => [e(x, 'right', now - (60 + i) * day), e(x, 'right', now - (i + 0.5) * day)])
  const all = [...items, ...daily]
  const places = (n) => intake(view(all.map((x) => x.topic), all, [...log, ...items.slice(0, n).map((x) => e(x, 'right', now - 8 * day))]), 10, now).places
  const list = [0, 20, 40, 60, 80, 120].map(places)
  assert.deepEqual(list.map((x) => Math.round(x * 10) / 10), list.map((x, i) => Math.round((list[0] - [0, 20, 40, 60, 80, 120][i] / 8) * 10) / 10).map((x) => Math.max(0, x)))
  assert.equal(list.at(-1), 0)
})
test('v4.1: learners who study less often get fewer new questions for the same queue', () => {
  const items = Array.from({ length: 40 }, (_, i) => q('m' + i, 'm' + i))
  const plan = (gap) => {
    const log = items.map((x, i) => e(x, 'right', now - (0.5 + (i % (14 / gap)) * gap) * day))
    const all = view(items.map((x) => x.topic), items, log)
    return [rhythm(all, now), intake(all, 10, now)]
  }
  const [[often, a], [rarely, b]] = [plan(1), plan(7)]
  assert.equal(often, 1)
  assert.ok(rarely <= 0.25)
  assert.ok(b.places < a.places)
  assert.equal(rhythm(view(['m0'], [items[0]], []), now), 1)
  assert.equal(rhythm(view(['m0'], [items[0]], [e(items[0], 'right', now - 200 * day)]), now), 1)
})
test('v4.1: first contact with a topic never gives way to a related question', () => {
  const [a, b, y] = [q('a', 't', 'tx'), q('b', 't', 'tx'), q('y', 'y')]
  const r = followUp(a, view(['t', 'y'], [a, b, y], []), [{ id: 'a' }, { id: 'y' }], 0, { planned: 2 })
  assert.equal(r.swap, null)
})
test('one error is no weak competency, three unaided answers with repeated errors are', () => {
  const [a, b, c] = [q('a', 't'), q('b', 't'), q('c', 'u')]
  const reasons = (log) => adaptivePlan(view(['t', 'u'], [a, b, c], log), 3, { now }).questions.find((x) => x.id === 'a').reasons
  assert.ok(!reasons([e(a, 'wrong', now - 2 * day)]).includes('weak_competency'))
  assert.ok(!reasons([e(a, 'wrong', now - 4 * day), e(b, 'wrong', now - 2 * day)]).includes('weak_competency'))
  const many = reasons([e(a, 'wrong', now - 4 * day), e(b, 'wrong', now - 3 * day), e(a, 'wrong', now - 2 * day)])
  assert.ok(many.includes('weak_competency') && many.includes('repeated_error'))
})
test('confident errors come before other errors and end with an independent success', () => {
  const items = ['a', 'b', 'c'].map((id) => q(id, id))
  const log = items.map((x) => e(x, 'wrong', now - 2 * day))
  const history = [exam([[items[2], 'wrong', 'high'], [items[1], 'wrong', 'low']], now - 2 * day)]
  const first = (l) => adaptivePlan(view(['a', 'b', 'c'], items, l), 3, { history, now }).questions[0]
  assert.equal(first(log).id, 'c')
  assert.ok(first(log).reasons.includes('confident_error'))
  const later = [...log, e(items[2], 'right', now - day)]
  assert.equal(confidenceSignals(view(['a', 'b', 'c'], items, later), history, now).size, 0)
})
test('confidence never changes evidence, due dates or lanes', () => {
  const [a, b] = [q('a', 't'), q('b', 'u')]
  const all = view(['t', 'u'], [a, b], [e(a, 'right', now - 3 * day), e(b, 'right', now - 3 * day)])
  const pick = (c) => adaptivePlan(all, 2, { history: [exam([[a, 'right', c]], now - 3 * day)], now }).questions
  const plain = ({ id, due, wins, evidenceLevel, lane }) => ({ id, due, wins, evidenceLevel, lane })
  const sorted = (list) => list.map(plain).sort((x, y) => (x.id < y.id ? -1 : 1))
  assert.deepEqual(sorted(pick('low')), sorted(pick('high')))
  assert.ok(pick('low').find((x) => x.id === 'a').reasons.includes('fragile_correct'))
})
test('unanswered, revised, removed, future and broken exam entries give no signal', () => {
  const a = q('a', 't')
  const all = view(['t'], [a], [e(a, 'wrong', now - 2 * day)])
  const signals = (history) => confidenceSignals(all, history, now).size
  assert.equal(signals([exam([[a, 'wrong', 'high']], now - 2 * day)]), 1)
  assert.equal(signals([exam([[a, 'open', 'high']], now - 2 * day)]), 0)
  assert.equal(signals([exam([[{ ...a, rev: 'old' }, 'wrong', 'high']], now - 2 * day)]), 0)
  assert.equal(signals([exam([[{ id: 'gone', rev: '1' }, 'wrong', 'high']], now - 2 * day)]), 0)
  assert.equal(signals([exam([[a, 'wrong', 'high']], now + 2 * day)]), 0)
  for (const bad of [null, undefined, {}, [null, {}, { endedAt: now, items: [null, {}] }, { endedAt: 'x', items: [] }]]) assert.equal(signals(bad), 0)
})
test('24 hours: a missed question waits, then returns', () => {
  const [a, b] = [q('a', 't'), q('b', 'u')]
  const at = (ms) => adaptivePlan(view(['t', 'u'], [a, b], [e(a, 'wrong')], now + ms), 1, { now: now + ms }).questions[0]
  assert.equal(at(day - 1).id, 'b')
  assert.equal(at(day).id, 'a')
  const only = adaptivePlan(view(['t'], [a], [e(a, 'wrong')], now + 60000), 5, { now: now + 60000 })
  assert.deepEqual(only.questions[0].reasons.slice(0, 1), ['same_day_rehearsal'])
  assert.ok(only.diagnostics.shortages.includes('questions_outside_24_hours'))
})
test('an attempt dated in the future does not break planning', () => {
  const [a, b] = [q('a', 't'), q('b', 'u')]
  const r = adaptivePlan(view(['t', 'u'], [a, b], [e(a, 'right', now + 400 * day)]), 2, { now })
  assert.deepEqual(ids(r), ['b', 'a'])
})
test('after an error the plan offers an unseen question on the same competency, never a differential', () => {
  const [a, b, c, d] = [q('a', 't', 'tx'), q('b', 't', 'tx'), q('c', 'u', 'dd'), q('d', 'u', 'dd')]
  const fill = Array.from({ length: 12 }, (_, i) => q('f' + i, 'f' + i))
  const names = ['t', 'u', ...fill.map((x) => x.topic)]
  const r = adaptivePlan(view(names, [a, b, c, d, ...fill], [e(a, 'wrong', now - 3600000), e(c, 'wrong', now - 3600000)]), 7, { now })
  const transfer = r.questions.filter((x) => x.lane === 'transfer')
  assert.deepEqual(transfer.map((x) => x.id), ['b'])
  assert.deepEqual(transfer[0].reasons.slice(0, 2), ['transfer', 'after_unresolved_error'])
  assert.ok(!ids(r).includes('a'))
})
test('alternatives share topic and competency, and their absence is explained', () => {
  const a = q('a', 't', 'tx', { level: 2 })
  const rows = [a, q('far', 't', 'tx', { level: 3 }), q('near', 't', 'tx', { level: 2 }), q('other', 't', 'red')]
  assert.equal(alternative(a, rows).question.id, 'near')
  assert.equal(alternative(a, rows, new Set(['near'])).question.id, 'far')
  assert.deepEqual(alternative(a, rows.map((r) => ({ ...r, seen: true }))), { question: null, reason: 'all_seen' })
  assert.deepEqual(alternative(a, [a, rows[3]]), { question: null, reason: 'no_other_question' })
  assert.deepEqual(alternative(q('x', 't', 'dd'), [q('y', 't', 'dd')]), { question: null, reason: 'topic_visible' })
  assert.equal(alternative({ ...a, lesion: 'l' }, [{ ...rows[2], lesion: 'l' }]).question, null)
  assert.equal(alternative(a, [{ ...rows[2], options: undefined }]).question, null)
})
test('a missed question never returns at once and at most once per session', () => {
  const a = q('a', 't', 'tx')
  const queue = (...list) => list.map((id) => ({ id }))
  const t = (...rows) => [{ id: 't', rows }]
  assert.equal(followUp(a, t(a), queue('a'), 0).reason, 'delayed_only')
  assert.equal(followUp(a, t(a), queue('a', 'x'), 0).question, null)
  assert.equal(followUp(a, t(a), queue('a', 'x', 'y'), 0).question.id, 'a')
  assert.equal(followUp(a, t(a), queue('a', 'x', 'y', 'a', 'z', 'z2'), 0).reason, 'already_repeated')
  const b = q('b', 't', 'tx')
  assert.equal(followUp(a, t(a, b), queue('a'), 0).question.id, 'b')
})
test('rehearsal after an error earns nothing, only the delayed answer clears it', () => {
  const [a, b] = [q('a', 't'), q('b', 't')]
  const log = [e(a, 'wrong'), e(b, 'right', now + 60000), e(a, 'right', now + 120000)]
  assert.equal(engine.evidence(a, log, now + 180000).unresolvedError, true)
  assert.equal(engine.evidence(a, [...log, e(a, 'right', now + 2 * day)], now + 2 * day).unresolvedError, false)
})
test('a long queue keeps the longest waiting reviews and still meets unmet topics', () => {
  const old = Array.from({ length: 130 }, (_, i) => q('o' + i, 'o' + i))
  const fresh = Array.from({ length: 10 }, (_, i) => q('n' + i, 'n' + i))
  const log = old.map((x, i) => e(x, 'right', now - (100 + i) * day))
  const r = adaptivePlan(view([...old, ...fresh].map((x) => x.topic), [...old, ...fresh], log), 15, { now })
  assert.ok(r.diagnostics.load > 1)
  assert.ok(ids(r).includes('o129'))
  assert.ok(r.diagnostics.taken.exploration >= 1 && r.diagnostics.taken.exploration <= 3)
})
test('one topic and one lesion cannot fill a session', () => {
  const big = Array.from({ length: 30 }, (_, i) => q('b' + i, 'big', 's' + i))
  const rest = Array.from({ length: 20 }, (_, i) => q('r' + i, 'r' + i))
  const log = big.map((x) => e(x, 'wrong', now - 2 * day))
  const r = adaptivePlan(view(['big', ...rest.map((x) => x.topic)], [...big, ...rest], log), 10, { now })
  assert.ok(r.questions.filter((x) => x.topic === 'big').length <= 2)
  const pair = [q('p1', 't', 'dx', { lesion: 'l' }), q('p2', 't', 'tx', { lesion: 'l' })]
  assert.equal(adaptivePlan(view(['t'], pair, []), 5, { now }).questions.length, 1)
})
test('the standard exam ignores everything the adaptive planner reads', () => {
  const log = questions.filter((x) => x.options).slice(0, 80).map((x) => e(x, 'wrong', now - 3 * day))
  const pick = (events) => buildExam(engine.overview(topics, questions, events, now), 20, { seed: 's' }).questions.map((x) => x.id)
  assert.deepEqual(pick(log), pick([]))
})
test('progress saved before this version is planned without migration', () => {
  const store = new Map([[engine.key, JSON.stringify({ version: 1, events: [e(questions[0], questions[0].options ? 'wrong' : 'unsure', now - 5 * day)], session: null })]])
  const storage = { getItem: (k) => store.get(k) ?? null, setItem: (k, v) => store.set(k, v) }
  const saved = store.get(engine.key)
  const db = engine.repository(storage, new Map(questions.map((x) => [x.id, x])), { now: () => now })
  const r = adaptivePlan(engine.overview(topics, questions, db.data.events, now), 7, { now })
  assert.equal(r.questions[0].id, questions[0].id)
  assert.equal(store.get(engine.key), saved)
})

test('v4.1: every waiting error gets its turn in one-question sessions', () => {
  const items = Array.from({ length: 12 }, (_, i) => q('s' + i, 's' + i))
  const names = items.map((x) => x.topic)
  // Repeated failure on some, one old error on the others.
  const log = items.flatMap((x, i) => (i < 6 ? [e(x, 'wrong', now - 30 * day), e(x, 'wrong', now - 3 * day)] : [e(x, 'wrong', now - 25 * day)]))
  const met = new Set()
  for (let d = 0; d < 40; d++) {
    const at = now + d * day
    const [x] = adaptivePlan(view(names, items, log, at), 1, { now: at }).questions
    met.add(x.id)
    log.push(e(items.find((y) => y.id === x.id), 'wrong', at))
  }
  assert.equal(met.size, 12)
})
test('v4.1: many confident errors cannot push out the longest waiting review', () => {
  const items = Array.from({ length: 60 }, (_, i) => q('c' + i, 'c' + i))
  const log = items.map((x, i) => (i === 59 ? e(x, 'right', now - 200 * day) : e(x, 'wrong', now - 3 * day)))
  const history = [exam(items.slice(0, 50).map((x) => [x, 'wrong', 'high']), now - 3 * day)]
  const r = adaptivePlan(view(items.map((x) => x.topic), items, log), 15, { history, now })
  assert.ok(ids(r).includes('c59'))
  assert.ok(r.questions.filter((x) => x.reasons.includes('confident_error')).length >= 9)
})
test('v4.1: with full days, later new questions come one at a time after a pause', () => {
  const items = Array.from({ length: 100 }, (_, i) => q('p' + i, 'p' + (i >> 1), i % 2 ? 'tx' : 'dx'))
  const names = [...new Set(items.map((x) => x.topic))]
  const plan = (last) => {
    const log = items.filter((_, i) => i % 2 === 0).map((x, i) => e(x, 'right', now - (i ? 40 : last) * day))
    return adaptivePlan(view(names, items, log), 7, { now })
  }
  assert.equal(plan(1).diagnostics.target.exploration, 0)
  assert.equal(plan(4).diagnostics.target.exploration, 1)
})
test('v4.1: a competency never met comes before a second question on a known one', () => {
  const [a, b, c] = [q('a', 't', 'dd'), q('b', 't', 'dd'), q('c', 't', 'tx', { level: 3 })]
  const r = adaptivePlan(view(['t'], [a, b, c], [e(a, 'right', now - 2 * day)]), 1, { now })
  assert.equal(r.questions[0].id, 'c')
})
test('v4.1: in a daily session the related question replaces a later unseen one', () => {
  const [a, b, x, y] = [q('a', 't', 'tx'), q('b', 't', 'tx'), q('x', 'x'), q('y', 'y')]
  const y2 = q('y2', 'y', 'tx')
  const all = view(['t', 'x', 'y'], [a, b, x, y, y2], [e(x, 'right', now - 9 * day), e(y2, 'right', now - 9 * day)])
  const queue = freeze(['a', 'y', 'x'].map((id) => ({ id })))
  const r = followUp(a, all, queue, 0, { planned: 3 })
  assert.deepEqual([r.swap.index, r.swap.question.id, r.question.id], [1, 'b', 'a'])
  // Neither a review nor the pending repeat of a missed question gives way.
  assert.equal(followUp(a, all, [{ id: 'a' }, { id: 'x' }, { id: 'x' }], 0, { planned: 3 }).swap, null)
  assert.equal(followUp(a, all, ['y', 'a', 'x', 'x', 'y'].map((id) => ({ id })), 1, { planned: 3 }).swap, null)
})
test('v4.1: errors cannot stretch a session without end', () => {
  const items = Array.from({ length: 80 }, (_, i) => q('w' + i, 'w' + i))
  const all = view(items.map((x) => x.topic), items, items.map((x) => e(x, 'wrong', now - 3 * day)))
  const queue = adaptivePlan(all, 7, { now }).questions.map(({ id }) => ({ id }))
  const reasons = []
  for (let i = 0; i < queue.length; i++) {
    const r = followUp(items.find((x) => x.id === queue[i].id), all, queue, i, { planned: 7 })
    reasons.push(r.reason)
    if (r.question) queue.push({ id: r.question.id })
    assert.notEqual(queue[i].id, queue[i + 1]?.id)
  }
  assert.ok(queue.length <= 14)
  assert.equal(reasons.filter((x) => x === 'repeat_after_others').length, 2)
  assert.ok(reasons.includes('waiting_review') && reasons.includes('extra_question'))
})
test('v4.1: without a long queue every missed question is still repeated', () => {
  const items = Array.from({ length: 7 }, (_, i) => q('k' + i, 'k' + i))
  const all = view(items.map((x) => x.topic), items, [])
  const queue = items.map(({ id }) => ({ id }))
  for (let i = 0; i < 7; i++) queue.push({ id: followUp(items[i], all, queue, i, { planned: 7 }).question.id })
  assert.deepEqual(queue.slice(7).map((x) => x.id), items.map((x) => x.id))
})
test('v4.1: long inactivity and a large backlog keep plans valid', () => {
  const log = questions.map((x, i) => e(x, i % 4 ? (x.options ? 'right' : 'self') : 'wrong', now - 400 * day))
  const all = engine.overview(topics, questions, log, now)
  for (const size of [1, 2, 3, 7, 30]) {
    const r = adaptivePlan(all, size, { now })
    assert.equal(new Set(ids(r)).size, size)
    assert.ok(r.questions.every((x) => ['remediation', 'retention'].includes(x.lane)))
  }
})
test('v4.1: the planned length survives a reload and nonsense is dropped', () => {
  const bank = new Map(questions.map((x) => [x.id, x]))
  const queue = questions.slice(0, 3).map(({ id, rev }) => ({ id, rev }))
  const load = (session) => engine.parse(JSON.stringify({ version: 2, events: [], session: { run: 'r', index: 0, queue, ...session } }), bank).session
  assert.equal(load({ mode: 'daily', planned: 2 }).planned, 2)
  for (const planned of [undefined, 0, 9, 1.5, '2']) assert.ok(!('planned' in load({ mode: 'daily', planned })))
  assert.ok(!('planned' in load({ mode: 'topic', planned: 2 })))
})
test('v4.1: unseen related questions are not left behind when nothing else is unseen', () => {
  const pairs = Array.from({ length: 60 }, (_, i) => [q('g' + i, 'g' + i, 'tx'), q('h' + i, 'g' + i, 'tx')])
  const items = pairs.flat()
  const names = pairs.map(([x]) => x.topic)
  const log = pairs.map(([x]) => e(x, 'wrong', now - 5 * day))
  const r = adaptivePlan(view(names, items, log), 7, { now })
  assert.equal(r.diagnostics.available.exploration, 0)
  assert.equal(r.questions.filter((x) => x.lane === 'transfer').length, 1)
})
