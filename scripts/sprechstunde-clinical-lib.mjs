// Loads, fingerprints and checks the clinical content of Docutis Sprechstunde.
// Passing these checks is never a clinical approval.
import { createHash } from 'node:crypto'
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { runInNewContext } from 'node:vm'
import caseModule from './case.js'
import lesions from '../lesion-identity.js'
import { languages, review, validatePack } from '../sprechstunde/shared/contract.mjs'
import { simulations } from '../sprechstunde/simulations/index.mjs'
import { companions } from '../sprechstunde/simulations/companions.mjs'
import { evidence } from '../sprechstunde/simulations/evidence.mjs'
import { replay } from '../sprechstunde/engine/index.mjs'

const root = new URL('../', import.meta.url)
export const reviewDir = new URL('sprechstunde/clinical-review/', root)
const text = path => readFileSync(new URL(path, root), 'utf8')
const json = path => JSON.parse(text(path))
const plain = value => JSON.parse(JSON.stringify(value))

export const states = ['BLOCKED_SAFETY', 'BLOCKED_MEDIA', 'NEEDS_SOURCE_VERIFICATION', 'NEEDS_CLINICAL_DECISION', 'READY_FOR_PHYSICIAN_REVIEW', 'AUTOMATED_CHECKS_PASSED']
export const claimClasses = ['established', 'alternative', 'conditional', 'insufficient-evidence', 'unsafe', 'insufficient-information']
export const sourceTypes = ['awmf-ddg', 'european-guideline', 'international-guideline', 'international-consensus', 'national-guideline', 'public-health-agency', 'observational-study', 'case-series', 'patient-information']
const consentScopes = ['images-named', 'images-not-named', 'obtained-or-waived', 'photographs-only', 'study-only', 'none']
const allowedLicences = ['Public domain', 'CC0 1.0', 'CC BY 4.0', 'CC BY-SA 4.0']
export const flags = ['partial-face', 'mouth', 'sensitive-site', 'minor', 'bystander', 'author-marks', 'panel-letters', 'background', 'joined-photographs']
export const expiryBlocks = 60, expiryWarns = 180

export function load() {
  const window = {}
  runInNewContext(text('image-quarantine.js'), { window })
  const dir = 'sprechstunde/evidence/', own = 'sprechstunde/clinical-review/'
  const candidates = json(dir + 'candidates.json'), ids = new Set(candidates.map(c => c.caseId))
  const records = caseModule.loadCaseData().cases.filter(c => ids.has(c.id))
  return plain({
    simulations, companions, evidence, candidates,
    maps: readdirSync(new URL(dir + 'maps/', root)).sort().map(f => json(dir + 'maps/' + f)),
    audit: json(dir + 'library-audit.json'), leads: json(dir + 'external-leads.json'),
    records: Object.fromEntries(records.map(c => [c.id, { title: c.title, images: c.images, fingerprint: caseModule.caseFingerprint(c), lesionId: lesions.idOf(c.id) }])),
    quarantine: { hidden: [...window.DOCUTIS_QUARANTINE.list.hidden], review: [...window.DOCUTIS_QUARANTINE.list.review] },
    ...Object.fromEntries(['sources', 'claims', 'decisions', 'media-notes', 'case-notes', 'shortlist', 'changes', 'original']
      .map(name => [{ 'media-notes': 'media', 'case-notes': 'cases' }[name] ?? name, existsSync(new URL(name + '.json', reviewDir)) ? json(own + name + '.json') : null]))
  })
}

const sorted = value => Array.isArray(value) ? value.map(sorted)
  : value && typeof value === 'object' ? Object.fromEntries(Object.keys(value).sort().map(k => [k, sorted(value[k])])) : value
export const fingerprint = value => 'sha256-v1:' + createHash('sha256').update(JSON.stringify(sorted(value)), 'utf8').digest('hex')

