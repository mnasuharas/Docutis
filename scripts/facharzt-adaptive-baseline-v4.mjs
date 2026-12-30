// Adaptive planner v4 as of commit 318ee17, kept unchanged for comparison in the benchmark.
// config.mjs, planner.mjs and followUp from transfer.mjs in one file. Not used by the application.
import { backlog, topicShare, weights as w } from '../fach/engine/config.mjs'
import { score } from '../fach/engine/recommendations.mjs'
import { confidenceSignals } from '../fach/adaptive/signals.mjs'
// Educational heuristics only. None of these numbers is a validated prediction.
// Rationale and measured trade-offs: docs/facharzt-engine/ADAPTIVE_V4.md
export const lanes = ['remediation', 'retention', 'transfer', 'exploration', 'consolidation', 'early', 'rehearsal']
// Targets for a mixed session. Unused places pass on in the order of `lanes`.
export const shares = { remediation: 0.25, retention: 0.35, transfer: 0.15, exploration: 0.25 }
// When more reviews are due than fit into the session, reviews take most places.
export const crowded = { remediation: 0.5, retention: 0.3, transfer: 0.05, exploration: 0.15 }
// Beyond this many full sessions of due work, unseen questions pause as in the engine's own planner.
export const heavy = { remediation: 0.7, retention: 0.3 }
// While some topics have never been met, first contact keeps its share even then.
export const heavyFirst = { remediation: 0.55, retention: 0.3, exploration: 0.15 }
// Added to the engine's own score, so every point stays explainable.
export const bonus = { confidentError: 12, fragile: 6, transferRepeated: 20, transferConfident: 12 }
// A competency is called weak only after this many unaided answers.
export const enoughAttempts = 3
// Questions in between before the same question may return in a session.
export const repeatGap = 2
// Below this many answers a rate is reported as limited.
export const enoughAnswers = 10
// Questions belong together only through topic and competency. The bank records no finer relation.
// Practice shows the topic, which gives a differential question away, so those stay in the mixed test.
export const namedTopicSpoils = (q) => q.skill === 'dd'
const untouched = (r) => !r.seen && !r.count

/**
 * An unseen objective question on the same topic and competency.
 * Returns { question, reason }. Without a question, `reason` says why.
 */
export function alternative(q, rows, used = new Set()) {
  if (namedTopicSpoils(q)) return { question: null, reason: 'topic_visible' }
  const others = (rows || []).filter(
    (r) => r.id !== q.id && r.topic === q.topic && r.skill === q.skill && r.options && !(q.lesion && r.lesion === q.lesion),
  )
  if (!others.length) return { question: null, reason: 'no_other_question' }
  const free = others.filter((r) => untouched(r) && !used.has(r.id))
  if (!free.length) return { question: null, reason: 'all_seen' }
  // The nearest difficulty first, then bank order.
  const distance = (r) => Math.abs((r.level || 1) - (q.level || 1))
  return { question: free.reduce((a, b) => (distance(b) < distance(a) ? b : a)), reason: 'transfer' }
}

/**
 * What follows a wrong answer in a practice session. The scheduler still brings the missed
 * question back after a day. Nothing here clears an error. `paused` keeps unseen questions
 * back while too many reviews are waiting.
 */
export function followUp(q, rows, queue, index, { paused = false } = {}) {
  const next = alternative(q, rows, new Set(queue.map((e) => e.id)))
  if (next.question && !paused) return next
  if (queue.filter((e) => e.id === q.id).length > 1) return { question: null, reason: 'already_repeated' }
  return queue.length - 1 - index >= repeatGap
    ? { question: q, reason: 'repeat_after_others' }
    : { question: null, reason: 'delayed_only' }
}

const repeatedErrors = (skill) => skill?.weakness === 'repeated_errors'
const weak = (skill) => repeatedErrors(skill) && skill.independentAttempts >= enoughAttempts

