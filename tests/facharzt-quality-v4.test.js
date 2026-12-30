const { test, before } = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const root = path.join(__dirname, '..')
const doc = (name) => fs.readFileSync(path.join(root, 'docs/facharzt-quality-v4', name), 'utf8')
let checks, data, session, engine
before(async () => {
  checks = await import('../scripts/facharzt-quality-v4/checks.mjs')
  data = await import('../scripts/facharzt-quality-v4/load.mjs')
  session = await import('../fach/session.mjs')
  engine = await import('../fach/engine.mjs')
})
const strict = () => ({ refs: data.allRefs, topics: data.topicIds, skills: data.skills, needFeedback: true })

test('replacements fit the exact live revisions and keep identity', () => {
  assert.deepEqual(checks.compatibility(data.upgrades, data.live), [])
  const [id, first] = Object.entries(data.upgrades)[0]
  const drifted = data.live.map((q) => (q.id === id ? { ...q, rev: 'later' } : q))
  assert.deepEqual(checks.compatibility({ [id]: first }, drifted).map((f) => f.rule), ['stale-revision'])
})

test('no replacement competes with a question that was already upgraded', () => {
  for (const q of data.live) if (q.byOption) assert.ok(!data.upgrades[q.id], q.id)
})

test('explanation sets fit live revisions and do not overlap with rewrites', () => {
  assert.deepEqual(checks.staleExplanations(data.explanations, data.live), [])
  assert.deepEqual(checks.check(data.explanationRows, { ...strict(), keyAnywhere: true }).failures, [])
  assert.equal(data.explanationRows.length, Object.keys(data.explanations).length)
  for (const id of Object.keys(data.explanations)) assert.ok(!data.upgrades[id], id)
  for (const q of data.explanationRows)
    for (const run of ['exam-1', 'daily-17']) assert.ok(checks.shuffledFeedback(q, q.byOption, session.order, run), q.id)
})

test('replacements and drafts have no deterministic failures', () => {
  assert.deepEqual(checks.check(data.replacementRows, strict()).failures, [])
  assert.deepEqual(checks.check(data.draftRows, strict()).failures, [])
  assert.deepEqual(checks.check(data.merged, { topics: data.topicIds, skills: data.skills, keyAnywhere: true }).failures, [])
})

test('every proposal carries feedback, learning point, pitfall and draft status', () => {
  const triple = (v, id) => {
    assert.equal(v?.length, 3, id)
    for (const s of v) assert.ok(s.trim() === s && s.length > 15, `${id}: ${s}`)
  }
  for (const [id, u] of Object.entries(data.upgrades)) {
    for (const v of [u.learningPoint, u.pitfall, ...u.byOption]) triple(v, id)
    for (let i = 0; i < 3; i++) {
      assert.ok(u.replacement.why[i].startsWith(u.byOption[0][i]), id)
      assert.ok(u.replacement.why[i].endsWith(u.byOption[1][i]), id)
    }
    assert.equal(engine.prepare(u.replacement).review, 'draft', id)
    assert.ok(['preserved', 'refocused'].includes(u.keyRelation), id)
    assert.ok(u.estimatedDifficulty > 0 && u.estimatedDifficulty < 1, id)
  }
  const live = new Set(data.live.map((q) => q.id))
  for (const d of data.drafts) {
    for (const v of [d.learningPoint, d.pitfall, ...d.feedback]) triple(v, d.id)
    assert.ok(!live.has(d.id), d.id)
    assert.equal(d.reviewStatus, 'clinician review required', d.id)
  }
})

test('feedback follows the option after shuffling', () => {
  for (const q of [...data.replacementRows, ...data.draftRows])
    for (const run of ['exam-1', 'exam-2', 'daily-17']) assert.ok(checks.shuffledFeedback(q, q.byOption, session.order, run), q.id)
  const q = data.replacementRows[0]
  const swapped = (row, run) => session.order(row, run).slice().reverse()
  assert.ok(checks.shuffledFeedback(q, q.byOption, swapped, 'x'))
})

test('new source keys are used, unique and do not repeat registered addresses', () => {
  const used = new Set([...data.replacementRows, ...data.draftRows].flatMap((q) => q.references))
  const known = new Set(Object.entries(data.allRefs).filter(([k]) => !data.sources[k]).map(([, r]) => r.url.replace(/\/$/, '')))
  for (const [k, s] of Object.entries(data.sources)) {
    assert.match(k, /^qv4/)
    assert.ok(used.has(k), k)
    assert.ok(!known.has(s.url.replace(/\/$/, '')), k)
  }
})