// Every learner-facing label of a visit, before and after the reveal.
export function labels(visit, companion) {
  const out = {}
  for (const k of ['complaint', 'exam', 'feedback', 'result']) out[k] = visit[k]
  for (const r of visit.history) { out[`history.${r.id}.question`] = r.question; out[`history.${r.id}.answer`] = r.answer }
  for (const k of ['actions', 'reasons']) for (const r of visit[k]) out[`${k}.${r.id}`] = r.label
  companion.oberarzt.forEach((q, i) => { out['oberarzt.' + (i + 1)] = q })
  for (const k of ['speaker', 'flawedInference', 'prompt']) out['teachBack.' + k] = companion.teachBack[k]
  for (const k of ['hypothetical', 'discussion']) out['whatIf.' + k] = companion.whatIf[k]
  out.befund = companion.befund
  out.therapy = companion.therapy
  return out
}
const beforeReveal = path => /^(complaint|exam|feedback|history|actions|reasons)/.test(path)

export function contentVersion(m, id) {
  const visit = m.simulations.find(d => d.id === id)
  const questions = m.decisions.decisions.filter(d => d.items.includes(id))
  if (visit) {
    const { checkedOn, ...proof } = m.evidence[id]
    const claims = m.claims.filter(c => c.simId === id)
    const sources = m.sources.sources.filter(s => sourceIds(m, id).includes(s.id)).map(({ checkedOn, ...source }) => source)
    return fingerprint({ visit, companion: m.companions[id], proof, claims, sources, questions })
  }
  const row = m.candidates.find(c => c.caseId === id), map = m.maps.find(x => x.caseId === id)
  const media = m.records[id].images.map(i => ({ id: i.id, note: m.media.images[i.id],
    hidden: m.quarantine.hidden.includes(i.src), review: m.quarantine.review.includes(i.src) }))
  return fingerprint({ row, map: map ?? null, record: m.records[id].fingerprint, questions, media,
    note: m.cases.cases[id], consent: m.media.consentScope[id], guardian: m.media.guardianConsent[id] })
}

export const daysLeft = (until, today) => Math.round((Date.parse(until) - Date.parse(today)) / 864e5)
export function expiry(m, today) {
  return m.sources.sources.filter(s => s.validTo).map(s => {
    const days = daysLeft(s.validTo, today)
    return { id: s.id, title: s.title, validTo: s.validTo, days, status: days < 0 ? 'expired' : days <= expiryWarns ? 'expiring' : 'current' }
  }).sort((a, b) => a.days - b.days)
}
const sourceIds = (m, id) => {
  const byKey = new Map(m.sources.sources.map(s => [s.url, s.id]))
  return [...new Set(Object.values(m.evidence[id].fields).flat().map(r => byKey.get(r.url)))]
}

