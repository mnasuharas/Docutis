// The physician workbench: version binding, no approval without a person, export and restore.
'use strict'
const test = require('node:test')
const assert = require('node:assert/strict')
const { spawnSync } = require('node:child_process')
const { mkdtempSync, readFileSync, rmSync, writeFileSync } = require('node:fs')
const { tmpdir } = require('node:os')
const { join } = require('node:path')
const root = join(__dirname, '..')
const html = readFileSync(join(root, 'sprechstunde/clinical-review/workbench.html'), 'utf8')
const data = JSON.parse(html.match(/<script type="application\/json" id="data">([\s\S]*?)<\/script>/)[1])
const model = import('../sprechstunde/clinical-review/model.mjs')
const find = id => data.items.find(i => i.id === id)
const day = '2027-01-05', changed = 'sha256-v1:' + '0'.repeat(64)
const allOk = (M, item) => Object.fromEntries(M.checksFor(item).map(c => [c, 'ok']))
const complete = (M, state, id) => M.edit(M.edit(state, find(id), { checks: allOk(M, find(id)) }), find(id), { verdict: 'approved', reviewDate: day })
const signed = state => ({ ...state, reviewer: { name: 'Test Person', role: 'Physician' } })

test('a new review holds no answer, verdict, date or signature', async () => {
  const M = await model, state = M.empty()
  assert.deepEqual([state.items, state.decisions, state.reviewer], [{}, {}, { name: '', role: '' }])
  for (const i of data.items) { assert.deepEqual(M.blank(i), { contentVersion: i.contentVersion, checks: {}, verdict: null, corrections: '', notes: '' }); assert.equal(M.status(state, i), 'open') }
  const p = M.progress(state, data.items, data.decisions)
  assert.deepEqual([p.done, p.answered, p.medicalAnswered], [0, 0, 0])
  assert.throws(() => M.exportPacket(state, data, day), /reviewer/)
})

test('approval needs every separate check, a date, no open correction and no block', async () => {
  const M = await model, item = find('case-g27-01'), list = M.checksFor(item)
  assert.deepEqual(list, ['clinical', 'language-de', 'language-tr', 'language-en', 'evidence', 'image'])
  assert.ok(!M.checksFor(find('sim-001')).includes('image'))
  const base = { ...M.blank(item), checks: allOk(M, item), reviewDate: day }
  assert.deepEqual(M.blockers(item, base, 'approved'), [])
  for (const c of list) assert.deepEqual(M.blockers(item, { ...base, checks: { ...base.checks, [c]: 'correction' } }, 'approved'), ['all-checks'], c)
  for (const date of [undefined, '', '2027-02-30', 'today']) assert.deepEqual(M.blockers(item, { ...base, reviewDate: date }, 'approved'), ['date'])
  assert.deepEqual(M.blockers(item, { ...base, corrections: 'x' }, 'approved'), ['open-correction'])
  assert.deepEqual(M.blockers(item, base, 'approved_with_minor_corrections'), ['note'])
  assert.deepEqual(M.blockers(item, base, 'changes_requested'), ['correction-text'])
  const held = find('case-i20261224-03')
  assert.deepEqual(M.blockers(held, { ...M.blank(held), checks: allOk(M, held), reviewDate: day }, 'approved'), ['blocked'])
  assert.throws(() => M.edit(M.empty(), item, { verdict: 'approved', reviewDate: day }), /all-checks/)
  assert.throws(() => M.edit(M.empty(), item, { checks: { clinical: 'yes' } }), /unknown answer/)
})

test('no visit can be approved while a medical question about it is open', async () => {
  const M = await model, visits = data.items.filter(i => i.kind === 'simulation')
  assert.equal(visits.length, 12)
  for (const item of visits.filter(i => i.decisions.length)) assert.deepEqual(M.blockers(item, { ...M.blank(item), checks: allOk(M, item), reviewDate: day }, 'approved'), ['blocked'], item.id)
})

