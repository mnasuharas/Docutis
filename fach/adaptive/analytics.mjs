// Descriptive figures with their own numerator and denominator. No score, no forecast, no
// ability estimate. Unanswered questions never count as wrong.
import { day } from '../engine/config.mjs'
import { compareExams, comparable } from '../exam-history.mjs'
import { confidences, duration } from '../exam-engine.mjs'
import { enoughAnswers } from './config.mjs'
import { usable } from './signals.mjs'

const rate = (n, of) => ({ n, of, share: of ? n / of : null, limited: of < enoughAnswers })
const answered = (x) => ['right', 'wrong'].includes(x?.status)

/** Right answers per stated certainty in completed exams. Outcomes count as stored, also for revised questions. */
export function accuracyByConfidence(history, now = Date.now()) {
  const items = usable(history, now).flatMap((x) => x.items.filter(answered))
  const of = (test) => {
    const list = items.filter(test)
    return rate(list.filter((x) => x.status === 'right').length, list.length)
  }
  return {
    ...Object.fromEntries(confidences.map((c) => [c, of((x) => x.confidence === c)])),
    notStated: of((x) => !confidences.includes(x.confidence)),
  }
}
/** How often an answer given with high certainty was wrong. */
export function confidentErrors(history, now = Date.now()) {
  const high = accuracyByConfidence(history, now).high
  return rate(high.of - high.n, high.of)
}

const graded = ['right', 'wrong', 'unsure', 'self']
// First graded answer per question and session, current revisions only, oldest first.
function attempts(events, bank, now) {
  const left = { invalid: 0, revisedOrRemoved: 0 }
  const byQuestion = new Map()
  for (const e of Array.isArray(events) ? events : []) {
    if (!e || typeof e.id !== 'string' || !Number.isFinite(e.at) || e.at < 1 || e.at > now + 60000) left.invalid++
    else if (bank.get(e.id)?.rev !== e.rev) left.revisedOrRemoved += graded.includes(e.result) ? 1 : 0
    else if (byQuestion.has(e.id)) byQuestion.get(e.id).push(e)
    else byQuestion.set(e.id, [e])
  }
  const list = []
  for (const [id, rows] of byQuestion) {
    const q = bank.get(id)
    rows.sort((a, b) => a.at - b.at)
    const helped = new Set(rows.filter((e) => ['hint', 'reveal'].includes(e.result)).map((e) => e.run))
    const runs = new Set()
    let exposed = 0,
      success = 0
    for (const e of rows) {
      if (e.result === 'reveal') exposed = Math.max(exposed, e.at)
      if (!graded.includes(e.result) || runs.has(e.run)) continue
      runs.add(e.run)
      const unaided = !!q.options && !helped.has(e.run) && ['right', 'wrong', 'unsure'].includes(e.result)
      list.push({ q, at: e.at, run: e.run, result: e.result, unaided, first: runs.size === 1, gap: exposed ? e.at - exposed : null, sinceSuccess: success ? e.at - success : null })
      // A success within 24 hours of seeing the answer is practice and starts no new pause.
      const fresh = !exposed || e.at - exposed >= day
      exposed = e.at
      if (e.result === 'wrong') success = 0
      if (e.result === 'right' && unaided && fresh) success = e.at
    }
  }
  return { list: list.sort((a, b) => a.at - b.at), left }
}
const right = (list) => {
  const judged = list.filter((x) => x.result !== 'unsure')
  return { ...rate(judged.filter((x) => x.result === 'right').length, judged.length), unsure: list.length - judged.length }
}

