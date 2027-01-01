'use strict'
const test = require('node:test')
const assert = require('node:assert/strict')

const load = () => import('../tools/wartezimmer-education/audit.mjs')
const loader = () => import('../tools/wartezimmer-education/load.mjs')

function label(de, tr = de, en = de) { return { de, tr, en } }
function statement(text) { return { text: label(text), basis: 'interpretation', refs: [] } }

function visit(over = {}) {
  const base = {
    id: 'sim-835', version: 2, kind: 'simulation', status: 'clinician review required',
    skill: 'history', level: 'foundation', urgent: false, speaker: 'parent',
    patient: { who: label('Neugeborenes Mädchen'), visit: label('Erste Vorstellung') },
    opening: label('Unser Baby hat weiße Punkte im Gesicht.'),
    history: [{
      id: 'q01', topic: 'onset', weight: 'key',
      question: label('Seit wann sehen Sie die Punkte?'),
      answer: label('Seit der Geburt.'),
      note: { kind: 'positive', text: label('Beginn seit Geburt') }
    }],
    meds: [],
    exam: [{
      id: 'e01', weight: 'key', label: label('Gesicht ansehen'),
      findings: [{ aspect: 'primary', kind: 'positive', text: label('Feste weiße Papeln') }]
    }],
    tests: [{
      id: 'i01', label: label('Fotos vergleichen'), timing: 'now',
      result: { kind: 'positive', text: label('Gleiche Punkte auf dem alten Foto') },
      grade: 'supported', why: statement('Vergleich hilft.')
    }],
    steps: [{
      id: 'd01', kind: 'management', visit: 1, pick: [1, 1], ranked: false,
      prompt: label('Was empfehlen Sie heute?'),
      options: [
        { id: 'a01', grade: 'supported', label: label('Nicht ausdrücken und den Verlauf erklären'), why: statement('Schonung.') },
        { id: 'a02', grade: 'unsafe', label: label('Die Punkte mit einer Nadel öffnen'), why: statement('Verletzung.') },
        { id: 'a03', grade: 'incomplete', label: label('Eine milde Pflegecreme dünn auftragen'), why: statement('Unnötig.') },
        { id: 'a04', grade: 'unnecessary', label: label('Sofort ein Antibiotikum beginnen'), why: statement('Keine Infektion.') }
      ]
    }],
    followup: {
      delayDays: 28, when: label('Kontrolle in 4 Wochen'),
      scenes: [
        { id: 's01', when: { picked: ['d01.a02'] }, text: label('Nach dem Öffnen ist die Haut gerötet.'), findings: [] },
        { id: 's02', text: label('Die Punkte sind blasser.'), findings: [] }
      ]
    },
    report: {
      diagnosis: statement('Neonatale Milien'),
      objective: label('x'), second: label('y'), takeaway: statement('z'), summary: statement('s'),
      exam: statement('e'), followup: statement('f'), changes: statement('c'), reconsider: statement('r'),
      medication: null, safety: [statement('safe')], detail: [statement('d')],
      differentials: [{ name: label('Akne'), note: statement('n') }]
    },
    gaps: [label('gap')]
  }
  return { ...base, ...over }
}

test('loader reads registered V2 visits without a hardcoded count of 175', async () => {
  const { loadRegistered } = await loader()
  const ctx = loadRegistered()
  assert.ok(ctx.v2Count > 0)
  assert.equal(ctx.visits.length, ctx.v2Count)
  assert.equal(ctx.visits.every(v => v.version === 2), true)
  assert.equal(new Set(ctx.visits.map(v => v.id)).size, ctx.visits.length)
})

test('detects dummy padding and ignores ordinary clinical wording', async () => {
  const { auditGuessability } = await load()
  const dirty = visit()
  dirty.steps[0].options[2].label = label(
    'Eine milde Pflegecreme dünn auftragen, ohne die übrigen Befunde mitzuwerten',
    'Hafif bir krem sürmek, diğer bulguları birlikte değerlendirmeden',
    'Apply a mild cream thinly, without weighing the other findings'
  )
  const hits = auditGuessability(dirty, true).filter(f => f.code === 'dummy-padding')
  assert.equal(hits.length, 3)
  const clean = auditGuessability(visit(), true).filter(f => f.code === 'dummy-padding')
  assert.equal(clean.length, 0)
})

test('length-hint fires only when the supported option is clearly longest', async () => {
  const { auditGuessability } = await load()
  const biased = visit()
  biased.steps[0].options[0].label = label('Nicht ausdrücken, den spontanen Verlauf erklären, Warnzeichen nennen und die Eltern beruhigen, ohne weitere Maßnahmen')
  const hits = auditGuessability(biased, true).filter(f => f.code === 'length-hint')
  assert.ok(hits.length >= 1)
  const balanced = auditGuessability(visit(), true).filter(f => f.code === 'length-hint')
  assert.equal(balanced.length, 0)
})

