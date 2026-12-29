const test = require('node:test')
const assert = require('node:assert/strict')
const { spawnSync } = require('node:child_process')
const { createServer } = require('node:http')
const { once } = require('node:events')
const fs = require('node:fs')
const path = require('node:path')
const { launchChrome } = require('./support/chrome-start')

const root = path.resolve(__dirname, '..')

async function loadModules() {
  const mod = await import('../fach/exam-results.mjs')
  const { bank, refs } = await import('../fach/data.mjs')
  const { groups, topics } = await import('../fach/curriculum.mjs')
  return { ...mod, bank, refs, groups, topics }
}

function makeFixtureContext({ bank, refs, groups, topics }, overrides = {}) {
  return {
    bank,
    refs,
    topics,
    groups,
    history: [],
    explanations: {},
    locale: 'de',
    ...overrides,
  }
}

function sampleQuestions(bank, count = 10) {
  return [...bank.values()].filter((q) => Array.isArray(q.options) && q.options.length >= 2).slice(0, count)
}

function correctIndexOf(q) {
  const idx = q.options.findIndex((opt) => opt[0] === q.a[0])
  return idx >= 0 ? idx : 0
}

function wrongIndexOf(q) {
  const ci = correctIndexOf(q)
  return (ci + 1) % q.options.length
}

function buildItem(q, topics, overrides = {}) {
  const ci = correctIndexOf(q)
  const topicObj = topics.find((t) => t.id === q.topic)
  const status = overrides.status || 'right'
  return {
    id: q.id,
    rev: q.rev,
    topic: q.topic,
    group: topicObj?.group || 'onc',
    skill: q.skill,
    level: q.level || 1,
    pick: status === 'open' ? null : status === 'right' ? ci : wrongIndexOf(q),
    correctIndex: ci,
    status,
    confidence: null,
    flagged: false,
    elapsedMs: 42000,
    ...overrides,
  }
}

test('renderExamResults supports 0/10, 10/10, and 31/40 without pass/readiness claims or gamification', async () => {
  const deps = await loadModules()
  const qs = sampleQuestions(deps.bank, 40)
  const ctx = makeFixtureContext(deps, { locale: 'de' })

  // 0/10
  const zeroItems = qs.slice(0, 10).map((q) => buildItem(q, deps.topics, { status: 'wrong' }))
  const html0 = deps.renderExamResults(
    { right: 0, total: 10, open: 0, used: 420000, timeUp: false, runId: 'run-0', mode: 'sim', items: zeroItems },
    ctx,
  )
  assert.match(html0, /0\u00A0%/)
  assert.match(html0, /0 \/ 10/)
  assert.doesNotMatch(html0, /ft-result-v3-ring-fill/)
  assert.match(html0, /data-ft-action="review-gaps"/)

  // 10/10
  const fullItems = qs.slice(0, 10).map((q) => buildItem(q, deps.topics, { status: 'right', confidence: 'high' }))
  const html10 = deps.renderExamResults(
    { right: 10, total: 10, open: 0, used: 510000, timeUp: false, runId: 'run-10', mode: 'sim', items: fullItems },
    ctx,
  )
  assert.match(html10, /100\u00A0%/)
  assert.match(html10, /10 \/ 10/)
  assert.doesNotMatch(html10, /data-ft-action="review-gaps"/)
  assert.match(html10, /ft-result-v3-btn-primary[^>]*data-ft-action="new-exam"/)
  assert.match(html10, /keine Prüfungsreife|keine breite Themenabdeckung/)

  // 31/40
  const mixItems = qs.slice(0, 40).map((q, i) =>
    buildItem(q, deps.topics, {
      status: i < 31 ? 'right' : i < 38 ? 'wrong' : 'open',
      confidence: i === 31 || i === 32 ? 'high' : i === 0 ? 'low' : i < 10 ? 'high' : null,
      flagged: i === 31 || i === 39,
    }),
  )
  const html31 = deps.renderExamResults(
    { right: 31, total: 40, open: 2, used: 2760000, timeUp: false, runId: 'run-31', mode: 'sim', items: mixItems },
    ctx,
  )
  assert.match(html31, /78\u00A0%/)
  assert.match(html31, /31 \/ 40/)
  assert.match(html31, /data-ft-filter="high-wrong"/)
  assert.match(html31, /data-ft-filter="flagged"/)
  assert.match(html31, /data-ft-filter="open"/)
  assert.match(html31, /data-ft-filter="low-right"/)
  assert.match(html31, /data-ft-action="review-flagged"/)
  assert.doesNotMatch(html31, /\bStreak\b|\bXP\b|badge unlocked|bestanden/i)
})

