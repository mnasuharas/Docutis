const test = require('node:test')
const assert = require('node:assert/strict')
const { spawnSync } = require('node:child_process')
const { launchChrome } = require('./support/chrome-start')
const { createServer } = require('node:http')
const { once } = require('node:events')
const fs = require('node:fs')
const path = require('node:path')

const now = Date.UTC(2026, 11, 29, 12)
async function setup() {
  const { topics } = await import('../fach/curriculum.mjs')
  const { questions, bank } = await import('../fach/data.mjs')
  const learning = await import('../fach/engine.mjs')
  const engine = await import('../fach/exam-engine.mjs')
  const history = await import('../fach/exam-history.mjs')
  const sim = await import('../fach/simulation.mjs')
  const topic = new Map(topics.map((t) => [t.id, t]))
  const groupOf = (id) => topic.get(id).group
  const all = (log = []) => learning.overview(topics, questions, log, now)
  const start = (format = 'exam', size = 10, seed = 's') =>
    engine.createSession({ questions: engine.buildExam(all(), size, { seed }).questions, run: 'run-1', format, now })
  return { topics, topic, questions, bank, learning, engine, history, sim, groupOf, all, start }
}
function memory(limit = Infinity) {
  const data = new Map()
  return {
    data,
    getItem: (k) => data.get(k) ?? null,
    removeItem: (k) => data.delete(k),
    setItem(k, v) {
      if (v.length > limit) throw Error('QuotaExceededError')
      data.set(k, v)
    },
  }
}
const fill = (engine, bank, s, kind) => {
  for (const e of s.queue) {
    const key = engine.correctIndex(bank.get(e.id))
    e.pick = kind === 'right' ? key : (key + 1) % 3
  }
  return s
}

