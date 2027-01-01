// Blind-guessing measurement against the Wartezimmer grade model.
// The runtime does not emit a numeric score. Each committed pick is graded.
// This module does not change scoring or runtime behaviour.
import { shuffled } from '../../sprechstunde/shared/contract.mjs'
import { CAUTIOUS, LANGS } from './text.mjs'

export const GRADE_WEIGHT = Object.freeze({
  supported: 1,
  alternative: 0.7,
  conditional: 0.4,
  incomplete: 0.2,
  unnecessary: 0.1,
  unsafe: 0
})
const DEFENSIBLE = new Set(['supported', 'alternative', 'conditional'])

export function packageOf(id) {
  const n = Number(String(id).slice(4))
  if (n >= 1 && n <= 12) return 'simulations'
  if (n >= 701 && n <= 718) return 'upgrade-a'
  if (n >= 721 && n <= 744) return 'common'
  if (n >= 751 && n <= 762) return 'rare'
  if (n >= 781 && n <= 783) return 'upgrade-a'
  if (n >= 801 && n <= 818) return 'upgrade-b'
  if (n >= 821 && n <= 828) return 'primary24'
  if (n >= 829 && n <= 834) return 'upgrade-b'
  if (n >= 835 && n <= 844) return 'upgrade-c'
  if (n >= 851 && n <= 870) return 'oncology20'
  if (n >= 871 && n <= 890) return 'systemic20'
  if (n >= 891 && n <= 900) return 'infections24'
  if (n >= 901 && n <= 914) return 'upgrade-c'
  return 'other'
}

function comb(n, k) {
  if (k < 0 || k > n) return 0
  let r = 1
  for (let i = 1; i <= k; i++) r = r * (n - k + i) / i
  return r
}

function combinations(items, k) {
  const out = []
  const walk = (start, acc) => {
    if (acc.length === k) { out.push(acc.slice()); return }
    for (let i = start; i < items.length; i++) {
      acc.push(items[i])
      walk(i + 1, acc)
      acc.pop()
    }
  }
  walk(0, [])
  return out
}

export function scoreSelection(step, picks) {
  const weights = picks.map(o => GRADE_WEIGHT[o.grade] ?? 0)
  const normalized = weights.length ? weights.reduce((s, x) => s + x, 0) / weights.length : 0
  const supported = step.options.filter(o => o.grade === 'supported')
  const picked = new Set(picks.map(o => o.id))
  const supportedIds = supported.map(o => o.id)
  let exact = false
  if (supportedIds.length >= step.pick[0] && supportedIds.length <= step.pick[1]) {
    exact = supportedIds.length === picks.length && supportedIds.every(id => picked.has(id))
  } else if (supportedIds.length > step.pick[1]) {
    exact = picks.length === step.pick[1] && picks.every(o => o.grade === 'supported')
  } else {
    exact = supportedIds.every(id => picked.has(id)) && picks.every(o => DEFENSIBLE.has(o.grade)) && picks.length >= step.pick[0]
  }
  const partial = picks.length ? picks.filter(o => DEFENSIBLE.has(o.grade)).length / picks.length : 0
  const intersection = supportedIds.length ? picks.some(o => o.grade === 'supported') : picks.every(o => DEFENSIBLE.has(o.grade))
  return { exact, normalized, partial, intersection }
}

function meanScore(step, selections) {
  const acc = { exact: 0, normalized: 0, partial: 0, intersection: 0 }
  if (!selections.length) return acc
  for (const picks of selections) {
    const s = scoreSelection(step, picks)
    acc.exact += Number(s.exact)
    acc.normalized += s.normalized
    acc.partial += s.partial
    acc.intersection += Number(s.intersection)
  }
  for (const k of Object.keys(acc)) acc[k] /= selections.length
  return acc
}

function tiedSelections(ordered, k, scoreOf, preferHigh) {
  const ranked = ordered.map(o => ({ o, score: scoreOf(o) }))
  ranked.sort((a, b) => preferHigh ? b.score - a.score : a.score - b.score)
  const chosen = []
  let i = 0
  while (chosen.length < k && i < ranked.length) {
    const score = ranked[i].score
    const tie = ranked.filter(r => r.score === score).map(r => r.o)
    const need = k - chosen.length
    if (tie.length <= need) {
      chosen.push(...tie)
      i += tie.length
    } else {
      return combinations(tie, need).map(extra => chosen.concat(extra))
    }
  }
  return [chosen]
}

