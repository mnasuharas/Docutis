import test from 'node:test'
import assert from 'node:assert/strict'
import { readdirSync, readFileSync } from 'node:fs'
import { inspect } from 'node:util'
import * as engine from '../index.mjs'
import { append, trace } from '../encounter.mjs'
import { viewFor } from '../../shared/contract.mjs'
import { ask, commit, deepFreeze, examine, first, fixtures, order, packOf, resume, reworded } from './support.mjs'

const { replay, suggest } = engine
const [d] = fixtures
const invalid = (log, day = 9, draft = d) => assert.throws(() => replay(draft, log, day), TypeError, inspect(log))

test('the public entry exports the two contract functions only', () => {
  assert.deepEqual(Object.keys(engine).sort(), ['replay', 'suggest'])
})

test('a visit moves from open to waiting, review and end, with history optional', () => {
  assert.deepEqual(replay(d, [], 0), { id: 'fx-001', stage: 'open', asked: [], examined: [], ordered: [], decisions: {}, late: [] })
  assert.deepEqual(replay(d, [ask('q02'), ask('q01')], 0).asked, ['q02', 'q01'])
  const log = first(3)
  assert.equal(replay(d, log.slice(0, 2), 3).stage, 'open')
  assert.equal(replay(d, log, 4).stage, 'waiting')
  assert.equal(replay(d, log, 5).stage, 'return')
  assert.equal(trace(d, log, 3).dueOn, 5)
  const all = [...log, commit('d03', ['a02'], 5)]
  assert.equal(replay(d, all, 5).stage, 'done')
  const known = [0, 1, 0]
  assert.deepEqual(replay(d, all, 5).decisions, { d01: { picks: ['a01'], confidence: 'medium', known }, d02: { picks: ['a02'], confidence: null, known }, d03: { picks: ['a02'], confidence: null, known } })
})

test('every sequence up to five events matches the documented grammar', () => {
  const events = { a: ask('q01'), e: examine(), t: order(), c: commit('d01'), m: commit('d02', ['a02']), r: resume, z: commit('d03') }
  // Questions, examinations and tests come in any order while the first visit is open. A test and any decision need an examination first.
  const allowed = key => {
    let used = '', decided = '', resumed = false
    for (const k of key) {
      const waiting = decided === 'cm' && !resumed
      if ('aet'.includes(k)) { if (used.includes(k) || decided.length > 1 || (k === 't' && !used.includes('e'))) return false; used += k }
      else if (k === 'c') { if (decided || !used.includes('e')) return false; decided = 'c' }
      else if (k === 'm') { if (decided !== 'c') return false; decided = 'cm' }
      else if (k === 'r') { if (!waiting) return false; resumed = true }
      else { if (decided !== 'cm' || !resumed) return false; decided = 'cmz' }
    }
    return true
  }
  let valid = 0, total = 0
  const walk = key => {
    total++
    const log = [...key].map(k => events[k])
    if (allowed(key)) { valid++; replay(d, log, 0) } else invalid(log, 0)
    if (key.length < 5) for (const k of Object.keys(events)) walk(key + k)
  }
  walk('')
  assert.equal(total, 19608)
  assert.ok(valid > 30)
})

test('a follow-up question opens only after the answer that leads to it', () => {
  invalid([ask('q03')])
  invalid([ask('q01'), ask('q03')])
  assert.deepEqual(replay(d, [ask('q02'), ask('q03')], 0).asked, ['q02', 'q03'])
  const options = log => viewFor(d, replay(d, [examine(), ...log, commit('d01')], 0), 'de').steps.at(-1).options.map(o => o.id).sort()
  assert.deepEqual(options([]), ['a01', 'a02'])
  assert.deepEqual(options([ask('q02'), ask('q03')]), ['a01', 'a02', 'a03'])
  invalid([examine(), commit('d01'), commit('d02', ['a03'])])
})

test('the review scene depends on the earlier plan and replays identically', () => {
  const scene = plan => viewFor(d, replay(d, [...first(0, plan), resume], 0), 'en').scene.text
  assert.equal(scene('a01'), 'Scene after plan one')
  assert.equal(scene('a02'), 'General scene')
  assert.equal(scene('a01'), scene('a01'))
})

