#!/usr/bin/env node
// Educational quality auditor for registered Wartezimmer V2 consultations.
// Heuristic warnings are not clinical approval and must not fail CI by themselves.
import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { shuffled } from '../../sprechstunde/shared/contract.mjs'
import { measureVisits } from './measure.mjs'
import { buildProposalSets } from './proposals.mjs'
import { beforeDiscussion, loadRegistered, paths } from './load.mjs'
import {
  ABSOLUTE, CAUTIOUS, LANGS, NEGATION, URGENT, digits, finding, hasDummy,
  isSafetyLanguage, jaccard
} from './text.mjs'

const DEFENSIBLE = new Set(['supported', 'alternative', 'conditional'])
const WEAK = new Set(['incomplete', 'unnecessary', 'unsafe'])

function learnerFacing(visit) {
  const all = paths(visit)
  return Object.entries(all).filter(([path]) => beforeDiscussion(path, visit) || /^exam\.\w+\.label$/.test(path))
}

function firstDecisionId(visit) {
  return visit.steps[0]?.id
}

function optionRows(visit) {
  return visit.steps.flatMap(step => step.options.map(option => ({ step, option })))
}

export function auditLeakage(visit, spoilers, owned) {
  const out = []
  const re = spoilers[visit.id]
  for (const [path, value] of learnerFacing(visit)) {
    for (const lang of LANGS) {
      const text = value[lang]
      if (re) {
        const hit = text.match(re)
        if (hit) {
          const intentional = /^(steps\.\w+\.prompt)$/.test(path) === false && /\?$/.test(text) && /patient|opening/.test(path)
          out.push(finding({
            caseId: visit.id, language: lang, fieldPath: path + '.' + lang, category: 'leakage',
            code: intentional ? 'patient-named-diagnosis' : 'premature-diagnosis',
            severity: path.startsWith('opening') || path.startsWith('patient') || path.includes('.label') ? 'P1' : 'P1',
            status: 'warning', confidence: 'medium', owned,
            existing: text, rationale: `Learner-facing text contains diagnostic wording "${hit[0]}" before the discussion.`
          }))
        }
      }
      if (/^exam\.\w+\.label$/.test(path) && re && re.test(text)) {
        out.push(finding({
          caseId: visit.id, language: lang, fieldPath: path + '.' + lang, category: 'leakage',
          code: 'exam-heading-leak', severity: 'P1', status: 'warning', owned, existing: text,
          rationale: 'Examination heading exposes the diagnosis.'
        }))
      }
    }
  }
  const first = firstDecisionId(visit)
  for (const step of visit.steps) {
    for (const lang of LANGS) {
      const prompt = step.prompt[lang]
      if (!(re && re.test(prompt))) continue
      if (step.id === first) {
        out.push(finding({
          caseId: visit.id, language: lang, fieldPath: `steps.${step.id}.prompt.${lang}`,
          category: 'leakage', code: 'prompt-leak', severity: 'P1', status: 'warning', owned,
          existing: prompt, rationale: 'The first decision prompt names the diagnosis before the learner decides.'
        }))
      } else {
        out.push(finding({
          caseId: visit.id, language: lang, fieldPath: `steps.${step.id}.prompt.${lang}`,
          category: 'leakage', code: 'later-prompt-diagnosis', severity: 'P3', status: 'warning',
          confidence: 'low', owned, existing: prompt,
          rationale: 'A later prompt names a diagnosis. This may be intentional after histology or a prior decision; confirm it does not leak before the relevant choice.'
        }))
      }
    }
  }
  return out
}

export function lengthStats(step, lang) {
  const rows = step.options.map(o => ({ id: o.id, grade: o.grade, len: o.label[lang].length, text: o.label[lang] }))
  const supported = rows.filter(r => r.grade === 'supported')
  const rest = rows.filter(r => r.grade !== 'supported')
  const best = Math.max(0, ...supported.map(r => r.len))
  const other = Math.max(0, ...rest.map(r => r.len))
  const mean = arr => arr.length ? arr.reduce((s, r) => s + r.len, 0) / arr.length : 0
  return { rows, best, other, ratio: other ? best / other : 0, meanSupported: mean(supported), meanOther: mean(rest) }
}

