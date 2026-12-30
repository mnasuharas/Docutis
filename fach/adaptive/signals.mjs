// Reads confidence from completed exams. It only orders practice. It never touches points,
// evidence, due dates or mastery.
const tolerance = 60000
/** Usable exams, newest first. Broken entries and entries dated in the future are left out. */
export const usable = (history, now) =>
  (Array.isArray(history) ? history : [])
    .filter((x) => x && Array.isArray(x.items) && Number.isFinite(x.endedAt) && x.endedAt <= now + tolerance)
    .sort((a, b) => b.endedAt - a.endedAt)

/** Map from question ID to 'confident_error' or 'fragile'. The latest answer to the current revision decides. */
export function confidenceSignals(topics, history, now = Date.now()) {
  const rows = new Map(topics.flatMap((t) => (t.rows || []).map((r) => [r.id, r])))
  const out = new Map(),
    seen = new Set()
  for (const exam of usable(history, now))
    for (const x of exam.items) {
      const r = rows.get(x?.id)
      if (!r || r.rev !== x.rev || !['right', 'wrong'].includes(x.status) || seen.has(x.id)) continue
      seen.add(x.id)
      // An independent success after the exam settles both signals.
      if (x.status === 'wrong' && x.confidence === 'high' && r.unresolvedError) out.set(x.id, 'confident_error')
      if (x.status === 'right' && x.confidence === 'low' && r.count && !r.unresolvedError && !(r.lastIndependentSuccess > exam.endedAt))
        out.set(x.id, 'fragile')
    }
  return out
}