test('leakage flags a diagnosis in the opening and leaves a symptom opening alone', async () => {
  const { auditLeakage } = await load()
  const spoilers = { 'sim-835': /milien|milia/i }
  const leaked = visit({ opening: label('Unser Baby hat neonatale Milien im Gesicht.') })
  assert.ok(auditLeakage(leaked, spoilers, true).some(f => f.code === 'premature-diagnosis'))
  assert.equal(auditLeakage(visit(), spoilers, true).length, 0)
})

test('negation mismatch is a warning, identical numbers stay silent', async () => {
  const { auditTranslation } = await load()
  const bad = visit()
  bad.history[0].answer = label('Seit der Geburt, kein Fieber.', 'Doğumdan beri, ateş yok.', 'Since birth, the baby is well.')
  const hits = auditTranslation(bad, true)
  assert.ok(hits.some(f => f.code === 'negation-mismatch'))
  const numbered = visit()
  numbered.followup.delayDays = 28
  numbered.followup.when = label('Kontrolle nach 4 Wochen', '4 hafta sonra kontrol', 'Review after 4 weeks')
  assert.equal(auditTranslation(numbered, true).filter(f => f.code === 'number-mismatch').length, 0)
})

test('number mismatch is a confirmed P1 structural finding', async () => {
  const { auditTranslation } = await load()
  const bad = visit()
  bad.followup.when = label('Kontrolle nach 4 Wochen', '4 hafta sonra kontrol', 'Review after 6 weeks')
  const hits = auditTranslation(bad, true).filter(f => f.code === 'number-mismatch')
  assert.equal(hits.length, 1)
  assert.equal(hits[0].severity, 'P1')
  assert.equal(hits[0].status, 'confirmed')
})

test('safety-net wording is not treated as recycled dummy language', async () => {
  const { auditRepetition } = await load()
  const make = (id, unique) => {
    const v = visit({ id })
    v.steps[0].options = v.steps[0].options.map((o, i) => ({ ...o, label: label(unique + ' option ' + i + ' with enough length') }))
    v.steps[0].options[0].label = label('Bei Fieber oder Trinkschwäche sofort wiederkommen')
    return v
  }
  const hits = auditRepetition([make('sim-001', 'Alpha'), make('sim-002', 'Beta'), make('sim-003', 'Gamma'), make('sim-004', 'Delta')], new Set())
  assert.equal(hits.filter(f => f.code === 'recycled-option').length, 0)
})

test('guessing baselines report random and heuristic rates without claiming validation', async () => {
  const { guessingBaselines } = await load()
  const report = guessingBaselines([visit()])
  assert.ok(report.byLang.de.items >= 1)
  assert.ok(report.byLang.de.random > 0 && report.byLang.de.random < 1)
  assert.match(report.note, /not psychometric validation/)
})

test('corrected measurement scores exact sets and does not break length ties by option id', async () => {
  const { measureVisits, scoreSelection, selectionsFor } = await import('../tools/wartezimmer-education/measure.mjs')
  const v = visit()
  const step = v.steps[0]
  const exact = scoreSelection(step, [step.options[0]])
  assert.equal(exact.exact, true)
  assert.equal(exact.normalized, 1)
  const miss = scoreSelection(step, [step.options[1]])
  assert.equal(miss.exact, false)
  assert.equal(miss.intersection, false)
  step.options[1].label = label('Die Punkte mit einer Nadel öffnen')
  step.options[2].label = label('Die Punkte mit einer Nadel öffnen')
  const tied = selectionsFor(v, step, 'de', 'longest')
  assert.ok(tied.length >= 1)
  assert.equal(tied.every(picks => picks.length === 1), true)
  const report = measureVisits([v])
  assert.match(report.note, /Not psychometric validation/)
  assert.ok(report.byLang.de.random.exact > 0)
})

test('actionable proposals never carry a null replacement', async () => {
  const { readFileSync, existsSync } = require('node:fs')
  const path = require('node:path').resolve('reports/wartezimmer-education/actionable-proposals.json')
  if (!existsSync(path)) return
  const rows = JSON.parse(readFileSync(path, 'utf8'))
  assert.ok(rows.length > 0)
  for (const row of rows) {
    assert.ok(row.proposedReplacement && row.proposedReplacement.de && row.proposedReplacement.tr && row.proposedReplacement.en)
    assert.ok(row.originalTextFingerprint)
  }
})

test('auditor CLI modules stay isolated from shared runtime files', async () => {
  const { readFileSync } = require('node:fs')
  const src = readFileSync(require.resolve('../tools/wartezimmer-education/audit.mjs'), 'utf8')
  assert.equal(src.includes('consultations.html'), false)
  assert.equal(src.includes('serviceWorker'), false)
})
