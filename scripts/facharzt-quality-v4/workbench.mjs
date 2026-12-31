// Builds the review page. One HTML file, no dependencies, no network.
//   node scripts/facharzt-quality-v4/workbench.mjs [output.html]
import fs from 'node:fs'
import { pathToFileURL } from 'node:url'
import { items } from './workbench-data.mjs'
const read = (f) => fs.readFileSync(new URL(f, import.meta.url), 'utf8')
export const target = new URL('../../docs/facharzt-quality-v4/fach-quality-review.html', import.meta.url)
export function buildPage(rows = items) {
  const generated = JSON.parse(read('../../docs/facharzt-quality-v4/verification-ledger.json')).accessDate
  const data = JSON.stringify({ generated, items: rows }).replace(/</g, '\\u003c').replace(/\u2028|\u2029/g, ' ')
  const logic = read('./review-decisions.mjs').replace(/^export /gm, '')
  return read('./workbench.html').replace('__DECISIONS__', () => logic).replace('__DATA__', () => data)
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const out = process.argv[2] || target
  fs.writeFileSync(out, buildPage())
  console.log(`${items.length} items written`)
}