function pickBy(step, lang, visit, how) {
  const ordered = shuffled(visit, step)
  const k = step.pick[0]
  const scored = ordered.map(o => ({ o, len: o.label[lang].length }))
  if (how === 'longest') scored.sort((a, b) => b.len - a.len || a.o.id.localeCompare(b.o.id))
  if (how === 'shortest') scored.sort((a, b) => a.len - b.len || a.o.id.localeCompare(b.o.id))
  if (how === 'first') return ordered.slice(0, k)
  if (how === 'cautious') scored.sort((a, b) => Number(CAUTIOUS[lang].test(b.o.label[lang])) - Number(CAUTIOUS[lang].test(a.o.label[lang])) || b.len - a.len)
  return scored.slice(0, k).map(x => x.o)
}

function hit(step, picks) {
  const supported = new Set(step.options.filter(o => o.grade === 'supported').map(o => o.id))
  if (!supported.size) return picks.every(o => DEFENSIBLE.has(o.grade))
  return picks.some(o => supported.has(o.id))
}

function randomBaseline(step) {
  const n = step.options.length, k = step.pick[0], s = step.options.filter(o => o.grade === 'supported').length
  if (!n || !k) return 0
  if (k === 1) return s / n
  // Probability that a random k-subset intersects the supported set.
  const comb = (a, b) => { if (b < 0 || b > a) return 0; let r = 1; for (let i = 1; i <= b; i++) r = r * (a - b + i) / i; return r }
  return 1 - comb(n - s, k) / comb(n, k)
}

export function auditGuessability(visit, owned) {
  const out = []
  const dummyHits = []
  for (const { step, option } of optionRows(visit)) {
    for (const lang of LANGS) {
      const text = option.label[lang]
      if (hasDummy(text)) {
        dummyHits.push({ step, option, lang, text })
        out.push(finding({
          caseId: visit.id, language: lang, fieldPath: `steps.${step.id}.options.${option.id}.label.${lang}`,
          category: 'guessability', code: 'dummy-padding', severity: 'P2', status: 'confirmed',
          confidence: 'high', owned, existing: text,
          proposed: text.replace(/,?\s*(ohne die übrigen Befunde mitzuwerten|diğer bulguları birlikte değerlendirmeden|without weighing the other findings)/gi, '').replace(/\s+,/g, ',').trim(),
          rationale: 'A repeated dummy clause lengthens distractors without adding a clinical decision.'
        }))
      }
      if (WEAK.has(option.grade) && ABSOLUTE[lang].test(text) && !isSafetyLanguage(text)) {
        out.push(finding({
          caseId: visit.id, language: lang, fieldPath: `steps.${step.id}.options.${option.id}.label.${lang}`,
          category: 'guessability', code: 'absolute-distractor', severity: 'P3', status: 'warning',
          owned, existing: text, rationale: 'A weak option uses absolute wording that makes elimination easy.'
        }))
      }
    }
    const lens = LANGS.map(l => option.label[l].length)
    if (Math.max(...lens) > Math.min(...lens) * 1.8 && Math.max(...lens) - Math.min(...lens) > 25) {
      out.push(finding({
        caseId: visit.id, language: 'all', fieldPath: `steps.${step.id}.options.${option.id}.label`,
        category: 'translation', code: 'option-length-parity', severity: 'P3', status: 'warning',
        owned, existing: LANGS.map(l => l + ':' + option.label[l]).join(' | '),
        rationale: 'The same option differs sharply in length across languages, often because padding is missing in one language.'
      }))
    }
  }
  for (const step of visit.steps) {
    const labels = Object.fromEntries(LANGS.map(lang => [lang, step.options.map(o => o.label[lang].toLowerCase().trim())]))
    for (const lang of LANGS) {
      if (new Set(labels[lang]).size < labels[lang].length) {
        out.push(finding({
          caseId: visit.id, language: lang, fieldPath: `steps.${step.id}.options`,
          category: 'guessability', code: 'identical-options', severity: 'P1', status: 'confirmed',
          confidence: 'high', owned, rationale: 'Two options are identical in this language.'
        }))
      }
      const stats = lengthStats(step, lang)
      if (stats.ratio > 1.25) {
        out.push(finding({
          caseId: visit.id, language: lang, fieldPath: `steps.${step.id}`,
          category: 'guessability', code: 'length-hint', severity: 'P2', status: 'warning',
          owned, existing: `supported ${stats.best} vs others ${stats.other}`,
          rationale: 'The supported choice is substantially longer than every alternative.'
        }))
      }
      const supported = step.options.filter(o => o.grade === 'supported')
      const others = step.options.filter(o => o.grade !== 'supported')
      if (supported.length === 1 && others.length && CAUTIOUS[lang].test(supported[0].label[lang]) && others.every(o => !CAUTIOUS[lang].test(o.label[lang]))) {
        out.push(finding({
          caseId: visit.id, language: lang, fieldPath: `steps.${step.id}.options.${supported[0].id}.label.${lang}`,
          category: 'guessability', code: 'cautious-key', severity: 'P2', status: 'warning',
          owned, existing: supported[0].label[lang],
          rationale: 'Only the supported option uses unusually cautious or professional wording.'
        }))
      }
    }
    const supported = step.options.filter(o => o.grade === 'supported')
    if (supported.length > step.pick[1] && step.pick[1] === 1 && step.kind !== 'counselling') {
      out.push(finding({
        caseId: visit.id, language: 'all', fieldPath: `steps.${step.id}`,
        category: 'guessability', code: 'multiple-defensible', severity: 'P2', status: 'warning',
        owned, rationale: `${supported.length} supported options exist but only one can be chosen.`
      }))
    }
  }
  return out
}

