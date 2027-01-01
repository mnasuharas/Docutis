// Run against a single workstream or all four, with missing files treated as failures.
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import { readFileSync } from 'node:fs'
import { validatePack, viewFor, languages, review } from './contract.mjs'
import { fixtures } from './fixtures.mjs'

const checks = {
  async engine() {
    const { replay, suggest } = await import('../engine/index.mjs')
    const [d] = fixtures
    const start = [{ type: 'ask', id: 'q02' }, { type: 'examine', id: 'e01' }]
    const commit = (step, picks) => ({ type: 'commit', step, picks, confidence: step === 'd01' ? 'medium' : null, day: 0 })
    assert.equal(replay(d, [], 0).stage, 'open')
    assert.deepEqual(replay(d, start, 0).asked, ['q02'])
    const first = [...start, commit('d01', ['a01']), commit('d02', ['a02'])]
    assert.equal(viewFor(d, replay(d, first, 1), 'de').stage, 'waiting')
    assert.equal(viewFor(d, replay(d, first, 2), 'en').stage, 'return')
    const end = replay(d, [...first, { type: 'resume' }, commit('d03', ['a01'])], 0)
    assert.equal(end.stage, 'done')
    assert.equal(suggest(fixtures, end, ['fx-002', 'fx-003']), null)
  },
  async ui() {
    const { mount } = await import('../ui/index.mjs')
    assert.equal(typeof mount, 'function') // Browser interaction checks belong in ui/.
  },
  async simulations() {
    const { simulations } = await import('../simulations/index.mjs')
    validatePack(simulations)
    assert.ok(simulations.every(d => d.kind === 'simulation'))
    for (const d of simulations) for (const lang of languages) {
      const state = { id: d.id, stage: 'open', asked: [], examined: [], ordered: [], decisions: {}, late: [] }
      assert.equal(viewFor(d, state, lang).opening, d.opening[lang])
    }
  },
  async evidence() {
    const rows = JSON.parse(readFileSync(new URL('../evidence/candidates.json', import.meta.url), 'utf8'))
    const script = fileURLToPath(new URL('./inventory.mjs', import.meta.url))
    const inventory = JSON.parse(execFileSync(process.execPath, [script, '--json'], { encoding: 'utf8' }))
    const seen = new Set()
    assert.ok(Array.isArray(rows) && rows.length)
    for (const r of rows) {
      const c = inventory.find(c => c.caseId === r.caseId)
      assert.ok(c && !seen.has(c.lesionId), r.caseId)
      seen.add(c.lesionId)
      assert.equal(r.status, review)
      assert.equal(r.method, c.method)
      assert.ok(['candidate', 'blocked'].includes(r.disposition))
      if (c.flags.length) assert.equal(r.disposition, 'blocked')
      assert.ok(Array.isArray(r.gaps) && r.gaps.every(s => typeof s === 'string' && s.trim()))
      if (r.disposition === 'blocked') assert.ok(r.gaps.length)
      assert.ok(typeof r.locator === 'string' && r.locator.trim())
      assert.ok(typeof r.sourceUrl === 'string' && r.sourceUrl.startsWith('https://') && URL.canParse(r.sourceUrl))
    }
  }
}

const selection = process.argv.slice(2)
for (const name of selection.length ? selection : Object.keys(checks)) {
  assert.ok(Object.hasOwn(checks, name), 'Unknown workstream')
  await checks[name]()
  console.log(name + ' contract passed')
}
