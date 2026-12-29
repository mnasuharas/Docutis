const test = require('node:test')
const assert = require('node:assert/strict')
const { spawnSync } = require('node:child_process')
const { launchChrome } = require('./support/chrome-start')
const { createServer } = require('node:http')
const { once } = require('node:events')
const fs = require('node:fs')
const path = require('node:path')

test(
  'Facharzttraining premium UI preserves accessibility, welcome/returning states, honest competencies, filters, dark mode and responsive widths',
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

    const repoRoot = path.resolve(__dirname, '..')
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
        '.png': 'image/png',
      }
      const local = path.resolve(repoRoot, file)
      if (
        !/^(fach\/|assets\/)?[\w./-]+$/.test(file) ||
        !local.startsWith(repoRoot + path.sep) ||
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
    const until = async (expr) => {
      for (let i = 0; i < 180; i++) {
        try {
          if (await run(expr)) return
        } catch {}
        await new Promise((resolve) => setTimeout(resolve, 50))
      }
      throw Error('Timeout waiting for ' + expr)
    }

    const baseUrl = `http://127.0.0.1:${server.address().port}/Docutis/facharzt.html`
    await send('Emulation.setDeviceMetricsOverride', {
      width: 390,
      height: 844,
      deviceScaleFactor: 1,
      mobile: true,
    })
    await send('Page.navigate', { url: baseUrl })
    await until('!!document.querySelector(".ft-hero-new")')

    // 1. New user welcome state: welcoming copy, scope chips, no zero-filled stat strip, CTA visible above fold
    const welcomeCheck = await run(`(() => {
      const hero = document.querySelector('.ft-hero-new');
      const chips = document.querySelectorAll('.ft-scope-chip').length;
      const statsStrip = document.querySelector('.ft-stats-strip');
      const cta = document.querySelector('[data-act="daily"]');
      const rect = cta.getBoundingClientRect();
      return {
        hasWelcome: !!hero && hero.textContent.includes('Willkommen im Facharzttraining'),
        chips,
        hasEmptyStatsStrip: !!statsStrip,
        ctaVisibleAboveFold: rect.bottom <= window.innerHeight,
      };
    })()`)
    assert.equal(welcomeCheck.hasWelcome, true)
    assert.equal(welcomeCheck.chips, 4)
    assert.equal(welcomeCheck.hasEmptyStatsStrip, false)
    assert.equal(welcomeCheck.ctaVisibleAboveFold, true)

    // 2. Segmented duration control toggles aria-pressed
    await run(`document.querySelector('[data-act="min:10"]').click()`)
    assert.equal(
      await run(`document.querySelector('[data-act="min:10"]').getAttribute('aria-pressed')`),
      'true',
    )
    assert.equal(
      await run(`document.querySelector('[data-act="min:5"]').getAttribute('aria-pressed')`),
      'false',
    )

    // 3. Empty review state is intentional and positive
    await run(`document.querySelector('a[href="#review"]').click()`)
    await until('!!document.querySelector(".ft-empty-positive")')
    assert.equal(
      await run(`document.querySelector('.ft-empty-positive').textContent.includes('keine Wiederholungen')`),
      true,
    )

    // 4. Topic Explorer: live filter pill counts, clear search, pending topics have no fake Starten button
    await run(`document.querySelector('a[href="#topics"]').click()`)
    await until('!!document.querySelector("#query")')
    await run(`(() => {
      const q = document.querySelector('#query');
      q.value = 'Dermatofibrosarcoma';
      q.dispatchEvent(new Event('input', { bubbles: true }));
    })()`)
    const searchState = await run(`(() => ({
      allCount: document.querySelector('[data-filter-status="all"] .ft-pill-count')?.textContent,
      hasClearBtn: !!document.querySelector('[data-act="clear-query"]'),
      pendingRowHasButton: !!document.querySelector('.ft-row-pending [data-act]'),
    }))()`)
    assert.equal(searchState.allCount, '1')
    assert.equal(searchState.hasClearBtn, true)
    assert.equal(searchState.pendingRowHasButton, false)

    await run(`document.querySelector('[data-act="clear-query"]').click()`)
    assert.equal(await run(`document.querySelector('#query').value`), '')

    // 5. Topic Detail: single-item competencies use honest single indicator (.ft-comp-single) and multi-item use <progress>
    await run(`location.hash = '#detail/mel'`)
    await until('!!document.querySelector(".ft-comp-list")')
    const detailCheck = await run(`(() => ({
      hasBackLink: !!document.querySelector('.ft-back-link[href="#topics"]'),
      singleCount: document.querySelectorAll('.ft-comp-single').length,
      progressCount: document.querySelectorAll('.ft-comp-list progress.ft-progress').length,
    }))()`)
    assert.equal(detailCheck.hasBackLink, true)
    assert.ok(detailCheck.singleCount >= 1)
    assert.ok(detailCheck.progressCount >= 1)

    // 6. Dark mode toggle persists to localStorage and html.ac-dark
    await run(`document.querySelector('#theme').click()`)
    assert.equal(await run(`document.documentElement.classList.contains('ac-dark')`), true)
    assert.equal(await run(`localStorage.getItem('docutis-ac-mode')`), 'dark')
    await run(`document.querySelector('#theme').click()`)
    assert.equal(await run(`document.documentElement.classList.contains('ac-dark')`), false)

    // 7. Trilingual UI switching renders cleanly without undefined leaks
    for (const locale of ['tr', 'en', 'de']) {
      await run(`(() => {
        const s = document.querySelector('#language');
        s.value = ${JSON.stringify(locale)};
        s.dispatchEvent(new Event('change'));
      })()`)
      assert.equal(await run(`document.documentElement.lang`), locale)
      assert.equal(await run(`document.querySelector('main').textContent.includes('undefined')`), false)
    }

    // 8. Returning user state: seed one real completed event -> progress ring & 5-stat strip appear
    const { questions } = await import('../fach/data.mjs')
    const firstMc = questions.find((q) => q.topic === 'mel' && q.options)
    const returningPayload = JSON.stringify({
      version: 2,
      events: [{ id: firstMc.id, rev: firstMc.rev, result: 'wrong', at: Date.now() - 86400000 * 2, run: 't1' }],
      session: null,
    })
    await run(`localStorage.setItem('docutis-fach-v2', ${JSON.stringify(returningPayload)}); location.hash = '#home'`)
    await send('Page.reload')
    await until('!!document.querySelector(".ft-hero-returning")')
    const returningCheck = await run(`({
      hasRing: !!document.querySelector('.ft-ring svg'),
      statCells: document.querySelectorAll('.ft-stat-cell').length,
      dueBadge: document.querySelector('.ft-nav-badge')?.textContent,
    })`)
    assert.equal(returningCheck.hasRing, true)
    assert.equal(returningCheck.statCells, 5)
    assert.equal(returningCheck.dueBadge, '1')

    // 9. Zero horizontal overflow & zero nav tab clipping across all 10 required widths + landscape
    const viewports = [
      [320, 568, true],
      [360, 800, true],
      [375, 812, true],
      [390, 844, true],
      [402, 874, true],
      [430, 932, true],
      [844, 390, true],
      [768, 1024, false],
      [1024, 768, false],
      [1440, 900, false],
      [1920, 1080, false],
    ]
    for (const [width, height, mobile] of viewports) {
      await send('Emulation.setDeviceMetricsOverride', {
        width,
        height,
        deviceScaleFactor: 1,
        mobile,
      })
      const layout = await run(`(() => {
        const nav = document.querySelector('nav');
        return {
          overflow: document.documentElement.scrollWidth > window.innerWidth,
          navClip: nav ? nav.scrollWidth > nav.clientWidth + 1 : false,
        };
      })()`)
      assert.equal(layout.overflow, false, `horizontal overflow at ${width}x${height}`)
      assert.equal(layout.navClip, false, `nav clipped at ${width}x${height}`)
    }
  },
)
