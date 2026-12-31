import {readFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {pathToFileURL} from 'node:url'
import {resolve} from 'node:path'

const langs=['de','tr','en']
const words=s=>new Set(s.toLowerCase().match(/[\p{L}\d]+/gu)??[])
const norm=s=>s.toLowerCase().trim().replace(/\s+/g,' ')
export const fingerprint=d=>{
  const {reviewHash,status,reviewedAt,...body}=d
  return createHash('sha256').update(JSON.stringify(body)).digest('hex')
}
export function inspect(input,baseline={}) {
  if(!Array.isArray(input)||!input.length) throw Error('Expected a nonempty array. Supply a documented adapter.')
  const findings=[],ids=new Set()
  for (const d of input) {
    if(!d?.id || !(d.opening || d.complaint || d.medications || d.actions || d.result)) throw Error('Unsupported record, supply an adapter')
    const add=(code,field,type='structural')=>findings.push({id:d.id,code,field,type})
    const warn=(code,field)=>add(code,field,'heuristic')
    if(ids.has(d.id))add('duplicate-id','id')
    ids.add(d.id)
    const staged=d.version===2 && Array.isArray(d.steps)
    if (staged) {
      const checkRefs=(node,path)=>{
        if(!node||typeof node!=='object')return
        if(node.basis&&!['interpretation','open'].includes(node.basis)&&!node.refs?.length)add('missing-statement-source',path)
        for(const [k,v]of Object.entries(node))checkRefs(v,path+'.'+k)
      }
      checkRefs(d,'draft')
      for(const m of d.meds??[]){
        if(!d.history?.some(q=>q.med===m.id))add('unlinked-card',m.id)
        if(!m.rows.some(r=>r.aspect==='ingredient'))warn('check-card-ingredient',m.id)
        if(!m.rows.some(r=>r.aspect==='strength'))warn('check-card-strength',m.id)
        for(const r of m.rows){
          if(r.from&&![...d.history,...d.exam].some(x=>x.id===r.from))add('unreachable-prerequisite',m.id+'.'+r.aspect)
          if(r.aspect==='indication'&&!r.from)warn('review-blind-indication',m.id)
        }
      }
      for(const step of d.steps){
        const opts=step.options
        if(opts.filter(o=>o.grade==='supported').length>step.pick[1])warn('review-selection-cap',step.id)
        if(step.kind==='management'&&opts.some(o=>/pregnan|contracept|schwanger|verhütung/i.test(JSON.stringify(o)))&&!opts.some(o=>o.adjust?.length))warn('review-safety-path',step.id)
      }
    } else if (!Array.isArray(d.sources)||!d.sources.length) add('no-references','sources')
    else for(const s of d.sources) if(typeof s!=='string'||!URL.canParse(s)||new URL(s).protocol!=='https:')add('reference-format','sources')
    const digest=d.reviewHash??baseline[d.id]
    if(digest && fingerprint(d)!==digest) add('snapshot-drift','content')
    if(d.status==='clinician reviewed'&&!d.reviewHash) warn('review-binding-unknown','status')
    for(const [i,m] of (d.medications??[]).entries()){
      const f='medications.'+i
      if(!m.ingredient?.trim())add('ingredient-absent',f)
      if(m.requiresStrength && !String(m.strength??'').trim())add('strength-absent',f)
      if(Number.isFinite(m.elapsedDays)&&Number.isFinite(m.exposedDays)&&
        (m.elapsedDays<0||m.exposedDays<0||m.exposedDays>m.elapsedDays)) add('exposure-window',f)
    }
    const known=new Set((d.history??[]).filter(h=>h.reachable!==false).map(h=>h.id))
    for(const k of d.requiredHistory??[]) if(!known.has(k))add('unreachable-prerequisite',k)
    const scan=(x,path)=>{
      if(!x||typeof x!=='object')return
      if(langs.some(l=>typeof x[l]==='string')){
        if(langs.some(l=>!x[l]?.trim()))add('locale-absent',path)
        else if(new Set(langs.map(l=>(x[l].match(/\d+(?:[.,]\d+)?/g)??[]).map(v=>v.replace(',','.')).join('|'))).size>1)warn('numeral-difference',path)
      }else for(const [k,v]of Object.entries(x))scan(v,path+'.'+k)
    }
    scan(d,'record')
    for(const l of langs) {
      for(const f of ['actions','reasons',...(staged?d.steps:[])]){
        const group=typeof f==="string"?f:f.id
        const labels=(d[f]??f.options??[]).map(x=>x.label?.[l]).filter(Boolean)
        for(const [i,a] of labels.entries()) for(const b of labels.slice(i+1)){
          const x=words(a),y=words(b)
          if(norm(a)===norm(b))add('identical-options',group+'.'+l)
          else if([...x].filter(t=>y.has(t)).length/new Set([...x,...y]).size>=0.75)warn('similar-options',group+'.'+l)
        }
      }
      const blind=[d.opening?.[l],d.complaint?.[l],d.feedback?.[l]].join(' ').toLowerCase()
      if((d.diagnosisTerms??[]).some(t=>t&&blind.includes(t.toLowerCase())))warn('possible-disclosure',l)
    }
    const hx=(d.history??[]).map(h=>h.answer?.en).join(' ')
    const text=[d.complaint?.en,hx,d.result?.en].join(' ')
    if(!staged&&/\b(gel|cream|ointment|tablets?)\b/i.test(text)&& !d.medications?.some(m=>m.ingredient))
      warn('unstructured-product','history')
    if(/fail|ineffective|response is judged/i.test(d.result?.en??'')&&!d.medications?.some(m=>m.ingredient&&m.exposedDays>0))
      warn('exposure-not-structured','result')
    if(/urgent|emergency|transfer|vision loss|immediate/i.test(text)&&!d.safetyBranches?.length)warn('review-safety-path','actions')
    if(/not been asked|unknown|not known/i.test(d.result?.en??''))warn('check-elicitation','result')
  }
  return findings
}
if(process.argv[1] && pathToFileURL(resolve(process.argv[1])).href===import.meta.url) {
  const [file,base]=process.argv.slice(2)
  const input=!file?(await import('../../sprechstunde/simulations/index.mjs')).simulations:
    file.endsWith('.json')?JSON.parse(readFileSync(file,'utf8')):
    await import(pathToFileURL(resolve(file))).then(m=>m.simulations??m.default)
  const rows=inspect(input,base?JSON.parse(readFileSync(base,'utf8')):{})
  console.log(JSON.stringify({count:input.length,hashes:Object.fromEntries(input.map(d=>[d.id,fingerprint(d)])),rows},null,2))
  if(rows.some(r=>r.type==='structural'))process.exitCode=1
}
