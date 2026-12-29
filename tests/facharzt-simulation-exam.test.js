const test = require('node:test')
const assert = require('node:assert/strict')
const { spawnSync } = require('node:child_process')
const { launchChrome } = require('./support/chrome-start')
const { createServer } = require('node:http')
const { once } = require('node:events')
const fs = require('node:fs')
const path = require('node:path')

const bankOf = async () => {
  const { topics } = await import('../fach/curriculum.mjs')
  const { questions } = await import('../fach/data.mjs')
  const { overview } = await import('../fach/engine.mjs')
  const sim = await import('../fach/simulation.mjs')
  return { topics, questions, sim, all: (log = [], now) => overview(topics, questions, log, now) }
}
test('a simulation samples distinct topics, uses only single best answers and defers recent questions', async () => {
  const { questions, sim, all } = await bankOf()
  const random = () => Math.random()
  for (const n of sim.sizes) {
    const round = sim.simulationRound(all(), n, random)
    assert.equal(round.length, n)
    assert.equal(new Set(round.map((q) => q.topic)).size, n)
    assert.ok(round.every((q) => q.options))
  }
  const now = Date.UTC(2026, 11, 29)
  const seen = questions.filter((q) => q.options).slice(0, 200)
  const log = seen.map((q, i) => ({ id: q.id, rev: q.rev, result: 'right', at: now - 60000, run: 'r' + i }))
  const ids = new Set(seen.map((q) => q.id))
  assert.ok(sim.simulationRound(all(log, now), 40, random).every((q) => !ids.has(q.id)))
  const whole = sim.simulationRound(all(), 1000, random)
  assert.equal(new Set(whole.map((q) => q.id)).size, questions.filter((q) => q.options).length)
  assert.deepEqual(sim.simulationRound([], 10), [])
})
test('the clock rounds up, never runs negative, and the score counts open questions', async () => {
  const { questions, sim } = await bankOf()
  assert.equal(sim.clock(900000), '15:00')
  assert.equal(sim.clock(1), '00:01')
  assert.equal(sim.clock(3600000), '60:00')
  assert.equal(sim.remaining({ ends: 5 }, 10), 0)
  assert.equal(sim.expired({ mode: 'exam', ends: 5 }, 10), false)
  assert.equal(sim.expired({ mode: 'sim', ends: 5 }, 10), true)
  const [a, b, c] = questions.filter((q) => q.options)
  const key = (q) => q.options.findIndex((o) => o[0] === q.a[0])
  // Stored ratings contradict every choice on purpose. Only the choice counts.
  const s = { mode: 'sim', ends: sim.duration(3), groupOf: () => 'onc', queue: [{ id: a.id, pick: key(a), rating: 'wrong' }, { id: b.id, pick: (key(b) + 1) % 3, rating: 'right' }, { id: c.id, rating: 'right' }] }
  const r = sim.result(s, 60000)
  assert.deepEqual([r.right, r.total, r.open, r.used, r.timeUp], [1, 3, 1, 60000, false])
  assert.deepEqual(r.fields, [['onc', { right: 1, total: 3 }]])
})
test('stored simulations need a deadline and choice questions', async () => {
  const { questions } = await bankOf()
  const { bank } = await import('../fach/data.mjs')
  const { parse } = await import('../fach/engine.mjs')
  const q = questions.find((x) => x.options)
  const recall = questions.find((x) => !x.options)
  const read = (item, extra) =>
    parse(JSON.stringify({ version: 2, events: [], session: { mode: 'sim', run: 'x', index: 0, queue: [{ id: item.id, rev: item.rev }], ...extra } }), bank).session
  assert.equal(read(q, { ends: 5 }).ends, 5)
  assert.equal(read(q, {}), null)
  assert.equal(read(q, { ends: '5' }), null)
  assert.equal(read(recall, { ends: 5 }), null)
})
test(
  'Exam simulation runs against the clock, marks each answer and survives reload, early submission and time-out',
  { timeout: 60000 },
  async (t) => {
    const bin = [
      'chromium',
      'chromium-browser',
      'google-chrome',
      'google-chrome-stable',
    ].find((name) => spawnSync('which', [name]).status === 0)
    if (!bin) {
      if (process.env.CI) throw Error('Chrome is required in CI')
      return t.skip('Chrome unavailable')
    }
    const server = createServer((req, res) => {
      const url = new URL(req.url, 'http://localhost')
      const file = url.pathname.replace(/^\/Docutis\//, '')
      const mime = {
        '.html': 'text/html',
        '.css': 'text/css',
        '.js': 'text/javascript',
        '.mjs': 'text/javascript',
        '.woff2': 'font/woff2',
        '.svg': 'image/svg+xml',
      }
      const local = path.resolve(__dirname, '..', file)
      if (
        !/^(fach\/|assets\/)?[\w./-]+$/.test(file) ||
        !local.startsWith(path.resolve(__dirname, '..') + path.sep) ||
        !mime[path.extname(file)] ||
        !fs.existsSync(local)
      ) {
        res.writeHead(404).end()
        return
      }
      res.writeHead(200, {
        'Content-Type': mime[path.extname(file)] + '; charset=utf-8',
      })
      fs.createReadStream(local).pipe(res)
    })
    server.listen(0, '127.0.0.1')
    await once(server, 'listening')
    t.after(() => server.close())
    const chrome = await launchChrome(bin)
    t.after(() => chrome.dispose())
    const targets = await (await fetch(chrome.endpoint + '/json')).json()
    const socket = new WebSocket(
      targets.find((x) => x.type === 'page').webSocketDebuggerUrl,
    )
    t.after(() => socket.close())
    await once(socket, 'open')
    let id = 0
    const send = (method, params = {}) =>
      new Promise((resolve, reject) => {
        const seq = ++id
        const listener = (ev) => {
          const msg = JSON.parse(ev.data)
          if (msg.id !== seq) return
          socket.removeEventListener('message', listener)
          const error = msg.error || msg.result.exceptionDetails
          if (error) reject(Error(JSON.stringify(error)))
          else resolve(msg.result)
        }
        socket.addEventListener('message', listener)
        socket.send(JSON.stringify({ id: seq, method, params }))
      })
    const run = async (expression) =>
      (
        await send('Runtime.evaluate', {
          expression,
          awaitPromise: true,
          returnByValue: true,
        })
      ).result.value
    async function until(expr) {
      for (let i = 0; i < 180; i++) {
        try {
          if (await run(expr)) return
        } catch {}
        await new Promise((resolve) => setTimeout(resolve, 60))
      }
      throw Error('Timeout waiting for ' + expr)
    }
    const helpers = `window.clickItem=selector=>document.querySelector(selector).click();
 window.act=key=>clickItem('[data-act="'+key+'"]');
 window.progressData=()=>JSON.parse(localStorage.getItem("docutis-fach-v2"));
`
    await send('Page.enable')
    // Accept the confirmation dialog for early submission.
    socket.addEventListener('message', (ev) => {
      if (JSON.parse(ev.data).method === 'Page.javascriptDialogOpening')
        socket.send(JSON.stringify({ id: 1e6 + ++id, method: 'Page.handleJavaScriptDialog', params: { accept: true } }))
    })
    const shot = async (name) => {
      if (!process.env.SIM_SHOTS) return
      const { data } = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: false })
      fs.writeFileSync(path.join(process.env.SIM_SHOTS, name + '.png'), Buffer.from(data, 'base64'))
    }
    await send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 2, mobile: true })
    const url = 'http://127.0.0.1:' + server.address().port + '/Docutis/facharzt.html'
    await send('Page.navigate', { url: url + '#exam' })
    await until('!!document.querySelector("[data-act=\'sim:10\']")')
    await shot('1-start')
    await run(`${helpers} act("sim:10");true`)
    assert.match(await run('document.querySelector("#sim-clock").textContent'), /^(15:00|14:5\d)$/)
    assert.equal(await run('document.querySelectorAll(".ft-sim-key,.ft-sim-why").length'), 0)
    await shot('2-question')
    await until('Number(document.querySelector("#sim-clock").textContent.split(":")[0])===14')

    // One key, struck distractors, focus on the next step. The question is not advanced by itself.
    await run(`import('./fach/data.mjs').then(({bank})=>{
      const e=progressData().session.queue[0], q=bank.get(e.id);
      act('pick:'+q.options.findIndex(o=>o[0]!==q.a[0]))})`)
    assert.equal(await run('document.querySelectorAll(".ft-sim-key").length'), 1)
    assert.equal(await run('document.querySelectorAll(".ft-sim-miss").length'), 1)
    assert.equal(await run('document.querySelectorAll(".ft-sim-choice s").length'), 2)
    assert.equal(await run('document.activeElement.dataset.act'), 'next')
    assert.equal(await run('progressData().session.index'), 0)
    assert.equal(await run('progressData().session.queue.length'), 10)
    await shot('3-answered')
    for (const width of [320, 390, 768, 1440]) {
      await send('Emulation.setDeviceMetricsOverride', { width, height: 844, deviceScaleFactor: 2, mobile: true })
      assert.ok(await run('document.documentElement.scrollWidth<=innerWidth'), String(width))
    }
    await send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 2, mobile: true })

    // The marked answer and the deadline survive a reload and a language change.
    const ends = await run('progressData().session.ends')
    await send('Page.reload')
    await until('!window.act&&!!document.querySelector(".ft-sim-miss")')
    await run(`${helpers}true`)
    assert.equal(await run('progressData().session.ends'), ends)
    await run(`const m=document.querySelector('#language');m.value='tr';m.dispatchEvent(new Event('change'));true`)
    assert.match(await run('document.querySelector(".ft-sim").textContent'), /Sınav simülasyonu/)
    await run('act("next");true')
    assert.equal(await run('progressData().session.index'), 1)

    // Early submission: nine open questions are shown but not written to the learning record.
    await run('setTimeout(()=>act("submit"));true')
    await until('!!document.querySelector(".ft-result-v3")')
    assert.match(await run('document.querySelector(".ft-result-v3-ring").getAttribute("aria-label")'), /%0.*10 sorudan 0 doğru.*9 boş/s)
    assert.equal(await run('progressData().session'), null)
    assert.equal(await run('progressData().events.filter(e=>["right","wrong","unsure"].includes(e.result)).length'), 1)
    await shot('4-result')

    // Time-out while the page was closed.
    await run('location.hash="exam";true')
    await until('!!document.querySelector("[data-act=\'sim:10\']")')
    await run(`act('sim:10');act(document.querySelector('.ft-answer').dataset.act);
      const d=progressData(),back=d.session.ends-Date.now()+1000;for(const k of ['startedAt','since','ends'])d.session[k]-=back;localStorage.setItem('docutis-fach-v2',JSON.stringify(d));true`)
    await send('Page.reload')
    await until('!!document.querySelector(".ft-result-v3")')
    await run(`${helpers}true`)
    assert.match(await run('document.querySelector(".ft-result-v3").textContent'), /Süre doldu/)
    assert.equal(await run('progressData().session'), null)

    // Time-out on the open page, without a tap.
    await run('location.hash="exam";true')
    await until('!!document.querySelector("[data-act=\'sim:10\']")')
    await run('const real=Date.now;act("sim:10");Date.now=()=>real()+901000;true')
    await until('!!document.querySelector(".ft-result-v3")')
    if (process.env.SIM_SHOTS) {
      await run(`document.documentElement.classList.add('ac-dark');location.hash='exam';true`)
      await until('!!document.querySelector("[data-act=\'sim:10\']")')
      await run(`act('sim:10');act(document.querySelector('.ft-answer').dataset.act);true`)
      await shot('5-dark')
    }
  },
)