test('a later correction withdraws the verdict', async () => {
  const M = await model, item = find('case-g27-01')
  let state = complete(M, M.empty(), item.id)
  assert.equal(M.status(state, item), 'done')
  state = M.edit(state, item, { corrections: 'Wording' })
  assert.equal(M.current(state, item).verdict, null)
  assert.ok(!('reviewDate' in M.current(state, item)))
  assert.equal(M.status(state, item), 'started')
})

test('a review counts only for the content it was made on and stays in the history', async () => {
  const M = await model, item = find('case-g27-01'), state = complete(M, M.empty(), item.id), next = { ...item, contentVersion: changed }
  assert.equal(M.status(state, next), 'outdated')
  assert.equal(M.progress(state, [next], []).done, 0)
  const again = M.edit(state, next, { notes: 'second look' })
  assert.equal(M.current(again, next).verdict, null)
  assert.deepEqual(M.current(again, next).checks, {})
  assert.equal(again.older.length, 1)
  assert.equal(again.older[0].verdict, 'approved')
  const d = data.decisions[0], decided = M.decide(M.empty(), d, 'o1')
  assert.ok(M.answered(decided, d))
  assert.equal(M.answered(decided, { ...d, version: changed }), null)
  assert.throws(() => M.decide(M.empty(), d, 'o9'), /unknown option/)
})

test('export and restore keep the state and only current entries are exported', async () => {
  const M = await model
  let state = complete(M, signed(M.empty()), 'case-g27-01')
  state = M.edit(state, find('case-g27-04'), { checks: { image: 'correction' }, corrections: 'Crop the arrows' })
  state = M.decide(state, data.decisions[1], 'o2', 'local wording')
  const packet = JSON.parse(JSON.stringify(M.exportPacket(state, data, day)))
  assert.deepEqual([packet.provenance, packet.localOnly], ['human-submitted', true])
  assert.deepEqual(M.verifyPacket(packet, data), { valid: ['case-g27-04', 'case-g27-01', data.decisions[1].id], stale: [], invalid: [] })
  assert.deepEqual(M.restore(packet, data), state)
  const moved = { ...data, items: data.items.map(i => i.id === 'case-g27-01' ? { ...i, contentVersion: changed } : i) }
  assert.deepEqual(M.verifyPacket(packet, moved).stale, ['case-g27-01'])
  assert.ok(!M.exportPacket(state, moved, day).items.some(i => i.id === 'case-g27-01'))
})

test('forged or damaged files are refused', async () => {
  const M = await model, good = M.exportPacket(complete(M, signed(M.empty()), 'case-g27-01'), data, day)
  const bend = change => { const p = JSON.parse(JSON.stringify(good)); change(p); return p }
  const invalid = change => M.verifyPacket(bend(change), data).invalid
  assert.deepEqual(invalid(p => { p.items[0].checks = {} }), ['case-g27-01'], 'approval without checks')
  assert.deepEqual(invalid(p => { delete p.items[0].reviewDate }), ['case-g27-01'], 'approval without a date')
  assert.deepEqual(invalid(p => { p.items[0].verdict = 'published' }), ['case-g27-01'])
  assert.deepEqual(invalid(p => { p.items[0].id = 'sim-999' }), ['sim-999'])
  assert.deepEqual(invalid(p => { p.items.push(p.items[0]) }), ['case-g27-01'], 'duplicate')
  assert.deepEqual(invalid(p => { p.decisions.push({ id: 'D01', option: 'o7', version: data.decisions[0].version }) }), ['D01'])
  for (const change of [p => { p.provenance = 'ai-generated' }, p => { p.reviewer.name = ' ' }, p => { p.format = 'v0' }, p => { p.localOnly = false }]) assert.throws(() => M.verifyPacket(bend(change), data))
  assert.throws(() => M.restore(bend(p => { p.items[0].checks = {} }), data), /invalid entries/)
})

