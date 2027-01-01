import test from 'node:test'
import assert from 'node:assert/strict'
import { readdirSync } from 'node:fs'
import { available, judge, languages, review, sceneOf, topics, validatePack, viewFor } from '../shared/contract.mjs'
import { replay } from '../engine/index.mjs'
import { beforeDiscussion, contentProblems, course, paths, spoilers, statements } from '../simulations/checks.mjs'
import { matrix, publications, references } from './evidence.mjs'
import { spoilers as mine } from './spoilers.mjs'
import { ids, v2Visits as drafts } from './index.mjs'

Object.assign(spoilers, mine)

const assigned = [
  ...Array.from({ length: 10 }, (_, i) => 'sim-' + (835 + i)),
  ...Array.from({ length: 14 }, (_, i) => 'sim-' + (901 + i))
]
const weak = ['incomplete', 'unnecessary', 'unsafe']
const digits = s => (s.match(/\d+/g) ?? []).sort().join()

test('twenty four upgraded visits in the reserved ranges', () => {
  validatePack(drafts)
  assert.deepEqual(drafts.map(d => d.id), assigned)
  assert.deepEqual(ids, assigned)
  assert.deepEqual(Object.keys(mine).sort(), assigned)
  assert.equal(drafts.some(d => /^sim-89[1-9]$|^sim-900$/.test(d.id)), false)
  for (const d of drafts) assert.equal(d.status, review)
})

test('pack files stay inside this directory and add no photographs', () => {
  const files = readdirSync(new URL('.', import.meta.url))
  assert.equal(files.some(name => /\.(jpe?g|png|webp|gif|pdf)$/i.test(name)), false)
  for (const name of ['index.mjs', 'evidence.mjs', 'spoilers.mjs', 'visits.test.mjs', 'INTEGRATION.md', 'physician-review-queue.md'])
    assert.ok(files.includes(name), name)
  for (const id of assigned) assert.ok(files.includes(id + '.mjs'), id)
})

