const test = require('node:test')
const assert = require('node:assert/strict')
const { spawnSync } = require('node:child_process')
const { launchChrome } = require('./support/chrome-start')
const { createServer } = require('node:http')
const { once } = require('node:events')
const fs = require('node:fs')
const path = require('node:path')

test(
  'Academy exam training under /Docutis/ preserves filters, language, session integrity and mobile width',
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
    await send('Page.navigate', {
      url:
        'http://127.0.0.1:' + server.address().port + '/Docutis/facharzt.html',
    })
    await until('!!document.querySelector("nav")')
    await run(`${helpers} clickItem('a[href="#topics"]');
 const search=document.querySelector('#query');search.value='BCC';search.dispatchEvent(new Event('input',{bubbles:true}));
 clickItem('a[href="#detail/bcc"]');history.back();true`)
    await until('document.querySelector("#query")?.value==="BCC"')
    for (const width of [320, 360, 375, 390, 402, 430, 768, 1024, 1440, 1920]) {
      await send('Emulation.setDeviceMetricsOverride', {
        width,
        height: 800,
        deviceScaleFactor: 1,
        mobile: true,
      })
      assert.ok(
        await run('document.documentElement.scrollWidth<=innerWidth'),
        String(width),
      )
    }
    await run(
      `clickItem('a[href="#exam"]');act('exam:5');clickItem('.answer');true`,
    )
    assert.equal(await run('progressData().session.index'), 1)
    assert.ok(
      await run(
        'progressData().events.every(e=>e.result==="view")&&!document.querySelector(".feedback")',
      ),
    )
    await run(
      `const langMenu=document.querySelector('#language');langMenu.value="tr";langMenu.dispatchEvent(new Event("change"));act("pause");true`,
    )
    assert.equal(await run('document.documentElement.lang'), 'tr')
    await send('Page.reload')
    await until('!window.act&&!!document.querySelector("[data-act=resume]")')
    await run(`${helpers}act("resume");true`)
    assert.equal(await run('progressData().session.index'), 1)
    await run('for(let i=0;i<4;i++)act("rate:unsure");true')
    assert.equal(await run('document.querySelectorAll(".feedback").length'), 5)
    assert.equal(await run('progressData().session'), null)
    assert.equal(
      await run('progressData().events.filter(e=>e.result==="unsure").length'),
      4,
    )
  },
)