export function guessingBaselines(visits) {
  const tallies = { longest: 0, shortest: 0, first: 0, cautious: 0, random: 0, n: 0 }
  const byLang = Object.fromEntries(LANGS.map(l => [l, { ...tallies }]))
  for (const visit of visits) for (const step of visit.steps) for (const lang of LANGS) {
    const rec = byLang[lang]
    rec.n++
    rec.random += randomBaseline(step)
    for (const how of ['longest', 'shortest', 'first', 'cautious']) {
      if (hit(step, pickBy(step, lang, visit, how))) rec[how]++
    }
  }
  const summarise = rec => ({
    items: rec.n,
    random: rec.n ? rec.random / rec.n : 0,
    longest: rec.n ? rec.longest / rec.n : 0,
    shortest: rec.n ? rec.shortest / rec.n : 0,
    firstAfterShuffle: rec.n ? rec.first / rec.n : 0,
    cautious: rec.n ? rec.cautious / rec.n : 0
  })
  return { byLang: Object.fromEntries(LANGS.map(l => [l, summarise(byLang[l])])), note: 'Hit means the guessed set contains at least one supported option. This is a blind heuristic, not psychometric validation.' }
}

export function auditRepetition(visits, ownedSet) {
  const out = []
  const openings = visits.map(v => ({ id: v.id, de: v.opening.de, tr: v.opening.tr, en: v.opening.en }))
  for (let i = 0; i < openings.length; i++) for (let j = i + 1; j < openings.length; j++) {
    const sim = jaccard(openings[i].de, openings[j].de)
    if (sim >= 0.72) {
      out.push(finding({
        caseId: openings[i].id, language: 'de', fieldPath: 'opening.de', category: 'repetition',
        code: 'near-identical-opening', severity: 'P3', status: 'warning', owned: ownedSet.has(openings[i].id),
        existing: openings[i].de, rationale: `Opening is similar to ${openings[j].id} (Jaccard ${sim.toFixed(2)}).`
      }))
    }
  }
  const optionBag = new Map()
  for (const visit of visits) for (const step of visit.steps) for (const option of step.options) {
    const key = option.label.de.toLowerCase().replace(/\s+/g, ' ').trim()
    if (key.length < 18 || isSafetyLanguage(key)) continue
    if (!optionBag.has(key)) optionBag.set(key, [])
    optionBag.get(key).push(visit.id + ':' + step.id + '.' + option.id)
  }
  for (const [text, places] of optionBag) {
    const ids = new Set(places.map(p => p.split(':')[0]))
    if (ids.size >= 4) {
      const caseId = [...ids][0]
      out.push(finding({
        caseId, language: 'de', fieldPath: 'steps.options.label.de', category: 'repetition',
        code: 'recycled-option', severity: 'P3', status: 'warning', owned: ownedSet.has(caseId),
        existing: text, rationale: `The same German option appears in ${ids.size} visits: ${[...ids].slice(0, 8).join(', ')}.`
      }))
    }
  }
  return out
}

