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
