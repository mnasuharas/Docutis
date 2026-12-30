import test from 'node:test'
import assert from 'node:assert/strict'
import { decisionHistory, inbox } from '../journal.mjs'
import { counts, revisitPairs, transferLinks } from '../analysis.mjs'
import { planSession } from '../planner.mjs'
import { ask, commit, decided, deepFreeze, examine, fixtures, packOf, reveal, reworded, visit } from './support.mjs'

const views = { decisionHistory, inbox, revisitPairs, transferLinks, counts, planSession }
const pack = fixtures

test('decisions appear in calendar order with observation, action, reason and confidence apart', () => {
  const visits = [
    visit('fx-001', 0, [ask('q02'), examine, commit('r01', 6, { confidence: 'low' })]),
    visit('fx-002', 1, [...decided('r02', 1, { action: 'a02', confidence: 'high' }), reveal]),
    visit('fx-003', 7, [ask('q01')])
  ]
  const [first, second, ...rest] = decisionHistory({ pack, visits, day: 7 })
  assert.equal(rest.length, 0)
  assert.deepEqual(first, {
    visit: 1, id: 'fx-002', version: 1, exposure: 'first', openedOn: 1, decidedOn: 1,
    observation: { asked: [], examined: true }, interpretation: null,
    action: 'a02', rationale: 'r02', confidence: 'high',
    result: { status: 'available', dueOn: 3, opened: 'early' }
  })
  assert.deepEqual([second.visit, second.decidedOn, second.observation.asked], [0, 6, ['q02']])
  assert.deepEqual(second.result, { status: 'waiting', dueOn: 8, opened: null })
})

test('the inbox sorts by due day and reports arrivals since the last look once', () => {
  const pack = packOf(['history', 'followup', 'safety', 'safety'], [9, 2, 5, 0])
  const visits = [visit('fx-001', 0, decided('r01', 0)), visit('fx-002', 0, decided('r01', 0)),
    visit('fx-003', 1, [...decided('r01', 1), reveal]), visit('fx-004', 1, decided('r01', 1))]
  const at = (day, since = null) => inbox({ pack, visits, day, since })
  const list = rows => rows.map(r => r.id)
  assert.deepEqual([list(at(1).waiting), list(at(1).arrived)], [['fx-002', 'fx-001'], ['fx-004']])
  assert.deepEqual([list(at(2, 1).waiting), list(at(2, 1).arrived)], [['fx-001'], ['fx-002']])
  assert.deepEqual(list(at(3, 2).arrived), [])
  assert.deepEqual([list(at(9, 3).waiting), list(at(9, 3).arrived)], [[], ['fx-001']])
  assert.deepEqual(at(1).waiting[0], { visit: 1, id: 'fx-002', decidedOn: 0, dueOn: 2 })
  assert.throws(() => at(3, 4), TypeError)
  assert.throws(() => at(3, -1), TypeError)
})

test('inconsistent, stale and overlapping visits fail in every view', () => {
  const bad = {
    'unknown draft': [visit('fx-404', 0)],
    'other version': [{ ...visit('fx-001', 0), version: 2 }],
    'extra field': [{ ...visit('fx-001', 0), state: 'revealed' }],
    'opened in the future': [visit('fx-001', 21)],
    'opening days go back': [visit('fx-001', 5), visit('fx-002', 4)],
    'commit before opening': [visit('fx-001', 5, decided('r01', 4))],
    'corrupt events': [visit('fx-001', 0, [commit()])],
    'repeat while open': [visit('fx-001', 0, [examine]), visit('fx-001', 9)],
    'repeat while waiting': [visit('fx-001', 0, decided('r01', 0)), visit('fx-001', 1)],
    'repeat before an early reveal was possible': [visit('fx-001', 0, [...decided('r01', 3), reveal]), visit('fx-001', 2)],
    'not a list': { 0: visit('fx-001', 0) }
  }
  for (const [name, visits] of Object.entries(bad)) for (const [view, run] of Object.entries(views)) {
    assert.throws(() => run({ pack, visits, day: 20 }), TypeError, view + ': ' + name)
  }
  const links = [{ id: 'fx-001', lesion: 'L1', subject: null }, { id: 'fx-002', lesion: 'L1', subject: null }]
  const pair = [visit('fx-001', 0, decided('r01', 0)), visit('fx-002', 1)]
  assert.equal(decisionHistory({ pack, visits: pair, day: 1 }).length, 1)
  assert.throws(() => decisionHistory({ pack, visits: pair, day: 1, links }), TypeError)
  for (const run of Object.values(views)) {
    assert.throws(() => run({ pack, visits: [], day: 0, link: [] }), TypeError)
    assert.throws(() => run({ pack, visits: [] }), TypeError)
    assert.throws(() => run(), TypeError)
    for (const row of [{ id: 'fx-001', lesion: '' , subject: null }, { id: 'fx-404', lesion: 'x', subject: null },
      { id: 'fx-001', lesion: 'x' }]) assert.throws(() => run({ pack, visits: [], day: 0, links: [row] }), TypeError)
    assert.throws(() => run({ pack, visits: [], day: 0, links: [links[0], links[0]] }), TypeError)
  }
})

