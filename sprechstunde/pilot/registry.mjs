// Fixed slots, independent of registration order. A V1 event log always keeps its own questions.
import { freeze } from '../engine/strict.mjs'
import { validatePack, review } from '../shared/contract.mjs'
import { validatePack as validateShort } from '../compact/contract.mjs'

const range = (start, end) => Array.from({length:end-start+1}, (_,i) => 'sim-' + String(start+i).padStart(3,'0'))
export const expected = [[1,12],[701,718],[721,744],[751,762],[781,783],[801,818],[821,844],[851,870],[871,890],[891,914],[921,950]].flatMap(([a,b]) => range(a,b))
export const assignments = {
  a:[...range(701,718), ...range(781,783)],
  b:[...range(801,818), ...range(829,834)],
  c:[...range(835,844), ...range(901,914)]
}

export function register(detailed, compact, legacy, upgrades) {
  const all = [...validatePack(detailed), ...validateShort(compact)]
  const drafts = new Map(all.map(d => [d.id,d]))
  const archive = new Map([...validateShort(legacy), ...compact].map(d => [d.id,d]))
  const routes = new Map()
  if (drafts.size !== expected.length || all.length !== drafts.size ||
      expected.some(id => !drafts.has(id)) || all.some(d => d.kind !== 'simulation' || d.status !== review))
    throw Error('Invalid clinic inventory')
  const slots = Object.values(assignments).flat()
  if (compact.length !== slots.length || slots.some(id => drafts.get(id)?.version !== 1)) throw Error('Unexpected compact slots')
  for (const { owner, v2Visits, references } of upgrades) {
    const ids = assignments[owner]
    if (!ids || ids.length !== v2Visits.length || typeof references !== 'function') throw Error('Incomplete replacement pack')
    for (const d of validatePack(v2Visits)) {
      if (!ids.includes(d.id) || drafts.get(d.id)?.version !== 1 || d.kind !== 'simulation' ||
          !d.history.some(q => q.after) || !d.followup || !d.steps.some(s => s.kind === 'management' || s.kind === 'urgency'))
        throw Error('Invalid or duplicate replacement ' + d.id)
      drafts.set(d.id,d)
      routes.set(d.id,references)
    }
  }
  const pack = expected.map(id => freeze(drafts.get(id)))
  const resolveVisit = v => v.version === 1 ? archive.get(v.id) : drafts.get(v.id)
  return { drafts, pack, routes, resolveVisit }
}
