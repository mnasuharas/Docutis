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
      skills: document.querySelectorAll('.ft-comp-list .ft-comp-row').length,
      singleCount: document.querySelectorAll('.ft-comp-single').length,
      progressCount: document.querySelectorAll('.ft-comp-list progress.ft-progress').length,
    }))()`)
    assert.equal(detailCheck.hasBackLink, true)
    assert.ok(detailCheck.skills >= 3)
    assert.equal(detailCheck.singleCount, 0)
    assert.equal(detailCheck.progressCount, detailCheck.skills)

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

    // 9. Returning user with 5 practised topics, dynamic coverage and rounding, exact stat filtering, mixed preview, compact detail
    const { questions: allQs } = await import('../fach/data.mjs')
    const { topics: allTopics } = await import('../fach/curriculum.mjs')
    const { overview } = await import('../fach/engine.mjs')
    const now = Date.now()
    const day = 86400000
    const seedEvents = []
    // Pick 5 topics with tasks: mel (review), hs (review), bcc (solid if >=2 mc), scc (active), pso (early)
    const melQs = allQs.filter((q) => q.topic === 'mel').slice(0, 4)
    melQs.forEach((q, idx) => {
      seedEvents.push({ id: q.id, rev: q.rev, result: idx === 0 ? 'wrong' : q.options ? 'right' : 'self', at: now - day * 3, run: 'r-mel-' + idx })
    })
    const hsQs = allQs.filter((q) => q.topic === 'hs').slice(0, 3)
    hsQs.forEach((q, idx) => {
      seedEvents.push({ id: q.id, rev: q.rev, result: idx === 0 ? 'unsure' : q.options ? 'right' : 'self', at: now - day * 4, run: 'r-hs-' + idx })
    })
    const bccQs = allQs.filter((q) => q.topic === 'bcc')
    bccQs.forEach((q, idx) => {
      seedEvents.push({ id: q.id, rev: q.rev, result: q.options ? 'right' : 'self', at: now - day * 10, run: 'r-bcc-a-' + idx })
      if (q.options) seedEvents.push({ id: q.id, rev: q.rev, result: 'right', at: now - day * 1, run: 'r-bcc-b-' + idx })
    })
    const sccQs = allQs.filter((q) => q.topic === 'scc').slice(0, 2)
    sccQs.forEach((q, idx) => {
      seedEvents.push({ id: q.id, rev: q.rev, result: q.options ? 'right' : 'self', at: now - day * 1, run: 'r-scc-' + idx })
    })
    const psoQ = allQs.find((q) => q.topic === 'pso')
    seedEvents.push({ id: psoQ.id, rev: psoQ.rev, result: psoQ.options ? 'right' : 'self', at: now - day * 1, run: 'r-pso-0' })

    const fiveTopicState = overview(allTopics, allQs, seedEvents, now)
    const availCount = fiveTopicState.filter((x) => x.rows.length).length
    const practCount = fiveTopicState.filter((x) => x.rows.length && x.used).length
    const solCount = fiveTopicState.filter((x) => x.rows.length && x.state === 'solid').length
    const revCount = fiveTopicState.filter((x) => x.rows.length && x.state === 'review').length
    const openCount = availCount - practCount
    assert.equal(practCount, 5)

    await run(`localStorage.setItem('docutis-fach-v2', ${JSON.stringify(JSON.stringify({ version: 2, events: seedEvents, session: null }))}); location.hash = '#home'`)
    await send('Page.reload')
    await until('!!document.querySelector(".ft-hero-returning")')

    // Verify dynamic mixed daily preview and duration switch updates counts & preserves focus
    const preview5 = await run(`({
      topic: document.querySelector('.ft-daily-topic')?.textContent,
      meta: document.querySelector('.ft-daily-meta')?.textContent,
      hasTopicOnly: !!document.querySelector('.ft-daily-topic-only'),
    })`)
    assert.equal(preview5.topic, 'Gemischtes Training')
    assert.match(preview5.meta, /7 Fragen/)
    assert.equal(preview5.hasTopicOnly, true)

    await run(`document.querySelector('[data-act="min:10"]').click()`)
    const preview10 = await run(`({
      meta: document.querySelector('.ft-daily-meta')?.textContent,
      focusedAct: document.activeElement?.getAttribute('data-act'),
    })`)
    assert.match(preview10.meta, /15 Fragen/)
    assert.equal(preview10.focusedAct, 'min:10')

    // Verify clicking Geübte Themen (5) returns EXACTLY 5 practised topics + active filter chip + easy removal
    await run(`document.querySelector('[data-act="jump-topics:practiced"]').click()`)
    await until('!!document.querySelector("#results .ft-row")')
    const practicedCheck = await run(`({
      rowCount: document.querySelectorAll('#results .ft-row').length,
      scopeText: document.querySelector('#scope')?.textContent,
      hasClearStatus: !!document.querySelector('[data-act="clear-status"]'),
    })`)
    assert.equal(practicedCheck.rowCount, 5)
    assert.equal(practicedCheck.hasClearStatus, true)

    // Remove filter via chip -> returns all 125
    await run(`document.querySelector('[data-act="clear-status"]').click()`)
    assert.equal(await run(`document.querySelectorAll('#results .ft-row').length`), allTopics.length)

    // Verify Sicher, Wiederholen, Noch offen each match their exact counts
    for (const [status, expected] of [
      ['solid', solCount],
      ['review', revCount],
      ['open', openCount],
      ['available', availCount],
    ]) {
      await run(`location.hash = '#home'`)
      await until('!!document.querySelector(".ft-hero-returning")')
      if (status === 'available') {
        await run(`location.hash = '#topics'`)
        await until('!!document.querySelector("[data-filter-status=available]")')
        await run(`document.querySelector('[data-filter-status="available"]').click()`)
      } else {
        await run(`document.querySelector('[data-act="jump-topics:${status}"]').click()`)
      }
      await until('!!document.querySelector("#results")')
      assert.equal(
        await run(`document.querySelectorAll('#results .ft-row').length`),
        expected,
        `status ${status} count mismatch`,
      )
    }

    // Verify compact Melanoma detail at 390x844 shows at least 3 competency titles in initial viewport
    await send('Emulation.setDeviceMetricsOverride', {
      width: 390,
      height: 844,
      deviceScaleFactor: 1,
      mobile: true,
    })
    await run(`location.hash = '#detail/mel'`)
    await until('!!document.querySelector(".ft-comp-btn")')
    const visibleComps = await run(`(() => {
      const vh = window.innerHeight;
      return [...document.querySelectorAll('.ft-comp-name')].filter((el) => {
        const r = el.getBoundingClientRect();
        return r.top >= 0 && r.bottom <= vh;
      }).length;
    })()`)
    assert.ok(visibleComps >= 3, `Expected >= 3 visible competency titles at 390x844, got ${visibleComps}`)

    // 10. Zero horizontal overflow & zero nav tab clipping across all required widths + landscape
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

test('Progress percentage rounding, locale formatting, pluralization and topic filtering boundary cases', async () => {
  const { computeProgressPercent, formatProgressPercent, formatWholePercent, plural } = await import('../fach/ui.mjs')
  const { matches, dailyPreview } = await import('../fach/explore.mjs')
  const { overview } = await import('../fach/engine.mjs')
  const { questions } = await import('../fach/data.mjs')
  const { topics } = await import('../fach/curriculum.mjs')

  // Numeric boundary cases
  assert.equal(computeProgressPercent(0, 0), 0)
  assert.equal(computeProgressPercent(5, 0), 0)
  assert.equal(computeProgressPercent(0, 178), 0)
  assert.equal(computeProgressPercent(16, 178), 9)
  assert.equal(computeProgressPercent(1, 5000), 0.1)
  assert.equal(computeProgressPercent(1779, 1780), 99.9)
  assert.equal(computeProgressPercent(178, 178), 100)

  // Locale-aware formatting (DE, EN, TR)
  assert.equal(formatProgressPercent(16, 178, 'de'), '9,0\u00A0%')
  assert.equal(formatProgressPercent(16, 178, 'en'), '9.0%')
  assert.equal(formatProgressPercent(16, 178, 'tr'), '%9,0')
  assert.equal(formatProgressPercent(0, 178, 'de'), '0\u00A0%')
  assert.equal(formatProgressPercent(0, 178, 'en'), '0%')
  assert.equal(formatProgressPercent(0, 178, 'tr'), '%0')
  assert.equal(formatProgressPercent(1779, 1780, 'en'), '99.9%')
  assert.equal(formatProgressPercent(178, 178, 'en'), '100%')
  assert.equal(formatWholePercent(999, 1000, 'en'), '99%')
  assert.equal(formatWholePercent(1, 1000, 'en'), '1%')
  assert.equal(formatWholePercent(0, 10, 'tr'), '%0')
  assert.equal(formatWholePercent(10, 10, 'de'), '100\u00A0%')

  // Singular / plural
  assert.equal(plural(1, 'Frage', 'Fragen', 'soru', 'question', 'questions', 'de'), '1 Frage')
  assert.equal(plural(2, 'Frage', 'Fragen', 'soru', 'question', 'questions', 'de'), '2 Fragen')
  assert.equal(plural(1, 'Thema', 'Themen', 'konu', 'topic', 'topics', 'de'), '1 Thema')
  assert.equal(plural(7, 'Thema', 'Themen', 'konu', 'topic', 'topics', 'de'), '7 Themen')
  assert.equal(plural(1, 'Versuch', 'Versuche', 'deneme', 'attempt', 'attempts', 'de'), '1 Versuch')
  assert.equal(plural(3, 'Versuch', 'Versuche', 'deneme', 'attempt', 'attempts', 'de'), '3 Versuche')
  assert.equal(plural(1, 'Frage', 'Fragen', 'soru', 'question', 'questions', 'en'), '1 question')
  assert.equal(plural(2, 'Frage', 'Fragen', 'soru', 'question', 'questions', 'en'), '2 questions')
  assert.equal(plural(5, 'Frage', 'Fragen', 'soru', 'question', 'questions', 'tr'), '5 soru')

  // Available vs open vs practiced filtering with zero placeholders leaked
  const fresh = overview(topics, questions, [])
  const avail = fresh.filter((x) => matches(x, { query: '', category: '', status: 'available' }))
  const open = fresh.filter((x) => matches(x, { query: '', category: '', status: 'open' }))
  const practiced = fresh.filter((x) => matches(x, { query: '', category: '', status: 'practiced' }))
  const activeCount = new Set(questions.map(q => q.topic)).size
  assert.equal(avail.length, activeCount)
  assert.equal(open.length, activeCount)
  assert.equal(practiced.length, 0)
  assert.ok(open.every((x) => x.rows.length > 0))

  // Single-topic vs mixed daily preview
  const mixed = dailyPreview(fresh, 5)
  assert.equal(mixed.isMixed, true)
  assert.ok(mixed.questionCount >= 5)
  assert.ok(mixed.topicCount > 1)

  const singleOnly = dailyPreview([fresh.find((x) => x.id === 'mel')], 5)
  assert.equal(singleOnly.isMixed, false)
  assert.equal(singleOnly.topicCount, 1)
})

test('single-question topic still shows a discrete indicator instead of a progress bar', async t => {
  const {detail} = await import('../fach/explore.mjs')
  const {questions} = await import('../fach/data.mjs')
  const {topics} = await import('../fach/curriculum.mjs')
  const {overview} = await import('../fach/engine.mjs')
  const saved = {document: global.document, window: global.window}
  t.after(() => Object.assign(global,saved))
  global.document = {documentElement:{lang:'de'}}
  global.window = {}
  const sample = {...topics.find(t => t.id === 'mel'), caseId:null, disease:null}
  const [one] = overview([sample], [questions.find(q => q.topic === 'mel')], [])
  const html = detail(one)
  assert.equal((html.match(/ft-comp-single/g)||[]).length,1)
  assert.match(html,/ft-comp-ratio">0\/1</)
  assert.doesNotMatch(html,/ft-comp-list[^]*?<progress[^>]*class="ft-progress/)
})
