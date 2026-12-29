const test = require('node:test')
const assert = require('node:assert/strict')

const modules = Promise.all(['exam-coach','session','data','engine','curriculum'].map(name => import('../fach/'+name+'.mjs')))
const tr = s => ['de','tr','en'].map(l=>l+s)
const row = id => ({id,rev:'v1',skill:'dd',options:[tr('A'),tr('B')],a:tr('A'),lastMeaningfulAttempt:100,due:200})
const topic = id => ({id,name:tr(id),rows:[row(id)]})

test('priorities use the actual key, group by topic and preserve evidence', async()=>{
  const [{reviewPlan},,,{day}] = await modules
  const all = ['a','b','c','d'].map(topic)
  all[1].rows[0].wrongAttempts = 2
  all[1].rows.push(row('duplicate'))
  const items = [
    {id:'a',pick:0,confidence:'low'}, {id:'b',pick:1}, {id:'duplicate',pick:1},
    {id:'c',pick:1,rating:'right',confidence:'high'}, {id:'d',pick:null},
  ]
  const before = JSON.stringify({items,all})
  const plan = reviewPlan({mode:'sim',score:{items},queue:[]},all)
  assert.deepEqual(plan.map(p=>p.reason),['confident','repeated','open'])
  assert.equal(plan[0].checkAt,100+day)
  assert.equal(plan[2].checkAt,null)
  assert.equal(JSON.stringify({items,all}),before)
})

test('legacy and strict sessions reject stale rows, bad picks and spoiler-prone alternatives', async()=>{
  const [{reviewPlan}] = await modules
  const all = [topic('x')]
  const run = e => reviewPlan({mode:'exam',queue:[{id:'x',...e}]},all)
  for(const e of [{pick:1,rev:'old'},{pick:99},{pick:'1'},{pick:0},{id:'missing'}]) assert.equal(run(e).length,0)
  all[0].rows.push(row('related'))
  assert.equal(run({pick:1})[0].fresh,undefined)
  for(const q of all[0].rows) q.skill = 'therapy'
  assert.equal(run({pick:1})[0].fresh.id,'related')
  all[0].rows[1].seen = true
  assert.equal(run({pick:1})[0].fresh,undefined)
  assert.equal(run({pick:0,flagged:true})[0].reason,'flagged')
  assert.equal(run({pick:0,confidence:'low'})[0].reason,'fragile')
  assert.equal(run({rating:'unsure'})[0].reason,'uncertain')
  all[0].rows[0].unresolvedError = true
  assert.equal(run({pick:0})[0].reason,'pending')
})

test('oral and written review in all languages, including every staged case',async()=>{
  const [, {exercise,summary},{cases,questions},{overview},{topics}] = await modules
  const all = overview(topics,questions,[])
  const q = questions.find(q=>q.options)
  const pick = q.options.findIndex(o=>o[0]!==q.a[0])
  try {
    for(const [i,lang] of ['de','tr','en'].entries()){
      global.document={documentElement:{lang}}
      const result=summary({mode:'exam',queue:[{id:q.id,pick,rating:'wrong'}]},all)
      assert.ok(result.includes(['Dein Wiederholungsplan','Kişisel tekrar planın','Your review plan'][i]))
      for(const group of cases) {
        const queue = group.map(q=>({id:q.id}))
        for(const [index,e] of queue.entries()){
          const s = {mode:'oral',queue,index}
          assert.doesNotMatch(exercise(s),/ft-oral-check|type="checkbox"/)
          e.revealed = true
          assert.match(exercise(s),/ft-oral-check[\s\S]*type="checkbox"/)
        }
      }
    }
  } finally {delete global.document}
})

test('new examiner data is progressive, escaped and carries no scoring action',async()=>{
  const [, {exercise},{bank,cases}] = await modules
  const q={...cases[0][0],id:'test-oral',oral:true,intro:tr('intro'),q:tr('prompt'),a:tr('answer'),extra:tr('extra'),pitfall:tr('trap'),
    expected:[tr('<first>'),tr('second')],critical:tr('critical'),hint:tr('hint'),followUp:tr('next?'),followUpAnswer:tr('solution'),update:tr('news')}
  const s={mode:'oral',index:0,queue:[{id:q.id},{id:'later'}]}
  try {
    bank.set(q.id,q)
    bank.set('later',{...q,id:'later',update:tr('future')})
    assert.match(exercise(s),/denews[\s\S]*dehint/)
    assert.doesNotMatch(exercise(s),/defuture|desolution|decritical|deanswer/)
    s.queue[0].revealed=true
    const html=exercise(s)
    assert.match(html,/decritical[\s\S]*&lt;first(>|&gt;)[\s\S]*denext\?[\s\S]*<details>[\s\S]*desolution/)
    assert.doesNotMatch(html,/dehint|<first>|defuture/)
  } finally { bank.delete(q.id); bank.delete('later') }
})