// Diagnostic wording that would give a visit away before the reveal. Each list also covers its own mimics by name.
export const spoilers = {
  'sim-001': /akne|acne|komedon-?akne|rosaz|rozase|rosace/i,
  'sim-002': /ekzem|egzama|eczema|dermatit/i,
  'sim-003': /tinea|mykose|mantar|fung|pilz|ringworm/i,
  'sim-004': /psoria|sedef|arthrit|artrit/i,
  'sim-005': /telogen|effluvi|alopez|alopesi|alopeci/i,
  'sim-006': /skabies|scabies|uyuz|milbe|\bakar\b|mite\b|parasit/i,
  'sim-007': /rosaz|rozase|rosace|blephar|blefar/i,
  'sim-008': /mykose|mikoz|mycosis|mantar enfeksiyonu|nagelpilz|fungal/i,
  'sim-009': /urtikar|ürtiker|urticar|allerg|alerji|nesselsucht/i,
  'sim-010': /stevens|nekrol|necrol|\bSJS\b|\bTEN\b/i,
  'sim-011': /melanom|krebs|kanser|cancer|bösartig|malign/i,
  'sim-012': /tinea|kerion|mykose|mantar|pilz|fung|ringworm|infektion|enfeksiyon|infection|erreger|etken|organism/i
}
// A visit may name the test it asks for, so these words are allowed in action labels only.
const testWords = /mykologi\w*|mikoloji\w*|mycolog\w*/gi
const certain = {
  de: /\b(bewiesen|gesichert|sicher diagnostiziert|eindeutig)\b/i, tr: /(kesinleşmiş|kanıtlanmış|kesindir|kesin tanı)/i,
  en: /\b(confirmed|proven|definite|established)\b/i
}
const denied = { de: /\b(nicht|kein\w*|noch|weder|ohne)\b/i, tr: /(değil|yok|henüz)/i, en: /\b(not|no|neither|nor|without|never)\b/i }
const proof = /\b(histolog\w*|biops\w*|cultur\w*|pcr|microscop\w*|laborator\w*)[- ](proven|confirmed)\b|\bproven (by|on)\b/i
const forbiddenKeys = /^(approved|approval|approvedBy|approvedAt|verdict|reviewedAt|reviewDate|reviewerId|reviewer|signature|attestation|attestationText|selected|preselected|default|recommended)$/i

function walk(value, visit, path = '') {
  if (!value || typeof value !== 'object') return
  for (const [k, v] of Object.entries(value)) { visit(k, v, path + '/' + k); walk(v, visit, path + '/' + k) }
}

export function checkSequences(run, visit) {
  const ask = { type: 'ask', id: visit.history[0].id }, exam = { type: 'examine' }
  const commit = { type: 'commit', action: visit.actions[0].id, reason: visit.reasons[0].id, confidence: 'low', day: 2 }
  const bad = { 'answer after examination': [exam, ask], 'commit before examination': [commit], 'second commit': [exam, commit, commit],
    'reveal before commit': [exam, { type: 'reveal' }], 'unknown question': [{ type: 'ask', id: 'q99' }], 'unknown reason': [exam, { ...commit, reason: 'r99' }],
    'unknown event': [{ type: 'approve' }], 'extra field': [{ ...ask, note: 'x' }] }
  const problems = []
  try {
    const waiting = run(visit, [ask, exam, commit], 2).stage, due = run(visit, [ask, exam, commit], 2 + visit.delayDays).stage
    if (due !== 'revealed' || (visit.delayDays && waiting !== 'pending')) problems.push('regular course ends in ' + due)
  } catch (error) { problems.push('regular course rejected: ' + error.message) }
  for (const [name, events] of Object.entries(bad)) {
    let accepted = true
    try { run(visit, events, 5) } catch { accepted = false }
    if (accepted) problems.push('accepted ' + name)
  }
  return problems
}

