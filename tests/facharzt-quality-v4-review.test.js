const { test, before } = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const root = path.join(__dirname, '..')
const file = (name) => fs.readFileSync(path.join(root, name), 'utf8')
const docs = (name) => file('docs/facharzt-quality-v4/' + name)
let checks, data, session, review, page, items
before(async () => {
  checks = await import('../scripts/facharzt-quality-v4/checks.mjs')
  data = await import('../scripts/facharzt-quality-v4/load.mjs')
  session = await import('../fach/session.mjs')
  review = await import('../scripts/facharzt-quality-v4/review-decisions.mjs')
  page = await import('../scripts/facharzt-quality-v4/workbench.mjs')
  items = (await import('../scripts/facharzt-quality-v4/workbench-data.mjs')).items
})

test('every live objective question has or gets an explanation for each option, once', () => {
  for (const q of data.live) {
    const from = [q.byOption, data.upgrades[q.id], data.explanations[q.id]].filter(Boolean)
    assert.equal(from.length, 1, q.id)
  }
  const inv = JSON.parse(docs('inventory.json')).summary
  assert.equal(inv.coverage.afterV41, data.live.length)
  assert.equal(inv.coverage.liveBefore, data.live.filter((q) => q.byOption).length)
})

test('alternatives fit live revisions, carry three languages and follow the option after shuffling', () => {
  assert.deepEqual(checks.check(data.alternativeRows, { refs: data.allRefs, topics: data.topicIds, skills: data.skills, needFeedback: true }).failures, [])
  assert.equal(new Set(data.alternatives.map((a) => a.id)).size, data.alternatives.length)
  for (const a of data.alternativeRows) {
    assert.equal(a.originalRevision, data.live.find((q) => q.id === a.id)?.rev, a.id)
    assert.ok(['objective', 'distractor'].includes(a.kind), a.id)
    for (const v of [a.learningPoint, a.pitfall]) assert.ok(v.length === 3 && v.every((s) => s.trim().length > 15), a.id)
    for (const run of ['exam-1', 'daily-17']) assert.ok(checks.shuffledFeedback(a, a.byOption, session.order, run), a.id)
  }
})

test('every refocused question has a class, and a different assessment gets its own ID', () => {
  const refocused = Object.entries(data.upgrades).filter(([, u]) => u.keyRelation === 'refocused').map(([id]) => id)
  assert.deepEqual(Object.keys(data.refocused).sort(), refocused.sort())
  const taken = new Set([...data.live, ...data.drafts].map((q) => q.id))
  const alternatives = new Set(data.alternatives.filter((a) => a.kind === 'objective').map((a) => a.id))
  for (const [id, r] of Object.entries(data.refocused)) {
    assert.ok(['A', 'B', 'C'].includes(r.class) && r.original && r.proposed, id)
    assert.equal(Boolean(r.newId), r.class === 'C', id)
    assert.equal(Boolean(r.alternative), alternatives.has(id), id)
    if (r.class === 'C') assert.ok(!taken.has(r.newId) && r.alternative, id)
  }
})

test('the live engine gives a new wording no credit for answers to the old one', async () => {
  const { evidence } = await import('../fach/engine/evidence.mjs')
  const id = Object.keys(data.refocused)[0]
  const live = data.live.find((q) => q.id === id)
  const { prepare } = await import('../fach/engine.mjs')
  const changed = prepare(data.upgrades[id].replacement)
  assert.notEqual(changed.rev, live.rev)
  const now = Date.now()
  const events = [{ id, rev: live.rev, result: 'right', mode: 'daily', kind: 'mc', at: now - 9e7, day: '2026-12-29', topic: live.topic, skill: live.skill, run: 'r', eventId: 'e' }]
  const before = evidence([live], events, now)
  const after = evidence([changed], events, now)
  const count = (v) => JSON.stringify(v)
  assert.notEqual(count(before), count(after))
  const none = evidence([changed], [], now)
  const strip = (v) => JSON.parse(JSON.stringify(v, (k, x) => (k === 'previousRevisionAttempts' ? undefined : x)))
  assert.deepEqual(strip(after), strip(none))
})

