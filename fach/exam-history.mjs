// Completed timed exams on this device. Opaque IDs, choices and times only. No network.
import { confidences, duration, formats } from './exam-engine.mjs'

export const historyKey = 'docutis-fach-exams-v1'
export const historyLimit = 50
const version = 1

const local = () => {
  try {
    return globalThis.localStorage
  } catch {
    return undefined
  }
}
const count = (n, max) => Number.isInteger(n) && n >= 0 && n <= max
const text = (v) => typeof v === 'string' && v.length > 0 && v.length <= 100
const validItem = (x, length) =>
  !!x &&
  text(x.id) &&
  text(x.rev) &&
  ['right', 'wrong', 'open'].includes(x.status) &&
  (x.status === 'open' ? x.pick === null : count(x.pick, 25)) &&
  (x.confidence === null || confidences.includes(x.confidence)) &&
  typeof x.flagged === 'boolean' &&
  count(x.elapsedMs, length)
function valid(x) {
  if (!x || !text(x.runId) || !formats.includes(x.mode) || !Array.isArray(x.items)) return false
  const total = x.items.length
  const length = duration(total)
  const n = (status) => x.items.filter((i) => i.status === status).length
  return (
    total > 0 &&
    total <= 100 &&
    x.items.every((i) => validItem(i, length)) &&
    new Set(x.items.map((i) => i.id)).size === total &&
    Number.isSafeInteger(x.startedAt) &&
    Number.isSafeInteger(x.endedAt) &&
    x.duration === x.endedAt - x.startedAt &&
    count(x.duration, length) &&
    (x.blueprint === null || Number.isInteger(x.blueprint)) &&
    x.score?.total === total &&
    x.score.right === n('right') &&
    x.score.open === n('open')
  )
}

/** The part of a final score that is kept. The outcome is stored, so a later key change cannot alter it. */
export const snapshot = (score) => ({
  runId: score.runId,
  mode: score.mode,
  blueprint: score.blueprint ?? null,
  startedAt: score.startedAt,
  endedAt: score.endedAt,
  duration: score.used,
  items: score.items.map(({ id, rev, pick, status, confidence, flagged, elapsedMs }) => ({ id, rev, pick, status, confidence, flagged, elapsedMs })),
  score: { right: score.right, total: score.total, open: score.open },
})

function read(storage) {
  try {
    const raw = storage?.getItem(historyKey)
    if (!raw) return { exams: [], writable: !!storage }
    const data = JSON.parse(raw)
    // A newer format belongs to a newer page version. Leave it untouched.
    if (data?.version > version) return { exams: [], writable: false }
    const seen = new Set()
    const exams = (data?.version === version && Array.isArray(data.exams) ? data.exams : []).filter(
      (x) => valid(x) && !seen.has(x.runId) && seen.add(x.runId),
    )
    return { exams, writable: true }
  } catch {
    return { exams: [], writable: !!storage }
  }
}

/** Completed exams, newest first. Unreadable records are left out. */
export const getExamHistory = (storage = local()) =>
  read(storage).exams.sort((a, b) => b.endedAt - a.endedAt).slice(0, historyLimit)

/** Saves one exam under its run ID, so a repeated save never adds a second entry. */
export function saveExam(score, storage = local()) {
  const entry = snapshot(score)
  if (!valid(entry)) return false
  const { exams, writable } = read(storage)
  if (!writable) return false
  let next = [entry, ...exams.filter((x) => x.runId !== entry.runId).sort((a, b) => b.endedAt - a.endedAt)].slice(0, historyLimit)
  // When space runs out, older exams go first.
  for (; next.length; next = next.slice(0, Math.floor(next.length / 2))) {
    try {
      storage.setItem(historyKey, JSON.stringify({ version, exams: next }))
      return true
    } catch {}
  }
  return false
}
export function clearExamHistory(storage = local()) {
  try {
    storage.removeItem(historyKey)
    return true
  } catch {
    return false
  }
}

/** False when a question was revised or removed. Its text must not be shown next to the old answer. */
export const isCurrent = (item, bank) => bank.get(item.id)?.rev === item.rev

/** Question IDs of the latest exams, enough to fill `limit`. */
export function recentIds(history, limit = 40) {
  const out = []
  for (const x of history) {
    if (out.length && out.length + x.items.length > limit) break
    out.push(...x.items.map((i) => i.id))
  }
  return out
}

export const comparable = (a, b) =>
  !!a && !!b && a.runId !== b.runId && a.mode === b.mode && a.score.total === b.score.total && a.blueprint !== null && a.blueprint === b.blueprint

/** Descriptive differences between two comparable exams, otherwise null. No forecast. */
export function compareExams(earlier, later) {
  if (!comparable(earlier, later)) return null
  const share = (x) => (x.score.right / x.score.total) * 100
  const before = new Map(earlier.items.map((i) => [i.id, i.rev]))
  return {
    total: later.score.total,
    rightChange: later.score.right - earlier.score.right,
    percentagePointChange: Math.round((share(later) - share(earlier)) * 10) / 10,
    openChange: later.score.open - earlier.score.open,
    durationChange: later.duration - earlier.duration,
    sharedQuestions: later.items.filter((i) => before.get(i.id) === i.rev).length,
  }
}
/** Earlier exams that can be compared with `exam`, newest first. */
export const comparableExams = (exam, history) => history.filter((x) => comparable(x, exam) && x.endedAt <= exam.endedAt)
