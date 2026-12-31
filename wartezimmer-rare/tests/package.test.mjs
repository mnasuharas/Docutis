// Pictures, copies of the V2 contract, derived files and the borders of this folder.
import test from 'node:test'
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { readFileSync, readdirSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { render, slots } from '../tools/build_docs.mjs'
const root = fileURLToPath(new URL('..', import.meta.url)), json = p => JSON.parse(readFileSync(join(root, p)))
const files = (dir = '') => readdirSync(join(root, dir)).flatMap(n => { const p = join(dir, n); return statSync(join(root, p)).isDirectory() ? (n === '__pycache__' ? [] : files(p)) : [p] })
const images = json('images/candidates.json'), articles = json('images/articles.json'), coverage = json('images/coverage.json'), reserved = json('images/reservations.json').reservations

test('the V2 contract copies are unchanged', () => {
  const { commit, sha256 } = json('compat/source.json')
  assert.equal(commit, '0a1385afe5fcaedf801c1ea9afc1cbd8625c142e')
  assert.equal(Object.keys(sha256).length, files('compat').filter(p => p.endsWith('.mjs')).length)
  for (const [f, h] of Object.entries(sha256)) assert.equal(createHash('sha256').update(readFileSync(join(root, 'compat', f))).digest('hex'), h, f)
})
test('derived files match the data', () => { for (const [p, text] of Object.entries(render())) assert.equal(readFileSync(join(root, p), 'utf8'), text, p + ': run node tools/build_docs.mjs --write') })
test('no picture, PDF or embedded image is in the folder', () => {
  for (const p of files()) { assert.doesNotMatch(p, /\.(jpe?g|png|webp|gif|tiff?|bmp|heic|avif|svg|pdf)$/i); assert.doesNotMatch(readFileSync(join(root, p), 'latin1'), /data:image\/[a-z]+;base64,[A-Za-z0-9+/]{40}/, p) }
})
test('no picture is approved, and none is tied to an invented patient', () => {
  for (const x of images) assert.deepEqual(x.review, { physician: 'not reviewed', privacy: 'not reviewed', status: 'awaiting human review' })
  const s = slots()
  assert.equal(s.slots.length, 12)
  assert.ok(s.slots.every(x => x.approved.length === 0) && ['de', 'tr', 'en'].every(l => s.label[l].length > 40))
  for (const x of s.slots) for (const c of x.candidates) assert.equal(images.find(i => i.id === c.id).disease, x.disease)
})
test('licence, written consent and source are complete for groups A and B', () => {
  for (const x of images) {
    assert.ok(['CC BY 4.0', 'CC BY-SA 4.0', 'CC0', 'Public Domain'].includes(x.licence.name), x.id)
    assert.match(x.consent.quote, /publi|image|photo|picture/i, x.id)
    if ('AB'.includes(x.group)) assert.match(x.consent.quote, /\b(?:written|signed)\b/i, x.id)
    assert.ok(x.attribution.includes(x.publication.doi) && x.attribution.includes(x.licence.name), x.id)
    assert.ok(reserved.some(r => r.pmcid === x.publication.pmcid), x.id)
  }
})
test('no picture is already in Docutis and each patient belongs to one article', () => {
  const owner = {}
  for (const x of images) {
    assert.ok(!x.duplicateCheck.sameFileInRepository && !x.duplicateCheck.doiOrPmcidInRepository, x.id)
    assert.ok(x.duplicateCheck.nearHashHits.every(h => h.resolvedByEye === 'different picture'), x.id)
    assert.equal(owner[x.patient] ??= x.publication.pmcid, x.publication.pmcid, x.id)
  }
  assert.equal(new Set(images.map(x => x.id)).size, images.length)
})
test('the coverage table counts what the manifest holds', () => {
  assert.ok(coverage.length >= 40)
  for (const c of coverage) for (const g of 'ABC') assert.equal(new Set(images.filter(x => c.candidates.includes(x.id) && x.group === g && x.imageClass !== 'Differential comparison').map(x => x.patient)).size, c['patients' + g], c.disease + ' ' + g)
  assert.deepEqual([...new Set(coverage.flatMap(c => c.candidates))].sort(), images.map(x => x.id).sort())
  assert.equal(articles.filter(a => a.disposition === 'selected').length, new Set(images.map(x => x.publication.pmcid)).size)
})
test('nothing in this folder is loaded by the site', () => {
  for (const f of ['index.html', 'sw.js', 'service-worker.js', 'app.js']) { let t = ''; try { t = readFileSync(join(root, '..', f), 'utf8') } catch { continue } assert.ok(!t.includes('wartezimmer-rare'), f) }
})
