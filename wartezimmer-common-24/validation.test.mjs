import assert from 'node:assert/strict'
import test from 'node:test'
import fs from 'node:fs'
import {simulations} from './index.mjs'
import {queue} from './review.mjs'
const read = name => JSON.parse(fs.readFileSync(new URL(name+'.json',import.meta.url)))
const holds = read('reservations'), images = read('images'), rejected = read('rejected')
const audit = read('duplicates'), evidence=read('evidence')
const ids=simulations.map(x=>x.id)
const unique=values=>assert.equal(new Set(values).size,values.length)
test('draft projection and review fingerprints',()=>{
  assert.deepEqual(ids,Array.from({length:24},(_,n)=>'sim-'+(721+n)))
  assert.deepEqual(queue,read('queue'))
  assert.deepEqual(queue.map(v=>v.id),ids)
  assert.ok(queue.every(q=>q.eligible===false && q.fictional && q.status==='clinician review required'))
  for(const value of ['opening','diagnosis','question','failure','second','change','teaching']){
    for(const l of ['de','tr','en']) unique(simulations.map(d=>({
      opening:d.opening,diagnosis:d.report.diagnosis.text,question:d.history.find(q=>q.id==='q05').question,
      failure:d.followup.scenes.at(-1).text,second:d.report.second,change:d.report.changes.text,teaching:d.report.objective
    })[value][l]))
  }
})
test('V2 conditions only reference existing prior inputs, no image metadata or reveal in opening',()=>{
  for(const d of simulations){
    assert.equal(d.version,2)
    assert.ok(!/PMC\d+|https?:|\.photo\b/.test(JSON.stringify(d)))
    const seen=new Set()
    for(const row of d.history){
      if(row.after) assert.ok(row.after.asked.every(q=>seen.has(q)))
      seen.add(row.id)
    }
    assert.ok(d.history.filter(q=>q.after).length>=4)
    assert.ok(d.steps.every(s=>s.options.length>=4 && s.options.some(o=>o.grade==='supported')))
    assert.ok(d.tests.length>=2 && d.meds[0].rows.some(row=>row.from==='q04'))
    assert.ok(d.followup.scenes.length>=3 && !d.followup.scenes.at(-1).when)
    function check(v){
      if(!v||typeof v!=='object')return
      if(v.de||v.tr||v.en){
        for(const l of ['de','tr','en']){
          assert.ok(v[l]?.trim())
          assert.deepEqual(v[l].match(/\d+/g)?.sort(),v.de.match(/\d+/g)?.sort())
        }
      }
      if(v.basis) for(const [k,place] of v.refs){
        assert.ok(evidence.matrix[d.id].includes(k))
        const source=evidence.sources[k]
        assert.ok(source.title && source.version && source.scope && source.section===place && place && /^https:\/\//.test(source.url))
      }
      Object.values(v).forEach(check)
    }
    check(d)
  }
})
test('one provisional patient per paper and per case, exact and near collisions blocked',()=>{
  assert.deepEqual(holds.map(h=>h.id),ids)
  assert.equal(images.length,19)
  for(const k of ['id','pmcid','doi','figureURL','sha256','dhash'])unique(images.map(p=>p[k]))
  for(const x of images){
    assert.ok(x.visualInspection && !x.approved && x.privacy==='manual review pending')
    assert.match(x.sha256,/^[0-9a-f]{64}$/)
    assert.match(x.dhash,/^[0-9a-f]{16}$/)
    assert.deepEqual(x.duplicateScreen.metadata,{})
    assert.deepEqual(x.duplicateScreen.near,[])
    assert.deepEqual(x.duplicateScreen.exact,[])
    assert.match(x.duplicateScreen.patientIndependence,/unresolved/)
    assert.ok(x.patientContext && x.confirmationMethod && x.proposedCrop && x.teachingValue)
    assert.ok(x.originalResolution.every(n=>n>0))
    assert.equal(x.license,'CC BY 4.0')
    assert.equal(x.licenseURL,'https://creativecommons.org/licenses/by/4.0/')
    assert.ok(x.consentEvidence && x.consentLocation && x.consentStatus && x.thirdParty)
    assert.match(x.consentEvidence,/written/i)
    assert.ok(x.authors.length && x.journal && x.year && x.title && x.attribution.includes(x.doi))
    assert.ok(x.figureURL.includes('/'+x.pmcid.slice(3)+'/'))
    assert.equal(audit.results[x.pmcid].id,x.id)
  }
  assert.equal(images.filter(x=>x.status==='review only').length,18)
  assert.equal(images.find(x=>x.id==='sim-727').status,'conflict hold')
  for(const r of holds){
    const p=images.find(x=>x.id===r.id)
    assert.equal(r.reservations.length,p?1:0)
    assert.equal(r.reservations[0]?.sha256,p?.sha256)
    assert.equal(r.status==='missing',!p)
    if(!p)assert.ok(r.rejected.length)
    assert.equal(queue.find(x=>x.id===r.id).photo,p?.pmcid??null)
  }
})
test('rejections cannot silently re-enter, scope pinned and sources mapped',()=>{
  assert.equal(audit.unreadable.length,0)
  for(const k of ['origin/main','origin/rare','origin/pr388','origin/pr390'])assert.match(audit.revisions[k],/^[a-f0-9]{40}$/)
  for(const x of rejected){
    assert.ok(x.rejection && !x.approved && x.status==='rejected')
    assert.ok(!images.some(i=>i.pmcid===x.pmcid||i.doi===x.doi||i.sha256===x.sha256))
    assert.ok(holds.find(h=>h.id===x.id).rejected.includes(x.pmcid))
  }
  assert.ok(rejected.find(x=>x.pmcid==='PMC13811322').duplicateScreen.near.some(([name,d])=>name.includes('case-63')&&d===0))
  assert.equal(rejected.find(x=>x.pmcid==='PMC13162472').duplicateScreen.metadata['9e7b0a789a1721d96ba071fdda75f8e75d80739a4c837809e173f1f0f185dc23'],'acquisition-ledger.js')
})

test('panel windows have independent fingerprints and all hits explicitly held',()=>{
  const panels=read('panel-checks').results
  assert.deepEqual(Object.keys(panels),images.map(x=>x.id))
  for(const x of images)assert.equal(panels[x.id].sourceDigest,x.sha256)
  const hits=Object.entries(panels).filter(([,x])=>x.near.length)
  assert.deepEqual(hits.map(([id])=>id),['sim-738'])
  assert.match(hits[0][1].near[0][0],/PMC4230257_seq4/)
})
