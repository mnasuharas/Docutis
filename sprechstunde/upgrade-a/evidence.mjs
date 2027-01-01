// Source rows for the debrief, same shape as `references` in pilot/catalogue.mjs. Runs in the browser, so no Node API here.
import { statements } from '../simulations/checks.mjs'
import { v2Visits } from './index.mjs'
import { publications } from './publications.mjs'

export const references = (id, today) => {
  const rows = new Map()
  for (const s of Object.values(statements(v2Visits.find(d => d.id === id)))) for (const [key, place] of s.refs) {
    const pub = publications[key], until = pub.version.match(/valid to (\S+)/)?.[1]
    const row = rows.get(key) ?? { ...pub, id: key, version: pub.version.replace(/, valid to .*/, ''), places: [], validity: until ? { until, expired: until < today } : null }
    if (!row.places.includes(place)) row.places.push(place)
    rows.set(key, row)
  }
  return [...rows.values()]
}
