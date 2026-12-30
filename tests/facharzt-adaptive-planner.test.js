const { test, before } = require('node:test')
const assert = require('node:assert/strict')

let engine, day, adaptivePlan, places, pressure, confidenceSignals, alternative, followUp, buildExam, topics, questions
const now = Date.UTC(2026, 0, 5, 18)
before(async () => {
  engine = await import('../fach/engine.mjs')
  day = engine.day
  ;({ adaptivePlan, places, pressure } = await import('../fach/adaptive/planner.mjs'))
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
test('places add up to the session length for every mix', () => {
  for (let n = 0; n < 41; n++)
    for (const mix of [{ remediation: 0.25, retention: 0.35, transfer: 0.15, exploration: 0.25 }, { remediation: 0.7, retention: 0.3 }])
      assert.equal(Object.values(places(n, mix)).reduce((a, b) => a + b, 0), n)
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
  assert.equal(followUp(a, [a], queue('a'), 0).reason, 'delayed_only')
  assert.equal(followUp(a, [a], queue('a', 'x'), 0).question, null)
  assert.equal(followUp(a, [a], queue('a', 'x', 'y'), 0).question.id, 'a')
  assert.equal(followUp(a, [a], queue('a', 'x', 'y', 'a', 'z', 'z2'), 0).reason, 'already_repeated')
  const b = q('b', 't', 'tx')
  assert.equal(followUp(a, [a, b], queue('a'), 0).question.id, 'b')
  assert.equal(followUp(a, [a, b], queue('a', 'x', 'y'), 0, { paused: true }).question.id, 'a')
})
test('rehearsal after an error earns nothing, only the delayed answer clears it', () => {
  const [a, b] = [q('a', 't'), q('b', 't')]
  const log = [e(a, 'wrong'), e(b, 'right', now + 60000), e(a, 'right', now + 120000)]
  assert.equal(engine.evidence(a, log, now + 180000).unresolvedError, true)
  assert.equal(engine.evidence(a, [...log, e(a, 'right', now + 2 * day)], now + 2 * day).unresolvedError, false)
})
test('a long queue keeps the longest waiting reviews and still meets unmet topics', () => {
  const old = Array.from({ length: 80 }, (_, i) => q('o' + i, 'o' + i))
  const fresh = Array.from({ length: 10 }, (_, i) => q('n' + i, 'n' + i))
  const log = old.map((x, i) => e(x, 'right', now - (100 + i) * day))
  const r = adaptivePlan(view([...old, ...fresh].map((x) => x.topic), [...old, ...fresh], log), 15, { now })
  assert.equal(r.diagnostics.load, 'heavy')
  assert.ok(ids(r).includes('o79'))
  assert.ok(r.diagnostics.taken.exploration >= 1 && r.diagnostics.taken.exploration <= 3)
  assert.deepEqual([pressure(10, 10), pressure(11, 10), pressure(31, 10)], ['none', 'crowded', 'heavy'])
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
