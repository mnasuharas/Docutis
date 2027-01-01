import { visit } from '../compact/format.mjs'
import { references } from './evidence.mjs'

export function words(row) {
  const values = row.split('|')
  if (values.length !== 3 || values.some(s => !s.trim() || s.trim() !== s)) throw Error('Invalid translation row: ' + row)
  const [de,tr,en] = values
  return {de,tr,en}
}

// Alternate the order of the plans independently of the rationale. The compact engine
// records the learner's reasoning. Its debrief has no clinical correctness score.
export function brief(n, skill, rows) {
  const id = 'sim-' + n
  const [complaint,q1,h1,q2,h2,q3,h3,exam,plan,other,reason,anchor,feedback,result] = rows.map(words)
  if (rows.length !== 14) throw Error(id + ' incomplete')
  const reasons = [[skill,reason],[skill === 'history' ? 'morphology' : 'history',anchor]]
  return visit({id, skill, delayDays:0, complaint, history:[[q1,h1],[q2,h2],[q3,h3]], exam,
    actions: n % 2 ? [other,plan] : [plan,other], reasons: n % 4 < 2 ? reasons.reverse() : reasons,
    feedback,result,sources:references(id).map(r => r.url)})
}
