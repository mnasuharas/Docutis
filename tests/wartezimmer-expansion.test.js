const test = require('node:test')
const assert = require('node:assert/strict')
const { spawnSync, execFileSync } = require('node:child_process')
const { mkdtempSync, rmSync, readFileSync, writeFileSync } = require('node:fs')
const { join } = require('node:path')
const { tmpdir } = require('node:os')
const { pathToFileURL } = require('node:url')

test('18 drafts and source images, all decisions and reveal timing', async () => {
  const { added, combined, examples } = await import('../expansion/pack.mjs')
  const { viewFor, languages, confidence } = await import('../sprechstunde/shared/contract.mjs')
  const { replay } = await import('../sprechstunde/engine/encounter.mjs')
  assert.equal(combined.length,30)
  for(const d of added) for(const lang of languages) {
    assert.ok(examples[d.id].note[lang])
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
        if(!q('#app img'))q('.sp-primary-btn').click()
        if(!q('#app img')?.alt || !q('#app a[href*="creativecommons.org"]'))throw Error(lang+i+' missing example')
        q('#home').click()
      }
      window.confirm=()=>true
      document.querySelector('.desk > button:last-child').click()
    }
    document.body.textContent='W30_OK'
  }catch(e){document.body.textContent='ERROR '+e}
}

test('local preview displays attributed examples only after reveal', t=>{
  const bin=['google-chrome','chromium','chromium-browser'].find(b=>spawnSync(b,['--version']).status===0)
  const dir=mkdtempSync(join(tmpdir(),'w30-'))
  t.after(()=>rmSync(dir,{recursive:true,force:true}))
  const file=join(dir,'preview.html')
  execFileSync(process.execPath,[join(__dirname,'../expansion/preview.mjs'),file])
  const html=readFileSync(file,'utf8')
  new Function(html.split('<script type="module">')[1].split('</script>')[0])
  if(!bin && !process.env.CI)return t.skip('Chromium unavailable')
  assert.ok(bin)
  writeFileSync(file,html.replace('</body>',()=>'<script type="module">('+journey.toString()+')()</script></body>'))
  const out=execFileSync(bin,['--headless=new','--disable-gpu','--no-sandbox','--disable-dev-shm-usage','--window-size=390,844','--virtual-time-budget=5000','--dump-dom',pathToFileURL(file).href],{encoding:'utf8',maxBuffer:5000000,timeout:30000})
  assert.ok(out.includes('<body>W30_OK</body>'),out.slice(-350))
})
