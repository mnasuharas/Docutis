const test = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')

const load = (file) => import('../fach/' + file + '.mjs')
const assigned = 'dfsp mcc ctcl paget zoster ery lyme scab gc hiv sjs eh nf mmp dm ssc lcv angio ulcer pg'.split(' ')
const original = 'mel bcc scc ak pso ad hs bp pv drug syph ana onych le acne'.split(' ')
const single = ['q', 'a', 'extra', 'pitfall', 'hint', 'followUp', 'followUpAnswer']
const stepKeys = [...single, 'update', 'expected', 'critical', 'references'].sort()
const caseKeys = ['id', 'topic', 'source', 'references', 'review', 'version', 'intro', 'steps'].sort()
const norm = (s) => s.toLocaleLowerCase('de').replace(/[^\p{L}\p{N}]+/gu, ' ').trim()
const read = (file) => fs.readFileSync(path.join(__dirname, '..', file), 'utf8')

async function setup() {
  const [v3, oral, { topics }] = await Promise.all(['oral-board-v3', 'oral', 'curriculum'].map(load))
  // Published source banks. Read directly, so the result is the same before and after registration.
  const banks = await Promise.all(['bank', 'extra', 'oral', 'pack-ag', 'pack-cc', 'pack-duet', 'pack-gpt'].map(load))
  const stages = v3.scenarios.flatMap((c) => c.steps.map((s, i) => ({ ...s, topic: c.topic, at: c.id + '-' + (i + 1) })))
  return { v3, oral, topics, stages, known: Object.assign({}, ...banks.map((b) => b.sources)) }
}

function triple(value, at) {
  assert.ok(Array.isArray(value) && value.length === 3, at)
  for (const s of value) {
    assert.equal(typeof s, 'string', at)
    assert.ok(s.length && s === s.trim(), at + ' empty or padded')
    assert.doesNotMatch(s, /undefined|\b(TODO|TBD|FIXME|XXX|lorem|ipsum|placeholder|Platzhalter)\b|\[\.\.\.\]|<\/?[a-z]+[ >]|\|/i, at)
    assert.doesNotMatch(s, / {2}|\s[,.;?]/, at)
  }
  assert.ok(new Set(value.map(norm)).size >= 2, at + ' untranslated')
}

test('Oral board v3 has exactly the 20 assigned topics with five stages each', async () => {
  const { v3, topics, stages } = await setup()
  assert.deepEqual(Object.keys(v3).sort(), ['scenarios', 'sources'])
  assert.equal(v3.scenarios.length, 20)
  assert.equal(stages.length, 100)
  assert.deepEqual(v3.scenarios.map((c) => c.topic), assigned)
  for (const c of v3.scenarios) {
    assert.equal(c.steps.length, 5, c.id)
    assert.ok(topics.some((t) => t.id === c.topic), c.id)
  }
})

test('Oral board v3 does not collide with the original 15 cases', async () => {
  const { v3, oral } = await setup()
  assert.deepEqual(oral.scenarios.map((c) => c.topic).sort(), [...original].sort())
  const topics = new Set(oral.scenarios.map((c) => c.topic))
  const ids = new Set(oral.scenarios.map((c) => c.id))
  const texts = new Set(oral.scenarios.flatMap((c) => [c.intro, ...c.steps.map((s) => s.q)].flat()).map(norm))
  for (const c of v3.scenarios) {
    assert.ok(!topics.has(c.topic), c.id)
    assert.ok(!ids.has(c.id), c.id)
    for (const s of [c.intro, ...c.steps.map((x) => x.q)].flat()) assert.ok(!texts.has(norm(s)), s)
  }
})

test('Oral board v3 IDs are stable and unique, and every case is an unreviewed draft', async () => {
  const { v3, stages } = await setup()
  assert.equal(new Set(v3.scenarios.map((c) => c.id)).size, 20)
  assert.equal(new Set(stages.map((s) => s.at)).size, 100)
  for (const c of v3.scenarios) {
    assert.deepEqual(Object.keys(c).sort(), caseKeys, c.id)
    assert.equal(c.id, 'oral-v3-' + c.topic)
    assert.equal(c.review, 'clinician review required')
    assert.equal(c.version, 1)
  }
})

