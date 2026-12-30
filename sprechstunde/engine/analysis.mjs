// Descriptive longitudinal views. Drafts hold no key, so nothing here grades a decision, compares an
// action with a result, or explains why a learner chose it. Only finished visits are linked.
import { confidence, skills } from '../shared/contract.mjs'
import { finished, open } from './journal.mjs'
import { freeze } from './strict.mjs'

const gap = (a, b) => b.committedOn - a.committedOn

// Two successive decisions on the same draft, side by side.
export function revisitPairs(input) {
  const last = new Map(), pairs = []
  for (const row of open(input).rows.filter(finished)) {
    const before = last.get(row.draft.id)
    if (before) {
      const both = pick => [pick(before.state), pick(row.state)]
      pairs.push({
        id: row.draft.id, visits: [before.visit, row.visit], daysBetween: gap(before, row),
        asked: both(s => s.asked), action: both(s => s.decision.action),
        rationale: both(s => s.decision.reason), confidence: both(s => s.decision.confidence)
      })
    }
    last.set(row.draft.id, row)
  }
  return freeze(pairs)
}

// Where a stated reason was followed by an unseen case on that skill. This records practice, not success.
export function transferLinks(input) {
  const { rows } = open(input)
  return freeze(rows.filter(finished).flatMap(from => {
    const { nextSkill } = from.draft.reasons.find(r => r.id === from.state.decision.reason)
    const to = rows.find(r => r.visit > from.visit && r.openedOn >= from.committedOn &&
      r.exposure === 'first' && r.draft.skill === nextSkill)
    return to && finished(to) ? [{
      from: { visit: from.visit, id: from.draft.id, rationale: from.state.decision.reason },
      to: { visit: to.visit, id: to.draft.id }, daysBetween: gap(from, to)
    }] : []
  }))
}

// Counts with their denominators. No rate, rank or trend is derived.
export function counts(input) {
  const { rows } = open(input)
  const decided = rows.filter(r => r.state.decision), done = rows.filter(finished)
  const tally = (keys, values) => Object.fromEntries(keys.map(k => [k, values.filter(v => v === k).length]))
  return freeze({
    visits: rows.length, unfinished: rows.length - decided.length, decided: decided.length,
    exposure: tally(['first', 'repeat'], rows.map(r => r.exposure)),
    results: {
      waiting: decided.length - done.length, early: done.filter(r => r.early).length,
      scheduled: done.filter(r => !r.early).length
    },
    confidence: tally(confidence, decided.map(r => r.state.decision.confidence)),
    // The skill behind a reason stays hidden until the visit is finished.
    rationaleSkills: tally(skills, done.map(r =>
      r.draft.reasons.find(x => x.id === r.state.decision.reason).nextSkill))
  })
}
