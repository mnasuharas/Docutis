import test from 'node:test'
import assert from 'node:assert/strict'
import {inspect,fingerprint} from '../validators/check.mjs'
const t=s=>({de:s,tr:s,en:s})
const demo={id:'toy',complaint:t('Rash'),sources:['https://example.org/synthetic']}
const check=(patch)=>inspect([{...demo,...patch}])
for(const [code,patch,kind] of [
  ['ingredient-absent',{medications:[{}]}],
  ['strength-absent',{medications:[{ingredient:'sample',requiresStrength:true}]}],
  ['exposure-window',{medications:[{ingredient:'sample',elapsedDays:2,exposedDays:9}]}],
  ['no-references',{sources:[]}],
  ['reference-format',{sources:['http://example.org']}],
  ['locale-absent',{exam:{de:'A'}}],
  ['identical-options',{actions:[{label:t('Check')},{label:t(' check ')}]}],
  ['unreachable-prerequisite',{history:[{id:'q1',reachable:false}],requiredHistory:['q1']}],
  ['snapshot-drift',{result:t('Changed'),reviewHash:fingerprint(demo)}],
  ['numeral-difference',{exam:{...t('1 mg'),tr:'2 mg'}},1],
  ['similar-options',{actions:[{label:t('inspect left hand now')},{label:t('inspect left hand now please')}]},1],
  ['possible-disclosure',{diagnosisTerms:['rash']},1],
  ['unstructured-product',{complaint:t('gel')},1],
  ['exposure-not-structured',{result:t('Treatment failed')},1],
  ['review-safety-path',{result:t('Emergency')},1],
  ['check-elicitation',{result:t('History unknown')},1],
  ['review-binding-unknown',{status:'clinician reviewed'},1]
])test(code,()=>assert.ok(check(patch).some(r=>r.code===code&&r.type===(kind?'heuristic':'structural'))))
test('decimal comma and coherent history',()=>assert.deepEqual(check({exam:{...t('1.5 mg'),de:'1,5 mg'},history:[{id:'q1'}],requiredHistory:['q1'],medications:[{ingredient:'demo',requiresStrength:true,strength:'1%',elapsedDays:3,exposedDays:2}]}),[]))
test('duplicate ids',()=>assert.equal(inspect([demo,demo])[0].code,'duplicate-id'))
test('unknown schema fails visibly',()=>assert.throws(()=>inspect([{id:'toy',foo:'x'}])))
test('external snapshot',()=>assert.equal(inspect([demo],{toy:'different'})[0].code,'snapshot-drift'))
test('staged records separate structural issues from interpretation',()=>{
  const v={id:'demo',version:2,opening:t('Unknown'),history:[],exam:[],
    meds:[{id:'m',rows:[{aspect:'indication',value:t('Example')}]}],
    steps:[{id:'s',pick:[1,1],options:['a','b'].map(x=>({grade:'supported',label:t(x)}))}],
    report:{basis:'guideline',refs:[]}}
  const rows=inspect([v])
  for(const code of ['missing-statement-source','unlinked-card'])assert.ok(rows.some(r=>r.code===code&&r.type==='structural'))
  for(const code of ['review-blind-indication','review-selection-cap'])assert.ok(rows.some(r=>r.code===code&&r.type==='heuristic'))
})