const record = [
  visit('fx-001', 0, [ask('q01'), ...decided('r01', 0, { confidence: 'high' })]),
  visit('fx-002', 0, decided('r02', 0)),
  visit('fx-001', 30, decided('r02', 30, { action: 'a02', confidence: 'low' })),
  visit('fx-003', 31, decided('r01', 31))
]

test('longitudinal views report pairs, practice links and plain counts', () => {
  const input = { pack, visits: record, day: 40 }
  assert.deepEqual(revisitPairs(input), [{
    id: 'fx-001', visits: [0, 2], daysBetween: 30, asked: [['q01'], []], action: ['a01', 'a02'],
    rationale: ['r01', 'r02'], confidence: ['high', 'low']
  }])
  assert.deepEqual(transferLinks(input).map(l => [l.from.visit, l.to.visit, l.daysBetween]), [[0, 1, 0], [1, 3, 31], [2, 3, 1]])
  const n = counts(input)
  assert.deepEqual([n.visits, n.decided, n.unfinished, n.exposure], [4, 4, 0, { first: 3, repeat: 1 }])
  assert.deepEqual(n.confidence, { low: 1, medium: 2, high: 1 })
  assert.deepEqual([n.rationaleSkills.history, n.rationaleSkills.followup], [2, 2])
})

test('routing skills and links stay hidden until the visits concerned are finished', () => {
  const input = { pack, visits: record, day: 31 }
  assert.equal(counts(input).results.waiting, 2)
  assert.equal(Object.values(counts(input).rationaleSkills).reduce((a, b) => a + b), 2)
  assert.deepEqual(transferLinks(input).map(l => [l.from.visit, l.to.visit]), [[0, 1]])
  assert.deepEqual(revisitPairs(input), [])
  for (const run of [decisionHistory, inbox]) assert.doesNotMatch(JSON.stringify(run(input)), /skill/i)
})

test('no output depends on case text, contains it, or grades the learner', () => {
  const other = reworded(pack, 'SECRET-')
  for (const day of [31, 40]) for (const [name, run] of Object.entries(views)) {
    const out = run({ pack, visits: record, day })
    assert.deepEqual(run({ pack: other, visits: record, day }), out, name)
    assert.doesNotMatch(JSON.stringify(run({ pack: other, visits: record, day })), /SECRET/, name)
    assert.doesNotMatch(JSON.stringify(out), /score|correct|wrong|bias|unnecessary|benign|grade|error|level|pass/i, name)
  }
})

test('views leave frozen input untouched and return locked data', () => {
  const input = deepFreeze({ pack: structuredClone(pack), visits: structuredClone(record), day: 40 })
  for (const run of Object.values(views)) {
    const out = run(input)
    assert.ok(Object.isFrozen(out))
    assert.deepEqual(run(input), out)
  }
  assert.throws(() => { decisionHistory(input)[0].observation.asked.push('q02') }, TypeError)
})
