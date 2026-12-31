// Educational heuristics only. None of these numbers is a validated prediction.
// Rationale and measured trade-offs: docs/facharzt-engine/ADAPTIVE_V4.md
export const lanes = ['remediation', 'retention', 'transfer', 'exploration', 'consolidation', 'early', 'rehearsal']
export const policy = {
  horizon: 8, // days of upcoming reviews that count against the available places
  rhythmDays: 14, // recent days that show how often the learner studies
  leastRhythm: 0.25,
  newShare: 0.35, // unseen questions displace due reviews up to this share of a session
  unmetShare: 0.2, // kept for topics never met, whatever the backlog
  transferShare: 0.1, // of the places for unseen questions. Most transfer happens within the session
  oldestEvery: 4, // every fourth review is the one that has waited longest
  repeatShare: 0.2, // same-session repeats per planned question that are always kept
  // Added to the engine's own score, so every point stays explainable.
  bonus: { fragile: 6, transferRepeated: 20, transferConfident: 12, unmetCompetency: 60 },
}
// A competency is called weak only after this many unaided answers.
export const enoughAttempts = 3
// Questions in between before the same question may return in a session.
export const repeatGap = 2
// Below this many answers a rate is reported as limited.
export const enoughAnswers = 10
