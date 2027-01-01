import test from 'node:test'
import assert from 'node:assert/strict'
import { full, short, simulations, levels } from './index.mjs'
import { matrix, publications, references } from './evidence.mjs'
import { pack, resolveVisit } from '../pilot/catalogue.mjs'
import { validatePack, viewFor, languages, judge, asOf, sceneOf } from '../shared/contract.mjs'
import { replay } from '../engine/encounter.mjs'
import { validatePack as validateShort, viewFor as compactView } from '../compact/contract.mjs'
import { replay as playShort } from '../compact/encounter.mjs'
import { course, paths, spoilers, contentProblems, statements } from '../simulations/checks.mjs'

test('reserved IDs, inventory, evidence and both native contracts', () => {
  const ids = simulations.map(d => d.id)
  assert.deepEqual(ids, Array.from({length:24}, (_,i) => 'sim-'+(821+i)))
  assert.deepEqual(Object.keys(matrix), ids)
  assert.deepEqual(Object.keys(levels), ids)
  const combined = [...pack.filter(d => !ids.includes(d.id)), ...simulations]
  // Works both before and after registration. Never replace a different visit silently.
  for (const draft of pack.filter(d => ids.includes(d.id))) {
    const original = simulations.find(d => d.id === draft.id)
    assert.equal(draft.version, 2)
    assert.deepEqual(resolveVisit(original), original)
  }
  assert.equal(new Set(combined.map(d => d.id)).size, combined.length)
  validatePack(combined.filter(d => d.version === 2))
  validateShort(combined.filter(d => d.version === 1))
  assert.equal(references('sim-824','2031-06-23').find(r => r.key === 'p24itch').validity.expired,false)
  assert.equal(references('sim-824','2031-06-24').find(r => r.key === 'p24itch').validity.expired,true)
  assert.equal(full.length,8)
  assert.equal(short.length,16)
  for (const d of simulations) {
    assert.equal(d.status,'clinician review required')
    assert.ok(['foundation','resident','advanced'].includes(levels[d.id]))
    const refs = references(d.id)
    assert.ok(refs.length)
    for (const r of refs) {
      assert.equal(new URL(r.url).protocol,'https:')
      assert.ok(r.title && r.section && r.version)
    }
    for (const s of Object.values(statements(d))) {
      assert.equal(s.basis,'interpretation')
      assert.ok(s.refs.length)
      for (const [k,p] of s.refs) assert.ok(refs.some(r => r.key === k && r.section === p))
    }
    if (d.version === 1) assert.deepEqual(d.sources,refs.map(r => r.url))
    for (const [path,row] of Object.entries(paths(d))) {
      const numbers = lang => (row[lang].match(/\d+/g) ?? []).sort()
      for (const lang of languages) {
        assert.doesNotMatch(row[lang], /[<>�—;]|\b(TODO|TBD|undefined)\b/, path)
        assert.deepEqual(numbers(lang),numbers('de'),path)
      }
    }
  }
})