test('timeout with unanswered items, high-confidence errors, and omitted confidence section behave accurately', async () => {
  const deps = await loadModules()
  const qs = sampleQuestions(deps.bank, 10)
  const ctxEn = makeFixtureContext(deps, { locale: 'en' })

  // Timeout + no confidence data
  const timeoutItems = qs.map((q, i) =>
    buildItem(q, deps.topics, { status: i < 5 ? 'right' : i < 7 ? 'wrong' : 'open', confidence: null }),
  )
  const htmlTimeout = deps.renderExamResults(
    { right: 5, total: 10, open: 3, used: 900000, timeUp: true, runId: 'run-to', mode: 'sim', items: timeoutItems },
    ctxEn,
  )
  assert.match(htmlTimeout, /50%/)
  assert.match(htmlTimeout, /Time expired/)
  assert.match(htmlTimeout, /Time limit reached/)
  assert.doesNotMatch(htmlTimeout, /ft-result-v3-confidence/)

  // High-confidence error prioritised first
  const hcItems = qs.map((q, i) =>
    buildItem(q, deps.topics, {
      status: i < 8 ? 'right' : 'wrong',
      confidence: i === 8 ? 'high' : i === 9 ? 'low' : 'high',
    }),
  )
  const htmlHc = deps.renderExamResults(
    { right: 8, total: 10, open: 0, used: 600000, timeUp: false, runId: 'run-hc', mode: 'sim', items: hcItems },
    ctxEn,
  )
  assert.match(htmlHc, /ft-result-v3-confidence/)
  assert.match(htmlHc, /Incorrect despite high confidence/)
  assert.match(htmlHc, /data-ft-jump-filter="high-wrong"/)
  // Insights capped at <= 3
  const insightCount = (htmlHc.match(/class="ft-result-v3-insight /g) || []).length
  assert.ok(insightCount >= 1 && insightCount <= 3)
})

test('single-question fields (0/1) are never ranked worse than 4/10 and never use harsh red', async () => {
  const deps = await loadModules()
  const ctx = makeFixtureContext(deps, { locale: 'en' })
  const legacyScore = {
    right: 4,
    total: 11,
    open: 0,
    used: 600000,
    timeUp: false,
    fields: [
      ['derm', { right: 0, total: 1 }],
      ['onc', { right: 4, total: 10 }],
    ],
  }
  const html = deps.renderExamResults(legacyScore, ctx)
  const oncPos = html.indexOf('Cutaneous oncology')
  const dermPos = html.indexOf('Dermoscopy')
  assert.ok(oncPos > 0 && dermPos > 0, 'both fields rendered')
  assert.ok(oncPos < dermPos, '4/10 field must be prioritised ahead of 0/1 limited-sample field')
  assert.match(html, /Single item · limited evidence/)
  // 0/1 bar must use warn, not bad
  const dermSlice = html.slice(dermPos, dermPos + 450)
  assert.match(dermSlice, /ft-result-v3-bar-warn/)
  assert.doesNotMatch(dermSlice, /ft-result-v3-bar-bad/)
})

test('preserves original option identity, distractor explanations, old revisions, missing data, and unfinalised guard', async () => {
  const deps = await loadModules()
  const q = sampleQuestions(deps.bank, 1)[0]
  const ci = correctIndexOf(q)
  const wi = wrongIndexOf(q)

  const ctxTr = makeFixtureContext(deps, {
    locale: 'tr',
    explanations: {
      [q.id]: {
        byOption: {
          [wi]: ['DE-Distraktor-Hinweis.', 'TR-Çeldirici açıklaması: Şeker, Ğ, İ, Ö, Ü, Ç.', 'EN-Distractor explanation.'],
        },
      },
    },
  })

  // Unfinalised exam must not leak prompt, choice, or answer
  const pendingHtml = deps.renderExamResults(
    { finalised: false, right: 0, total: 1, open: 1, items: [buildItem(q, deps.topics, { status: 'wrong', pick: wi })] },
    ctxTr,
  )
  assert.match(pendingHtml, /Sınav henüz tamamlanmadı/)
  assert.doesNotMatch(pendingHtml, new RegExp(q.q[1].slice(0, 18).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')))
  assert.doesNotMatch(pendingHtml, /ft-result-v3-qcard/)

  // Revised question + distractor explanation + missing question ID in bank
  const revItems = [
    buildItem(q, deps.topics, { status: 'wrong', pick: wi, correctIndex: ci, rev: 'old-rev-xyz' }),
    {
      id: 'missing-question-id',
      rev: 'v0',
      topic: 'mel',
      group: 'onc',
      pick: 1,
      correctIndex: 0,
      status: 'wrong',
      confidence: null,
      flagged: false,
      elapsedMs: 12000,
    },
  ]
  const html = deps.renderExamResults(
    { right: 0, total: 2, open: 0, used: 90000, timeUp: false, runId: 'run-rev', mode: 'sim', items: revItems },
    ctxTr,
  )
  assert.match(html, /%0/)
  assert.match(html, /TR-Çeldirici açıklaması: Şeker, Ğ, İ, Ö, Ü, Ç\./)
  assert.match(html, /Güncellendi/)
  assert.match(html, /bu soru sınav denemenden sonra güncellendi/i)
  assert.match(html, /Soru metni güncel soru bankasında bulunamadı/)
  // Translation alignment: Turkish option text matches original index
  assert.ok(html.includes(q.options[wi][1]))
  assert.ok(html.includes(q.options[ci][1]))
})

test('renderExamHistory handles empty history, too-few observations, and comparable-score trend SVG', async () => {
  const deps = await loadModules()

  const emptyHtml = deps.renderExamHistory([], { locale: 'de' })
  assert.match(emptyHtml, /Noch keine abgeschlossenen Prüfungen/)
  assert.doesNotMatch(emptyHtml, /<polyline/)

  const twoComparable = [
    { runId: 'h1', mode: 'sim', right: 6, total: 10, open: 0, timeUp: false, endedAt: Date.UTC(2026, 11, 20) },
    { runId: 'h2', mode: 'sim', right: 7, total: 10, open: 0, timeUp: false, endedAt: Date.UTC(2026, 11, 24) },
  ]
  const twoHtml = deps.renderExamHistory(twoComparable, { locale: 'en' })
  assert.match(twoHtml, /at least 3 comparable exams/)
  assert.doesNotMatch(twoHtml, /<polyline/)

  const multiHistory = [
    { runId: 'h1', mode: 'sim', right: 24, total: 40, open: 0, timeUp: false, endedAt: Date.UTC(2026, 11, 10) },
    { runId: 'h2', mode: 'sim', right: 27, total: 40, open: 1, timeUp: false, endedAt: Date.UTC(2026, 11, 15) },
    { runId: 'h-short', mode: 'sim', right: 9, total: 10, open: 0, timeUp: false, endedAt: Date.UTC(2026, 11, 18) },
    { runId: 'h3', mode: 'sim', right: 31, total: 40, open: 0, timeUp: false, endedAt: Date.UTC(2026, 11, 25) },
  ]
  const multiHtml = deps.renderExamHistory(multiHistory, { locale: 'de' })
  assert.match(multiHtml, /<polyline class="ft-history-v3-line"/)
  assert.match(multiHtml, /Anderes Format/)
  // Hero comparison with comparable exam
  const withCompHtml = deps.renderExamResults(
    { right: 34, total: 40, open: 0, used: 2400000, timeUp: false, runId: 'h4', mode: 'sim', fields: [['onc', { right: 8, total: 10 }]] },
    { locale: 'de', history: multiHistory, groups: deps.groups },
  )
  assert.match(withCompHtml, /\+7\u00A0Pkt\./)
})

test('fach/exam-results.css namespaces all selectors and includes reduced-motion support', () => {
  const css = fs.readFileSync(path.join(root, 'fach', 'exam-results.css'), 'utf8')
  assert.match(css, /@media\s*\(prefers-reduced-motion:\s*reduce\)/)
  const stripped = css.replace(/\/\*[\s\S]*?\*\//g, '')
  const headers = []
  let buf = ''
  let depth = 0
  let inMedia = false
  for (let i = 0; i < stripped.length; i++) {
    const ch = stripped[i]
    if (ch === '{') {
      const header = buf.trim()
      buf = ''
      if (header.startsWith('@media')) {
        inMedia = true
        depth++
      } else {
        if ((depth === 0) || (inMedia && depth === 1)) headers.push(header)
        depth++
      }
    } else if (ch === '}') {
      depth--
      if (depth === 0) inMedia = false
      buf = ''
    } else {
      buf += ch
    }
  }
  assert.ok(headers.length > 40, 'expected substantial CSS rules')
  for (const header of headers) {
    const selectors = header
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean)
    for (const sel of selectors) {
      assert.match(
        sel,
        /^\.(?:ft-result-v3|ft-history-v3)/,
        `Unscoped CSS selector found: "${sel}"`,
      )
    }
  }
})

test(
  'Browser validation: zero horizontal overflow across 320-1440px, light/dark modes, 44px targets, and mountExamResults delegation',
  { timeout: 60000 },
  async (t) => {
    const bin = ['chromium', 'chromium-browser', 'google-chrome', 'google-chrome-stable'].find(
      (name) => spawnSync('which', [name]).status === 0,
    )
    if (!bin) {
      if (process.env.CI) throw Error('Chrome is required in CI')
      return t.skip('Chrome unavailable')
    }

    const server = createServer((req, res) => {
      const url = new URL(req.url, 'http://localhost')
      if (url.pathname === '/preview.html') {
        res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' })
        res.end(`<!doctype html>
<html lang="de">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<link rel="stylesheet" href="/academy.css">
<link rel="stylesheet" href="/fach/style.css">
<link rel="stylesheet" href="/fach/exam-results.css">
</head>
<body class="ft-body"><main class="ft-main" id="app"></main>
<script type="module">
import { renderExamResults, mountExamResults } from '/fach/exam-results.mjs'
import { bank, refs } from '/fach/data.mjs'
import { groups, topics } from '/fach/curriculum.mjs'

const qs = [...bank.values()].filter((q) => Array.isArray(q.options) && q.options.length >= 2).slice(0, 12)
const longGroups = {
  ...groups,
  longtest: [
    'Hyperkeratotisch-rhagadiformes Palmoplantarekzem und Dermatofibrosarcoma protuberans',
    'Hiperkeratotik-ragadiform palmoplantar egzama ve dermatofibrosarkoma protuberans',
    'Hyperkeratotic-rhagadiform palmoplantar eczema and dermatofibrosarcoma protuberans',
  ],
}
const items = qs.map((q, i) => {
  const ci = Math.max(0, q.options.findIndex((o) => o[0] === q.a[0]))
  const wi = (ci + 1) % q.options.length
  const status = i < 7 ? 'right' : i < 10 ? 'wrong' : 'open'
  return {
    id: q.id,
    rev: i === 7 ? 'old-rev' : q.rev,
    topic: q.topic,
    group: i === 8 ? 'longtest' : (topics.find((x) => x.id === q.topic)?.group || 'onc'),
    skill: q.skill,
    level: q.level || 1,
    pick: status === 'open' ? null : status === 'right' ? ci : wi,
    correctIndex: ci,
    status,
    confidence: i === 7 ? 'high' : i === 0 ? 'low' : i < 4 ? 'high' : null,
    flagged: i === 7 || i === 10,
    elapsedMs: 45000,
  }
})
const history = [
  { runId: 'h1', mode: 'sim', right: 6, total: 12, open: 0, timeUp: false, endedAt: Date.UTC(2026, 11, 10) },
  { runId: 'h2', mode: 'sim', right: 7, total: 12, open: 0, timeUp: false, endedAt: Date.UTC(2026, 11, 15) },
  { runId: 'h3', mode: 'sim', right: 8, total: 12, open: 0, timeUp: false, endedAt: Date.UTC(2026, 11, 20) },
]
const score = { right: 7, total: 12, open: 2, used: 900000, timeUp: true, runId: 'h4', mode: 'sim', items }
const app = document.getElementById('app')
app.innerHTML = renderExamResults(score, { bank, refs, topics, groups: longGroups, history, locale: 'de' })
window.__actions = []
window.__cleanup = mountExamResults(app, (action, payload) => window.__actions.push({ action, payload }))
</script>
</body>
</html>`)
        return
      }
      const file = url.pathname.replace(/^\//, '')
      const mime = { '.css': 'text/css', '.mjs': 'text/javascript', '.js': 'text/javascript', '.woff2': 'font/woff2', '.svg': 'image/svg+xml' }
      const local = path.resolve(root, file)
      if (!local.startsWith(root + path.sep) || !mime[path.extname(file)] || !fs.existsSync(local)) {
        res.writeHead(404).end()
        return
      }
      res.writeHead(200, { 'Content-Type': mime[path.extname(file)] + '; charset=utf-8' })
      fs.createReadStream(local).pipe(res)
    })

    server.listen(0, '127.0.0.1')
    await once(server, 'listening')
    t.after(() => server.close())

    const chrome = await launchChrome(bin)
    t.after(() => chrome.dispose())
    const targets = await (await fetch(chrome.endpoint + '/json')).json()
    const socket = new WebSocket(targets.find((x) => x.type === 'page').webSocketDebuggerUrl)
    t.after(() => socket.close())
    await once(socket, 'open')

    let seqId = 0
    const send = (method, params = {}) =>
      new Promise((resolve, reject) => {
        const seq = ++seqId
        const onMsg = (ev) => {
          const msg = JSON.parse(ev.data)
          if (msg.id !== seq) return
          socket.removeEventListener('message', onMsg)
          if (msg.error) reject(new Error(msg.error.message))
          else resolve(msg.result)
        }
        socket.addEventListener('message', onMsg)
        socket.send(JSON.stringify({ id: seq, method, params }))
      })

    const evalJs = async (expression) => {
      const res = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true })
      if (res.exceptionDetails) throw new Error(res.exceptionDetails.text)
      return res.result.value
    }

    await send('Page.enable')
    const port = server.address().port
    const loadDone = new Promise((resolve) => {
      const onMsg = (ev) => {
        const msg = JSON.parse(ev.data)
        if (msg.method === 'Page.loadEventFired') {
          socket.removeEventListener('message', onMsg)
          resolve()
        }
      }
      socket.addEventListener('message', onMsg)
    })
    await send('Page.navigate', { url: `http://127.0.0.1:${port}/preview.html` })
    await loadDone
    await evalJs(`new Promise((r) => setTimeout(r, 150))`)

    const viewports = [320, 360, 375, 390, 430, 768, 1024, 1440]
    for (const width of viewports) {
      for (const dark of [false, true]) {
        await send('Emulation.setDeviceMetricsOverride', { width, height: 844, deviceScaleFactor: 1, mobile: width < 768 })
        const metrics = await evalJs(`(() => {
          document.documentElement.classList.toggle('ac-dark', ${dark});
          const overflow = document.documentElement.scrollWidth - document.documentElement.clientWidth;
          const targets = [...document.querySelectorAll('.ft-result-v3 button, .ft-result-v3 summary')];
          const minHeight = Math.min(...targets.map((el) => el.getBoundingClientRect().height));
          return { overflow, minHeight, count: targets.length };
        })()`)
        assert.ok(metrics.count > 0, 'interactive targets rendered')
        assert.ok(metrics.overflow <= 0, `Horizontal overflow ${metrics.overflow}px at ${width}px (dark=${dark})`)
        assert.ok(metrics.minHeight >= 43.5, `Interactive target height ${metrics.minHeight}px < 44px at ${width}px`)
      }
    }

    // Verify filter delegation, action callback payload, and cleanup
    const interaction = await evalJs(`(() => {
      const hcBtn = document.querySelector('[data-ft-filter="high-wrong"]');
      hcBtn.click();
      const visibleAfterFilter = [...document.querySelectorAll('.ft-result-v3-qcard')].filter((c) => !c.hidden).length;
      document.querySelector('[data-ft-action="review-gaps"]').click();
      const countBeforeCleanup = window.__actions.length;
      const firstAction = window.__actions[0];
      window.__cleanup();
      document.querySelector('[data-ft-action="new-exam"]').click();
      return { visibleAfterFilter, countBeforeCleanup, countAfterCleanup: window.__actions.length, firstAction };
    })()`)

    assert.equal(interaction.visibleAfterFilter, 1)
    assert.equal(interaction.countBeforeCleanup, 1)
    assert.equal(interaction.countAfterCleanup, 1, 'cleanup must detach click listener')
    assert.equal(interaction.firstAction.action, 'review-gaps')
    assert.ok(Array.isArray(interaction.firstAction.payload.questionIds))
    assert.ok(interaction.firstAction.payload.questionIds.length >= 5)
  },
)

test('history renders engine snapshots and excludes other blueprint versions from trends', async () => {
  const { renderExamHistory } = await loadModules()
  const { snapshot } = await import('../fach/exam-history.mjs')
  const runs = [1,2,3].map(i => snapshot({runId:String(i),mode:'exam',blueprint:1,startedAt:i,endedAt:i+900000,
    right:i,total:10,open:1,used:900000,items:[]}))
  const html = renderExamHistory(runs, {locale:'tr'})
  assert.match(html,/3\/10/)
  assert.match(html,/Süre doldu/)
  assert.match(html,/ft-history-v3-line/)
  runs[0].blueprint=2
  assert.doesNotMatch(renderExamHistory(runs),/ft-history-v3-line/)
})

test('separates wrong answers from unanswered items in insights, field sorting, and status labels (DE/TR/EN)', async () => {
  const deps = await loadModules()
  const qs = sampleQuestions(deps.bank, 6)

  // 1) All questions in a field are unanswered (blank): must NOT show repeated-field error
  const allOpenItems = qs.slice(0, 3).map((q) => buildItem(q, deps.topics, { group: 'onc', status: 'open' }))
  for (const [locale, noRepeatedRe, unansweredRe, timeUpNoteRe] of [
    ['de', /Wiederholte Fehler in einem Fachgebiet/, /3 Fragen.*offen/, /Nicht mehr erreicht \(Zeitablauf\)/],
    ['tr', /Bir alanda yinelenen hatalar/, /3 soru.*boş/, /Süre nedeniyle yanıtlanmadı/],
    ['en', /Repeated errors in one field/, /3 questions.*unanswered/, /Not reached \(time expired\)/],
  ]) {
    const html = deps.renderExamResults(
      { right: 0, total: 3, open: 3, used: 270000, timeUp: true, runId: `open-${locale}`, mode: 'sim', items: allOpenItems },
      makeFixtureContext(deps, { locale }),
    )
    assert.doesNotMatch(html, noRepeatedRe, `${locale}: all-blank field must not trigger repeated error`)
    assert.match(html, unansweredRe, `${locale}: unanswered count must appear in separate note`)
    assert.match(html, timeUpNoteRe, `${locale}: time-expired unanswered field must explain time pressure`)
    assert.doesNotMatch(html, /ft-result-v3-bar-bad/, `${locale}: all-blank field must not be marked bad`)
  }

  // 2) Two actual wrong answers in one field: MUST trigger repeated-field error
  const twoWrongItems = [
    buildItem(qs[0], deps.topics, { group: 'onc', status: 'wrong' }),
    buildItem(qs[1], deps.topics, { group: 'onc', status: 'wrong' }),
    buildItem(qs[2], deps.topics, { group: 'onc', status: 'right' }),
  ]
  for (const [locale, repeatedRe, wrongCountRe] of [
    ['de', /Wiederholte Fehler in einem Fachgebiet/, /2 falsch/],
    ['tr', /Bir alanda yinelenen hatalar/, /2 yanlış/],
    ['en', /Repeated errors in one field/, /2 incorrect/],
  ]) {
    const html = deps.renderExamResults(
      { right: 1, total: 3, open: 0, used: 180000, timeUp: false, runId: `wrong-${locale}`, mode: 'sim', items: twoWrongItems },
      makeFixtureContext(deps, { locale }),
    )
    assert.match(html, repeatedRe, `${locale}: two actual wrong answers must trigger repeated error`)
    assert.match(html, wrongCountRe, `${locale}: wrong count must be shown explicitly`)
  }

  // 3) Mixed case (right + wrong + open in one field, plus another all-blank field):
  // wrong and open counts appear separately, and field with wrong answers ranks ahead of all-blank field
  const mixedItems = [
    buildItem(qs[0], deps.topics, { group: 'onc', status: 'right' }),
    buildItem(qs[1], deps.topics, { group: 'onc', status: 'wrong' }),
    buildItem(qs[2], deps.topics, { group: 'onc', status: 'wrong' }),
    buildItem(qs[3], deps.topics, { group: 'onc', status: 'open' }),
    buildItem(qs[4], deps.topics, { group: 'derm', status: 'open' }),
    buildItem(qs[5], deps.topics, { group: 'derm', status: 'open' }),
  ]
  for (const [locale, oncName, dermName, pairRe, rowRe] of [
    ['de', 'Dermatoonkologie', 'Dermatoskopie', /2 falsch, 1 offen/, /1\/3 · 2 falsch · 1 offen/],
    ['tr', 'Dermatoonkoloji', 'Dermoskopi', /2 yanlış, 1 boş/, /1\/3 · 2 yanlış · 1 boş/],
    ['en', 'Cutaneous oncology', 'Dermoscopy', /2 incorrect, 1 unanswered/, /1\/3 · 2 incorrect · 1 unanswered/],
  ]) {
    const html = deps.renderExamResults(
      { right: 1, total: 6, open: 3, used: 360000, timeUp: false, runId: `mix-${locale}`, mode: 'sim', items: mixedItems },
      makeFixtureContext(deps, { locale }),
    )
    assert.match(html, pairRe, `${locale}: repeated-field insight must separate wrong and open counts`)
    assert.match(html, rowRe, `${locale}: field score label must show wrong and open counts separately`)
    const fieldsSection = html.slice(html.indexOf('ft-result-v3-field-list'))
    assert.ok(
      fieldsSection.indexOf(oncName) < fieldsSection.indexOf(dermName),
      `${locale}: field with actual wrong answers must rank ahead of all-blank field`,
    )
  }
})