test('corrections give both versions, an official source and an open decision', () => {
  const { items: list } = JSON.parse(docs('corrections.json'))
  assert.deepEqual(list.map((c) => c.id).sort(), ['bk-check-ag-unterlassungszwang-counsel', 'em-check-targets', 'pso-check-ag-biologic-goals', 'ros-check-ag-erythema-vasoconstrictor-tx'])
  for (const c of list) {
    const live = data.live.find((q) => q.id === c.id)
    assert.equal(c.originalRevision, live.rev, c.id)
    assert.deepEqual(c.existing.answer, live.a, c.id)
    assert.deepEqual(c.proposed.options, data.upgrades[c.id].replacement.options, c.id)
    assert.equal(c.reviewStatus, 'clinician review required')
    for (const s of c.sources) assert.ok(/^https:\/\//.test(s.url) && s.where && s.says && s.accessDate, c.id)
    assert.ok(docs('CORRECTIONS.md').includes(c.id))
  }
})

test('verification records cover every explanation set and count answers apart from wrong options', () => {
  const v = JSON.parse(docs('explanation-verification.json'))
  assert.deepEqual(v.sets.map((s) => s.id).sort(), Object.keys(data.explanations).sort())
  const sum = (o) => Object.values(o).reduce((a, b) => a + b, 0)
  assert.equal(sum(v.counts.v4.answerClaims), v.counts.v4.sets)
  assert.equal(sum(v.counts.v4.wrongOptionClaims), 2 * v.counts.v4.sets)
  for (const s of v.sets) {
    const q = data.explanationRows.find((r) => r.id === s.id)
    assert.equal(q.options[s.keyIndex][0], q.a[0], s.id)
    assert.equal(s.byOption.length, q.options.length, s.id)
    for (const k of s.byOption) assert.ok(v.meaning[k], s.id)
    for (const r of s.sources) assert.ok(data.allRefs[r.key], s.id)
    if (s.byOption[s.keyIndex] === 'source' && s.round === 'v4.1') assert.ok(s.sources.some((r) => r.read === 'passage'), s.id)
  }
})

test('the review page offers every proposal once with all three languages', () => {
  const expected = Object.keys(data.upgrades).length + data.drafts.length + data.alternatives.length + Object.keys(data.explanations).length
  assert.equal(items.length, expected)
  assert.equal(new Set(items.map((i) => i.key)).size, expected)
  const triple = (v, id) => assert.ok(v?.length === 3 && v.every((s) => typeof s === 'string' && s.trim()), id)
  for (const i of items) {
    triple(i.topicName, i.key)
    if (i.kind !== 'explanation') triple(i.proposed.q, i.key)
    for (const v of [...i.proposed.options, ...i.proposed.feedback, i.proposed.learningPoint]) triple(v, i.key)
    assert.equal(i.proposed.feedback.length, i.proposed.options.length, i.key)
    assert.ok(i.sources.length && i.sources.every((s) => /^https:\/\//.test(s.url)), i.key)
    if (i.live) assert.deepEqual(i.live.options[i.live.key], data.live.find((q) => q.id === i.id).a, i.key)
  }
})

test('decisions start empty, bind to the exact text and go stale when it changes', () => {
  const [a, b] = items
  assert.equal(review.tally(items, {}).pending, items.length)
  let d = review.decide({}, a, 'approved', 5, 'ok')
  assert.equal(review.stateOf(a, d).state, 'approved')
  assert.equal(review.stateOf(b, d).state, 'pending')
  const changed = { ...a, fingerprint: review.fingerprint([a.live, 'new wording']) }
  const s = review.stateOf(changed, d)
  assert.deepEqual([s.state, s.stale, s.former], ['pending', true, 'approved'])
  assert.equal(review.tally([changed], d).approved, 0)
  assert.equal(review.stateOf(changed, review.decide(d, changed, 'revise', 6)).state, 'revise')
  d = review.decide(d, a, null, 7, '')
  assert.deepEqual(d, {})
  assert.throws(() => review.decide({}, a, 'published', 1))
  assert.notEqual(review.fingerprint(['a', 'b']), review.fingerprint(['ab']))
})

test('export and import keep decisions, refuse foreign files and never overwrite newer ones', () => {
  const [a, b] = items
  const d = review.decide(review.decide({}, a, 'approved', 5, 'Notiz ü'), b, 'rejected', 6)
  const out = JSON.stringify(review.exportDecisions(d, items, '2026-12-30T00:00:00Z', 'x'))
  assert.deepEqual(review.importDecisions(out, items).decisions, d)
  assert.equal(review.importDecisions('{', items).error, 'json')
  assert.equal(review.importDecisions('{"decisions":[]}', items).error, 'format')
  assert.equal(review.importDecisions({ ...JSON.parse(out), formatVersion: 9 }, items).error, 'version')
  const newer = review.decide({}, a, 'revise', 50)
  const kept = review.importDecisions(out, items, newer)
  assert.equal(kept.decisions[a.key].decision, 'revise')
  assert.equal(kept.result.older, 1)
  const row = JSON.parse(out).decisions[0]
  const odd = { ...JSON.parse(out), decisions: [{ ...row, key: 'rewrite:none' }, { ...row, decision: 'published' }, null, { ...row, key: '__proto__' }, { ...row, fingerprint: 'old' }] }
  const r = review.importDecisions(odd, items)
  assert.deepEqual([r.result.unknown, r.result.invalid, r.result.outdated], [2, 2, 1])
  assert.equal(review.stateOf(items.find((i) => i.key === row.key), r.decisions).state, 'pending')
})

test('the committed review page is current, self-contained and without any decision', () => {
  const html = docs('fach-quality-review.html')
  assert.equal(html, page.buildPage(), 'run node scripts/facharzt-quality-v4/workbench.mjs')
  assert.match(html, /<html lang="de">/)
  assert.match(html, /default-src 'none'/)
  const shell = html.replace(/<script type="application\/json"[\s\S]*?<\/script>/, '')
  assert.doesNotMatch(shell, /\b(src|srcset)=|@import|url\(|fetch\(|XMLHttpRequest|sendBeacon|WebSocket|EventSource|innerHTML/)
  const payload = JSON.parse(html.match(/id="data">([\s\S]*?)<\/script>/)[1])
  for (const i of payload.items) assert.ok(!('decision' in i) && !('reviewStatus' in i), i.key)
})

test('nothing in production mentions the review page or the proposals', () => {
  const skip = new Set(['node_modules', '.git', 'docs', 'tests', 'scripts', 'quality-v4'])
  const walk = (dir) => fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    if (skip.has(e.name)) return []
    const p = path.join(dir, e.name)
    return e.isDirectory() ? walk(p) : /\.(m?js|html|json|webmanifest)$/.test(e.name) ? [p] : []
  })
  for (const f of walk(root)) assert.ok(!/quality-v4|fach-quality-review/.test(fs.readFileSync(f, 'utf8')), f)
})

test('numbers and units agree between the three languages in every new text', () => {
  const rows = { replacementRows: data.replacementRows, draftRows: data.draftRows, alternativeRows: data.alternativeRows }
  for (const [name, list] of Object.entries(rows)) {
    const found = checks.check(list, { refs: data.allRefs, topics: data.topicIds, skills: data.skills, needFeedback: true }).warnings
    assert.deepEqual(found.filter((w) => /mismatch/.test(w.rule)), [], name)
  }
  for (const [id, e] of Object.entries(data.explanations))
    for (const v of [...e.byOption, e.learningPoint]) {
      assert.deepEqual(checks.numbers(v[0]), checks.numbers(v[2]), id + ': ' + v[0])
      assert.deepEqual(checks.numbers(v[0]), checks.numbers(v[1]), id + ': ' + v[1])
    }
})
