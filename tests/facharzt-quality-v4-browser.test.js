const test = require('node:test')
const assert = require('node:assert/strict')
const { spawnSync } = require('node:child_process')
const { once } = require('node:events')
const path = require('node:path')
const { pathToFileURL } = require('node:url')
const { launchChrome } = require('./support/chrome-start')
const file = path.join(__dirname, '../docs/facharzt-quality-v4/fach-quality-review.html')

test('review page opens as a local file, decides, saves, exports, imports and fits a 375 px phone', { timeout: 90000 }, async (t) => {
  const bin = ['chromium', 'chromium-browser', 'google-chrome', 'google-chrome-stable'].find((n) => spawnSync('which', [n]).status === 0)
  if (!bin) {
    if (process.env.CI) throw Error('Chrome is required in CI')
    return t.skip('Chrome unavailable')
  }
  const chrome = await launchChrome(bin)
  t.after(() => chrome.dispose())
  const targets = await (await fetch(chrome.endpoint + '/json')).json()
  const socket = new WebSocket(targets.find((x) => x.type === 'page').webSocketDebuggerUrl)
  t.after(() => socket.close())
  await once(socket, 'open')
  const requests = []
  const problems = []
  socket.addEventListener('message', (ev) => {
    const m = JSON.parse(ev.data)
    if (m.method === 'Network.requestWillBeSent') requests.push(m.params.request.url)
    if (m.method === 'Runtime.exceptionThrown') problems.push(m.params.exceptionDetails.text + ' ' + (m.params.exceptionDetails.exception?.description || ''))
    if (m.method === 'Log.entryAdded' && m.params.entry.level === 'error') problems.push(m.params.entry.text)
  })
  let id = 0
  const send = (method, params = {}) => new Promise((resolve, reject) => {
    const seq = ++id
    const listener = (ev) => {
      const msg = JSON.parse(ev.data)
      if (msg.id !== seq) return
      socket.removeEventListener('message', listener)
      const error = msg.error || msg.result.exceptionDetails
      error ? reject(Error(JSON.stringify(error))) : resolve(msg.result)
    }
    socket.addEventListener('message', listener)
    socket.send(JSON.stringify({ id: seq, method, params }))
  })
  const run = async (expression) => (await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true })).result.value
  const until = async (expression) => {
    for (let i = 0; i < 150; i++) {
      try { if (await run(expression)) return } catch { /* The page may still be loading. */ }
      await new Promise((r) => setTimeout(r, 80))
    }
    throw Error('Timeout waiting for ' + expression)
  }
  const click = (sel) => run(`document.querySelector(${JSON.stringify(sel)}).click()`)
  const text = (sel) => run(`document.querySelector(${JSON.stringify(sel)})?.textContent`)
  const open = async () => {
    await send('Page.navigate', { url: pathToFileURL(file).href })
    await until(`document.readyState==='complete' && !!document.querySelector('#reveal')`)
  }
  for (const d of ['Page', 'Runtime', 'Network', 'Log']) await send(d + '.enable')
  await send('Emulation.setDeviceMetricsOverride', { width: 375, height: 812, deviceScaleFactor: 2, mobile: true })
  await open()

  // German first, nothing decided, answers hidden, deciding needs a look at the answer.
  assert.equal(await run('document.documentElement.lang'), 'de')
  assert.match(await text('#count'), /^0 von \d+ entschieden/)
  assert.equal(await run(`document.querySelectorAll('.opts .key').length`), 0)
  assert.equal(await run(`document.querySelectorAll('[aria-pressed=true]').length`), 1, 'only the language is chosen')
  assert.equal(await run(`document.querySelector('[data-choice=approved]').disabled`), true)

  const fits = async (label) => {
    const wide = await run(`(()=>{const w=document.documentElement.clientWidth;return document.documentElement.scrollWidth>w?[...document.querySelectorAll('body *')].filter(e=>e.getBoundingClientRect().right>w+1).slice(0,5).map(e=>e.tagName+'#'+e.id+'.'+e.className):[]})()`)
    assert.deepEqual(wide, [], label)
  }
  await run(`document.querySelectorAll('details').forEach(d=>{d.open=true})`)
  await click('#reveal')
  assert.ok((await run(`document.querySelectorAll('.opts .key').length`)) >= 1)
  for (const l of ['tr', 'en', 'de']) {
    await click(`[data-lang=${l}]`)
    assert.equal(await run('document.documentElement.lang'), l)
    await fits(l)
  }
  assert.deepEqual(await run(`[...document.querySelectorAll('button,select')].filter(e=>e.offsetParent&&e.getBoundingClientRect().height<43).map(e=>e.id||e.textContent)`), [])

  const key = await run(`document.querySelector('article').dataset.key`)
  await click('[data-choice=approved]')
  await run(`(()=>{const n=document.querySelector('#note');n.value='Prüfnotiz';n.dispatchEvent(new Event('input'))})()`)
  assert.match(await text('#count'), /^1 von/)
  await click('#export')
  const exported = JSON.parse(await run(`document.querySelector('#json').value`))
  assert.deepEqual(exported.decisions.map((d) => [d.key, d.decision, d.note, d.current]), [[key, 'approved', 'Prüfnotiz', true]])

  // The state survives a reload and the decided item leaves the open round.
  await open()
  assert.match(await text('#count'), /^1 von/)
  assert.notEqual(await run(`document.querySelector('article').dataset.key`), key)

  // An approval of an older text is shown as outdated and does not count.
  const old = { ...exported, decisions: [{ ...exported.decisions[0], fingerprint: 'old', at: exported.decisions[0].at + 5 }] }
  await run(`document.querySelector('#json').value=${JSON.stringify(JSON.stringify(old))};document.querySelector('#load').click()`)
  assert.match(await text('#count'), /^0 von .*gelten nicht mehr/)
  await run(`(()=>{const s=document.querySelector('#f-status');s.value='stale';s.dispatchEvent(new Event('change'))})()`)
  assert.equal(await run(`document.querySelector('article').dataset.key`), key)
  assert.equal(await run(`document.querySelector('article [aria-pressed=true]')`), null)

  // Filters and a full round of five.
  await run(`(()=>{for(const [k,v] of [['status','pending'],['objective','changed']]){const s=document.querySelector('#f-'+k);s.value=v;s.dispatchEvent(new Event('change'))}})()`)
  for (let i = 0; i < 5; i++) await click('#next')
  assert.ok(await run(`!!document.querySelector('#more')`))
  await click('#more')
  assert.ok(await run(`!!document.querySelector('article')`))
  assert.deepEqual(requests.filter((u) => !/^(file|blob|data):/.test(u)), [], 'no network request')
  assert.deepEqual(problems, [])
})