test('the command line reports a file made on older content', () => {
  const dir = mkdtempSync(join(tmpdir(), 'sp-review-')), file = join(dir, 'review.json')
  const run = packet => { writeFileSync(file, JSON.stringify(packet)); return spawnSync(process.execPath, [join(root, 'scripts/sprechstunde-clinical-validate.mjs'), '--review', file], { encoding: 'utf8' }) }
  const packet = version => ({ format: 'docutis-sprechstunde-local-review-v1', provenance: 'human-submitted', localOnly: true, reviewer: { name: 'Test Person', role: 'Physician' }, decisions: [], older: [],
    items: [{ id: 'sim-001', kind: 'simulation', contentVersion: version, checks: { clinical: 'ok' }, verdict: null, corrections: '', notes: '' }] })
  try {
    assert.equal(run(packet(find('sim-001').contentVersion)).status, 0)
    const old = run(packet(changed))
    assert.equal(old.status, 1)
    assert.match(old.stdout, /older content: sim-001/)
    assert.equal(run({}).status, 1)
  } finally { rmSync(dir, { recursive: true }) }
})

test('filters combine and the overview counts match', async () => {
  const M = await model, state = complete(M, M.empty(), 'case-g27-01')
  const ids = f => M.select(data.items, state, f).map(i => i.id)
  assert.equal(ids({}).length, data.items.length)
  assert.deepEqual(ids({ query: 'SIM-01' }), ['sim-010', 'sim-011', 'sim-012'])
  assert.ok(!ids({ open: true }).includes('case-g27-01'))
  assert.ok(M.select(data.items, state, { readiness: 'BLOCKED_MEDIA' }).every(i => i.state === 'BLOCKED_MEDIA'))
  assert.deepEqual(ids({ topic: 'hair', kind: 'simulation' }), ['sim-005'])
  assert.ok(M.select(data.items, state, { missing: true }).every(i => i.missing))
  assert.ok(ids({ missing: true }).length < data.items.length)
})

test('the comparison shows both wordings completely', async () => {
  const { wordDiff } = await model
  let compared = 0
  for (const i of data.items) for (const [path, old] of Object.entries(i.changes?.fields ?? {})) {
    const now = i.content.find(([p]) => p === path)[1]
    for (const l of ['de', 'tr', 'en']) { const d = wordDiff(old[l], now[l]); assert.equal(d.left.map(x => x.text).join(''), old[l]); assert.equal(d.right.map(x => x.text).join(''), now[l]); compared++ }
  }
  assert.ok(compared > 100)
  assert.deepEqual(wordDiff('a b c', 'a x c').right.filter(x => x.changed).map(x => x.text), ['x'])
})