const leaks = [
  /hämangiom|haemangioma|hemanjiyom|malforma/i, /rosaz|rosace|rozase|keratit|uveit|üveit/i,
  /lipom|sarcom|sarkom|hämatom|hematom|haematom/i, /cholesta|kolestaz|skabies|scabies|uyuz/i,
  /xanthelas|ksantelaz|milien|milium|milia|syringom|siringom/i, /nävus|nevüs|naevus|granulation|granülasyon/i,
  /candida|kandida|psoria|dermatit/i, /prurigo|lichen|liken|folliculitis|folikülit|follikulitis/i
]
for (const [index,d] of full.entries()) test(d.id+' · V2 choices, omissions, timing and return paths', () => {
  // Supply this pack's vocabulary only for the duration of the upstream content check.
  const prior = spoilers[d.id]
  spoilers[d.id] = leaks[index]
  try {
    assert.deepEqual(contentProblems(d,publications),[])
  } finally {
    if (prior) spoilers[d.id] = prior
    else delete spoilers[d.id]
  }
  assert.equal(d.history.length,10)
  assert.equal(d.steps.length,['sim-825','sim-828'].includes(d.id) ? 4 : 3)
  assert.equal(d.urgent,d.followup.delayDays === 0)
  const start = viewFor(d,replay(d,[],0),'tr')
  assert.equal(start.report,undefined)
  assert.equal(start.tests,null)
  assert.equal(start.history.some(q => q.answer || q.id === 'q02'),false)
  assert.equal(start.steps[0]?.kind,d.urgent ? 'urgency' : undefined)
  const dx = d.steps.find(s => s.kind === 'differential')
  const best = dx.options.find(o => o.grade === 'supported')
  for (const [skip,expected] of [['e01','incomplete'],['q07','conditional'],[null,'supported']]) {
    const events = course(replay,d,{wanted:id => id !== skip})
    const state = replay(d,events,0)
    assert.equal(judge(best,asOf(state,dx.id)).grade,expected)
  }
  for (const s of d.steps) {
    assert.equal(s.options.length,4)
    for (const option of s.options) {
      const events = course(replay,d,{choose:step => [step === s ? option.id : step.options.find(o => o.grade === 'supported').id]})
      const first = events.slice(0,events.findLastIndex(e => e.type === 'commit')).filter(e => e.type !== 'resume')
      const delay = d.followup.delayDays
      const early = replay(d,first,0)
      assert.equal(early.stage,delay ? 'waiting' : 'return')
      if (delay) {
        assert.equal(viewFor(d,early,'en').scene,undefined)
        for (const t of viewFor(d,early,'en').tests.filter(t => t.status === 'pending')) assert.equal(t.result,undefined)
      }
      const state = replay(d,[...first,{...events.at(-1),day:delay}],delay)
      assert.equal(state.stage,'done')
      const rescue = ['urgency','management'].includes(s.kind) && !['supported','alternative'].includes(option.grade)
      assert.equal(sceneOf(d,state).id,rescue ? 's02' : ['sim-823','sim-824'].includes(d.id) ? 's03' : 's01')
      for (const lang of languages) {
        const view = viewFor(d,state,lang)
        assert.equal(view.report.takeaway.text,d.report.takeaway.text[lang])
        assert.equal(view.steps.find(step => step.id === s.id).options.find(o => o.id === option.id).grade,option.grade)
      }
    }
  }
  const sparse = replay(d,course(replay,d,{wanted:id => id === 'e01'}),0)
  if (['sim-823','sim-824'].includes(d.id)) {
    const noTest = replay(d,course(replay,d,{wanted:id => !id.startsWith('i'), choose:s => [s.options.find(o => o.grade === 'supported').id]}),0)
    assert.equal(sceneOf(d,noTest).id,'s01')
  }
  assert.deepEqual(viewFor(d,sparse,'de').tests,[])
})

for (const d of short) test(d.id+' · compact history and all action/reason pairs', () => {
  assert.equal(d.history.length,3)
  for (const lang of languages) {
    assert.doesNotMatch(d.complaint[lang],/verruca|warzen|warts|siğil|pityriasis|pitiriyazis|akne|acne|dermatofibrom|epidermoid|milien|milia|syringom|siringom|hyperplas|hiperplaz|acrochordon|akrokordon|chondroderm|kondroderm|dermatos|dermatoz|striatus|pilomatri|gianotti|masto[czs]/i)
    const events = d.history.map(q => ({type:'ask',id:q.id}))
    const project = log => compactView(d,playShort(d,log,0),lang)
    assert.ok(project([]).history.every(q => !q.answer))
    assert.equal(project(events).exam,undefined)
    events.push({type:'examine'})
    assert.equal(project(events).result,undefined)
    assert.equal(project(events).exam,d.exam[lang])
    assert.equal(new Set(d.actions.map(a => a.label[lang])).size,2)
    assert.equal(new Set(d.reasons.map(a => a.label[lang])).size,2)
    for (const a of d.actions) for (const r of d.reasons) {
      const end = project([...events,{type:'commit',day:0,action:a.id,reason:r.id,confidence:'medium'}])
      assert.equal(end.stage,'revealed')
      assert.equal(end.feedback,d.feedback[lang])
      assert.equal(end.result,d.result[lang])
      assert.deepEqual(end.sources,d.sources)
    }
  }
})
