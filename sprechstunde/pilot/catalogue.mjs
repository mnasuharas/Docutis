import { clinic } from './clinic.mjs'
import { simulations } from '../simulations/index.mjs'
import { simulations as commonVisits } from '../common/index.mjs'
import { rareVisits } from '../rare/index.mjs'
import { register } from './registry.mjs'
import { full as primary, short as primaryShort } from '../primary24/index.mjs'
import { references as primaryRefs } from '../primary24/evidence.mjs'
import { oncologyVisits, publications as oncology } from '../oncology20/index.mjs'
import { systemicVisits } from '../systemic20/index.mjs'
import { publications as systemic } from '../systemic20/publications.mjs'
import { v2Visits, compactVisits } from '../infections24/index.mjs'
import { publications as infections, matrix } from '../infections24/sources.mjs'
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

// Add only reviewed replacement modules here. No dynamic module requests on Pages.
const upgrades = []
export const baseline = [...simulations, ...commonVisits, ...rareVisits, ...primary, ...oncologyVisits, ...systemicVisits, ...v2Visits]
export const originalShort = [...illustrated, ...rare, ...common, ...more, ...extra, ...clinic, ...primaryShort, ...compactVisits]
const registry = register(baseline, originalShort, previous, upgrades)
export const pack = registry.pack
export const drafts = registry.drafts
export const resolveVisit = registry.resolveVisit
export const full = pack.filter(d => d.version === 2)
export const short = pack.filter(d => d.version === 1)

export function references(id, today) {
  const d = drafts.get(id)
  if (registry.routes.has(id)) return registry.routes.get(id)(id,today)
  if (simulations.includes(d)) return sourcesFor(id, today)
  if (primary.includes(d) || primaryShort.includes(d)) return primaryRefs(id, today)
  const library = commonVisits.includes(d) ? evidence.sources : oncologyVisits.includes(d) ? oncology
    : systemicVisits.includes(d) ? systemic : matrix[id] ? infections : publications
  const rows = new Map()
  function add(key, place) {
    const pub = library[key]
    if (!pub) throw Error(id + ' has no reference for ' + key)
    const until = pub.version.match(/valid to (\d{4}-\d{2}-\d{2})/)?.[1]
    const row = rows.get(key) ?? { ...pub, id:key, version:pub.version.replace(/, valid to .*/, ''), places:[],
      validity:until ? { until, expired:until < today } : null }
    if (place && !row.places.includes(place)) row.places.push(place)
    rows.set(key,row)
  }
  for (const statement of Object.values(statements(d))) for (const [key,place] of statement.refs) add(key,place)
  for (const key of matrix[id] ?? []) add(key,library[key].section)
  return [...rows.values()]
}
