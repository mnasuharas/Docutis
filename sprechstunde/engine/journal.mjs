import { validatePack } from '../shared/contract.mjs'
import { trace } from './encounter.mjs'
import { check, freeze, isDay, list, options, take } from './strict.mjs'

export const finished = row => row.state.stage === 'revealed'

// Optional caller knowledge: which drafts show the same lesion, and a neutral subject code for mixing.
export function readLinks(pack, links) {
  const known = new Map()
  for (const [i, raw] of list(links, 'links').entries()) {
    const row = take(raw, ['id', 'lesion', 'subject'], 'links[' + i + ']')
    const text = value => typeof value === 'string' && value.trim() !== ''
    check(pack.some(d => d.id === row.id) && !known.has(row.id) && text(row.lesion) &&
      (row.subject === null || text(row.subject)), 'links[' + i + ']')
    known.set(row.id, row)
  }
  return {
    lesionOf: id => known.get(id)?.lesion ?? id,
    subjectOf: id => known.get(id)?.subject ?? null
  }
}

// Replays every visit from raw events. Internal: rows hold drafts and must not reach a learner view.
export function readJournal(pack, visits, day, { lesionOf }) {
  check(isDay(day), 'day')
  const rows = []
  for (const [visit, raw] of list(visits, 'visits').entries()) {
    const at = 'visits[' + visit + ']'
    const { id, version, openedOn, events } = take(raw, ['id', 'version', 'openedOn', 'events'], at)
    const draft = pack.find(d => d.id === id)
    check(draft && draft.version === version, at + ' draft')
    check(isDay(openedOn) && openedOn <= day && openedOn >= (rows.at(-1)?.openedOn ?? 0), at + ' day')
    const row = { visit, draft, openedOn, lesion: lesionOf(id), ...trace(draft, events, day) }
    check(row.committedOn === null || row.committedOn >= openedOn, at + ' commit day')
    // A lesion returns only after its previous result could have been open.
    const before = rows.filter(r => r.lesion === row.lesion)
    check(before.every(r => r.state.decision && (r.early ? r.committedOn : r.dueOn) <= openedOn),
      at + ' overlaps an open visit')
    rows.push({ ...row, exposure: before.length ? 'repeat' : 'first' })
  }
  return rows
}

export function open(input, defaults = {}) {
  const o = options(input, ['pack', 'visits', 'day'], { links: [], ...defaults })
  validatePack(o.pack)
  const links = readLinks(o.pack, o.links)
  return { ...o, ...links, rows: readJournal(o.pack, o.visits, o.day, links) }
}

const byDay = key => (a, b) => a[key] - b[key] || a.visit - b.visit

// Committed decisions in calendar order, as ids. Texts come from viewFor, which guards the stage.
export function decisionHistory(input) {
  return freeze(open(input).rows.filter(r => r.state.decision).sort(byDay('committedOn')).map(r => ({
    visit: r.visit, id: r.draft.id, version: r.draft.version, exposure: r.exposure,
    openedOn: r.openedOn, decidedOn: r.committedOn,
    // What the learner opened. Events do not record what was noticed.
    observation: { asked: r.state.asked, examined: true },
    // Contract v1 has no event for a differential or working diagnosis, so none is inferred.
    interpretation: null,
    action: r.state.decision.action,
    rationale: r.state.decision.reason,
    confidence: r.state.decision.confidence,
    // An early reveal has no day of its own in contract v1.
    result: {
      status: finished(r) ? 'available' : 'waiting', dueOn: r.dueOn,
      opened: r.early ? 'early' : finished(r) ? 'scheduled' : null
    }
  })))
}

// Results still under way, and those that arrived on schedule after the day of the last look.
export function inbox(input) {
  const { rows, day, since } = open(input, { since: null })
  check(since === null || (isDay(since) && since <= day), 'since')
  const item = r => ({ visit: r.visit, id: r.draft.id, decidedOn: r.committedOn, dueOn: r.dueOn })
  const committed = rows.filter(r => r.state.decision && !r.early).sort(byDay('dueOn'))
  return freeze({
    waiting: committed.filter(r => !finished(r)).map(item),
    arrived: committed.filter(r => finished(r) && (since === null || r.dueOn > since)).map(item)
  })
}