function laneOf(r, trigger) {
  if (!r.count) return trigger ? 'transfer' : 'exploration'
  if (r.recentlyPractised) return 'rehearsal'
  // The scheduler alone decides when a question is due.
  if (r.ready) return r.unresolvedError ? 'remediation' : 'retention'
  return !r.unresolvedError && r.elapsedRatio >= 0.5 ? 'consolidation' : 'early'
}
// Why an unseen question would test something the learner recently missed.
function transferTrigger(r, scope, signals) {
  if (r.count || r.seen || !r.options || namedTopicSpoils(r)) return null
  const others = scope.filter((o) => o.count && !(r.lesion && o.lesion === r.lesion))
  if (others.some((o) => signals.get(o.id) === 'confident_error')) return 'confident_error'
  if (others.some((o) => o.unresolvedError)) return 'unresolved_error'
  return others.some((o) => signals.get(o.id) === 'fragile') ? 'fragile_correct' : null
}
function points(r, topic, skill, signal, trigger) {
  let n = score(r, topic, skill)
  if (signal === 'confident_error') n += bonus.confidentError
  if (signal === 'fragile') n += bonus.fragile
  if (trigger && repeatedErrors(skill)) n += bonus.transferRepeated
  if (trigger === 'confident_error') n += bonus.transferConfident
  return n
}
function codes(c) {
  const { r, topic, skill, signal, trigger, lane } = c
  const out = []
  if (lane === 'rehearsal') out.push('same_day_rehearsal')
  if (lane === 'transfer') out.push('transfer', 'after_' + trigger)
  if (signal === 'confident_error') out.push('confident_error')
  if (r.openErrors > 1) out.push('repeated_error')
  else if (r.openErrors) out.push('unresolved_error')
  if (r.openUncertain) out.push('uncertain')
  if (r.ready) out.push(r.reviewUrgency === 'overdue' || r.overdueRatio >= 0.5 ? 'overdue' : 'due')
  if (weak(skill)) out.push('weak_competency')
  if (signal === 'fragile') out.push('fragile_correct')
  if (lane === 'exploration') out.push(topic.used ? 'unseen_question' : 'unseen_topic')
  if (r.count && !r.unresolvedError && r.wins) out.push('retention_check')
  if (lane === 'early') out.push('ahead_of_schedule')
  return out
}

/** How much due work is waiting, measured in sessions of `size` questions: 'none', 'crowded' or 'heavy'. */
export function pressure(due, size) {
  if (due > backlog.severeSessions * size) return 'heavy'
  return due > backlog.sessions * size ? 'crowded' : 'none'
}
export const dueCount = (topics) => topics.reduce((n, t) => n + (t.rows || []).filter((r) => r.ready).length, 0)

/** Whole places that add up to `size`. Largest remainders win, ties follow the order of `lanes`. */
export function places(size, mix) {
  const total = Object.values(mix).reduce((a, b) => a + b, 0) || 1
  const list = lanes.filter((k) => mix[k]).map((k) => ({ k, exact: (size * mix[k]) / total }))
  const out = Object.fromEntries(lanes.map((k) => [k, 0]))
  for (const x of list) out[x.k] = Math.floor(x.exact)
  let rest = size - list.reduce((n, x) => n + out[x.k], 0)
  for (const x of [...list].sort((a, b) => (b.exact % 1) - (a.exact % 1))) if (rest-- > 0) out[x.k]++
  return out
}

/**
 * Plans one mixed practice session from the learning overview. Same input, same session.
 * `history` holds completed exams and is optional.
 * Returns { questions, diagnostics }. Each question carries `lane`, `reasons`, `points` and `basis`.
 */