test('the page is self-contained and does not show an image while consent is open', () => {
  assert.match(html, /default-src 'none'/)
  assert.doesNotMatch(html, /<script[^>]+src=|<link[^>]+stylesheet|\bfetch\(|XMLHttpRequest|innerHTML|\beval\(/)
  assert.match(html, /<meta name="robots" content="noindex">/)
  const blocked = data.items.filter(i => i.kind === 'blocked-case')
  assert.ok(blocked.length && blocked.every(i => i.media.every(x => x.src === null && x.alt === '')))
  const real = data.items.filter(i => i.kind === 'real-case')
  assert.equal(real.filter(i => i.consent === 'images-not-named').length, 8)
  for (const i of real) for (const x of i.media) {
    if (i.consent === 'images-named') assert.match(x.src, /^\.\.\/\.\.\/assets\/media\//)
    else { assert.equal(x.src, null); assert.equal(x.alt, '') }
  }
  assert.ok(data.sources.every(s => s.url.startsWith('https://')) && data.shortlist.every(s => s.url.startsWith('https://')))
  assert.ok(data.decisions.every(d => !d.options.some(o => 'selected' in o || 'recommended' in o)))
})

test('blocked images have no address even when a map exists or a safety check fails', async () => {
  const { load, build } = await import('../scripts/sprechstunde-clinical-lib.mjs')
  const { workbenchData } = await import('../scripts/sprechstunde-clinical-build.mjs')
  const m = load(), id = 'case-g27-01'
  const held = find('case-i20261224-03')
  assert.equal(held.kind, 'blocked-case')
  assert.equal(held.state, 'BLOCKED_MEDIA')
  assert.equal(data.items.filter(i => i.state === 'BLOCKED_MEDIA').length, 15)
  assert.ok(!m.maps.some(row => row.caseId === held.id))
  assert.ok(m.candidates.find(row => row.caseId === held.id).disposition === 'blocked')
  m.quarantine.hidden.push(m.records[id].images[0].src)
  const result = build(m, data.asOf)
  const item = workbenchData(m, result).items.find(i => i.id === id)
  assert.equal(item.state, 'BLOCKED_SAFETY')
  assert.ok(item.media.every(x => x.src === null && !x.alt))
  assert.ok(result.inventory.media.filter(row => row.caseId === id).every(x => x.blocked))
})

test('only ready items accept a positive verdict, including on import', async () => {
  const M = await model
  for (const id of ['sim-007', 'sim-010', 'case-i20261224-03']) {
    const item = find(id)
    const r = { ...M.blank(item), checks: allOk(M, item), reviewDate: day }
    for (const verdict of ['approved', 'approved_with_minor_corrections']) {
      const entry = { ...r, verdict, notes: 'Test only' }
      assert.throws(() => M.edit(M.empty(), item, entry), /blocked/)
      const packet = M.exportPacket(signed(M.empty()), data, day)
      packet.items.push({ id, kind: item.kind, ...entry })
      assert.deepEqual(M.verifyPacket(packet, data).invalid, [id])
    }
    assert.deepEqual(M.blockers(item, { ...r, corrections: 'Test only' }, 'changes_requested'), [])
  }
})

test('offline reviews age with the source and cannot silently renew an older verdict', async () => {
  const M = await model, copy = structuredClone(data), item = copy.items.find(i => i.id === 'sim-008')
  // The visit has an open question today. Ageing is tested on the state it would have once that is settled.
  item.state = 'READY_FOR_PHYSICIAN_REVIEW'
  const seen = M.edit(signed(M.empty()), item, { checks: allOk(M, item) }), review = M.edit(seen, item, { verdict: 'approved', reviewDate: day })
  M.refreshCurrency(copy, '2027-01-01')
  assert.equal(copy.expiry.find(s => s.id === 'ro').status, 'expired')
  assert.equal(M.status(review, item), 'done')
  M.refreshCurrency(copy, '2027-03-01')
  assert.equal(item.state, 'NEEDS_SOURCE_VERIFICATION')
  assert.equal(M.status(review, item), 'outdated')
  assert.deepEqual(M.exportPacket(review, copy, day).items, [])
  M.refreshCurrency(copy, '2026-11-01')
  assert.equal(item.state, 'NEEDS_SOURCE_VERIFICATION')
})

test('a changed claim or consent note invalidates associated reviews and decisions', async () => {
  const { load, build } = await import('../scripts/sprechstunde-clinical-lib.mjs')
  const { workbenchData } = await import('../scripts/sprechstunde-clinical-build.mjs')
  const M = await model, m = load()
  m.claims.find(c => c.simId === 'sim-010').text.de += ' Test'
  m.media.consentScope['case-b20261202-02'] = 'images-named'
  const changed = workbenchData(m, build(m, data.asOf))
  for (const id of ['sim-010', 'case-b20261202-02'])
    assert.notEqual(changed.items.find(i => i.id === id).contentVersion, find(id).contentVersion)
  for (const id of ['D02', 'D10']) {
    const previous = data.decisions.find(d => d.id === id), next = changed.decisions.find(d => d.id === id)
    const state = M.decide(M.empty(), previous, 'o1', 'Old')
    assert.equal(M.answered(state, next), null)
    assert.equal(M.decide(state, next, 'o2').decisions[id].note, '')
  }
})
