import { questions, refs } from '../../fach/data.mjs'
import { topics } from '../../fach/curriculum.mjs'
import { upgrades } from '../../fach/quality-v4/replacements.mjs'
import { explanations } from '../../fach/quality-v4/explanation-sets.mjs'
import { drafts, proposedTopics } from '../../fach/quality-v4/drafts.mjs'
import { alternatives } from '../../fach/quality-v4/alternatives.mjs'
import { refocused, actions } from '../../fach/quality-v4/integration.mjs'
import { sources } from '../../fach/quality-v4/sources.mjs'
export { upgrades, explanations, drafts, alternatives, refocused, actions, sources, proposedTopics, topics }
export const live = questions.filter((q) => q.options)
export const recall = questions.length - live.length
export const allRefs = { ...refs, ...sources }
export const skills = new Set(questions.map((q) => q.skill))
export const topicIds = new Set([...topics.map((t) => t.id), ...Object.keys(proposedTopics)])
export const replacementRows = Object.values(upgrades).map((u) => ({ ...u.replacement, byOption: u.byOption, learningPoint: u.learningPoint }))
export const explanationRows = live.filter((q) => explanations[q.id]).map((q) => ({ ...q, references: q.references || [q.source], ...explanations[q.id] }))
export const draftRows = drafts.map((d) => ({
  ...d, topic: d.topic || d.proposedTopic, q: d.stem, a: d.options[0], byOption: d.feedback,
  why: [0, 1, 2].map((i) => d.feedback[0][i] + ' ' + d.feedback[1][i]),
}))
// Alternatives keep topic and competency of the live question they belong to.
export const alternativeRows = alternatives.map((a) => {
  const { topic, skill, level } = live.find((q) => q.id === a.id)
  return { ...a, topic, skill, level, q: a.stem, a: a.options[0], byOption: a.feedback, why: [0, 1, 2].map((i) => a.feedback[0][i] + ' ' + a.feedback[1][i]) }
})
// What the bank would look like after acceptance. Used for duplicate checks only.
export const merged = [...live.map((q) => replacementRows.find((r) => r.id === q.id) || explanationRows.find((r) => r.id === q.id) || q), ...draftRows]
