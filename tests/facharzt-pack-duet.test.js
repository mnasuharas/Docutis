const test = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')

const load = (file) => import('../fach/' + file + '.mjs')
const prefix = '-check-duet-'
const allocation = {
  mel: ['tx', 'red', 'clinical', 'dd', 'derm', 'dx'],
  ak: ['tx', 'path', 'clinical', 'class', 'derm'],
  scc: ['tx', 'red', 'stage', 'path', 'dx'],
  bcc: ['red', 'clinical', 'dd', 'class', 'histo'],
  acral: ['derm'],
  bowen: ['tx'],
  nevus: ['derm'],
  lm: ['dx'],
  sk: ['derm'],
  bx: ['dx'],
  blue: ['derm'],
  df: ['derm'],
  dfsp: ['tx'],
  flap: ['tx'],
  ka: ['dx'],
  ks: ['tx'],
  mcc: ['tx'],
  solar: ['derm'],
  paget: ['dx'],
  xp: ['path'],
  uv: ['class'],
  cryo: ['contra'],
  la: ['comp'],
}
const existing = ['mel', 'ak', 'scc', 'bcc']
const wanted = Object.entries(allocation).flatMap(([t, skills]) => skills.map((s) => t + '/' + s))
const key = (q) => q.topic + '/' + q.skill
const norm = (s) => s.toLowerCase().replace(/\s+/g, ' ').trim()

// The four modules that existed before the content packs. Later packs do not change these results.
async function setup() {
  const [pack, bank, extra, second, checks, oral, { prepare }, { topics }] = await Promise.all(
    ['pack-duet', 'bank', 'extra', 'second-checks', 'topic-checks', 'oral', 'engine', 'curriculum'].map(load),
  )
  const base = [...bank.items, ...extra.items, ...second.items, ...checks.items].map(prepare)
  const refs = { ...bank.sources, ...extra.sources, ...oral.sources }
  return { pack, base, refs, topics, prepare, added: pack.items.map(prepare), flagship: new Set(oral.scenarios.map((s) => s.topic)) }
}

test('Duet pack holds 80 items in the assigned topics and competencies', async () => {
  const { pack, topics } = await setup()
  const { labels } = await load('ui')
  assert.equal(pack.items.length, 80)
  assert.equal(wanted.length, 40)
  const count = new Map()
  for (const q of pack.items) count.set(key(q), (count.get(key(q)) || 0) + 1)
  assert.deepEqual([...count.keys()].sort(), [...wanted].sort())
  for (const [k, n] of count) assert.equal(n, 2, k)
  for (const q of pack.items) {
    assert.ok(topics.some((t) => t.id === q.topic), q.id)
    assert.equal(labels[q.skill]?.split('|').length, 3, q.id)
  }
})

test('Duet pack IDs are stable, unique and new to the bank', async () => {
  const { pack, base } = await setup()
  const { questions, cases } = await load('data')
  const ids = pack.items.map((q) => q.id)
  assert.equal(new Set(ids).size, ids.length)
  const old = new Set([...base, ...cases.flat()].map((q) => q.id))
  for (const q of pack.items) {
    assert.match(q.id, new RegExp('^' + q.topic + prefix + '[a-z0-9]+(-[a-z0-9]+)*$'))
    assert.ok(!old.has(q.id), q.id)
    // Holds before and after the pack is registered.
    assert.ok(questions.filter((x) => x.id === q.id).length <= 1, q.id)
  }
})

test('Duet pack follows the raw schema with complete translations and aligned keys', async () => {
  const { pack } = await setup()
  const { order, correct } = await load('session')
  const allowed = ['id', 'topic', 'skill', 'level', 'source', 'references', 'q', 'a', 'options', 'why', 'version', 'reviewStatus']
  for (const q of pack.items) {
    for (const k of Object.keys(q)) assert.ok(allowed.includes(k), q.id + ' ' + k)
    assert.ok([1, 2, 3].includes(q.level), q.id)
    assert.equal(q.version, 1)
    assert.equal(q.reviewStatus, 'clinician review required')
    assert.equal(q.options.length, 3, q.id)
    assert.deepEqual(q.a, q.options[0], q.id)
    for (const field of [q.q, q.a, q.why, ...q.options]) {
      assert.ok(Array.isArray(field) && field.length === 3, q.id)
      for (const s of field) {
        assert.ok(typeof s === 'string' && s.trim() === s && s.length, q.id)
        assert.doesNotMatch(s, /undefined|\bTODO\b|<\/?[a-z]+[ >]/i, q.id)
      }
    }
    for (let i = 0; i < 3; i++) {
      assert.equal(new Set(q.options.map((o) => norm(o[i]))).size, 3, q.id)
      assert.match(q.q[i], /\?$/, q.id)
      const sentences = q.why[i].split(/[.!?](?:\s|$)/).filter((s) => s.trim()).length
      assert.ok(sentences >= 1 && sentences <= 3, q.id)
    }
    assert.notEqual(q.q[0], q.q[1])
    assert.notEqual(q.q[1], q.q[2])
    const winners = order(q, 'run-1').filter((i) => correct(q, i))
    assert.deepEqual(winners.map((i) => q.options[i]), [q.a], q.id)
  }
})

