import { fixtures } from '../../shared/fixtures.mjs'
import { validatePack } from '../../shared/contract.mjs'

export { fixtures }
export const commit = (reason = 'r01', day = 0, rest = {}) =>
  ({ type: 'commit', action: 'a01', reason, confidence: 'medium', day, ...rest })
export const ask = id => ({ type: 'ask', id })
export const examine = { type: 'examine' }
export const reveal = { type: 'reveal' }
export const decided = (reason, day, rest) => [examine, commit(reason, day, rest)]

// Neutral variants of the shared fixture: fx-001 onward, one per listed skill.
export const packOf = (skills, delays = []) => validatePack(skills.map((skill, i) => ({
  ...structuredClone(fixtures[0]), id: 'fx-' + String(i + 1).padStart(3, '0'), skill,
  delayDays: delays[i] ?? 2
})))

export const visit = (id, openedOn, events = []) => ({ id, version: 1, openedOn, events })

export function deepFreeze(value) {
  if (value && typeof value === 'object') {
    Object.values(value).forEach(deepFreeze)
    Object.freeze(value)
  }
  return value
}

// Same structure and ids, every learner-facing text and source replaced.
export function reworded(pack, mark) {
  const copy = structuredClone(pack)
  const text = value => { for (const lang of ['de', 'tr', 'en']) value[lang] = mark + lang }
  for (const d of copy) {
    for (const key of ['complaint', 'exam', 'feedback', 'result']) text(d[key])
    for (const q of d.history) { text(q.question); text(q.answer) }
    for (const row of [...d.actions, ...d.reasons]) text(row.label)
  }
  return validatePack(copy)
}

// Small seeded generator so that random runs repeat exactly.
export function random(seed) {
  return n => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
    return Math.floor(seed / 2 ** 32 * n)
  }
}
