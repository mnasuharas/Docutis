const test = require('node:test')
const assert = require('node:assert/strict')
const { readFileSync } = require('node:fs')
const { join } = require('node:path')

const loadPack = () => import('../fach/pack-cc.mjs')

// Assigned number of questions per topic and competency.
const expansion = {
  le: { contra: 2, monitor: 2, comp: 2, counsel: 2, morph: 2, dd: 2, path: 2 },
  drug: { red: 2, contra: 2, monitor: 2, path: 2, histo: 2 },
}
const opened = (
  'angio bio compression dif dm dvt lcv mtx nb np pad pressure ssc ulcer us ' +
  'debrid gran iface jak liv mast morph para puva sarc cvi pg sjs'
).split(' ')

async function setup() {
  const pack = await loadPack()
  const data = await import('../fach/data.mjs')
  const { topics } = await import('../fach/curriculum.mjs')
  const engine = await import('../fach/engine.mjs')
  const gaps = await import('../scripts/facharzt-content-gaps.mjs')
  const own = new Set(pack.items.map((q) => q.id))
  return {
    ...pack,
    ...engine,
    ...gaps,
    topics,
    refs: data.refs,
    // Stays correct before and after the pack is registered in data.mjs.
    others: data.questions.filter((q) => !own.has(q.id)),
    registered: data.questions.filter((q) => own.has(q.id)),
    flagship: new Set(data.cases.map((c) => c[0].topic)),
  }
}
const normal = (s) => s.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim()

test('pack cc holds exactly the assigned questions', async () => {
  const { items } = await loadPack()
  assert.equal(items.length, 80)
  const count = {}
  for (const q of items) ((count[q.topic] ??= {})[q.skill] ??= 0), count[q.topic][q.skill]++
  assert.equal(opened.length, 28)
  assert.deepEqual(Object.keys(count).sort(), [...opened, 'le', 'drug'].sort())
  for (const [topic, skills] of Object.entries(expansion)) assert.deepEqual(count[topic], skills, topic)
  for (const topic of opened) assert.deepEqual(Object.values(count[topic]), [2], topic)
})

test('pack cc uses valid, unique identities and no known question twice', async () => {
  const { items, others, topics } = await setup()
  const { labels } = await import('../fach/ui.mjs')
  const topicIds = new Set(topics.map((t) => t.id))
  const ids = new Set(others.map((q) => q.id))
  const stems = [0, 1, 2].map((i) => new Set(others.map((q) => normal(q.q[i]))))
  for (const q of items) {
    assert.match(q.id, new RegExp(`^${q.topic}-check-cc-[a-z0-9]+(-[a-z0-9]+)*$`))
    assert.ok(!ids.has(q.id), q.id)
    ids.add(q.id)
    assert.ok(topicIds.has(q.topic), q.id)
    assert.ok(labels[q.skill], q.id)
    assert.ok([1, 2, 3].includes(q.level), q.id)
    assert.equal(q.lesion, undefined, q.id)
    q.q.forEach((text, i) => {
      assert.ok(!stems[i].has(normal(text)), q.id)
      stems[i].add(normal(text))
    })
  }
})

