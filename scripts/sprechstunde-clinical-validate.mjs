// node scripts/sprechstunde-clinical-validate.mjs                  checks all content, guideline validity as of today
// node scripts/sprechstunde-clinical-validate.mjs --today 2027-05-01
// node scripts/sprechstunde-clinical-validate.mjs --review file.json  checks a file saved in the workbench
// Passing is not a clinical approval. Nothing is written.
import { readFileSync } from 'node:fs'
import { build, check, load } from './sprechstunde-clinical-lib.mjs'
import { workbenchData } from './sprechstunde-clinical-build.mjs'
import { verifyPacket } from '../sprechstunde/clinical-review/model.mjs'

const value = name => { const i = process.argv.indexOf(name); return i < 0 ? null : process.argv[i + 1] }
const today = value('--today') ?? new Date().toISOString().slice(0, 10), file = value('--review'), m = load()
if (!/^\d{4}-\d{2}-\d{2}$/.test(today)) throw Error('--today needs YYYY-MM-DD')
if (process.argv.includes('--review')) {
  try {
    const { valid, stale, invalid } = verifyPacket(JSON.parse(readFileSync(file, 'utf8')), workbenchData(m, build(m, today)))
    console.log(`Current: ${valid.length}. Made on older content: ${stale.join(', ') || 'none'}. Invalid: ${invalid.join(', ') || 'none'}.`)
    console.log('The reviewer’s identity is not verified here. The public review register is not changed.')
    process.exitCode = stale.length || invalid.length ? 1 : 0
  } catch (error) { console.error(error.message); process.exitCode = 1 }
} else {
  const found = check(m, today), errors = found.filter(p => p.level === 'error')
  for (const p of found) console.log(`${p.level.toUpperCase()} ${p.code} ${p.item}: ${p.message}`)
  console.log(`${errors.length} errors, ${found.length - errors.length} warnings on ${today}. Automated checks only, no clinical approval.`)
  process.exitCode = errors.length ? 1 : 0
}
