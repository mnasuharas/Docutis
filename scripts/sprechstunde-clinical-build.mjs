// Builds the inventory, the readiness manifest and the physician workbench.
// node scripts/sprechstunde-clinical-build.mjs --write            uses today for guideline validity
// node scripts/sprechstunde-clinical-build.mjs --write 2026-12-30 uses the given day
// Without --write it compares the stored files with the content and changes nothing.
import { readFileSync, writeFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
import { statements } from '../sprechstunde/simulations/checks.mjs'
import { build, fingerprint, labels, load, reviewDir, states, expiryBlocks, expiryWarns } from './sprechstunde-clinical-lib.mjs'

const part = name => readFileSync(new URL(name, reviewDir), 'utf8')
const L = (de, tr, en) => ({ de, tr, en })

// Every label with the draft grade of a choice, and every statement with its basis and places in the sources.
function content(d) {
  const all = Object.entries(labels(d)), said = statements(d), at = path => path.split('.').reduce((v, k) => Array.isArray(v) ? v.find((x, i) => (x?.id ?? String(i + 1)) === k) : v?.[k], d)
  return all.map(([path, value]) => {
    const parent = path.replace(/\.[^.]+$/, ''), row = at(parent)
    if (path.endsWith('.text') && said[parent]) return [path, value, { basis: said[parent].basis, refs: said[parent].refs }]
    return row?.grade && path.endsWith('.label') ? [path, value, { grade: row.grade }] : [path, value]
  })
}

export function workbenchData(m, { items, manifest, inventory }) {
  const key = new Map(m.sources.sources.map(s => [s.url, s.id])), extra = new Map(inventory.items.map(i => [i.id, i])), media = new Map(inventory.media.map(i => [i.imageId, i]))
  const base = i => ({ id: i.id, kind: i.kind, topic: i.topic, state: i.state, urgency: i.urgency, decisions: i.decisions, contentVersion: i.contentVersion, missing: extra.get(i.id).missingInformation.length > 0 })
  const list = items.map(i => {
    if (i.kind === 'simulation') {
      const d = m.simulations.find(x => x.id === i.id), places = new Map()
      for (const r of Object.values(m.evidence[i.id].fields).flat()) places.set(r.url + r.locator, { id: key.get(r.url), locator: r.locator })
      return { ...base(i), nextExpiry: i.guidelineCurrency.nextExpiry, title: Object.fromEntries(Object.keys(d.opening).map(l => [l, d.patient.who[l] + ', ' + d.patient.visit[l]])), content: content(d), places: [...places.values()],
        claims: m.claims.filter(c => c.simId === i.id).map(({ id, class: c, text, strength, sources }) => ({ id, class: c, text, strength, sources })),
        changes: m.original?.visits[i.id] ? { reason: m.changes.visits[i.id].reason, main: m.changes.visits[i.id].main, fields: m.original.visits[i.id] } : null }
    }
    const row = m.candidates.find(c => c.caseId === i.id), record = m.records[i.id], map = m.maps.find(x => x.caseId === i.id), note = m.cases.cases[i.id]
    const visible = map && !i.state.startsWith('BLOCKED_') && record.images.every(x => media.get(x.id)?.blocked === false)
    const images = record.images.map(x => ({ id: x.id, src: visible ? '../../' + x.src : null, alt: visible ? x.alt : '', licence: x.license, attribution: x.attribution, flags: media.get(x.id).privacy.flags }))
    const shared = { ...base(i), consent: m.media.consentScope[i.id], media: images }
    if (!map) return { ...shared, title: L(record.title, record.title, record.title), source: { title: record.images[0].source, url: row.sourceUrl, licence: record.images[0].license }, facts: { limitations: row.gaps } }
    const facts = Object.fromEntries(['observed', 'sourceInterpretations', 'differentials', 'management'].map(k => [k, map[k].map(({ text, locator }) => ({ text, locator }))]))
    return { ...shared, title: note.diagnosis, check: note.check, contradiction: note.contradiction, source: { title: map.source.title, url: map.source.url, licence: map.source.licence },
      facts: { ...facts, timepoints: map.followUp.timepoints.map(({ when, text, locator }) => ({ when, text, locator })), limitations: map.limitations.map(({ text, locator }) => ({ text, locator })), educationalPossibilities: map.educationalPossibilities } }
  })
  const lead = new Map(m.leads.map(l => [l.id, l.url])), order = { high: 0, medium: 1, low: 2 }, kinds = { clinical: 0, rights: 1, teaching: 2 }
  return { asOf: manifest.asOf, states, expiryBlocks, expiryWarns, expiry: manifest.guidelineExpiry, items: list,
    decisions: m.decisions.decisions.map(d => ({ ...d, version: fingerprint({
      question: d, versions: d.items.map(id => extra.get(id).contentVersion),
      sources: d.sources.map(id => m.sources.sources.find(s => s.id === id)),
      shortlist: d.id === 'D13' ? m.shortlist : undefined
    }) })).sort((a, b) => kinds[a.kind] - kinds[b.kind] || order[a.urgency] - order[b.urgency]),
    sources: m.sources.sources.map(({ id, title, version, url, validTo, access, limits }) => ({ id, title, version: version.replace(/, valid to .*/, ''), url, validTo, access, limits })), notCited: m.sources.notCited,
    shortlist: m.shortlist.entries.map(s => ({ ...s, url: lead.get(s.id) ?? m.candidates.find(c => c.caseId === s.id).sourceUrl })) }
}

export function page(data) {
  const model = part('model.mjs').replace(/^export /gm, ''), app = part('app.mjs').replace(/^import .*\n/m, '')
  const safe = JSON.stringify(data).replaceAll('<', '\\u003c')
  return `<!doctype html>
<html lang="tr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="robots" content="noindex">
<meta name="referrer" content="no-referrer">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src 'self' data:; font-src 'self'; base-uri 'none'; form-action 'none'">
<title>Docutis · Sprechstunde</title>
<link rel="icon" href="data:,">
<!-- Generated by scripts/sprechstunde-clinical-build.mjs. Edit model.mjs, app.mjs or workbench.css. -->
<style>
${part('workbench.css')}</style>
</head>
<body>
<script type="application/json" id="data">${safe}</script>
<script type="module">
${model}${app}</script>
</body>
</html>
`
}

export function render(m, today) {
  const result = build(m, today), out = value => JSON.stringify(value, null, 1) + '\n'
  return { 'inventory.json': out(result.inventory), 'manifest.json': out(result.manifest), 'workbench.html': page(workbenchData(m, result)) }
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const write = process.argv.includes('--write'), day = process.argv.find(a => /^\d{4}-\d{2}-\d{2}$/.test(a))
  const today = day ?? (write ? new Date().toISOString().slice(0, 10) : JSON.parse(part('manifest.json')).asOf)
  let old = 0
  for (const [name, text] of Object.entries(render(load(), today))) {
    if (write) writeFileSync(new URL(name, reviewDir), text)
    else if (part(name) !== text) { old++; console.error(name + ' is out of date. Run this script with --write') }
  }
  console.log(write ? 'Written for ' + today : old ? '' : 'Inventory, manifest and workbench are current')
  process.exitCode = old ? 1 : 0
}
