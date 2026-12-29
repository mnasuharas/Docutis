const { test, before } = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')

const allocation = {
  syph: 'red2 follow2 comp2 clinical2',
  onych: 'tx2 red2 counsel2 histo2 path2',
  scab: 'counsel1 dd1 clinical1',
  var: 'morph2 dd2',
  tinea: 'dd1 dx1',
  ped: 'dd1 class1',
  imp: 'counsel2 path2',
  meas: 'dx2',
  zoster: 'red2 comp2',
  lyme: 'comp2',
  scar: 'dx2',
  erythr: 'dd1 dx1',
  aa: 'dd1 class1',
  aga: 'dd1 clinical1',
  te: 'dd1 path1',
  ana: 'red2 contra2 dx2 dd2',
}
const activated = {
  ct: 'dx', ery: 'clinical', gc: 'dx', hiv: 'dd', hpv: 'dx',
  hsv: 'dx', eh: 'red', nf: 'red', koh: 'dx', moll: 'clinical',
}
const expected = new Map()
for (const [topic, skills] of Object.entries(allocation))
  for (const slot of skills.split(' '))
    expected.set(topic + '/' + slot.slice(0, -1), Number(slot.at(-1)))
for (const [topic, skill] of Object.entries(activated)) expected.set(topic + '/' + skill, 2)

let items, sources, topics, prepare, gaps, baseline, refs, cases, labels, registered
before(async () => {
  const load = (name) => import('../fach/' + name + '.mjs')
  const pack = await load('pack-gpt')
  items = pack.items
  sources = pack.sources
  topics = (await load('curriculum')).topics
  labels = (await load('ui')).labels
  prepare = (await load('engine')).prepare
  const data = await load('data')
  cases = data.cases
  registered = data.questions
  // Isolate the original four banks even when data.mjs registers this or other packs.
  const banks = await Promise.all(['bank', 'extra', 'second-checks', 'topic-checks'].map(load))
  baseline = banks.flatMap((m) => m.items).map(prepare)
  refs = Object.assign({}, ...banks.map((m) => m.sources), (await load('oral')).sources)
  const { contentGaps } = await import('../scripts/facharzt-content-gaps.mjs')
  const flagship = new Set(cases.map((steps) => steps[0].topic))
  gaps = (rows) => contentGaps(topics, rows, flagship)
})

const norm = (s) => s.normalize('NFC').trim().toLowerCase().replace(/\s+/g, ' ')
function unique(set, value, id) {
  assert.ok(!set.has(value), id + ' duplicates ' + value)
  set.add(value)
}

test('GPT pack has the exact 79 slots and distinct IDs, including after registration', () => {
  assert.equal(items.length, 79)
  const ids = new Set([...baseline, ...cases.flat()].map((q) => q.id))
  const actual = new Map()
  for (const row of items) {
    const { id, topic, skill } = row
    assert.ok(topics.some((t) => t.id === topic), id)
    assert.ok(Object.hasOwn(labels, skill), id)
    assert.match(id, new RegExp('^' + topic + '-check-gpt-[a-z0-9]+(?:-[a-z0-9]+)*$'))
    unique(ids, id, id)
    const matches = registered.filter((q) => q.id === id)
    assert.ok(matches.length <= 1, id)
    if (matches.length) assert.deepEqual(matches[0], prepare(row))
    const slot = topic + '/' + skill
    actual.set(slot, (actual.get(slot) || 0) + 1)
    assert.ok([1, 2, 3].includes(row.level))
    assert.equal(row.version, 1)
    assert.equal(row.reviewStatus, 'clinician review required')
    assert.equal(prepare(row).review, 'draft')
    assert.ok(!row.lesion && !row.oral, id)
  }
  assert.deepEqual(actual, expected)
})

