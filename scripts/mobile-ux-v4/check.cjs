// Development only. Requires Playwright and an installed browser.
const fs = require('node:fs')
const path = require('node:path')
const http = require('node:http')
const assert = require('node:assert/strict')
const pw = require('playwright')
const {execFileSync} = require('node:child_process')
const out = path.resolve(process.argv[2] || fs.mkdtempSync(path.join(require('node:os').tmpdir(),'mobile-review-')))
fs.mkdirSync(out,{recursive:true})
const candidate = execFileSync(process.execPath,[path.join(__dirname,'preview.cjs')],{encoding:'utf8'}).trim()
const sizes = [[320,568],[360,800],[375,812],[390,844],[393,852],[402,874],[430,932],[768,1024],[1024,768],[1440,900],[844,390]]
const types = {js:'text/javascript',mjs:'text/javascript',css:'text/css',svg:'image/svg+xml',html:'text/html',jpg:'image/jpeg',png:'image/png',json:'application/json',webp:'image/webp'}
const serve = root => new Promise(resolve=>{
  const server = http.createServer((req,res)=>{
    const name = new URL(req.url,'http://localhost').pathname.slice(1)||'index.html'
    const file = path.resolve(root,name)
    if (!file.startsWith(root+path.sep)||name.startsWith('.')||!fs.statSync(file,{throwIfNoEntry:false})?.isFile()) return res.writeHead(404).end()
    res.setHeader('Content-Type',types[name.split('.').pop()]||'application/octet-stream')
    fs.createReadStream(file).pipe(res)
  }).listen(0,'127.0.0.1',()=>resolve(server))
})
const results=[], errors=[], shots={}
const settle = p => p.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve()))))
async function measure(p) {
  return p.evaluate(()=>{
    const all = selector=>[...document.querySelectorAll(selector)].filter(e=>e.offsetWidth)
    const box = e=>e.getBoundingClientRect()
    const dock = document.querySelector('.bottom-tabs')
    const edge = dock.offsetWidth ? box(dock).top : innerHeight
    const controls = all('.ac-tools button,.brand,#docutisLanguage,.bottom-tabs a,#studioHome a,#studioHome summary')
    const links = all('.studio-path,.studio-more-path a')
    const tabs = all('.bottom-tabs a,.ac-tools button')
    const overlap = tabs.filter((e,i)=>tabs.slice(i+1).some(s=>Math.min(box(s).right,box(e).right)-Math.max(box(s).left,box(e).left)>1 && Math.min(box(s).bottom,box(e).bottom)-Math.max(box(s).top,box(e).top)>1))
    return {
      overflow:document.documentElement.scrollWidth-innerWidth,
      small:controls.filter(e=>box(e).width<43.95||box(e).height<43.95).length,
      clipped:all('.bottom-tabs span,.studio-path-copy strong,.studio-study-actions a').filter(e=>e.scrollWidth>e.clientWidth+1||e.scrollHeight>e.clientHeight+1).length,
      overlap:overlap.length,
      visible:links.filter(e=>box(e).bottom<=edge&&box(e).top>=0).length,
      daily:Math.round(box(document.querySelector('.studio-daily')).top),
      dailyScroll:Math.max(0,Math.ceil(box(document.querySelector('#studyStrip')).bottom-edge)),
      reserve:Math.floor(parseFloat(getComputedStyle(document.body).paddingBottom)-dock.offsetHeight),
      dom:document.querySelectorAll('*').length,
      shift:window.shiftTotal, load:Math.round(performance.getEntriesByType('navigation')[0].loadEventEnd),
      y:Math.round(box(document.querySelector('.studio-path')).top)
    }
  })
}
async function run(){
 const browser=await pw[process.env.ENGINE||'chromium'].launch({executablePath:process.env.CHROME||undefined})
 try {
 for(const [v,root] of [process.cwd(),candidate].entries()){
  const server=await serve(root)
  const url='http://127.0.0.1:'+server.address().port+'/'
  try {
  for(const lang of ['de','tr','en']) for(const mode of ['light','dark']){
    const p=await browser.newPage({viewport:{width:390,height:844},serviceWorkers:'block',reducedMotion:'reduce'})
    p.setDefaultTimeout(6000)
    p.on('pageerror',e=>errors.push(String(e)))
    await p.addInitScript(({lang,mode})=>{
      localStorage.setItem('docutis-language',lang)
      localStorage.setItem('docutis-ac-mode',mode)
      if(PerformanceObserver.supportedEntryTypes.includes('layout-shift')){
        window.shiftTotal=0
        new PerformanceObserver(l=>l.getEntries().forEach(e=>{if(!e.hadRecentInput)window.shiftTotal+=e.value})).observe({type:'layout-shift',buffered:true})
      }
    },{lang,mode})
    await p.goto(url)
    await p.waitForSelector('#studyStrip:visible')
    await p.waitForTimeout(350)
    assert.equal(await p.locator('html').getAttribute('lang'),lang)
    assert.equal(await p.locator('html').evaluate(e=>e.classList.contains('ac-dark')),mode==='dark')
    async function shot(name,fullPage=false){
      await settle(p)
      const png=await p.screenshot({fullPage,animations:'disabled'})
      ;(shots[name]??=[])[v]=png.toString('base64')
      fs.writeFileSync(path.join(out,name+'-'+v+'.png'),png)
    }
    for(const [width,height] of [[390,844],...sizes.filter(([w])=>w!==390)]){
      await p.setViewportSize({width,height})
      await settle(p)
      const m={v,lang,mode,width,height,...await measure(p)}
      results.push(m)
      if(v&&(m.overflow||m.clipped||m.overlap||m.reserve<0))errors.push(m)
      if(width===390&&lang==='de'){
        await shot('DE-'+mode)
        if(mode==='light'){
          await shot('Full',true)
          await p.evaluate(()=>window.scrollTo({top:document.querySelector('.studio-daily').offsetTop-24,behavior:'instant'}))
          await shot('Daily')
          await p.evaluate(()=>window.scrollTo({top:0,behavior:'instant'}))
        }
        if(process.env.AXE){
          await p.addScriptTag({path:process.env.AXE})
          const audit=await p.evaluate(async()=>(await axe.run({runOnly:['color-contrast','button-name','link-name','aria-valid-attr-value']})).violations.map(x=>[x.id,x.nodes.map(n=>[n.target,n.failureSummary])]))
          fs.writeFileSync(path.join(out,'axe-'+v+mode+'.json'),JSON.stringify(audit))
        }
      }
      if(width===320&&lang==='de'&&mode==='light')await shot('Small')
      if(width===1440&&lang==='en'&&mode==='light')await shot('Desktop')
      if(width===402&&lang==='tr'&&mode==='dark')await shot('TR-dark')
    }
    await p.setViewportSize({width:320,height:568})
    await p.evaluate(()=>document.documentElement.style.fontSize='200%')
    await settle(p)
    const big={v,lang,mode,width:320,scale:2,...await measure(p)}
    results.push(big)
    if(v&&(big.overflow||big.overlap||big.clipped||big.reserve<0))errors.push(big)
    if(lang==='de'&&mode==='light')await shot('Large')
    await p.evaluate(()=>document.documentElement.style.removeProperty('font-size'))
    await p.setViewportSize({width:390,height:844})
    if(lang==='de'&&mode==='light'){
      await p.locator('.home-credits summary').click()
      await p.waitForSelector('.home-credits[open]')
      await p.locator('.home-credits summary').click()
      await p.locator('.studio-path[href="#trainingModule"]').click()
      await p.waitForSelector('.training-setup')
      await p.waitForTimeout(400)
      await p.evaluate(()=>document.querySelector('#trainingModule').scrollIntoView({behavior:'instant'}))
      await shot('Training')
      await p.locator('.training-setup > .training-primary').click()
      await p.waitForSelector('.training-figure img')
      const src=await p.locator('.training-figure img').first().getAttribute('src')
      await p.locator('.bottom-tabs [data-studio-nav=home]').click()
      await p.waitForSelector('#studioHome')
      await p.goBack()
      await p.waitForSelector('.training-figure img')
      assert.equal(await p.locator('.training-figure img').first().getAttribute('src'),src)
      for(const name of ['patterns','learn','guides','reference','home']){
        await p.locator('.bottom-tabs [data-studio-nav='+name+']').click()
        await p.waitForSelector('.bottom-tabs [data-studio-nav='+name+'][aria-current]')
        await settle(p)
        if(v&&await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth))errors.push(name)
      }
      await p.locator('.ac-tools button').nth(2).click()
      await p.waitForSelector('html.ac-dark')
      await p.locator('#docutisLanguage').selectOption('tr')
      await p.waitForSelector('html[lang=tr]')
      await settle(p)
      await p.locator('#docutisLanguage').focus()
      await p.keyboard.press('Tab')
      assert(await p.evaluate(()=>document.activeElement.matches(':focus-visible')))
      await p.locator('#docutisLanguage').selectOption('en')
      await p.waitForSelector('html[lang=en]')
    }
    await p.close()
    console.log(v,lang,mode)
  }
  }finally{server.close()}
 }
 }finally{
   await browser.close()
   fs.writeFileSync(path.join(out,'metrics.json'),JSON.stringify({results,errors},null,2))
   console.log(out,errors.slice(0,4))
 }
 const items=Object.entries(shots).map(([name,pair])=>'<section id="'+name+'"><h2>'+name+'</h2><div>'+pair.map((src,i)=>'<figure><figcaption>'+(i?'Mobil 4.0':'Mevcut')+'</figcaption><img alt="'+name+'" src="data:image/png;base64,'+src+'"></figure>').join('')+'</div></section>').join('')
 fs.writeFileSync(path.join(out,'Docutis-Galeri.html'),`<!doctype html><html lang="tr"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Docutis · Mobil 4.0</title>
<style>body{font:16px system-ui;background:#f6f3f1;color:#211b1e;text-align:center;margin:auto}header{position:sticky;top:0;background:white;padding:10px;border-bottom:1px solid #ddd}button,select{padding:12px;background:white;color:inherit;border:1px solid #ccc;border-radius:8px;font:inherit}button[aria-pressed=true]{background:#a80d16;color:white}div{display:flex;justify-content:center;gap:10px}figure{margin:0;min-width:0}figcaption{margin:8px}img{max-width:100%}section{scroll-margin-top:120px}body[data-mode="1"] figure:last-child,body[data-mode="2"] figure:first-child{display:none}</style>
<header><select aria-label="Görünüm" onchange="location.hash=this.value">${Object.keys(shots).map(n=>'<option>'+n+'</option>').join('')}</select> <button aria-pressed="true">Yan yana</button> <button>Önce</button> <button>Sonra</button></header><h1>Docutis Academy · Mobil 4.0</h1>${items}
<script>const buttons=[...document.querySelectorAll('button')];buttons.forEach((b,i)=>b.onclick=()=>{const current=[...document.querySelectorAll('section')].find(s=>s.getBoundingClientRect().bottom>120);document.body.dataset.mode=i;buttons.forEach(x=>x.setAttribute('aria-pressed',x===b));current?.scrollIntoView()})</script></html>`)
 assert.deepEqual(errors,[])
}
run().catch(e=>{console.error(e);process.exitCode=1})
