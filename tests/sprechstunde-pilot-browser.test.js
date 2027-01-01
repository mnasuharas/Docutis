'use strict'
const test = require('node:test')
const assert = require('node:assert/strict')
const { createServer } = require('node:http')
const { readFile } = require('node:fs/promises')
const { resolve, sep, extname } = require('node:path')
const { spawnSync } = require('node:child_process')
const { launchChrome } = require('./support/chrome-start')

// Exercise every public patient using DOM actions, including a sparse workup and return visit.
// Each run starts with empty clinical storage. No access to the page's private draft objects.
function completePatient(id) {
  const el = s => document.querySelector(s)
  const click = s => {
    const node = el(s)
    if (!node || node.disabled) throw Error(id + ' missing ' + s)
    node.click()
  }
  const proceed = () => click('[data-key=primary]')
  el('#expand')?.click()
  click('[data-case="' + id + '"]')
  if (el('.sp-compact')) {
    click('.sp-compact .sp-second')
    proceed()
    for (const k of ['action','reason','confidence']) click('[data-key^="' + k + '-"]')
    proceed()
    if (el('[data-stage=pending]')) proceed()
  } else {
    click('#sp-tab-exam')
    click('.sp-ask')
    click('#sp-tab-decide')
    for (let i = 0; i < 20 && !el('.sp-report'); i++) {
      if (el('.sp-option')) {
        click('.sp-option')
        el('[data-key=sure-low]')?.click()
        for (let j = 0; j < 6 && el('[data-key=primary][aria-disabled=true]'); j++) click('.sp-option:not(.is-on)')
      }
      proceed()
    }
  }
  if (!el('.sp-paper[lang=de]') || !el('.sp-refs a')) throw Error(id + ' incomplete')
  return id
}

