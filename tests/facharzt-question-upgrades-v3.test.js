const { test, before } = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')

let questions, refs, cases, upgrades, sources, prepare, evidence, decode, order, correct, measure
const mandatory = [
  'mel-depth', 'mel-surface', 'mel-regional', 'mel-basin', 'bcc-margin',
  'bcc-residual', 'ana-site', 'acne-fever', 'vers-check-climate', 'club-check-angle',
]
before(async () => {
  const data = await import('../fach/data.mjs')
  const pack = await import('../fach/question-upgrades-v3.mjs')
  ;({ baselineQuestions: questions, baselineRefs: refs, cases } = data)
  ;({ upgrades, sources } = pack)
  ;({ prepare, evidence } = await import('../fach/engine.mjs'))
  ;({ decode } = await import('../fach/engine/storage.mjs'))
  ;({ order, correct } = await import('../fach/session.mjs'))
  const { contentGaps } = await import('../scripts/facharzt-content-gaps.mjs')
  const { topics } = await import('../fach/curriculum.mjs')
  const flagship = new Set(cases.map((steps) => steps[0].topic))
  measure = (rows) => contentGaps(topics, rows, flagship).totals
})

function triple(values, id) {
  assert.ok(Array.isArray(values), id)
  assert.equal(values.length, 3, id)
  for (const s of values) {
    assert.equal(typeof s, 'string', id)
    assert.ok(s.length && s === s.trim(), id)
    assert.doesNotMatch(s, /\b(?:TODO|undefined|FIXME)\b|<\/?[a-z]+[ >]/i, id)
  }
}
const norm = (s) => s.normalize('NFC').toLowerCase().replace(/\s+/g, ' ').trim()

// Test-only application. Reject the entire proposal if even one source revision drifted.
function apply(rows) {
  const lookup = new Map(rows.map((q) => [q.id, q]))
  for (const [id, change] of Object.entries(upgrades)) {
    if (lookup.get(id)?.rev !== change.originalRevision) throw Error('Revision conflict ' + id)
  }
  return rows.map((q) => Object.hasOwn(upgrades, q.id) ? prepare(upgrades[q.id].replacement) : q)
}

test('60 distinct proposals preserve identity, metadata and source revisions', () => {
  const original = new Map(questions.map((q) => [q.id, q]))
  const counts = new Map()
  assert.equal(Object.keys(upgrades).length, 60)
  for (const id of mandatory) assert.ok(Object.hasOwn(upgrades, id), id)
  for (const [id, change] of Object.entries(upgrades)) {
    const old = original.get(id)
    const q = change.replacement
    assert.ok(old?.options, id)
    assert.equal(old.rev, change.originalRevision, id)
    const { rev, review, q: prompt, why, a, options, source, references, version, reviewStatus, ...metadata } = old
    for (const [key, value] of Object.entries(metadata)) assert.deepEqual(q[key], value, id)
    assert.equal(q.version, version + 1, id)
    assert.equal(q.reviewStatus, 'clinician review required', id)
    assert.ok(['high', 'medium', 'standard'].includes(change.reviewPriority), id)
    assert.ok(!('review' in q || 'rev' in q), id)
    assert.equal(prepare(q).review, 'draft', id)
    assert.notEqual(prepare(q).rev, rev, id)
    counts.set(q.topic, (counts.get(q.topic) || 0) + 1)
  }
  assert.ok(counts.size >= 20)
  assert.ok(Math.max(...counts.values()) <= 6)
  const edited = questions.map((q) => q.id === 'mel-depth' ? { ...q, rev: 'later' } : q)
  assert.throws(() => apply(edited), /Revision conflict mel-depth/)
})

