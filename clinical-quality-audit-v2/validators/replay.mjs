// Exhaustive selections and question subsets, not permutations or browser clicks.
import { simulations } from '../../sprechstunde/simulations/index.mjs'
import { fresh, record, model, acknowledge, nextId, queue } from '../../sprechstunde/pilot/session.mjs'
import { createHash } from 'node:crypto'
const hash = o => createHash('sha256').update(JSON.stringify(o)).digest('hex')
const results = []
for (const d of simulations) {
  if (d.history.length > 8) throw Error('Bound the subset experiment for the new schema')
  for (const lang of ['de','tr','en']) {
    const feedback = new Set(), discussions = new Set(), next = new Set()
    let paths = 0, zeroHistory = 0
    const lengths = d.actions.map(a => Array.from(a.label[lang]).length)
    for (let mask=0; mask<2**d.history.length; mask++) {
      let base = fresh()
      for (const [i,q] of d.history.entries()) if (mask & (1<<i))
        base = record(base,d.id,{type:'ask',id:q.id})
      base = record(base,d.id,{type:'examine'})
      for (const a of d.actions) for (const r of d.reasons) for (const confidence of ['low','medium','high']) {
        let s = record(base,d.id,{type:'commit',action:a.id,reason:r.id,confidence})
        if (model(s,d.id,lang).stage==='pending') s=record(s,d.id,{type:'reveal'})
        const v = model(s,d.id,lang)
        if (!v.result || !v.feedback) throw Error('No reflection or discussion')
        feedback.add(hash(v.feedback))
        discussions.add(hash(v.result))
        next.add(nextId(s,d.id))
        const read = queue(acknowledge(s,d.id),lang).find(x=>x.id===d.id)
        if (read.group !== 'read') throw Error('Not read')
        paths++
        if (!mask) zeroHistory++
      }
    }
    results.push({id:d.id,lang,paths,zeroHistory,feedback:feedback.size,discussions:discussions.size,next:[...next],lengths})
  }
}
console.log(JSON.stringify(results,null,2))