// Use the real pilot DOM. The test handler is injected by the loopback server only.
async function journey() {
  const el = s => document.querySelector(s), all = s => [...document.querySelectorAll(s)]
  const click = s => { const x = el(s); if (!x) throw Error('missing ' + s); x.click() }
  function check(name, ok) {
    if (!ok) throw Error(name)
    if (document.documentElement.scrollWidth > innerWidth + 1) throw Error('overflow ' + name)
    for (const x of all('button, select, summary, a[href]')) {
      const r = x.getBoundingClientRect()
      if (r.width && r.height && (r.height < 43.5 || r.width < 43.5)) throw Error('small target ' + name + ' ' + x.textContent.trim().slice(0, 40) + ' ' + Math.round(r.width) + 'x' + Math.round(r.height))
      if (r.width && (r.left < -1 || r.right > innerWidth + 1)) throw Error('outside ' + name + ' ' + x.textContent.trim().slice(0, 40))
    }
    const heading = el('.sp-top-title')?.getBoundingClientRect(), tools = el('.sp-top-tools')?.getBoundingClientRect()
    if (heading && heading.right > tools.left + 1) throw Error('top bar overlaps ' + name)
  }
  const speak = lang => { el('#language').value = lang; el('#language').dispatchEvent(new Event('change')) }
  const decide = () => {
    if (el('.sp-visit').dataset.stage === 'waiting') return click('[data-key=primary]')
    const single = el('.sp-options').getAttribute('role') === 'radiogroup'
    for (let i = 0; i < (single ? 1 : 2); i++) all('.sp-option')[i].click()
    el('[data-key=sure-low]')?.click()
    click('[data-key=primary]')
  }
  try {
    if (sessionStorage.getItem('reload')) {
      check('partial choice restored', el('.sp-option.is-on')?.dataset.key === sessionStorage.getItem('pick'))
      check('restored language', document.documentElement.lang === 'de' && el('#language').value === 'de')
      check('restored visit and answer', el('.sp-visit') && el('.sp-patient'))
      click('#sp-tab-history')
      check('answer kept', el('.sp-turn'))
      click('#sp-tab-decide')
      for (let i = 0; i < 12 && !el('.sp-report'); i++) decide()
      check('discussion', el('.sp-report') && el('.sp-refs a') && el('.sp-paper[lang=de]'))
      all('.sp-report details').forEach(d => { d.open = true })
      for (const lang of ['de', 'tr', 'en']) { speak(lang); all('.sp-report details').forEach(d => { d.open = true }); check('discussion ' + lang, el('.sp-report')) }
      click('#home')
      check('return focus', document.activeElement.dataset.case === 'sim-001')
      check('room lists the finished visit', el('[data-group=read] button'))
      await new Promise(resolve => setTimeout(resolve, 300))
      check('back to room', el('.sp-room') && !history.state)
      click('#advance')
      click('#expand')
      click('[data-case="sim-781"]')
      check('no photo in history', !el('main img'))
      click('#sp-tab-exam')
      check('before inspection', !el('main img'))
      click('[data-key=e01]')
      await el('main img').decode()
      check('examination illustration', el('main img').naturalWidth && !el('a[href*="PMC"]'))
      speak('tr')
      click('#sp-tab-decide')
      for (let i=0; i<16 && !el('.sp-report'); i++) {
        if (!el('.sp-option')) { click('[data-key=primary]'); continue }
        click('.sp-option')
        el('[data-key=sure-low]')?.click()
        for (let j=0; j<6 && el('[data-key=primary][aria-disabled=true]'); j++) click('.sp-option:not(.is-on)')
        click('[data-key=primary]')
      }
      check('illustration source', el('.sp-refs a[href*="PMC4372314"]') && el('.sp-paper[lang=de]'))
      parent.document.body.textContent = 'PILOT_PASS ' + innerWidth
      return
    }
    for (const lang of ['de','en','tr']) { speak(lang); check('room ' + lang, document.documentElement.lang === lang && all('[data-case]').length === 8) }
    click('#theme')
    for (const lang of ['de','en','tr']) { speak(lang); check('second theme ' + lang, all('[data-case]').length === 8) }
    click('#theme')
    click('#expand')
    check('lookup focus', document.activeElement === el('#lookup'))
    el('#lookup').value = el('.sp-no').textContent
    el('#lookup').dispatchEvent(new Event('input'))
    check('filtered', all('li:not([hidden]) [data-case]').length < 175)
    el('#lookup').value = ''
    el('#lookup').dispatchEvent(new Event('input'))
    check('full inventory', new Set(all('[data-case]').map(x => x.dataset.case)).size === 175)
    const first = all('[data-case]').find(x => x.dataset.case === 'sim-001')
    first.click()
    check('blind', !el('main a, .sp-report, .sp-turn, .sp-grade') && el('[aria-selected=true]').id === 'sp-tab-history')
    click('.sp-ask')
    check('answer', el('.sp-turn') && document.activeElement.classList.contains('sp-turn'))
    click('#sp-tab-decide')
    check('decision closed before examination', el('.sp-gate') && !el('.sp-option'))
    click('#sp-tab-history')
    el('#sp-tab-history').dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight' }))
    check('keyboard tab navigation', document.activeElement.id === 'sp-tab-exam')
    click('.sp-ask')
    check('finding', el('.sp-result'))
    click('#sp-tab-tests')
    check('tests', el('.sp-ask'))
    click('#sp-tab-decide')
    all('.sp-option')[0].click()
    const kept = el('.sp-option.is-on').dataset.key
    speak('de')
    check('choice survives language', el('.sp-option.is-on').dataset.key === kept)
    speak('tr'); check('decision tr', el('.sp-option')); speak('en'); check('decision en', el('.sp-option')); speak('de')
    click('[data-key=record]')
    check('record', el('dialog[open]') || innerWidth > 1000)
    el('dialog').close()
    document.documentElement.classList.toggle('ac-dark')
    check('dark', getComputedStyle(document.body).backgroundColor !== 'rgb(255, 255, 255)')
    decide()
    check('silent after the first decision', !el('.sp-grade, .sp-report'))
    click('.sp-option')
    sessionStorage.setItem('pick', el('.sp-option.is-on').dataset.key)
    sessionStorage.setItem('reload','yes')
    location.reload()
  } catch (e) { parent.document.body.textContent = 'PILOT_ERROR ' + e.message }
}

