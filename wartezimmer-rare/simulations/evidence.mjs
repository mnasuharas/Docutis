// Evidence map and source list for sim-751 to sim-762, in the shape of sprechstunde/simulations/evidence.mjs.
import { review } from '../compat/shared/contract.mjs'
import { statements } from '../compat/simulations/checks.mjs'
import { drafts } from './index.mjs'
import { publications } from './publications.mjs'

export const checkedOn = '2026-12-31'
const cite = ([id, locator]) => { if (!publications[id]) throw Error('Unknown source ' + id); return { ...publications[id], locator } }
export const evidence = Object.fromEntries(drafts.map(d => [d.id, {
  status: review, checkedOn, gaps: d.gaps,
  fields: Object.fromEntries(Object.entries(statements(d)).map(([path, s]) => [path, s.refs.map(cite)]))
}]))

export function sourcesFor(id, today) {
  const rows = new Map()
  for (const { refs } of Object.values(statements(drafts.find(d => d.id === id)))) for (const [key, place] of refs) {
    const row = rows.get(key) ?? { id: key, ...publications[key], places: [] }
    for (const part of place.split(/;\s*/)) if (!row.places.includes(part)) row.places.push(part)
    rows.set(key, row)
  }
  return [...rows.values()].map(row => {
    const until = row.version.match(/valid to (\S+)/)?.[1]
    row.places.sort((a, b) => a.localeCompare(b, 'de', { numeric: true }))
    return { ...row, version: row.version.replace(/, valid to .*/, ''), validity: until ? { until, expired: until < today } : null }
  })
}
