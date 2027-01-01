// No checkout of another agent's branch. Read exactly the reviewed source objects.
import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { simulations } from './index.mjs'
import evidence from './evidence.json' with {type:'json'}

const sha = '0a1385afe5fcaedf801c1ea9afc1cbd8625c142e'
const source = path => execFileSync('git',['show',sha+':sprechstunde/'+path+'.mjs'],{encoding:'utf8'})
const url = text => 'data:text/javascript;base64,'+Buffer.from(text).toString('base64')
const contract = url(source('shared/contract'))
const strict = url(source('engine/strict'))
const load = path => import(url(source(path).replace('../shared/contract.mjs',contract).replace('./strict.mjs',strict)))
const {validatePack,viewFor,judge,sceneOf} = await import(contract)
const {replay} = await load('engine/encounter')
const {course,contentProblems,spoilers} = await load('simulations/checks')
const forbidden = [
  /atopi|neurodermi/i,/seborr|sebore/i,/perioral|periorifiz/i,/hidraden|inversa/i,/candid|kandida|intertrigo/i,
  /impetigo|borkenflechte/i,/folliculit|follikulit|folikülit/i,/zoster|gürtelrose|\bzona\b/i,/herpe|whitlow|dolama/i,
  /verruc|wart\b|siğil|warze/i,/mollusc|mollusk|dellwarze/i,/aktini|actinic/i,/basalzell|basal cell|bazal hücre/i,
  /squamous|plattenepithel|skuamöz/i,/kontakt(ekzem|dermatit)|contact dermatitis/i,/dyshidro|dishidro|pompholyx/i,
  /nummul|nummül|discoid eczema/i,/venous insuff|venöse insuff|venöz yet/i,/stasis|stauungs|staz/i,
  /lichen plan|liken plan/i,/rosea|rozea/i,/androgen|alopec|alopesi|alopez/i,/fixes arznei|fixed drug|fiks ilaç/i,/keratos|keratoz/i
]
test('pinned V2 pack, unique range',()=>{
  validatePack(simulations)
  assert.deepEqual(simulations.map(x=>x.id),Array.from({length:24},(_,i)=>'sim-'+(721+i)))
})
for(const [index,d] of simulations.entries()){
  spoilers[d.id]=forbidden[index]
  test(d.id+' editorial checks',()=>{
    assert.deepEqual(contentProblems(d,evidence.sources),[])
    assert.ok(d.history.length>=10)
    for(const key of evidence.matrix[d.id]){
      const s=evidence.sources[key]
      assert.ok(s.title && s.section && s.version && s.scope && new URL(s.url).protocol==='https:')
    }
  })
  test(d.id+' disclosure, paths and replay',()=>{
    const start=replay(d,[],0)
    for(const l of ['de','tr','en']){
      const model=viewFor(d,start,l)
      assert.equal(model.opening,d.opening[l])
      assert.ok(!model.history.some(q=>q.answer || q.id==='q04'||q.id==='q05'))
      assert.ok(!model.report && !model.meds.length && !model.steps.length)
    }
    const scenes=new Set()
    for(const id of ['a01','a02','a03','a04']){
      const events=course(replay,d,{choose:s=>[s.id==='d02'?id:'a01']})
      const middle=events.slice(0,events.findIndex(x=>x.type==='resume'))
      const waiting=replay(d,middle,0)
      assert.equal(waiting.stage,'waiting')
      assert.equal(waiting.asked.length,d.history.length)
      assert.equal(replay(d,middle,d.followup.delayDays).stage,'return')
      const before=viewFor(d,waiting,'tr')
      assert.ok(!before.report && !before.scene)
      if(d.tests[0].timing==='later') assert.ok(!before.tests[0].result)
      const done=replay(d,events,0)
      scenes.add(sceneOf(d,done).id)
      assert.equal(done.stage,'done')
      for(const lang of ['de','tr','en']){
        const result=viewFor(d,done,lang)
        assert.equal(result.report.second,d.report.second[lang])
        assert.ok(result.report.documentation.de.exam.length)
        assert.equal(result.tests[0].result.text,d.tests[0].result.text[lang])
        assert.equal(result.steps[1].options.find(o=>o.id===id).grade,d.steps[1].options.find(o=>o.id===id).grade)
      }
    }
    assert.equal(scenes.size,3)
    const sparse=course(replay,d,{wanted:id=>id==='e01'})
    const state=replay(d,sparse,0)
    assert.notEqual(judge(d.steps[1].options[0],state).grade,'supported')
    assert.equal(viewFor(d,state,'en').report.documentation.de.history.length,0)
  })
}

test('coexistence with all twelve V2 originals, reachable conditional facts and delayed decisions',async()=>{
  const format=url(source('simulations/format').replace('../shared/contract.mjs',contract))
  const original=await Promise.all(Array.from({length:12},async(_,i)=>{
    const name='simulations/sim-'+String(i+1).padStart(3,'0')
    return (await import(url(source(name).replace('./format.mjs',format)))).default
  }))
  assert.equal(validatePack([...original,...simulations]).length,36)
  for(const d of simulations){
    const opened=course(replay,d,{wanted:id=>id!=='q05',stop:'waiting'})
    const state=replay(d,opened,0)
    assert.ok(!state.asked.includes('q12'))
    const seen=viewFor(d,state,'de')
    assert.ok(!JSON.stringify(seen).includes(d.history.find(q=>q.id==='q12').answer.de))
    const log=course(replay,d,{wanted:id=>id!=='q06',stop:'waiting'})
    const commitIndex=log.findIndex(e=>e.step==='d02')
    log.splice(commitIndex+1,0,{type:'ask',id:'q06'})
    const final=[...log,{type:'resume'},{type:'commit',step:'d04',picks:['a01'],confidence:null,day:0}]
    const after=viewFor(d,replay(d,final,0),'de')
    assert.equal(after.steps[1].options.find(o=>o.id==='a01').grade,'incomplete')
    assert.ok(after.report.history.used.find(q=>q.id==='q06').late)
  }
})
