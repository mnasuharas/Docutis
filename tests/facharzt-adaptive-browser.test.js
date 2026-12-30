const test = require('node:test')
const assert = require('node:assert/strict')
const { spawnSync } = require('node:child_process')
const { createServer } = require('node:http')
const { once } = require('node:events')
const fs = require('node:fs')
const path = require('node:path')
const { launchChrome } = require('./support/chrome-start')

test('daily practice uses the adaptive plan and follows an error with an unseen related question', { timeout: 60000 }, async (t) => {
  const bin = ['chromium', 'chromium-browser', 'google-chrome', 'google-chrome-stable'].find((n) => spawnSync('which', [n]).status === 0)
  if (!bin) {
    if (process.env.CI) throw Error('Chrome is required in CI')
    return t.skip('Chrome unavailable')
  }
  const { questions, bank } = await import('../fach/data.mjs')
  const { topics } = await import('../fach/curriculum.mjs')
  const { overview, key } = await import('../fach/engine.mjs')
  const { adaptivePlan } = await import('../fach/adaptive/planner.mjs')
  const root = path.resolve(__dirname, '..')
  const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.mjs': 'text/javascript', '.woff2': 'font/woff2', '.svg': 'image/svg+xml' }
  const server = createServer((req, res) => {
    const local = path.resolve(root, '.' + new URL(req.url, 'http://x').pathname)
    if (!local.startsWith(root + path.sep) || !types[path.extname(local)] || !fs.existsSync(local)) return res.writeHead(404).end()
    res.writeHead(200, { 'Content-Type': types[path.extname(local)] + '; charset=utf-8' })
    fs.createReadStream(local).pipe(res)
  })
  server.listen(0, '127.0.0.1')
  await once(server, 'listening')
  t.after(() => server.close())
  const chrome = await launchChrome(bin)
  t.after(() => chrome.dispose())
  const pages = await (await fetch(chrome.endpoint + '/json')).json()
  const socket = new WebSocket(pages.find((x) => x.type === 'page').webSocketDebuggerUrl)
  t.after(() => socket.close())
  await once(socket, 'open')
  let seq = 0
  const send = (method, params = {}) =>
    new Promise((resolve, reject) => {
      const id = ++seq
      const listen = (ev) => {
        const msg = JSON.parse(ev.data)
        if (msg.id !== id) return
        socket.removeEventListener('message', listen)
        const error = msg.error || msg.result.exceptionDetails
        error ? reject(Error(JSON.stringify(error))) : resolve(msg.result)
      }
      socket.addEventListener('message', listen)
      socket.send(JSON.stringify({ id, method, params }))
    })
  const run = async (expression) => (await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true })).result.value
  const until = async (expression) => {
    for (let i = 0; i < 200; i++) {
      if (await run(expression)) return
      await new Promise((r) => setTimeout(r, 50))
    }
    throw Error('Timeout: ' + expression)
  }
  const stored = async () => JSON.parse(await run(`localStorage.getItem(${JSON.stringify(key)})`))
  await send('Emulation.setDeviceMetricsOverride', { width: 320, height: 800, deviceScaleFactor: 1, mobile: true })
  await send('Page.navigate', { url: `http://127.0.0.1:${server.address().port}/facharzt.html` })
  await until('!!document.querySelector("[data-act=daily]")')
  await run('document.querySelector("[data-act=daily]").click()')
  await until('location.hash === "#run"')

  const before = await stored()
  const expected = adaptivePlan(overview(topics, questions, []), 7).questions.map((q) => q.id)
  assert.deepEqual(before.session.queue.map((x) => x.id), expected)

  // Miss the first question with options that is not a differential.
  for (let i = 0; ; i++) {
    const { session } = await stored()
    const q = bank.get(session.queue[session.index].id)
    const target = q.options && q.skill !== 'dd'
    if (!q.options) {
      await run('document.querySelector("[data-act=reveal]").click()')
      await run('document.querySelector("[data-act=\'rate:self\']").click()')
    } else {
      const right = q.options.findIndex((o) => o[0] === q.a[0])
      const pick = target ? (right + 1) % q.options.length : right
      await run(`document.querySelector("[data-act='pick:${pick}']").click()`)
    }
    if (target) {
      const queue = (await stored()).session.queue
      const added = bank.get(queue.at(-1).id)
      assert.equal(queue.length, session.queue.length + 1)
      assert.notEqual(added.id, q.id)
      assert.deepEqual([added.topic, added.skill, !!added.options], [q.topic, q.skill, true])
      break
    }
    assert.ok(i < 6)
    await run('document.querySelector("[data-act=next]").click()')
  }
  assert.ok(await run('document.documentElement.scrollWidth <= innerWidth'))
})
