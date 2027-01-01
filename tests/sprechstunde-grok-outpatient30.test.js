import test from 'node:test'
import assert from 'node:assert/strict'
import { readdirSync } from 'node:fs'
import { available, judge, languages, review, sceneOf, validatePack, viewFor } from '../sprechstunde/shared/contract.mjs'
import { replay } from '../sprechstunde/engine/index.mjs'
import { beforeDiscussion, contentProblems, course, paths, spoilers } from '../sprechstunde/simulations/checks.mjs'
import { matrix, publications, references } from '../sprechstunde/grok-outpatient30/evidence.mjs'
import { spoilers as mine } from '../sprechstunde/grok-outpatient30/spoilers.mjs'
import { ids, v2Visits as drafts } from '../sprechstunde/grok-outpatient30/index.mjs'

Object.assign(spoilers, mine)

const assigned = Array.from({ length: 30 }, (_, i) => 'sim-' + (921 + i))
const weak = ['incomplete', 'unnecessary', 'unsafe']

test('thirty new visits in the reserved range', () => {
  validatePack(drafts)
  assert.deepEqual(drafts.map(d => d.id), assigned)
  assert.deepEqual(ids, assigned)
  assert.deepEqual(Object.keys(mine).sort(), assigned)
  for (const d of drafts) assert.equal(d.status, review)
})

test('pack stays isolated and adds no photographs', () => {
  const files = readdirSync(new URL('../sprechstunde/grok-outpatient30/', import.meta.url))
  assert.equal(files.some(name => /\.(jpe?g|png|webp|gif|pdf)$/i.test(name)), false)
  for (const name of ['index.mjs', 'evidence.mjs', 'spoilers.mjs', 'INTEGRATION.md', 'physician-review-queue.md', 'topic-replacement-log.md'])
    assert.ok(files.includes(name), name)
  for (const id of assigned) assert.ok(files.includes(id + '.mjs'), id)
})

test('sources are complete and mapped', () => {
  for (const [key, pub] of Object.entries(publications)) {
    assert.ok(pub.title && pub.version && pub.section, key)
    assert.equal(new URL(pub.url).protocol, 'https:')
  }
  for (const d of drafts) {
    assert.ok(matrix[d.id]?.length, d.id)
    for (const key of matrix[d.id]) assert.ok(publications[key], d.id + ' ' + key)
    const refs = references(d.id, '2027-01-01')
    assert.deepEqual(refs.map(r => r.id), matrix[d.id])
  }
  assert.equal(references('sim-926', '2027-01-01').find(s => s.id === 'ro').validity.expired, true)
  assert.equal(references('sim-921', '2027-01-01').find(s => s.id === 'ac').validity.expired, false)
})

for (const d of drafts) {
  test(d.id + ' passes content rules and has full V2 depth', () => {
    assert.deepEqual(contentProblems(d, publications), [])
    assert.ok(d.history.length >= 10 && d.history.length <= 16)
    assert.ok(d.history.some(q => q.after))
    assert.ok(d.exam.length >= 3)
    assert.ok(d.steps.length >= 5)
    assert.ok(d.steps.some(s => s.options.some(o => o.grade === 'unsafe')))
    assert.ok(d.followup && d.steps.some(s => s.visit === 2))
    assert.ok(d.gaps.length >= 1)
  })

  test(d.id + ' plays careful, bare, alternative and unsafe paths', () => {
    const careful = replay(d, course(replay, d), 0)
    assert.equal(careful.stage, 'done')
    const bare = replay(d, course(replay, d, { wanted: id => id === d.exam[0].id }), 0)
    assert.equal(bare.stage, 'done')
    assert.ok(viewFor(d, bare, 'de').report.history.missed.length >= 2)

    const manage = d.steps.find(s => s.kind === 'management' && s.visit === 1)
    const alt = manage.options.find(o => o.grade === 'alternative') || manage.options.find(o => o.grade === 'conditional')
    const unsafe = d.steps.flatMap(s => s.options).find(o => o.grade === 'unsafe')
    assert.ok(unsafe)
    if (alt) {
      const events = course(replay, d, { choose: (step, open) => step.id === manage.id && open.some(o => o.id === alt.id) ? [alt.id] : open.slice(0, step.pick[0]).map(o => o.id) })
      const done = replay(d, events, 0)
      assert.equal(done.stage, 'done')
      assert.ok(sceneOf(d, done))
    }
    const unsafeStep = d.steps.find(s => s.options.some(o => o.id === unsafe.id))
    const unsafeDone = replay(d, course(replay, d, { choose: (step, open) => step.id === unsafeStep.id && open.some(o => o.id === unsafe.id) ? [unsafe.id] : open.slice(0, step.pick[0]).map(o => o.id) }), 0)
    assert.equal(judge(unsafe, unsafeDone).grade, 'unsafe')

    const start = replay(d, [], 0)
    const later = d.history.find(q => q.after)
    assert.equal(available(later, start), false)
    for (const lang of languages) {
      const model = viewFor(d, start, lang)
      assert.equal(model.opening, d.opening[lang])
      assert.ok(!model.report)
    }
  })

  test(d.id + ' keeps discussion closed until the end', () => {
    const events = course(replay, d)
    const last = events.findLastIndex(e => e.type === 'commit')
    const secret = Object.entries(paths(d)).filter(([p]) => /^report\.|\.why\.|^gaps/.test(p) && !beforeDiscussion(p, d))
    for (const n of [0, last]) for (const lang of languages) {
      const model = JSON.stringify(viewFor(d, replay(d, events.slice(0, n), 0), lang))
      for (const [path, value] of secret) if (value[lang].length > 25)
        assert.ok(!model.includes(JSON.stringify(value[lang]).slice(1, -1)), `${path} at event ${n}`)
    }
  })
}

test('no collision with the 175-visit baseline ids', async () => {
  const { simulations } = await import('../sprechstunde/simulations/index.mjs')
  const { expected } = await import("../sprechstunde/pilot/registry.mjs")
  const baseline = new Set(expected.slice(0,175))
  assert.equal(baseline.size,175)
  assert.ok(simulations.every(v=>baseline.has(v.id)))
  assert.deepEqual(expected.slice(175),assigned)
  for (const id of assigned) assert.equal(baseline.has(id), false)
})
