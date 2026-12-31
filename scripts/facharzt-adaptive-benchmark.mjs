// Seeded learner simulations: the engine's own planner, adaptive v4 and adaptive v4.1.
//   node scripts/facharzt-adaptive-benchmark.mjs                       1,000 learners per planner, prints the report
//   node scripts/facharzt-adaptive-benchmark.mjs --learners=80         smaller run
//   node scripts/facharzt-adaptive-benchmark.mjs --seeds=a,b --json    other seeds, raw results
//   node scripts/facharzt-adaptive-benchmark.mjs --write            refresh docs/facharzt-engine/ADAPTIVE_BENCHMARK.md
// The answers follow fixed invented rules. The results describe question selection, not learning.
import fs from 'node:fs'
import os from 'node:os'
import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads'
import { pathToFileURL } from 'node:url'
import { day, evidence, plan } from '../fach/engine.mjs'
import { aggregate } from '../fach/engine/mastery.mjs'
import { buildExam, correctIndex, createSession, finalise, seeded } from '../fach/exam-engine.mjs'
import { recentIds, snapshot } from '../fach/exam-history.mjs'
import { adaptivePlan } from '../fach/adaptive/planner.mjs'
import { alternative, followUp } from '../fach/adaptive/transfer.mjs'
import * as v4 from './facharzt-adaptive-baseline-v4.mjs'
import { questions as bankRows } from '../fach/data.mjs'
import { topics } from '../fach/curriculum.mjs'

export const start = Date.UTC(2026, 0, 5, 18)
export const checkpoints = [30, 90, 180]
const horizon = 180
const examEvery = 14
const scopeOf = (q) => q.topic + '/' + q.skill
const groupOf = new Map(topics.map((t) => [t.id, t.group]))

// Chance of a right first answer, chance that a wrong answer is called certain, and study days.
export const scenarios = {
  new: { name: 'New learner', first: 0.55 },
  strong: { name: 'Consistently strong', first: 0.92 },
  struggling: { name: 'Struggling', first: 0.3 },
  isolated: { name: 'Isolated weak competencies', first: 0.85, weakShare: 0.1, weakFirst: 0.15 },
  overconfident: { name: 'Overconfident', first: 0.5, certainWhenWrong: 0.75 },
  irregular: { name: 'Irregular', first: 0.6, studies: (d, u) => u < 0.35 },
  returning: { name: 'Back after 90 days', first: 0.6, studies: (d) => d < 45 || d >= 135 },
  limited: { name: 'Limited bank, 40 questions', first: 0.6, bank: 40 },
}
const sizes = [7, 15, 30] // 5, 10 and 20 minutes in the interface

// The baseline repeats a missed question at the end of the session, as the interface does today.
export const planners = {
  baseline: {
    select: (all, size) => plan(all, size),
    after: (q, rows, queue) => (queue.filter((e) => e.id === q.id).length === 1 ? q : null),
  },
  v4: {
    select: (all, size, history, now) => v4.adaptivePlan(all, size, { history, now }).questions,
    after: (q, rows, queue, i, all) => v4.followUp(q, rows, queue, i, { paused: v4.pressure(v4.dueCount(all), queue.length) !== 'none' }).question,
  },
  v41: {
    select: (all, size, history, now) => adaptivePlan(all, size, { history, now }).questions,
    after: (q, rows, queue, i, all, planned) => {
      const { question, swap } = followUp(q, all.map((t) => (t.id === q.topic ? { ...t, rows } : t)), queue, i, { planned })
      if (swap) queue[swap.index] = { id: swap.question.id }
      return question
    },
  },
}