test('2,000 seeded exams per size meet the content rules, the mix and the topic rule', async () => {
  const { engine, topic, all } = await setup()
  const pool = all()
  for (const size of engine.sizes) {
    const seen = { priority: {}, level: {} }
    for (let i = 0; i < 2000; i++) {
      const { questions, diagnostics } = engine.buildExam(pool, size, { seed: size + '-' + i })
      const has = (f) => questions.some(f)
      const label = size + '-' + i
      assert.equal(questions.length, size, label)
      assert.equal(new Set(questions.map((q) => q.id)).size, size, label)
      assert.equal(new Set(questions.map((q) => q.topic)).size, size, label)
      assert.ok(questions.every((q) => q.options), label)
      assert.ok(has((q) => topic.get(q.topic).group === 'onc'), label)
      assert.ok(has((q) => q.skill === 'red'), label)
      assert.ok(has((q) => q.level === 3), label)
      assert.ok(has((q) => engine.reasoningSkills.includes(q.skill)), label)
      assert.ok(has((q) => engine.managementSkills.includes(q.skill)), label)
      const fields = {}
      for (const q of questions) {
        const p = topic.get(q.topic)
        fields[p.group] = (fields[p.group] || 0) + 1
        seen.priority[p.priority] = (seen.priority[p.priority] || 0) + 1
        seen.level[q.level] = (seen.level[q.level] || 0) + 1
      }
      assert.ok(Math.max(...Object.values(fields)) <= Math.max(2, size * 0.2), label)
      assert.deepEqual(diagnostics.shortages, [], label)
    }
    for (const key of ['priority', 'level'])
      for (const [k, share] of Object.entries(engine.blueprint[key]))
        assert.ok(Math.abs(seen[key][k] / (2000 * size) - share) < 0.02, `${size} ${key} ${k}`)
  }
})
test('the same seed rebuilds the same exam and errors do not steer the selection', async () => {
  const { engine, all, questions } = await setup()
  const ids = (x) => x.questions.map((q) => q.id)
  const a = engine.buildExam(all(), 20, { seed: 'abc' })
  assert.deepEqual(ids(a), ids(engine.buildExam(all(), 20, { seed: 'abc' })))
  assert.notDeepEqual(ids(a), ids(engine.buildExam(all(), 20, { seed: 'abd' })))
  assert.deepEqual(ids(engine.buildExam(all(), 20, { random: engine.seeded('abc') })), ids(a))
  const old = questions.filter((q) => q.options).slice(0, 150)
  const log = old.map((q, i) => ({ id: q.id, rev: q.rev, result: 'wrong', at: now - 5 * 86400000, run: 'r' + i }))
  assert.deepEqual(ids(engine.buildExam(all(log), 20, { seed: 'abc' })), ids(a))
})
test('recent questions and the previous exam are avoided while the pool allows it', async () => {
  const { engine, all, questions } = await setup()
  const seen = questions.filter((q) => q.options).filter((_, i) => i % 3 === 0)
  const recent = new Set(seen.map((q) => q.id))
  const pool = all(seen.map((q, i) => ({ id: q.id, rev: q.rev, result: 'right', at: now - 60000, run: 'r' + i })))
  let previous = []
  for (let i = 0; i < 200; i++) {
    const { questions: next } = engine.buildExam(pool, 20, { seed: i, previous })
    assert.ok(next.every((q) => !recent.has(q.id)))
    assert.ok(next.every((q) => !previous.includes(q.id)))
    previous = next.map((q) => q.id)
  }
})
test('short pools relax rules in order, keep the length and report the shortage', async () => {
  const { engine, all } = await setup()
  const pool = all()
  const named = (d, rule) => d.shortages.find((x) => x.rule === rule)
  const noOnc = engine.buildExam(pool.filter((x) => x.group !== 'onc'), 10, { seed: 1 })
  assert.equal(noOnc.questions.length, 10)
  assert.deepEqual(named(noOnc.diagnostics, 'oncology'), { rule: 'oncology', needed: 1, available: 0, selected: 0 })
  assert.equal(noOnc.diagnostics.relaxed.at(-1).rule, 'content')
  const one = engine.buildExam([pool.reduce((a, b) => (b.rows.length > a.rows.length ? b : a))], 5, { seed: 1 })
  assert.equal(one.questions.length, 5)
  assert.equal(named(one.diagnostics, 'topics').available, 1)
  const few = engine.buildExam(pool.slice(0, 2), 100, { seed: 1 })
  assert.equal(named(few.diagnostics, 'questions').needed, 100)
  assert.equal(few.diagnostics.delivered, few.questions.length)
  const empty = engine.buildExam([], 10, { seed: 1 })
  assert.equal(empty.questions.length, 0)
  // Everything answered today: exposure gives way, required content does not.
  const tired = pool.map((x) => ({ ...x, rows: x.rows.map((q) => ({ ...q, recentlyPractised: true })) }))
  const d = engine.buildExam(tired, 10, { seed: 1 }).diagnostics
  assert.deepEqual(d.relaxed, [{ rule: 'recent', count: 10 }])
})
test('two records of one lesion never meet in an exam', async () => {
  const { engine, all } = await setup()
  const lesions = require('../lesion-identity.js')
  const [a, b] = lesions.LINKS[0].caseIds
  const pool = all().slice(0, 12).map((x, i) => ({ ...x, rows: x.rows.filter((q) => q.options).slice(0, 1).map((q) => ({ ...q, lesion: i % 2 ? a : b })) }))
  assert.equal(engine.buildExam(pool, 10, { seed: 1, identity: lesions.idOf }).questions.length, 1)
})

