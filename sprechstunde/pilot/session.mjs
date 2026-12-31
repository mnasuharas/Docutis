// One visit per hypothetical case. Persist identifiers and events only, scoped to this tab.
import { simulations } from '../simulations/index.mjs'
import { validatePack, version, viewFor } from '../shared/contract.mjs'
import { append, trace } from '../engine/encounter.mjs'
import { suggest } from '../engine/second-look.mjs'

const pack = validatePack(simulations)
const drafts = new Map(pack.map(d => [d.id, d]))
if (pack.some(d => d.kind !== 'simulation')) throw new TypeError('Unexpected draft kind')

export const fresh = () => ({ format: version, day: 0, visits: [], seen: [], former: [] })
const isDay = n => Number.isSafeInteger(n) && n >= 0
const keysOf = (value, keys) => value && typeof value === 'object' && !Array.isArray(value) && Object.keys(value).sort().join() === keys

export function restore(raw) {
  const data = JSON.parse(raw)
  const bad = why => { throw new TypeError('Invalid session: ' + why) }
  if (!keysOf(data, 'day,format,former,seen,visits') || data.format !== version) bad('shape')
  if (!isDay(data.day) || data.day > Number.MAX_SAFE_INTEGER - 4000) bad('day')
  if (![data.visits, data.seen, data.former].every(Array.isArray) || data.visits.length > pack.length ||
    !data.former.every(id => drafts.has(id)) || new Set(data.former).size !== data.former.length) bad('lists')
  let opened = 0
  const ids = new Set()
  for (const v of data.visits) {
    if (!keysOf(v, 'events,id,openedOn,version') || !drafts.has(v.id) || v.version !== version || ids.has(v.id)) bad('visit')
    if (!isDay(v.openedOn) || v.openedOn < opened || v.openedOn > data.day) bad('opening day')
    trace(drafts.get(v.id), v.events, data.day)
    if (v.events.some(e => e.type === 'commit' && e.day < v.openedOn)) bad('commit before opening')
    opened = v.openedOn
    ids.add(v.id)
  }
  if (new Set(data.seen).size !== data.seen.length || !data.seen.every(id => drafts.has(id) && inspect(data, id).state.stage === 'done')) bad('receipt')
  return data
}

// One unreadable visit must not cost the others. Every visit kept has passed the full check.
export function recover(raw) {
  try { return { session: restore(raw), lost: false } } catch { /* Try visit by visit. */ }
  let session = fresh()
  try {
    const data = JSON.parse(raw)
    if (isDay(data.day)) session.day = data.day
    for (const v of Array.isArray(data.visits) ? data.visits : []) {
      const next = { ...session, visits: [...session.visits, v] }
      try { session = restore(JSON.stringify(next)) } catch { /* This visit is dropped. */ }
    }
    restore(JSON.stringify(session))
    return { session, lost: true }
  } catch { return { session: fresh(), lost: true } }
}

// Version 1 stored three-question visits. Their ids mean something else now, so answers are not carried over.
// Only the fact that a visit was finished earlier is kept, and nothing of an unreadable record.
export function migrate(raw) {
  try {
    const old = JSON.parse(raw)
    const done = old.visits.filter(v => v.version === 1 && drafts.has(v.id) && Array.isArray(v.events) && v.events.some(e => e.type === 'commit')).map(v => v.id)
    return { ...fresh(), former: [...new Set(done)] }
  } catch { return fresh() }
}

function inspect(session, id) {
  return trace(drafts.get(id), session.visits.find(v => v.id === id)?.events ?? [], session.day)
}

export const number = id => pack.findIndex(d => d.id === id) + 1
export const model = (session, id, lang) => viewFor(drafts.get(id), inspect(session, id).state, lang)

export function record(session, id, event) {
  const draft = drafts.get(id), visits = session.visits.slice()
  let index = visits.findIndex(v => v.id === id)
  if (index === -1) {
    index = visits.length
    visits.push({ id, version: draft.version, openedOn: session.day, events: [] })
  }
  visits[index] = { ...visits[index], events: append(draft, visits[index].events, event, session.day) }
  return { ...session, visits }
}

// Start one case again. Everything else stays.
export const again = (session, id) => ({ ...session, visits: session.visits.filter(v => v.id !== id), seen: session.seen.filter(x => x !== id) })

export function acknowledge(session, id) {
  if (inspect(session, id).state.stage !== 'done' || session.seen.includes(id)) return session
  return { ...session, seen: [...session.seen, id] }
}

export const nextId = (session, id) => suggest(pack, inspect(session, id).state, session.visits.map(v => v.id))

export function queue(session, lang) {
  return pack.map((d, i) => {
    const { state, dueOn } = inspect(session, d.id)
    const begun = state.asked.length || state.examined.length || Object.keys(state.decisions).length
    const group = state.stage === 'done' ? (session.seen.includes(d.id) ? 'read' : 'ready')
      : state.stage === 'return' ? 'ready' : state.stage === 'waiting' ? 'waiting' : begun ? 'resume' : 'new'
    return { id: d.id, number: i + 1, who: d.patient.who[lang], visit: d.patient.visit[lang], opening: d.opening[lang], level: d.level, urgent: d.urgent, group,
      dueOn: group === 'waiting' ? dueOn : null, when: group === 'waiting' ? d.followup.when[lang] : null, former: session.former.includes(d.id) }
  })
}
