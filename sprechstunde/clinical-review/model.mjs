// Local physician review: pure functions, no storage and no network.
// Nothing here can approve content. The public review register is never written.
export const format = 'docutis-sprechstunde-local-review-v1'
export const checks = ['clinical', 'language-de', 'language-tr', 'language-en', 'evidence', 'image']
export const answers = ['ok', 'correction']
export const verdicts = ['approved', 'approved_with_minor_corrections', 'changes_requested']
const versionPattern = /^sha256-v1:[0-9a-f]{64}$/
const filled = s => typeof s === 'string' && s.trim() !== ''
const day = s => /^\d{4}-\d{2}-\d{2}$/.test(s ?? '') && Number.isFinite(Date.parse(s + 'T00:00:00Z')) && new Date(s + 'T00:00:00Z').toISOString().slice(0, 10) === s
const need = (ok, why) => { if (!ok) throw new TypeError(why) }

// A saved offline copy can outlive the audit. Never relax a hold based on the device clock.
export function refreshCurrency(data, date) {
  const asOf = date > data.asOf ? date : data.asOf
  const left = until => (Date.parse(until) - Date.parse(asOf)) / 86400000
  data.expiry = data.sources.filter(s => s.validTo && left(s.validTo) <= data.expiryWarns)
    .map(({ id, title, validTo }) => ({ id, title, validTo, status: validTo < asOf ? 'expired' : 'expiring' }))
    .sort((a, b) => a.validTo.localeCompare(b.validTo))
  for (const item of data.items) {
    if (!item.state.startsWith('BLOCKED_') && item.nextExpiry && left(item.nextExpiry) <= data.expiryBlocks)
      item.state = 'NEEDS_SOURCE_VERIFICATION'
  }
}

export const checksFor = item => checks.filter(c => c !== 'image' || item.kind !== 'simulation')
export const blank = item => ({ contentVersion: item.contentVersion, checks: {}, verdict: null, corrections: '', notes: '' })
export const empty = () => ({ format, reviewer: { name: '', role: '' }, items: {}, decisions: {}, older: [] })

// A saved review counts only for the exact content it was made on.
export const current = (state, item) => {
  const r = state.items[item.id]
  if (!r || r.contentVersion !== item.contentVersion) return null
  if (r.verdict && (!verdicts.includes(r.verdict) || blockers(item, r, r.verdict).length)) return null
  return r
}
export const outdated = (state, item) => Boolean(state.items[item.id] && !current(state, item))
export const status = (state, item) => {
  const r = current(state, item)
  if (!r) return outdated(state, item) ? 'outdated' : 'open'
  if (r.verdict) return 'done'
  return Object.keys(r.checks).length || filled(r.notes) || filled(r.corrections) ? 'started' : 'open'
}

export function edit(state, item, change) {
  const old = state.items[item.id], base = current(state, item)
  const next = { ...(base ?? blank(item)), ...change, contentVersion: item.contentVersion }
  if (change.checks) {
    next.checks = { ...(base?.checks ?? {}), ...change.checks }
    for (const [k, v] of Object.entries(next.checks)) {
      need(checksFor(item).includes(k), 'unknown check ' + k)
      if (v === null) delete next.checks[k]
      else need(answers.includes(v), 'unknown answer ' + v)
    }
  }
  if (next.verdict !== null) {
    const missing = blockers(item, next, next.verdict)
    if (missing.length) { need(change.verdict === undefined, missing[0]); next.verdict = null; delete next.reviewDate }
  }
  if (next.verdict === null) delete next.reviewDate
  return { ...state, items: { ...state.items, [item.id]: next }, older: old && !base ? [...state.older, { id: item.id, ...old }] : state.older }
}

// Reasons why a verdict cannot be recorded yet. An approval needs every check, no open correction and no block.
export function blockers(item, r, verdict) {
  const out = []
  need(verdicts.includes(verdict), 'unknown verdict')
  const list = checksFor(item)
  if (verdict === 'changes_requested') { if (!filled(r.corrections)) out.push('correction-text') }
  else {
    if (list.some(c => r.checks[c] !== 'ok')) out.push('all-checks')
    if (filled(r.corrections)) out.push('open-correction')
    if (verdict === 'approved_with_minor_corrections' && !filled(r.notes)) out.push('note')
    if (item.state !== 'READY_FOR_PHYSICIAN_REVIEW') out.push('blocked')
  }
  if (!day(r.reviewDate)) out.push('date')
  return out
}

export function decide(state, decision, option, note = state.decisions[decision.id]?.version === decision.version ? state.decisions[decision.id].note : '') {
  need(option === null || decision.options.some(o => o.id === option), 'unknown option')
  const decisions = { ...state.decisions }
  if (option === null && !filled(note)) delete decisions[decision.id]
  else decisions[decision.id] = { option, note, version: decision.version }
  return { ...state, decisions }
}
export const answered = (state, decision) => {
  const d = state.decisions[decision.id]
  return d && d.version === decision.version && d.option ? d : null
}