test('Oral board v3 is complete in German, Turkish and English', async () => {
  const { v3, stages } = await setup()
  for (const c of v3.scenarios) triple(c.intro, c.id)
  for (const s of stages) {
    const { topic, at, ...step } = s
    assert.deepEqual(Object.keys(step).sort(), stepKeys, at)
    for (const k of single) triple(s[k], at + ' ' + k)
    if (s.critical !== null) triple(s.critical, at + ' critical')
    assert.ok(s.expected.length >= 2 && s.expected.length <= 4, at)
    for (const e of s.expected) triple(e, at + ' expected')
    // An update is either complete in all languages or empty in all languages.
    assert.equal(s.update.length, 3, at)
    if (s.update.some((x) => x !== '')) triple(s.update, at + ' update')
    for (let i = 0; i < 3; i++) {
      assert.equal(new Set(s.expected.map((e) => norm(e[i]))).size, s.expected.length, at)
      assert.match(s.followUp[i], /\?$/, at)
      // Existing rendering shows q without update, so every prompt has to work on its own.
      assert.match(s.q[i], /[?.]$/, at)
    }
  }
  for (const c of v3.scenarios) {
    assert.deepEqual(c.steps[0].update, ['', '', ''], c.id)
    assert.ok(c.steps.filter((s) => s.update[0]).length >= 2, c.id + ' evolves')
  }
})

test('Oral board v3 repeats no stage, answer, follow-up or learning point', async () => {
  const { v3, stages } = await setup()
  for (let i = 0; i < 3; i++) {
    for (const k of [...single, 'critical']) {
      const all = stages.filter((s) => s[k]).map((s) => norm(s[k][i]))
      assert.equal(new Set(all).size, all.length, k + ' ' + i)
    }
    // The set of expected elements is the learning point of a stage.
    const points = stages.map((s) => s.expected.map((e) => norm(e[i])).sort().join('|'))
    assert.equal(new Set(points).size, points.length)
    assert.equal(new Set(v3.scenarios.map((c) => norm(c.intro[i]))).size, 20)
  }
  // Near copies: prompt and answer of two stages may share only few of their longer words.
  const bags = stages.map((s) => new Set(norm(s.q[0] + ' ' + s.a[0]).split(' ').filter((w) => w.length > 5)))
  for (let a = 0; a < bags.length; a++)
    for (let b = a + 1; b < bags.length; b++) {
      const shared = [...bags[a]].filter((w) => bags[b].has(w)).length
      assert.ok(shared / Math.min(bags[a].size, bags[b].size) < 0.6, stages[a].at + ' ' + stages[b].at)
    }
})

test('Oral board v3 openings do not give the diagnosis away', async () => {
  const { v3, topics } = await setup()
  const leak = {
    dfsp: /dermatofibro|dfsp/i, mcc: /merkel/i, ctcl: /mycosis|mikozis|lymphom|lenfoma|s[ée]zary/i, paget: /paget/i,
    zoster: /zoster|zona|gürtelrose|shingles/i, ery: /erysipel|erizipel/i, lyme: /lyme|borrel|erythema migrans|eritema migrans/i,
    scab: /skabies|scabies|uyuz|krätze|milbe|mite\b/i, gc: /gonor|gonokok|gonococ|tripper/i, hiv: /\bhiv\b|aids/i,
    sjs: /stevens|nekroly|necroly|nekroliz/i, eh: /herpeti|herpes/i, nf: /fas[zc]i|fasiit/i, mmp: /pemphigoid|pemfigoid/i,
    dm: /dermatomyo|dermatomiyo/i, ssc: /sklero|sclero|skleroz/i, lcv: /vas[ck]ulit|vaskülit/i,
    angio: /angioödem|anjiyoödem|angioedema|c1/i, ulcer: /venös|venöz|venous/i, pg: /pyoderma|piyoderma/i,
  }
  assert.deepEqual(Object.keys(leak), assigned)
  for (const c of v3.scenarios) {
    const { name } = topics.find((t) => t.id === c.topic)
    for (let i = 0; i < 3; i++) {
      for (const text of [c.intro[i], c.steps[0].hint[i]]) {
        assert.doesNotMatch(text, leak[c.topic], c.id)
        assert.ok(!norm(text).includes(norm(name[i])), c.id)
      }
      // The HIV case asks for the unifying cause, so its first prompt must not name it either.
      assert.doesNotMatch(c.steps[0].q[i], leak[c.topic], c.id + ' first prompt')
    }
  }
})

test('Oral board v3 hints stay short and never contain an expected element', async () => {
  const { stages } = await setup()
  for (const s of stages)
    for (let i = 0; i < 3; i++) {
      const hint = norm(s.hint[i])
      assert.ok(hint.split(' ').length <= 25, s.at)
      assert.ok(s.hint[i].length < s.a[i].length, s.at)
      for (const e of s.expected) assert.ok(!hint.includes(norm(e[i])), s.at + ' ' + e[i])
    }
})

