// Faults are injected into a copy of the real content. Each one must be reported under its own code.
'use strict'
const test = require('node:test')
const assert = require('node:assert/strict')
const { readFileSync } = require('node:fs')
const { join } = require('node:path')
const dir = join(__dirname, '../sprechstunde/clinical-review')
const stored = name => readFileSync(join(dir, name), 'utf8')
const library = import('../scripts/sprechstunde-clinical-lib.mjs')
const asOf = JSON.parse(stored('manifest.json')).asOf
const errors = found => found.filter(p => p.level === 'error')

test('the stored content passes without an error', async () => {
  const { load, check } = await library
  assert.deepEqual(errors(check(load(), asOf)), [])
})

test('inventory, manifest and workbench match the content', async () => {
  const { load } = await library, { render } = await import('../scripts/sprechstunde-clinical-build.mjs')
  for (const [name, text] of Object.entries(render(load(), asOf))) assert.equal(stored(name), text, name + ': run scripts/sprechstunde-clinical-build.mjs --write')
})

const visit = (m, n) => m.simulations.find(d => d.id === 'sim-' + String(n).padStart(3, '0'))
const claim = (m, id) => m.claims.find(c => c.id === id)
const map = (m, id) => m.maps.find(x => x.caseId === id)
const image = (m, id) => m.records[id].images[0]
const everyRef = (m, id, f) => { for (const refs of Object.values(m.evidence[id].fields)) refs.forEach(f) }
const faults = [
  ['a wrong visit structure', 'schema', m => { delete visit(m, 1).steps }],
  ['a missing Turkish result', 'missing-language', m => { visit(m, 2).report.summary.text.tr = ' ' }],
  ['a missing German claim', 'missing-language', m => { claim(m, 'sim-010-c01').text.de = '' }],
  ['a duplicate visit', 'duplicate-id', m => { m.simulations.push(visit(m, 1)) }],
  ['a duplicate decision', 'duplicate-id', m => { m.decisions.decisions.push(m.decisions.decisions[0]) }],
  ['a claim for an unknown field', 'broken-reference', m => { claim(m, 'sim-001-c01').fields.push('prognosis') }],
  ['a decision about an unknown case', 'broken-reference', m => { m.decisions.decisions[0].items.push('case-unknown') }],
  ['a field without a source', 'missing-evidence', m => { visit(m, 4).report.safety[0].basis = 'guideline'; visit(m, 4).report.safety[0].refs = [] }],
  ['a place that only the evidence map has', 'source-mapping', m => { m.evidence['sim-004'].fields['report.extra'] = m.evidence['sim-004'].fields['report.diagnosis'] }],
  ['a recommendation without a source', 'missing-evidence', m => { claim(m, 'sim-010-c01').sources = [] }],
  ['an address outside the source register', 'source-mapping', m => { Object.values(m.evidence['sim-005'].fields).find(f => f.length)[0].url = 'https://example.org/' }],
  ['a different guideline version in one field', 'source-mapping', m => { Object.values(m.evidence['sim-007'].fields).find(f => f.length)[0].version = '2.0, 2013' }],
  ['a statement citing an unknown source', 'source-mapping', m => { visit(m, 5).steps[0].options[0].why.refs = [['blog', 'S. 1']] }],
  ['a source without a place', 'source-mapping', m => { everyRef(m, 'sim-008', r => { r.locator = ' ' }) }],
  ['a claim citing a source its visit does not use', 'source-mapping', m => { claim(m, 'sim-001-c01').sources[0].id = 'cap' }],
  ['a strong claim resting on an abstract', 'unsupported-confirmation', m => { claim(m, 'sim-009-c05').class = 'established' }],
  ['a suspected diagnosis turned into a confirmed one', 'unsupported-confirmation', m => { visit(m, 6).report.diagnosis.text.en = 'This is confirmed scabies.' }],
  ['the same upgrade in Turkish', 'unsupported-confirmation', m => { visit(m, 6).report.summary.text.tr = 'Uyuz kanıtlanmış durumda.' }],
  ['a clinical case called biopsy proven', 'unsupported-confirmation', m => { const c = m.candidates.find(x => x.disposition === 'candidate' && x.method === 'clinical_diagnosis') ?? m.candidates.find(x => x.disposition === 'candidate' && x.method !== 'histopathology'); const f = map(m, c.caseId).observed[0]; f.topic = 'history'; f.text = 'Biopsy-proven disease' }],
  ['a visit without an open point', 'missing-uncertainty', m => { m.claims = m.claims.filter(c => !(c.simId === 'sim-003' && c.class.startsWith('insufficient'))) }],
  ['a case without limitations', 'missing-uncertainty', m => { map(m, 'case-e20261225-06').limitations = [] }],
  ['a hint in the answers', 'leakage', m => { visit(m, 11).history[0].answer.de = 'Man sagte mir, es sei ein Melanom.' }],
  ['a hint in a Turkish finding', 'leakage', m => { visit(m, 12).exam[0].findings[0].text.tr = 'Bulaş etkeni belirsiz.' }],
  ['a hint in the first question to the learner', 'leakage', m => { visit(m, 9).steps[0].prompt.en = 'Is this an allergy?' }],
  ['a hint in the name of a test', 'leakage', m => { visit(m, 4).tests[0].label.en = 'Psoriasis panel' }],
  ['a hint in a medicine', 'leakage', m => { visit(m, 1).meds[0].rows[0].value.de = 'Aknegel' }],
  ['a dose that differs between languages', 'numbers', m => { visit(m, 1).meds[0].rows[1].value.tr = '%0,3 / %2,5' }],
  ['a best choice that stands out by its length', 'length-hint', m => { const s = visit(m, 1).steps[1]; for (const l of ['de', 'tr', 'en']) s.options.find(o => o.grade === 'supported').label[l] += ' und alles weitere sorgfältig gemeinsam besprechen, dokumentieren und kontrollieren' }],
  ['unfinished text', 'wording', m => { visit(m, 3).report.changes.text.en = 'TODO' }],
  ['a visit marked as reviewed', 'unauthorized-status', m => { visit(m, 1).status = 'clinician reviewed' }],
  ['a case map marked as reviewed', 'unauthorized-status', m => { map(m, 'case-g27-01').reviewed = true }],
  ['a decision answered in advance', 'unauthorized-approval', m => { m.decisions.decisions[1].options[0].selected = true }],
  ['a verdict inside a data file', 'unauthorized-approval', m => { m.claims[0].verdict = 'approved' }],
  ['a decision maker in the open list', 'unauthorized-approval', m => { m.decisions.decidedBy = 'physician' }],
  ['a blocked case with a map', 'status-consistency', m => { m.candidates.find(c => c.caseId === 'case-g27-01').disposition = 'blocked' }],
  ['a time point without a source', 'follow-up-provenance', m => { map(m, 'case-i20261224-11').followUp.timepoints[0].anchor = '' }],
  ['a follow-up level without time points', 'follow-up-provenance', m => { map(m, 'case-g27-04').followUp.level = 'serial-images' }],
  ['a hidden image on an open case', 'media-quarantine', m => { m.quarantine.hidden.push(image(m, 'case-g27-01').src) }],
  ['a non-commercial licence', 'media-licence', m => { image(m, 'case-g27-01').license = 'CC BY-NC 4.0' }],
  ['a licence without a version', 'media-licence', m => { image(m, 'case-g27-01').license = 'CC BY' }],
  ['an image without attribution', 'media-licence', m => { image(m, 'case-g27-01').attribution = '' }],
  ['a lead under a no-derivatives licence', 'media-licence', m => { m.leads.find(l => l.disposition === 'lead').licence.article = 'CC BY-ND 4.0' }],
  ['an open case with waived consent', 'media-consent', m => { m.media.consentScope['case-g27-01'] = 'obtained-or-waived' }],
  ['a minor without a note on the guardian', 'media-consent', m => { delete m.media.guardianConsent['case-p20261225-11'] }],
  ['a minor on the follow-up shortlist', 'media-consent', m => { m.leads.find(l => l.id === m.shortlist.entries[0].id).privacy.minor = true }],
  ['an open image question that nobody is asked', 'media-decision', m => { m.decisions.decisions = m.decisions.decisions.filter(d => d.kind !== 'rights') }],
  ['images proposed without having been opened', 'media-visual', m => { m.shortlist.entries.find(s => s.id === 'PMC13521815').use = 'images-possible' }],
  ['a blocked publication on the shortlist', 'broken-reference', m => { m.leads.find(l => l.id === 'PMC9452826').disposition = 'blocked' }],
  ['a correction that changed nothing', 'original-wording', m => { m.original.visits['sim-010']['report.summary.text'] = visit(m, 10).report.summary.text }]
]
for (const [what, code, damage] of faults) test('reports ' + what, async () => {
  const { load, check } = await library, m = load()
  damage(m)
  const codes = errors(check(m, asOf)).map(p => p.code)
  assert.ok(codes.includes(code), `expected ${code}, got ${[...new Set(codes)]}`)
})

