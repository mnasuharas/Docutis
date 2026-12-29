// Read-only queue derived from production content. Never writes reviewer decisions.
import { bank, refs } from '../fach/data.mjs'
import { topics } from '../fach/curriculum.mjs'
const first = new Set(['ana', 'drug', 'mel', 'scc', 'bcc', 'ak', 'syph', 'bp', 'pv', 'le'])
const selected = process.argv[2]
const queue = [...bank.values()].filter((q) => !selected || q.topic === selected)
if (!queue.length) throw Error('No such topic')
const priority = (q) =>
  first.has(q.topic) || ['tx', 'red', 'contra', 'monitor', 'stage', 'follow'].includes(q.skill) ? 1 : 2
queue.sort((a, b) => priority(a) - priority(b) || a.topic.localeCompare(b.topic))
for (const q of queue) {
  const topic = topics.find((t) => t.id === q.topic)
  const sources = (q.references || [q.source]).map((id) => refs[id])
  const translations = ['de', 'tr', 'en'].map((language, i) => ({
    language,
    topic: topic.name[i],
    intro: q.intro?.[i],
    prompt: q.q[i],
    answer: q.a[i],
    alternatives: q.options?.filter((o) => o[0] !== q.a[0]).map((o) => o[i]),
    explanation: q.why?.[i],
    additional: q.extra?.[i],
    pitfall: q.pitfall?.[i],
    update: q.update?.[i],
    hint: q.hint?.[i],
    expected: q.expected?.map(x => x[i]),
    critical: q.critical?.[i],
    followUp: q.followUp?.[i],
    followUpAnswer: q.followUpAnswer?.[i],
    learningPoint: q.learningPoint?.[i],
    optionFeedback: q.byOption?.map((x,j) => ({option:q.options[j][i],feedback:x[i]})),
  }))
  console.log(
    JSON.stringify({
      id: q.id,
      revision: q.rev,
      status: q.review,
      priority: priority(q),
      topic: q.topic,
      competency: q.skill,
      format: q.oral ? 'scenario' : q.options ? 'single best answer' : 'recall',
      translations,
      sources,
    }),
  )
}
