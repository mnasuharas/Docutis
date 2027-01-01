// One visit per hypothetical case. Persist identifiers and events only, scoped to this tab.
import { drafts, pack, resolveVisit } from './catalogue.mjs'
import { asOf, judge, focusOf, version, viewFor } from '../shared/contract.mjs'
import { append, trace, needsHandover, externalCourse } from '../engine/encounter.mjs'
import { append as appendShort, trace as traceShort } from '../compact/encounter.mjs'
import { viewFor as shortView } from '../compact/contract.mjs'
import { mixed, level, orderKey } from './rotation.mjs'

const finished = stage => stage === 'done' || stage === 'revealed'
const replay = (d, events, day) => (d.version === 1 ? traceShort : trace)(d, events, day)
const current = (session, id) => resolveVisit(session.visits.find(v => v.id === id) ?? drafts.get(id))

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
    if (!keysOf(v, 'events,id,openedOn,version') || !drafts.has(v.id) || v.version !== resolveVisit(v)?.version || ids.has(v.id)) bad('visit')
    if (!isDay(v.openedOn) || v.openedOn < opened || v.openedOn > data.day) bad('opening day')
    replay(resolveVisit(v), v.events, data.day)
    if (v.events.some(e => e.day !== undefined && e.day < v.openedOn)) bad('commit before opening')
    opened = v.openedOn
    ids.add(v.id)
  }
  if (new Set(data.seen).size !== data.seen.length || !data.seen.every(id => drafts.has(id) && finished(inspect(data, id).state.stage))) bad('receipt')
  return data
}

// One unreadable visit must not cost the others. Every visit kept has passed the full check.
export function recover(raw) {
  try { return { session: restore(raw), lost: false } } catch { /* Try visit by visit. */ }
  let session = fresh()
  try {
    const data = JSON.parse(raw)
    if (isDay(data.day) && data.day <= Number.MAX_SAFE_INTEGER - 4000) session.day = data.day
    for (const v of Array.isArray(data.visits) ? data.visits : []) {
      const next = { ...session, visits: [...session.visits, v] }
      try { session = restore(JSON.stringify(next)) } catch { /* This visit is dropped. */ }
    }
    if (Array.isArray(data.seen)) session.seen = [...new Set(data.seen.filter(id =>
      session.visits.some(v => v.id === id) && finished(inspect(session, id).state.stage)))]
    if (Array.isArray(data.former)) session.former = [...new Set(data.former.filter(id => drafts.has(id)))]
    restore(JSON.stringify(session))
    return { session, lost: true }
  } catch { return { session: fresh(), lost: true } }
}

// Keep V1 events with their original meanings. Do not treat an answer to a
// three-question visit as evidence for a V2 management decision.
export function migrate(raw) {
  try {
    const old = JSON.parse(raw)
    if (!Array.isArray(old.visits)) return fresh()
    const visits = old.visits.filter(v => v?.version === 1)
    return recover(JSON.stringify({ ...fresh(), day: old.day, visits, seen: old.seen })).session
  } catch { return fresh() }
}

function inspect(session, id) {
  return replay(current(session, id), session.visits.find(v => v.id === id)?.events ?? [], session.day)
}

const numbers = new Map([...pack].sort((a,b) => orderKey(a.id, -1) - orderKey(b.id, -1)).map((d,i) => [d.id,i+1]))
export const number = id => numbers.get(id)
export function model(session, id, lang) {
  const d = current(session, id), { state, requested } = inspect(session, id)
  if (d.version === 1) return { ...shortView(d, state, lang), compact: true, previous: d !== drafts.get(id) }
  const view = viewFor(d, state, lang)
  if (view.scene && externalCourse(d,state)) {
    view.external = true
    if (!requested && needsHandover(d,state)) {
      view.needsReport = true
      delete view.scene
      view.steps = view.steps.filter(s => s.visit === 1)
    }
    // Keep the learner's decisions, never copy external findings into the consultation note.
    if (view.report) for (const note of Object.values(view.report.documentation))
      note.review = note.review.slice(view.scene.findings.length)
  }
  // Never leave an unsafe initial plan unflagged across a simulated wait.
  if (state.stage === 'waiting') {
    const feedback = d.steps.filter(s => s.visit === 1).flatMap(s => {
      const decision = state.decisions[s.id]
      const known = asOf(state, s.id)
      return s.options.filter(o => decision.picks.includes(o.id) && judge(o, known).grade === 'unsafe')
        .map(o => o.label[lang])
    })
    if (feedback.length) view.stop = feedback
  }
  delete view.level
  return view
}

export function record(session, id, event) {
  const draft = current(session, id), visits = session.visits.slice()
  if (event.type === 'commit' && draft.version === 2) {
    const {state,requested} = inspect(session,id)
    if (!requested && needsHandover(draft,state)) throw Error('Request the separate follow-up record first')
  }
  let index = visits.findIndex(v => v.id === id)
  if (index === -1) {
    index = visits.length
    visits.push({ id, version: draft.version, openedOn: session.day, events: [] })
  }
  visits[index] = { ...visits[index], events: (draft.version === 1 ? appendShort : append)(draft, visits[index].events, event, session.day) }
  return { ...session, visits }
}

// Start one case again. Everything else stays.
export const again = (session, id) => ({ ...session, visits: session.visits.filter(v => v.id !== id), seen: session.seen.filter(x => x !== id) })

export function acknowledge(session, id) {
  if (!finished(inspect(session, id).state.stage) || session.seen.includes(id)) return session
  return { ...session, seen: [...session.seen, id] }
}

export function nextId(session, id) {
  const d = current(session, id), { state } = inspect(session, id)
  const focus = d.version === 1 ? d.reasons.find(r => r.id === state.decision?.reason)?.nextSkill : focusOf(d, state)
  const remaining = mixed(pack.filter(x => x.id !== id && !session.visits.some(v => v.id === x.id)), session.day, id)
  const eligible = level(id) === 0 && remaining.some(x => level(x.id)) ? remaining.filter(x => level(x.id)) : remaining
  return (eligible.find(x => x.skill === focus) ?? eligible[0])?.id ?? null
}

export function queue(session, lang) {
  const rows = pack.map(({id}) => {
    const started = session.visits.find(v => v.id === id)
    const d = started ? resolveVisit(started) : drafts.get(id)
    const { state, dueOn } = started ? replay(d,started.events,session.day) : { state: { stage: 'open' } }
    const group = finished(state.stage) ? (session.seen.includes(id) ? 'read' : 'ready')
      : state.stage === 'return' ? 'ready' : ['waiting', 'pending'].includes(state.stage) ? 'waiting'
      : started ? 'resume' : 'new'
    return { id, number: number(id), section: state.stage === 'pending' ? 'pending' : group === 'ready' && finished(state.stage) ? 'results' : group, who: d.patient?.who[lang], visit: d.patient?.visit[lang],
      opening: d.opening?.[lang] ?? d.complaint[lang].split(' · ').at(-1), group,
      dueOn: group === 'waiting' ? dueOn : null, when: group === 'waiting' ? d.followup?.when[lang] : null,
      former: session.former.includes(id) }
  })
  return [...rows.filter(r => r.group !== 'new'), ...mixed(rows.filter(r => r.group === 'new'), session.day, session.visits.at(-1)?.id)]
}
