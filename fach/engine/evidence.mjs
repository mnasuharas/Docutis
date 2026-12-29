import { day, intervals, ladders, retention } from './config.mjs'
import { independentStep, reportedStep, urgency } from './scheduler.mjs'
export function level(successes, days) {
  if (!successes) return 'none'
  let name = 'initial'
  for (const [k, min] of Object.entries(retention)) if (days >= min) name = k
  return name
}
// Replays the event log for one question and revision. Nothing derived here is stored.
export function evidence(item, events, now) {
  const rows = []
  let previousRevisionAttempts = 0
  for (const e of events) {
    if (e.id !== item.id) continue
    if (e.rev === item.rev) rows.push(e)
    else if (!['view', 'hint', 'reveal'].includes(e.result)) previousRevisionAttempts++
  }
  rows.sort((a, b) => a.at - b.at)
  const objective = !!item.options
  const seen = new Set(),
    helped = new Set(),
    reveals = []
  let firstAttempt = null
  let count = 0,
    last = 0,
    due = 0,
    intervalDays = 0,
    result = '',
    wins = 0, // current run of unaided successes, each at least 24 hours apart
    success = 0,
    independent = 0,
    step = 0,
    reported = 0, // current run of separated self-ratings or contextual successes
    reportedAt = 0,
    reportedSpan = 0,
    selfStep = 0,
    span = 0, // longest gap bridged in the current run, in days
    bestSpan = 0,
    openErrors = 0,
    openUncertain = 0,
    lapsed = false,
    eased = false // a delayed contextual success, not yet confirmed without help
  const n = { attempts: 0, successes: 0, wrong: 0, unsure: 0, assisted: 0, revealed: 0, repeats: 0, days: 0, self: 0 }
  let lastIndependentSuccess = 0,
    lastError = 0
  const schedule = (at, days) => {
    due = at + days * day
    intervalDays = days
  }
  for (const e of rows) {
    if (['hint', 'reveal'].includes(e.result)) {
      helped.add(e.run)
      if (e.result === 'reveal') reveals.push(e)
      continue
    }
    if (e.result === 'view' || seen.has(e.run)) continue
    seen.add(e.run)
    const at = e.at
    const assisted = helped.has(e.run)
    // An answer seen in any other session blocks credit until 24 hours have passed.
    // Recall tasks always reveal the model answer first, so only their own reveal is expected.
    const own = (x) => x.run === e.run
    const shown = Math.max(last, reveals.findLast((x) => !own(x))?.at || 0)
    const spoiled = objective && reveals.some(own)
    const fresh = !spoiled && (!shown || at - shown >= day)
    if (!count) firstAttempt = at
    count++
    last = at
    result = e.result === 'right' && (assisted || !objective) ? 'self' : e.result
    if (objective && assisted) n.assisted++
    if (spoiled) n.revealed++
    if (objective && !assisted && result !== 'self' && fresh) n.attempts++
    if (result === 'wrong' || result === 'unsure') {
      n[result]++
      const before = lastError
      if (wins || reported) lapsed = true
      if (result === 'unsure') openUncertain++
      else if (!openErrors || at - before >= day) openErrors++
      if (result === 'wrong') lastError = at
      wins = success = step = span = reported = reportedAt = reportedSpan = selfStep = 0
      eased = false
      schedule(at, intervals[result])
      continue
    }
    if (result === 'right') independent++
    if (!fresh) {
      // The answer was seen within the last day. Useful practice, no new evidence.
      n.repeats++
      if (due <= at) schedule(at, intervals.wrong)
      continue
    }
    if (result === 'right') {
      const gap = success ? at - success : 0
      n.successes++
      n.days++
      wins++
      step = independentStep(step, gap)
      span = Math.max(span, gap / day)
      bestSpan = Math.max(bestSpan, span)
      success = lastIndependentSuccess = at
      openErrors = openUncertain = 0
      lapsed = eased = false
      schedule(at, ladders.independent[step - 1])
      continue
    }
    n.self++
    const open = openErrors || openUncertain
    if (open && objective && !eased) {
      eased = true
      schedule(at, intervals.unsure)
      continue
    }
    if (open && !objective) {
      openErrors = openUncertain = 0
      lapsed = false
    }
    const gap = reportedAt ? at - reportedAt : 0
    reported++
    selfStep = reportedStep(selfStep, gap)
    reportedSpan = Math.max(reportedSpan, gap / day)
    reportedAt = at
    const days = ladders.reported[selfStep - 1]
    if (due < at + days * day) schedule(at, days)
  }
  const unresolvedError = openErrors + openUncertain > 0
  const gap = unresolvedError && !eased
  const ready = due > 0 && due <= now
  return {
    ...item,
    last,
    due,
    count,
    result,
    wins,
    independent,
    success,
    gap,
    ready,
    seen: rows.length > 0,
    rank: ready ? 0 : gap ? 1 : !count ? 2 : 3,
    // Optional metadata, see docs/facharzt-engine/LEARNING_MODEL.md
    objective,
    independentAttempts: n.attempts,
    independentSuccesses: n.successes,
    wrongAttempts: n.wrong,
    uncertainAttempts: n.unsure,
    assistedAttempts: n.assisted,
    revealedAttempts: n.revealed,
    correctiveRepetitions: n.repeats,
    successfulRecallDays: n.days,
    selfRatedRecallDays: n.self,
    selfRatedStreak: reported,
    lastIndependentSuccess,
    lastMeaningfulAttempt: last,
    daysSinceFirstAttempt: firstAttempt === null ? null : (now - firstAttempt) / day,
    lastError,
    openErrors,
    openUncertain,
    unresolvedError,
    lapsed,
    retentionLevel: level(wins, span),
    reportedRetentionLevel: level(reported, reportedSpan),
    historicalRetentionLevel: level(n.successes, bestSpan),
    intervalDays,
    reviewUrgency: urgency({ count, due, gap, intervalDays }, now),
    overdueRatio: ready ? (now - due) / (intervalDays * day) : 0,
    elapsedRatio: intervalDays ? Math.max(0, now - last) / (intervalDays * day) : 0,
    recentlyPractised: count > 0 && now - last < day,
    previousRevisionAttempts,
  }
}