// `repeatMatters` is a sensitivity check: a missed question that is not repeated in the same session
// is then forgotten twice as fast until its next answer.
export function trajectory(planner, key, seed, { repeatMatters = false } = {}) {
  const s = scenarios[key]
  const at = (...parts) => seeded([seed, ...parts].join('|'))() // the same draw for both planners
  const order = seeded(seed + '|bank')
  const bank = s.bank ? bankRows.map((q) => [order(), q]).sort((a, b) => a[0] - b[0]).slice(0, s.bank).map((x) => x[1]) : bankRows
  const byId = new Map(bank.map((q) => [q.id, q]))
  const scopes = [...new Set(bank.map(scopeOf))]
  const weak = new Set(s.weakShare ? scopes.filter((x) => at('weak', x) < s.weakShare) : [])
  const size = sizes[Math.floor(at('size') * sizes.length)]
  const memory = new Map(),
    episodes = [],
    uses = new Map()
  let history = []
  // The same result as overview(), without replaying questions that have no event yet.
  const log = new Map(bank.map((q) => [q.id, []]))
  const idle = new Map(bank.map((q) => [q.id, evidence(q, [], start)]))
  const overview = (now) => aggregate(topics, bank.map((q) => (log.get(q.id).length ? evidence(q, log.get(q.id), now) : idle.get(q.id))))
  const m = { practice: 0, planned: 0, soon: 0, backToBack: 0, sessions: 0, topShare: 0, adjacent: 0, weakPicks: 0, ms: 0, drySpell: 0, coreDay: null, topicDay: null, points: {} }
  let dry = 0
  const touchedTopics = new Set()
  const allTopics = new Set(bank.map((q) => q.topic))
  const core = topics.filter((t) => t.priority === 1 && allTopics.has(t.id)).map((t) => t.id)

  // Recall fades with time and lasts longer after each spaced success.
  function outcome(q, now) {
    const k = memory.get(q.id) || { n: 0, last: 0, stable: 4 }
    const first = weak.has(scopeOf(q)) ? s.weakFirst : s.first
    const stable = repeatMatters && k.missed ? k.stable / 2 : k.stable
    const p = k.n ? first + (0.97 - first) * Math.exp(-(now - k.last) / day / stable) : first
    const right = at('answer', q.id, k.n) < p
    const spaced = now - k.last >= day
    memory.set(q.id, { n: k.n + 1, last: now, missed: !right, stable: right ? (spaced && k.n ? k.stable * 1.8 : k.stable) : Math.max(3, k.stable / 2) })
    return right
  }
  function answer(q, right, now, run, exam, sure) {
    const put = (result) => log.get(q.id).push({ id: q.id, rev: q.rev, run, at: now, result })
    if (!exam) {
      put('view')
      if (q.skill === 'dd') put('hint')
      if (!q.options) put('reveal')
    }
    put(right ? (q.options ? 'right' : 'self') : 'wrong')
    if (!uses.has(q.id)) uses.set(q.id, [])
    uses.get(q.id).push(now)
    touchedTopics.add(q.topic)
    if (!right) episodes.push({ q, now, sure, exam })
  }
  for (let d = 0; d <= horizon; d++) {
    const now = start + d * day
    if (checkpoints.includes(d)) {
      const rows = overview(now).flatMap((t) => t.rows)
      m.points[d] = {
        questions: uses.size,
        competencies: new Set([...uses.keys()].map((id) => scopeOf(byId.get(id)))).size,
        due: rows.filter((r) => r.ready).length,
        overdue: rows.filter((r) => r.ready && (r.reviewUrgency === 'overdue' || r.overdueRatio >= 0.5)).length,
        latest: Math.max(0, ...rows.filter((r) => r.ready).map((r) => (now - r.due) / day)),
        openErrors: rows.filter((r) => r.unresolvedError).length,
      }
    }
    if (d === horizon) break
    if (s.studies && !s.studies(d, at('day', d))) continue
    const all = overview(now)
    const before = performance.now()
    const queue = planner.select(all, size, history, now).map((q) => ({ id: q.id }))
    m.ms += performance.now() - before
    const planned = queue.length
    const perTopic = {}
    let fresh = 0
    for (let i = 0; i < queue.length; i++) {
      const q = byId.get(queue[i].id)
      const t = now + i * 60000
      const previous = uses.get(q.id)?.at(-1)
      if (previous == null) fresh++
      else if (t - previous < day) m.soon++
      if (i && queue[i - 1].id === q.id) m.backToBack++
      if (i && i < planned && byId.get(queue[i - 1].id).topic === q.topic) m.adjacent++
      if (i < planned) perTopic[q.topic] = (perTopic[q.topic] || 0) + 1
      if (weak.has(scopeOf(q))) m.weakPicks++
      m.practice++
      const right = outcome(q, t)
      if (!right) {
        const rows = all.find((x) => x.id === q.topic).rows
        const used = new Set([...uses.keys(), q.id])
        const open = !!alternative(q, rows.map((r) => (used.has(r.id) ? { ...r, seen: true } : r))).question
        answer(q, right, t, 'p' + d, false, false)
        episodes.at(-1).open = open
        const next = planner.after(q, rows.map((r) => (used.has(r.id) ? { ...r, seen: true } : r)), queue, i, all, planned)
        if (next) queue.push({ id: next.id })
      } else answer(q, right, t, 'p' + d, false, false)
    }
    if (planned) {
      m.sessions++
      m.planned += planned
      m.topShare += Math.max(...Object.values(perTopic)) / planned
    }
    dry = fresh || uses.size === bank.length ? 0 : dry + 1
    m.drySpell = Math.max(m.drySpell, dry)
    if (d % examEvery === examEvery - 1) {
      const t = now + 6 * 3600000
      const view = overview(t)
      const run = 'x' + d
      const { questions } = buildExam(view, 10, { seed: seed + run, previous: recentIds(history) })
      if (questions.length) {
        const session = createSession({ questions, run, format: 'exam', now: t })
        for (const e of session.queue) {
          const q = byId.get(e.id)
          const right = outcome(q, t)
          const u = at('sure', q.id, d)
          e.pick = right ? correctIndex(q) : (correctIndex(q) + 1) % q.options.length
          e.confidence = u < (right ? 0.5 : s.certainWhenWrong ?? 0.2) ? 'high' : u > 0.8 ? 'low' : 'medium'
        }
        const score = finalise(session, byId, (x) => groupOf.get(x), t + 600000)
        const rows = new Map(view.map((x) => [x.id, x.rows]))
        for (const x of score.items) {
          const q = byId.get(x.id)
          answer(q, x.status === 'right', score.endedAt, run, true, x.confidence === 'high')
          if (x.status === 'wrong')
            episodes.at(-1).open = !!alternative(q, rows.get(q.topic).map((r) => (uses.has(r.id) ? { ...r, seen: true } : r))).question
        }
        history = [snapshot(score), ...history]
      }
    }
    if (m.coreDay === null && core.every((x) => touchedTopics.has(x))) m.coreDay = d + 1
    if (m.topicDay === null && touchedTopics.size === allTopics.size) m.topicDay = d + 1
  }
  // Only errors with a full week of follow-up count.
  const week = 7 * day
  const end = start + horizon * day
  const followed = episodes.filter((e) => e.now + week <= end)
  const later = (e) => (uses.get(e.q.id) || []).find((t) => t - e.now >= day)
  const sibling = (e) => bank.some((q) => q.id !== e.q.id && scopeOf(q) === scopeOf(e.q) && (uses.get(q.id) || []).some((t) => t > e.now && t <= e.now + week))
  const open = followed.filter((e) => e.open)
  const sure = followed.filter((e) => e.sure)
  const waits = followed.map((e) => (later(e) - e.now) / day).map((x) => (Number.isFinite(x) ? x : Infinity))
  const share = (list, test) => ({ n: list.filter(test).length, of: list.length })
  return {
    ...m,
    size,
    weakBank: bank.filter((q) => weak.has(scopeOf(q))).length / bank.length,
    bank: bank.length,
    scopes: scopes.length,
    reassessed: share(followed, (e) => later(e) - e.now <= week),
    sureReassessed: share(sure, (e) => later(e) - e.now <= week),
    transfer: share(open, sibling),
    waits,
  }
}

