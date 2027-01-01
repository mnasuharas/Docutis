import { clinic } from './clinic.mjs'
import { simulations } from '../simulations/index.mjs'
import { simulations as commonVisits } from '../common/index.mjs'
import { rareVisits } from '../rare/index.mjs'
import { validatePack } from '../shared/contract.mjs'
import { validatePack as validateShort } from '../compact/contract.mjs'
import { simulations as previous } from '../compact/index.mjs'
import { illustrated } from './illustrated.mjs'
import { rare } from './rare.mjs'
import { common } from './common.mjs'
import { more } from './more.mjs'
import { extra } from './extra.mjs'
import { sourcesFor } from '../simulations/evidence.mjs'
import { statements } from '../simulations/checks.mjs'
import { publications } from '../rare/publications.mjs'
import { evidence } from '../common/evidence.mjs'

export const full = validatePack([...simulations, ...commonVisits, ...rareVisits])
export const short = validateShort([...illustrated, ...rare, ...common, ...more, ...extra, ...clinic])
export const pack = [...full, ...short].sort((a,b) => a.id.localeCompare(b.id))
export const drafts = new Map(pack.map(d => [d.id, d]))
if (drafts.size !== 87 || pack.length !== drafts.size || pack.some(d => d.kind !== 'simulation')) throw Error('Invalid clinic inventory')

// Consult the previous text only for a log already begun on the production V1 page.
// Restarting that ID always opens its current version.
const archive = new Map(previous.map(d => [d.id, d]))
export const resolveVisit = v => v.version === 1 && archive.has(v.id) ? archive.get(v.id) : drafts.get(v.id)

export function references(id, today) {
  const d = drafts.get(id)
  if (simulations.includes(d)) return sourcesFor(id, today)
  const library = commonVisits.includes(d) ? evidence.sources : publications
  const rows = new Map()
  for (const statement of Object.values(statements(d))) {
    for (const [key, place] of statement.refs) {
      const pub = library[key]
      const until = pub.version.match(/valid to (\S+)/)?.[1]
      const row = rows.get(key) ?? { ...pub, id: key, version: pub.version.replace(/, valid to .*/, ''), places: [], validity: until ? { until, expired: until < today } : null }
      if (!row.places.includes(place)) row.places.push(place)
      rows.set(key, row)
    }
  }
  return [...rows.values()]
}