export function check(m, today, run = replay) {
  const found = []
  const add = (level, code, item, message) => found.push({ level, code, item, message })
  const error = (...a) => add('error', ...a), warn = (...a) => add('warning', ...a)
  const label = (value, item, path) => {
    for (const lang of languages) if (typeof value?.[lang] !== 'string' || !value[lang].trim()) error('missing-language', item, `${path} has no ${lang}`)
  }
  const unique = (rows, key, kind) => {
    const seen = new Set()
    for (const r of rows) { if (seen.has(r[key])) error('duplicate-id', r[key], 'duplicate ' + kind); seen.add(r[key]) }
    return seen
  }

  // Schema, languages and duplicate identifiers
  try { validatePack(m.simulations) } catch (e) { error('schema', '-', e.message) }
  const sims = unique(m.simulations, 'id', 'visit'), cases = unique(m.candidates, 'caseId', 'case')
  unique(m.maps, 'caseId', 'map')
  const sources = unique(m.sources.sources, 'id', 'source')
  unique(m.claims, 'id', 'claim'); unique(m.decisions.decisions, 'id', 'decision'); unique(m.leads, 'id', 'lead')
  unique(m.shortlist.entries, 'rank', 'rank'); unique(m.shortlist.entries, 'id', 'shortlist entry')
  const items = new Set([...sims, ...cases]), register = new Map(m.sources.sources.map(s => [s.id, s]))
  const byUrl = new Map(m.sources.sources.map(s => [s.url, s]))

  for (const s of m.sources.sources) {
    if (!sourceTypes.includes(s.type)) error('schema', s.id, 'unknown source type')
    if (!['full text', 'abstract only'].includes(s.access)) error('schema', s.id, 'unknown access level')
    if (!/^https:\/\//.test(s.url)) error('schema', s.id, 'source needs an https address')
    if (s.validTo !== null && !/^\d{4}-\d{2}-\d{2}$/.test(s.validTo)) error('schema', s.id, 'invalid end of validity')
  }

  // Visits: evidence, mapping, leakage, certainty and status
  for (const d of m.simulations) {
    const c = m.companions[d.id], e = m.evidence[d.id]
    if (!c || !e) { error('missing-evidence', d.id, 'companion or evidence entry is missing'); continue }
    const all = labels(d, c)
    for (const [path, value] of Object.entries(all)) label(value, d.id, path)
    if (d.status !== review || c.status !== review || e.status !== review) error('unauthorized-status', d.id, 'visit must stay ' + review)
    for (const path of Object.keys(all)) {
      const key = path.replace(/\.(question|answer)$/, '').replace(/^(oberarzt)\..*/, '$1')
      if (key !== 'teachBack.speaker' && !e.fields[key]?.length) error('missing-evidence', d.id, key + ' has no source')
    }
    for (const [field, refs] of Object.entries(e.fields)) for (const r of refs) {
      const s = byUrl.get(r.url)
      if (!s) error('source-mapping', d.id, `${field}: source is not in the register: ${r.url}`)
      else if (s.title !== r.title || s.version !== r.version) error('source-mapping', d.id, `${field}: title or version differs from the register`)
      if (!r.locator?.trim()) error('source-mapping', d.id, field + ' has no locator')
    }
    if (!e.gaps?.some(g => g.trim())) error('missing-uncertainty', d.id, 'no evidence gap is stated')
    const own = m.claims.filter(x => x.simId === d.id)
    if (!own.length) error('missing-evidence', d.id, 'no claim is recorded')
    if (!own.some(x => x.class.startsWith('insufficient'))) error('missing-uncertainty', d.id, 'no open or insufficient point is labelled')
    for (const [path, value] of Object.entries(all)) for (const lang of languages) {
      const s = value?.[lang] ?? ''
      if (beforeReveal(path)) {
        const hit = (path.startsWith('actions') ? s.replace(testWords, '') : s).match(spoilers[d.id])
        if (hit) error('leakage', d.id, `${path}.${lang} shows "${hit[0]}" before the reveal`)
      }
      if (path === 'result' || path === 'befund') for (const sentence of s.split(/(?<=[.?!])\s+/))
        if (certain[lang].test(sentence) && !denied[lang].test(sentence)) error('unsupported-confirmation', d.id, `${path}.${lang}: ${sentence}`)
    }
    if (!/fiktiv/i.test(c.teachBack.speaker.de) || !/fehler/i.test(c.teachBack.speaker.de)) error('teach-back', d.id, 'the statement must be marked as fictional and flawed')
    for (const p of checkSequences(run, d)) error('event-sequence', d.id, p)
  }

  // Claims
  for (const c of m.claims) {
    label(c.text, c.id, 'text')
    if (!claimClasses.includes(c.class)) error('schema', c.id, 'unknown class ' + c.class)
    if (!sims.has(c.simId)) { error('broken-reference', c.id, 'unknown visit ' + c.simId); continue }
    const fields = m.evidence[c.simId]?.fields ?? {}
    for (const f of c.fields) if (!fields[f]) error('broken-reference', c.id, 'unknown field ' + f)
    const known = c.sources.filter(s => sources.has(s.id))
    if (known.length !== c.sources.length) error('broken-reference', c.id, 'unknown source')
    if (c.class !== 'insufficient-information') {
      if (!c.sources.length) error('missing-evidence', c.id, 'claim has no source')
      if (known.some(s => !s.locator?.trim())) error('source-mapping', c.id, 'claim has no locator')
      const cited = m.evidence[c.simId] ? new Set(sourceIds(m, c.simId)) : new Set()
      for (const s of known) if (!cited.has(s.id)) error('source-mapping', c.id, `source ${s.id} is not cited by ${c.simId}`)
    }
    if (['established', 'unsafe'].includes(c.class) && known.length && !known.some(s => register.get(s.id).access === 'full text')) error('unsupported-confirmation', c.id, 'an abstract alone cannot carry this class')
  }

  // Decisions: complete, resolvable, and never answered for the physician
  if (m.decisions.decidedBy !== null) error('unauthorized-approval', '-', 'decisions must stay open')
  for (const d of m.decisions.decisions) {
    for (const k of ['title', 'question', 'why']) label(d[k], d.id, k)
    if (!['clinical', 'rights', 'teaching'].includes(d.kind) || !['high', 'medium', 'low'].includes(d.urgency)) error('schema', d.id, 'unknown kind or urgency')
    if (d.options.length < 2) error('schema', d.id, 'needs at least two options')
    d.options.forEach((o, i) => label(o.label, d.id, 'option ' + (i + 1)))
    for (const i of d.items) if (!items.has(i)) error('broken-reference', d.id, 'unknown item ' + i)
    for (const s of d.sources) if (!sources.has(s)) error('broken-reference', d.id, 'unknown source ' + s)
  }
  for (const name of ['sources', 'claims', 'decisions', 'media', 'cases', 'shortlist', 'changes', 'candidates', 'maps', 'leads'])
    walk(m[name], (k, v, path) => { if (forbiddenKeys.test(k) && v !== null && v !== false) error('unauthorized-approval', name + path, 'holds a decision or signature') })

  // Real cases
  const open = m.candidates.filter(c => c.disposition === 'candidate'), maps = new Map(m.maps.map(x => [x.caseId, x]))
  const images = new Set(m.candidates.flatMap(c => m.records[c.caseId]?.images.map(i => i.id) ?? []))
  for (const c of m.candidates) {
    const record = m.records[c.caseId], map = maps.get(c.caseId), scope = m.media.consentScope[c.caseId]
    if (!record) { error('broken-reference', c.caseId, 'no library record'); continue }
    if (!consentScopes.includes(scope)) error('media-consent', c.caseId, 'consent scope is not recorded')
    if (c.disposition === 'blocked') { if (map) error('status-consistency', c.caseId, 'blocked case still has a map'); continue }
    if (!map) { error('missing-evidence', c.caseId, 'no evidence map'); continue }
    if (map.status !== review || map.reviewed !== false) error('unauthorized-status', c.caseId, 'map must stay unreviewed')
    if (!map.limitations.length) error('missing-uncertainty', c.caseId, 'no limitation is stated')
    if (!['images-named', 'images-not-named'].includes(scope)) error('media-consent', c.caseId, 'consent does not cover publication, the case must be blocked')
    if (c.method !== 'histopathology') for (const f of [...map.observed, ...map.sourceInterpretations]) if (proof.test(f.text) && !denied.en.test(f.text)) {
      if (!/laboratory|culture|pcr/i.test(c.method + f.topic)) error('unsupported-confirmation', c.caseId, f.text)
    }
    if (map.followUp.level !== 'none' && !map.followUp.timepoints.length) error('follow-up-provenance', c.caseId, 'follow-up level without time points')
    for (const t of map.followUp.timepoints) if (!t.locator?.trim() || !t.anchor?.trim() || !t.when?.trim()) error('follow-up-provenance', c.caseId, 'time point without a place in the source')
    for (const i of record.images) {
      if (m.quarantine.hidden.includes(i.src)) error('media-quarantine', c.caseId, i.id + ' is on hold but the case is open')
      if (!allowedLicences.includes(i.license)) error('media-licence', c.caseId, `${i.id}: ${i.license}`)
      if (!i.attribution?.trim() || !i.sourceUrl) error('media-licence', c.caseId, i.id + ' has no attribution or source')
    }
    if (map.priority.minor && !['named', 'generic sentence'].includes(m.media.guardianConsent[c.caseId])) error('media-consent', c.caseId, 'guardian consent is not recorded for a minor')
    const note = m.cases.cases[c.caseId]
    if (!note) error('missing-language', c.caseId, 'no summary in three languages')
    else { label(note.diagnosis, c.caseId, 'diagnosis'); label(note.check, c.caseId, 'check'); if (note.contradiction) label(note.contradiction, c.caseId, 'contradiction') }
    const needs = scope === 'images-not-named' || m.media.guardianConsent[c.caseId] === 'not named' ||
      record.images.some(i => m.media.images[i.id]?.flags.some(f => ['partial-face', 'sensitive-site', 'mouth'].includes(f)))
    if (needs && !m.decisions.decisions.some(d => d.kind === 'rights' && d.items.includes(c.caseId))) error('media-decision', c.caseId, 'image question is not put to the physician')
  }
  for (const [id, note] of Object.entries(m.media.images)) {
    if (!images.has(id)) error('broken-reference', id, 'image note without an image')
    for (const f of note.flags) if (!flags.includes(f)) error('schema', id, 'unknown flag ' + f)
  }
  for (const l of m.leads) if (l.disposition === 'lead' && l.licence.article !== 'CC BY 4.0') error('media-licence', l.id, l.licence.article)

  // Follow-up shortlist
  const leads = new Map(m.leads.map(l => [l.id, l]))
  for (const s of m.shortlist.entries) {
    for (const k of ['condition', 'course', 'why', 'risk']) label(s[k], s.id, k)
    const lead = leads.get(s.id)
    if (s.kind === 'lead' ? lead?.disposition !== 'lead' : !open.some(c => c.caseId === s.id)) error('broken-reference', s.id, 'shortlist entry is missing or blocked')
    if (lead?.privacy.minor) error('media-consent', s.id, 'minor on the shortlist')
    if (s.use === 'images-possible' && lead?.missingChecks.includes('Figure files not opened')) error('media-visual', s.id, 'images proposed without having been opened')
  }

  // Original wording
  for (const [id, fields] of Object.entries(m.original?.visits ?? {})) {
    const d = m.simulations.find(x => x.id === id)
    if (!d) { error('broken-reference', id, 'original wording of an unknown visit'); continue }
    const now = labels(d, m.companions[id])
    for (const [path, old] of Object.entries(fields)) if (now[path] && languages.every(l => now[path][l] === old[l])) error('original-wording', id, path + ' did not change')
    if (!m.changes.visits[id]) error('original-wording', id, 'change has no stated reason')
    else label(m.changes.visits[id].reason, id, 'reason')
  }

  // Validity of guidelines
  for (const x of expiry(m, today)) {
    const users = m.simulations.filter(d => m.evidence[d.id] && sourceIds(m, d.id).includes(x.id)).map(d => d.id)
    if (x.status === 'current' || !users.length) continue
    const asked = users.every(u => m.decisions.decisions.some(d => d.items.includes(u) && d.sources.includes(x.id)))
    const message = `${x.title}: ${x.status === 'expired' ? 'expired on' : 'valid until'} ${x.validTo}, used by ${users.join(', ')}`
    if (x.days <= expiryBlocks && !asked) add(x.status === 'expired' ? 'error' : 'warning', 'guideline-expiry', x.id, message + ', no open decision')
    else warn('guideline-expiry', x.id, message)
  }
  return found
}

const worst = list => states.find(s => list.includes(s))
const topics = { 'sim-001': 'acne-rosacea', 'sim-002': 'eczema-contact', 'sim-003': 'infections', 'sim-004': 'psoriasis-inflammatory', 'sim-005': 'hair', 'sim-006': 'infections',
  'sim-007': 'acne-rosacea', 'sim-008': 'nail', 'sim-009': 'urticaria-allergy', 'sim-010': 'emergency', 'sim-011': 'dermato-oncology', 'sim-012': 'pediatric' }

export function build(m, today) {
  const problems = check(m, today), category = Object.fromEntries(m.audit.map(a => [a.caseId, a.category]))
  const failed = id => problems.some(p => p.level === 'error' && p.item === id)
  const left = new Map(expiry(m, today).map(x => [x.id, x]))
  const decisionsOf = id => m.decisions.decisions.filter(d => d.items.includes(id))
  const assemble = (id, kind, extra, dims, reasons) => {
    const open = decisionsOf(id)
    const dimensions = {
      technical: failed(id) ? 'BLOCKED_SAFETY' : 'AUTOMATED_CHECKS_PASSED',
      scientificEvidence: dims.evidence,
      clinicalReview: open.some(d => d.kind === 'clinical') ? 'NEEDS_CLINICAL_DECISION' : 'READY_FOR_PHYSICIAN_REVIEW',
      imageRights: dims.image,
      humanPublicationApproval: null
    }
    const urgent = ['high', 'medium', 'low'].find(u => open.some(d => d.urgency === u)) ?? 'low'
    return { id, kind, ...extra, contentVersion: contentVersion(m, id), state: worst(Object.values(dimensions)), dimensions, urgency: urgent, decisions: open.map(d => d.id), reasons }
  }
  const items = []
  for (const d of m.simulations) {
    const ids = sourceIds(m, d.id), used = ids.map(i => m.sources.sources.find(s => s.id === i)), claims = m.claims.filter(c => c.simId === d.id)
    const near = ids.map(i => left.get(i)).filter(Boolean).sort((a, b) => a.days - b.days)
    const late = near.filter(x => x.days <= expiryBlocks)
    items.push(assemble(d.id, 'simulation', {
      topic: topics[d.id], evidenceType: 'editorial simulation, cited concepts only', sources: ids,
      sourceQuality: { best: used.map(s => s.type).sort((a, b) => sourceTypes.indexOf(a) - sourceTypes.indexOf(b))[0], fullText: used.filter(s => s.access === 'full text').length, abstractOnly: used.filter(s => s.access !== 'full text').length },
      guidelineCurrency: { nextExpiry: near[0]?.validTo ?? null, status: near[0]?.status ?? 'undated' },
      clinicalConsistency: 'no open contradiction',
      translation: Object.fromEntries(languages.map(l => [l, Object.values(labels(d, m.companions[d.id])).filter(v => v[l]?.trim()).length])),
      safetyConcerns: claims.filter(c => c.class === 'unsafe').map(c => c.id),
      missingInformation: claims.filter(c => c.class === 'insufficient-information').map(c => c.id)
    }, { evidence: late.length ? 'NEEDS_SOURCE_VERIFICATION' : 'AUTOMATED_CHECKS_PASSED', image: null }, late.map(x => `${x.title} is valid until ${x.validTo}`)))
  }
  for (const c of m.candidates) {
    const map = m.maps.find(x => x.caseId === c.caseId), blocked = c.disposition === 'blocked', rights = decisionsOf(c.caseId).some(d => d.kind === 'rights')
    const conflict = m.cases.cases[c.caseId]?.contradiction?.en
    const image = blocked || m.media.guardianConsent[c.caseId] === 'not named' ? 'BLOCKED_MEDIA' : rights ? 'NEEDS_CLINICAL_DECISION' : 'READY_FOR_PHYSICIAN_REVIEW'
    items.push(assemble(c.caseId, blocked ? 'blocked-case' : 'real-case', {
      topic: category[c.caseId], evidenceType: 'published case report, confirmation: ' + c.method, sources: [c.sourceUrl],
      sourceQuality: { best: 'case report', fullText: 1, abstractOnly: 0 }, guidelineCurrency: { nextExpiry: null, status: 'not applicable' },
      clinicalConsistency: conflict ? 'both versions kept: ' + conflict : 'no open contradiction', translation: { de: 'summary', tr: 'summary', en: 'summary and source facts' },
      safetyConcerns: map?.limitations.filter(l => /must not|not a recommendation|off-label/i.test(l.text)).map(l => l.text) ?? [],
      missingInformation: map ? [...map.missing] : c.gaps,
      followUp: map?.followUp.level ?? null
    }, { evidence: 'AUTOMATED_CHECKS_PASSED', image }, blocked ? c.gaps : []))
  }
  const tally = (rows, f) => rows.reduce((o, r) => ({ ...o, [f(r)]: (o[f(r)] ?? 0) + 1 }), {})
  const held = new Set(items.filter(i => i.state.startsWith('BLOCKED_')).map(i => i.id))
  const media = m.candidates.flatMap(c => m.records[c.caseId].images.map(i => ({
    imageId: i.id, caseId: c.caseId, type: i.type, blocked: held.has(c.caseId) || m.media.consentScope[c.caseId] !== 'images-named',
    copyright: { licence: i.license, allowed: allowedLicences.includes(i.license), attribution: Boolean(i.attribution?.trim()), modifications: i.modificationStatus },
    consent: { scope: m.media.consentScope[c.caseId], guardian: m.media.guardianConsent[c.caseId] ?? null },
    privacy: { quarantine: m.quarantine.hidden.includes(i.src) ? 'hidden' : m.quarantine.review.includes(i.src) ? 'review' : 'none', flags: m.media.images[i.id]?.flags ?? [], note: m.media.images[i.id]?.note ?? '' },
    visual: c.disposition === 'blocked' && !m.media.images[i.id] ? 'not inspected' : 'inspected by AI on ' + m.media.inspectedOn
  })))
  const inventory = {
    schemaVersion: 1, asOf: today, notice: 'AI audit. No entry is a clinical approval.',
    counts: { visits: m.simulations.length, realCases: m.maps.length, blockedCases: m.candidates.length - m.maps.length, openLeads: m.leads.filter(l => l.disposition === 'lead').length,
      blockedLeads: m.leads.filter(l => l.disposition === 'blocked').length, shortlist: m.shortlist.entries.length, sources: m.sources.sources.length, claims: tally(m.claims, c => c.class),
      decisions: tally(m.decisions.decisions, d => d.kind), images: media.length, sourceFields: Object.values(m.evidence).reduce((n, e) => n + Object.keys(e.fields).length, 0) },
    items: items.map(({ dimensions, ...i }) => i), media
  }
  const manifest = {
    schemaVersion: 1, asOf: today, notice: 'Automated status only. Human publication approval is never set here.',
    states: tally(items, i => i.state), validation: { errors: problems.filter(p => p.level === 'error').length, warnings: problems.filter(p => p.level === 'warning').map(p => p.message) },
    guidelineExpiry: expiry(m, today).filter(x => x.status !== 'current').map(({ id, title, validTo, status }) => ({ id, title, validTo, status })),
    items: items.map(({ id, kind, contentVersion, state, dimensions, decisions, reasons }) => ({ id, kind, contentVersion, state, dimensions, decisions, reasons }))
  }
  return { inventory, manifest, items, problems }
}
