import test from 'node:test'
import assert from 'node:assert/strict'
import { readdirSync, readFileSync } from 'node:fs'
import { inspect } from 'node:util'
import * as engine from '../index.mjs'
import { append } from '../encounter.mjs'
import { viewFor } from '../../shared/contract.mjs'
import { ask, commit, decided, deepFreeze, examine, fixtures, packOf, reveal, reworded } from './support.mjs'

const { replay, suggest } = engine
const [d] = fixtures
const invalid = (log, day = 9, draft = d) =>
  assert.throws(() => replay(draft, log, day), TypeError, inspect(log))

test('the public entry exports the two contract functions only', () => {
  assert.deepEqual(Object.keys(engine).sort(), ['replay', 'suggest'])
})

test('a visit moves through all stages and accepts an examination without questions', () => {
  assert.deepEqual(replay(d, [], 0), { id: 'fx-001', stage: 'history', asked: [], decision: null })
  assert.deepEqual(replay(d, [ask('q02'), ask('q01')], 0).asked, ['q02', 'q01'])
  assert.deepEqual(replay(d, [examine], 0), { id: 'fx-001', stage: 'exam', asked: [], decision: null })
  const log = [ask('q01'), examine, commit('r02', 3)]
  const decision = { action: 'a01', reason: 'r02', confidence: 'medium' }
  assert.deepEqual(replay(d, log, 4), { id: 'fx-001', stage: 'pending', asked: ['q01'], decision })
  assert.deepEqual(replay(d, log, 5), { id: 'fx-001', stage: 'revealed', asked: ['q01'], decision })
})

test('every sequence up to six events matches the documented grammar', () => {
  const events = { a: ask('q01'), b: ask('q02'), e: examine, c: commit(), r: reveal }
  const grammar = /^(ab?|ba?)?(e(cr?)?)?$/
  let valid = 0, total = 0
  const walk = key => {
    total++
    const log = [...key].map(k => events[k])
    if (grammar.test(key)) { valid++; replay(d, log, 0) } else invalid(log, 0)
    if (key.length < 6) for (const k of Object.keys(events)) walk(key + k)
  }
  walk('')
  assert.equal(total, 19531)
  assert.equal(valid, 20) // Five question orders times four ways to stop.
})

test('results open on the due day, on request, or at once without a delay', () => {
  for (const delay of [0, 1, 90]) {
    const [draft] = packOf(['history'], [delay])
    const log = decided('r01', 10)
    for (const [day, stage] of [[10, delay ? 'pending' : 'revealed'],
      [10 + delay, 'revealed'], [10 + delay + 1, 'revealed'], [Number.MAX_SAFE_INTEGER, 'revealed']]) {
      assert.equal(replay(draft, log, day).stage, stage)
    }
    if (delay) {
      assert.equal(replay(draft, log, 10 + delay - 1).stage, 'pending')
      for (const day of [10, 10 + delay, 500]) assert.equal(replay(draft, [...log, reveal], day).stage, 'revealed')
    } else invalid([...log, reveal], 10, draft)
  }
})

test('malformed days, containers and events are rejected with TypeError', () => {
  for (const day of [-1, 1.5, NaN, Infinity, 2 ** 53, '1', null, undefined, 1n, new Date(0)]) {
    assert.throws(() => replay(d, [], day), TypeError)
    invalid([examine, { ...commit(), day }])
  }
  invalid(decided('r01', 10), 9)
  for (const log of [null, undefined, {}, 'examine', new Set(), [,], Object.assign([], { extra: 1 })]) invalid(log)
  for (const event of [null, undefined, 'examine', 1, [], ['examine'], {}, { type: 'constructor' },
    { type: '__proto__' }, { type: ['examine'] }, { type: 'next' }, { type: 'examine', day: 0 },
    { type: 'ask' }, ask('q99'), ask('Q01'), ask(null), { ...ask('q01'), answer: 'x' }]) invalid([event])
  for (const patch of [{ action: 'a99' }, { action: 'r01' }, { reason: 'r99' }, { reason: undefined },
    { confidence: 'sure' }, { confidence: 'Medium' }, { score: 1 }, { [Symbol('x')]: 1 }]) {
    invalid([examine, commit('r01', 0, patch)])
  }
  const { day, ...withoutDay } = commit()
  invalid([examine, withoutDay])
})

test('inherited, hidden and computed fields are not read', () => {
  invalid([Object.create(examine)])
  invalid([Object.defineProperty({}, 'type', { value: 'examine', enumerable: false })])
  let reads = 0
  invalid([{ get type() { reads++; return 'examine' } }])
  assert.equal(reads, 0)
})

test('invalid drafts and errors reveal nothing about the case', () => {
  for (const draft of [null, {}, { ...d, status: 'clinician reviewed' }, { ...d, extra: 1 }]) invalid([], 0, draft)
  const [draft] = reworded(fixtures, 'SECRET-')
  for (const log of [[ask('SECRET-input')], [examine, examine], [{ ...examine, 'SECRET-key': 1 }]]) {
    assert.throws(() => replay(draft, log, 0), e => e instanceof TypeError && !e.message.includes('SECRET'))
  }
})

