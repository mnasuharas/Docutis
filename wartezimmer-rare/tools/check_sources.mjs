// Checks every "key: place" reference in the consultations. A place in an open-access article must be a real
// heading of that article (list in simulations/source-sections.json, taken from the article XML), a table,
// or the abstract. Guidelines and product information are cited by chapter, page or question number.
import { readFileSync } from 'node:fs'
import { publications } from '../simulations/publications.mjs'
const heads = JSON.parse(readFileSync(new URL('../simulations/source-sections.json', import.meta.url)))
const norm = x => x.toLowerCase().replace(/[‐‑–—’']/g, '-').trim()
const formal = /^(?:S\. ?\d|Kap\. ?\d|Tab\. ?\d|Table ?\d|\d\.\d|Questions? \d|PICO \d|Abstract$|\d{1,2}$|§)/
export const sourceProblems = list => {
  const out = [], walk = (v, path, id) => {
    if (!v || typeof v !== 'object') return
    if (Array.isArray(v.refs)) for (const [key, place] of v.refs) {
      if (!publications[key]) { out.push(`${id} ${path}: unknown source ${key}`); continue }
      for (const p of String(place).split(';').map(x => x.trim()).filter(Boolean)) {
        if (formal.test(p)) continue
        if (!heads[key]?.some(h => norm(h).split(' > ').some(x => x.replace(/^\d+\. /, '').startsWith(norm(p))) || norm(h).includes(norm(p)))) out.push(`${id} ${path}: "${p}" is not a heading of ${key}`)
      }
    }
    for (const [k, x] of Object.entries(v)) if (k !== 'refs') walk(x, `${path}.${k}`, id)
  }
  for (const x of list) walk(x, '', x.id)
  return out
}
if (import.meta.url === `file://${process.argv[1]}`) { const { drafts } = await import('../simulations/index.mjs'); const r = sourceProblems(drafts); console.log(r.length ? r.join('\n') : `${drafts.length} consultations, every cited place exists`); process.exitCode = r.length ? 1 : 0 }
