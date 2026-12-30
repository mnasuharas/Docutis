import { check, freeze, ids, isDay, list } from './strict.mjs'
import { finished, open } from './journal.mjs'

// Pacing defaults for an editorial pilot. They are not a validated learning schedule.
export const pacing = freeze({ size: 5, revisitGaps: [21, 45, 90] })

const nextSkill = row => row.draft.reasons.find(r => r.id === row.state.decision.reason).nextSkill

// Reasons that no later first visit has taken up yet: newest first, one per skill.
function openReasons(rows) {
  const requests = new Map()
  const decided = rows.filter(r => r.state.decision)
    .sort((a, b) => b.committedOn - a.committedOn || b.visit - a.visit)
  for (const row of decided) {
    const skill = nextSkill(row)
    const taken = rows.some(r => r.visit > row.visit && r.openedOn >= row.committedOn &&
      r.exposure === 'first' && r.draft.skill === skill)
    if (!taken && !requests.has(skill)) requests.set(skill, row)
  }
  return requests
}

// The last visit of each closed lesion with the day it may return. A lesion with an open visit waits.
function revisits(rows, gaps) {
  const lesions = new Map()
  for (const row of rows) lesions.set(row.lesion, [...(lesions.get(row.lesion) ?? []), row])
  return [...lesions.values()].filter(group => gaps.length && finished(group.at(-1))).map(group => {
    const last = group.at(-1)
    // An early reveal happened before dueOn on an unknown day, so dueOn never shortens the gap.
    return { row: last, from: last.dueOn + gaps[Math.min(group.length, gaps.length) - 1] }
  }).sort((a, b) => a.from - b.from || a.row.visit - b.row.visit)
}

/* Plans one session from the event log: unfinished visits, unseen cases that match an open reason,
   one delayed revisit, other unseen cases, then further revisits. The kind of an item is for the
   caller. Showing it to the learner would announce a known case. */
export function planSession(input) {
  const { pack, rows, day, lesionOf, subjectOf, ...o } =
    open(input, { excludedIds: [], size: pacing.size, revisitGaps: pacing.revisitGaps })
  check(Number.isSafeInteger(o.size) && o.size >= 1 && o.size <= 30, 'size')
  const gaps = list(o.revisitGaps, 'revisitGaps')
  check(gaps.every(gap => isDay(gap) && gap > 0), 'revisitGaps')
  const excluded = new Set(ids(o.excludedIds, 'excludedIds').map(lesionOf))

  const items = [], used = new Set(rows.map(r => r.lesion))
  const subjects = rows.map(r => subjectOf(r.draft.id))
  const room = () => o.size - items.length
  const add = (kind, id, visit, reasonVisit) => {
    items.push({ kind, id, visit, reasonVisit })
    used.add(lesionOf(id))
    if (kind !== 'resume') subjects.push(subjectOf(id))
  }
  // Avoid the previous subject, then take the least practised one. Pack order settles ties.
  const unseen = skill => {
    const rank = d => {
      const subject = subjectOf(d.id)
      return [Number(subjects.length > 0 && subjects.at(-1) === subject),
        subjects.filter(s => s === subject).length]
    }
    return pack.filter(d => !used.has(lesionOf(d.id)) && !excluded.has(lesionOf(d.id)) &&
      (skill === undefined || d.skill === skill)).map(d => ({ d, rank: rank(d) }))
      .sort((a, b) => a.rank[0] - b.rank[0] || a.rank[1] - b.rank[1])[0]?.d
  }

  for (const r of rows) {
    if (room() && !r.state.decision && !excluded.has(r.lesion)) add('resume', r.draft.id, r.visit, null)
  }
  const returning = revisits(rows, gaps).filter(r => !excluded.has(r.row.lesion))
  const due = returning.filter(r => r.from <= day)
  const revisit = () => {
    const { row } = due.shift()
    add('revisit', row.draft.id, row.visit, null)
  }

  // Keep one place for a due revisit when the session has more than one place left.
  const held = due.length && room() > 1 ? 1 : 0
  for (const [skill, row] of openReasons(rows)) {
    const match = room() > held && unseen(skill)
    if (match) add('transfer', match.id, null, row.visit)
  }
  if (held) revisit()
  for (let d; room() && (d = unseen());) add('new', d.id, null, null)
  while (room() && due.length) revisit()

  // First later day on which a result arrives or a closed lesion may return.
  const later = [...rows.filter(r => r.state.stage === 'pending').map(r => r.dueOn),
    ...returning.map(r => r.from)].filter(d => d > day && isDay(d))
  return freeze({ items, nextDay: later.length ? Math.min(...later) : null })
}
