// Checks every "key: place" reference in the consultations. A place must be a real heading, table or part of the article
// or page it names (list in source-sections.json, noted while reading). Guidelines and product information read as PDF are
// cited by printed chapter, recommendation, table or page number. For tests only.
import { readFileSync } from 'node:fs'
import { publications } from './evidence.mjs'
const heads = JSON.parse(readFileSync(new URL('./source-sections.json', import.meta.url)))
const norm = x => x.toLowerCase().replace(/[‐‑–—’']/g, '-').replace(/\s+/g, ' ').trim()
const printed = /^(?:S\. ?\d|Tab\. ?\d|Empf\. ?\d|\d{1,2}\.\d|Section [IVX]+, Rec\. \d|Quality statement \d)/
// Short names for the question headings of DermNet pages.
const short = { causes: 'what causes', diagnosis: 'diagnos', outlook: 'what is the outlook', prevention: 'prevent', 'clinical features': 'what are the clinical features', 'differential diagnosis': 'what is the differential diagnosis', treatment: 'what is the treatment', outcome: 'what is the outcome', complications: 'what are the complications' }
export const sourceProblems = list => {
  const out = [], walk = (v, path, id) => {
    if (!v || typeof v !== 'object') return
    if (Array.isArray(v.refs)) for (const [key, place] of v.refs) {
      if (!publications[key]) { out.push(`${id} ${path}: unknown source ${key}`); continue }
      const own = heads[key]
      for (const p of String(place).split(';').map(x => x.trim()).filter(Boolean)) {
        if (!own) { if (!printed.test(p) && p !== 'Abstract') out.push(`${id} ${path}: "${p}" has no chapter, table or page in ${key}`); continue }
        const wanted = [norm(p), /dermnetnz/.test(publications[key].url) ? short[norm(p)] : null].filter(Boolean)
        if (!own.some(h => wanted.some(w => norm(h).includes(w)))) out.push(`${id} ${path}: "${p}" is not a heading of ${key}`)
      }
    }
    for (const [k, x] of Object.entries(v)) if (k !== 'refs') walk(x, `${path}.${k}`, id)
  }
  for (const x of list) walk(x, '', x.id)
  return out
}