test('replay is pure, repeatable and returns a locked state', () => {
  const draft = deepFreeze(structuredClone(d)), log = deepFreeze([ask('q01'), ...decided()])
  const state = replay(draft, log, 1)
  assert.deepEqual(replay(draft, structuredClone(log), 1), state)
  assert.notEqual(replay(draft, log, 1), state)
  assert.throws(() => { state.decision.action = 'a02' }, TypeError)
  assert.throws(() => state.asked.push('q02'), TypeError)
  assert.equal(viewFor(draft, state, 'de').stage, 'pending')
})

test('append stamps the commit day and refuses duplicates, late reveals and preset days', () => {
  let log = append(d, [], ask('q01'), 4)
  assert.throws(() => append(d, log, ask('q01'), 4), TypeError)
  log = append(d, log, examine, 4)
  const { day, ...choice } = commit('r02')
  assert.throws(() => append(d, log, { ...choice, day: 0 }, 4), TypeError)
  assert.throws(() => append(d, log, reveal, 4), TypeError)
  const before = structuredClone(log)
  const done = append(d, log, choice, 4)
  assert.deepEqual(log, before)
  assert.equal(done.at(-1).day, 4)
  assert.throws(() => append(d, done, choice, 4), TypeError)
  assert.throws(() => append(d, done, choice, 5), TypeError)
  assert.equal(replay(d, append(d, done, reveal, 5), 5).stage, 'revealed')
  // On day 6 the result is already open. The log alone could not show that this event came late.
  assert.throws(() => append(d, done, reveal, 6), TypeError)
  for (const bad of [null, undefined, 'reveal', {}]) assert.throws(() => append(d, log, bad, 4), TypeError)
})

test('Second Look follows the reason, whatever the action, confidence or stage', () => {
  for (const action of ['a01', 'a02']) for (const confidence of ['low', 'high']) for (const day of [0, 5]) {
    const next = reason => suggest(fixtures, replay(d, decided(reason, 0, { action, confidence }), day), [])
    assert.equal(next('r01'), 'fx-002')
    assert.equal(next('r02'), 'fx-003')
  }
})

test('Second Look falls back in pack order, never repeats the visit and ends with null', () => {
  const pack = packOf(['history', 'safety', 'followup', 'followup'])
  const state = replay(pack[0], decided('r02'), 0)
  assert.equal(suggest(pack, state, []), 'fx-003')
  assert.equal(suggest(pack, state, ['fx-003']), 'fx-004')
  assert.equal(suggest(pack, state, ['fx-003', 'fx-004', 'fx-900', 'fx-003']), 'fx-002')
  assert.equal(suggest(pack, state, ['fx-002', 'fx-003', 'fx-004']), null)
  // Only the visit itself matches here, so the fallback applies.
  assert.equal(suggest(pack, replay(pack[0], decided('r01'), 0), []), 'fx-002')
  assert.equal(suggest([pack[0]], state, []), null)
  assert.equal(suggest([...pack].reverse(), state, []), 'fx-004')
  for (const log of [[], [ask('q01')], [examine]]) assert.equal(suggest(pack, replay(pack[0], log, 0), []), null)
})

test('Second Look rejects forged states, unknown visits and malformed exclusions', () => {
  const state = structuredClone(replay(d, decided(), 0))
  for (const forged of [null, {}, 'fx-001', { ...state, id: 'fx-404' }, { ...state, stage: 'history' },
    { ...state, stage: 'done' }, { ...state, decision: null }, { ...state, asked: ['q77'] }, { ...state, score: 1 },
    { ...state, decision: { ...state.decision, reason: 'r99' } }]) {
    assert.throws(() => suggest(fixtures, forged, []), TypeError)
  }
  for (const list of [undefined, null, 'fx-002', new Set(['fx-002']), [2], [''], [,]]) {
    assert.throws(() => suggest(fixtures, state, list), TypeError)
  }
  for (const pack of [[], null, [d, d], [d, {}]]) assert.throws(() => suggest(pack, state, []), TypeError)
  const frozen = deepFreeze(structuredClone(fixtures))
  assert.equal(suggest(frozen, deepFreeze(state), Object.freeze([])), 'fx-002')
})

test('engine modules import only the contract and use no clock, chance, storage or page', () => {
  const dir = new URL('../', import.meta.url)
  const files = readdirSync(dir).filter(name => name.endsWith('.mjs'))
  assert.ok(files.length >= 6)
  for (const name of files) {
    const source = readFileSync(new URL(name, dir), 'utf8')
    for (const [, path] of source.matchAll(/\bfrom '([^']+)'/g)) {
      assert.match(path, /^(\.\/[a-z-]+\.mjs|\.\.\/shared\/contract\.mjs)$/, name)
    }
    assert.doesNotMatch(source, /\bimport\(|\bDate\b|Math\.random|localStorage|sessionStorage|\bwindow\b|\bdocument\b|\bfetch\b|\bprocess\b/, name)
  }
})
