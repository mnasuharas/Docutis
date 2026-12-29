const test = require('node:test')
const assert = require('node:assert/strict')
const vm = require('node:vm')
const fs = require('node:fs')
const path = require('node:path')

const load = (file) => import('../fach/' + file + '.mjs')
const flagship = 'mel bcc scc ak pso ad hs bp pv drug syph ana onych le acne'.split(' ')
// Each bullet in the product brief counts once, including composite subjects.
const original = (
  'af hs acne ak drug ad bcc bk bp hpv dfsp dm patch ery paget hand zoster ana contact lp ' +
  'liv le lyme mel mast mcc ctcl onych para pv pr scc pso pg ros sarc scab us syph tinea'
).split(' ')

function triple(values, id) {
  assert.ok(Array.isArray(values) && values.length === 3, id)
  for (const value of values) {
    assert.ok(typeof value === 'string' && value.trim().length, id)
    assert.doesNotMatch(value, /undefined|\bTODO\b|<\/?[a-z]+[ >]/i, id)
  }
}

test('Facharzttraining covers the 40 named subjects across a wider trilingual curriculum', async () => {
  const { topics, groups } = await load('curriculum')
  assert.equal(new Set(original).size, 40)
  const ids = new Set(topics.map((t) => t.id))
  assert.equal(ids.size, topics.length)
  assert.ok(ids.size >= 100)
  assert.ok(Object.keys(groups).length >= 25)
  assert.deepEqual(new Set(topics.map((t) => t.group)), new Set(Object.keys(groups)))
  for (const id of original) assert.ok(ids.has(id), id)
  for (const topic of topics) {
    assert.match(topic.id, /^[a-z0-9-]+$/)
    triple(topic.name, topic.id)
    triple(groups[topic.group], topic.group)
    assert.ok([1, 2, 3].includes(topic.priority))
  }
  for (const code of ['BCC', 'SCC', 'HS', 'AK']) {
    assert.ok(
      topics
        .find((t) => t.id === code.toLowerCase())
        .aliases.split(' ')
        .includes(code),
    )
  }
})

test('Facharzttraining links resolve to canonical records, index entries and real case chunks', async () => {
  const { topics } = await load('curriculum')
  const context = { window: {} }
  const read = (file) =>
    vm.runInNewContext(fs.readFileSync(path.join(__dirname, '..', file), 'utf8'), context)
  read('data.js')
  read('case-index.js')
  const { DOCUTIS_DATA, DOCUTIS_CASE_INDEX } = context.window
  const standalone = { nevus: 'melanocytic-nevus', blue: 'blue-nevus' }
  const linked = topics.filter((t) => t.caseId)
  assert.ok(linked.length && topics.some((t) => t.disease))
  for (const { disease } of topics.filter((t) => t.disease)) {
    assert.ok(
      DOCUTIS_DATA.diseases.some((d) => d.id === disease),
      disease,
    )
  }
  for (const { id, disease, caseId } of linked) {
    const row = DOCUTIS_CASE_INDEX.cases.find((c) => c.id === caseId)
    assert.ok(row, caseId)
    assert.equal(row.diseaseId, disease || standalone[id], id)
    if (!context.window.DOCUTIS_CASE_DETAILS?.[caseId]) read('case-chunks/' + row.chunk + '.js')
    assert.equal(context.window.DOCUTIS_CASE_DETAILS[caseId].id, caseId)
  }
})

test('Facharzttraining source IDs are unambiguous and every draft resolves to a dated source', async () => {
  const { refs, bank, questions, cases } = await load('data')
  const { topics } = await load('curriculum')
  const { labels } = await load('ui')
  const modules = await Promise.all(['bank', 'extra', 'oral', 'pack-ag', 'pack-cc', 'pack-duet', 'pack-gpt', 'oral-board-v3', 'question-upgrades-v3'].map(load))
  assert.equal(
    Object.keys(refs).length,
    modules.reduce((sum, m) => sum + Object.keys(m.sources).length, 0),
  )
  assert.equal(bank.size, questions.length + cases.flat().length)
  for (const q of bank.values()) {
    assert.match(q.id, /^[a-z0-9-]+$/i)
    assert.ok(q.rev && topics.some((t) => t.id === q.topic), q.id)
    assert.equal(q.review, 'draft')
    triple(labels[q.skill]?.split('|'), q.skill)
    for (const key of [q.source, ...(q.references || [])]) {
      const source = refs[key]
      assert.ok(source?.title?.trim(), q.id + ' ' + key)
      assert.match(source.date, /^\d{4}(-\d\d-\d\d)?$/)
      assert.equal(new URL(source.url).protocol, 'https:')
    }
  }
})