test('questions after the first diagnosis are accepted and recorded as late', () => {
  const s = replay(d, [examine(), commit('d01'), ask('q01'), examine('e02')], 0)
  assert.deepEqual(s.late, ['q01', 'e02'])
  invalid([...first(), ask('q01')], 0)
})

test('an emergency opens its first decision at once and answers it before anything else', () => {
  const [acute] = packOf(1, x => { x.urgent = true; x.followup.delayDays = 0 })
  const state = replay(acute, [commit('d01', ['a02'])], 0), view = viewFor(acute, state, 'de')
  assert.equal(view.steps[0].options.find(o => o.id === 'a02').grade, 'incomplete')
  assert.ok(view.steps[0].options.find(o => o.id === 'a02').why.text)
  // Without examination the next decision stays closed, and it carries no grades once open.
  assert.equal(view.steps.length, 1)
  const next = viewFor(acute, replay(acute, [commit('d01'), examine()], 0), 'de').steps[1]
  assert.ok(next.options.every(o => !('grade' in o)))
  assert.equal(replay(acute, [commit('d01'), examine(), commit('d02', ['a02'])], 0).stage, 'return')
  assert.throws(() => packOf(1, x => { x.urgent = true }))
  // The same choice stays silent in a visit that is not urgent.
  assert.ok(viewFor(d, replay(d, [examine(), commit('d01', ['a02'])], 0), 'de').steps[0].options.every(o => !('grade' in o)))
})

test('malformed days, containers and events are rejected with TypeError', () => {
  for (const day of [-1, 1.5, NaN, Infinity, 2 ** 53, '1', null, undefined, 1n, new Date(0)]) {
    assert.throws(() => replay(d, [], day), TypeError)
    invalid([examine(), commit('d01', ['a01'], day === undefined ? null : day)])
  }
  invalid(first(10), 9)
  for (const log of [null, undefined, {}, 'examine', new Set(), [,], Object.assign([], { extra: 1 })]) invalid(log)
  for (const event of [null, undefined, 'examine', 1, [], ['examine'], {}, { type: 'constructor' }, { type: '__proto__' }, { type: ['examine'] }, { type: 'reveal' },
    { type: 'examine' }, { ...examine(), day: 0 }, { type: 'ask' }, ask('q99'), ask('Q01'), ask('e01'), ask(null), { ...ask('q01'), answer: 'x' }]) invalid([event])
  for (const [picks, rest] of [[['a99']], [[]], [['a01', 'a01']], [['a01', 'a02', 'a03']], ['a01'], [null], [['a01'], { confidence: 'sure' }], [['a01'], { confidence: null }], [['a01'], { score: 1 }], [['a01'], { [Symbol('x')]: 1 }]])
    invalid([examine(), commit('d01', picks, 0, rest)])
  invalid([examine(), commit('d02', ['a01'])])
  invalid([examine(), commit('d01'), commit('d02', ['a01'], 0, { confidence: 'low' })])
})

test('inherited, hidden and computed fields are not read', () => {
  invalid([Object.create(examine())])
  invalid([Object.defineProperty({ id: 'e01' }, 'type', { value: 'examine', enumerable: false })])
  let reads = 0
  invalid([{ id: 'e01', get type() { reads++; return 'examine' } }])
  assert.equal(reads, 0)
})

test('invalid drafts and errors reveal nothing about the case', () => {
  for (const draft of [null, {}, { ...d, status: 'clinician reviewed' }, { ...d, extra: 1 }]) invalid([], 0, draft)
  const draft = reworded(d, 'SECRET-')
  for (const log of [[ask('SECRET-input')], [examine(), examine()], [{ ...examine(), 'SECRET-key': 1 }]])
    assert.throws(() => replay(draft, log, 0), e => e instanceof TypeError && !e.message.includes('SECRET'))
})

test('replay is pure, repeatable and returns a locked state', () => {
  const draft = deepFreeze(structuredClone(d)), log = deepFreeze([ask('q01'), ...first()]), state = replay(draft, log, 1)
  assert.deepEqual(replay(draft, structuredClone(log), 1), state)
  assert.notEqual(replay(draft, log, 1), state)
  assert.throws(() => { state.decisions.d01.picks = [] }, TypeError)
  assert.throws(() => state.asked.push('q02'), TypeError)
})

