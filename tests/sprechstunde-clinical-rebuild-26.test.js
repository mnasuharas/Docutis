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
  assert.equal(expected.length,175)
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
  const omitted = Object.values(miss.when.not)[0][0]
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