test('Sprechstunde pilot in Chromium: history, commit, reload, calendar and debrief', {timeout:process.env.SPRECHSTUNDE_SWEEP === '1' ? 600000 : 150000}, async t => {
  const bin = ['google-chrome','chromium','chromium-browser'].find(b => spawnSync(b,['--version']).status === 0)
  if (!bin && !process.env.CI) return t.skip('Chrome unavailable')
  assert.ok(bin, 'Chrome required in CI')
  const base = resolve(__dirname, '..')
  const server = createServer(async (req,res) => {
    try {
      const asked = new URL(req.url, 'http://localhost')
      // A window cannot be narrower than about 500 pixels, a frame can.
      if (asked.pathname === '/frame') return res.writeHead(200, {'Content-Type':'text/html'}).end('<body style="margin:0"><script>sessionStorage.clear()</script><iframe style="border:0;height:844px;width:' + Number(asked.searchParams.get('w')) + 'px" src="' + asked.searchParams.get('p') + '"></iframe></body>')
      const path = resolve(base, '.' + new URL(req.url,'http://localhost').pathname.replace(/^\/Docutis\//, '/'))
      if (!path.startsWith(base + sep)) throw Error('outside root')
      const mime = {'.mjs':'text/javascript','.html':'text/html; charset=utf-8','.css':'text/css','.woff2':'font/woff2','.png':'image/png'}[extname(path)]
      if (!mime) throw Error('missing')
      let data = await readFile(path)
      if (!req.url.includes('sweep') && (path.endsWith('/pilot/index.html') || path.endsWith('/consultations.html'))) {
        data = data.toString().replace('</body>', '<script type="module">(' + journey.toString() + ')()</script></body>')
      }
      res.writeHead(200, {'Content-Type': mime})
      res.end(data)
    } catch { res.writeHead(404).end() }
  })
  await new Promise(done => server.listen(0, '127.0.0.1', done))
  t.after(() => server.close())
  const chrome = await launchChrome(bin)
  t.after(() => chrome.dispose())
  const page = (await (await fetch(chrome.endpoint + '/json')).json()).find(x => x.type === 'page')
  const socket = new WebSocket(page.webSocketDebuggerUrl)
  t.after(() => socket.close())
  await new Promise((ok, fail) => { socket.onopen = ok; socket.onerror = fail })
  let seq = 0
  const send = (method, params) => new Promise((ok, fail) => {
    const id = ++seq
    socket.onmessage = event => {
      const m = JSON.parse(event.data)
      if (m.id === id) m.error ? fail(Error(m.error.message)) : ok(m.result)
    }
    socket.send(JSON.stringify({ id, method, params }))
  })
  for (const entry of ['/sprechstunde/pilot/index.html', '/Docutis/consultations.html']) for (const width of [320,375,390,402,430,768,1280,1440]) {
    const url = 'http://127.0.0.1:' + server.address().port + '/frame?w=' + width + '&p=' + entry
    await send('Page.navigate', { url })
    let result
    for (let i = 0; i < 160; i++) {
      await new Promise(ok => setTimeout(ok, 60))
      const read = await send('Runtime.evaluate', { expression: 'location.href === ' + JSON.stringify(url) + ' && document.body?.textContent' })
      result = read.result.value
      if (/^PILOT_/.test(result)) break
    }
    assert.equal(result, 'PILOT_PASS ' + width, entry + ' ' + width + ': ' + result)
  }

  // Optional extended run in a clean top-level document, separate from the iframe UI matrix.
  if (process.env.SPRECHSTUNDE_SWEEP === '1') {
    const url = 'http://127.0.0.1:' + server.address().port + '/Docutis/consultations.html?sweep'
    await send('Runtime.evaluate', {expression:'sessionStorage.clear()'})
    await send('Page.navigate', {url})
    for (let i=0;i<200;i++) {
      const loaded = await send('Runtime.evaluate', {expression:'location.href === ' + JSON.stringify(url) + ' && !!document.querySelector("#expand")'})
      if (loaded.result.value) break
      await new Promise(resolve=>setTimeout(resolve,50))
    }
    const {expected} = require('../sprechstunde/pilot/registry.mjs')
    for (const id of expected) {
      const response = await send('Runtime.evaluate', {expression:`(() => {
        window.confirm = () => true
        document.querySelector('#reset')?.click()
        const result = (${completePatient.toString()})('${id}')
        history.replaceState(null,'')
        document.querySelector('#home').click()
        return result
      })()`})
      assert.equal(response.result.value,id,response.exceptionDetails?.exception?.description)
    }
  }
})