/** Unaided first answers against unaided repeats after at least 24 hours. Earlier repeats are only counted. */
export function firstVersusRepeat(events, bank, now = Date.now()) {
  const list = attempts(events, bank, now).list.filter((x) => x.unaided)
  return {
    first: right(list.filter((x) => x.first)),
    repeat: right(list.filter((x) => !x.first && x.gap >= day)),
    within24Hours: list.filter((x) => !x.first && x.gap < day).length,
  }
}
/** Unaided answers by the time since the last unaided success on the same question. */
export function delayedRetention(events, bank, now = Date.now()) {
  const list = attempts(events, bank, now).list.filter((x) => x.unaided && x.sinceSuccess !== null && x.gap >= day)
  const between = (from, to) => right(list.filter((x) => x.sinceSuccess >= from * day && x.sinceSuccess < to * day))
  return { days1to7: between(1, 7), days7to30: between(7, 30), days30plus: between(30, Infinity) }
}
/** Competencies missed on two different questions, or on one question at least 24 hours apart. */
export function recurrentErrors(events, bank, now = Date.now()) {
  const scopes = new Map()
  for (const x of attempts(events, bank, now).list) {
    if (!x.unaided || x.result === 'unsure') continue
    const key = x.q.topic + '/' + x.q.skill
    if (!scopes.has(key)) scopes.set(key, { topic: x.q.topic, skill: x.q.skill, answered: 0, wrong: [] })
    const s = scopes.get(key)
    s.answered++
    if (x.result === 'wrong') s.wrong.push(x)
  }
  return [...scopes.values()]
    .filter(({ wrong }) => {
      const questions = new Set(wrong.map((x) => x.q.id))
      return questions.size > 1 || (wrong.length > 1 && wrong.at(-1).at - wrong[0].at >= day)
    })
    .map(({ topic, skill, answered, wrong }) => ({ topic, skill, errors: wrong.length, answered, questions: new Set(wrong.map((x) => x.q.id)).size, last: wrong.at(-1).at }))
    .sort((a, b) => b.errors - a.errors || b.last - a.last)
}
/** Exams that can be compared: same mode, length and blueprint. Oldest first within a group. */
export function examTrends(history, now = Date.now()) {
  const groups = []
  for (const x of usable(history, now).reverse()) {
    if (!x.score || !(x.score.total > 0)) continue
    const group = groups.find((g) => comparable(g[0], x))
    if (group) group.push(x)
    else groups.push([x])
  }
  return groups.filter((g) => g.length > 1).map((g) => ({
    mode: g[0].mode,
    total: g[0].score.total,
    blueprint: g[0].blueprint,
    exams: g.map((x) => ({ runId: x.runId, endedAt: x.endedAt, right: x.score.right, open: x.score.open, total: x.score.total })),
    firstToLast: compareExams(g[0], g.at(-1)),
    limited: g.length < 3,
  }))
}
/** Exams whose time ran out while questions were still open. */
export function timePressure(history, now = Date.now()) {
  const list = usable(history, now)
  const open = (x) => x.items.filter((i) => i?.status === 'open').length
  const expired = list.filter((x) => x.duration >= duration(x.items.length) && open(x))
  return { exams: list.length, expired: expired.length, openInExpired: expired.reduce((n, x) => n + open(x), 0) }
}

/** All figures together. `bank` maps question IDs to current questions. Inputs are not changed. */
export function analyse({ history = [], events = [], bank, now = Date.now() }) {
  const { list, left } = attempts(events, bank, now)
  const questions = [...bank.values()].filter((q) => !q.oral)
  const scopes = (rows) => new Set(rows.map((q) => q.topic + '/' + q.skill)).size
  const practised = [...new Set(list.filter((x) => !x.q.oral).map((x) => x.q))]
  const unaided = [...new Set(list.filter((x) => x.unaided).map((x) => x.q))]
  const exams = usable(history, now)
  return {
    accuracyByConfidence: accuracyByConfidence(history, now),
    confidentErrors: confidentErrors(history, now),
    recurrentErrors: recurrentErrors(events, bank, now),
    firstVersusRepeat: firstVersusRepeat(events, bank, now),
    delayedRetention: delayedRetention(events, bank, now),
    examTrends: examTrends(history, now),
    timePressure: timePressure(history, now),
    coverage: {
      questions: { n: practised.length, of: questions.length },
      competencies: { n: scopes(practised), of: scopes(questions) },
      answeredUnaided: { n: unaided.length, of: questions.filter((q) => q.options).length },
    },
    limitations: {
      exams: exams.length,
      examsLeftOut: (Array.isArray(history) ? history.length : 0) - exams.length,
      invalidEvents: left.invalid,
      revisedOrRemoved: left.revisedOrRemoved,
      confidenceOnlyFromExams: true,
    },
  }
}