test('Duet questions assess separate objectives and repeat no earlier prompt', async () => {
  const { pack, base } = await setup()
  for (let i = 0; i < 3; i++) {
    const prompts = pack.items.map((q) => norm(q.q[i]))
    assert.equal(new Set(prompts).size, prompts.length)
    const old = new Set(base.map((q) => norm(q.q[i])))
    for (const p of prompts) assert.ok(!old.has(p), p)
    const keys = pack.items.map((q) => key(q) + '|' + norm(q.a[i]))
    assert.equal(new Set(keys).size, keys.length)
  }
})

test('Duet answers never repeat the topic heading shown to the learner', async () => {
  const { pack, topics } = await setup()
  for (const q of pack.items) {
    const { name } = topics.find((t) => t.id === q.topic)
    for (let i = 0; i < 3; i++) assert.ok(!norm(q.a[i]).includes(norm(name[i])), q.id)
    if (q.skill !== 'dd') continue
    for (let i = 0; i < 3; i++) assert.ok(!norm(q.q[i]).includes(norm(q.a[i])), q.id)
  }
})

test('Duet answer length gives no consistent clue', async () => {
  const { pack } = await setup()
  for (let i = 0; i < 3; i++) {
    const longest = pack.items.filter((q) => q.a[i].length > Math.max(...q.options.slice(1).map((o) => o[i].length)))
    assert.ok(longest.length <= pack.items.length / 2, String(longest.length))
  }
})

test('Duet sources are dated, unambiguous and used', async () => {
  const { pack, refs } = await setup()
  const used = new Set()
  for (const [id, s] of Object.entries(pack.sources)) {
    assert.match(id, /^duet352[A-Z]\w*$/)
    assert.ok(!(id in refs), id)
    assert.deepEqual(Object.keys(s), ['title', 'url', 'date'])
    assert.ok(s.title.trim())
    assert.match(s.date, /^\d{4}(-\d\d-\d\d)?$/)
    assert.equal(new URL(s.url).protocol, 'https:')
  }
  for (const q of pack.items) {
    if (q.references) assert.equal(q.references[0], q.source, q.id)
    for (const id of q.references || [q.source]) {
      assert.ok(id in pack.sources || id in refs, q.id + ' ' + id)
      used.add(id)
    }
  }
  for (const id of Object.keys(pack.sources)) assert.ok(used.has(id), id)
})

test('Duet pack is static and free of images, lesion links and case records', () => {
  const text = fs.readFileSync(path.join(__dirname, '../fach/pack-duet.mjs'), 'utf8')
  assert.doesNotMatch(text, /^\s*import\b|\bimport\(|require\(/m)
  assert.doesNotMatch(text, /\b(lesion|image|caseId|annotation)\s*:/)
  assert.doesNotMatch(text, /\.(jpe?g|png|webp)\b/i)
})

test('Duet items stay drafts and are listed in the clinician review document', async () => {
  const { added } = await setup()
  const doc = fs.readFileSync(path.join(__dirname, '../docs/facharzt-engine/review-duet.md'), 'utf8')
  for (const q of added) {
    assert.equal(q.review, 'draft')
    assert.equal(q.reviewStatus, 'clinician review required')
    assert.ok(q.rev)
    assert.ok(doc.includes('`' + q.id + '`'), q.id)
  }
})

test('Duet pack closes exactly its assigned evidence gaps', async () => {
  const { base, added, topics, flagship } = await setup()
  const { contentGaps } = await import('../scripts/facharzt-content-gaps.mjs')
  const before = contentGaps(topics, base, flagship)
  const after = contentGaps(topics, [...base, ...added], flagship)
  const missing = (g) => g.totals.competencyMinimum + g.totals.pendingMinimum
  assert.equal(after.totals.trainable - before.totals.trainable, 19)
  assert.equal(after.totals.competencies - before.totals.competencies, 19)
  assert.equal(after.totals.competenciesAttainable - before.totals.competenciesAttainable, 40)
  assert.equal(missing(before) - missing(after), 80)
  for (const [topic, skills] of Object.entries(allocation)) {
    assert.equal(before.rows.find((t) => t.id === topic).items > 0, existing.includes(topic), topic)
    const row = after.rows.find((t) => t.id === topic)
    for (const s of skills) assert.ok(row.skills.find((x) => x.skill === s).secureAttainable, topic + '/' + s)
  }
})

test('Duet competencies reach secure evidence through the real learning engine', async () => {
  const { added, topics } = await setup()
  const { overview, day } = await load('engine')
  const start = Date.UTC(2026, 0, 5, 18)
  const events = [0, 7].flatMap((d) =>
    added.flatMap((q) => {
      const at = start + d * day
      const run = 's' + d
      return [
        { id: q.id, rev: q.rev, result: 'view', at, run },
        { id: q.id, rev: q.rev, result: 'right', at: at + 3000, run },
      ]
    }),
  )
  const skills = (list) =>
    overview(topics, added, list, start + 8 * day)
      .filter((t) => t.rows.length)
      .flatMap((t) => t.skills.map((s) => ({ topic: t.id, ...s })))
  assert.equal(skills(events).length, 40)
  for (const s of skills(events)) {
    assert.equal(s.masteryEligible, true, s.topic + '/' + s.skill)
    assert.equal(s.evidenceLevel, 'secure', s.topic + '/' + s.skill)
  }
  // One session is not enough, however many answers were correct.
  for (const s of skills(events.filter((e) => e.run === 's0'))) assert.notEqual(s.evidenceLevel, 'secure')
})
