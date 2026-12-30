// The published site already has older copies of config and transfer. The query keeps caches from mixing them.
import { backlog, day, topicShare, weights as w } from '../engine/config.mjs'
import { score } from '../engine/recommendations.mjs'
import { enoughAttempts, lanes, policy as defaults } from './config.mjs?v=41'
import { confidenceSignals } from './signals.mjs'
import { namedTopicSpoils } from './transfer.mjs?v=41'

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
function points(r, topic, skill, signal, trigger, bonus) {
  let n = score(r, topic, skill)
  if (signal === 'fragile') n += bonus.fragile
  if (trigger && repeatedErrors(skill)) n += bonus.transferRepeated
  if (trigger === 'confident_error') n += bonus.transferConfident
  // A competency nobody has touched comes before the second question on a known one.
  if (!r.count && !skill?.used) n += bonus.unmetCompetency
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

/** Share of recent days with practice. Uses the latest answer to each question, so it is an estimate. */
export function rhythm(topics, now, { rhythmDays, leastRhythm } = defaults) {
  const days = new Set()
  let span = 0
  for (const t of topics)
    for (const r of t.rows || []) {
      if (!r.count) continue
      const ago = Math.floor((now - r.last) / day)
      if (ago >= 0 && ago < rhythmDays) days.add(ago)
      span = Math.max(span, Math.min(rhythmDays, Math.ceil(r.daysSinceFirstAttempt || 0)))
    }
  return days.size && span ? Math.max(leastRhythm, Math.min(1, days.size / span)) : 1
}

/**
 * Unseen questions one session can take on. Counts the reviews due now and within `horizon` days
 * against the places in that time, so intake falls before a backlog builds up.
 */
export function intake(topics, size, now, policy = defaults) {
  const until = now + policy.horizon * day
  let due = 0,
    soon = 0
  for (const t of topics)
    for (const r of t.rows || [])
      if (r.count && r.due <= until) r.ready ? due++ : soon++
  const load = (due + soon) / Math.max(1, size * policy.horizon * rhythm(topics, now, policy))
  const share = Math.max(0, 1 - load)
  return { due, soon, load, places: size * share }
}

/**
 * Plans one mixed practice session from the learning overview. Same input, same session.
 * `history` holds completed exams and is optional.
 * Returns { questions, diagnostics }. Each question carries `lane`, `reasons`, `points` and `basis`.
 */
export function adaptivePlan(topics, limit = 20, { history = [], now = Date.now(), policy = defaults } = {}) {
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
      pools[lane].push({ r, topic, skill, signal, trigger, lane, base: points(r, topic, skill, signal, trigger, policy.bonus) })
    }
  }
  const available = Object.fromEntries(lanes.map((k) => [k, pools[k].length]))
  const byPoints = (a, b) => b.base - a.base || a.r.due - b.r.due || a.r.last - b.r.last || (a.r.level || 0) - (b.r.level || 0)
  for (const pool of Object.values(pools)) pool.sort(byPoints)
  // Errors and other reviews share one queue. Separate shares let old reviews wait behind errors.
  const reviews = [...pools.remediation, ...pools.retention].sort(byPoints)
  const waiting = [...reviews].sort((a, b) => a.r.due - b.r.due)
  const size = Math.max(0, Math.min(Math.floor(limit) || 0, known.size))
  const plan = intake(topics, size, now, policy)
  const unseen = available.transfer + available.exploration
  const unmet = pools.exploration.some((c) => !c.topic.used)
  const recent = Object.values(pools).some((pool) =>
    pool.some(({ r }) => r.daysSinceFirstAttempt != null && r.daysSinceFirstAttempt < backlog.recoveryDays))
  // Unseen questions never stop for good. Topics never met keep a small share, later one every few days is enough.
  const floor = unmet ? size * policy.unmetShare : recent ? 0 : 1
  const fresh = size > 1 || !plan.due ? Math.min(unseen, size, Math.round(Math.max(floor, plan.places))) : 0
  const target = {
    review: Math.min(reviews.length, size - Math.min(fresh, Math.ceil(size * policy.newShare))),
    // Related questions also fill in when no other unseen question is left.
    transfer: Math.min(available.transfer, Math.max(Math.round(plan.places * policy.transferShare), fresh - available.exploration)),
  }
  target.exploration = Math.min(available.exploration, fresh - target.transfer)
  const pool = { review: reviews, ...pools }

  const taken = Object.fromEntries(Object.keys(pool).map((k) => [k, 0]))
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
    if (lane === 'review') {
      // At fixed intervals the longest waiting question gets its turn. The day shifts the turn, so
      // it also comes round when a session has room for only one or two reviews.
      const turn = (taken.review + Math.floor(now / day)) % policy.oldestEvery === 0
      const next = turn && waiting.find(fits)
      if (next) return next
      // Few in number, and the learner does not expect them.
      const sure = reviews.find((c) => c.signal === 'confident_error' && fits(c))
      if (sure) return sure
    }
    let pick = null,
      top = -Infinity
    for (const c of pool[lane]) {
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
  const spare = ['review', 'consolidation', 'exploration', 'transfer', 'early', 'rehearsal']
  let relaxed = 0
  while (picked.length < size) {
    const open = Object.keys(target)
      .filter((k) => taken[k] < target[k])
      .sort((a, b) => taken[a] / target[a] - taken[b] / target[b])
    const order = [...open, ...spare.filter((k) => !open.includes(k))]
    // Variety is worth another lane, but not a question answered within the last day.
    const steps = [...order.filter((k) => k !== 'rehearsal').map((k) => [k, true]), ...order.map((k) => [k, false])]
    let pick, lane, varied
    for (const [k, v] of steps)
      if ((pick = best(k, v))) {
        lane = k
        varied = v
        break
      }
    if (!pick) break
    if (!varied) relaxed++
    const { r } = pick
    picked.push(pick)
    taken[lane]++
    ids.add(r.id)
    scopes.add(scopeKey(r))
    if (r.lesion) lesions.add(r.lesion)
    perTopic.set(r.topic, 1 + (perTopic.get(r.topic) || 0))
    perSkill.set(r.skill, 1 + (perSkill.get(r.skill) || 0))
  }
  const shortages = []
  if (picked.length < Math.floor(limit)) shortages.push('questions')
  if (taken.rehearsal) shortages.push('questions_outside_24_hours')
  for (const k of Object.keys(target)) if (taken[k] < target[k]) shortages.push(k)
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
    diagnostics: {
      requested: Math.max(0, Math.floor(limit) || 0),
      delivered: picked.length,
      due: plan.due,
      soon: plan.soon,
      load: Math.round(plan.load * 100) / 100,
      available,
      target,
      taken: Object.fromEntries(lanes.map((k) => [k, picked.filter((c) => c.lane === k).length])),
      relaxed,
      shortages,
    },
  }
}