test('the checks detect each planted defect', () => {
  const good = data.replacementRows[0]
  const run = (q) => checks.check([].concat(q), strict())
  const rules = (q, kind = 'failures') => run(q)[kind].map((f) => f.rule)
  assert.deepEqual(rules(good), [])
  assert.ok(rules([good, good]).includes('duplicate-id'))
  assert.ok(rules({ ...good, q: [good.q[0], '', good.q[2]] }).includes('missing-translation'))
  assert.ok(rules({ ...good, a: ['x', 'y', 'z'] }).includes('invalid-answer-index'))
  assert.ok(rules({ ...good, options: [good.options[1], good.options[0], good.options[2]] }).includes('key-not-first'))
  assert.ok(rules({ ...good, byOption: good.byOption.slice(1) }).includes('missing-option-explanation'))
  assert.ok(rules({ ...good, references: ['nowhere'] }).includes('invalid-reference'))
  assert.ok(rules({ ...good, topic: 'nowhere' }).includes('missing-topic'))
  assert.ok(rules({ ...good, skill: 'nowhere' }).includes('missing-competency'))
  assert.ok(rules({ ...good, q: [good.q[0] + ' 987', good.q[1], good.q[2]] }, 'warnings').includes('number-mismatch'))
  assert.ok(rules({ ...good, q: [good.q[0] + ' 5 mg', good.q[1] + ' 5 ml', good.q[2] + ' 5 mg'] }, 'warnings').includes('unit-mismatch'))
  assert.ok(rules([good, { ...good, id: 'other', q: good.q.map((s) => s + ' ') }], 'warnings').includes('near-duplicate'))
  assert.ok(rules({ ...good, options: [good.options[0].map((s) => s.repeat(9)), ...good.options.slice(1)], a: good.options[0].map((s) => s.repeat(9)) }, 'warnings').includes('long-key'))
  assert.deepEqual(checks.numbers('0,5 und 20 %'), checks.numbers('%20 ve 0.5'))
  assert.deepEqual(checks.unitList('5 mg, 20 %'), checks.unitList('%20, 5 mg'))
})

test('inventory covers every live objective question once and keeps proposals apart', () => {
  const inv = JSON.parse(doc('inventory.json'))
  assert.deepEqual(inv.questions.map((q) => q.id).sort(), data.live.map((q) => q.id).sort())
  const proposals = new Set(Object.keys(data.upgrades))
  for (const q of inv.questions) {
    const live = data.live.find((r) => r.id === q.id)
    assert.equal(q.revision, live.rev, q.id)
    assert.equal(q.proposal ? q.proposal.id : null, proposals.has(q.id) ? q.id : null, q.id)
    const s = q.score
    assert.equal(s.total, s.accuracy + s.reasoning + s.distractors + s.explanation + s.unambiguity + s.language, q.id)
  }
  assert.equal(inv.summary.liveObjective, data.live.length)
})

test('ledger, review queue and checkpoint name every proposal and draft', () => {
  const ledger = JSON.parse(doc('verification-ledger.json'))
  const queue = doc('CLINICIAN_REVIEW_QUEUE.md')
  const checkpoint = doc('CHECKPOINT.md')
  const ids = [...Object.keys(data.upgrades), ...data.drafts.map((d) => d.id)]
  assert.deepEqual(ledger.claims.map((c) => c.id).sort(), ids.sort())
  const sources = new Set(ledger.sources.map((s) => s.key))
  for (const c of ledger.claims) {
    assert.ok(['passage', 'partial'].includes(c.status), c.id)
    for (const k of c.sources) assert.ok(sources.has(k), k)
    assert.ok(queue.includes('`' + c.id + '`'), c.id)
    assert.ok(checkpoint.includes(c.id), c.id)
  }
})

test('nothing in production loads the proposals', () => {
  for (const f of ['fach/data.mjs', 'fach/app.mjs', 'fach/index.html', 'sw.js', 'index.html']) {
    const p = path.join(root, f)
    if (fs.existsSync(p)) assert.ok(!fs.readFileSync(p, 'utf8').includes('quality-v4'), f)
  }
})
