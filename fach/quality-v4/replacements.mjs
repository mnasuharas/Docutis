// Same shape as fach/question-upgrades-v3.mjs, so the existing merge in fach/data.mjs can use it after review.
// Nothing imports this file at runtime.
import { rows as b1 } from './batch-01.mjs'
import { rows as b2 } from './batch-02.mjs'
import { rows as b3 } from './batch-03.mjs'
import { rows as b4 } from './batch-04.mjs'
import { rows as b5 } from './batch-05.mjs'
import { rows as b6 } from './batch-06.mjs'
import { rows as b7 } from './batch-07.mjs'
import { rows as b8 } from './batch-08.mjs'
export { sources } from './sources.mjs'
export const batches = [b1, b2, b3, b4, b5, b6, b7, b8]
export const rows = batches.flat()
const join = (f) => [0, 1, 2].map((i) => f[0][i] + ' ' + f[1][i])
export const upgrades = Object.fromEntries(rows.map((r) => [r.id, {
  originalRevision: r.originalRevision,
  replacement: {
    id: r.id,
    ...r.meta,
    source: r.references[0],
    references: r.references,
    q: r.stem,
    a: r.options[0],
    options: r.options,
    why: join(r.feedback),
    version: r.version,
    reviewStatus: 'clinician review required',
  },
  byOption: r.feedback,
  learningPoint: r.learningPoint,
  pitfall: r.pitfall,
  reviewPriority: r.reviewPriority,
  cognitiveLevel: r.cognitiveLevel,
  estimatedDifficulty: r.estimatedDifficulty,
  keyRelation: r.keyRelation,
  ...(r.keyCorrection && { keyCorrection: r.keyCorrection }),
  ...(r.suggestedSkill && { suggestedSkill: r.suggestedSkill }),
}]))
