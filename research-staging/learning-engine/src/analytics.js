/* Learning statistics. Pure functions; every rate comes with its denominator.
   first = blind first attempts. review = later attempts. practice = same-day repeats, never part of a rate. */
(function (root, factory) {
  "use strict";
  if (typeof module === "object" && module.exports) module.exports = factory(require("./calendar"), require("./confidence"));
  else (root.DLE = root.DLE || {}).analytics = factory(root.DLE.calendar, root.DLE.confidence);
})(typeof window !== "undefined" ? window : globalThis, function (calendar, confidence) {
  "use strict";
  const MIN_SAMPLE = 10;       // below this a percentage is shown as "too few answers"
  const MIN_GROUP = 5;         // smallest group that may be ranked
  const PERIODS = Object.freeze([7, 30, 90, 0]);
  const GAPS = Object.freeze([[1, 3], [4, 7], [8, 14], [15, 30], [31, Infinity]]);

  function wilson(ok, n) {
    if (!n) return null;
    const z = 1.96, p = ok / n, d = 1 + z * z / n, c = p + z * z / (2 * n), m = z * Math.sqrt(p * (1 - p) / n + z * z / (4 * n * n));
    return { low: Math.max(0, (c - m) / d), high: Math.min(1, (c + m) / d) };
  }
  const bucket = () => ({ correct: 0, incorrect: 0, insufficient: 0 });
  function rate(b) {
    const n = b.correct + b.incorrect;
    return { correct: b.correct, n, insufficient: b.insufficient, value: n ? b.correct / n : null, enough: n >= MIN_SAMPLE, interval: wilson(b.correct, n) };
  }

  /* Marks each attempt once: first | first_open | review | practice, plus the gap to the previous answer.
     Works on the whole history, so a period filter never turns a review into a first attempt. */
  function classify(events, lesionOf = id => id) {
    const last = new Map(), rows = [];
    for (const event of events) {
      if (event.kind !== "attempt") continue;
      const lesion = lesionOf(event.caseId), prev = last.get(lesion);
      const day = calendar.max(event.day, prev && prev.day);
      const gap = prev ? calendar.diffDays(prev.day, day) : null;
      const type = !prev ? (event.blind ? "first" : event.reasons && event.reasons.some(r => r === "repeat" || r === "repeat_linked") ? "review" : "first_open") : gap === 0 ? "practice" : "review";
      rows.push({ event, lesion, type, gap });
      last.set(lesion, { day });
    }
    return rows;
  }
  function within(rows, days, today) {
    if (!days) return rows;
    const from = calendar.addDays(today, -(days - 1));
    return rows.filter(r => r.event.day >= from && r.event.day <= today);
  }
  function tally(rows) {
    const b = bucket();
    for (const r of rows) b[r.event.outcome] += 1;
    return rate(b);
  }
  function groupBy(rows, keysOf) {
    const map = new Map();
    for (const r of rows) for (const key of keysOf(r)) {
      if (!key) continue;
      if (!map.has(key)) map.set(key, { key, first: bucket(), review: bucket() });
      const g = map.get(key);
      if (r.type === "first") g.first[r.event.outcome] += 1; else if (r.type === "review") g.review[r.event.outcome] += 1;
    }
    return [...map.values()].map(g => ({ key: g.key, first: rate(g.first), review: rate(g.review), n: g.first.correct + g.first.incorrect + g.review.correct + g.review.incorrect }))
      .filter(g => g.n || g.first.insufficient || g.review.insufficient).sort((a, b) => b.n - a.n || (a.key < b.key ? -1 : 1));
  }

  function dashboard({ events, registry, cards, statusOf, today, days = 0 }) {
    const all = classify(events, registry.lesionOf), rows = within(all, days, today);
    const known = r => registry.cases.has(r.event.caseId);
    const graded = rows.filter(r => r.type === "first" || r.type === "review");
    const answered = rows.filter(r => r.type !== "practice"); // errors count even when the first answer was not blind
    const reviews = rows.filter(r => r.type === "review" && r.gap !== null && r.gap > 0);
    const weeks = new Map();
    for (const r of rows) { const k = calendar.weekKey(r.event.day); if (!weeks.has(k)) weeks.set(k, []); weeks.get(k).push(r); }
    const errors = new Map();
    for (const r of answered) if (r.event.outcome === "incorrect" && known(r)) {
      const g = registry.cases.get(r.event.caseId).group;
      if (!errors.has(g)) errors.set(g, { key: g, misses: 0, cases: new Set() });
      errors.get(g).misses += 1; errors.get(g).cases.add(r.lesion);
    }
    const studied = new Set(all.map(r => r.lesion)), timing = { due: 0, overdue: 0, suspended: 0 };
    for (const id of registry.lesions) {
      const s = statusOf(id);
      if (s.state === "suspended") timing.suspended += 1; else if (s.timing === "due" || s.timing === "overdue") timing[s.timing] += 1;
    }
    const specific = answered.filter(r => r.event.detail), asked = specific.filter(r => r.event.detail.outcome !== "not_assessed");
    const tallied = bucket(); asked.forEach(r => { tallied[r.event.detail.outcome] += 1; });
    return {
      detail: { any: specific.length > 0, rate: rate(tallied), notAssessed: specific.length - asked.length },
      studied: new Set(rows.map(r => r.lesion)).size, reviewed: new Set(rows.filter(r => r.type === "review").map(r => r.lesion)).size,
      unseen: registry.lesions.filter(id => !studied.has(id)).length, total: registry.lesions.length, timing,
      first: tally(rows.filter(r => r.type === "first")), firstOpen: tally(rows.filter(r => r.type === "first_open")), review: tally(rows.filter(r => r.type === "review")),
      practice: rows.filter(r => r.type === "practice").length,
      byGroup: groupBy(graded.filter(known), r => [registry.cases.get(r.event.caseId).group]),
      byFamily: groupBy(graded.filter(known), r => [registry.cases.get(r.event.caseId).family]),
      byPattern: groupBy(graded.filter(known), r => registry.cases.get(r.event.caseId).patterns),
      bySource: groupBy(graded, r => [r.event.source]),
      retentionByGap: GAPS.map(([from, to]) => Object.assign({ from, to }, tally(reviews.filter(r => r.gap >= from && r.gap <= to)))),
      retentionByWeek: [...weeks].map(([week, list]) => ({ week, review: tally(list.filter(r => r.type === "review")), first: tally(list.filter(r => r.type === "first")), answers: list.length })).sort((a, b) => a.week < b.week ? -1 : 1),
      missed: [...errors.values()].map(e => ({ key: e.key, misses: e.misses, cases: e.cases.size })).sort((a, b) => b.misses - a.misses || (a.key < b.key ? -1 : 1)),
      pairs: confusionPairs(answered, registry), recent: rows.slice(-10).reverse()
    };
  }

  /* A pair needs the recorded group and a reliably stored choice. A bare "incorrect" never creates one. */
  function pairOf(event, registry) {
    if (event.outcome !== "incorrect" || !event.pick) return null;
    const recorded = registry.groupOfCase(event.caseId);
    return recorded && recorded !== event.pick ? { recorded, picked: event.pick } : null;
  }
  function confusionPairs(rows, registry) {
    const map = new Map(); let unrecorded = 0;
    for (const r of rows) {
      if (r.event.outcome !== "incorrect") continue;
      const pair = pairOf(r.event, registry);
      if (!pair) { unrecorded += 1; continue; }
      const key = [pair.recorded, pair.picked].sort().join("|");
      if (!map.has(key)) map.set(key, { key, groups: key.split("|"), n: 0, directions: {}, cases: new Set(), high: 0 });
      const p = map.get(key), dir = pair.recorded + ">" + pair.picked;
      p.n += 1; p.directions[dir] = (p.directions[dir] || 0) + 1; p.cases.add(r.lesion);
      if (r.event.confidence === "high") p.high += 1;
    }
    return { list: [...map.values()].map(p => Object.assign(p, { cases: [...p.cases] })).sort((a, b) => b.n - a.n || (a.key < b.key ? -1 : 1)), unrecorded };
  }

  /* One entry per missed lesion, newest error first. */
  function mistakes({ events, registry, cards }) {
    const map = new Map();
    for (const r of classify(events, registry.lesionOf)) {
      if (r.event.outcome !== "incorrect" || !registry.cases.has(r.event.caseId)) continue;
      if (!map.has(r.lesion)) map.set(r.lesion, { lesion: r.lesion, count: 0, high: 0, pairs: new Set() });
      const m = map.get(r.lesion), pair = pairOf(r.event, registry);
      m.count += 1; m.last = r.event; m.caseId = r.event.caseId;
      if (r.event.confidence === "high") m.high += 1;
      if (pair) m.pairs.add([pair.recorded, pair.picked].sort().join("|"));
    }
    return [...map.values()].map(m => Object.assign(m, { pairs: [...m.pairs], card: cards.get(m.lesion) || null })).sort((a, b) => b.last.at - a.last.at);
  }

  /* Confidence is ordinal here (low / medium / high). No probability is assigned to a level, so there is no Brier score
     and no calibration error. Only observed accuracy per level is reported. Same-day practice is left out. */
  function confidenceReport({ events, registry, today, days = 0, scope = "all" }) {
    const rows = within(classify(events, registry.lesionOf), days, today).filter(r => scope === "first" ? r.type === "first" : r.type !== "practice");
    const counts = Object.fromEntries(confidence.CATEGORIES.map(c => [c, 0])); counts.insufficient = 0;
    const levels = Object.fromEntries([...confidence.LEVELS, "unavailable"].map(l => [l, bucket()]));
    const months = new Map(), families = new Map();
    const shift = { stayed_correct: 0, corrected: 0, lost: 0, stayed_incorrect: 0, other: 0, none: 0 };
    for (const { event } of rows) {
      counts[confidence.category(event.outcome, event.confidence)] += 1;
      levels[event.confidence || "unavailable"][event.outcome] += 1;
      const f = event.first && event.first.outcome;
      if (!f) shift.none += 1;
      else if (f === "insufficient" || event.outcome === "insufficient") shift.other += 1;
      else shift[f === "correct" ? (event.outcome === "correct" ? "stayed_correct" : "lost") : (event.outcome === "correct" ? "corrected" : "stayed_incorrect")] += 1;
      const month = event.day.slice(0, 7);
      if (!months.has(month)) months.set(month, { month, high: 0, highWrong: 0, answers: 0 });
      const m = months.get(month); m.answers += 1;
      if (event.confidence === "high" && event.outcome !== "insufficient") { m.high += 1; if (event.outcome === "incorrect") m.highWrong += 1; }
      const c = registry.cases.get(event.caseId);
      if (c && event.outcome !== "insufficient") {
        if (!families.has(c.family)) families.set(c.family, { key: c.family, n: 0, wrong: 0, highWrong: 0 });
        const g = families.get(c.family); g.n += 1;
        if (event.outcome === "incorrect") { g.wrong += 1; if (event.confidence === "high") g.highWrong += 1; }
      }
    }
    const byLevel = Object.fromEntries(Object.entries(levels).map(([k, b]) => [k, rate(b)]));
    const { low, high } = byLevel;
    const pattern = !low.enough || !high.enough ? "insufficient" : high.value > low.value ? "rises" : high.value < low.value ? "falls" : "flat";
    return {
      total: rows.length, counts, byLevel, pattern, shift, months: [...months.values()].sort((a, b) => a.month < b.month ? -1 : 1),
      practice: [...families.values()].filter(g => g.n >= MIN_GROUP && g.wrong > 0).sort((a, b) => b.highWrong - a.highWrong || b.wrong / b.n - a.wrong / a.n || (a.key < b.key ? -1 : 1)),
      tooSmall: [...families.values()].filter(g => g.n < MIN_GROUP).length
    };
  }
  /* Median of the learner's own answer times; a plain default until there are ten of them. */
  function secondsPerCase(events) {
    const own = events.filter(e => e.kind === "attempt" && e.seconds).map(e => Math.min(e.seconds, 300)).slice(-100).sort((a, b) => a - b);
    return own.length >= 10 ? { seconds: own[Math.floor(own.length / 2)], measured: true } : { seconds: 45, measured: false };
  }
  return Object.freeze({ MIN_SAMPLE, MIN_GROUP, PERIODS, GAPS, wilson, classify, within, dashboard, pairOf, confusionPairs, mistakes, confidenceReport, secondsPerCase });
});