test('every source entry is complete and every visit cites known sources', () => {
  for (const [key, pub] of Object.entries(publications)) {
    assert.ok(pub.title && pub.version && pub.section, key)
    assert.equal(new URL(pub.url).protocol, 'https:')
  }
  for (const d of drafts) {
    assert.ok(matrix[d.id]?.length, d.id)
    for (const key of matrix[d.id]) assert.ok(publications[key], d.id + ' ' + key)
    const cited = new Set(Object.values(statements(d)).flatMap(s => s.refs.map(r => r[0])))
    for (const key of cited) assert.ok(publications[key], d.id + ' cites ' + key)
    const refs = references(d.id, '2027-01-01')
    assert.deepEqual(refs.map(r => r.id), matrix[d.id])
    for (const r of refs) assert.match(r.url, /^https:\/\//)
  }
})

test('expired or unfinished sources stay marked', () => {
  assert.equal(references('sim-840', '2027-01-01').find(s => s.id === 'tinea').validity.expired, true)
  assert.equal(references('sim-901', '2027-01-01').find(s => s.id === 'sau').validity.expired, true)
  assert.equal(references('sim-914', '2027-01-01').find(s => s.id === 'hpv').validity.expired, true)
  assert.equal(references('sim-906', '2027-01-01').find(s => s.id === 'cap').validity.expired, false)
  assert.equal(references('sim-907', '2027-01-01').find(s => s.id === 'onych').validity.expired, false)
})

for (const d of drafts) {
  test(d.id + ' passes content rules, language isolation and digit parity', () => {
    assert.deepEqual(contentProblems(d, publications), [])
    assert.ok(d.history.length >= 10 && d.history.length <= 16, d.history.length + ' questions')
    assert.ok(d.history.some(q => q.after), 'conditional history')
    assert.ok(d.exam.length >= 3)
    assert.ok(d.steps.some(s => s.options.some(o => o.grade === 'unsafe')), 'unsafe choice')
    assert.ok(d.followup && d.steps.some(s => s.visit === 2), 'review visit')
    assert.ok(d.gaps.length >= 1)
    const start = replay(d, [], 0)
    for (const lang of languages) {
      const model = viewFor(d, start, lang)
      assert.equal(model.opening, d.opening[lang])
      assert.equal(model.lang, lang)
      assert.ok(!model.report)
      if (!d.urgent) assert.ok(!model.steps.length)
      const blob = JSON.stringify(model)
      for (const other of languages.filter(l => l !== lang))
        assert.ok(!blob.includes(d.opening[other]), d.id + ' leaked ' + other)
    }
    for (const value of Object.values(paths(d)))
      for (const lang of languages) assert.equal(digits(value[lang]), digits(value.de), d.id)
  })

  test(d.id + ' keeps history dependencies, examination gates and hidden answers', () => {
    const start = replay(d, [], 0)
    const later = d.history.find(q => q.after)
    assert.ok(later)
    assert.equal(available(later, start), false)
    const opened = course(replay, d, { wanted: id => id !== later.id, stop: 'waiting' })
    const waiting = replay(d, opened, 0)
    const seen = viewFor(d, waiting, 'de')
    if (!waiting.asked.includes(later.id))
      assert.ok(!JSON.stringify(seen).includes(later.answer.de))
    assert.throws(() => replay(d, [{ type: 'test', id: d.tests[0].id }], 0))
    const afterExam = replay(d, [{ type: 'examine', id: d.exam[0].id }, { type: 'test', id: d.tests[0].id }], 0)
    assert.ok(afterExam.ordered.includes(d.tests[0].id))
  })

  test(d.id + ' can be finished carefully or barely, and names missed safety items', () => {
    const fullEvents = course(replay, d)
    const full = replay(d, fullEvents, 0)
    const again = replay(d, fullEvents, 0)
    assert.deepEqual(full, again)
    assert.equal(full.stage, 'done')
    const bare = replay(d, course(replay, d, { wanted: id => id === d.exam[0].id }), 0)
    for (const lang of languages) {
      const a = viewFor(d, full, lang).report
      const b = viewFor(d, bare, lang).report
      assert.deepEqual([a.history.missed, a.examination.missed], [[], []])
      assert.ok(b.history.missed.length > 2)
      assert.equal(b.documentation.de.history.length, 0)
    }
  })

  test(d.id + ' grades management, unsafe choices and follow-up branches', () => {
    const manage = d.steps.find(s => s.kind === 'management' && s.visit === 1)
    assert.ok(manage)
    const unsafe = manage.options.find(o => o.grade === 'unsafe') || d.steps.flatMap(s => s.options).find(o => o.grade === 'unsafe')
    assert.ok(unsafe)
    const scenes = new Set()
    for (const option of manage.options) {
      const events = course(replay, d, { choose: (step, open) => step.id === manage.id && open.some(o => o.id === option.id) ? [option.id] : open.slice(0, step.pick[0]).map(o => o.id) })
      const mid = events.slice(0, events.findIndex(e => e.type === 'resume'))
      const waiting = replay(d, mid, 0)
      assert.equal(waiting.stage, d.followup.delayDays ? 'waiting' : 'return')
      if (d.followup.delayDays) assert.equal(replay(d, mid, d.followup.delayDays).stage, 'return')
      const done = replay(d, events, 0)
      scenes.add(sceneOf(d, done).id)
      const model = viewFor(d, done, 'en')
      assert.equal(model.steps.find(s => s.id === manage.id).options.find(o => o.id === option.id).grade, judge(option, done).grade)
    }
    assert.ok(scenes.size >= 1)
    const unsafeStep = d.steps.find(s => s.options.some(o => o.id === unsafe.id && o.grade === 'unsafe'))
    const unsafeEvents = course(replay, d, { choose: (step, open) => step.id === unsafeStep.id && open.some(o => o.id === unsafe.id) ? [unsafe.id, ...open.filter(o => o.id !== unsafe.id).map(o => o.id)].slice(0, step.pick[0]) : open.slice(0, step.pick[0]).map(o => o.id) })
    const unsafeDone = replay(d, unsafeEvents, 0)
    assert.equal(judge(unsafe, unsafeDone).grade, 'unsafe')
  })

  test(d.id + ' keeps discussion closed and medicines hidden until asked', () => {
    const events = course(replay, d)
    const last = events.findLastIndex(e => e.type === 'commit')
    const secret = Object.entries(paths(d)).filter(([p]) => /^report\.|\.why\.|^gaps/.test(p) && !beforeDiscussion(p, d))
    for (const n of [0, 1, Math.floor(last / 2), last]) for (const lang of languages) {
      const model = JSON.stringify(viewFor(d, replay(d, events.slice(0, n), 0), lang))
      for (const [path, value] of secret) if (!(d.urgent && /^steps\./.test(path)) && value[lang].length > 25)
        assert.ok(!model.includes(JSON.stringify(value[lang]).slice(1, -1)), `${path} at event ${n}`)
    }
    for (const m of d.meds) {
      const door = d.history.filter(q => q.med === m.id).map(q => q.id)
      const blind = viewFor(d, replay(d, course(replay, d, { wanted: id => !door.includes(id), stop: 'done' }), 0), 'de')
      assert.ok(!blind.meds.some(x => x.id === m.id))
    }
    assert.equal(d.report.medication === null, d.meds.length === 0)
    assert.ok(d.history.every(q => topics.includes(q.topic)))
  })
}
