// node scripts/facharzt-quality-v4/inventory.mjs [--write]
// Joins the editorial scores with the live bank. Without --write it reports whether inventory.json is current.
import fs from 'node:fs'
import { baselineQuestions } from '../../fach/data.mjs'
import * as d from './load.mjs'
import { explanations as firstRound } from '../../fach/quality-v4/explanations.mjs'
import { check, similarity, tokens, lengthRatio } from './checks.mjs'
const dir = new URL('../../docs/facharzt-quality-v4/', import.meta.url)
const file = new URL('inventory.json', dir)
const scores = new Map(
  fs.readFileSync(new URL('editorial-scores.tsv', dir), 'utf8').trim().split('\n').slice(1).map((line) => {
    const [id, accuracy, reasoning, distractors, explanation, unambiguity, language, action, priority, note] = line.split('\t')
    const s = { accuracy, reasoning, distractors, explanation, unambiguity, language }
    for (const k in s) s[k] = Number(s[k])
    s.total = Object.values(s).reduce((a, b) => a + b)
    return [id, { score: s, action, priority: Number(priority), note: note === '-' ? '' : note }]
  }),
)
const actions = {
  K: 'keep', F: 'add explanation for each option', R: 'rewrite', V: 'verify source and rewrite', C: 'clinical correction candidate',
}
const band = (n, max) => (n / max >= 0.85 ? 'good' : n / max >= 0.65 ? 'acceptable' : 'weak')
const baseline = new Map(baselineQuestions.map((q) => [q.id, q]))
const names = new Map(d.topics.map((t) => [t.id, t.name[2]]))
const warned = {}
for (const w of check(d.live, { topics: d.topicIds, skills: d.skills }).warnings) (warned[w.id] ??= []).push(w)
const bags = d.live.map((q) => [q, tokens(q.q[2] + ' ' + q.a[2])])
const cognition = (q) =>
  ['tx', 'red', 'contra', 'monitor', 'follow'].includes(q.skill) ? 'management'
    : q.skill === 'dd' ? 'differential' : ['dx', 'dermo', 'derm', 'histo'].includes(q.skill) ? 'interpretation' : 'recall'
export const questions = d.live.map((q, i) => {
  const s = scores.get(q.id)
  if (!s) throw Error('No editorial score for ' + q.id)
  const old = baseline.get(q.id)
  const up = d.upgrades[q.id]
  const vignette = /\d+[- ]year|\bpatient\b|\b(man|woman|boy|girl|infant|child|person|newborn)\b/i.test(q.q[2])
  const w = warned[q.id] || []
  return {
    id: q.id,
    revision: q.rev,
    supersededRevision: old.rev === q.rev ? null : old.rev,
    topic: q.topic,
    topicName: names.get(q.topic),
    competency: q.skill,
    registration: 'registered',
    origin: q.byOption ? 'v3 upgrade, live' : 'original',
    reviewStatus: q.reviewStatus || q.review,
    questionType: vignette ? 'case' : 'knowledge',
    cognitiveLevel: { value: vignette && cognition(q) === 'recall' ? 'application' : cognition(q), basis: 'heuristic' },
    estimatedDifficulty: { value: { 1: 0.3, 2: 0.45, 3: 0.6 }[q.level], basis: 'authored level, no learner data' },
    references: q.references || [q.source],
    sourceVerification: s.action === 'C' || s.action === 'V' ? 'claim checked at source in this programme, see ledger' : 'cited by the authors, not re-verified for the live wording',
    clinicalAmbiguity: band(s.score.unambiguity, 10) === 'good' ? 'low' : band(s.score.unambiguity, 10) === 'acceptable' ? 'moderate' : 'high',
    distractorQuality: band(s.score.distractors, 15),
    explanationQuality: band(s.score.explanation, 15),
    explanationForEachOption: Boolean(q.byOption),
    translation: { quality: band(s.score.language, 10), signals: w.filter((x) => /mismatch/.test(x.rule)).map((x) => x.rule) },
    keyLengthRatioDe: Number(lengthRatio(q.options, 0, q.options.findIndex((o) => o[0] === q.a[0])).toFixed(2)),
    related: {
      sameCompetency: d.live.filter((o) => o !== q && o.topic === q.topic && o.skill === q.skill).map((o) => o.id),
      similarWording: bags.filter(([o, b], j) => j !== i && similarity(bags[i][1], b) >= 0.35).map(([o]) => o.id),
    },
    score: s.score,
    approvalBlocked: s.action === 'C' || s.score.unambiguity <= 6,
    requiredAction: actions[s.action],
    priority: s.priority,
    note: s.note,
    proposal: up
      ? { id: q.id, status: 'proposed, not registered', keyRelation: up.keyRelation, references: up.replacement.references, version: up.replacement.version }
      : null,
    explanationProposal: Boolean(d.explanations[q.id]),
    alternativeProposal: d.alternatives.find((a) => a.id === q.id)?.kind || null,
    objectiveClass: d.refocused[q.id]?.class || null,
  }
})
const count = (f) => questions.reduce((m, q) => ((m[f(q)] = (m[f(q)] || 0) + 1), m), {})
const totals = questions.map((q) => q.score.total).sort((a, b) => a - b)
export const inventory = {
  about: 'Editorial assessment of the live bank. Scores are editorial and not validated psychometric measurements. Proposals are listed inside the original question and never counted as questions.',
  baseCommit: 'aee09414a42de9ce0d52d5d73a0726667584579e',
  accessDate: '2026-12-30',
  summary: {
    liveObjective: questions.length,
    recallCardsOutOfScope: d.recall,
    supersededRevisions: questions.filter((q) => q.supersededRevision).length,
    clinicianReviewed: 0,
    unregisteredObjectivePacks: 0,
    proposals: Object.keys(d.upgrades).length,
    explanationSets: Object.keys(d.explanations).length,
    newDrafts: d.drafts.length,
    alternatives: d.alternatives.length,
    objectiveClasses: count((q) => q.objectiveClass || 'not refocused'),
    coverage: {
      liveBefore: questions.filter((q) => q.explanationForEachOption).length,
      afterV4: questions.filter((q) => q.explanationForEachOption || q.proposal || firstRound[q.id]).length,
      afterV41: questions.filter((q) => q.explanationForEachOption || q.proposal || q.explanationProposal).length,
    },
    requiredAction: count((q) => q.requiredAction),
    actionAndPriority: count((q) => `${q.requiredAction} · P${q.priority}`),
    approvalBlocked: questions.filter((q) => q.approvalBlocked).length,
    medianScore: totals[Math.floor(totals.length / 2)],
    lowestScore: totals[0],
    explanationForEachOption: questions.filter((q) => q.explanationForEachOption).length,
  },
  questions,
}
const text = JSON.stringify(inventory, null, 1) + '\n'
if (process.argv.includes('--write')) fs.writeFileSync(file, text)
else if (process.argv[1]?.endsWith('inventory.mjs')) {
  const same = fs.existsSync(file) && fs.readFileSync(file, 'utf8') === text
  console.log(same ? 'inventory.json is current' : 'inventory.json is out of date')
  process.exitCode = same ? 0 : 1
}
if (process.argv[1]?.endsWith('inventory.mjs')) console.log(JSON.stringify(inventory.summary, null, 1))