test('choices decide the score, contradictory ratings do not', async () => {
  const { engine, bank, groupOf, start } = await setup()
  const right = fill(engine, bank, start(), 'right')
  right.queue.forEach((e) => (e.rating = 'wrong'))
  const all = engine.finalise(right, bank, groupOf, now + 1000)
  assert.deepEqual([all.right, all.open, all.total], [10, 0, 10])
  const wrong = fill(engine, bank, start(), 'wrong')
  wrong.queue.forEach((e) => (e.rating = 'right'))
  assert.equal(engine.finalise(wrong, bank, groupOf, now + 1000).right, 0)
  const none = engine.finalise(start(), bank, groupOf, now + 1000)
  assert.deepEqual([none.right, none.open], [0, 10])
  assert.ok(none.items.every((x) => x.status === 'open' && x.pick === null))
})
test('the final score follows the integration contract and clamps the time', async () => {
  const { engine, bank, groupOf, start } = await setup()
  const s = start()
  const e = s.queue[0]
  e.pick = (engine.correctIndex(bank.get(e.id)) + 1) % 3
  engine.setConfidence(e, 'high')
  const f = s.queue[1]
  f.pick = engine.correctIndex(bank.get(f.id))
  engine.setConfidence(f, 'low')
  f.flagged = true
  const score = engine.finalise(s, bank, groupOf, now + 5e9)
  assert.deepEqual(Object.keys(score).sort(), ['blueprint', 'endedAt', 'fields', 'items', 'mode', 'open', 'right', 'runId', 'startedAt', 'timeUp', 'total', 'used'])
  assert.deepEqual([score.used, score.endedAt, score.timeUp, score.runId, score.mode], [900000, s.ends, true, 'run-1', 'exam'])
  assert.deepEqual(Object.keys(score.items[0]).sort(), ['confidence', 'correctIndex', 'elapsedMs', 'flagged', 'group', 'id', 'level', 'pick', 'rev', 'skill', 'status', 'topic'])
  assert.equal(engine.finalise(s, bank, groupOf, now - 5e9).used, 0)
  const notes = engine.insights(score)
  assert.deepEqual(notes.highConfidenceWrong.map((x) => x.id), [e.id])
  assert.deepEqual(notes.lowConfidenceRight.map((x) => x.id), [f.id])
  assert.equal(notes.open.length, 8)
  assert.deepEqual(notes.flagged.map((x) => x.id), [f.id])
  // Confidence never changes points.
  s.queue.forEach((x) => (x.confidence = null))
  assert.equal(engine.finalise(s, bank, groupOf, now).right, score.right)
})
test('exam steps support skipping, revisiting, changing, clearing and flagging, and stop at the deadline', async () => {
  const { engine, start } = await setup()
  const s = start()
  assert.equal(engine.examStep(s, 'prev', null, now), false)
  assert.ok(engine.examStep(s, 'next', null, now + 4000))
  assert.equal(s.queue[0].elapsedMs, 4000)
  assert.ok(engine.examStep(s, 'pick', 1, now + 5000))
  assert.ok(engine.examStep(s, 'flag', null, now + 5000))
  assert.ok(engine.examStep(s, 'go', 9, now + 6000))
  for (const bad of [10, -1, 1.5, NaN, 9]) assert.equal(engine.examStep(s, 'go', bad, now + 6000), false)
  assert.equal(engine.examStep(s, 'next', null, now + 6000), false)
  assert.ok(engine.examStep(s, 'go', 1, now + 6000))
  assert.ok(engine.examStep(s, 'pick', 2, now + 7000))
  assert.equal(s.queue[1].pick, 2)
  assert.equal(s.queue[1].rating, undefined)
  assert.deepEqual(engine.progress(s), { answered: 1, open: 9, flagged: 1 })
  engine.setConfidence(s.queue[1], 'medium')
  assert.equal(engine.setConfidence(s.queue[1], 'sure'), false)
  assert.ok(engine.examStep(s, 'clear', null, now + 7000))
  assert.deepEqual([s.queue[1].pick, s.queue[1].confidence], [undefined, null])
  assert.equal(engine.examStep(s, 'pick', 0, s.ends), false)
  assert.equal(engine.examStep(start('training'), 'pick', 0, now), false)
})
test('stored sessions survive a reload unchanged and incoherent ones are refused', async () => {
  const { engine, bank, learning, start } = await setup()
  const s = start()
  s.queue[0].pick = 1
  s.queue[0].confidence = 'high'
  s.queue[3].flagged = true
  s.index = 3
  const load = (x, at = now) => learning.parse(JSON.stringify({ version: 2, events: [], session: x }), bank, false, at).session
  for (const at of [now, s.ends + 1000]) {
    const back = load(s, at)
    assert.deepEqual([back.index, back.format, back.ends, back.queue[0].pick, back.queue[0].confidence, back.queue[3].flagged], [3, 'exam', s.ends, 1, 'high', true])
    assert.ok(back.queue.every((e) => e.rating === null && !e.revealed))
  }
  const change = (f) => {
    const x = structuredClone(s)
    f(x)
    return load(x)
  }
  for (const f of [
    (x) => (x.queue[1].id = x.queue[0].id),
    (x) => (x.queue[0].id = 'nope'),
    (x) => (x.queue[0].rev = 'old'),
    (x) => (x.queue[0].pick = 3),
    (x) => (x.queue[0].pick = -1),
    (x) => (x.queue[0].pick = '1'),
    (x) => (x.format = 'other'),
    (x) => delete x.format,
    (x) => delete x.startedAt,
    (x) => (x.ends += 1),
    (x) => { x.startedAt += 9e6; x.ends += 9e6 },
    (x) => (x.index = 10),
    (x) => (x.index = 0.5),
    (x) => (x.queue = []),
    (x) => (x.run = '../x'),
  ])
    assert.equal(change(f), null, String(f))
  const odd = change((x) => { x.queue[0].confidence = 'certain'; x.queue[0].flagged = 'yes'; x.queue[0].elapsedMs = -4; x.queue[0].rating = 'right'; x.since = 5 })
  assert.deepEqual([odd.queue[0].confidence, odd.queue[0].flagged, odd.queue[0].elapsedMs, odd.queue[0].rating, odd.since], [null, false, 0, null, now])
})
test('sessions from the first simulation version continue as training', async () => {
  const { engine, bank, learning, start } = await setup()
  const s = start('training')
  const key = engine.correctIndex(bank.get(s.queue[0].id))
  const old = { mode: 'sim', run: 'old', index: 0, ends: s.ends, queue: s.queue.map(({ id, rev }) => ({ id, rev })) }
  Object.assign(old.queue[0], { pick: (key + 1) % 3, revealed: true, rating: 'right' })
  const back = learning.parse(JSON.stringify({ version: 2, events: [], session: old }), bank, false, now + 1000).session
  assert.deepEqual([back.format, back.startedAt, back.blueprint], ['training', now, null])
  assert.equal(back.queue[0].rating, 'wrong')
  // The same rule protects the short exam and practice.
  const quick = learning.parse(JSON.stringify({ version: 2, events: [], session: { ...old, mode: 'exam' } }), bank, false, now).session
  assert.equal(quick.queue[0].rating, 'wrong')
})
test('one event per answer and run, whatever is repeated', async () => {
  const { engine, bank, learning, groupOf, start } = await setup()
  const s = start()
  s.queue[0].pick = engine.correctIndex(bank.get(s.queue[0].id))
  const store = memory()
  const db = learning.repository(store, bank, { now: () => now })
  const submit = (d) => {
    const score = engine.finalise(s, bank, groupOf, now)
    for (const x of score.items) if (x.status !== 'open') d.record(x, x.status, s.run, score.endedAt)
    d.save()
  }
  submit(db)
  submit(db)
  submit(learning.repository(store, bank, { now: () => now }))
  const { events } = JSON.parse(store.getItem('docutis-fach-v2'))
  assert.deepEqual(events.map((e) => [e.id, e.result]), [[s.queue[0].id, 'right']])
})