test('Facharzttraining has distinct multilingual assessments, aligned keys and competency depth', async () => {
  const { questions } = await load('data')
  const { order, correct } = await load('session')
  assert.ok(questions.length >= 200, String(questions.length))
  assert.ok(new Set(questions.map((q) => q.topic)).size >= 40)
  assert.ok(questions.filter((q) => q.options).length >= 20)
  for (const topic of flagship) {
    const skills = new Set(questions.filter((q) => q.topic === topic).map((q) => q.skill))
    assert.ok(skills.size >= 3, topic)
  }
  const seen = new Set()
  for (const q of questions) {
    assert.ok([1, 2, 3].includes(q.level), q.id)
    for (const field of [q.q, q.a, q.why]) triple(field, q.id)
    const key = JSON.stringify([q.q, q.a])
    assert.ok(!seen.has(key), q.id)
    seen.add(key)
    if (!q.options) continue
    assert.ok(q.options.length >= 3, q.id)
    for (const option of q.options) triple(option, q.id)
    const indexes = order(q, 'run-1')
    assert.deepEqual(indexes, order(q, 'run-1'))
    assert.deepEqual(new Set(indexes), new Set(q.options.keys()))
    const winners = indexes.filter((i) => correct(q, i))
    assert.equal(winners.length, 1, q.id)
    assert.deepEqual(q.options[winners[0]], q.a, q.id)
    for (let lang = 0; lang < 3; lang++) {
      assert.equal(new Set(q.options.map((o) => o[lang].trim())).size, q.options.length, q.id)
    }
  }
})

test('Facharzttraining case and oral modes share 35 staged self-assessment scenarios', async () => {
  const { cases } = await load('data')
  assert.deepEqual(new Set(cases.map((steps) => steps[0].topic)), new Set([...flagship, ...'dfsp mcc ctcl paget zoster ery lyme scab gc hiv sjs eh nf mmp dm ssc lcv angio ulcer pg'.split(' ')]))
  assert.equal(cases.length,35)
  assert.equal(new Set(cases.map((steps) => steps[0].intro[0])).size, cases.length)
  for (const steps of cases) {
    assert.ok(steps.length >= 3)
    for (const q of steps) {
      assert.ok(q.oral && !q.options && !q.image && q.topic === steps[0].topic, q.id)
      for (const field of [q.intro, q.q, q.a, q.extra, q.pitfall]) triple(field, q.id)
    }
  }
})

test('Facharzttraining conceals sources and feedback before reveal in all three locales', async (t) => {
  const { questions, cases } = await load('data')
  const { exercise } = await load('session')
  const { labels, languages, esc } = await load('ui')
  const saved = globalThis.document
  t.after(() => {
    if (saved) globalThis.document = saved
    else delete globalThis.document
  })
  for (const [id, label] of Object.entries(labels)) triple(label.split('|'), id)
  for (const [i, lang] of languages.entries()) {
    globalThis.document = { documentElement: { lang } }
    for (const q of [...questions, ...cases.flat()]) {
      const entry = { id: q.id }
      const mode = q.oral ? 'oral' : q.options ? 'exam' : 'daily'
      const s = { index: 0, queue: [entry], mode, run: 'test' }
      const prompt = exercise(s)
      assert.ok(prompt.includes(esc(q.q[i])), q.id)
      assert.doesNotMatch(prompt, /class="feedback"|https?:|undefined|#detail\//, q.id)
      if (mode === 'exam') continue
      entry.revealed = true
      const feedback = exercise(s)
      assert.ok(feedback.includes(esc(q.a[i])) && feedback.includes('https://'), q.id)
      if (q.oral) assert.ok(feedback.includes(esc(q.extra[i])) && feedback.includes(esc(q.pitfall[i])), q.id)
    }
  }
})