const mean = (list) => (list.length ? list.reduce((a, b) => a + b, 0) / list.length : null)
const quantile = (list, q) => (list.length ? [...list].sort((a, b) => a - b)[Math.min(list.length - 1, Math.floor(q * list.length))] : null)
const pooled = (runs, k) => ({ n: runs.reduce((n, r) => n + r[k].n, 0), of: runs.reduce((n, r) => n + r[k].of, 0) })
// Days until a missed question is asked again. Counted in tenths of a day to keep memory small.
function waitQuantiles(runs) {
  const bins = new Map()
  let n = 0
  for (const r of runs) for (const x of r.waits) bins.set(Math.round(x * 10), (bins.get(Math.round(x * 10)) || 0) + 1), n++
  const sorted = [...bins].sort((a, b) => a[0] - b[0])
  const at = (q) => {
    let seen = 0
    for (const [k, c] of sorted) if ((seen += c) > q * n) return k / 10
    return null
  }
  return { median: at(0.5), p90: at(0.9), p99: at(0.99) }
}
export function condense(runs) {
  const sum = (k) => runs.reduce((n, r) => n + r[k], 0)
  const day30 = (d, k) => mean(runs.map((r) => r.points[d][k]))
  return {
    learners: runs.length,
    checkpoints: Object.fromEntries(checkpoints.map((d) => [d, Object.fromEntries(['questions', 'competencies', 'due', 'overdue', 'latest', 'openErrors'].map((k) => [k, day30(d, k)]))])),
    practice: sum('practice'),
    soonShare: sum('soon') / sum('practice'),
    backToBack: sum('backToBack'),
    adjacent: sum('adjacent') / sum('planned'),
    topShare: sum('topShare') / sum('sessions'),
    drySpell: mean(runs.map((r) => r.drySpell)),
    drySpellMax: Math.max(...runs.map((r) => r.drySpell)),
    coreDay: { reached: runs.filter((r) => r.coreDay !== null).length, mean: mean(runs.filter((r) => r.coreDay !== null).map((r) => r.coreDay)) },
    topicDay: { reached: runs.filter((r) => r.topicDay !== null).length, mean: mean(runs.filter((r) => r.topicDay !== null).map((r) => r.topicDay)) },
    weakLift: sum('weakPicks') ? sum('weakPicks') / runs.reduce((n, r) => n + r.practice * r.weakBank, 0) : null,
    reassessed: pooled(runs, 'reassessed'),
    sureReassessed: pooled(runs, 'sureReassessed'),
    transfer: pooled(runs, 'transfer'),
    latest: { median: quantile(runs.map((r) => r.points[180].latest), 0.5), p90: quantile(runs.map((r) => r.points[180].latest), 0.9) },
    wait: waitQuantiles(runs),
    soon: sum('soon'),
    msPerPlan: sum('ms') / sum('sessions'),
  }
}
export const jobs = (learners, seed) =>
  Object.keys(scenarios).flatMap((key, i, all) =>
    Array.from({ length: Math.floor(learners / all.length) + (i < learners % all.length ? 1 : 0) }, (_, n) => ({ key, group: seed, seed: `${seed}-${key}-${n}` })),
  )
