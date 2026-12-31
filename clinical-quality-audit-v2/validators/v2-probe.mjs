import {inspect} from "./check.mjs"
// Run only with an inspected, trusted commit. Load the staged visit directly from Git.
import {registerHooks} from 'node:module'
import {execFileSync} from 'node:child_process'
import {createHash} from 'node:crypto'
const sha=process.argv[2]??'6112210cbe72359fc5dc363728e3d5850313d9d2'
if(!/^[0-9a-f]{40}$/.test(sha))throw Error('Supply a full trusted commit hash')
registerHooks({
  resolve(name,ctx,next){
    if(name.startsWith('audit:/')||ctx.parentURL?.startsWith('audit:/'))
      return {url:new URL(name,ctx.parentURL).href,shortCircuit:true}
    return next(name,ctx)
  },
  load(url,ctx,next){
    if(!url.startsWith('audit:/sprechstunde/'))return next(url,ctx)
    const source=execFileSync('git',['show',sha+':'+new URL(url).pathname.slice(1)],{encoding:'utf8'})
    return {format:'module',source,shortCircuit:true}
  }
})
const {simulations}=await import('audit:/sprechstunde/simulations/index.mjs')
const {replay}=await import('audit:/sprechstunde/engine/encounter.mjs')
const {viewFor}=await import('audit:/sprechstunde/shared/contract.mjs')
const d=simulations.find(s=>s.id==='sim-001')
const view=(events,lang)=>viewFor(d,replay(d,events,0),lang)
const ask=id=>({type:'ask',id})
const commit=(step,...picks)=>({type:'commit',picks,step,confidence:step==='d01'?'high':null,day:0})
const rows=[]
for(const l of ['de','tr','en']){
  const med=view([ask('q03')],l).meds[0]
  for(const choice of d.steps[1].options){
    const events=[{type:'examine',id:'e01'},commit('d01','a01'),commit('d02',choice.id),commit('d03','a01','a02'),commit('d04','a01'),{type:'resume'},commit('d05','a02')]
    const v=view(events,l)
    const before=view([ask('q09'),...events],l)
    const after=view([...events.slice(0,3),ask('q09'),...events.slice(3)],l)
    const initial=x=>x.steps[1].options.find(o=>o.id===choice.id).grade
    rows.push({lang:l,choice:choice.id,stage:v.stage,asked:v.history.length,
      without:initial(v),before:initial(before),late:initial(after),scene:createHash('sha256').update(JSON.stringify(v.scene)).digest('hex'),
      returnGrade:v.steps.at(-1).options.find(o=>o.id==='a02').grade,
      indicationAfterQ03:med.rows.find(r=>r.aspect==='indication').value})
  }
}
console.log(JSON.stringify({sha,warnings:inspect(simulations),pack:simulations.map(s=>s.id),rows},null,2))