test('append stamps the commit day and refuses duplicates, late resumes and preset days', () => {
  const add = (log, event, day = 4) => append(d, log, event, day)
  let log = add(add([], ask('q01')), examine())
  assert.throws(() => add(log, ask('q01')), TypeError)
  const { day, ...choice } = commit('d01'), { day: other, ...plan } = commit('d02', ['a02'])
  assert.throws(() => add(log, { ...choice, day: 0 }), TypeError)
  assert.throws(() => add(log, resume), TypeError)
  const before = structuredClone(log)
  const done = add(add(log, choice), plan)
  assert.deepEqual(log, before)
  assert.equal(done.at(-1).day, 4)
  assert.throws(() => add(done, plan), TypeError)
  assert.equal(replay(d, add(done, resume, 5), 5).stage, 'return')
  // On day 6 the review is already open. The log alone could not show that this event came late.
  assert.throws(() => add(done, resume, 6), TypeError)
  for (const bad of [null, undefined, 'resume', {}]) assert.throws(() => add(log, bad), TypeError)
})

test('Second Look follows what the visit left open and falls back in pack order', () => {
  const skills = ['communication', 'history', 'followup', 'safety', 'differential', 'morphology']
  const pack = packOf(6, (x, i) => { x.skill = skills[i] })
  const end = (gather, picks = 'a01', plan = 'a02') => replay(pack[0], [...gather, commit('d01', [picks]), commit('d02', [plan]), resume, commit('d03')], 0)
  const everything = [ask('q01'), ask('q02'), ask('q03'), examine(), examine('e02')], next = (...a) => pack.find(x => x.id === suggest(pack, end(...a), [])).skill
  assert.equal(next(everything), 'followup')
  assert.equal(next([ask('q01'), examine()]), 'safety', 'a safety question was left out')
  assert.equal(next(everything, 'a02'), 'differential')
  assert.equal(next(everything.slice(1)), 'history')
  assert.equal(next([ask('q01'), ask('q02'), ask('q03'), examine('e02')]), 'morphology')
  assert.equal(next([examine()], 'a01', 'a01'), 'safety', 'an unsafe plan comes first')
  const state = end(everything)
  assert.equal(suggest(pack, state, ['fx-003']), 'fx-002')
  assert.equal(suggest(pack, state, pack.map(x => x.id)), null)
  assert.equal(suggest([pack[0]], state, []), null)
})

test('Second Look rejects forged states, unknown visits and malformed exclusions', () => {
  const state = structuredClone(replay(d, first(), 0))
  for (const forged of [null, {}, 'fx-001', { ...state, id: 'fx-404' }, { ...state, stage: 'open' }, { ...state, stage: 'done' }, { ...state, decisions: {} }, { ...state, asked: ['q77'] }, { ...state, score: 1 },
    { ...state, decisions: { ...state.decisions, d02: { picks: ['a99'], confidence: null } } }]) assert.throws(() => suggest(fixtures, forged, []), TypeError)
  for (const list of [undefined, null, 'fx-002', new Set(['fx-002']), [2], [''], [,]]) assert.throws(() => suggest(fixtures, state, list), TypeError)
  for (const pack of [[], null, [d, d], [d, {}]]) assert.throws(() => suggest(pack, state, []), TypeError)
})

test('engine modules import only the contract and use no clock, chance, storage or page', () => {
  const dir = new URL('../', import.meta.url), files = readdirSync(dir).filter(name => name.endsWith('.mjs'))
  assert.deepEqual(files.sort(), ['encounter.mjs', 'index.mjs', 'second-look.mjs', 'strict.mjs'])
  for (const name of files) {
    const source = readFileSync(new URL(name, dir), 'utf8')
    for (const [, path] of source.matchAll(/\bfrom '([^']+)'/g)) assert.match(path, /^(\.\/[a-z-]+\.mjs|\.\.\/shared\/contract\.mjs)$/, name)
    assert.doesNotMatch(source, /\bimport\(|\bDate\b|Math\.random|localStorage|sessionStorage|\bwindow\b|\bdocument\b|\bfetch\b|\bprocess\b/, name)
  }
})
