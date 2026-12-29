import { backlog, mix as defaults, topicShare, weights as w } from './config.mjs'
import { bucket, reasons, score } from './recommendations.mjs'
const names = ['review', 'new', 'consolidation', 'early']
// Whole-number targets that add up to the session length.
export function quotas(limit, mix = defaults) {
  const total = names.reduce((n, k) => n + (mix[k] || 0), 0) || 1
  const shares = names.map((k) => ({ k, exact: (limit * (mix[k] || 0)) / total }))
  const out = Object.fromEntries(shares.map((s) => [s.k, Math.floor(s.exact)]))
  let rest = limit - Object.values(out).reduce((a, b) => a + b, 0)
  shares.sort((a, b) => (b.exact % 1) - (a.exact % 1) || names.indexOf(a.k) - names.indexOf(b.k))
  for (const s of shares) if (rest-- > 0) out[s.k]++
  return out
}
// Same input, same session. The filter is applied first and never relaxed.
export function plan(topics, limit = 20, filter = () => true, options = {}) {
  const pools = Object.fromEntries(names.map((k) => [k, []]))
  let available = 0
  for (const t of topics) {
    const skills = new Map((t.skills || []).map((s) => [s.skill, s]))
    for (const r of t.rows.filter(filter)) {
      const skill = skills.get(r.skill)
      pools[bucket(r)].push({ r, t, skill, base: score(r, t, skill) })
      available++
    }
  }
  for (const pool of Object.values(pools))
    pool.sort(
      (a, b) =>
        b.base - a.base ||
        a.r.due - b.r.due ||
        a.r.last - b.r.last ||
        (a.r.level || 0) - (b.r.level || 0),
    ) // equal entries keep curriculum order
  const oldest = pools.review.filter((c) => c.r.ready).sort((a, b) => a.r.due - b.r.due)
  const size = Math.max(0, Math.min(Math.floor(limit) || 0, available))
  const waiting = oldest.length > backlog.sessions * size
  const shares = options.mix || (waiting ? backlog.mix : defaults)
  const target = quotas(size, shares)
  // A long queue slows new questions down but never stops them.
  if (waiting && !options.mix && size > 1 && pools.new.length && !target.new) {
    target.new = 1
    target.review--
  }
  // After first coverage, leave extra room for overdue work in overloaded daily sessions.
  // Elapsed time since the latest introduction bounds the pause, even across reloads.
  if (!options.mix && size > 1 && oldest.length > backlog.severeSessions * size &&
      pools.new.length && !pools.new.some(c => !c.t.used)) {
    const recent = Object.values(pools).some(pool => pool.some(({ r }) =>
      r.daysSinceFirstAttempt != null && r.daysSinceFirstAttempt < backlog.recoveryDays))
    target.new = recent ? 0 : 1
    target.review = size - target.new
  }
  const taken = Object.fromEntries(names.map((k) => [k, 0]))
  const out = [],
    ids = new Set(),
    lesions = new Set(),
    topicUse = new Map(),
    skillUse = new Map()
  const blocked = ({ r }) => ids.has(r.id) || (r.lesion && lesions.has(r.lesion))
  const cap = Math.max(2, Math.ceil(size * topicShare))
  function best(k, varied) {
    const repeats = (c) => varied && (c.r.topic === out.at(-1)?.topic || topicUse.get(c.r.topic) >= cap)
    // Reserve the first new slot for an unseen topic, still in score order.
    // Review quotas, explicit mixes, filters and lesion exclusions remain in force.
    if (k === 'new' && !taken.new && !options.mix) {
      const first = pools.new.find(c => !c.t.used && !topicUse.has(c.r.topic) && !blocked(c) && !repeats(c))
      if (first) return first
    }
    // Every second review question is simply the one that has waited longest, so none can starve.
    if (k === 'review' && taken.review % 2) {
      const next = oldest.find((c) => !blocked(c) && !repeats(c))
      if (next) return next
    }
    let pick = null,
      top = -Infinity
    for (const c of pools[k]) {
      if (c.base <= top) break // sorted, and penalties only subtract
      if (blocked(c) || repeats(c)) continue
      const value =
        c.base - (topicUse.get(c.r.topic) || 0) * w.sameTopic - (skillUse.get(c.r.skill) || 0) * w.sameSkill
      if (value > top) {
        top = value
        pick = c
      }
    }
    return pick
  }
  while (out.length < size) {
    // Weave the buckets by relative shortfall. Spare capacity goes to review, new, consolidation, early.
    const open = names
      .filter((k) => taken[k] < target[k])
      .sort((a, b) => taken[a] / target[a] - taken[b] / target[b] || names.indexOf(a) - names.indexOf(b))
    const sequence = [...open, ...names.filter((k) => !open.includes(k))]
    // Changing topic is worth another bucket, but not a question that was only just practised.
    const attempts = [
      ...sequence.filter((k) => k !== 'early').map((k) => [k, true]),
      ...sequence.map((k) => [k, false]),
    ]
    let pick, from
    for (const [k, varied] of attempts)
      if ((pick = best(k, varied))) {
        from = k
        break
      }
    if (!pick) break
    const { r, t, skill } = pick
    taken[from]++
    ids.add(r.id)
    if (r.lesion) lesions.add(r.lesion)
    topicUse.set(r.topic, 1 + (topicUse.get(r.topic) || 0))
    skillUse.set(r.skill, 1 + (skillUse.get(r.skill) || 0))
    out.push({ ...r, priority: t.priority, bucket: from, reasons: reasons(r, t, skill) })
  }
  return out
}
