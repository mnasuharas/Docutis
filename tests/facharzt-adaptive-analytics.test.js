const { test, before } = require('node:test')
const assert = require('node:assert/strict')
let a, coach, engine, bench, day, duration, topics, questions, bankAll
const now = Date.UTC(2026, 0, 5, 18)
before(async () => {
  a = await import('../fach/adaptive/analytics.mjs')
  coach = await import('../fach/exam-coach.mjs')
  engine = await import('../fach/engine.mjs')
  bench = await import('../scripts/facharzt-adaptive-benchmark.mjs')
  ;({ duration } = await import('../fach/exam-engine.mjs'))
  ;({ topics } = await import('../fach/curriculum.mjs'))
  ;({ questions, bank: bankAll } = await import('../fach/data.mjs'))
  day = engine.day
})
const q = (id, topic = 't', skill = 'tx') => ({ id, rev: '1', topic, skill, level: 1, options: [['a'], ['b']], a: ['a'] })
const e = (id, result, d, run) => ({ id, rev: '1', result, at: now - 100 * day + d * day, run: run || 'r' + d })
const item = (id, status, confidence = null, rev = '1') => ({ id, rev, status, confidence, pick: status === 'open' ? null : 0, flagged: false, elapsedMs: 0 })
const exam = (runId, d, items, more = {}) => ({ runId, mode: 'exam', blueprint: 1, startedAt: 1, endedAt: now - 100 * day + d * day, duration: 1000, items,
  score: { right: items.filter((x) => x?.status === 'right').length, open: items.filter((x) => x?.status === 'open').length, total: items.length }, ...more })

test('accuracy by confidence keeps denominators and leaves unanswered questions out', () => {
  const history = [exam('a', 1, [item('1', 'wrong', 'high'), item('2', 'right', 'high'), item('3', 'open', 'high'), item('4', 'right', 'low'), item('5', 'wrong')])]
  const r = a.accuracyByConfidence(history, now)
  assert.deepEqual(r.high, { n: 1, of: 2, share: 0.5, limited: true })
  assert.deepEqual(r.medium, { n: 0, of: 0, share: null, limited: true })
  assert.equal(r.notStated.of, 1)
  assert.deepEqual(a.confidentErrors(history, now), { n: 1, of: 2, share: 0.5, limited: true })
})
test('recurrent errors need two questions or two days', () => {
  const bank = new Map(['1', '2'].map((id) => [id, q(id)]))
  const n = (events) => a.recurrentErrors(events, bank, now).length
  assert.equal(n([e('1', 'wrong', 1)]), 0)
  assert.equal(n([e('1', 'wrong', 1), e('1', 'wrong', 1.5)]), 0)
  assert.equal(n([e('1', 'wrong', 1), e('1', 'unsure', 3)]), 0)
  assert.equal(n([e('1', 'wrong', 1), e('1', 'wrong', 2)]), 1)
  assert.deepEqual(a.recurrentErrors([e('1', 'wrong', 1), e('2', 'wrong', 1.1), e('1', 'right', 9)], bank, now)[0],
    { topic: 't', skill: 'tx', errors: 2, answered: 3, questions: 2, last: now - 98.9 * day })
})
test('first answers, delayed repeats and retention are counted apart', () => {
  const bank = new Map([['1', q('1')], ['2', q('2')]])
  const events = [e('1', 'right', 1), e('1', 'right', 1.5), e('1', 'right', 9), e('1', 'wrong', 50), e('2', 'unsure', 1), { ...e('2', 'hint', 5), run: 'h' }, { ...e('2', 'right', 5), run: 'h' }]
  const r = a.firstVersusRepeat(events, bank, now)
  assert.deepEqual([r.first.n, r.first.of, r.first.unsure, r.repeat.n, r.repeat.of, r.within24Hours], [1, 1, 1, 1, 2, 1])
  const d = a.delayedRetention(events, bank, now)
  assert.deepEqual([d.days1to7.of, d.days7to30.n, d.days7to30.of, d.days30plus.n, d.days30plus.of], [0, 1, 1, 0, 1])
})
test('only comparable exams form a trend', () => {
  const ten = (right) => Array.from({ length: 10 }, (_, i) => item(String(i), i < right ? 'right' : 'wrong'))
  const history = [exam('c', 9, ten(8)), exam('b', 5, ten(5), { mode: 'training' }), exam('a', 1, ten(6)), exam('old', 2, ten(1), { blueprint: null })]
  const trends = a.examTrends(history, now)
  assert.equal(trends.length, 1)
  assert.deepEqual(trends[0].exams.map((x) => x.runId), ['a', 'c'])
  assert.equal(trends[0].firstToLast.rightChange, 2)
  assert.equal(trends[0].limited, true)
})
test('time pressure needs an expired clock and open questions', () => {
  const items = [item('1', 'right'), item('2', 'open')]
  const history = [exam('a', 1, items, { duration: duration(2) }), exam('b', 2, items), exam('c', 3, [item('1', 'right')], { duration: duration(1) })]
  assert.deepEqual(a.timePressure(history, now), { exams: 3, expired: 1, openInExpired: 1 })
})
test('revised, removed, future and corrupt records are counted, not interpreted, and inputs stay unchanged', () => {
  const bank = new Map([['1', q('1')]])
  const events = [e('1', 'right', 1), { ...e('1', 'wrong', 2), rev: 'old' }, e('gone', 'wrong', 2), e('1', 'wrong', 300), null, {}, { id: '1', at: NaN }]
  const history = [exam('a', 1, [item('1', 'right', 'high', 'old'), null]), null, { items: 4 }, exam('future', 400, [item('1', 'wrong', 'high')])]
  const copy = JSON.stringify({ events, history })
  const r = a.analyse({ history, events, bank, now })
  assert.deepEqual(r.limitations, { exams: 1, examsLeftOut: 3, invalidEvents: 4, revisedOrRemoved: 2, confidenceOnlyFromExams: true })
  assert.deepEqual(r.coverage, { questions: { n: 1, of: 1 }, competencies: { n: 1, of: 1 }, answeredUnaided: { n: 1, of: 1 } })
  assert.equal(r.accuracyByConfidence.high.n, 1)
  assert.equal(JSON.stringify({ events, history }), copy)
  const empty = a.analyse({ bank: bankAll, now })
  assert.equal(empty.coverage.questions.of, questions.length)
  assert.equal(empty.firstVersusRepeat.first.share, null)
  assert.doesNotMatch(JSON.stringify(empty), /NaN|Infinity/)
})

