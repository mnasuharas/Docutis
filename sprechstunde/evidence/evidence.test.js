// Offline integrity checks: node --test sprechstunde/evidence/evidence.test.js
import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { readFileSync, readdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { loadCaseData } from '../../scripts/case.js'
import { check, facts, parse } from './sources.mjs'
import { current, read, readMaps, targets } from './queue.mjs'

const file = path => fileURLToPath(new URL(path, import.meta.url))
const inventory = JSON.parse(execFileSync(process.execPath, [file('../shared/inventory.mjs'), '--json'], { encoding: 'utf8' }))
const known = new Map(inventory.map(c => [c.caseId, c]))
const records = new Map(loadCaseData().cases.map(c => [c.id, c]))
const candidates = read('candidates.json'), maps = readMaps(), audit = read('library-audit.json'), leads = read('external-leads.json')
const draft = 'clinician review required'
const filled = s => typeof s === 'string' && s.trim() !== ''
const keys = o => Object.keys(o).sort()

test('candidate rows carry the contract fields and nothing else', () => {
  for (const r of candidates) {
    assert.deepEqual(keys(r), ['caseId', 'disposition', 'gaps', 'locator', 'method', 'sourceUrl', 'status'], r.caseId)
    assert.equal(r.method, known.get(r.caseId).method)
    assert.ok(r.gaps.length, r.caseId)
    if (known.get(r.caseId).flags.length) assert.equal(r.disposition, 'blocked', r.caseId)
  }
  assert.equal(new Set(candidates.map(r => known.get(r.caseId).lesionId)).size, candidates.length)
})

test('every candidate has exactly one evidence map from the same source', () => {
  const open = candidates.filter(r => r.disposition === 'candidate')
  assert.deepEqual(maps.map(m => m.caseId).sort(), open.map(r => r.caseId).sort())
  assert.deepEqual(readdirSync(file('maps/')).sort(), maps.map(m => m.caseId + '.json').sort())
  for (const m of maps) {
    const row = open.find(r => r.caseId === m.caseId), images = records.get(m.caseId).images
    assert.equal(m.source.url, row.sourceUrl)
    assert.equal(m.source.url, 'https://doi.org/' + m.source.doi)
    assert.deepEqual(m.record.imageIds, Array.from(images, i => i.id), m.caseId)
    assert.ok(images.every(i => i.sourceUrl === m.source.url), m.caseId)
    assert.equal(m.lesionId, known.get(m.caseId).lesionId)
  }
})

test('maps stay unreviewed and every fact names its place in the source', () => {
  for (const m of maps) {
    assert.equal(m.status, draft)
    assert.equal(m.reviewed, false)
    assert.ok(Object.hasOwn(targets, m.category) && ['direct', 'adjacent'].includes(m.fit))
    assert.equal(m.source.licence, 'CC BY 4.0')
    for (const k of ['observed', 'sourceInterpretations', 'differentials', 'management']) for (const f of m[k]) assert.ok(filled(f.text) && filled(f.anchor) && filled(f.locator), m.caseId)
    for (const f of m.followUp.timepoints) assert.ok(filled(f.when) && filled(f.text) && filled(f.anchor) && filled(f.locator), m.caseId)
    for (const f of facts(m)) assert.ok(f.anchor.split(' ').length <= 25, 'anchor too long: ' + m.caseId)
    for (const k of ['observed', 'sourceInterpretations', 'educationalPossibilities', 'missing', 'limitations', 'reviewRequired']) assert.ok(m[k].length || k === 'missing', `${m.caseId} ${k}`)
    if (m.fit === 'adjacent') assert.match(m.limitations.map(l => l.text).join(' '), /only as|listed for the eczema category only/, m.caseId)
  }
})

test('follow-up levels match the recorded timepoints', () => {
  for (const { caseId, followUp: { level, timepoints } } of maps) {
    if (level === 'serial-images') assert.ok(timepoints.filter(t => t.sourceFigures?.length).length >= 2, caseId)
    if (level === 'documented-follow-up') assert.ok(timepoints.length >= 2, caseId)
    if (level === 'none') assert.equal(timepoints.length, 0, caseId)
    assert.ok(['serial-images', 'documented-follow-up', 'outcome-only', 'none'].includes(level))
  }
})

test('the audit covers every library record once without changing its screening', () => {
  assert.deepEqual(audit.map(a => a.caseId).sort(), [...known.keys()].sort())
  const rows = new Map(candidates.map(r => [r.caseId, r.disposition]))
  for (const a of audit) {
    const c = known.get(a.caseId)
    assert.equal(a.screening, c.screening)
    assert.equal(a.lesionId, c.lesionId)
    assert.ok(filled(a.note))
    if (rows.has(a.caseId)) assert.equal(a.result, rows.get(a.caseId))
    else assert.ok(!['candidate', 'blocked'].includes(a.result), a.caseId)
    if (c.flags.length) assert.ok(['flagged', 'blocked'].includes(a.result), a.caseId)
  }
})

test('external leads are new, licensed, consented and unreviewed, or blocked with a reason', () => {
  const used = JSON.stringify([...records.values()]).toLowerCase()
  assert.equal(new Set(leads.map(l => l.id)).size, leads.length)
  assert.equal(new Set(leads.map(l => l.doi.toLowerCase())).size, leads.length)
  for (const l of leads) {
    assert.ok(!used.includes(l.doi.toLowerCase()) && !used.includes(l.id.toLowerCase()), 'already in Docutis: ' + l.id)
    assert.equal(l.url, 'https://doi.org/' + l.doi)
    assert.equal(l.status, draft)
    assert.ok(Object.hasOwn(targets, l.category) && l.missingChecks.length >= 2 && l.figures.length)
    if (l.disposition === 'blocked') { assert.ok(filled(l.blockedReason)); continue }
    assert.equal(l.disposition, 'lead')
    assert.equal(l.licence.article, 'CC BY 4.0')
    assert.ok(['stated', 'Figure 1 only', 'purpose not stated'].includes(l.consent.status) && filled(l.consent.anchor), l.id)
    assert.ok(filled(l.course.anchor) && filled(l.course.locator), l.id)
  }
})

test('no image file, image address, excluded source or approval claim', () => {
  assert.ok(readdirSync(file('.')).every(f => /\.(json|md|mjs|js)$/.test(f) || f === 'maps'))
  const data = JSON.stringify([candidates, maps, audit, leads])
  assert.doesNotMatch(data, /\.(jpe?g|png|gif|webp|tiff?)\b/i)
  assert.doesNotMatch(data, /dermnet|assets\/media|BY-N[CD]|"reviewed":true|clinician approved/i)
})

test('the queue file is current', () => {
  assert.equal(readFileSync(file('REVIEW-QUEUE.md'), 'utf8'), current())
})

test('the source checker finds a wrong anchor, place, DOI and licence', () => {
  const article = by => parse(`<article><article-meta><article-id pub-id-type="doi">10.1/x</article-id><permissions><license xlink:href="https://creativecommons.org/licenses/${by}/">open</license></permissions></article-meta>
    <body><sec><title>2. Case report</title><p>A 5&#8209;year <i>old</i> child.</p><p>It healed &amp; stayed clear.</p></sec><fig><label>Fig. 1</label><caption><p>Before</p></caption></fig></body></article>`)
  const job = (locator, anchor, doi = '10.1/x') => ({ doi, facts: [{ locator, anchor }], figures: ['Figure 1'] })
  assert.deepEqual(check(article('by/4.0'), job('Case report ¶1', '5-year old')), [])
  assert.deepEqual(check(article('by/4.0'), job('Case report ¶2', 'healed & stayed')), [])
  assert.equal(check(article('by/4.0'), job('Case report ¶2', '5-year old')).length, 1)
  assert.equal(check(article('by/4.0'), job('Fig 1 legend', 'After')).length, 1)
  assert.deepEqual(check(article('by/4.0'), job('Case report ¶1', 'child', '10.1/y')), ['DOI differs'])
  assert.deepEqual(check(article('by-nc/4.0'), job('Case report ¶1', 'child')), ['licence by-nc/4.0'])
})
