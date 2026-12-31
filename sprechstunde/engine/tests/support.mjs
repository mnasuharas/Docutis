import { fixtures } from '../../shared/fixtures.mjs'
import { validatePack } from '../../shared/contract.mjs'

export { fixtures }
export const ask = id => ({ type: 'ask', id })
export const examine = (id = 'e01') => ({ type: 'examine', id })
export const order = (id = 'i01') => ({ type: 'test', id })
export const resume = { type: 'resume' }
export const commit = (step = 'd01', picks = ['a01'], day = 0, rest = {}) =>
  ({ type: 'commit', step, picks, confidence: step === 'd01' ? 'medium' : null, day, ...rest })
// First visit complete with the given plan.
export const first = (day = 0, plan = 'a02') => [examine(), commit('d01', ['a01'], day), commit('d02', [plan], day)]

// Neutral variants of the shared fixture: fx-001 onward.
export const packOf = (count, change = () => {}) => validatePack(Array.from({ length: count }, (_, i) => {
  const d = { ...structuredClone(fixtures[0]), id: 'fx-' + String(i + 1).padStart(3, '0') }
  change(d, i)
  return d
}))

export function deepFreeze(value) {
  if (value && typeof value === 'object') {
    Object.values(value).forEach(deepFreeze)
    Object.freeze(value)
  }
  return value
}

// Same structure and ids, every text replaced.
export function reworded(draft, mark) {
  const copy = structuredClone(draft)
  const walk = v => { if (!v || typeof v !== 'object') return; if (typeof v.de === 'string') for (const l of ['de', 'tr', 'en']) v[l] = mark + l; else Object.values(v).forEach(walk) }
  walk(copy)
  return validatePack([copy])[0]
}