export function adaptivePlan(topics, limit = 20, { history = [], now = Date.now() } = {}) {
  const signals = confidenceSignals(topics, history, now)
  const pools = Object.fromEntries(lanes.map((k) => [k, []]))
  const known = new Set()
  for (const topic of topics) {
    const skills = new Map((topic.skills || []).map((s) => [s.skill, s]))
    const scope = new Map()
    for (const r of topic.rows || []) scope.set(r.skill, [...(scope.get(r.skill) || []), r])
    for (const r of topic.rows || []) {
      if (known.has(r.id)) continue
      known.add(r.id)
      const skill = skills.get(r.skill)
      const signal = signals.get(r.id)
      const trigger = transferTrigger(r, scope.get(r.skill), signals)
      const lane = laneOf(r, trigger)
      pools[lane].push({ r, topic, skill, signal, trigger, lane, base: points(r, topic, skill, signal, trigger) })
    }
  }
  const available = Object.fromEntries(lanes.map((k) => [k, pools[k].length]))
  for (const pool of Object.values(pools))
    pool.sort((a, b) => b.base - a.base || a.r.due - b.r.due || a.r.last - b.r.last || (a.r.level || 0) - (b.r.level || 0))
  const waiting = Object.fromEntries(['remediation', 'retention'].map((k) => [k, [...pools[k]].sort((a, b) => a.r.due - b.r.due)]))
  const size = Math.max(0, Math.min(Math.floor(limit) || 0, known.size))
  const due = available.remediation + available.retention
  const load = pressure(due, size)
  const unmet = pools.exploration.some((c) => !c.topic.used)
  const target = places(size, { none: shares, crowded, heavy: unmet ? heavyFirst : heavy }[load])
  // Reviews may slow new questions down but never stop them. Under a heavy backlog one new question
  // every few days is enough, once every topic has been met.
  const recent = Object.values(pools).some((pool) =>
    pool.some(({ r }) => r.daysSinceFirstAttempt != null && r.daysSinceFirstAttempt < backlog.recoveryDays))
  const wait = load === 'heavy' && recent && !unmet
  if (size > 1 && available.exploration && !target.exploration && !wait) {
    target.exploration++
    target[target.retention ? 'retention' : 'remediation']--
  }

  const taken = Object.fromEntries(lanes.map((k) => [k, 0]))
  const picked = [],
    ids = new Set(),
    lesions = new Set(),
    perTopic = new Map(),
    perSkill = new Map(),
    scopes = new Set()
  const cap = Math.max(2, Math.ceil(size * topicShare))
  const scopeKey = (r) => r.topic + '/' + r.skill
  const blocked = ({ r }) => ids.has(r.id) || (r.lesion && lesions.has(r.lesion))
  const repeats = ({ r }) =>
    r.topic === picked.at(-1)?.r.topic || (perTopic.get(r.topic) || 0) >= cap || scopes.has(scopeKey(r))
  function best(lane, varied) {
    const fits = (c) => !blocked(c) && !(varied && repeats(c))
    if (lane === 'exploration' && !taken.exploration) {
      const first = pools.exploration.find((c) => !c.topic.used && !perTopic.has(c.r.topic) && fits(c))
      if (first) return first
    }
    // Every second review is the one that has waited longest, so none is left behind.
    if (waiting[lane] && taken[lane] % (lane === 'remediation' ? 3 : 2) === 1) {
      const next = waiting[lane].find(fits)
      if (next) return next
    }
    let pick = null,
      top = -Infinity
    for (const c of pools[lane]) {
      if (c.base <= top) break // sorted, and penalties only subtract
      if (!fits(c)) continue
      const value = c.base - (perTopic.get(c.r.topic) || 0) * w.sameTopic - (perSkill.get(c.r.skill) || 0) * w.sameSkill
      if (value > top) {
        top = value
        pick = c
      }
    }
    return pick
  }
  let relaxed = 0
  while (picked.length < size) {
    const open = lanes
      .filter((k) => taken[k] < target[k])
      .sort((a, b) => taken[a] / target[a] - taken[b] / target[b] || lanes.indexOf(a) - lanes.indexOf(b))
    const order = [...open, ...lanes.filter((k) => !open.includes(k))]
    // Variety is worth another lane, but not a question answered within the last day.
    const steps = [...order.filter((k) => k !== 'rehearsal').map((k) => [k, true]), ...order.map((k) => [k, false])]
    let pick, varied
    for (const [k, v] of steps)
      if ((pick = best(k, v))) {
        varied = v
        break
      }
    if (!pick) break
    if (!varied) relaxed++
    const { r } = pick
    picked.push(pick)
    taken[pick.lane]++
    ids.add(r.id)
    scopes.add(scopeKey(r))
    if (r.lesion) lesions.add(r.lesion)
    perTopic.set(r.topic, 1 + (perTopic.get(r.topic) || 0))
    perSkill.set(r.skill, 1 + (perSkill.get(r.skill) || 0))
  }
  const shortages = []
  if (picked.length < Math.floor(limit)) shortages.push('questions')
  if (taken.rehearsal) shortages.push('questions_outside_24_hours')
  for (const k of Object.keys(shares)) if (taken[k] < target[k]) shortages.push(k)
  return {
    questions: picked.map((c) => ({
      ...c.r,
      priority: c.topic.priority,
      lane: c.lane,
      reasons: codes(c),
      points: Math.round(c.base * 10) / 10,
      basis: {
        attempts: c.r.count || 0,
        openErrors: c.r.openErrors || 0,
        competencyAttempts: c.skill?.independentAttempts || 0,
        limited: (c.skill?.independentAttempts || 0) < enoughAttempts,
      },
    })),
    diagnostics: { requested: Math.max(0, Math.floor(limit) || 0), delivered: picked.length, due, load, available, target, taken, relaxed, shortages },
  }
}
