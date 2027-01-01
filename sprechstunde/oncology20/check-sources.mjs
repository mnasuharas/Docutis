// Checks every "key: place" reference. A place in a fully read article must be a real heading of that article
// (source-sections.json, taken from the article XML). Guidelines are cited by PDF page, everything else as abstract.
import { readFileSync } from 'node:fs'
import { statements } from '../simulations/checks.mjs'
import { publications } from './publications.mjs'
const heads = JSON.parse(readFileSync(new URL('./source-sections.json', import.meta.url)))
const norm = x => x.toLowerCase().replace(/[‐‑–—’']/g, '-').trim()
const pages = /^S\. \d+(?:[–-]\d+)?(?:, \d+(?:[–-]\d+)?)*$/
export const sourceProblems = list => {
  const out = []
  for (const d of list) for (const [path, s] of Object.entries(statements(d))) for (const [key, place] of s.refs) {
    const pub = publications[key], at = `${d.id} ${path} ${key}: "${place}"`
    if (!pub) { out.push(`${at} unknown source`); continue }
    if (pub.read === 'abstract' && place !== 'Abstract') out.push(`${at} only the abstract was read`)
    if (pub.read === 'pages' && !pages.test(place)) out.push(`${at} needs a page`)
    if (pub.read === 'full' && !heads[key]?.some(h => h.split(' > ').some(x => norm(x).startsWith(norm(place))))) out.push(`${at} is not a heading`)
  }
  return out
}
// Same rows as `references` in pilot/catalogue.mjs, which does not know these visits before integration.
export const references = (d, today) => {
  const rows = new Map()
  for (const s of Object.values(statements(d))) for (const [key, place] of s.refs) {
    const pub = publications[key], until = pub.version.match(/valid to (\S+)/)?.[1]
    const row = rows.get(key) ?? { ...pub, id: key, version: pub.version.replace(/, valid to .*/, ''), places: [], validity: until ? { until, expired: until < today } : null }
    if (!row.places.includes(place)) row.places.push(place)
    rows.set(key, row)
  }
  return [...rows.values()]
}
