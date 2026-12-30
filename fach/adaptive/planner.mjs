import { backlog, topicShare, weights as w } from '../engine/config.mjs'
import { score } from '../engine/recommendations.mjs'
import { bonus, crowded, enoughAttempts, heavy, heavyFirst, lanes, shares } from './config.mjs'
import { confidenceSignals } from './signals.mjs'
import { namedTopicSpoils } from './transfer.mjs'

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
