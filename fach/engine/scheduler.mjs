import { day, intervals, ladders } from './config.mjs'
// A success moves up one step only when it came at least half the current interval after the
// previous one, so daily repetition cannot stretch the schedule. The second independent success
// needs 24 hours. A success after a pause as long as the next interval skips one step.
export function climb(ladder, step, gap, first = 0) {
  if (!step) return 1
  const needed = step === 1 && first ? first : ladder[step - 1] / 2
  if (gap < needed * day) return step
  const skip = step < ladder.length && gap >= ladder[step] * day
  return Math.min(ladder.length, step + (skip ? 2 : 1))
}
export const independentStep = (step, gap) => climb(ladders.independent, step, gap, 1)
export const reportedStep = (step, gap) => climb(ladders.reported, step, gap)
// Review need is separate from evidence. Time passing never removes a success.
export function urgency({ count, due, gap, intervalDays }, now) {
  if (!count) return 'none'
  if (gap) return 'corrective'
  if (due > now) return 'upcoming'
  return now - due >= (Math.max(intervals.wrong, intervalDays) * day) / 2 ? 'overdue' : 'due'
}