test('Oral board v3 answers stay speakable', async () => {
  const { stages } = await setup()
  for (const s of stages)
    for (let i = 0; i < 3; i++) {
      assert.ok(s.a[i].split(/\s+/).length <= 60, s.at)
      assert.ok(s.followUpAnswer[i].split(/\s+/).length <= 45, s.at)
    }
})

test('Oral board v3 emergencies carry a critical safety omission from the first stage', async () => {
  const { v3 } = await setup()
  for (const topic of ['zoster', 'ery', 'sjs', 'eh', 'nf', 'lcv', 'angio', 'pg'])
    assert.ok(v3.scenarios.find((c) => c.topic === topic).steps[0].critical, topic)
})

test('Oral board v3 sources are new, dated, used and resolvable', async () => {
  const { v3, stages, known } = await setup()
  const used = new Set()
  for (const [id, s] of Object.entries(v3.sources)) {
    assert.match(id, /^oralV3[A-Z]\w*$/)
    assert.ok(!(id in known), id)
    assert.deepEqual(Object.keys(s), ['title', 'url', 'date'])
    assert.ok(s.title.trim())
    assert.match(s.date, /^\d{4}(-\d\d-\d\d)?$/)
    assert.equal(new URL(s.url).protocol, 'https:')
  }
  const urls = Object.values(v3.sources).map((s) => s.url)
  assert.equal(new Set(urls).size, urls.length)
  const old = new Set(Object.values(known).map((s) => s.url))
  for (const u of urls) assert.ok(!old.has(u), 'reuse the existing ID for ' + u)
  for (const c of v3.scenarios) {
    assert.equal(c.references[0], c.source, c.id)
    assert.ok(c.references.length >= 2, c.id + ' needs an independent second source')
    assert.equal(new Set(c.references).size, c.references.length, c.id)
    for (const id of c.references) {
      assert.ok(id in v3.sources || id in known, c.id + ' ' + id)
      used.add(id)
    }
    const cited = new Set(c.steps.flatMap((s) => s.references))
    for (const id of c.references) assert.ok(cited.has(id), c.id + ' never cites ' + id)
  }
  for (const s of stages) {
    assert.ok(s.references.length, s.at)
    const parent = v3.scenarios.find((c) => c.topic === s.topic)
    for (const id of s.references) assert.ok(parent.references.includes(id), s.at + ' ' + id)
  }
  for (const id of Object.keys(v3.sources)) assert.ok(used.has(id), id)
})

test('Oral board v3 is static content without images, case records or services', () => {
  const text = read('fach/oral-board-v3.mjs')
  assert.doesNotMatch(text, /^\s*import\b|\bimport\(|require\(|\bfetch\(|globalThis|window\./m)
  assert.doesNotMatch(text, /=>|\bfunction\s*\w*\(/)
  assert.doesNotMatch(text, /\b(lesion|image|imageId|caseId|annotation)\s*:/)
  assert.doesNotMatch(text, /\.(jpe?g|png|webp)\b/i)
  assert.doesNotMatch(text, /clinician[- ](approved|verified)|ärztlich geprüft|hekim onaylı/i)
})

test('Oral board v3 works with the existing case mapping and learning engine revision', async () => {
  const { v3 } = await setup()
  const { prepare } = await load('engine')
  // Same mapping as the original cases in data.mjs.
  const cases = v3.scenarios.map((s) =>
    s.steps.map((step, i) =>
      prepare({ id: s.id + '-' + (i + 1), topic: s.topic, skill: 'oral', oral: true, intro: s.intro, references: s.references, source: s.source, ...step }),
    ),
  )
  for (const q of cases.flat()) {
    assert.match(q.id, /^oral-v3-[a-z]+-[1-5]$/)
    assert.equal(q.review, 'draft')
    assert.ok(q.rev && !q.options)
  }
  assert.equal(new Set(cases.flat().map((q) => q.rev)).size, 100)
})

test('Oral board v3 is fully listed in the clinician review document', async () => {
  const { v3, known } = await setup()
  const doc = read('docs/facharzt-engine/ORAL_BOARD_V3_REVIEW.md')
  assert.match(doc, /No physician has reviewed or approved/)
  const objectives = [...doc.matchAll(/^\| Educational objective \| (.+) \|$/gm)].map((m) => norm(m[1]))
  assert.equal(objectives.length, 20)
  assert.equal(new Set(objectives).size, 20)
  for (const c of v3.scenarios) {
    assert.ok(doc.includes('`' + c.id + '`'), c.id)
    for (const id of c.references) {
      assert.ok(doc.includes('`' + id + '`'), id)
      assert.ok(doc.includes((v3.sources[id] || known[id]).url), id + ' URL')
    }
  }
})
