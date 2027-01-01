import { expected } from '../sprechstunde/pilot/registry.mjs'
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { replay } from '../sprechstunde/engine/index.mjs'
import { languages, available, judge, sceneOf, viewFor, review } from '../sprechstunde/shared/contract.mjs'
import { course, paths, statements } from '../sprechstunde/simulations/checks.mjs'
import { v2Visits } from '../sprechstunde/grok-outpatient30/index.mjs'
import { readiness, reviewCandidates, integrationReady } from '../sprechstunde/grok-outpatient30/readiness.mjs'
import { matrix } from '../sprechstunde/grok-outpatient30/evidence.mjs'

const filler = /aktuelle hauptbeschwerde|befund (?:wurde )?(?:dokumentiert|erfasst)|wirkstoff (?:noch|unklar)|angabe ändert die heutige|seit mehreren wochen bis monaten|güncel ana yakınma|bulgu (?:kaydedildi|belgelendi)|etken madde henüz|kaynak nota dayanır|current main complaint|finding[s]? (?:was |were )?(?:documented|recorded)|(?:active )?ingredient (?:not yet|still to be)|rests on the source note|this detail changes today|agreed plan was implemented|typical primary lesions would be missing|new warning signs or a different course/i
test('reject former neutral boilerplate even inside longer statements', () => {
  for (const bad of ['Aktuelle Hauptbeschwerde','Nägel beurteilt, Befund dokumentiert','Wirkstoff noch zu klären','Güncel ana yakınma','Tırnaklar değerlendirildi, bulgu kaydedildi','Etken madde henüz netleşmedi','Current main complaint','Finding documented','Active ingredient not yet identified','Ingredient still to be clarified','The main decision of this case rests on the source note.']) assert.match(bad, filler)
  assert.doesNotMatch('Seit 5 Wochen laterale Pusteln', filler)
})

// Count repeated occurrences after the first in DIFFERENT cases, per language.
// Exclude UI prompts, note mirrors, references, standard precautions and short terminology.
export function duplication(pack) {
  const groups = {
    answers:/^history\.\w+\.answer$/, exam:/^exam\..*\.findings\..*text$/,
    therapy:/^report\.medication\.text$|^steps\..*\.options\.\w+\.label$/,
    results:/^tests\..*\.result\.text$/, course:/^followup\.scenes\..*text$/,
    teaching:/\.why\.text$|^report\.(takeaway|detail|reconsider|changes|followup).*text$/
  }
  const counts = {}
  for (const [group, pattern] of Object.entries(groups)) {
    const seen = new Set()
    let total = 0, repeated = 0
    for (const d of pack) {
      const current = new Set()
      for (const [key,label] of Object.entries(paths(d))) if (pattern.test(key)) for (const lang of languages) {
        const words = label[lang].toLocaleLowerCase(lang).match(/[\p{L}\p{N}]+/gu) || []
        if (words.length >= 5) current.add(lang+' '+words.join(' '))
      }
      for (const item of current) { total++; if (seen.has(item)) repeated++; seen.add(item) }
    }
    counts[group] = [repeated,total]
  }
  return counts
}

