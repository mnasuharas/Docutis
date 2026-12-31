import { illustrated } from './illustrated.mjs'
// One visit per hypothetical case. Persist identifiers and events only, scoped to this tab.
import { simulations } from '../simulations/index.mjs'
import { validatePack, viewFor } from '../shared/contract.mjs'
import { append, trace } from '../engine/encounter.mjs'
import { decisionHistory } from '../engine/journal.mjs'
import { suggest } from '../engine/second-look.mjs'

const pack = validatePack([...simulations, ...illustrated])
const drafts = new Map(pack.map(d => [d.id, d]))
if (pack.some(d => d.kind !== 'simulation')) throw new TypeError('Unexpected draft kind')

export const fresh = () => ({ day: 0, visits: [], seen: [] })

export function restore(raw) {
  const data = JSON.parse(raw)
  if (!data || Object.keys(data).sort().join() !== 'day,seen,visits' ||
      !Array.isArray(data.visits) || data.visits.length > pack.length ||
      new Set(data.visits.map(v => v.id)).size !== data.visits.length ||
      !Array.isArray(data.seen) || new Set(data.seen).size !== data.seen.length ||
      data.day > Number.MAX_SAFE_INTEGER - 91) throw new TypeError('Invalid session')
  const available = decisionHistory({ pack, day: data.day, visits: data.visits })
    .filter(d => d.result.status === 'available')
  if (!data.seen.every(id => available.some(d => d.id === id))) throw new TypeError('Invalid receipt')
  return data
}

function inspect(session, id) {
  const d = drafts.get(id)
  const visit = session.visits.find(v => v.id === id)
  return trace(d, visit?.events ?? [], session.day)
}

export function model(session, id, lang) {
  return viewFor(drafts.get(id), inspect(session, id).state, lang)
}

export function record(session, id, event) {
  const draft = drafts.get(id)
  const visits = session.visits.slice()
  let index = visits.findIndex(v => v.id === id)
  if (index === -1) {
    index = visits.length
    visits.push({ id, version: draft.version, openedOn: session.day, events: [] })
  }
  const previous = visits[index]
  visits[index] = { ...previous, events: append(draft, previous.events, event, session.day) }
  return { ...session, visits }
}

export function acknowledge(session, id) {
  if (inspect(session, id).state.stage !== 'revealed' || session.seen.includes(id)) return session
  return { ...session, seen: [...session.seen, id] }
}

export function nextId(session, id) {
  return suggest(pack, inspect(session, id).state, session.visits.map(v => v.id))
}

export function queue(session, lang) {
  return pack.map(d => {
    const { state, dueOn } = inspect(session, d.id)
    const group = state.stage === 'revealed' ? (session.seen.includes(d.id) ? 'read' : 'ready')
      : state.stage === 'pending' ? 'waiting' : state.asked.length || state.stage === 'exam' ? 'resume' : 'new'
    return { id: d.id, complaint: d.complaint[lang].split(' · ').slice(1).join(' · ') || d.complaint[lang],
      group, dueOn: group === 'waiting' ? dueOn : null }
  })
}
