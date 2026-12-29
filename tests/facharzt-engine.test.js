const { test, before } = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const lesions = require('../lesion-identity.js')
let engine, one, two, bank, day
const now = Date.UTC(2025, 10, 1)
const topics = [
  { id: 'mel', priority: 1 },
  { id: 'ad', priority: 2 },
]
before(async () => {
  engine = await import('../fach/engine.mjs')
  day = engine.day
  one = engine.prepare({ id: 'a', skill: 'dx', topic: 'mel', options: ['A', 'B'], a: 'A' })
  two = engine.prepare({ ...one, id: 'b', skill: 'tx' })
  bank = new Map([
    [one.id, one],
    [two.id, two],
  ])
})
const event = (q, result, at = now, run = 'abc') => ({ id: q.id, rev: q.rev, result, at, run })
const metric = (events, at = now) => engine.evidence(one, events, at)

test('opening, hints, reveal and repeated attempts cannot manufacture independent knowledge', () => {
  for (const action of ['view', 'hint', 'reveal']) {
    const v = event(one, action)
    assert.equal(metric([v]).count, 0)
    if (action !== 'view') assert.equal(metric([v, event(one, 'right')]).wins, 0)
  }
  const r = event(one, 'right')
  assert.equal(metric([r, r, { ...r, at: now + 2 * day }]).count, 1)
  assert.equal(metric([r, { ...r, run: 'another' }]).wins, 1)
  assert.equal(metric([event(one, 'self')]).wins, 0)
  assert.equal(metric([event(one, 'wrong'), r]).result, 'wrong')
})
test('delayed diverse evidence and full coverage required, relevant failure shortens interval', () => {
  const e = [event(one, 'right'), event(two, 'right')]
  const state = (at) => engine.overview(topics, [one, two], e, at)[0].state
  assert.equal(state(now), 'active')
  e.push(event(one, 'right', now + day, 'second'))
  assert.equal(state(now + day), 'solid')
  assert.equal(metric(e).due, now + 22 * day)
  assert.equal(state(now + 7 * day), 'review')
  e.push(event(one, 'wrong', now + 8 * day, 'three'))
  assert.equal(metric(e).wins, 0)
  assert.equal(metric(e).due, now + 9 * day)
  assert.equal(metric([event(one, 'unsure')]).due, now + 3 * day)
  assert.equal(metric([]).ready, false)
})
test('empty and unpractised topics remain distinct, weaknesses exclude unseen items', () => {
  const all = engine.overview(topics, [one, two], [event(one, 'unsure')], now)
  assert.equal(all[1].state, 'pending')
  assert.equal(all[0].skills[1].state, 'open')
  assert.deepEqual(
    engine.plan(all, 8, (r) => r.gap).map((r) => r.id),
    ['a'],
  )
  assert.deepEqual(engine.plan([]), [])
  assert.deepEqual(
    engine.plan(all, 8, (r) => r.ready),
    [],
  )
  const due = engine.overview(topics, [one, two], [event(two, 'wrong')], now + day)
  assert.equal(engine.plan(due, 1)[0].id, 'b')
})
test('shared identity de-duplicates linked lesions in session planning', () => {
  const ids = lesions.LINKS.flatMap((x) => x.caseIds)
  const pair = ids.map((x) => lesions.members(x)).find((row) => row.length > 1)
  assert.ok(pair)
  assert.equal(
    engine.plan(
      engine.overview(
        topics,
        [one, two].map((q, i) => ({ ...q, lesion: lesions.idOf(pair[i]) })),
        [],
      ),
    ).length,
    1,
  )
})
test('migrate local events, strip unknown fields, drop removed or re-keyed questions and reject malformed import', () => {
  const valid = event(one, 'right')
  const raw = JSON.stringify({ version: 1, events: [{ ...valid, notes: 'free text' }, valid] })
  assert.deepEqual(engine.parse(raw, bank), { version: 2, events: [valid], session: null })
  const changed = engine.prepare({ ...one, a: 'B' })
  for (const pool of [new Map(), new Map([['a', changed]])]) {
    assert.deepEqual(engine.parse(raw, pool).events, [])
    assert.throws(() => engine.parse(raw, pool, true))
  }
  for (const bad of [{ at: -1 }, { run: '<script>' }, { result: 'pass' }]) {
    assert.throws(() =>
      engine.parse(JSON.stringify({ version: 2, events: [{ ...valid, ...bad }] }), bank, true),
    )
  }
})
test('resume a saved session without changing choice indices and invalidate after revision', () => {
  const memory = new Map()
  const store = { getItem: (k) => memory.get(k), setItem: (k, v) => memory.set(k, v) }
  const db = engine.repository(store, bank)
  db.data.session = { run: 'r', mode: 'exam', queue: [{ ...one, pick: 1 }], index: 0 }
  db.record(one, 'wrong', 'r', now)
  db.record(one, 'right', 'r', now)
  db.save()
  assert.equal(engine.repository(store, bank).data.session.queue[0].pick, 1)
  assert.equal(engine.repository(store, new Map()).data.session, null)
  assert.equal(db.data.events.length, 1)
  const exported = db.export()
  db.reset()
  assert.deepEqual(db.data.events, [])
  db.import(exported)
  assert.equal(db.data.events.length, 1)
  assert.equal(db.data.session, null)
  assert.throws(() => db.import('{}'))
  assert.equal(db.data.events.length, 1)
  assert.deepEqual([...memory.keys()], [engine.key])
})
test('absent, corrupt and quota-limited storage keep current attempts in memory', () => {
  for (const store of [
    undefined,
    {
      getItem: () => '{',
      setItem() {
        throw Error()
      },
    },
    {
      getItem: () => null,
      setItem() {
        throw Error()
      },
    },
  ]) {
    const db = engine.repository(store, bank)
    db.record(one, 'unsure', 'r')
    db.save()
    assert.equal(db.ok, false)
    assert.equal(db.data.events.length, 1)
  }
})
test('trilingual search, abbreviations and category filtering use the same canonical IDs', async () => {
  const { matches } = await import('../fach/explore.mjs')
  const { topics } = await import('../fach/curriculum.mjs')
  for (const [query, id] of [
    ['BCC', 'bcc'],
    ['HS', 'hs'],
    ['SCC', 'scc'],
    ['AK', 'ak'],
    ['Bazal hücreli', 'bcc'],
    ['melanoma', 'mel'],
  ]) {
    const item = topics.find((x) => x.id === id)
    assert.ok(matches(item, { query, status: 'all' }))
    assert.ok(!matches(item, { query, status: 'all', category: 'nonexistent' }))
  }
})
test('Academy entry is lightweight, preserves contextual history and uses the shared viewer via Focus', () => {
  const page = fs.readFileSync('index.html', 'utf8')
  assert.match(page, /href="facharzt.html"/)
  assert.doesNotMatch(page, /src="fach\//)
  const js = fs.readFileSync('fach/app.mjs', 'utf8')
  assert.match(js, /DOCUTIS_HISTORY\.prior\(arg\)[\s\S]+focusCase=/)
  assert.match(js, /onpopstate/)
  assert.doesNotMatch(
    js,
    /innerHTML\s*=\s*location|fetch\(|XMLHttpRequest|sendBeacon|experience points|reward badge/i,
  )
  const css = fs.readFileSync('fach/style.css', 'utf8')
  assert.match(css, /prefers-reduced-motion/)
  assert.match(css, /:focus-visible/)
  assert.match(css, /overflow-wrap: *anywhere/)
})
