// Collects every proposal for the review page. Reads the live bank, changes nothing.
import fs from 'node:fs'
import * as d from './load.mjs'
import { fingerprint } from './review-decisions.mjs'
const read = (f) => JSON.parse(fs.readFileSync(new URL('../../docs/facharzt-quality-v4/' + f, import.meta.url), 'utf8'))
const inventory = new Map(read('inventory.json').questions.map((q) => [q.id, q]))
const ledger = read('verification-ledger.json')
const claims = new Map(ledger.claims.map((c) => [c.id, c]))
const passages = new Map(ledger.sources.map((s) => [s.key, s]))
const sets = new Map(read('explanation-verification.json').sets.map((s) => [s.id, s]))
const corrections = new Map(read('corrections.json').items.map((c) => [c.id, c]))
const firstDecisions = fs.readFileSync(new URL('../../docs/facharzt-quality-v4/CLINICIAN_REVIEW_QUEUE.md', import.meta.url), 'utf8')
  .split('## 1. Decide first')[1].split('## 2.')[0].match(/^\| `([^`]+)`/gm).map((s) => s.slice(3, -1))
const names = new Map(d.topics.map((t) => [t.id, t.name]))
const topicName = (id) => names.get(id) || d.proposedTopics[id]
const rank = { high: 1, medium: 2, standard: 3 }
const byId = new Map(d.live.map((q) => [q.id, q]))
const keyOf = (q) => q.options.findIndex((o) => o[0] === q.a[0])
const liveOf = (q) => ({ q: q.q, options: q.options, key: keyOf(q), why: q.why })
const links = (keys) => keys.map((k) => {
  const p = passages.get(k)
  return { title: d.allRefs[k].title, url: d.allRefs[k].url, ...(p && { where: p.section || '', read: p.read }) }
})
const build = (kind, id, topic, priority, verification, live, proposed, keys, more = {}) => {
  const item = { key: kind + ':' + id, id, kind, topic, topicName: topicName(topic), priority, verification, live: live && liveOf(live), proposed, sources: links(keys), ...more }
  // Everything the physician judges is part of the fingerprint, the live revision included.
  item.fingerprint = fingerprint([live?.rev || null, proposed, keys, more.objective?.class || null])
  return item
}
const claimState = (id) => (claims.get(id).status === 'passage' ? 'source' : 'partial')
const flag = (id) => { const c = claims.get(id); return [c.conflict, c.limitation].filter(Boolean).join(' ') }

export const items = [
  ...d.replacementRows.map((r) => {
    const live = byId.get(r.id)
    const c = d.refocused[r.id]
    const fix = corrections.get(r.id)
    return build('rewrite', r.id, r.topic, firstDecisions.includes(r.id) ? 0 : rank[d.upgrades[r.id].reviewPriority], claimState(r.id), live,
      { q: r.q, options: r.options, key: 0, feedback: r.byOption, learningPoint: r.learningPoint, pitfall: d.upgrades[r.id].pitfall }, r.references,
      { flag: flag(r.id), ...(c && { objective: { ...c, action: d.actions[c.class] } }),
        ...(fix && { correction: { concern: fix.concern, decision: fix.remainingDecision, keyChange: fix.keyChange, sources: fix.sources.map(({ title, url, where, says }) => ({ title, url, where, says })) } }) })
  }),
  ...d.alternativeRows.map((r) => {
    const live = byId.get(r.id)
    return build('alternative', r.id, r.topic, inventory.get(r.id).priority, 'secondary', live,
      { q: r.q, options: r.options, key: 0, feedback: r.byOption, learningPoint: r.learningPoint, pitfall: r.pitfall }, r.references, { purpose: r.kind })
  }),
  ...d.draftRows.map((r) => build('draft', r.id, r.topic, rank[r.reviewPriority], claimState(r.id), null,
    { q: r.q, options: r.options, key: 0, feedback: r.byOption, learningPoint: r.learningPoint, pitfall: r.pitfall }, r.references, { flag: flag(r.id) })),
  ...d.explanationRows.map((r) => {
    const s = sets.get(r.id)
    const state = s.byOption[s.keyIndex]
    return build('explanation', r.id, r.topic, inventory.get(r.id).priority, state === 'source' ? 'source' : 'partial', byId.get(r.id),
      { q: null, options: r.options, key: keyOf(r), feedback: r.byOption, learningPoint: r.learningPoint }, r.references,
      { flag: s.note || '', support: s.byOption })
  }),
]
const order = { rewrite: 0, draft: 1, alternative: 2, explanation: 3 }
items.sort((a, b) => a.priority - b.priority || order[a.kind] - order[b.kind] ||
  (a.priority === 0 ? firstDecisions.indexOf(a.id) - firstDecisions.indexOf(b.id) : a.topicName[0].localeCompare(b.topicName[0], 'de')) || (a.id < b.id ? -1 : 1))