export function progress(state, items, decisions) {
  const count = (list, f) => list.filter(f).length
  const medical = decisions.filter(d => d.kind === 'clinical')
  return { items: items.length, done: count(items, i => status(state, i) === 'done'), outdated: count(items, i => status(state, i) === 'outdated'),
    decisions: decisions.length, answered: count(decisions, d => answered(state, d)), medical: medical.length, medicalAnswered: count(medical, d => answered(state, d)) }
}

export function select(items, state, { topic = '', readiness = '', urgency = '', missing = false, open = false, kind = '', query = '' }) {
  const q = query.trim().toLocaleLowerCase()
  return items.filter(i => (!topic || i.topic === topic) && (!readiness || i.state === readiness) && (!urgency || i.urgency === urgency) && (!kind || i.kind === kind) &&
    (!missing || i.missing) && (!open || status(state, i) !== 'done') && (!q || (i.id + ' ' + Object.values(i.title).join(' ')).toLocaleLowerCase().includes(q)))
}

export function exportPacket(state, data, savedOn) {
  need(filled(state.reviewer.name) && filled(state.reviewer.role), 'reviewer')
  const items = data.items.flatMap(i => current(state, i) && status(state, i) !== 'open' ? [{ id: i.id, kind: i.kind, ...current(state, i) }] : [])
  const decisions = data.decisions.flatMap(d => state.decisions[d.id]?.version === d.version ? [{ id: d.id, ...state.decisions[d.id] }] : [])
  return { format, provenance: 'human-submitted', localOnly: true, publicRegister: 'not written, Sprechstunde content has no asset type there', savedOn, reviewer: { ...state.reviewer }, items, decisions, older: state.older }
}

// Checks a returned file against the content of today. Anything made on other content is reported, never accepted.
export function verifyPacket(packet, data) {
  need(packet?.format === format && packet.provenance === 'human-submitted' && packet.localOnly === true, 'not a Sprechstunde review file')
  need(filled(packet.reviewer?.name) && filled(packet.reviewer?.role), 'reviewer is missing')
  need(Array.isArray(packet.items) && Array.isArray(packet.decisions), 'items or decisions are missing')
  const valid = [], stale = [], invalid = [], seen = new Set()
  for (const r of packet.items) {
    const item = data.items.find(i => i.id === r.id)
    if (!item || item.kind !== r.kind || seen.has(r.id) || !versionPattern.test(r.contentVersion ?? '')) { invalid.push(r.id); continue }
    seen.add(r.id)
    if (r.contentVersion !== item.contentVersion) { stale.push(r.id); continue }
    const sound = r.checks && typeof r.checks === 'object' && !Array.isArray(r.checks) && Object.entries(r.checks).every(([k, v]) => checksFor(item).includes(k) && answers.includes(v)) && typeof r.notes === 'string' && typeof r.corrections === 'string'
    if (!sound || (r.verdict !== null && (!verdicts.includes(r.verdict) || blockers(item, r, r.verdict).length))) invalid.push(r.id)
    else valid.push(r.id)
  }
  for (const r of packet.decisions) {
    const d = data.decisions.find(x => x.id === r.id)
    if (!d || typeof r.note !== 'string' || !versionPattern.test(r.version ?? '') || seen.has(r.id) || (r.option !== null && !d.options.some(o => o.id === r.option))) { invalid.push(r.id); continue }
    seen.add(r.id)
    ;(r.version === d.version ? valid : stale).push(r.id)
  }
  return { valid, stale, invalid }
}

export function restore(packet, data) {
  const { invalid } = verifyPacket(packet, data)
  need(!invalid.length, 'invalid entries: ' + invalid.join(', '))
  const strip = ({ id, kind, ...r }) => r
  return { format, reviewer: { name: packet.reviewer.name, role: packet.reviewer.role }, items: Object.fromEntries(packet.items.map(r => [r.id, strip(r)])),
    decisions: Object.fromEntries(packet.decisions.map(({ id, ...d }) => [id, d])), older: Array.isArray(packet.older) ? packet.older : [] }
}

// Word-level comparison of the earlier and the corrected wording.
export function wordDiff(before, after) {
  const a = before.split(/(\s+)/).filter(Boolean), b = after.split(/(\s+)/).filter(Boolean)
  const t = Array.from({ length: a.length + 1 }, () => new Uint16Array(b.length + 1))
  for (let i = a.length - 1; i >= 0; i--) for (let j = b.length - 1; j >= 0; j--) t[i][j] = a[i] === b[j] ? t[i + 1][j + 1] + 1 : Math.max(t[i + 1][j], t[i][j + 1])
  const left = [], right = []
  const push = (list, text, changed) => { const last = list.at(-1); if (last && last.changed === changed) last.text += text; else list.push({ text, changed }) }
  let i = 0, j = 0
  while (i < a.length || j < b.length) {
    if (i < a.length && j < b.length && a[i] === b[j]) { push(left, a[i++], false); push(right, b[j++], false) }
    else if (j >= b.length || (i < a.length && t[i + 1][j] >= t[i][j + 1])) push(left, a[i++], true)
    else push(right, b[j++], true)
  }
  return { left, right }
}
