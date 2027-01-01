// Checks every "key: place" reference in the consultations. A place in an open-access article must be a real
// heading of that article (list in source-sections.json, taken from the article XML), a numbered table or box,
// or the abstract. Guidelines read as PDF and product information are cited by chapter, page or table number.
import { readFileSync } from 'node:fs'
import { publications } from './publications.mjs'
const heads = JSON.parse(readFileSync(new URL('./source-sections.json', import.meta.url)))
const norm = x => x.toLowerCase().replace(/[‐‑–—’']/g, '-').replace(/\s+/g, ' ').trim()
const printed = /^(?:S\. ?\d|Kap\. ?\d|Tab\. ?\d|Empf\. ?\d|\d\.\d|Recommendations? \d)/
export const sourceProblems = list => {
  const out = [], walk = (v, path, id) => {
    if (!v || typeof v !== 'object') return
    if (Array.isArray(v.refs)) for (const [key, place] of v.refs) {
      if (!publications[key]) { out.push(`${id} ${path}: unknown source ${key}`); continue }
      const own = heads[key]
      for (const p of String(place).split(';').map(x => x.trim()).filter(Boolean)) {
        if (!own) { if (!printed.test(p) && !/^(?:\d{1,2}(?:\.\d)?|Abstract)(?:[, ]|$)/.test(p) && !/^Tab\. ?\d/.test(p.split(',')[0])) out.push(`${id} ${path}: "${p}" has no chapter, page or table in ${key}`); continue }
        if (!own.some(h => norm(h) === norm(p) || norm(h).split(' > ').some(x => x.replace(/^[\d.]+ /, '').startsWith(norm(p))) || norm(h).includes(norm(p)))) out.push(`${id} ${path}: "${p}" is not a heading of ${key}`)
      }
      if (/abstract only/.test(publications[key].title) && place !== 'Abstract') out.push(`${id} ${path}: only the abstract of ${key} was read`)
    }
    for (const [k, x] of Object.entries(v)) if (k !== 'refs') walk(x, `${path}.${k}`, id)
  }
  for (const x of list) walk(x, '', x.id)
  return out
}