export function auditRealism(visit, owned) {
  const out = []
  const who = visit.patient.who.de + ' ' + visit.opening.de
  const ages = [...who.matchAll(/\b(\d{1,3})\b/g)].map(m => Number(m[1])).filter(n => n > 0 && n < 120)
  if (/\b(neugeboren|säugling|kleinkind|mädchen|junge|baby)\b/i.test(visit.patient.who.de) && /\b(sie|ihr|ihre)\b/i.test(visit.opening.de) === false && visit.speaker === 'patient' && /\bich\b/i.test(visit.opening.de) && ages.some(n => n < 8)) {
    out.push(finding({
      caseId: visit.id, language: 'de', fieldPath: 'opening.de', category: 'realism',
      code: 'speaker-age', severity: 'P2', status: 'warning', owned,
      existing: visit.opening.de, rationale: 'A young child appears to speak as the patient without a parent speaker flag.'
    }))
  }
  for (const test of visit.tests) {
    if (test.timing === 'now' && /nicht (abgenommen|entnommen)|not taken|alınmadı/i.test(test.result.de + test.result.en + test.result.tr) && test.grade === 'supported') {
      out.push(finding({
        caseId: visit.id, language: 'de', fieldPath: `tests.${test.id}`, category: 'realism',
        code: 'supported-test-without-result', severity: 'P2', status: 'warning', owned,
        existing: test.result.de, rationale: 'A supported immediate test reports that it was not taken.'
      }))
    }
  }
  if (visit.followup) {
    const conditional = visit.followup.scenes.filter(s => s.when)
    const manage = visit.steps.find(s => s.kind === 'management' && s.visit === 1)
    if (manage && !conditional.length) {
      out.push(finding({
        caseId: visit.id, language: 'all', fieldPath: 'followup.scenes', category: 'realism',
        code: 'identical-followup', severity: 'P2', status: 'warning', owned,
        rationale: 'Follow-up has no conditional scene, so different management choices may share one outcome.'
      }))
    }
    if (manage && conditional.length) {
      const mentioned = JSON.stringify(conditional.map(s => s.when))
      const unused = manage.options.filter(o => WEAK.has(o.grade) && !mentioned.includes(manage.id + '.' + o.id) && !mentioned.includes(o.id))
      if (unused.length === manage.options.filter(o => WEAK.has(o.grade)).length && unused.length) {
        out.push(finding({
          caseId: visit.id, language: 'all', fieldPath: 'followup.scenes', category: 'realism',
          code: 'weak-choice-no-branch', severity: 'P3', status: 'warning', owned,
          rationale: 'No weak first-visit management choice changes the follow-up scene conditions.'
        }))
      }
    }
  }
  const keyQs = visit.history.filter(q => ['safety', 'key'].includes(q.weight))
  if (keyQs.length === 0) {
    out.push(finding({
      caseId: visit.id, language: 'all', fieldPath: 'history', category: 'realism',
      code: 'no-key-history', severity: 'P2', status: 'warning', owned,
      rationale: 'No history item is weighted key or safety, so extra questions may add little educational value.'
    }))
  }
  return out
}