export function selectionsFor(visit, step, lang, how) {
  const ordered = shuffled(visit, step)
  const k = step.pick[0]
  if (how === 'first') return [ordered.slice(0, k)]
  if (how === 'longest') return tiedSelections(ordered, k, o => o.label[lang].length, true)
  if (how === 'shortest') return tiedSelections(ordered, k, o => o.label[lang].length, false)
  if (how === 'cautious') return tiedSelections(ordered, k, o => Number(CAUTIOUS[lang].test(o.label[lang])), true)
  if (how === 'random') return combinations(step.options, k)
  return []
}

function empty() {
  return { items: 0, exact: 0, normalized: 0, partial: 0, intersection: 0 }
}
function add(rec, score) {
  rec.items++
  rec.exact += score.exact
  rec.normalized += score.normalized
  rec.partial += score.partial
  rec.intersection += score.intersection
}
function finish(rec) {
  const n = rec.items || 1
  return {
    items: rec.items,
    exact: rec.exact / n,
    normalized: rec.normalized / n,
    partial: rec.partial / n,
    intersection: rec.intersection / n
  }
}

export function measureVisits(visits, owned = new Set()) {
  const methods = ['random', 'longest', 'shortest', 'first', 'cautious']
  const byLang = Object.fromEntries(LANGS.map(lang => [lang, Object.fromEntries(methods.map(m => [m, empty()]))]))
  const slices = {
    single: Object.fromEntries(methods.map(m => [m, empty()])),
    multi: Object.fromEntries(methods.map(m => [m, empty()])),
    owned: Object.fromEntries(methods.map(m => [m, empty()])),
    other: Object.fromEntries(methods.map(m => [m, empty()]))
  }
  const byKind = {}
  const byPackage = {}
  const caseScores = []
  const questionImpact = []

  for (const visit of visits) {
    const caseAcc = Object.fromEntries(methods.map(m => [m, empty()]))
    for (const step of visit.steps) {
      for (const lang of LANGS) {
        for (const how of methods) {
          const score = meanScore(step, selectionsFor(visit, step, lang, how))
          add(byLang[lang][how], score)
          add(caseAcc[how], score)
          add(step.pick[0] === 1 && step.pick[1] === 1 ? slices.single[how] : slices.multi[how], score)
          add(owned.has(visit.id) ? slices.owned[how] : slices.other[how], score)
          byKind[step.kind] ??= Object.fromEntries(methods.map(m => [m, empty()]))
          add(byKind[step.kind][how], score)
          const pack = packageOf(visit.id)
          byPackage[pack] ??= Object.fromEntries(methods.map(m => [m, empty()]))
          add(byPackage[pack][how], score)
          if (how === 'longest' && lang === 'tr') {
            questionImpact.push({
              caseId: visit.id, step: step.id, kind: step.kind, lang,
              longestExact: score.exact, longestNormalized: score.normalized,
              randomExact: meanScore(step, selectionsFor(visit, step, lang, 'random')).exact
            })
          }
        }
      }
    }
    caseScores.push({
      caseId: visit.id,
      owned: owned.has(visit.id),
      longestExact: finish(caseAcc.longest).exact,
      randomExact: finish(caseAcc.random).exact
    })
  }

  const clustered = values => {
    const n = values.length || 1
    const mean = values.reduce((s, x) => s + x, 0) / n
    const variance = values.reduce((s, x) => s + (x - mean) ** 2, 0) / n
    const se = Math.sqrt(variance / n)
    return { consultations: values.length, mean, low: mean - 1.96 * se, high: mean + 1.96 * se }
  }

  const mapFinish = obj => Object.fromEntries(Object.entries(obj).map(([k, v]) => [k, typeof v.items === 'number' ? finish(v) : mapFinish(v)]))
  questionImpact.sort((a, b) => (b.longestExact - b.randomExact) - (a.longestExact - a.randomExact))
  return {
    note: 'Runtime grading is per picked option, not a stored numeric score. Normalized score averages grade weights of the minimum required picks. Intersection is the Phase 1 metric and is not the application score. Ties use label length only, never option IDs. Not psychometric validation.',
    weights: GRADE_WEIGHT,
    byLang: mapFinish(byLang),
    slices: mapFinish(slices),
    byKind: mapFinish(byKind),
    byPackage: mapFinish(byPackage),
    clusteredLongestExact: clustered(caseScores.map(c => c.longestExact)),
    clusteredRandomExact: clustered(caseScores.map(c => c.randomExact)),
    topGuessable: questionImpact.slice(0, 12)
  }
}
