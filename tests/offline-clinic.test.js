'use strict'
const test = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const vm = require('node:vm')
const { resolve } = require('node:path')
const root = resolve(__dirname, '..')
const origin = 'https://example.test/Docutis/'
const url = p => new URL(p, origin).href
const read = p => fs.readFileSync(resolve(root,p),'utf8')
function harness() {
  const handlers = {}, entries = new Map(), held = new Set()
  let broken = false
  const cache = {
    async addAll(requests) {
      const staged = new Map()
      for (const r of requests) {
        const path = r.url.slice(origin.length)
        if (broken && path.includes('w782')) throw Error('disconnected')
        const data = fs.readFileSync(resolve(root,path))
        staged.set(r.url,new Response(data,{ headers:{'content-type':path.endsWith('.html')?'text/html':'application/octet-stream'} }))
      }
      for (const [k,v] of staged) entries.set(k,v)
    },
    async match(key) { return entries.get(key.url || key)?.clone() }
  }
  const caches = {open:async()=>cache,match:cache.match,delete:async()=>entries.clear()}
  const self = { location:new URL(url('sw.js')),clients:{get:async()=>({url:url('consultations.html?offline=1')})},
    DOCUTIS_QUARANTINE:{isHidden:p=>held.has(p.split('/').pop())},addEventListener:(k,f)=>handlers[k]=f }
  vm.runInNewContext(read('sw.js'), {importScripts(){}, self, caches, URL, Request, Response, setTimeout, clearTimeout, fetch:async()=>{throw Error('offline')}})
  async function send(action) {
    let reply, done
    handlers.message({data:{type:'clinic-pack',action},ports:[{postMessage:r=>reply=r}],waitUntil:p=>done=p})
    await done
    return reply
  }
  function load(path) {
    let result
    handlers.fetch({request:{mode:'navigate',method:'GET',url:url(path),headers:new Headers()},clientId:'tab',respondWith:p=>result=p})
    return result
  }
  return {send,load,entries,held,breakNetwork(){ broken=true }}
}

test('clinic package includes every dedicated image, working offline navigation and removal',async()=>{
  const h=harness()
  assert.equal((await h.send('check')).pack,null)
  const {pack}=await h.send('save')
  assert.ok(pack.count>=15)
  assert.equal(pack.photos,3)
  assert.equal(await (await h.load('consultations.html?offline=1')).text(),read('consultations.html'))
  assert.equal(await (await h.load('offline.html')).text(),read('offline.html'))
  for (const file of h.entries.keys()) if (file.endsWith('.png')) {
    const res=await h.load(file)
    assert.ok((await res.arrayBuffer()).byteLength>1000)
  }
  await h.send('remove')
  assert.equal(h.entries.size,0)
  assert.equal((await h.load('consultations.html?offline=1')).status,302)
})
test('partial downloads, interrupted updates, eviction and privacy holds never produce a false ready state',async()=>{
  const h=harness()
  await h.send('save')
  h.breakNetwork()
  assert.ok((await h.send('save')).error)
  assert.ok((await h.send('check')).pack)
  h.held.add('w781.png')
  assert.equal((await h.load('assets/media/consultations/w781.png')).status,404)
  assert.equal((await h.send('check')).pack,null)
  assert.ok((await h.send('save')).error)
  h.held.clear()
  h.entries.delete(url('assets/media/consultations/w782.png'))
  assert.equal((await h.send('check')).pack,null)
})

test('Chromium opens a saved examination and its photo with the server disconnected',{timeout:60000},async t=>{
  const {spawn,spawnSync}=require('node:child_process')
  const bin=['google-chrome','chromium','chromium-browser'].find(b=>spawnSync(b,['--version']).status===0)
  if (!bin && !process.env.CI) return t.skip('Chrome unavailable')
  assert.ok(bin)
  const {setTimeout:pause}=require('node:timers/promises')
  const profile=fs.mkdtempSync(resolve(require('node:os').tmpdir(),'clinic-test-'))
  let disconnected=false
  const server=require('node:http').createServer((req,res)=>{
    if(disconnected) return req.socket.destroy()
    const file=new URL(req.url,origin).pathname.slice('/Docutis/'.length)
    const mime={html:'text/html',js:'text/javascript',png:'image/png',woff2:'font/woff2'}[file.split('.').pop()]
    if(!mime||!req.url.startsWith('/Docutis/')||file.includes('..')||!fs.existsSync(resolve(root,file))) {
      res.writeHead(404);res.end();return
    }
    res.writeHead(200,{'Content-Type':mime,'Cache-Control':'no-store'})
    res.end(fs.readFileSync(resolve(root,file)))
  })
  await new Promise(done=>server.listen(0,'127.0.0.1',done))
  const base='http://127.0.0.1:'+server.address().port+'/Docutis/'
  const chrome=spawn(bin,['--headless=new','--disable-gpu','--no-sandbox','--disable-dev-shm-usage','--remote-debugging-port=0','--user-data-dir='+profile,'--window-size=390,844','about:blank'],{stdio:'ignore'})
  let socket
  t.after(async()=>{
    socket?.close()
    server.closeAllConnections()
    server.close()
    if(chrome.exitCode===null){const exit=new Promise(done=>chrome.once('exit',done));chrome.kill();await exit}
    fs.rmSync(profile,{recursive:true,force:true,maxRetries:4})
  })
  async function until(fn,label) {
    for(let i=0;i<120;i++){try{const result=await fn();if(result)return result}catch{}await pause(100)}
    assert.fail(label)
  }
  const port=await until(()=>fs.readFileSync(resolve(profile,'DevToolsActivePort'),'utf8').split('\n')[0],'Chrome startup')
  const targets=await (await fetch('http://127.0.0.1:'+port+'/json/list')).json()
  socket=new WebSocket(targets.find(x=>x.type==='page').webSocketDebuggerUrl)
  await new Promise(done=>socket.onopen=done)
  let id=0
  const pending=new Map()
  socket.onmessage=({data})=>{
    const packet=JSON.parse(data)
    if(pending.has(packet.id)){pending.get(packet.id)(packet.result);pending.delete(packet.id)}
  }
  const call=(method,params)=>new Promise(done=>{
    pending.set(++id,done)
    socket.send(JSON.stringify({id,method,params}))
  })
  const js=async expression=>(await call('Runtime.evaluate',{expression,returnByValue:true}))?.result?.value
  const navigate=path=>call('Page.navigate',{url:base+path})
  await navigate('offline.html')
  await until(()=>js("!document.querySelector('#save').disabled && !!navigator.serviceWorker.controller"),'control')
  await js("document.querySelector('#save').click()")
  await until(()=>js("!document.querySelector('#open').hidden"),'download')
  disconnected=true
  await call('Page.navigate',{url:'about:blank'})
  await until(()=>js("location.href==='about:blank'"),'close')
  await navigate('offline.html')
  await until(()=>js("!document.querySelector('#open').hidden"),'offline restart')
  await js("document.querySelector('#open').click()")
  await until(()=>js("!!document.querySelector('[data-group=new]')"),'room')
  await js("for(let i=0;i<10 && !document.querySelector('[data-visit=sim-781]');i++) document.querySelector('[data-group=new] .quiet')?.click()")
  await js("document.querySelector('[data-visit=sim-781]').click();document.querySelector('.sp-primary-btn').click()")
  await until(()=>js("document.querySelector('.visit-photo img').naturalWidth>0"),'offline image')
})
