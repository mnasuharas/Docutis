import { confidence, validateDraft } from './contract.mjs'
import { check, freeze, isDay, list, own, take } from '../engine/strict.mjs'

const fields = new Map([
  ['ask', ['type', 'id']],
  ['examine', ['type']],
  ['commit', ['type', 'action', 'reason', 'confidence', 'day']],
  ['reveal', ['type']]
])

// The public state plus the calendar facts that the journal and planner need.
export function trace(draft, events, day) {
  validateDraft(draft)
  check(isDay(day), 'day')
  const known = (rows, id) => rows.some(row => row.id === id)
  const asked = []
  let stage = 'history', decision = null, committedOn = null, early = false

  for (const [i, raw] of list(events, 'events').entries()) {
    const at = 'events[' + i + ']'
    const type = own(raw, 'type')
    check(fields.has(type), at + ' type')
    const event = take(raw, fields.get(type), at + ' fields')
    if (type === 'ask') {
      check(stage === 'history', at + ' stage')
      check(known(draft.history, event.id) && !asked.includes(event.id), at + ' question')
      asked.push(event.id)
    } else if (type === 'examine') {
      check(stage === 'history', at + ' stage')
      stage = 'exam'
    } else if (type === 'commit') {
      check(stage === 'exam', at + ' stage')
      check(known(draft.actions, event.action) && known(draft.reasons, event.reason) &&
        confidence.includes(event.confidence), at + ' selection')
      check(isDay(event.day) && event.day <= day, at + ' day')
      decision = { action: event.action, reason: event.reason, confidence: event.confidence }
      committedOn = event.day
      // Without a delay the visit is never pending, so no reveal event can follow.
      stage = draft.delayDays ? 'pending' : 'revealed'
    } else {
      check(stage === 'pending', at + ' stage')
      stage = 'revealed'
      early = true
    }
  }
  if (stage === 'pending' && day - committedOn >= draft.delayDays) stage = 'revealed'

  return freeze({
    state: { id: draft.id, stage, asked, decision },
    committedOn, early, dueOn: decision && committedOn + draft.delayDays
  })
}

export const replay = (draft, events, day) => trace(draft, events, day).state

// Adds one learner event as emitted by the UI and returns a new log. The commit day is stamped here.
// Reveal events carry no day, so only this step can tell that a result was already due.
export function append(draft, events, event, day) {
  const { stage } = replay(draft, events, day)
  const type = own(event, 'type')
  check(type !== 'reveal' || stage === 'pending', 'event stage')
  const next = type === 'commit'
    ? { ...take(event, fields.get(type).slice(0, -1), 'event fields'), day }
    : event
  const log = [...events, next]
  replay(draft, log, day)
  return freeze(log.map(row => ({ ...row })))
}
