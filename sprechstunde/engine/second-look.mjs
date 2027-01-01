import { focusOf, validatePack, validateState } from '../shared/contract.mjs'
import { check, ids } from './strict.mjs'

// The next visit trains what this one left open. Pack order settles ties. The reason is never shown as a rating.
export function suggest(pack, state, excludedIds) {
  validatePack(pack)
  const excluded = new Set(ids(excludedIds, 'excludedIds'))
  const current = pack.find(d => d.id === state?.id)
  check(current, 'state id')
  validateState(current, state)
  const open = pack.filter(d => d.id !== current.id && !excluded.has(d.id)), focus = focusOf(current, state)
  return (open.find(d => d.skill === focus) ?? open[0])?.id ?? null
}
