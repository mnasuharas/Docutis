import { backlog } from '../engine/config.mjs'
import { policy as defaults, repeatGap } from './config.mjs?v=41'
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
 * What follows a wrong answer in a practice session. Returns { question, swap, reason }:
 * `question` joins the end of the queue, `swap` replaces a later unseen question.
 * One planned question adds at most one more, so errors cannot stretch a session without end.
 * The scheduler brings the missed question back after a day in every case. Nothing here clears an error.
 *
 * `planned` is the original length of a mixed daily session. Without it, only the chosen topic counts.
 */
export function followUp(q, topics, queue, index, { planned = 0, policy = defaults } = {}) {
  const ids = new Set(queue.map((e) => e.id))
  const rows = new Map(topics.flatMap((t) => (t.rows || []).map((r) => [r.id, r])))
  const { question: other, reason } = alternative(q, topics.find((t) => t.id === q.topic)?.rows, ids)
  if (other && !planned) return { question: other, swap: null, reason }
  // The related question takes the place of a later unseen one, so new material does not add up.
  // First contact with a topic never gives way.
  const unmet = new Set(topics.filter((t) => !t.used).map((t) => t.id))
  let swap = null
  for (let i = queue.length - 1; other && i > index && !swap; i--)
    if (untouched(rows.get(queue[i].id) || { seen: true }) && queue.findIndex((e) => e.id === queue[i].id) === i && !unmet.has(rows.get(queue[i].id).topic)) swap = { index: i, question: other }
  const none = (why) => ({ question: null, swap, reason: why })
  if (planned && index >= planned) return none('extra_question')
  if (queue.filter((e) => e.id === q.id).length > 1) return none('already_repeated')
  if (planned) {
    // With more than a session of reviews waiting, repeating every missed question at once would
    // use the places those reviews need. Some repeats stay, the rest go to the longest waiting ones.
    const repeats = queue.length - ids.size
    const waiting = [...rows.values()].filter((r) => r.ready && !ids.has(r.id))
    if (repeats >= Math.ceil(planned * policy.repeatShare) && waiting.length > backlog.sessions * planned) {
      const oldest = waiting.filter((r) => r.topic !== rows.get(queue.at(-1).id)?.topic).sort((a, b) => a.due - b.due)[0]
      if (oldest) return { question: oldest, swap, reason: 'waiting_review' }
    }
  }
  return queue.length - 1 - index >= repeatGap ? { question: q, swap, reason: 'repeat_after_others' } : none('delayed_only')
}
