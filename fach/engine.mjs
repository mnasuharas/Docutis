// Public entry point of the learning engine. Educational heuristics only.
// The interface shows local dates. Intervals use elapsed days. See docs/facharzt-engine/.
import { evidence } from './engine/evidence.mjs'
import { aggregate } from './engine/mastery.mjs'
export { day, intervals, key } from './engine/config.mjs'
export { evidence }
export { rollup, summarise } from './engine/mastery.mjs'
export { plan } from './engine/session-planner.mjs'
export { parse, repository } from './engine/storage.mjs'
export function prepare(row) {
  // Change the revision even when only one translation or the order of choices changed.
  let n = 5381
  for (const ch of JSON.stringify(row)) n = Math.imul(n, 33) ^ ch.charCodeAt(0)
  return { ...row, rev: (n >>> 0).toString(36), review: 'draft' }
}
export function overview(topics, items, events, now = Date.now()) {
  const index = new Map(items.map((q) => [q.id, []]))
  for (const event of events) index.get(event.id)?.push(event)
  return aggregate(
    topics,
    items.map((q) => evidence(q, index.get(q.id), now)),
  )
}