export function auditTranslation(visit, owned) {
  const out = []
  const all = paths(visit)
  for (const [path, value] of Object.entries(all)) {
    const d = LANGS.map(l => digits(value[l]))
    if (d[0] !== d[1] || d[0] !== d[2]) {
      out.push(finding({
        caseId: visit.id, language: 'all', fieldPath: path, category: 'translation',
        code: 'number-mismatch', severity: 'P1', status: 'confirmed', confidence: 'high', owned,
        existing: LANGS.map(l => l + ':' + value[l]).join(' | '),
        rationale: 'Doses, units, durations or other numbers differ across languages.'
      }))
    }
    const clinicalField = /^(opening|history\.\w+\.answer|steps\.\w+\.options\.\w+\.label|followup\.|report\.(safety|medication|diagnosis))/.test(path)
    const neg = LANGS.map(l => NEGATION[l].test(value[l]))
    // Flag only when German and English disagree. Turkish morphology is reviewed separately.
    if (clinicalField && neg[0] !== neg[2]) {
      const short = LANGS.every(l => value[l].split(/\s+/).length <= 5)
      if (!short) out.push(finding({
        caseId: visit.id, language: 'all', fieldPath: path, category: 'translation',
        code: 'negation-mismatch', severity: 'P2', status: 'warning', owned,
        existing: LANGS.map(l => l + ':' + value[l]).join(' | '),
        rationale: 'Negation appears in some languages and not others. Confirm the clinical meaning is unchanged.'
      }))
    }
    const urg = LANGS.map(l => URGENT[l].test(value[l]))
    if (clinicalField && (urg[0] !== urg[1] || urg[0] !== urg[2]) && /opening|safety|followup|steps\.\w+\.options/.test(path)) {
      out.push(finding({
        caseId: visit.id, language: 'all', fieldPath: path, category: 'translation',
        code: 'urgency-mismatch', severity: 'P2', status: 'warning', owned,
        existing: LANGS.map(l => l + ':' + value[l]).join(' | '),
        rationale: 'Urgency wording is present in some languages and absent in others.'
      }))
    }
  }
  for (const step of visit.steps) {
    const grades = step.options.map(o => o.grade).join()
    if (!grades) continue
    const supported = step.options.filter(o => o.grade === 'supported').map(o => o.id).join()
    if (!supported) {
      out.push(finding({
        caseId: visit.id, language: 'all', fieldPath: `steps.${step.id}`, category: 'translation',
        code: 'no-supported-option', severity: 'P1', status: 'warning', owned,
        rationale: 'The step has no supported option. Confirm that alternative or conditional grading is intended in every language.'
      }))
    }
  }
  return out
}

export function auditVisit(visit, ctx) {
  const owned = ctx.owned.has(visit.id)
  return [
    ...auditLeakage(visit, ctx.spoilers, owned),
    ...auditGuessability(visit, owned),
    ...auditRealism(visit, owned),
    ...auditTranslation(visit, owned)
  ]
}

export function rankBacklog(findings) {
  const weight = { P0: 40, P1: 30, P2: 20, P3: 10 }
  const byCase = new Map()
  for (const f of findings) {
    const row = byCase.get(f.caseId) ?? { caseId: f.caseId, score: 0, counts: { P0: 0, P1: 0, P2: 0, P3: 0 }, owned: f.owned }
    row.counts[f.severity] = (row.counts[f.severity] || 0) + 1
    row.score += weight[f.severity] || 0
    byCase.set(f.caseId, row)
  }
  return [...byCase.values()].sort((a, b) => b.score - a.score || a.caseId.localeCompare(b.caseId))
}

export function runAudit(visits = loadRegistered().visits, ctx = loadRegistered()) {
  const findings = visits.flatMap(v => auditVisit(v, ctx))
  findings.push(...auditRepetition(visits, ctx.owned))
  const baselines = guessingBaselines(visits)
  const counts = { P0: 0, P1: 0, P2: 0, P3: 0 }
  for (const f of findings) counts[f.severity] = (counts[f.severity] || 0) + 1
  return {
    generatedAt: new Date().toISOString(),
    registeredV2: visits.length,
    languages: LANGS,
    limitations: [
      'Heuristic warnings are not clinical approval.',
      'No learner response data were available, so guessing baselines are not psychometric validation.',
      'Runtime option order uses the existing stable shuffle in contract.mjs.',
      'Standard safety-net wording is excluded from recycled-option flags when it matches safety stems.'
    ],
    counts,
    baselines,
    backlog: rankBacklog(findings),
    measurement: measureVisits(visits, ctx.owned),
    findings
  }
}

