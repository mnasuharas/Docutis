// Seeded learner simulations: the current session planner against the adaptive one.
//   node scripts/facharzt-adaptive-benchmark.mjs                    1,000 learners per planner, prints the report
//   node scripts/facharzt-adaptive-benchmark.mjs --learners=80      smaller run
//   node scripts/facharzt-adaptive-benchmark.mjs --seed=x --json    other seed, raw results
//   node scripts/facharzt-adaptive-benchmark.mjs --write            refresh docs/facharzt-engine/ADAPTIVE_BENCHMARK.md
// The answers follow fixed invented rules. The results describe question selection, not learning.
import fs from 'node:fs'
import os from 'node:os'
import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads'
import { pathToFileURL } from 'node:url'
import { day, overview, plan } from '../fach/engine.mjs'
import { buildExam, correctIndex, createSession, finalise, seeded } from '../fach/exam-engine.mjs'
import { recentIds, snapshot } from '../fach/exam-history.mjs'
import { adaptivePlan, dueCount, pressure } from '../fach/adaptive/planner.mjs'
import { alternative, followUp } from '../fach/adaptive/transfer.mjs'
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
  adaptive: {
    select: (all, size, history, now) => adaptivePlan(all, size, { history, now }).questions,
    after: (q, rows, queue, i, all) => followUp(q, rows, queue, i, { paused: pressure(dueCount(all), queue.length) !== 'none' }).question,
  },
}

export function trajectory(planner, key, seed) {
  const s = scenarios[key]
  const at = (...parts) => seeded([seed, ...parts].join('|'))() // the same draw for both planners
  const order = seeded(seed + '|bank')
  const bank = s.bank ? bankRows.map((q) => [order(), q]).sort((a, b) => a[0] - b[0]).slice(0, s.bank).map((x) => x[1]) : bankRows
  const byId = new Map(bank.map((q) => [q.id, q]))
  const scopes = [...new Set(bank.map(scopeOf))]
  const weak = new Set(s.weakShare ? scopes.filter((x) => at('weak', x) < s.weakShare) : [])
  const size = sizes[Math.floor(at('size') * sizes.length)]
  const events = [],
    memory = new Map(),
    episodes = [],
    uses = new Map()
  let history = []
  const m = { practice: 0, planned: 0, soon: 0, backToBack: 0, sessions: 0, topShare: 0, adjacent: 0, weakPicks: 0, ms: 0, drySpell: 0, coreDay: null, topicDay: null, points: {} }
  let dry = 0
  const touchedTopics = new Set()
  const allTopics = new Set(bank.map((q) => q.topic))
  const core = topics.filter((t) => t.priority === 1 && allTopics.has(t.id)).map((t) => t.id)

  // Recall fades with time and lasts longer after each spaced success.
  function outcome(q, now) {
    const k = memory.get(q.id) || { n: 0, last: 0, stable: 4 }
    const first = weak.has(scopeOf(q)) ? s.weakFirst : s.first
    const p = k.n ? first + (0.97 - first) * Math.exp(-(now - k.last) / day / k.stable) : first
    const right = at('answer', q.id, k.n) < p
    const spaced = now - k.last >= day
    memory.set(q.id, { n: k.n + 1, last: now, stable: right ? (spaced && k.n ? k.stable * 1.8 : k.stable) : Math.max(3, k.stable / 2) })
    return right
  }
  function answer(q, right, now, run, exam, sure) {
    const put = (result) => events.push({ id: q.id, rev: q.rev, run, at: now, result })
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
      const rows = overview(topics, bank, events, now).flatMap((t) => t.rows)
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
    const all = overview(topics, bank, events, now)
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
        const next = planner.after(q, rows.map((r) => (used.has(r.id) ? { ...r, seen: true } : r)), queue, i, all)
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
      const view = overview(topics, bank, events, t)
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
  }
}

const mean = (list) => (list.length ? list.reduce((a, b) => a + b, 0) / list.length : null)
const pooled = (runs, k) => ({ n: runs.reduce((n, r) => n + r[k].n, 0), of: runs.reduce((n, r) => n + r[k].of, 0) })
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
    msPerPlan: sum('ms') / sum('sessions'),
  }
}
export const jobs = (learners, seed) =>
  Object.keys(scenarios).flatMap((key, i, all) =>
    Array.from({ length: Math.floor(learners / all.length) + (i < learners % all.length ? 1 : 0) }, (_, n) => ({ key, seed: `${seed}-${key}-${n}` })),
  )
export function group(results) {
  const out = {}
  for (const key of [...Object.keys(scenarios), 'all'])
    out[key] = Object.fromEntries(Object.keys(planners).map((p) => [p, condense(results.filter((r) => key === 'all' || r.key === key).map((r) => r[p]))]))
  return out
}
export const runJobs = (list) =>
  list.map(({ key, seed }) => ({ key, ...Object.fromEntries(Object.entries(planners).map(([name, p]) => [name, trajectory(p, key, seed)])) }))