const tr = (s) => ['de', 'tr', 'en'].map((l) => l + s)
const row = (id, more) => ({ id, rev: '1', skill: 'tx', options: [tr('A'), tr('B')], a: tr('A'), topic: 'x', count: 1, lastMeaningfulAttempt: 100, due: 200, ...more })
test('the coach separates time pressure, patterns, single errors and missing alternatives', () => {
  const skills = (weakness, independentAttempts) => [{ skill: 'tx', weakness, independentAttempts }]
  const topic = (id, rows, s) => ({ id, name: tr(id), rows, skills: s })
  const all = [
    topic('single', [row('1'), row('1b', { count: 0, seen: false, topic: 'x' })], skills('single_error', 1)),
    topic('pattern', [row('2')], skills('repeated_errors', 4)),
    topic('time', [row('3', { count: 0 })], skills('none', 0)),
  ]
  const session = { mode: 'sim', queue: [], score: { runId: 'now', timeUp: true, items: [{ id: '1', rev: '1', pick: 1 }, { id: '2', rev: '1', pick: 1 }, { id: '3', rev: '1', pick: null }] } }
  const plan = coach.reviewPlan(session, all)
  assert.deepEqual(plan.map((p) => [p.reason, p.limited, p.fresh?.id, p.alternatives]), [
    ['repeated', false, undefined, 'no_other_question'], ['wrong', true, '1b', 'transfer'], ['timed', false, undefined, 'no_other_question']])
  session.score.timeUp = false
  assert.equal(coach.reviewPlan(session, all)[2].reason, 'open')
  const earlier = [exam('before', 1, [item('1', 'wrong')])]
  assert.deepEqual(coach.reviewPlan(session, all, earlier, now).slice(0, 2).map((p) => p.reason), ['repeated', 'repeated'])
  assert.equal(coach.reviewPlan(session, all, [exam('now', 1, [item('1', 'wrong')])], now)[1].reason, 'wrong')
})
test('new coach texts exist in all three languages', () => {
  const all = [{ id: 'x', name: tr('x'), rows: [row('1'), row('2', { seen: true })], skills: [{ skill: 'tx', weakness: 'single_error', independentAttempts: 1 }] }]
  const session = { mode: 'sim', queue: [], score: { runId: 'n', items: [{ id: '1', rev: '1', pick: 1 }] } }
  const slow = ['a', 'b'].map((id, i) => exam(id, i, [item('9', 'open')], { duration: duration(1) }))
  try {
    for (const [lang, words] of [['de', ['Einzelner Fehler', 'Keine ungesehene Frage', 'abgelaufener Zeit']], ['tr', ['Tek hata', 'görmediğin soru', 'Süresi dolan']], ['en', ['Single error', 'No unseen question', 'ran out of time']]]) {
      global.document = { documentElement: { lang } }
      const html = coach.coach(session, all, slow)
      for (const w of words) assert.ok(html.includes(w), lang + ' ' + w)
    }
  } finally { delete global.document }
})

test('seeded benchmark is reproducible and keeps its core properties', () => {
  const list = bench.jobs(8, 'test')
  const strip = (x) => JSON.stringify(x, (k, v) => (k === 'ms' ? 0 : v))
  const one = bench.runJobs(list.slice(0, 1))
  assert.equal(strip(one), strip(bench.runJobs(list.slice(0, 1))))
  const { all } = bench.group([...one, ...bench.runJobs(list.slice(1))])
  assert.equal(all.v41.learners, 8)
  assert.equal(all.v41.backToBack, 0)
  const rate = (x) => x.n / x.of
  assert.ok(rate(all.v41.transfer) > rate(all.baseline.transfer))
  assert.ok(rate(all.v41.reassessed) > rate(all.v4.reassessed))
  assert.ok(all.v41.checkpoints[180].overdue < all.v4.checkpoints[180].overdue)
  // No planner may look better by asking for more work.
  assert.ok(all.v41.practice <= all.baseline.practice * 1.02)
})