test('guideline validity follows the calendar and needs an open decision', async () => {
  const { load, check, expiry, build } = await library
  const m = load(), of = (day, id) => expiry(m, day).find(x => x.id === id).status
  assert.equal(of('2026-12-31', 'ro'), 'expiring')
  assert.equal(of('2027-01-01', 'ro'), 'expired')
  assert.equal(of('2027-05-01', 'ger'), 'expired')
  assert.equal(of('2026-12-30', 'cap'), 'current')
  const late = day => errors(check(m, day)).filter(p => p.code === 'guideline-expiry').map(p => p.item)
  assert.deepEqual(late('2027-01-01'), [], 'the rosacea question is already open')
  assert.deepEqual(late('2027-05-01'), ['ger'], 'the nail guideline has no open question yet')
  assert.equal(build(m, '2026-12-30').items.find(i => i.id === 'sim-007').state, 'NEEDS_SOURCE_VERIFICATION')
  m.decisions.decisions = m.decisions.decisions.filter(d => !d.sources.includes('ro'))
  assert.deepEqual(late('2027-01-01'), ['ro'])
  // A question about something else in the same source does not silence the warning.
  assert.ok(m.decisions.decisions.every(d => !d.sources.includes('ger') || !d.validity))
})

test('a broken engine that accepts impossible event orders is reported', async () => {
  const { load, check, checkSequences } = await library, m = load()
  const { replay } = await import('../sprechstunde/engine/index.mjs')
  for (const d of m.simulations) assert.deepEqual(checkSequences(replay, d), [])
  const careless = (d, events, day) => { try { return replay(d, events, day) } catch { return { stage: 'done' } } }
  assert.ok(checkSequences(careless, m.simulations[0]).length >= 8)
  assert.ok(errors(check(m, asOf, careless)).some(p => p.code === 'event-sequence'))
})

