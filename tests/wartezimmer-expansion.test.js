const test = require('node:test')
const assert = require('node:assert/strict')
const { spawnSync, execFileSync } = require('node:child_process')
const { mkdtempSync, rmSync, readFileSync, writeFileSync } = require('node:fs')
const { join } = require('node:path')
const { tmpdir } = require('node:os')
const { pathToFileURL } = require('node:url')

test('18 drafts, all decisions and reveal timing', async () => {
  const { added, combined } = await import('../expansion/pack.mjs')
  const { viewFor, languages, confidence } = await import('../sprechstunde/shared/contract.mjs')
  const { replay } = await import('../sprechstunde/engine/encounter.mjs')
  assert.equal(combined.length,30)
  for(const d of added) for(const lang of languages) {
    assert.ok(d.history.length>=3)
    const events=d.history.map(q=>({type:'ask',id:q.id})).concat({type:'examine'})
    assert.ok(!viewFor(d,replay(d,events,0),lang).result)
    for(const a of d.actions) for(const r of d.reasons) for(const c of confidence) {
      const log=events.concat({type:'commit',action:a.id,reason:r.id,confidence:c,day:0})
      if(d.delayDays)assert.ok(!viewFor(d,replay(d,log,0),lang).sources)
      assert.equal(viewFor(d,replay(d,log,d.delayDays),lang).result,d.result[lang])
    }
  }
})

function journey() {
  try {
    const q=s=>document.querySelector(s)
    for(const lang of ['tr','de','en']){
      q('#language').value=lang
      q('#language').dispatchEvent(new Event('change'))
      for(let i=0;i<18;i++){
        const rows=document.querySelectorAll('[data-group="new"] .sp-wr-row')
        rows[12].click()
        q('.sp-primary-btn').click()
        if(q('#app img'))throw Error('early photo')
        for(const group of document.querySelectorAll('fieldset'))group.querySelector('input').click()
        q('.sp-primary-btn').click()
        if(!q('[data-new-debrief]'))q('.sp-primary-btn').click()
        if(q('#app img') || !q('[data-new-debrief] a[href^="https://"]'))throw Error(lang+i+' unexpected photo or missing source')
        q('#home').click()
      }
      window.confirm=()=>true
      document.querySelector('.desk > button:last-child').click()
    }
    document.body.textContent='W30_OK'
  }catch(e){document.body.textContent='ERROR '+e}
}

test('local preview shows new debriefs without recycled images', t=>{
  const bin=['google-chrome','chromium','chromium-browser'].find(b=>spawnSync(b,['--version']).status===0)
  const dir=mkdtempSync(join(tmpdir(),'w30-'))
  t.after(()=>rmSync(dir,{recursive:true,force:true}))
  const file=join(dir,'preview.html')
  execFileSync(process.execPath,[join(__dirname,'../expansion/preview.mjs'),file])
  const html=readFileSync(file,'utf8')
  assert.doesNotMatch(html,/data:image\/jpeg|assets\/media\/vergleich|vergleich-media|vergleich-data/i)
  new Function(html.split('<script type="module">')[1].split('</script>')[0])
  if(!bin && !process.env.CI)return t.skip('Chromium unavailable')
  assert.ok(bin)
  writeFileSync(file,html.replace('</body>',()=>'<script type="module">('+journey.toString()+')()</script></body>'))
  const out=execFileSync(bin,['--headless=new','--disable-gpu','--no-sandbox','--disable-dev-shm-usage','--window-size=390,844','--virtual-time-budget=5000','--dump-dom',pathToFileURL(file).href],{encoding:'utf8',maxBuffer:5000000,timeout:30000})
  assert.ok(out.includes('<body>W30_OK</body>'),out.slice(-350))
})

test('screen rejects known and repeated articles without issuing an approval',async()=>{
  const {screen}=await import('../expansion/screen.mjs')
  const known=require('../vergleich-media.js').filter(m=>m.id.startsWith('v')).map(m=>({doi:m.sourceUrl}))
  assert.ok(known.length>=50)
  assert.ok(screen(known).every(r=>r.reason==='publication in Docutis'))
  const x={doi:'10.0000/unit-test',figure:'1',consent:'fixture',fit:'fixture',license:'CC BY 4.0'}
  const rows=screen([x,{...x,doi:'https://doi.org/10.0000%2FUNIT-TEST'}])
  assert.match(rows[0].reason,/unverified/)
  assert.match(rows[1].reason,/repeated/)
})

test('publication leads stay outside the learner pack',async()=>{
  const {screen}=await import('../expansion/screen.mjs')
  const leads=require('../expansion/leads.json')
  assert.ok(leads.every(l=>l.status==='unapproved'))
  assert.ok(screen(leads).every(r=>r.reason.startsWith('unverified')))
})
