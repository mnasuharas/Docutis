import { languages, validatePack, viewFor } from '../shared/contract.mjs'
import { check, ids } from './strict.mjs'

// The next visit follows the stated reason, not the chosen action. Pack order settles ties.
export function suggest(pack, state, excludedIds) {
  validatePack(pack)
  const excluded = new Set(ids(excludedIds, 'excludedIds'))
  const current = pack.find(d => d.id === state?.id)
  check(current, 'state id')
  // The shared projection validates the state and returns a clean copy of the decision.
  const { decision } = viewFor(current, state, languages[0])
  if (!decision) return null
  const { nextSkill } = current.reasons.find(r => r.id === decision.reason)
  const open = pack.filter(d => d.id !== current.id && !excluded.has(d.id))
  return (open.find(d => d.skill === nextSkill) ?? open[0])?.id ?? null
}