function markdown(report) {
  const lines = [
    '# Wartezimmer educational quality audit',
    '',
    `Registered V2 consultations: ${report.registeredV2}`,
    `Findings: P0 ${report.counts.P0}, P1 ${report.counts.P1}, P2 ${report.counts.P2}, P3 ${report.counts.P3}`,
    '',
    '## Blind guessing baselines',
    '',
    '| Language | Items | Random | Longest | Shortest | First after shuffle | Cautious |',
    '| --- | ---: | ---: | ---: | ---: | ---: | ---: |'
  ]
  for (const lang of LANGS) {
    const b = report.measurement.byLang[lang]
    const pct = x => (x * 100).toFixed(1) + '%'
    lines.push(`| ${lang} | ${b.longest.items} | ${pct(b.random.exact)} | ${pct(b.longest.exact)} | ${pct(b.shortest.exact)} | ${pct(b.first.exact)} | ${pct(b.cautious.exact)} |`)
  }
  lines.push('', 'Exact match is supported-set agreement. Variable-count items are averaged across every permitted pick count. Intersection is no longer the headline metric.', '')
  lines.push('| Language | Random normalized | Longest normalized | Shortest normalized |', '| --- | ---: | ---: | ---: |')
  for (const lang of LANGS) {
    const b = report.measurement.byLang[lang]
    const pct = x => (x * 100).toFixed(1) + '%'
    lines.push(`| ${lang} | ${pct(b.random.normalized)} | ${pct(b.longest.normalized)} | ${pct(b.shortest.normalized)} |`)
  }
  lines.push('', report.baselines.note, '', '## Ranked backlog (top 30)', '')
  for (const row of report.backlog.slice(0, 30)) {
    lines.push(`- ${row.caseId}${row.owned ? ' (owned)' : ''}: score ${row.score}; P0 ${row.counts.P0} P1 ${row.counts.P1} P2 ${row.counts.P2} P3 ${row.counts.P3}`)
  }
  lines.push('', '## Limitations', '')
  for (const x of report.limitations) lines.push('- ' + x)
  return lines.join('\n') + '\n'
}

function perCase(report) {
  const map = {}
  for (const f of report.findings) {
    map[f.caseId] ??= []
    map[f.caseId].push(f)
  }
  return map
}

export function writeReports(report, dir) {
  mkdirSync(dir, { recursive: true })
  const ctx = loadRegistered()
  const sets = buildProposalSets(ctx.visits, report.findings, ctx.owned)
  writeFileSync(resolve(dir, 'summary.md'), markdown(report))
  writeFileSync(resolve(dir, 'measurement.json'), JSON.stringify(report.measurement, null, 2))
  writeFileSync(resolve(dir, 'actionable-proposals.json'), JSON.stringify(sets.actionable, null, 2))
  writeFileSync(resolve(dir, 'unresolved-review.json'), JSON.stringify(sets.unresolved, null, 2))
  writeFileSync(resolve(dir, 'dismissed-false-positives.json'), JSON.stringify(sets.dismissed, null, 2))
  writeFileSync(resolve(dir, 'backlog.json'), JSON.stringify(report.backlog.slice(0, 40), null, 2))
}

const self = fileURLToPath(import.meta.url)
if (process.argv[1] && resolve(process.argv[1]) === self) {
  const outDir = resolve(dirname(self), '../../reports/wartezimmer-education')
  const report = runAudit()
  writeReports(report, outDir)
  console.log(JSON.stringify({ registeredV2: report.registeredV2, counts: report.counts, baselines: report.baselines.byLang, outDir }, null, 2))
}
