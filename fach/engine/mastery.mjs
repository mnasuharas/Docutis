import { objectiveItemsRequired, retention } from './config.mjs'
import { nextAction } from './recommendations.mjs'
const order = ['none', 'initial', ...Object.keys(retention)]
const urgencies = ['none', 'upcoming', 'due', 'overdue', 'corrective']
const top = (list, values) => list[Math.max(0, ...values.map((v) => list.indexOf(v)))]
const sum = (rows, k) => rows.reduce((n, r) => n + (r[k] || 0), 0)
const newest = (rows, k) => Math.max(0, ...rows.map((r) => r[k] || 0))
// Two questions about the same lesion are one independent case.
export const identities = (rows) => new Set(rows.map((r) => r.lesion || r.id)).size
export function availability(rows) {
  const n = identities(rows.filter((r) => r.options))
  if (!rows.length) return 'none'
  if (!n) return 'self_rated_only'
  return n < objectiveItemsRequired ? 'single_objective' : 'sufficient'
}
// What practice has shown. A due date never lowers it. Errors do.
export function evidenceLevel(rows) {
  if (!rows.length) return 'unavailable'
  const used = rows.filter((r) => r.count)
  if (!used.length) return 'unpractised'
  const objective = rows.filter((r) => r.options)
  const won = objective.filter((r) => r.wins > 0)
  const credited = identities(won)
  if (credited >= objectiveItemsRequired) {
    const complete = used.length === rows.length && won.length === objective.length
    if (!complete || rows.some((r) => r.unresolvedError) || !won.some((r) => r.wins >= 2)) return 'emerging'
    const lasting = identities(won.filter((r) => r.retentionLevel === 'long_term'))
    return lasting >= objectiveItemsRequired ? 'long_term' : 'secure'
  }
  if (credited) {
    if (identities(objective) > 1) return 'emerging'
    return won.some((r) => r.wins >= 2) ? 'single_question_retained' : 'single_question'
  }
  const recalled = used.filter((r) => !r.options && r.selfRatedStreak > 0)
  if (!recalled.length) return 'attempted'
  const tasks = rows.filter((r) => !r.options)
  return tasks.every((r) => r.selfRatedStreak >= 2) ? 'self_reported_stable' : 'self_reported'
}
function weakness(rows) {
  const errors = sum(rows, 'openErrors')
  if (errors > 1) return 'repeated_errors'
  if (rows.some((r) => r.lapsed)) return 'relearning'
  if (errors) return 'single_error'
  return rows.some((r) => r.openUncertain) ? 'uncertain' : 'none'
}
const severity = ['none', 'uncertain', 'single_error', 'relearning', 'repeated_errors']
function blocks(rows, level) {
  if (['secure', 'long_term'].includes(level)) return []
  if (!rows.length) return ['no_content']
  const objective = rows.filter((r) => r.options)
  const won = objective.filter((r) => r.wins > 0)
  return [
    identities(objective) < objectiveItemsRequired && 'too_few_objective_items',
    rows.some((r) => r.unresolvedError) && 'unresolved_error',
    rows.some((r) => !r.count) && 'unpractised_items',
    objective.some((r) => r.count && !r.wins && !r.unresolvedError) && 'no_independent_success',
    won.length > 0 && !won.some((r) => r.wins >= 2) && 'no_delayed_retrieval',
  ].filter(Boolean)
}
export function rollup(rows) {
  const used = rows.filter((r) => r.count)
  const due = used.length ? used.reduce((n, r) => Math.min(n, r.due), Infinity) : 0
  const last = newest(used, 'last')
  const count = sum(used, 'count')
  const strong = used.filter((r) => r.wins > 0)
  const secure =
    identities(strong) >= objectiveItemsRequired &&
    strong.some((r) => r.wins >= 2) &&
    used.length === rows.length &&
    !rows.some((r) => r.unresolvedError)
  const state = !rows.length
    ? 'pending'
    : !used.length
      ? 'open'
      : used.some((r) => r.ready || r.gap)
        ? 'review'
        : secure
          ? 'solid'
          : count === 1
            ? 'early'
            : 'active'
  const objective = rows.filter((r) => r.options)
  const reported = rows.filter((r) => !r.options)
  const level = evidenceLevel(rows)
  const reasons = blocks(rows, level)
  const stats = {
    rows,
    used: used.length,
    count,
    last,
    due,
    state,
    gap: used.some((r) => r.gap),
    ready: used.filter((r) => r.ready).length,
    // Optional metadata, see docs/facharzt-engine/LEARNING_MODEL.md
    assessmentAvailability: availability(rows),
    objectiveItems: objective.length,
    selfRatedItems: reported.length,
    objectiveIdentities: identities(objective),
    coverageRatio: rows.length ? used.length / rows.length : null,
    objectiveCoverageRatio: objective.length
      ? objective.filter((r) => r.independentAttempts).length / objective.length
      : null,
    independentAttempts: sum(objective, 'independentAttempts'),
    independentSuccesses: sum(objective, 'independentSuccesses'),
    uniqueObjectiveItems: identities(strong),
    uniqueSelfRatedItems: reported.filter((r) => r.selfRatedStreak).length,
    successfulRecallDays: newest(objective, 'successfulRecallDays'),
    selfRatedRecallDays: newest(reported, 'selfRatedRecallDays'),
    lastIndependentSuccess: newest(objective, 'lastIndependentSuccess'),
    lastMeaningfulAttempt: last,
    evidenceLevel: level,
    practisedEvidenceLevel: used.length ? evidenceLevel(used) : level,
    retentionLevel: top(order, objective.map((r) => r.retentionLevel)),
    reportedRetentionLevel: top(order, rows.map((r) => r.reportedRetentionLevel)),
    historicalRetentionLevel: top(order, objective.map((r) => r.historicalRetentionLevel)),
    weakness: weakness(rows),
    reviewUrgency: top(urgencies, rows.map((r) => r.reviewUrgency)),
    masteryEligible: identities(objective) >= objectiveItemsRequired,
    masteryBlockReason: reasons[0] || null,
    masteryBlockReasons: reasons,
  }
  stats.recommendedNextAction = nextAction(stats)
  return stats
}
export function aggregate(topics, rows) {
  const byTopic = new Map(topics.map((t) => [t.id, []]))
  for (const r of rows) byTopic.get(r.topic)?.push(r)
  return topics.map((t) => {
    const all = byTopic.get(t.id)
    const groups = new Map()
    for (const r of all) {
      if (!groups.has(r.skill)) groups.set(r.skill, [])
      groups.get(r.skill).push(r)
    }
    const skills = [...groups].map(([skill, list]) => ({ skill, ...rollup(list) }))
    const stats = rollup(all)
    if (stats.state === 'solid' && all.some((r) => r.options && !r.wins)) stats.state = 'active'
    // One error in each of two competencies is not a repeated error in either.
    stats.weakness = top(severity, skills.map((s) => s.weakness))
    const names = (test) => skills.filter(test).map((s) => s.skill)
    return {
      ...t,
      ...stats,
      skills,
      weakCompetencies: names((s) => s.weakness !== 'none'),
      secureCompetencies: names((s) => ['secure', 'long_term'].includes(s.evidenceLevel)),
      contentLimitedCompetencies: names((s) => !s.masteryEligible),
    }
  })
}
// Each figure keeps its own numerator and denominator. There is no combined score.
export function summarise(all) {
  const available = all.filter((t) => t.rows.length)
  const skills = available.flatMap((t) => t.skills)
  const rows = available.flatMap((t) => t.rows)
  const objective = rows.filter((r) => r.options)
  const part = (list, test) => ({ n: list.filter(test).length, of: list.length })
  const tally = (list, k) => {
    const out = {}
    for (const x of list) out[x[k]] = (out[x[k]] || 0) + 1
    return out
  }
  const mean = (list) => (list.length ? list.reduce((a, b) => a + b, 0) / list.length : 0)
  return {
    topicAvailability: part(all, (t) => t.rows.length),
    topicCoverage: part(available, (t) => t.used),
    competencyCoverage: part(skills, (s) => s.used),
    itemCoverage: part(rows, (r) => r.count),
    // Every topic weighs the same, however many questions it has.
    meanTopicCoverage: mean(available.map((t) => t.coverageRatio)),
    objectiveAvailability: part(skills, (s) => s.objectiveItems),
    secureAttainable: part(skills, (s) => s.masteryEligible),
    independentCoverage: part(objective, (r) => r.independentAttempts),
    independentPerformance: { n: sum(objective, 'independentSuccesses'), of: sum(objective, 'independentAttempts') },
    topicEvidence: tally(all, 'evidenceLevel'),
    competencyEvidence: tally(skills, 'evidenceLevel'),
    competencyWeakness: tally(skills, 'weakness'),
    reviewUrgency: tally(rows, 'reviewUrgency'),
  }
}
