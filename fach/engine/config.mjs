// Educational heuristics only. None of these numbers is a validated prediction.
// Every interval and separation rule uses elapsed time, so daylight-saving changes have no effect.
export const day = 86400000
export const key = 'docutis-fach-v2'
// Unaided success climbs right, retained, fluent, mature. "self" is the first step after a self-rating.
export const intervals = { wrong: 1, unsure: 3, self: 7, right: 7, retained: 21, fluent: 45, mature: 90 }
export const ladders = {
  independent: [intervals.right, intervals.retained, intervals.fluent, intervals.mature],
  reported: [intervals.self, 14, 30],
}
// Days between two unaided successes that support each retention level.
export const retention = { short_term: 1, medium_term: 7, long_term: 30 }
// Distinct objective questions needed before a scope can be called secure.
export const objectiveItemsRequired = 2
// Mixed-session targets. Unused shares pass to the next bucket that has questions.
export const mix = { review: 0.4, new: 0.35, consolidation: 0.25 }
// When more than this many full sessions of due work are waiting, new questions drop to the smaller share.
export const backlog = { sessions: 1, severeSessions: 3, recoveryDays: 3, mix: { review: 0.85, new: 0.15 } }
// One topic fills at most this share of a mixed session while other subjects have questions.
export const topicShare = 0.2
export const weights = {
  error: 30,
  due: 20,
  uncertain: 15,
  overdue: 10, // per missed interval
  overdueCap: 20,
  repeatedErrors: 10,
  relearning: 6,
  priority: 6, // per editorial level
  limitedEvidence: 4,
  newPriority: 20, // per editorial level, unpractised questions
  topicCoverage: 40, // subtracted as a topic fills up, so other subjects get their turn
  difficulty: 2,
  sameDay: 100, // subtracted when answered within the last 24 hours
  sameTopic: 15, // per question of that topic already in the session
  sameSkill: 4,
}
