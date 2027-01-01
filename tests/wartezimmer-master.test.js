'use strict'
const test = require('node:test')
const assert = require('node:assert/strict')
const { readFileSync } = require('node:fs')
const { register, assignments, expected } = require('../sprechstunde/pilot/registry.mjs')
const { baseline, originalShort, pack, full, references } = require('../sprechstunde/pilot/catalogue.mjs')
const { simulations: archive } = require('../sprechstunde/compact/index.mjs')
const { course, paths, statements } = require('../sprechstunde/simulations/checks.mjs')
const { replay } = require('../sprechstunde/engine/encounter.mjs')
const { fresh, model, record, queue, restore } = require('../sprechstunde/pilot/session.mjs')
const { level, cohort, frequency } = require('../sprechstunde/pilot/rotation.mjs')

test('fixed slots reject gaps, duplicates, partial or foreign replacements and preserve the original event contract', () => {
  const enrol = (...packs) => register(baseline,originalShort,archive,packs)
  assert.throws(() => register(baseline.slice(1),originalShort,archive,[]))
  assert.throws(() => register(baseline,[...originalShort,originalShort[0]],archive,[]))
  // Synthetic registration only. Nothing here is loaded as a clinical visit.
  const fixtures = Object.entries(assignments).map(([owner, ids]) => ({
    owner, references, v2Visits: ids.map(id => ({...baseline[0],id}))
  }))
  const [a,b,c] = fixtures
  assert.throws(() => enrol({...a,v2Visits:a.v2Visits.slice(1)}))
  assert.throws(() => enrol({...c,owner:'b'}))
  assert.throws(() => enrol(c,c))
  for (const packs of [[a],[b,c],[c,a,b]]) {
    const { pack,resolveVisit,routes } = enrol(...packs)
    assert.deepEqual(pack.map(x => x.id),expected)
    assert.equal(routes.size,packs.reduce((n,p) => n+p.v2Visits.length,0))
    for (const d of originalShort) {
      assert.equal(resolveVisit(d),d)
      assert.equal(pack.find(x => x.id===d.id).version,routes.has(d.id) ? 2 : 1)
    }
  }
})

test('the installed worker can count the generated inventory, including factory IDs and only the three published images', () => {
  const html = readFileSync('consultations.html','utf8')
  const ids = [...new Set(Array.from(html.matchAll(/\bid:\s*["'](sim-\d{3})["']/g), m => m[1]))].sort()
  assert.deepEqual(ids,expected)
  assert.deepEqual(Array.from(html.matchAll(/['"]sim-\d{3}['"]:\s*\[['"](w\d+)['"]/g),m=>m[1]).sort(),['w781','w782','w783'])
  assert.doesNotMatch(html,/src=["'].*?\.mjs["']|photo-manifest|clinician-approved/)
})

test('stable patient numbers and a daily mix of cohorts, frequencies and difficulty', () => {
  const numbers = new Map(queue(fresh(),'de').map(x => [x.id,x.number]))
  assert.equal(new Set(numbers.values()).size,175)
  for(let day=0;day<90;day++) {
    const list = queue({...fresh(),day},'tr').slice(0,8)
    for (const f of [level,frequency]) assert.equal(new Set(list.map(r=>f(r.id))).size,3)
    list.forEach((r,i) => {
      assert.equal(numbers.get(r.id),r.number)
      if(i) assert.notEqual(cohort(r.id),cohort(list[i-1].id))
    })
  }
})

test('all clinical fields preserve digits, sources and open questions across languages', () => {
  for (const d of pack) {
    for(const [key,value] of Object.entries(paths(d))) {
      const numbers = ['de','tr','en'].map(l => (value[l].match(/\d+/g) ?? []).sort().join(','))
      assert.equal(new Set(numbers).size,1,d.id + ' ' + key)
    }
    if (d.version === 1) continue
    const sources = references(d.id,'2027-01-01')
    assert.ok(sources.length && sources.every(r => r.title && r.places.length && new URL(r.url).protocol === 'https:'),d.id)
    for (const s of Object.values(statements(d))) for (const [id,place] of s.refs)
      assert.ok(sources.some(r => r.id === id && place.split(/;\s*/).every(part => r.places.flatMap(x=>x.split(/;\s*/)).includes(part))),d.id + ' ' + id)
    assert.ok(d.gaps.length,d.id)
  }
  assert.ok(references('sim-896','2027-01-01').some(s=>s.validity?.expired))
})

test('conditional history and examination gates survive sparse workups and separate handovers', () => {
  for(const d of full) {
    const id = d.id, first = model(fresh(),id,'de')
    assert.ok(d.history.some(q=>q.after),id)
    assert.ok(first.history.length < d.history.length && !first.tests && !first.exam.some(x=>x.findings),id)
    assert.equal(!!first.steps.length,d.urgent,id)
    let session = fresh()
    const perform = event => { session = record(session,id,event) }
    const log = course(replay,d,{ wanted:k=>k.startsWith('e') })
    for (const {day,...e} of log) {
      const v = model(session,id,'tr')
      if (v.needsReport) {
        assert.ok(!v.scene && v.steps.every(s => s.visit === 1))
        assert.throws(() => perform(e))
        perform({type:'request'})
        assert.throws(() => perform({type:'request'}))
        session = restore(JSON.stringify(session))
        assert.ok(model(session,id,'en').scene)
      }
      perform(e)
    }
    const done = model(session,id,'de')
    assert.equal(done.stage,'done',id)
    assert.ok(!done.tests?.length && !done.report.documentation.de.tests.length && !done.report.documentation.de.history.length,id)
  }
})

test('every individual V2 option and compact action–rationale pair can reach a trilingual debrief', () => {
  const { short } = require('../sprechstunde/pilot/catalogue.mjs')
  const { viewFor } = require('../sprechstunde/shared/contract.mjs')
  const { replay: replayShort } = require('../sprechstunde/compact/encounter.mjs')
  const { viewFor: shortView } = require('../sprechstunde/compact/contract.mjs')
  for (const d of full) {
    const untried = new Set(d.steps.flatMap(s => s.options.map(o => s.id + '/' + o.id)))
    // Rotate the leading option for both sparse and complete workups. The assertion
    // below also catches newly added conditional options that neither course opens.
    const width = Math.max(...d.steps.map(s => s.options.length))
    for (let i=0; i<width; i++) for (const sparse of [true,false]) {
      const log = course(replay,d,{
        wanted: id => !sparse || id.startsWith('e'),
        choose: (step,open) => Array.from({length:step.pick[0]},(_,j) => open[(i+j)%open.length].id)
      })
      const state = replay(d,log,0)
      assert.equal(state.stage,'done',d.id)
      for (const lang of ['de','tr','en']) {
        const view = viewFor(d,state,lang)
        assert.ok(view.report.documentation.de)
        for (const s of view.steps) for (const pick of s.picks) {
          const option = s.options.find(o => o.id === pick)
          assert.ok(option.grade && option.why.text,d.id)
          untried.delete(s.id + '/' + pick)
        }
      }
    }
    assert.deepEqual([...untried],[],d.id)
  }
  for (const d of short) for (const a of d.actions) for (const r of d.reasons) {
    const log = [{type:'examine'},{type:'commit',day:0,action:a.id,reason:r.id,confidence:'medium'}]
    const state = replayShort(d,log,d.delayDays)
    for (const lang of ['de','tr','en']) {
      const view = shortView(d,state,lang)
      assert.ok(view.result && view.feedback,d.id)
    }
  }
})