/** Results per scenario, overall and per seed. */
export function group(results, names = Object.keys(planners)) {
  const pick = (test) => Object.fromEntries(names.map((p) => [p, condense(results.filter(test).map((r) => r[p]))]))
  return {
    scenarios: Object.fromEntries([...new Set(results.map((r) => r.key))].map((k) => [k, pick((r) => r.key === k)])),
    all: pick(() => true),
    seeds: Object.fromEntries([...new Set(results.map((r) => r.group))].map((g) => [g, pick((r) => r.group === g)])),
  }
}
export const runJobs = (list, names = Object.keys(planners), assume = {}) =>
  list.map(({ key, group, seed }) => ({ key, group, ...Object.fromEntries(names.map((name) => [name, trajectory(planners[name], key, seed, assume)])) }))
async function parallel(list, names, assume) {
  const n = Math.max(1, os.availableParallelism())
  const parts = await Promise.all(
    Array.from({ length: n }, (_, i) =>
      new Promise((resolve, reject) => {
        const w = new Worker(new URL(import.meta.url), { workerData: { jobs: list.filter((_, j) => j % n === i), names, assume } })
        w.once('message', resolve)
        w.once('error', reject)
      }),
    ),
  )
  return list.map((_, j) => parts[j % n][Math.floor(j / n)]) // same order for any number of processors
}

