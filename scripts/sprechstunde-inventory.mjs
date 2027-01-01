// Offline review export. No changes to the learner bundle, attestations or source registers.
import { pack, references } from '../sprechstunde/pilot/catalogue.mjs'
import { expected } from '../sprechstunde/pilot/registry.mjs'
const today = process.argv[2] ?? new Date().toISOString().slice(0,10)
if (!/^\d{4}-\d{2}-\d{2}$/.test(today) || new Date(today).toISOString().slice(0,10) !== today) throw Error('Expected ISO date')
const origin = [[12,388],[718,390],[744,391],[762,392],[783,393],[818,398],[844,399],[870,401],[890,402],[914,400],[950,413]]
const cases = pack.map((d,i) => {
  if (d.id !== expected[i] || d.status !== 'clinician review required') throw Error(d.id)
  const sources = d.sources ? d.sources.map(url=>({url})) : references(d.id,today)
  if (!sources.length || sources.some(s=>new URL(s.url).protocol !== 'https:')) throw Error('Sources for ' + d.id)
  return { id:d.id, originalPR:origin.find(([end])=>Number(d.id.slice(4))<=end)[1],
    version:d.version, status:d.status, opening:d.opening ?? d.complaint,
    objective:d.report?.objective ?? d.feedback, sources }
})
for (const lang of ['de','tr','en']) {
  if (new Set(cases.map(c=>c.opening[lang].trim())).size !== expected.length) throw Error('Opening collision in ' + lang)
}
const flagged = predicate => cases.flatMap(c=>c.sources.filter(predicate).map(s=>[c.id,s.id]))
console.log(JSON.stringify({today, total:cases.length, v2:cases.filter(c=>c.version===2).length,
  compact:cases.filter(c=>c.version===1).length, expired:flagged(s=>s.validity?.expired),
  abstractOnly:flagged(s=>s.read==='abstract'), cases},null,2))