test('pack cc is complete in three languages with one aligned answer', async () => {
  const { items } = await loadPack()
  for (const q of items) {
    assert.equal(q.options.length, 3, q.id)
    assert.deepEqual(q.a, q.options[0], q.id)
    for (const values of [q.q, q.a, q.why, ...q.options]) {
      assert.equal(values.length, 3, q.id)
      for (const text of values) {
        assert.ok(typeof text === 'string' && text.trim() === text && text, q.id)
        assert.doesNotMatch(text, /undefined|\bTODO\b|[<>&"]|https?:/i, q.id)
      }
    }
    for (const i of [0, 1, 2]) {
      assert.equal(new Set(q.options.map((o) => normal(o[i]))).size, 3, q.id)
      assert.notEqual(normal(q.why[i]), normal(q.a[i]), q.id)
      // The order of options changes on screen, so a rationale must not refer to positions.
      assert.doesNotMatch(q.why[i], /\b(Option|Antwort|Seçenek|Answer) [A-C1-3]\b/i, q.id)
      const sentences = q.why[i].split(/(?<=[.])\s+(?=\p{Lu})/u).length
      assert.ok(sentences >= 1 && sentences <= 3, `${q.id} ${sentences}`)
    }
    // Translations differ from each other in the running text.
    assert.equal(new Set(q.q).size, 3, q.id)
    assert.equal(new Set(q.why).size, 3, q.id)
  }
})

test('pack cc does not reveal answers by length', async () => {
  const { items } = await loadPack()
  for (const i of [0, 1, 2]) {
    const longest = items.filter((q) => q.a[i].length > Math.max(q.options[1][i].length, q.options[2][i].length))
    assert.ok(longest.length <= items.length * 0.55, `language ${i}: ${longest.length}`)
  }
})

test('pack cc references resolve to its own or existing sources', async () => {
  const { items, sources, refs } = await setup()
  const cited = new Set()
  for (const q of items) {
    const list = q.references ?? [q.source]
    assert.ok(list.includes(q.source), q.id)
    assert.equal(new Set(list).size, list.length, q.id)
    for (const key of list) {
      assert.ok(sources[key] || refs[key], `${q.id} ${key}`)
      cited.add(key)
    }
  }
  const urls = new Set()
  for (const [key, s] of Object.entries(sources)) {
    assert.match(key, /^cc352[A-Za-z0-9]+$/)
    assert.ok(cited.has(key), key)
    assert.ok(s.title.trim(), key)
    assert.equal(new URL(s.url).protocol, 'https:', key)
    assert.match(s.date, /^\d{4}(-\d{2}-\d{2})?$/, key)
    assert.ok(!urls.has(s.url), key)
    urls.add(s.url)
    if (refs[key]) assert.deepEqual(refs[key], s, key)
  }
})

test('pack cc stays in draft after preparation', async () => {
  const { items, registered, prepare } = await setup()
  for (const q of items) {
    assert.equal(q.version, 1, q.id)
    assert.equal(q.reviewStatus, 'clinician review required', q.id)
    assert.equal(prepare(q).review, 'draft', q.id)
  }
  assert.ok(registered.length === 0 || registered.length === items.length)
  for (const q of registered) assert.equal(q.review, 'draft', q.id)
})

test('pack cc makes every assigned competency attainable', async () => {
  const { items, others, topics, flagship, prepare, contentGaps } = await setup()
  const mine = items.map(prepare)
  const alone = contentGaps(topics, mine, flagship)
  const before = contentGaps(topics, others, flagship)
  const after = contentGaps(topics, [...others, ...mine], flagship)
  const skill = (g, t, s) => g.rows.find((r) => r.id === t).skills.find((x) => x.skill === s)
  for (const key of new Set(items.map((q) => `${q.topic}|${q.skill}`))) {
    const [t, s] = key.split('|')
    assert.equal(skill(alone, t, s).objectiveIdentities, 2, key)
    assert.equal(skill(after, t, s).secureAttainable, true, key)
  }
  const added = (k) => after.totals[k] - before.totals[k]
  assert.ok(added('competenciesAttainable') >= 0)
  assert.ok(after.totals.competencyMinimum + after.totals.pendingMinimum <= before.totals.competencyMinimum + before.totals.pendingMinimum)
  // Exact effect only while no other pack covers the same topics.
  if (opened.every((t) => !others.some((q) => q.topic === t))) {
    assert.equal(added('trainable'), 28)
    assert.equal(added('competencies'), 28)
  }
})

test('pack cc documents every question and source for physician review', async () => {
  const { items, sources } = await loadPack()
  const doc = readFileSync(join(__dirname, '../docs/facharzt-engine/review-cc.md'), 'utf8')
  for (const q of items) {
    const rows = doc.split('\n').filter((l) => l.startsWith(`| ${q.id} |`))
    assert.equal(rows.length, 1, q.id)
    assert.ok(rows[0].includes(`| ${q.topic} / ${q.skill} |`), q.id)
    for (const key of q.references ?? [q.source]) assert.ok(rows[0].includes(key), `${q.id} ${key}`)
  }
  for (const [key, s] of Object.entries(sources)) assert.ok(doc.includes(s.url), key)
})