const f = (x, d = 0) => (x == null ? 'n/a' : x.toFixed(d))
const pc = (x) => (x.of ? `${f((100 * x.n) / x.of, 1)}% of ${x.of}` : 'n/a')
export const measures = [
  ['Questions seen, day 30 / 90 / 180', (r) => checkpoints.map((d) => f(r.checkpoints[d].questions)).join(' / ')],
  ['Competencies seen, day 30 / 90 / 180', (r) => checkpoints.map((d) => f(r.checkpoints[d].competencies)).join(' / ')],
  ['All core topics seen: learners, mean day', (r) => `${r.coreDay.reached} of ${r.learners}, ${f(r.coreDay.mean)}`],
  ['All topics seen: learners, mean day', (r) => `${r.topicDay.reached} of ${r.learners}, ${f(r.topicDay.mean)}`],
  ['Longest run of sessions without a new question, mean / worst', (r) => `${f(r.drySpell, 1)} / ${r.drySpellMax}`],
  ['Due questions, day 30 / 90 / 180', (r) => checkpoints.map((d) => f(r.checkpoints[d].due)).join(' / ')],
  ['Overdue questions, day 30 / 90 / 180', (r) => checkpoints.map((d) => f(r.checkpoints[d].overdue)).join(' / ')],
  ['Longest delay in days at day 180, mean', (r) => f(r.checkpoints[180].latest, 1)],
  ['Longest delay per learner, median / 90th percentile', (r) => `${f(r.latest.median, 1)} / ${f(r.latest.p90, 1)}`],
  ['Days until a missed question returns, median / 90th / 99th percentile', (r) => [r.wait.median, r.wait.p90, r.wait.p99].map((x) => (Number.isFinite(x) ? f(x, 1) : 'not within the run')).join(' / ')],
  ['Unresolved errors, day 180', (r) => f(r.checkpoints[180].openErrors)],
  ['Missed question asked again after 1 to 7 days', (r) => pc(r.reassessed)],
  ['The same for confident exam errors', (r) => pc(r.sureReassessed)],
  ['Other question on the competency within 7 days of an error', (r) => pc(r.transfer)],
  ['Same question again within 24 hours', (r) => f(100 * r.soonShare, 1) + '%'],
  ['Answers given in practice, thousands', (r) => f(r.practice / 1000)],
  ['Same question twice in a row', (r) => String(r.backToBack)],
  ['Largest topic share per session', (r) => f(100 * r.topShare, 1) + '%'],
  ['Neighbouring questions on one topic', (r) => f(100 * r.adjacent, 2) + '%'],
]
const targets = [
  ['Same question twice in a row', '0', (r) => r.backToBack, (x) => x === 0, 0],
  ['Confident exam errors asked again in 1 to 7 days', '≥ 95%', (r) => rateOf(r.sureReassessed), (x) => x >= 95, 1],
  ['Related question within 7 days of an error', '≥ 25%', (r) => rateOf(r.transfer), (x) => x >= 25, 1],
  ['Any error asked again in 1 to 7 days', '≥ 93%', (r) => rateOf(r.reassessed), (x) => x >= 93, 1],
  ['The same, struggling learners', '≥ 83%', (r, s) => rateOf(s.reassessed), (x) => x >= 83, 1],
  ['Overdue questions, day 180', '≤ 38', (r) => r.checkpoints[180].overdue, (x) => x <= 38, 1],
  ['Overdue questions, day 30', '≤ 15', (r) => r.checkpoints[30].overdue, (x) => x <= 15, 1],
  ['Longest delay in days, mean', '≤ 15', (r) => r.checkpoints[180].latest, (x) => x <= 15, 1],
  ['Competencies seen, day 180', '≥ 185', (r) => r.checkpoints[180].competencies, (x) => x >= 185, 1],
  ['Questions seen, day 180', '≥ 315', (r) => r.checkpoints[180].questions, (x) => x >= 315, 1],
]
const rateOf = (x) => (100 * x.n) / x.of
export function report(data, check, { learners, seeds, ms }) {
  const row = (c) => '| ' + c.join(' | ') + ' |'
  const names = ['baseline', 'v4', 'v41']
  const titles = ['Baseline', 'v4', 'v4.1']
  const { all, scenarios: by } = data
  const range = (g, name, d) => {
    const list = Object.values(data.seeds).map((x) => g(x[name]))
    return `${f(Math.min(...list), d)} to ${f(Math.max(...list), d)}`
  }
  const varied = [
    ['Questions seen, day 180', (r) => r.checkpoints[180].questions, 0],
    ['Competencies seen, day 180', (r) => r.checkpoints[180].competencies, 0],
    ['Overdue questions, day 30', (r) => r.checkpoints[30].overdue, 1],
    ['Overdue questions, day 180', (r) => r.checkpoints[180].overdue, 1],
    ['Longest delay in days, mean', (r) => r.checkpoints[180].latest, 1],
    ['Any error asked again in 1 to 7 days, %', (r) => rateOf(r.reassessed), 1],
    ['Confident exam errors asked again, %', (r) => rateOf(r.sureReassessed), 1],
    ['Related question within 7 days, %', (r) => rateOf(r.transfer), 1],
  ]
  return `# Adaptive planner benchmark

Generated by \`node scripts/facharzt-adaptive-benchmark.mjs --write\`. ${learners} seeded learners per planner over ${horizon} days (${names.length * learners} trajectories), split evenly over the seeds ${seeds.map((x) => '\`' + x + '\`').join(', ')}. These seeds were not used for tuning. Selection results are identical on every run for the same bank and seeds.

**These are invented learners.** The numbers describe which questions each planner selects. They are no evidence of learning, exam results or clinical competence.

Assumptions, unchanged since v4: 7, 15 or 30 questions per study day, a 10-question exam every ${examEvery} days if the learner studies that day, a fixed chance of a right first answer per scenario (${Object.values(scenarios).map((s) => `${s.name.toLowerCase()} ${Math.round(s.first * 100)}%`).join(', ')}), recall that fades exponentially and lasts longer after spaced success, and certainty stated only in exams. A related question gives no learning benefit in this model, and neither does repeating a missed question in the same session. All planners get the same random draws.

"Baseline" is the engine's own planner plus the repeat of every missed question at the end of the session. "v4" is commit 318ee17, kept in \`scripts/facharzt-adaptive-baseline-v4.mjs\`.

## Targets for v4.1

${row(['', 'Target', ...titles, 'v4.1 met'])}
${row(Array(6).fill('---'))}
${targets.map(([name, goal, g, ok, d]) => row([name, goal, ...names.map((n) => f(g(all[n], by.struggling[n]), d)), ok(g(all.v41, by.struggling.v41)) ? 'yes' : '**no**'])).join('\n')}

## All scenarios

${row(['', ...titles])}
${row(Array(4).fill('---'))}
${measures.map(([name, g]) => row([name, ...names.map((n) => g(all[n]))])).join('\n')}

Practice on the truly weak competencies, relative to their share of the bank (isolated weakness only): ${names.map((n) => f(by.isolated[n].weakLift, 2)).join(' → ')}.
${ms ? `\nPlanning time per session on the machine that wrote this file: ${names.map((n) => f(all[n].msPerPlan, 2) + ' ms').join(' → ')}.\n` : ''}
## Variation between seeds

Lowest and highest result of the ${seeds.length} seeds.

${row(['', ...titles])}
${row(Array(4).fill('---'))}
${varied.map(([name, g, d]) => row([name, ...names.map((n) => range(g, n, d))])).join('\n')}

## By scenario

Baseline → v4 → v4.1.

${row(['Scenario', 'Questions seen, day 180', 'Competencies, day 180', 'Overdue, day 30', 'Overdue, day 180', 'Longest delay, mean', 'Asked again in 1–7 days', 'Related question in 7 days', 'All topics seen'])}
${row(Array(9).fill('---'))}
${Object.keys(by)
  .map((k) => {
    const every = (g) => names.map((n) => g(by[k][n])).join(' → ')
    const rate = (x) => (x.of ? f(rateOf(x)) + '%' : 'n/a')
    return row([scenarios[k].name, every((r) => f(r.checkpoints[180].questions)), every((r) => f(r.checkpoints[180].competencies)), every((r) => f(r.checkpoints[30].overdue)), every((r) => f(r.checkpoints[180].overdue)), every((r) => f(r.checkpoints[180].latest)), every((r) => rate(r.reassessed)), every((r) => rate(r.transfer)), every((r) => `${r.topicDay.reached}/${r.learners}`)])
  })
  .join('\n')}

## If same-session repeats matter

v4.1 repeats fewer missed questions within the session while many reviews wait. The model above gives such repeats no benefit, which favours v4.1. This check assumes the opposite: a missed question that is not repeated in the session is forgotten twice as fast until its next answer. ${check.all.baseline.learners} learners per planner, seed \`${Object.keys(check.seeds)[0]}\`.

${row(['', 'Baseline', 'v4.1'])}
${row(['---', '---', '---'])}
${targets.slice(1).map(([name, , g, , d]) => row([name, ...['baseline', 'v41'].map((n) => f(g(check.all[n], check.scenarios.struggling[n]), d))])).join('\n')}
`
}

if (!isMainThread && workerData?.jobs) parentPort.postMessage(runJobs(workerData.jobs, workerData.names, workerData.assume))
else if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const arg = (name, value) => process.argv.find((x) => x.startsWith(`--${name}=`))?.split('=')[1] ?? value
  const learners = Number(arg('learners', 1000))
  const seeds = arg('seeds', 'heldout-5,heldout-6,heldout-7,heldout-8').split(',')
  const list = seeds.flatMap((seed, i) => jobs(Math.floor(learners / seeds.length) + (i < learners % seeds.length ? 1 : 0), seed))
  const names = Object.keys(planners)
  const data = group(await parallel(list, names))
  const some = jobs(Math.max(8, Math.round(learners / 4)), seeds[0] + '-repeat')
  const check = group(await parallel(some, ['baseline', 'v41'], { repeatMatters: true }), ['baseline', 'v41'])
  if (process.argv.includes('--json')) console.log(JSON.stringify({ data, check }, null, 2))
  else {
    const text = report(data, check, { learners, seeds, ms: true })
    if (process.argv.includes('--write')) fs.writeFileSync(new URL('../docs/facharzt-engine/ADAPTIVE_BENCHMARK.md', import.meta.url), text)
    else console.log(text)
  }
}
