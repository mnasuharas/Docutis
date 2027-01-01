'use strict'
const test = require('node:test')
const assert = require('node:assert/strict')
const { createServer } = require('node:http')
const { readFile } = require('node:fs/promises')
const { resolve, sep, extname } = require('node:path')
const { execFile, spawnSync } = require('node:child_process')
const run = require('node:util').promisify(execFile)

// Use the real pilot DOM. The test handler is injected by the loopback server only.
async function journey() {
  const el = s => document.querySelector(s)
  const click = s => el(s).click()
  function check(name, ok) {
    if (!ok) throw Error(name)
    if (document.documentElement.scrollWidth > innerWidth + 1) throw Error('overflow ' + name)
  }
  try {
    if (sessionStorage.getItem('reload')) {
      check('restored language', document.documentElement.lang === 'de' && el('#language').value === 'de')
      check('restored inbox', el('[data-group=waiting] button'))
      click('#advance')
      click('[data-group=ready] button')
      check('scheduled review', el('.sp-result-panel') && el('.reading a'))
      click('.sp-primary-btn')
      check('next visit', el('[data-sp-stage=history]'))
      document.body.textContent = 'PILOT_PASS'
      return
    }
    for (const lang of ['de','en','tr']) {
      el('#language').value = lang
      el('#language').dispatchEvent(new Event('change'))
      check('room ' + lang, document.documentElement.lang === lang)
    }
    function selectVisit(n) {
      const selector = '[data-visit="sim-' + n + '"]'
      for (let i=0; i<9 && !el(selector); i++) click('[data-group=new] .quiet')
      click(selector)
    }
    check('compact room', document.querySelectorAll('[data-group=new] [data-visit]').length === 8)
    for (const n of [706, 722, 751]) {
      selectVisit(n)
      click('.sp-ask-btn')
      click('.sp-primary-btn')
      check('text only', !el('img, .sp-result-panel'))
      document.querySelectorAll('fieldset').forEach(f => f.querySelector('input').click())
      click('.sp-primary-btn')
      check('discussion', el('.sp-result-panel'))
      click('#home')
    }
    for (const [i, lang] of ['de','en','tr'].entries()) {
      el('#language').value = lang
      el('#language').dispatchEvent(new Event('change'))
      selectVisit(781+i)
      check('no early photo', !el('img'))
      click('.sp-ask-btn')
      click('.sp-primary-btn')
      const photo = el('.visit-photo img')
      if (!photo.complete) await new Promise((resolve, reject) => {
        photo.onload = resolve
        photo.onerror = () => reject(Error(photo.src))
      })
      check('loaded image', photo.naturalWidth > 0)
      check('photo ' + lang, photo.src.endsWith('w' + (781+i) + '.png') && !el('a[href*="doi.org"]'))
      document.querySelectorAll('fieldset').forEach(f => f.querySelector('input').click())
      click('.sp-primary-btn')
      if (el('[data-sp-stage=pending]')) click('.sp-primary-btn')
      check('illustrated debrief', el('.sp-result-panel') && el('.visit-photo a[href*="doi.org"]'))
      click('#home')
    }
    selectVisit('001')
    check('blind', !el('a, .reading, .sp-answer-body'))
    click('.sp-ask-btn')
    check('answer', el('.sp-answer-body'))
    click('.sp-primary-btn')
    check('exam', el('form') && el('.sp-primary-btn').disabled)
    document.querySelectorAll('fieldset').forEach(f => f.querySelector('input').click())
    el('#language').value = 'de'
    el('#language').dispatchEvent(new Event('change'))
    check('language switch', !el('.sp-primary-btn').disabled)
    click('.sp-primary-btn')
    check('pending', el('[data-sp-stage=pending]') && !el('a, .sp-result-panel'))
    sessionStorage.setItem('reload','yes')
    location.reload()
  } catch (e) { document.body.textContent = 'PILOT_ERROR ' + e.message }
}

test('Sprechstunde pilot in Chromium: history, commit, reload, calendar and debrief', {timeout:60000}, async t => {
  const bin = ['google-chrome','chromium','chromium-browser'].find(b => spawnSync(b,['--version']).status === 0)
  if (!bin && !process.env.CI) return t.skip('Chrome unavailable')
  assert.ok(bin, 'Chrome required in CI')
  const base = resolve(__dirname, '..')
  const server = createServer(async (req,res) => {
    try {
      const path = resolve(base, '.' + new URL(req.url,'http://localhost').pathname)
      if (!path.startsWith(base + sep)) throw Error('outside root')
      const mime = {'.png':'image/png','.mjs':'text/javascript','.html':'text/html; charset=utf-8','.css':'text/css','.woff2':'font/woff2'}[extname(path)]
      if (!mime) throw Error('missing')
      let data = await readFile(path)
      if (path.endsWith('/pilot/index.html') || path.endsWith('/consultations.html')) {
        data = data.toString().replace('</body>', '<script type="module">(' + journey.toString() + ')()</script></body>')
      }
      res.writeHead(200, {'Content-Type': mime})
      res.end(data)
    } catch { res.writeHead(404).end() }
  })
  await new Promise(done => server.listen(0, '127.0.0.1', done))
  t.after(() => server.close())
  for (const entry of ['/sprechstunde/pilot/index.html', '/consultations.html']) for (const width of [320,390,1280]) {
    const args = ['--headless=new','--disable-gpu','--no-sandbox','--disable-dev-shm-usage',
      '--window-size=' + width + ',844','--virtual-time-budget=4000','--dump-dom',
      'http://127.0.0.1:' + server.address().port + entry]
    const { stdout } = await run(bin,args,{timeout:17000})
    assert.ok(stdout.includes('<body>PILOT_PASS</body>'), width + ': ' + stdout.split('<body>').pop().slice(0,2400))
  }
})
