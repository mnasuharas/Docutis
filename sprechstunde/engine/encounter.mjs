import { available, confidence, stepOpen, validateDraft } from '../shared/contract.mjs'
import { check, freeze, ids, isDay, list, own, take } from './strict.mjs'

const fields = new Map([
  ['ask', ['type', 'id']],
  ['examine', ['type', 'id']],
  ['test', ['type', 'id']],
  ['commit', ['type', 'step', 'picks', 'confidence', 'day']],
  ['request', ['type', 'day']],
  ['resume', ['type']]
])
const checked = new WeakSet()

// Replays one visit from its raw events. The state is never stored.
export function trace(draft, events, day) {
  if (!checked.has(draft)) { validateDraft(draft); if (Object.isFrozen(draft)) checked.add(draft) }
  check(isDay(day), 'day')
  const state = { id: draft.id, stage: 'open', asked: [], examined: [], ordered: [], decisions: {}, late: [] }
  const gather = { ask: [draft.history, state.asked], examine: [draft.exam, state.examined], test: [draft.tests, state.ordered] }
  const settle = () => {
    const done = Object.keys(state.decisions).length, first = draft.steps.filter(s => s.visit === 1).length
    if (done < first) return
    if (done === draft.steps.length) state.stage = 'done'
    else if (state.stage === 'open') state.stage = draft.followup.delayDays ? 'waiting' : 'return'
  }
  let requested = false
  let committedOn = null, dueOn = null, early = false, last = 0

  for (const [i, raw] of list(events, 'events').entries()) {
    const at = 'events[' + i + ']', type = own(raw, 'type')
    check(fields.has(type), at + ' type')
    const event = take(raw, fields.get(type), at + ' fields')
    if (gather[type]) {
      const [rows, got] = gather[type], row = rows.find(r => r.id === event.id)
      check(state.stage === 'open', at + ' stage')
      check(row && !got.includes(event.id) && available(row, state) && (type !== 'test' || state.examined.length), at + ' ' + type)
      got.push(event.id)
      // Deciding on urgency before the history is not a fault. Late means after a diagnosis was named.
      if (draft.steps.some(s => s.kind === 'differential' && state.decisions[s.id])) state.late.push(event.id)
    } else if (type === 'request') {
      check(isDay(event.day) && event.day <= day && event.day >= last, at + ' day')
      if (state.stage === 'waiting' && event.day >= dueOn) state.stage = 'return'
      check(!requested && needsHandover(draft, state), at + ' handover')
      requested = true
      last = event.day
    } else if (type === 'commit') {
      check(isDay(event.day) && event.day <= day && event.day >= last, at + ' day')
      // A second visit opens by itself once its day has come.
      if (state.stage === 'waiting' && event.day >= dueOn) state.stage = 'return'
      const step = stepOpen(draft, state)
      check(step && step.id === event.step, at + ' step')
      const picks = ids(event.picks, at + ' picks')
      check(picks.length >= step.pick[0] && picks.length <= step.pick[1] && new Set(picks).size === picks.length &&
        picks.every(id => step.options.some(o => o.id === id && available(o, state))), at + ' selection')
      check(step.ranked ? confidence.includes(event.confidence) : event.confidence === null, at + ' confidence')
      // What was known at this moment. A question asked later never improves an earlier decision.
      state.decisions[step.id] = { picks, confidence: event.confidence, known: [state.asked.length, state.examined.length, state.ordered.length] }
      last = committedOn = event.day
      const before = state.stage
      settle()
      if (before === 'open' && state.stage === 'waiting') dueOn = event.day + draft.followup.delayDays
    } else {
      check(state.stage === 'waiting', at + ' stage')
      state.stage = 'return'
      early = true
    }
  }
  if (state.stage === 'waiting' && day >= dueOn) state.stage = 'return'
  return freeze({ state, committedOn, early, dueOn, ...(requested ? { requested } : {}) })
}

export const replay = (draft, events, day) => trace(draft, events, day).state

// Adds one learner event as emitted by the UI and returns a new log. The commit day is stamped here.
export function append(draft, events, event, day) {
  const type = own(event, 'type')
  const { stage } = replay(draft, events, day)
  // Resume carries no day, so only this step can tell that the appointment was already due.
  check(type !== 'resume' || stage === 'waiting', 'event stage')
  const next = type === 'commit' || type === 'request' ? { ...take(event, fields.get(type).slice(0, -1), 'event fields'), day } : event
  const log = [...events, next]
  replay(draft, log, day)
  return freeze(structuredClone(log))
}

// Fixed teaching continuations can include a separate team's investigations.
// Do not infer the order from a management choice or add it to the learner's chart.
export function externalCourse(draft, state) {
  const n = Number(draft.id.slice(4))
  return (n === 8 || n === 11 || (n >= 751 && n <= 762) || (n >= 851 && n <= 900)) &&
    draft.tests.some(t => t.timing !== 'none' && !state.ordered.includes(t.id))
}
export function needsHandover(draft, state) {
  return state.stage === 'return' && externalCourse(draft, state) &&
    !draft.steps.some(s => s.visit === 2 && state.decisions[s.id])
}
