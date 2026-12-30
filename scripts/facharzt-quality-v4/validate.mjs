// node scripts/facharzt-quality-v4/validate.mjs [--warnings]
import { check, compatibility, staleExplanations } from './checks.mjs'
import * as d from './load.mjs'
const base = { refs: d.allRefs, topics: d.topicIds, skills: d.skills }
const sets = {
  'live bank': check(d.live, { ...base, refs: undefined }),
  replacements: check(d.replacementRows, { ...base, needFeedback: true }),
  explanations: check(d.explanationRows, { ...base, needFeedback: true, keyAnywhere: true }),
  drafts: check(d.draftRows, { ...base, needFeedback: true }),
  alternatives: check(d.alternativeRows, { ...base, needFeedback: true }),
  'bank after acceptance': check(d.merged, { ...base, refs: undefined, keyAnywhere: true }),
  compatibility: { failures: [...compatibility(d.upgrades, d.live), ...staleExplanations(d.explanations, d.live), ...staleExplanations(Object.fromEntries(d.alternatives.map((a) => [a.id, a])), d.live)], warnings: [] },
}
let failed = 0
for (const [name, { failures, warnings }] of Object.entries(sets)) {
  failed += failures.length
  const tally = {}
  for (const w of warnings) tally[w.rule] = (tally[w.rule] || 0) + 1
  console.log(`${name}: ${failures.length} failures, ${warnings.length} warnings ${JSON.stringify(tally)}`)
  for (const f of failures) console.log('  FAIL', f.rule, f.id, f.detail)
  if (process.argv.includes('--warnings')) for (const w of warnings) console.log('  warn', w.rule, w.id, w.detail)
}
console.log('These checks cover structure and wording signals. They do not show clinical accuracy.')
process.exitCode = failed ? 1 : 0