test('trilingual stems, rationales, answer keys and distinct choices', () => {
  for (const q of items) {
    assert.equal(q.options.length, 3, q.id)
    assert.deepEqual(q.a, q.options[0], q.id)
    for (const values of [q.q, q.a, q.why, ...q.options]) {
      assert.equal(values.length, 3, q.id)
      for (const value of values) {
        assert.equal(typeof value, 'string')
        assert.ok(value.trim(), q.id)
        assert.doesNotMatch(value, /undefined|\bTODO\b|<\/?[a-z]+[ >]/i)
      }
    }
    for (const values of [q.q, q.why]) assert.equal(new Set(values.map(norm)).size, 3, q.id)
  }
  for (let i = 0; i < 3; i++) {
    const stems = new Set(baseline.map((q) => norm(q.q[i])))
    const reasons = new Set()
    for (const q of items) {
      unique(stems, norm(q.q[i]), q.id)
      unique(reasons, norm(q.why[i]), q.id)
      assert.equal(new Set(q.options.map((v) => norm(v[i]))).size, 3, q.id)
    }
  }
})

test('dated sources resolve and the physician queue names a distinct learning point per item', () => {
  const doc = fs.readFileSync(path.join(__dirname, '../docs/facharzt-engine/review-gpt.md'), 'utf8')
  const rows = doc.split('\n').filter((s) => s.startsWith('| ') && s.includes('-check-gpt-'))
    .map((s) => s.split('|').slice(1, -1).map((v) => v.trim()))
  assert.equal(rows.length, items.length)
  const points = new Set()
  const used = new Set()
  for (const q of items) {
    const keys = q.references || [q.source]
    assert.equal(keys[0], q.source)
    assert.equal(new Set(keys).size, keys.length)
    const row = rows.find(([id]) => id === q.id)
    assert.deepEqual(row.slice(1, 3), [q.topic, q.skill])
    assert.ok(row.every(Boolean))
    unique(points, norm(row[3]), q.id)
    assert.deepEqual(row[4].split(', '), keys)
    assert.match(row[7], /^P[12]$/)
    for (const key of keys) {
      const source = sources[key] || refs[key]
      assert.ok(source?.title.trim(), key)
      assert.match(source.date, /^\d{4}(-\d\d-\d\d)?$/)
      assert.equal(new URL(source.url).protocol, 'https:')
      assert.ok(doc.includes(source.url), key)
      used.add(key)
    }
  }
  for (const key of Object.keys(sources)) {
    assert.match(key, /^gpt352/)
    assert.ok(!Object.hasOwn(refs, key) && used.has(key), key)
  }
})

test('isolated engine coverage reaches sufficient evidence for all 47 skills', () => {
  const before = gaps(baseline)
  const combined = [...baseline, ...items.map(prepare)]
  const after = gaps(combined)
  for (const [slot, count] of expected) {
    const [topic, skill] = slot.split('/')
    const prior = before.rows.find((t) => t.id === topic)
    if (Object.hasOwn(activated, topic)) assert.equal(prior.items, 0, topic)
    else assert.equal(prior.skills.find((s) => s.skill === skill).needed, count, slot)
    const current = after.rows.find((t) => t.id === topic)
    const evidence = current.skills.find((s) => s.skill === skill)
    assert.ok(evidence.secureAttainable && evidence.objectiveIdentities >= 2, slot)
    if (Object.hasOwn(activated, topic)) {
      assert.equal(current.skills.length, 1)
      assert.equal(current.objectiveIdentities, 2)
    }
  }
  const a = before.totals
  const b = after.totals
  const deficit = (t) => t.competencyMinimum + t.pendingMinimum
  assert.equal(combined.filter((q) => q.options).length - baseline.filter((q) => q.options).length, 79)
  assert.equal(b.trainable - a.trainable, 10)
  assert.equal(b.competencies - a.competencies, 10)
  assert.equal(b.competenciesAttainable - a.competenciesAttainable, 47)
  assert.equal(deficit(a) - deficit(b), 79)
})
