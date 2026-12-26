/* Docutis step scheduler: a Leitner-type ladder with explicit rules. It is not SM-2 and not FSRS.
   The schedule is not stored. It is recalculated from the answer events, so there is one source of truth. */
(function (root, factory) {
  "use strict";
  if (typeof module === "object" && module.exports) module.exports = factory(require("./calendar"));
  else (root.DLE = root.DLE || {}).scheduler = factory(root.DLE.calendar);
})(typeof window !== "undefined" ? window : globalThis, function (calendar) {
  "use strict";
  // Adjustable product defaults. They are not validated retention guarantees.
  const DEFAULTS = Object.freeze({
    incorrect: 1, insufficient: 1, hard: 1, uncertain: 3, confident: 7,
    ladder: Object.freeze([14, 30, 60, 90]), repeatedErrorAt: 3
  });
  const MAX_DAYS = 365;

  function cleanConfig(raw) {
    const out = {};
    const days = (v, fallback) => Number.isInteger(v) && v >= 1 && v <= MAX_DAYS ? v : fallback;
    for (const key of ["incorrect", "insufficient", "hard", "uncertain", "confident"]) out[key] = days(raw && raw[key], DEFAULTS[key]);
    const ladder = raw && Array.isArray(raw.ladder) ? raw.ladder : null;
    const ok = ladder && ladder.length >= 1 && ladder.length <= 8 && ladder.every((v, i) => Number.isInteger(v) && v >= 1 && v <= MAX_DAYS && (!i || v >= ladder[i - 1]));
    out.ladder = ok ? ladder.slice() : DEFAULTS.ladder.slice();
    out.repeatedErrorAt = raw && Number.isInteger(raw.repeatedErrorAt) && raw.repeatedErrorAt >= 2 && raw.repeatedErrorAt <= 10 ? raw.repeatedErrorAt : DEFAULTS.repeatedErrorAt;
    return out;
  }

  /* confident: correct, high confidence, same choice as the first impression, no extra help.
     uncertain: every other correct answer, including one without a confidence rating. That only delays growth;
     the answer is still reported as "confidence unavailable", not as low confidence.
     open: "cannot be determined" on a case that its record marks as not solvable from the picture. That is an accepted answer. */
  function grade(event) {
    if (event.outcome === "incorrect") return "incorrect";
    if (event.outcome === "insufficient") return event.limited ? "open" : "insufficient";
    if (event.outcome !== "correct") return null;
    if (event.hard) return "hard";
    const changed = event.first && event.first.outcome && event.first.outcome !== "correct";
    return event.confidence === "high" && !changed ? "confident" : "uncertain";
  }

  const newCard = id => ({
    id, state: "new", step: 0, interval: 0, due: null, lastDay: null, lastAt: null, lastOutcome: null, lastConfidence: null,
    attempts: 0, counted: 0, errors: 0, highConfidenceErrors: 0, lapses: 0, lastErrorDay: null, repeatedError: false, clockAdjusted: false
  });

  function answer(card, event, config) {
    const g = grade(event);
    if (!g) return card;
    const next = Object.assign({}, card);
    // If the device clock went backwards, keep the later day so that a due date never slides back.
    const day = calendar.max(event.day, card.lastDay);
    if (day !== event.day) next.clockAdjusted = true;
    const sameDay = card.lastDay === day;
    const early = !sameDay && card.due !== null && day < card.due;
    const success = g === "confident" || g === "uncertain" || g === "hard" || g === "open";
    next.attempts += 1;
    next.lastAt = event.at; next.lastOutcome = event.outcome; next.lastConfidence = event.confidence || null;
    if (g === "incorrect") {
      next.errors += 1; next.lastErrorDay = day;
      if (event.confidence === "high") next.highConfidenceErrors += 1;
    }
    next.lastDay = day;
    if (!sameDay) next.counted += 1;

    if (!success) {
      const wasKnown = card.step > 0;
      if (g === "incorrect" && wasKnown) next.lapses += 1;
      next.step = g === "incorrect" ? 0 : Math.max(0, card.step - 1);
      next.interval = config[g];
      next.due = calendar.addDays(day, next.interval);
      next.state = g === "incorrect" ? (wasKnown || card.state === "relearning" ? "relearning" : "learning") : (card.state === "new" ? "learning" : card.state === "review" ? "relearning" : card.state);
    } else if (sameDay) {
      // A correct repeat on the same day is practice. It cannot lengthen an interval.
    } else if (early) {
      // Reviewing ahead of time is allowed, but the planned date and step stay as they were.
      if (g === "hard") { next.interval = config.hard; next.due = calendar.addDays(day, config.hard); next.step = Math.max(1, card.step - 1); }
    } else {
      const last = config.ladder.length + 1;
      if (g === "hard") { next.step = Math.max(1, card.step - 1); next.interval = config.hard; }
      else if (g === "open") { next.step = Math.max(1, card.step); next.interval = Math.max(config.ladder[0], card.step > 1 ? config.ladder[card.step - 2] : 0); }
      else if (card.step === 0) { next.step = 1; next.interval = config[g]; }
      else if (g === "uncertain") { next.interval = Math.max(config.uncertain, card.step === 1 ? config.uncertain : config.ladder[card.step - 2]); }
      else { next.step = Math.min(last, card.step + 1); next.interval = config.ladder[next.step - 2]; }
      next.due = calendar.addDays(day, next.interval);
      next.state = next.step >= 2 ? "review" : card.state === "relearning" || card.state === "review" ? "relearning" : "learning";
    }
    next.repeatedError = next.errors >= config.repeatedErrorAt && next.step < 2;
    return next;
  }

  function replay(events, options = {}) {
    const config = cleanConfig(options.config);
    const lesionOf = options.lesionOf || (id => id);
    const cards = new Map();
    for (const event of events || []) {
      if (event.kind !== "attempt") continue;
      const id = lesionOf(event.caseId);
      cards.set(id, answer(cards.get(id) || newCard(id), event, config));
    }
    return cards;
  }

  function isSuspended(entry, today) {
    return Boolean(entry) && (!entry.until || entry.until > today);
  }
  /* new | learning | relearning | review | suspended, with due / overdue / waiting as a second axis. */
  function status(card, today, suspended) {
    if (isSuspended(suspended, today)) return { state: "suspended", timing: "none", overdueDays: 0 };
    if (!card || !card.due) return { state: "new", timing: "none", overdueDays: 0 };
    const days = calendar.diffDays(card.due, today);
    return { state: card.state, timing: days > 0 ? "overdue" : days === 0 ? "due" : "waiting", overdueDays: Math.max(0, days) };
  }

  function seeded(seed) { // mulberry32
    let a = seed >>> 0;
    return () => {
      a = (a + 0x6D2B79F5) >>> 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function shuffle(list, rng) {
    const out = list.slice();
    for (let i = out.length - 1; i > 0; i -= 1) {
      const j = Math.floor(rng() * (i + 1));
      [out[i], out[j]] = [out[j], out[i]];
    }
    return out;
  }

  /* Builds a queue of lesion ids. mode: quick | due | mistakes | high_confidence | custom.
     limits: { size, newPerDay, reviewsPerDay, newDoneToday, reviewsDoneToday } */
  function buildQueue(options) {
    const { ids, cards, today, suspended = {}, mode = "quick", limits = {}, rng = Math.random, includeNew = true } = options;
    const size = limits.size > 0 ? limits.size : Infinity;
    const rows = shuffle([...new Set(ids)], rng).map(id => {
      const card = cards.get(id);
      return { id, card, status: status(card, today, suspended[id]) };
    }).filter(row => row.status.state !== "suspended");
    const openHigh = row => row.card && row.card.highConfidenceErrors > 0 && row.card.step < 2 ? 1 : 0;
    const urgency = (a, b) => openHigh(b) - openHigh(a) || b.status.overdueDays - a.status.overdueDays || b.card.errors - a.card.errors;
    if (mode === "mistakes" || mode === "high_confidence") {
      return rows.filter(row => row.card && (mode === "mistakes" ? row.card.errors > 0 : row.card.highConfidenceErrors > 0))
        .sort((a, b) => openHigh(b) - openHigh(a) || (a.card.due < b.card.due ? -1 : a.card.due > b.card.due ? 1 : 0) || urgency(a, b)).slice(0, size).map(row => row.id);
    }
    const reviewsLeft = limits.reviewsPerDay > 0 ? Math.max(0, limits.reviewsPerDay - (limits.reviewsDoneToday || 0)) : Infinity;
    const newLeft = Number.isInteger(limits.newPerDay) ? Math.max(0, limits.newPerDay - (limits.newDoneToday || 0)) : Infinity;
    const due = rows.filter(row => row.status.timing === "due" || row.status.timing === "overdue").sort(urgency).slice(0, Math.min(size, reviewsLeft));
    if (mode === "due" || !includeNew) return due.map(row => row.id);
    const fresh = rows.filter(row => row.status.state === "new").slice(0, Math.min(newLeft, size - due.length));
    return due.concat(fresh).map(row => row.id);
  }

  return Object.freeze({ DEFAULTS, MAX_DAYS, cleanConfig, grade, newCard, answer, replay, status, isSuspended, seeded, shuffle, buildQueue });
});
