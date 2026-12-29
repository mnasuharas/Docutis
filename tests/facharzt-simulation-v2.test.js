const { test, before } = require('node:test')
const assert = require('node:assert/strict')
const { createHash } = require('node:crypto')
const fs = require('node:fs')
const path = require('node:path')
let audit, old, engine, gaps, data, topics
before(async () => {
  audit = await import('../scripts/facharzt-engine-audit.mjs')
  old = await import('../scripts/facharzt-engine-baseline.mjs')
  gaps = await import('../scripts/facharzt-content-gaps.mjs')
  engine = await import('../fach/engine.mjs')
  data = await import('../fach/data.mjs')
  topics = (await import('../fach/curriculum.mjs')).topics
})
// Statements about rules, not about the current number of questions, so the bank can grow.
test('the comparison engine is the unmodified original from cf8097e', () => {
  const file = fs.readFileSync(path.join(__dirname, '../scripts/facharzt-engine-baseline.mjs'))
  const hash = createHash('sha1').update(`blob ${file.length}\0`).update(file).digest('hex')
  assert.equal(hash, '17e4e57a825c9472a54a0c168f8d43b31e920fbe')
})
test('structural ceiling is reproduced and never raised above what the bank supports', () => {
  const before = audit.ceiling(old), after = audit.ceiling(engine)
  assert.equal(after.solidTopics, before.solidTopics)
  assert.equal(after.solidSkills, before.solidSkills)
  const view = engine.overview(topics, data.questions, [], audit.start)
  const eligible = view.flatMap((t) => t.skills).filter((s) => s.masteryEligible).length
  assert.equal(after.sufficientSkills, eligible)
  assert.equal(Object.values(after.evidence).reduce((a, b) => a + b, 0), view.flatMap((t) => t.skills).length)
})
test('twenty reproducible learner profiles keep their educational limits', () => {
  const sims = audit.simulate()
  assert.equal(sims.length, 20)
  assert.deepEqual(audit.simulate(), sims)
  const at = (n) => sims[n - 1].after
  for (const n of [1, 2, 3, 4, 5, 6, 7, 8, 10, 19]) assert.equal(at(n).sufficientTopics, 0, 'profile ' + n)
  for (const s of sims) assert.ok(s.after.solidTopics <= s.before.solidTopics, s.name)
  for (const n of [1, 2, 3, 4, 7, 9, 10, 13, 14, 15, 17]) assert.equal(at(n).weakSkills, 0, 'profile ' + n)
  assert.equal(at(6).repeatedErrors, 0)
  assert.equal(at(8).gapSkills, sims[4].after.gapSkills)
  assert.equal(at(13).sufficientTopics, at(9).sufficientTopics)
  assert.equal(at(14).sufficientTopics, at(9).sufficientTopics)
  assert.equal(at(17).practisedTopics, at(9).practisedTopics)
  assert.ok(at(12).weakSkills > 0 && at(12).sufficientSkills > 0)
})
test('engine-led study reaches new subjects and leaves no review waiting for ever', () => {
  const options = { days: 120, size: 15 }
  const run = audit.journey(engine, options)
  assert.deepEqual(audit.journey(engine, options), run)
  assert.ok(run.allSeen)
  assert.ok(run.worstOverdue <= 30)
  assert.equal(run.sameDayRepeats, 0)
})
test('gap totals agree with the engine and shrink when questions are added', () => {
  const flagship = new Set(data.cases.map((c) => c[0].topic))
  const g = gaps.contentGaps(topics, data.questions, flagship)
  const total = (list) => list.reduce((n, b) => n + b.needed, 0)
  assert.equal(total(g.backlog), g.totals.competencyMinimum + g.totals.pendingMinimum)
  assert.equal(g.totals.competenciesAttainable, audit.ceiling(engine).sufficientSkills)
  const gap = g.backlog.find((b) => b.skill)
  const extra = Array.from({ length: gap.needed }, (_, i) => audit.placeholder(gap.topic, gap.skill, i))
  const next = gaps.contentGaps(topics, [...data.questions, ...extra], flagship)
  assert.equal(next.totals.competencyMinimum, g.totals.competencyMinimum - gap.needed)
  assert.equal(next.totals.competenciesAttainable, g.totals.competenciesAttainable + 1)
  assert.match(gaps.gapReport(g), /Minimum for all current gaps/)
})
test('stored progress from the original engine is read without loss', () => {
  const log = new audit.Log()
  log.round(data.questions, audit.start, 'right')
  const raw = JSON.stringify({ version: 2, events: log.events, session: null })
  assert.deepEqual(engine.parse(raw, data.bank), old.parse(raw, data.bank))
  assert.deepEqual(old.parse(JSON.stringify({ ...JSON.parse(raw), archive: [] }), data.bank).events, log.events)
})
test('large logs are aggregated without rescanning them per question', () => {
  const { bank, log, now } = audit.synthetic(5000, 50000)
  const reads = { n: 0 }
  const counted = log.map((e) => ({ ...e, get id() { reads.n++; return e.id } }))
  engine.overview(topics, bank, counted, now)
  assert.ok(reads.n <= log.length * 4, String(reads.n))
})