test('isolation, review gates and cross-case clinical duplication', () => {
  assert.equal(Object.keys(readiness).length,26)
  assert.equal(new Set(v2Visits.map(d=>d.id)).size,30)
  assert.equal(expected.length,205)
  assert.equal(expected.filter(id=>!v2Visits.some(d=>d.id===id)).length,175)
  assert.equal(new Set([...expected,...v2Visits.map(d=>d.id)]).size,205)
  assert.deepEqual(integrationReady, [])
  assert.deepEqual(reviewCandidates.map(d=>d.id),Object.keys(readiness).filter(k=>readiness[k].readyForPhysicianReview))
  const metrics = duplication(reviewCandidates)
  console.log('Clinical repeats / eligible units',JSON.stringify(metrics))
  for(const [name,[n,total]] of Object.entries(metrics)) assert.ok(total && n/total < 0.1, name)
})
for (const d of reviewCandidates) test(d.id+' clinical pathways, evidence, result timing and recall',()=>{
  assert.equal(d.status,review)
  assert.ok(readiness[d.id].technicallyValidated && !readiness[d.id].unfinished)
  for(const [key,value] of Object.entries(paths(d))) for(const lang of languages)
    assert.doesNotMatch(value[lang],filler,key)
  for(const s of Object.values(statements(d))) for(const [ref] of s.refs) assert.ok(matrix[d.id].includes(ref))
  const [bad,miss] = d.followup.scenes
  const omitted = Object.values((miss.when.any?.[0] ?? miss.when).not)[0][0]
  const unsafe = bad.when.picked[0]
  for(const [index,expected] of ['s03','s02','s01'].entries()){
    const events = course(replay,d,{
      wanted:key=>index!==1 || key!==omitted,
      choose:(step,options)=>[(options.find(o=>index===2 && step.id+'.'+o.id===unsafe) || options.find(o=>o.grade==='supported')).id]
    })
    const first = events.findIndex(e=>e.type==='commit')
    const before = replay(d,events.slice(0, first),0)
    if(!index){
      assert.deepEqual([...before.asked].sort(),d.history.map(q=>q.id).sort())
      for(const row of d.history.filter(q=>q.after)) assert.ok(!available(row,replay(d,[],0)))
      assert.equal(before.ordered.length,d.tests.length)
    }
    const done = replay(d,events,0)
    assert.equal(done.stage,'done')
    assert.equal(sceneOf(d,done).id,expected)
    const preferred = d.steps.at(-1).options.filter(o=>judge(o,done).grade==='supported')
    assert.deepEqual(preferred.map(o=>o.id),['a0'+(index+1)])
    events.at(-1).picks=[preferred[0].id]
    const corrected=replay(d,events,0)
    for(const lang of languages){
      const start=viewFor(d,before,lang), end=viewFor(d,corrected,lang)
      assert.ok(!start.scene && end.scene.text && end.report)
      for(const row of start.tests.filter(t=>before.ordered.includes(t.id))){
        const test=d.tests.find(i=>i.id===row.id)
        assert.equal(row.status,({later:'pending',now:'result',none:'unavailable'})[test.timing])
        if(test.timing==='later') assert.ok(!row.result)
        assert.equal(end.tests.find(t=>t.id===row.id).result.text,test.result.text[lang])
      }
    }
  }
})