test('the content version follows wording, evidence, map and library record, not the check date', async () => {
  const { load, contentVersion } = await library
  const base = load(), sim = contentVersion(base, 'sim-001'), real = contentVersion(base, 'case-g27-01')
  const after = (id, change) => { const m = load(); change(m); return contentVersion(m, id) }
  assert.match(sim, /^sha256-v1:[0-9a-f]{64}$/)
  assert.equal(after('sim-001', m => { m.evidence['sim-001'].checkedOn = '2030-01-01' }), sim)
  assert.notEqual(after('sim-001', m => { visit(m, 1).report.medication.text.tr += ' ' }), sim)
  assert.notEqual(after('sim-001', m => { visit(m, 1).report.medication.refs[0][1] += '.' }), sim)
  assert.equal(after('sim-001', m => { visit(m, 2).report.medication.text.tr += ' ' }), sim)
  assert.notEqual(after('case-g27-01', m => { map(m, 'case-g27-01').limitations[0].text += '.' }), real)
  assert.notEqual(after('case-g27-01', m => { m.records['case-g27-01'].fingerprint = 'sha256-v1:' + '0'.repeat(64) }), real)
})

test('the manifest separates its dimensions, takes the worst one and never approves', async () => {
  const { load, build, states } = await library, m = load(), { manifest, inventory } = build(m, asOf)
  assert.equal(manifest.items.length, m.simulations.length + m.candidates.length)
  for (const i of manifest.items) {
    assert.deepEqual(Object.keys(i.dimensions), ['technical', 'scientificEvidence', 'clinicalReview', 'imageRights', 'humanPublicationApproval'])
    assert.equal(i.dimensions.humanPublicationApproval, null, i.id)
    const given = Object.values(i.dimensions).filter(Boolean)
    assert.ok(given.every(s => states.includes(s)))
    assert.equal(i.state, states.find(s => given.includes(s)), i.id)
  }
  const state = id => manifest.items.find(i => i.id === id).state
  for (const c of m.candidates.filter(c => c.disposition === 'blocked')) assert.equal(state(c.caseId), 'BLOCKED_MEDIA')
  assert.equal(state('case-i20261224-03'), 'BLOCKED_MEDIA', 'a minor without a named guardian stays blocked')
  const counted = Object.values(inventory.counts.claims).reduce((a, b) => a + b, 0)
  assert.equal(counted, m.claims.length)
  visit(m, 1).status = 'approved'
  assert.equal(build(m, asOf).items.find(i => i.id === 'sim-001').state, 'BLOCKED_SAFETY')
})
