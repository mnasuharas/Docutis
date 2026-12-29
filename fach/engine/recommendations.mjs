import { objectiveItemsRequired, weights as w } from './config.mjs'
// Machine-readable codes only. Wording and translation belong to the interface.
export function nextAction(s) {
  if (!s.rows.length) return 'await_content'
  if (!s.used) return 'start'
  if (s.gap) return 'correct_errors'
  if (s.ready) return 'review_due'
  if (s.used < s.rows.length) return 'practise_new'
  // Practised only with the diagnosis in view, or an error not yet corrected without help.
  if (s.rows.some((r) => r.options && !r.wins)) return 'independent_check'
  return ['secure', 'long_term'].includes(s.evidenceLevel) || !s.masteryEligible ? 'maintain' : 'delayed_check'
}
export function reasons(r, topic, skill) {
  const out = []
  if (r.openErrors) out.push(r.recentlyPractised ? 'corrective_review' : 'recent_error')
  if (r.openUncertain) out.push('uncertain')
  if (r.reviewUrgency === 'overdue' || (r.ready && r.gap)) out.push('overdue')
  if (r.count && ['repeated_errors', 'relearning'].includes(skill?.weakness)) out.push('weak_competency')
  if (!r.count) out.push(topic.priority === 1 && !topic.used ? 'core_topic_unseen' : 'new_content')
  else if (!r.unresolvedError && (r.wins || r.selfRatedStreak)) out.push('retention_check')
  if (r.count && r.options && (skill?.uniqueObjectiveItems || 0) < objectiveItemsRequired) out.push('limited_evidence')
  return out
}
export function bucket(r) {
  if (r.ready) return 'review'
  if (!r.count) return 'new'
  if (r.recentlyPractised) return 'early'
  if (r.gap) return 'review'
  return r.elapsedRatio >= 0.5 ? 'consolidation' : 'early'
}
// Points are additive so that each one can be explained. Ties fall back to due date,
// last practice, difficulty and curriculum order.
export function score(r, topic, skill) {
  const level = (topic.priority || 1) - 1
  if (!r.count)
    return (
      3 * w.newPriority -
      level * w.newPriority -
      (topic.coverageRatio || 0) * w.topicCoverage -
      (r.level || 1) * w.difficulty
    )
  let n = -level * w.priority
  if (r.recentlyPractised) n -= w.sameDay
  if (r.gap) n += r.openErrors ? w.error : w.uncertain
  if (r.ready) n += w.due + Math.min(w.overdueCap, r.overdueRatio * w.overdue)
  if (skill?.weakness === 'repeated_errors') n += w.repeatedErrors
  if (skill?.weakness === 'relearning') n += w.relearning
  if (r.options && r.wins < 2) n += w.limitedEvidence
  if (!r.ready) n += Math.min(1, r.elapsedRatio) * w.due
  return n
}