const finished = async (n, extra = {}) => {
  const x = await setup()
  const s = fill(x.engine, x.bank, x.start(extra.format, extra.size, n), n % 2 ? 'right' : 'wrong')
  s.run = 'run-' + n
  s.startedAt += n * 1e7
  s.ends += n * 1e7
  return x.engine.finalise(s, x.bank, x.groupOf, s.startedAt + 60000)
}
test('history keeps fifty exams, one per run, newest first, without the key', async () => {
  const { history } = await setup()
  const store = memory()
  for (let i = 0; i < 53; i++) assert.ok(history.saveExam(await finished(i), store))
  assert.ok(history.saveExam(await finished(52), store))
  const list = history.getExamHistory(store)
  assert.equal(list.length, 50)
  assert.deepEqual([list[0].runId, list.at(-1).runId], ['run-52', 'run-3'])
  assert.doesNotMatch(store.getItem(history.historyKey), /correctIndex/)
  assert.equal(history.recentIds(list, 40).length, 40)
  assert.ok(history.clearExamHistory(store))
  assert.deepEqual(history.getExamHistory(store), [])
})
test('history drops corrupt records, shrinks on quota errors and leaves newer formats alone', async () => {
  const { history } = await setup()
  const store = memory()
  history.saveExam(await finished(1), store)
  history.saveExam(await finished(2), store)
  const data = JSON.parse(store.getItem(history.historyKey))
  data.exams[0].score.right = 9
  data.exams.push(null, { runId: 'x' })
  store.setItem(history.historyKey, JSON.stringify(data))
  assert.deepEqual(history.getExamHistory(store).map((x) => x.runId), ['run-1'])
  store.setItem(history.historyKey, '{broken')
  assert.deepEqual(history.getExamHistory(store), [])
  assert.ok(history.saveExam(await finished(3), store))
  store.setItem(history.historyKey, '{"version":2,"exams":[]}')
  assert.equal(history.saveExam(await finished(3), store), false)
  assert.equal(store.getItem(history.historyKey), '{"version":2,"exams":[]}')
  const small = memory(6000)
  for (let i = 0; i < 9; i++) assert.ok(history.saveExam(await finished(i), small))
  assert.equal(history.getExamHistory(small)[0].runId, 'run-8')
  assert.equal(history.saveExam(await finished(1), memory(10)), false)
  assert.equal(history.saveExam(await finished(1), null), false)
  assert.deepEqual(history.getExamHistory(null), [])
})
test('only like exams are compared, and revised questions are recognised', async () => {
  const { history, bank } = await setup()
  const snap = async (n, extra) => history.snapshot(await finished(n, extra))
  const [a, b] = [await snap(2), await snap(3)]
  const diff = history.compareExams(a, b)
  assert.deepEqual([diff.rightChange, diff.percentagePointChange, diff.total], [10, 100, 10])
  assert.equal(history.compareExams(a, await snap(5, { size: 20 })), null)
  assert.equal(history.compareExams(a, await snap(5, { format: 'training' })), null)
  assert.equal(history.compareExams(a, a), null)
  assert.equal(history.compareExams(a, { ...b, blueprint: null }), null)
  assert.deepEqual(history.comparableExams(b, [b, a]).map((x) => x.runId), ['run-2'])
  assert.equal(history.isCurrent(a.items[0], bank), true)
  const revised = new Map(bank).set(a.items[0].id, { ...bank.get(a.items[0].id), rev: 'new' })
  assert.equal(history.isCurrent(a.items[0], revised), false)
  assert.equal(a.items[0].status, 'wrong')
})
test('exam mode shows no key before submission and renders in three languages', async (t) => {
  const { sim, start, bank, engine, groupOf, all } = await setup()
  const saved = global.document
  t.after(() => { global.document = saved })
  const s = start()
  s.queue[0].pick = 0
  s.queue[2].flagged = true
  const seen = new Set()
  for (const lang of ['de', 'tr', 'en']) {
    global.document = { documentElement: { lang } }
    const html = sim.simulation(s, now)
    assert.doesNotMatch(html, /undefined|ft-sim-key|ft-sim-miss|ft-sim-why|https?:|correct/)
    assert.ok(!html.includes(bank.get(s.queue[0].id).why[['de', 'tr', 'en'].indexOf(lang)]))
    assert.match(sim.submitQuestion(s), /9 .*1 /)
    const board = sim.scoreboard(engine.finalise(s, bank, groupOf, now + 1000))
    assert.doesNotMatch(board, /undefined/)
    assert.equal(board.split('class="ft-review-item"').length, 10)
    assert.match(sim.card(all()), /data-act="strict:10"[\s\S]*data-act="sim:10"/)
    seen.add(html)
  }
  assert.equal(seen.size, 3)
})
test(
  'Exam mode withholds the key, supports paging, flags and changes, and submits exactly once',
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
    const dialogs = []
    socket.addEventListener('message', (ev) => {
      const msg = JSON.parse(ev.data)
      if (msg.method !== 'Page.javascriptDialogOpening') return
      dialogs.push(msg.params.message)
      socket.send(JSON.stringify({ id: 1e6 + ++id, method: 'Page.handleJavaScriptDialog', params: { accept: dialogs.length > 1 } }))
    })
    const shot = async (name) => {
      if (!process.env.SIM_SHOTS) return
      const { data } = await send('Page.captureScreenshot', { format: 'png' })
      fs.writeFileSync(path.join(process.env.SIM_SHOTS, name + '.png'), Buffer.from(data, 'base64'))
    }
    const size = (width) => send('Emulation.setDeviceMetricsOverride', { width, height: 844, deviceScaleFactor: 2, mobile: true })
    await size(390)
    await send('Page.navigate', { url: 'http://127.0.0.1:' + server.address().port + '/Docutis/facharzt.html#exam' })
    await until('!!document.querySelector("[data-act=\'strict:10\']")')
    await shot('v3-1-start')
    await run(`${helpers}act('strict:10');true`)
    const queue = (i) => run(`progressData().session.queue[${i}]`)
    await run('document.querySelector("#sim-option-2").click();true')
    assert.equal(await run('document.activeElement.id'), 'sim-option-2')
    const first = (await queue(0)).pick
    await run('document.querySelector("#sim-option-0").click();act("confidence:high");act("flag");true')
    const e = await queue(0)
    assert.notEqual(e.pick, first)
    assert.deepEqual([e.confidence, e.flagged, 'rating' in e], ['high', true, false])
    assert.equal(await run('document.querySelectorAll(".ft-sim-key,.ft-sim-miss,.ft-sim-why,.feedback").length'), 0)
    // Skip two, jump back and forth.
    await run('act("next");act("next");act("next");document.querySelector("#sim-nav").open=true;act("go:9");true')
    assert.equal(await run('document.querySelector("#sim-nav").open'), true)
    assert.equal(await run('document.querySelectorAll("[data-act=submit]").length'), 1)
    await run('act("prev");act("go:0");true')
    assert.equal(await run('document.querySelector("input:checked").id'), 'sim-option-0')
    await shot('v3-2-question')
    for (const width of [320, 390, 768, 1440]) {
      await size(width)
      assert.ok(await run('document.documentElement.scrollWidth<=innerWidth'), String(width))
    }
    await size(390)
    await run('document.querySelector("#sim-nav").scrollIntoView({block:"end"});true')
    await shot('v3-3-list')
    assert.deepEqual(await run('progressData().events'), [])

    const ends = await run('progressData().session.ends')
    await send('Page.reload')
    await until('!window.act&&document.querySelector("input:checked")?.id==="sim-option-0"')
    await run(`${helpers}true`)
    assert.equal(await run('progressData().session.ends'), ends)
    assert.equal(await run('document.querySelector("[data-act=\'confidence:high\']").getAttribute("aria-pressed")'), 'true')
    // Cancelling keeps the exam. Repeated submission adds nothing.
    await run('setTimeout(()=>act("submit"));true')
    for (let i = 0; i < 50 && !dialogs.length; i++) await new Promise((r) => setTimeout(r, 40))
    assert.match(dialogs[0], /9 unbeantwortet, 1 markiert/)
    assert.ok(await run('!!progressData().session'))
    await run('setTimeout(()=>{const b=document.querySelector("[data-act=submit]");b.click();b.click()});true')
    await until('!!document.querySelector(".ft-result-v3")')
    assert.equal(await run('progressData().session'), null)
    assert.equal(await run('progressData().events.length'), 1)
    const saved = () => run('JSON.parse(localStorage.getItem("docutis-fach-exams-v1")).exams.length')
    assert.equal(await saved(), 1)
    assert.equal(await run('document.querySelectorAll(" .ft-result-v3 [data-ft-matches~=open]").length'), 9)
    await shot('v3-4-result')
    await run(`document.querySelector('[data-ft-action="history"]').click();true`)
    await until('!!document.querySelector(".ft-history-v3-row")')
    assert.equal(await run('document.querySelectorAll(".ft-history-v3-row").length'), 1)
    await run('history.back();true')
    await until('!!document.querySelector(".ft-result-v3")')
    await run('history.back();true')
    await until('!document.querySelector(".ft-result-v3")')
    assert.equal(await saved(), 1)

    // Expiry while the page is closed: answers count once and keep the time of the exam.
    await run('location.hash="exam";true')
    await until('!!document.querySelector("[data-act=\'strict:20\']")')
    await run(`act('strict:20');document.querySelector('#sim-option-1').click();
      const d=progressData();for(const k of ['startedAt','since','ends'])d.session[k]-=4e6;localStorage.setItem('docutis-fach-v2',JSON.stringify(d));window.oldEnds=d.session.ends;true`)
    const oldEnds = await run('oldEnds')
    await send('Page.reload')
    await until('!!document.querySelector(".ft-result-v3")')
    await run(`${helpers}true`)
    assert.equal(await run('progressData().events.at(-1).at'), oldEnds)
    assert.equal(await run('progressData().events.length'), 2)
    assert.equal(await saved(), 2)

    // A full disk shows the result and a warning.
    await run('location.hash="exam";true')
    await until('!!document.querySelector("[data-act=\'strict:10\']")')
    await run(`act('strict:10');document.querySelector('#sim-option-1').click();
      Storage.prototype.setItem=()=>{throw Error('QuotaExceededError')};setTimeout(()=>act('submit'));true`)
    await until('!!document.querySelector(".ft-result-v3")')
    assert.ok(await run('!!document.querySelector("[role=alert]")'))
  },
)
