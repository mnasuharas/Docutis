import { contentProblems, spoilers, course } from '../compat/simulations/checks.mjs'
import { validatePack, viewFor } from '../compat/shared/contract.mjs'
import { replay } from '../compat/engine/index.mjs'
import { publications } from '../simulations/publications.mjs'
import { spoilers as mine } from '../simulations/spoilers.mjs'
import { sourceProblems } from './check_sources.mjs'
Object.assign(spoilers, mine)
for (const id of process.argv.slice(2)) { const d = (await import(`../simulations/${id}.mjs`)).default; try { validatePack([d]) } catch (e) { console.log(id, e.message); continue }
  console.log(id, JSON.stringify(contentProblems(d, publications).map(x => x.message)), sourceProblems([d])); viewFor(d, replay(d, course(replay, d), 0), 'tr')
  for (const s of d.steps) for (const o of s.options) if (/(?:kes|sil|başla|ver|bırak|değiştir|iste|al|geç|düşür|söyle|ara|gönder|kapat)m[ea](?:[,.]|$)/.test(o.label.tr)) console.log('tr label', s.id, o.id)
  if (d.followup.delayDays !== 0) for (const m of d.meds) if (!['use','regimen','site','duration','start'].some(k => m.rows.some(r => r.aspect === k))) console.log('med', m.id) }
