import { repeatGap } from './config.mjs'
// Questions belong together only through topic and competency. The bank records no finer relation.
// Practice shows the topic, which gives a differential question away, so those stay in the mixed test.
export const namedTopicSpoils = (q) => q.skill === 'dd'
const untouched = (r) => !r.seen && !r.count

/**
 * An unseen objective question on the same topic and competency.
 * Returns { question, reason }. Without a question, `reason` says why.
 */
export function alternative(q, rows, used = new Set()) {
  if (namedTopicSpoils(q)) return { question: null, reason: 'topic_visible' }
  const others = (rows || []).filter(
    (r) => r.id !== q.id && r.topic === q.topic && r.skill === q.skill && r.options && !(q.lesion && r.lesion === q.lesion),
  )
  if (!others.length) return { question: null, reason: 'no_other_question' }
  const free = others.filter((r) => untouched(r) && !used.has(r.id))
  if (!free.length) return { question: null, reason: 'all_seen' }
  // The nearest difficulty first, then bank order.
  const distance = (r) => Math.abs((r.level || 1) - (q.level || 1))
  return { question: free.reduce((a, b) => (distance(b) < distance(a) ? b : a)), reason: 'transfer' }
}

/**
 * What follows a wrong answer in a practice session. The scheduler still brings the missed
 * question back after a day. Nothing here clears an error. `paused` keeps unseen questions
 * back while too many reviews are waiting.
 */
export function followUp(q, rows, queue, index, { paused = false } = {}) {
  const next = alternative(q, rows, new Set(queue.map((e) => e.id)))
  if (next.question && !paused) return next
  if (queue.filter((e) => e.id === q.id).length > 1) return { question: null, reason: 'already_repeated' }
  return queue.length - 1 - index >= repeatGap
    ? { question: q, reason: 'repeat_after_others' }
    : { question: null, reason: 'delayed_only' }
}
