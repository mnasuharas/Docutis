const {test} = require('node:test')
const assert = require('node:assert/strict')
const now = Date.UTC(2026,10,10)
const event = (q, result, minutes, run = 't'+minutes) => ({
  id:q.id, rev:q.rev, result, at:now-minutes*60000, run
})
async function setup() {
  const {topics} = await import('../fach/curriculum.mjs')
  const {questions} = await import('../fach/data.mjs')
  const engine = await import('../fach/engine.mjs')
  const view = await import('../fach/learning-view.mjs')
  const session = await import('../fach/session.mjs')
  return {questions, engine, view, session, all:log=>engine.overview(topics,questions,log,now)}
}
test('early correction stays visible in review and summary, then clears after delayed retrieval', async()=>{
  const {all,questions,view,session}=await setup()
  const q=questions.find(q=>q.options && q.skill!=='dd')
  const log=[event(q,'wrong',10),event(q,'right',1)]
  const topics=all(log)
  const row=topics.flatMap(x=>x.rows).find(r=>r.id===q.id)
  assert.equal(view.practiceReason(row),view.pendingLabel())
  const html=session.reviews(topics)
  assert.ok(html.includes(view.pendingLabel()))
  assert.equal(html.split('data-act="one:'+q.id+'"').length,2)
  const result=session.summary({queue:[{id:q.id,rating:'right',pick:0}],mode:'exam'},topics)
  assert.match(result,/Diesmal richtig/)
  assert.doesNotMatch(result,/Erneut richtig beantwortet/)
  assert.match(result,/#review/)
  const delayed=all([event(q,'wrong',1500),event(q,'right',0)])
  assert.equal(delayed.flatMap(x=>x.rows).find(r=>r.id===q.id).unresolvedError,false)
})
test('mixed diagnostic round excludes recent prompts, avoids a single topic and withholds answers',async()=>{
  const {all,questions,view,session}=await setup()
  const recent=questions.filter(q=>q.skill==='dd'&&q.options).slice(0,5)
  const topics=all(recent.map(q=>event(q,'wrong',10)))
  const round=view.differentialRound(topics,()=>0.5)
  assert.equal(round.length,5)
  assert.deepEqual(view.differentialRound([topics.find(t=>t.id===round[0].topic)]),[])
  assert.match(session.exams(topics),/data-act="diagnostic-test"/)
  for(const q of round){
    assert.ok(q.options && q.skill==='dd' && !recent.some(x=>x.id===q.id))
    const html=session.exercise({mode:'exam',index:0,run:'x',queue:[{id:q.id}]})
    assert.doesNotMatch(html,/feedback-card|#detail|https?:|data-act="reveal"/)
  }
})
test('competency messages separate limited content, self-report, new work and delayed evidence',async t=>{
  const {engine,view,questions}=await setup()
  const a=questions.find(q=>q.options)
  const b=questions.find(q=>q.options && q.id!==a.id)
  const c=questions.find(q=>q.options && ![a.id,b.id].includes(q.id))
  const self=questions.find(q=>!q.options)
  const retained=q=>engine.evidence(q,[event(q,q.options?'right':'self',46000),event(q,q.options?'right':'self',0)],now)
  const score=rows=>view.explain(engine.rollup(rows))
  const original=global.document
  t.after(()=>{global.document=original})
  for(const lang of ['de','tr','en']){
    global.document={documentElement:{lang}}
    const values=[score([retained(a)]),score([retained(self)]),score([retained(a),retained(b)]),score([retained(a),retained(b),engine.evidence(c,[],now)])]
    assert.ok(values.every(v=>v && !v.includes('undefined')))
    assert.equal(new Set(values).size,4)
  }
  const hinted=engine.evidence(c,[event(c,'hint',0),event(c,'right',0)],now)
  assert.notEqual(engine.rollup([retained(a),retained(b),hinted]).state,'solid')
})
test('image exam carries locale only, without a patient, case or suggested diagnosis',async t=>{
  const {session,all}=await setup()
  const saved=global.document
  t.after(()=>{global.document=saved})
  for(const lang of ['tr','de','en']){
    global.document={documentElement:{lang}}
    const html=session.exams(all([]))
    assert.ok(html.includes('href="blickdiagnosen.html?from=fach&amp;lang='+lang+'"'))
  }
})
test('second checks add distinct objective evidence without revising earlier questions',async()=>{
  const {questions}=await setup()
  const {items}=await import('../fach/second-checks.mjs')
  const keys=new Set(items.map(q=>q.topic+'/'+q.skill))
  assert.equal(keys.size,32)
  assert.equal(new Set(items.map(q=>q.topic)).size,15)
  for(const item of items){
    const original=questions.filter(q=>q.topic===item.topic && q.skill===item.skill && q.options && q.id!==item.id)
    assert.ok(original.length && original.every(q=>q.q.every((v,i)=>v!==item.q[i])))
    assert.equal(questions.find(q=>q.id===item.id).review,'draft')
  }
})
test('additional topic checks provide two independent questions per targeted skill',async()=>{
  const {questions}=await setup()
  const {items}=await import('../fach/topic-checks.mjs')
  const {availability}=await import('../fach/engine/mastery.mjs')
  assert.equal(items.length,44)
  assert.equal(new Set(items.map(q=>q.topic)).size,32)
  for(const item of items){
    const own=questions.filter(q=>q.topic===item.topic && q.skill===item.skill)
    assert.equal(availability(own),'sufficient',item.id)
    assert.equal(own.find(q=>q.id===item.id).review,'draft')
    assert.ok(own.some(q=>q.options && q.id!==item.id && q.q.every((v,i)=>v!==item.q[i])))
  }
})
test('daily introductions reach the last untouched topic without stealing review slots', async()=>{
  const {engine,questions,all}=await setup()
  const pristine=all([])
  const seen=pristine.filter(t=>t.rows.length && t.priority===1).slice(0,30)
  const late=pristine.find(t=>t.rows.length && t.priority===3)
  const recent=seen.map((t,i)=>event(t.rows[0],'wrong',1500,'prior'+i))
  const ids=new Set(seen.map(t=>t.id))
  const subset=all(recent).filter(t=>ids.has(t.id) || t.id===late.id)
  const queue=engine.plan(subset,7)
  assert.equal(queue.filter(q=>q.bucket==='review').length,6)
  assert.equal(queue.find(q=>q.bucket==='new').topic,late.id)
  assert.ok(engine.plan(subset,7,q=>q.ready).every(q=>q.ready))
  const covered=subset.filter(t=>ids.has(t.id))
  assert.ok(engine.plan(covered,7).every(q=>q.ready))
  const after=all(recent.map(e=>({...e,at:now-4*engine.day}))).filter(t=>ids.has(t.id))
  assert.equal(engine.plan(after,7).filter(q=>q.bucket==='new').length,1)
  assert.equal(engine.plan(covered,7,()=>true,{mix:{new:1}}).filter(q=>q.bucket==='new').length,7)
})
test('all packs have unique normalised prompts across the full trilingual bank', async()=>{
  const {questions}=await setup()
  for(let i=0;i<3;i++){
    const normalize=s=>s.normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim()
    const seen=new Map()
    for(const q of questions){
      const stem=normalize(q.q[i])
      assert.ok(stem && !seen.has(stem),q.id+' / '+seen.get(stem))
      seen.set(stem,q.id)
      if(q.options) assert.equal(new Set(q.options.map(o=>normalize(o[i]))).size,q.options.length,q.id)
    }
  }
})
