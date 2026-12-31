'use strict'
const test = require('node:test')
const assert = require('node:assert/strict')
const { createServer } = require('node:http')
const { readFile } = require('node:fs/promises')
const { resolve, sep, extname } = require('node:path')
const { execFile, spawnSync } = require('node:child_process')
const run = require('node:util').promisify(execFile)

// Use the real pilot DOM. The test handler is injected by the loopback server only.
function journey() {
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
      check('room lists the finished visit', el('[data-group=read] button'))
      // Leaving a visit also steps back in the browser history. Let that finish before the frame goes away.
      setTimeout(() => { parent.document.body.textContent = el('.sp-room') && !history.state ? 'PILOT_PASS ' + innerWidth : 'PILOT_ERROR history' }, 300)
      return
    }
    for (const lang of ['de','en','tr']) { speak(lang); check('room ' + lang, document.documentElement.lang === lang && all('[data-case]').length === 12) }
    const first = all('[data-case]').find(x => x.dataset.case === 'sim-001')
    first.click()
    check('blind', !el('main a, .sp-report, .sp-turn, .sp-grade') && el('[aria-selected=true]').id === 'sp-tab-history')
    click('.sp-ask')
    check('answer', el('.sp-turn') && document.activeElement.classList.contains('sp-turn'))
    click('#sp-tab-decide')
    check('decision closed before examination', el('.sp-gate') && !el('.sp-option'))
    click('#sp-tab-exam'); click('.sp-ask')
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
    sessionStorage.setItem('reload','yes')
    location.reload()
  } catch (e) { parent.document.body.textContent = 'PILOT_ERROR ' + e.message }
}

test('Sprechstunde pilot in Chromium: history, commit, reload, calendar and debrief', {timeout:150000}, async t => {
  const bin = ['google-chrome','chromium','chromium-browser'].find(b => spawnSync(b,['--version']).status === 0)
  if (!bin && !process.env.CI) return t.skip('Chrome unavailable')
  assert.ok(bin, 'Chrome required in CI')
  const base = resolve(__dirname, '..')
  const server = createServer(async (req,res) => {
    try {
      const asked = new URL(req.url, 'http://localhost')
      // A window cannot be narrower than about 500 pixels, a frame can.
      if (asked.pathname === '/frame') return res.writeHead(200, {'Content-Type':'text/html'}).end('<body style="margin:0"><iframe style="border:0;height:844px;width:' + Number(asked.searchParams.get('w')) + 'px" src="' + asked.searchParams.get('p') + '"></iframe></body>')
      const path = resolve(base, '.' + new URL(req.url,'http://localhost').pathname)
      if (!path.startsWith(base + sep)) throw Error('outside root')
      const mime = {'.mjs':'text/javascript','.html':'text/html; charset=utf-8','.css':'text/css','.woff2':'font/woff2','.png':'image/png'}[extname(path)]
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
  for (const entry of ['/sprechstunde/pilot/index.html', '/consultations.html']) for (const width of [320,375,390,402,430,768,1280,1440]) {
    const args = ['--headless=new','--disable-gpu','--no-sandbox','--disable-dev-shm-usage',
      '--window-size=1500,900','--virtual-time-budget=6000','--dump-dom',
      'http://127.0.0.1:' + server.address().port + '/frame?w=' + width + '&p=' + entry]
    const { stdout } = await run(bin,args,{timeout:17000})
    assert.ok(stdout.includes('PILOT_PASS ' + width + '<'), entry + ' ' + width + ': ' + stdout.slice(0,900))
  }
})
