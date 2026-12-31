// Optional network check: node sprechstunde/evidence/verify-sources.mjs [folder with PMC*.xml]
// Without a folder it fetches article XML from the PMC open data bucket. Behind a proxy set NODE_USE_ENV_PROXY=1.
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { check, facts, parse } from './sources.mjs'

const here = new URL('.', import.meta.url)
const json = name => JSON.parse(readFileSync(new URL(name, here), 'utf8'))
const maps = readdirSync(new URL('maps/', here)).map(f => json('maps/' + f))
// Retain source verification for archived evidence without putting it back in the candidate list.
for (const name of readdirSync(here).filter(f => /^held-case-.*\.json$/.test(f))) maps.push(json(name))
const leads = json('external-leads.json')
const jobs = [
  ...maps.map(m => ({ id: m.caseId, pmcid: m.source.pmcid, doi: m.source.doi, facts: facts(m), figures: m.record.sourceFigures.map(f => f.replace(/ ?[A-Fa-f]$/, '')) })),
  ...leads.map(l => ({ id: l.id, pmcid: l.id, doi: l.doi, facts: [l.consent, l.course].filter(f => f.anchor), figures: l.figures, blocked: l.disposition === 'blocked' }))
]
const bucket = 'https://pmc-oa-opendata.s3.amazonaws.com/'
const folder = process.argv[2]

async function load(pmcid) {
  if (folder) return existsSync(join(folder, pmcid + '.xml')) ? readFileSync(join(folder, pmcid + '.xml'), 'utf8') : null
  const list = await (await fetch(`${bucket}?prefix=${pmcid}.`)).text()
  const keys = [...list.matchAll(/<Key>([^<]+\.xml)<\/Key>/g)].map(m => m[1])
  const version = key => Number(key.match(/\.(\d+)\//)?.[1] ?? 0)
  const key = keys.sort((a, b) => version(b) - version(a))[0]
  if (!key) return null
  const response = await fetch(bucket + key)
  return response.ok ? response.text() : null
}

let failed = 0, unread = 0, checked = 0
const queue = [...jobs]
await Promise.all(Array.from({ length: 6 }, async () => {
  for (let job; (job = queue.shift());) {
    const xml = await load(job.pmcid).catch(() => null)
    if (!xml) { unread++; console.log(`${job.id}: article text not reachable`); continue }
    const problems = check(parse(xml), job).filter(p => !(job.blocked && p.startsWith('licence')))
    checked += job.facts.length
    if (problems.length) { failed++; console.log(`${job.id}: ${problems.join(' | ')}`) }
  }
}))
console.log(`${jobs.length - unread} of ${jobs.length} articles read, ${checked} anchors checked, ${failed} records with a mismatch`)
process.exitCode = failed || unread ? 1 : 0
