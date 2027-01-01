// Tests only. Checks every "key: place" reference against how far the source was read. Articles and web pages are cited by a
// real heading (source-sections.json), guidelines by PDF page, product information by section, the rest as abstract.
import { readFileSync } from 'node:fs'
import { statements } from '../simulations/checks.mjs'
import { publications } from './publications.mjs'
const heads = JSON.parse(readFileSync(new URL('./source-sections.json', import.meta.url)))
const norm = x => x.toLowerCase().replace(/[‐‑–—’']/g, '-').trim()
const wrong = {
  abstract: place => place !== 'Abstract',
  pages: place => !/^S\. \d+(?:[–-]\d+)?(?:, \d+(?:[–-]\d+)?)*$/.test(place),
  label: place => !/^Abschnitt [4-6](\.\d+)*$/.test(place),
  full: (place, key) => !heads[key]?.some(h => h.split(' > ').some(x => norm(x).startsWith(norm(place))))
}
wrong.web = wrong.full
export const sourceProblems = list => list.flatMap(d => Object.entries(statements(d)).flatMap(([path, s]) => s.refs.flatMap(([key, place]) => {
  const pub = publications[key], at = `${d.id} ${path} ${key}: "${place}"`
  return !pub ? [at + ' unknown source'] : wrong[pub.read](place, key) ? [`${at} does not fit a source read as ${pub.read}`] : []
})))
