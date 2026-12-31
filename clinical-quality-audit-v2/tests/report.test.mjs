import {readFileSync} from 'node:fs'
import {runInNewContext} from 'node:vm'
import assert from 'node:assert/strict'
import test from 'node:test'
const read=f=>readFileSync(new URL('../'+f,import.meta.url),'utf8')
const data=JSON.parse(read('audit-results.json'))
const html=read('dashboard/index.html')
const refs=new Set(data.sources.map(s=>s.id))
test('issue IDs, severity inventory and source keys',()=>{
  assert.equal(new Set(data.findings.map(f=>f.id)).size,37)
  assert.deepEqual(['P0','P1','P2','P3'].map(s=>data.findings.filter(f=>f.severity===s).length),[1,14,16,6])
  for(const f of data.findings){
    assert.ok([data.sha,data.comparison.staged].includes(f.sha))
    for(const k of f.evidence)assert.ok(refs.has(k)||k==='REPLAY')
    for(const k of ['location','current','problem','consequence','correction','acceptance','decision','confidence'])assert.ok(f[k])
  }
})
test('ledger and links',()=>{
  assert.equal(refs.size,38)
  for(const s of data.sources){
    assert.equal(new URL(s.url).protocol,'https:')
    assert.ok(read('SOURCE-VERIFICATION.md').includes(s.url))
  }
})
test('all source excerpts still match the audited lines',()=>{
  for(const f of data.findings){
    if(f.sha!==data.sha)continue
    const [path,line]=f.location.split(':')
    const row=read('../'+path).split('\n')[line-1]
    for(const v of typeof f.current==='string'?[f.current]:Object.values(f.current))
      assert.ok(row.includes(v),f.id+' audit baseline changed')
  }
})
test('nine rubric components and exact totals',()=>{
  assert.equal(data.cases.length,12)
  for(const c of data.cases){
    assert.equal(c.points.length,9)
    assert.equal(c.score,c.points.reduce((a,b)=>a+b))
    c.points.forEach((v,i)=>assert.ok(v>=0 && v<=data.max[i]))
  }
})
test('question and variation structure per visit',()=>{
  for(const c of data.cases){
    for(const [path,prefix,n,width] of [['facharzt-questions/pruefung.md','Q',10,10],['counterfactuals/variations.md','V',3,8]]){
      const rows=read(path).split('\n').filter(s=>s.startsWith('|'+prefix+c.id.slice(-3)+'.'))
      assert.equal(rows.length,n)
      for(const row of rows){
        const fields=row.split('|').slice(1,-1)
        assert.equal(fields.length,width)
        assert.ok(fields.every(v=>v.trim()))
        for(const key of fields.at(-1).split(' '))assert.ok(refs.has(key),key)
      }
    }
  }
})
test('replay captures all three languages and option paths',()=>{
  const rows=JSON.parse(read('replay.json'))
  assert.equal(rows.length,36)
  assert.ok(rows.every(r=>r.paths===216&&r.zeroHistory===27&&r.discussions===1&&r.feedback===1&&r.next.length===3))
})
test('offline dashboard matches ledger and works with all filters in a DOM stub',()=>{
  assert.ok(html.includes(JSON.stringify(data).replaceAll('<','\\u003c')))
  const node=()=>({children:[],value:'',add(){},append(el){this.children.push(el)},replaceChildren(){this.children=[]}})
  const els=Object.fromEntries([...html.matchAll(/ id="(\w+)"/g)].map(m=>[m[1],node()]))
  const document={createElement:node,getElementById:id=>els[id]}
  runInNewContext(html.split('<script>')[1].split('</script>')[0],{document,Option:class{}},{timeout:1500})
  assert.equal(els.rows.children.length,37)
  for(const [k,v]of Object.entries({sim:'sim-010',severity:'P1',topic:'Suspected epidermal necrolysis',lang:'tr',evidence:'F',fix:'transfer',decision:'handover'})){
    els[k].value=v
    els.filters.oninput()
  }
  assert.equal(els.rows.children.length,1)
  els.fix.value='not a match'
  els.filters.oninput()
  assert.equal(els.rows.children.length,0)
})
test('staged replay isolates grade recovery, disclosure and exposure collapse',()=>{
  const v=JSON.parse(read('v2-replay.json'))
  assert.equal(v.sha,data.comparison.staged)
  assert.equal(v.rows.length,18)
  for(const lang of ['de','tr','en']){
    const rows=v.rows.filter(r=>r.lang===lang)
    assert.equal(rows.length,6)
    assert.equal(new Set(rows.map(r=>r.scene)).size,2)
    assert.ok(rows.every(r=>r.asked===0 && r.stage==='done' && r.returnGrade==='alternative' && r.indicationAfterQ03))
    const iso=rows.find(r=>r.choice==='a04')
    assert.deepEqual([iso.without,iso.before,iso.late],['unsafe','conditional','conditional'])
  }
})