// Word windows also catch copied paragraphs with swapped disease names or numbers.
// Use the same clinical fields as the exact comparison. No source lines or prompts.
const shingles = (pack, lang) => {
  const cases = pack.map(d => {
    const units = new Set()
    for (const [k,v] of Object.entries(paths(d))) {
      if (!/\.answer$|^exam\..*\.findings\..*text$|^tests\..*result.text$|^followup.scenes.*text$|^report\.(medication|takeaway|reconsider|detail|changes|followup).*text$|\.why.text$|^steps.*options\.\w+.label$/.test(k)) continue
      const words = v[lang].toLocaleLowerCase(lang).replace(/\d+/g,'#').match(/[\p{L}#]+/gu) || []
      for(let i=4;i<words.length;i++) units.add(words.slice(i-4,i+1).join(' '))
    }
    return units
  })
  const scores = cases.flatMap((a,i)=>cases.slice(i+1).map(b=>{
    const overlap = [...a].filter(s=>b.has(s)).length
    return overlap / (a.size+b.size-overlap || 1)
  }))
  return { max: Math.max(...scores), mean: scores.reduce((s,n)=>s+n,0)/scores.length }
}
test('cross-case five-word similarity, including numeric masking',()=>{
  for (const lang of languages) {
    const scores = shingles(reviewCandidates,lang)
    console.log(lang, scores)
    assert.ok(scores.max < 0.20)
    const clone = structuredClone(reviewCandidates[0])
    clone.history[0].answer[lang] += ' 35'
    assert.ok(shingles([clone,reviewCandidates[0]],lang).max>0.9)
  }
})

test('all scenes reachable, priority consistent, feedback matches the actual return',()=>{
  for (const d of reviewCandidates){
    const reached = new Set()
    const first = d.steps.filter(s=>s.visit===1)
    const full = course(replay,d)
    const prefix = full.slice(0,full.findIndex(e=>e.type==='commit'))
    const scenarios = [prefix, prefix.filter(e=>e.id===d.exam[0].id)]
    for (const start of scenarios) for (const step of first) for(const option of step.options){
      const events = start.concat(full.slice(prefix.length,-1).map(e=>e.step===step.id?{...e,picks:[option.id]}:e))
      const state = replay(d,events,0)
      assert.equal(state.stage,'return')
      reached.add(sceneOf(d,state).id)
      const choices = d.steps.at(-1).options.map(o=>judge(o,state))
      assert.equal(choices.filter(o=>o.grade==='supported').length,1)
      const key = choices.findIndex(o=>o.grade==='supported')
      const expected = {s01:2,s02:1,s03:0,s04:3}[sceneOf(d,state).id]
      assert.equal(key,expected,d.id)
      assert.ok(choices[key].why.text.de.trim())
      const done = replay(d,[...events,{...full.at(-1),picks:[d.steps.at(-1).options[key].id]}],0)
      assert.equal(done.stage,'done')
    }
    assert.deepEqual(reached,new Set(d.followup.scenes.map(s=>s.id)),d.id)
  }
})
test('safety anchors survive translation and dose edits',()=>{
  const visit = id=>reviewCandidates.find(d=>d.id==='sim-'+id)
  for(const l of languages){
    assert.match(visit(925).report.medication.text[l],/4/)
    assert.match(visit(926).followup.scenes.find(s=>s.id==='s04').text[l],/0[,.]75/)
    assert.match(visit(929).report.medication.text[l],/20 mg\/g/)
    assert.match(visit(930).report.medication.text[l],/600 mg/)
    assert.match(visit(935).report.medication.text[l],/0[.,]1 ml\/cm²/)
    assert.match(visit(939).steps[2].options[0].label[l],/112/)
    assert.match(visit(943).tests[0].result.text[l],/IGRA/i)
    assert.match(visit(949).tests[0].result.text[l],/strom/i)
    assert.match(visit(950).report.medication.text[l],/40 mmHg/)
  }
})

function followUpFor(id, step, pick) {
  const d = v2Visits.find(row => row.id === 'sim-' + id)
  const events = course(replay, d)
  const decision = events.find(e => e.step === step)
  decision.picks = [pick]
  const state = replay(d, events.slice(0, -1), 0)
  assert.equal(state.stage, 'return')
  const options = d.steps.at(-1).options
  const grades = options.map(o => judge(o, state).grade)
  const keys = options.filter((o,i) => grades[i] === 'supported').map(o=>o.id)
  return { scene: sceneOf(d,state).id, keys, grades }
}

for (const [id, pick] of [[923,'a04'],[924,'a03']]) {
  test('sim-'+id+' new warning signs override routine acne follow-up',()=>{
    const alarm = followUpFor(id,'d02',pick)
    assert.equal(alarm.scene,'s01')
    assert.deepEqual(alarm.keys,['a05'])
    assert.equal(alarm.grades[0],'unsafe')
    const stable = followUpFor(id,'d02','a01')
    assert.equal(stable.scene,'s02')
    assert.deepEqual(stable.keys,['a01'])
  })
}

test('every acne discussion reference is present in the case source list',()=>{
  for (const d of v2Visits.slice(0,4)) for (const s of Object.values(statements(d)))
    for (const [ref] of s.refs) assert.ok(matrix[d.id].includes(ref), d.id+' '+ref)
})

test('follow-up responds to counselling, surveillance and delayed histology decisions',()=>{
  for (const [id, step, pick, key] of [
    [936,'d03','a02','a02'], [938,'d04','a02','a03'], [942,'d03','a02','a03'],
    [945,'d04','a02','a03'], [947,'d03','a02','a03'], [949,'d02','a04','a03']
  ]) assert.deepEqual(followUpFor(id,step,pick).keys,[key],String(id))
})