async function parallel(list) {
  const n = Math.max(1, os.availableParallelism())
  const parts = await Promise.all(
    Array.from({ length: n }, (_, i) =>
      new Promise((resolve, reject) => {
        const w = new Worker(new URL(import.meta.url), { workerData: list.filter((_, j) => j % n === i) })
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
  ['Unresolved errors, day 180', (r) => f(r.checkpoints[180].openErrors)],
  ['Missed question asked again after 1 to 7 days', (r) => pc(r.reassessed)],
  ['The same for confident exam errors', (r) => pc(r.sureReassessed)],
  ['Other question on the competency within 7 days of an error', (r) => pc(r.transfer)],
  ['Same question again within 24 hours', (r) => f(100 * r.soonShare, 1) + '%'],
  ['Same question twice in a row', (r) => String(r.backToBack)],
  ['Largest topic share per session', (r) => f(100 * r.topShare, 1) + '%'],
  ['Neighbouring questions on one topic', (r) => f(100 * r.adjacent, 2) + '%'],
]
export function report(data, { learners, seed, ms }) {
  const row = (c) => '| ' + c.join(' | ') + ' |'
  const names = { ...Object.fromEntries(Object.entries(scenarios).map(([k, s]) => [k, s.name])), all: 'All' }
  return `# Adaptive planner benchmark

Generated by \`node scripts/facharzt-adaptive-benchmark.mjs --write\`. ${learners} seeded learners over ${horizon} days, each with both planners (${2 * learners} trajectories), seed \`${seed}\`. Selection results are identical on every run for the same bank and seed.

**These are invented learners.** The numbers describe which questions each planner selects. They are no evidence of learning, exam results or clinical competence.

Assumptions: 7, 15 or 30 questions per study day, a 10-question exam every ${examEvery} days if the learner studies that day, a fixed chance of a right first answer per scenario (${Object.values(scenarios).map((s) => `${s.name.toLowerCase()} ${Math.round(s.first * 100)}%`).join(', ')}), recall that fades exponentially and lasts longer after spaced success, and certainty stated only in exams. A related question gives no learning benefit in this model. Both planners get the same random draws. "Baseline" is the unchanged planner of this commit plus the repeat at the end of the session.

## All scenarios

${row(['', 'Baseline', 'Adaptive'])}
${row(['---', '---', '---'])}
${measures.map(([name, g]) => row([name, g(data.all.baseline), g(data.all.adaptive)])).join('\n')}

Practice on the truly weak competencies, relative to their share of the bank (isolated weakness only): ${f(data.isolated.baseline.weakLift, 2)} → ${f(data.isolated.adaptive.weakLift, 2)}.
${ms ? `\nPlanning time per session on the machine that wrote this file: ${f(data.all.baseline.msPerPlan, 2)} ms → ${f(data.all.adaptive.msPerPlan, 2)} ms.\n` : ''}
## By scenario

Baseline → adaptive.

${row(['Scenario', 'Questions seen, day 180', 'Due, day 180', 'Overdue, day 180', 'Asked again in 1–7 days', 'Other question in 7 days', 'Same question within 24 h', 'All topics seen, mean day'])}
${row(Array(8).fill('---'))}
${Object.keys(scenarios)
  .map((k) => {
    const [a, b] = [data[k].baseline, data[k].adaptive]
    const both = (g) => `${g(a)} → ${g(b)}`
    const rate = (x) => (x.of ? f((100 * x.n) / x.of) + '%' : 'n/a')
    return row([names[k], both((r) => f(r.checkpoints[180].questions)), both((r) => f(r.checkpoints[180].due)), both((r) => f(r.checkpoints[180].overdue)), both((r) => rate(r.reassessed)), both((r) => rate(r.transfer)), both((r) => f(100 * r.soonShare, 1) + '%'), both((r) => (r.topicDay.reached === r.learners ? f(r.topicDay.mean) : `${f(r.topicDay.mean)} (${r.topicDay.reached}/${r.learners})`))])
  })
  .join('\n')}
`
}

if (!isMainThread && workerData) parentPort.postMessage(runJobs(workerData))
else if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const arg = (name, value) => process.argv.find((x) => x.startsWith(`--${name}=`))?.split('=')[1] ?? value
  const learners = Number(arg('learners', 1000))
  const seed = arg('seed', 'adaptive-v4')
  const data = group(await parallel(jobs(learners, seed)))
  if (process.argv.includes('--json')) console.log(JSON.stringify(data, null, 2))
  else {
    const text = report(data, { learners, seed, ms: true })
    if (process.argv.includes('--write')) fs.writeFileSync(new URL('../docs/facharzt-engine/ADAPTIVE_BENCHMARK.md', import.meta.url), text)
    else console.log(text)
  }
}
