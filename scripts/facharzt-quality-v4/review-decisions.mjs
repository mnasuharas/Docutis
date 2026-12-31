// Decisions of the physician review. Pure functions, used by the review page and by the tests.
// A decision belongs to one exact text. When the text changes, the decision shows as outdated and counts as open.
export const format = 'docutis-fach-review'
export const formatVersion = 1
export const choices = ['approved', 'revise', 'rejected']

export function fingerprint(value) {
  let a = 5381
  let b = 52711
  for (const ch of JSON.stringify(value)) {
    const c = ch.codePointAt(0)
    a = Math.imul(a, 33) ^ c
    b = Math.imul(b, 31) + c
  }
  return (a >>> 0).toString(36) + '-' + (b >>> 0).toString(36)
}

// 'pending' is never stored. No entry means that nobody has decided.
export function stateOf(item, decisions) {
  const d = Object.hasOwn(decisions, item.key) ? decisions[item.key] : null
  if (!d) return { state: 'pending', note: '' }
  if (d.fingerprint !== item.fingerprint) return { state: 'pending', stale: true, former: d.decision, note: d.note || '', at: d.at }
  return { state: d.decision || 'pending', note: d.note || '', at: d.at }
}

export function decide(decisions, item, decision, at, note) {
  const next = { ...decisions }
  const old = stateOf(item, decisions)
  const text = (note ?? old.note).slice(0, 2000)
  if (decision && !choices.includes(decision)) throw Error('Unknown decision')
  if (!decision && !text) delete next[item.key]
  else next[item.key] = { fingerprint: item.fingerprint, decision: decision || null, note: text, at }
  return next
}

export function exportDecisions(decisions, items, at, reviewer = '') {
  const known = new Map(items.map((i) => [i.key, i]))
  const rows = Object.entries(decisions).sort(([a], [b]) => (a < b ? -1 : 1)).map(([key, d]) => {
    const item = known.get(key)
    return { key, ...d, current: Boolean(item && item.fingerprint === d.fingerprint) }
  })
  return { format, formatVersion, exportedAt: at, reviewer: reviewer.slice(0, 120), decisions: rows }
}

const plain = (v) => v !== null && typeof v === 'object' && !Array.isArray(v)
// Newer decisions win. Unknown items are skipped, outdated ones are kept and shown as outdated.
export function importDecisions(text, items, existing = {}) {
  let data
  try {
    data = typeof text === 'string' ? JSON.parse(text) : text
  } catch {
    return { error: 'json' }
  }
  if (!plain(data) || data.format !== format || !Array.isArray(data.decisions)) return { error: 'format' }
  if (data.formatVersion !== formatVersion) return { error: 'version' }
  const known = new Map(items.map((i) => [i.key, i]))
  const decisions = { ...existing }
  const result = { imported: 0, outdated: 0, unknown: 0, invalid: 0, older: 0 }
  for (const d of data.decisions) {
    const ok = plain(d) && typeof d.key === 'string' && typeof d.fingerprint === 'string' && d.fingerprint.length < 40 &&
      (d.decision === null || choices.includes(d.decision)) && typeof d.note === 'string' && d.note.length <= 2000 &&
      Number.isFinite(d.at)
    if (!ok) { result.invalid++; continue }
    const item = known.get(d.key)
    if (!item) { result.unknown++; continue }
    const old = Object.hasOwn(existing, d.key) ? existing[d.key] : null
    if (old && old.at > d.at) { result.older++; continue }
    decisions[d.key] = { fingerprint: d.fingerprint, decision: d.decision, note: d.note, at: d.at }
    result.imported++
    if (item.fingerprint !== d.fingerprint) result.outdated++
  }
  return { decisions, result }
}

export function tally(items, decisions) {
  const t = { total: items.length, pending: 0, approved: 0, revise: 0, rejected: 0, stale: 0 }
  for (const i of items) {
    const s = stateOf(i, decisions)
    t[s.state]++
    if (s.stale) t.stale++
  }
  return t
}