test('three languages, unique stems and one key with feedback indexed before shuffling', () => {
  const retained = questions.filter((q) => !Object.hasOwn(upgrades, q.id))
  const stems = [0, 1, 2].map((i) => new Set(retained.map((q) => norm(q.q[i]))))
  const explanations = new Set()
  for (const [id, { replacement: q, byOption, learningPoint }] of Object.entries(upgrades)) {
    assert.equal(q.options.length, 3, id)
    assert.equal(byOption.length, 3, id)
    for (const values of [q.q, q.a, q.why, learningPoint, ...q.options, ...byOption]) triple(values, id)
    for (const values of [q.q, q.why, learningPoint, ...byOption])
      assert.equal(new Set(values.map(norm)).size, 3, id)
    assert.deepEqual(q.a, q.options[0], id)
    for (let i = 0; i < 3; i++) {
      assert.ok(!stems[i].has(norm(q.q[i])), id)
      stems[i].add(norm(q.q[i]))
      assert.equal(new Set(q.options.map((o) => norm(o[i]))).size, 3, id)
      assert.equal(q.options.filter((o) => o[i] === q.a[i]).length, 1, id)
      assert.equal(new Set(byOption.map((r) => norm(r[i]))).size, 3, id)
      assert.ok(q.why[i].startsWith(byOption[0][i]), id)
      for (const r of byOption) {
        assert.ok(r[i].trim().length > 15, id)
        explanations.add(r[i])
      }
    }
    // The standalone rationale also contains the first contrast. This catches
    // swapped distractor feedback even though both translations remain valid.
    for (let i = 0; i < 3; i++) assert.ok(q.why[i].endsWith(byOption[1][i]), id)
    for (const run of ['exam-1', 'exam-2', 'daily-17']) {
      const permutation = order(q, run)
      assert.deepEqual(new Set(permutation), new Set([0, 1, 2]))
      assert.equal(permutation.filter((pick) => correct(q, pick)).length, 1)
      for (const pick of permutation) {
        assert.equal(correct(q, pick), pick === 0, id)
        for (let i = 0; i < 3; i++) {
          const displayed = q.options[pick][i]
          const raw = q.options.findIndex((option) => option[i] === displayed)
          assert.equal(byOption[raw][i], byOption[pick][i], id)
        }
      }
    }
  }
  assert.equal(explanations.size, 540)
})

test('all named references resolve and every proposal is in the physician review table', () => {
  const doc = fs.readFileSync(path.join(__dirname, '../docs/facharzt-engine/QUESTION_UPGRADES_V3.md'), 'utf8')
  const urls = new Set(Object.values(refs).map((s) => s.url))
  const used = new Set()
  for (const [key, record] of Object.entries(sources)) {
    assert.match(key, /^qaV3/)
    assert.ok(!Object.hasOwn(refs, key) && !urls.has(record.url), key)
    urls.add(record.url)
  }
  for (const [id, { replacement: q, reviewPriority }] of Object.entries(upgrades)) {
    assert.equal(q.references[0], q.source)
    assert.equal(new Set(q.references).size, q.references.length)
    const lines = doc.split('\n').filter((s) => s.startsWith('| ' + id + ' |'))
    assert.equal(lines.length, 1, id)
    assert.ok(lines[0].includes(reviewPriority), id)
    for (const k of q.references) {
      const s = sources[k] || refs[k]
      assert.ok(s?.title?.trim(), k)
      assert.equal(new URL(s.url).protocol, 'https:', k)
      assert.match(s.date, /^\d{4}(-\d\d-\d\d)?$/, k)
      assert.ok(doc.includes(s.url) && lines[0].includes(k), k)
      used.add(k)
    }
  }
  for (const k of Object.keys(sources)) assert.ok(used.has(k), k)
})

test('isolated replacement preserves coverage and archives only superseded attempts', () => {
  const original = structuredClone(questions)
  const updated = apply(structuredClone(original))
  const totals = measure(updated)
  assert.deepEqual(totals, measure(original))
  assert.equal(updated.length, 607)
  assert.equal(updated.filter((q) => q.options).length, 494)
  assert.equal(totals.trainable, 125)
  assert.equal(totals.competenciesAttainable, 247)
  const bank = new Map(updated.map((q) => [q.id, q]))
  assert.equal(bank.size, original.length)
  const now = Date.UTC(2026, 11, 29)
  const events = []
  for (const old of original) {
    const q = bank.get(old.id)
    const changed = Object.hasOwn(upgrades, old.id)
    if (!changed) assert.deepEqual(q, old)
    if (!old.options) continue
    const e = { id: old.id, rev: old.rev, at: now - 1000, run: 'test-' + events.length, result: 'right' }
    events.push(e)
    const state = evidence(q, [e], now)
    assert.equal(state.wins, changed ? 0 : 1, old.id)
    assert.equal(state.previousRevisionAttempts, changed ? 1 : 0, old.id)
    if (changed) assert.equal(evidence(q, [{ ...e, rev: q.rev }], now).wins, 1, old.id)
  }
  const { value, archive } = decode(JSON.stringify({ version: 2, events }), bank, false, now)
  assert.deepEqual(new Set(archive.map((e) => e.id)), new Set(Object.keys(upgrades)))
  assert.equal(value.events.length, 494 - 60)
  assert.deepEqual(questions, original)
})
