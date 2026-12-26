/* State shape, validation and event creation. No storage and no DOM here. */
(function (root, factory) {
  "use strict";
  if (typeof module === "object" && module.exports) module.exports = factory(require("./calendar"), require("./confidence"), require("./integrity"), require("./scheduler"));
  else (root.DLE = root.DLE || {}).model = factory(root.DLE.calendar, root.DLE.confidence, root.DLE.integrity, root.DLE.scheduler);
})(typeof window !== "undefined" ? window : globalThis, function (calendar, confidence, integrity, scheduler) {
  "use strict";
  const FORMAT = "docutis-learning-engine";
  const VERSION = 3; // 1: v0.1. 2: adds assessment level, specific diagnosis and the form in which a choice was recorded. 3: adds accepted "cannot be determined", case context and session size.
  const SOURCES = Object.freeze(["engine", "focus", "blick", "training", "practice", "case", "atlas", "contrast", "pattern", "reference", "differential"]);
  const OUTCOMES = Object.freeze(["correct", "incorrect", "insufficient"]);
  const ORIGINS = Object.freeze(["learning-v2", "adapter"]);
  const LEVELS = Object.freeze(["standard", "advanced"]);
  const DETAILS = Object.freeze(["correct", "incorrect", "insufficient", "not_assessed"]);
  const BASES = Object.freeze(["unset", "none_declared", "imported", "unknown", "demo"]);
  const HELP = Object.freeze(["site", "dermoscopy", "context"]);
  const SIZES = Object.freeze([5, 10, 15, 20]);
  const MODES = ["quick", "due", "mistakes", "high_confidence", "custom", "single", "weak", "pattern"];
  const validCase = id => typeof id === "string" && /^case-[a-zA-Z0-9_-]{1,100}$/.test(id);
  const validId = id => typeof id === "string" && /^[\w:.-]{1,240}$/.test(id);
  const validGroup = g => typeof g === "string" && /^[a-z0-9-]{1,80}$/.test(g);
  const isObject = v => Boolean(v) && typeof v === "object" && !Array.isArray(v);
  const oneOf = (list, v) => list.includes(v) ? v : null;

  const defaults = () => ({ intervals: scheduler.cleanConfig(null), newPerDay: 20, reviewsPerDay: 0, sessionSize: 10, startHour: 0, retryInSession: true, assessment: "standard", lang: null, theme: null });
  function cleanSettings(raw) {
    const d = defaults(), s = isObject(raw) ? raw : {};
    const int = (v, lo, hi, fallback) => Number.isInteger(v) && v >= lo && v <= hi ? v : fallback;
    return {
      intervals: scheduler.cleanConfig(s.intervals), newPerDay: int(s.newPerDay, 0, 200, d.newPerDay), reviewsPerDay: int(s.reviewsPerDay, 0, 500, d.reviewsPerDay), sessionSize: SIZES.includes(s.sessionSize) ? s.sessionSize : d.sessionSize,
      startHour: int(s.startHour, 0, 6, d.startHour), retryInSession: s.retryInSession !== false, assessment: oneOf(LEVELS, s.assessment) || d.assessment,
      lang: oneOf(["tr", "de", "en"], s.lang), theme: oneOf(["light", "dark"], s.theme)
    };
  }
  const empty = () => ({ format: FORMAT, version: VERSION, rev: 0, epoch: 0, historyBasis: "unset", events: [], prior: [], bookmarks: {}, later: {}, suspended: {}, settings: defaults(), session: null });

  function cleanImpression(raw) {
    if (!isObject(raw)) return null;
    const outcome = oneOf(OUTCOMES, raw.outcome);
    if (!outcome) return null;
    return { outcome, pick: validGroup(raw.pick) ? raw.pick : null };
  }
  /* How the module recorded the choice. A position in a shuffled list names no diagnosis, so it never becomes a pick. */
  function cleanChosen(raw) {
    if (!isObject(raw)) return null;
    if (raw.basis === "case" && validCase(raw.value) || raw.basis === "label" && validGroup(raw.value) || raw.basis === "position" && Number.isInteger(raw.value) && raw.value >= 0 && raw.value < 20) return { basis: raw.basis, value: raw.value };
    return null;
  }
  function cleanDetail(raw) {
    if (!isObject(raw) || !DETAILS.includes(raw.outcome)) return null;
    return { outcome: raw.outcome, pick: validGroup(raw.pick) ? raw.pick : null };
  }
  /* Returns a clean copy with known fields only, or null. Free text is never accepted. */
  function cleanEvent(raw) {
    if (!isObject(raw) || !validId(raw.id) || !validCase(raw.caseId) || !SOURCES.includes(raw.source) || !integrity.KINDS.includes(raw.kind)) return null;
    if (!Number.isFinite(raw.at) || raw.at < 0 || raw.at > 8.64e15 || !calendar.isDay(raw.day)) return null;
    const event = { id: raw.id, kind: raw.kind, caseId: raw.caseId, source: raw.source, at: raw.at, day: raw.day };
    if (raw.synthetic === true) event.synthetic = true;
    if (ORIGINS.includes(raw.origin)) event.origin = raw.origin;
    if (raw.kind === "impression") { event.first = cleanImpression(raw.first); return event.first ? event : null; }
    if (raw.kind !== "attempt") return event;
    const outcome = oneOf(OUTCOMES, raw.outcome);
    if (!outcome) return null;
    const conf = isObject(raw.confidenceRaw) ? confidence.normalize(raw.confidenceRaw.value, raw.confidenceRaw.scale) : { level: null };
    Object.assign(event, {
      outcome, pick: validGroup(raw.pick) ? raw.pick : null, first: cleanImpression(raw.first),
      confidence: conf.level, confidenceRaw: conf.level ? { value: conf.raw, scale: conf.scale } : null,
      blind: raw.blind === true, reasons: Array.isArray(raw.reasons) ? raw.reasons.filter(r => integrity.REASONS.includes(r)) : [],
      hard: raw.hard === true, help: Array.isArray(raw.help) ? raw.help.filter(h => HELP.includes(h)) : [],
      retry: raw.retry === true, seconds: Number.isFinite(raw.seconds) && raw.seconds > 0 && raw.seconds <= 3600 ? Math.round(raw.seconds) : null
    });
    // Optional fields appear only where they were really recorded; older answers are never filled in.
    if (raw.level === "advanced") event.level = "advanced";
    const chosen = cleanChosen(raw.chosen), detail = cleanDetail(raw.detail);
    if (chosen) event.chosen = chosen;
    if (detail) event.detail = detail;
    if (raw.limited === true && outcome === "insufficient") event.limited = true; // the case itself cannot be settled from the picture
    if (event.reasons.length) event.blind = false; // Contradictory records are never blind.
    return event;
  }
  function cleanMarks(raw) {
    const out = {};
    if (isObject(raw)) for (const [id, row] of Object.entries(raw)) if (validCase(id) && isObject(row) && calendar.isDay(row.day)) {
      out[id] = { day: row.day };
      if (calendar.isDay(row.until)) out[id].until = row.until;
    }
    return out;
  }
  function cleanSession(raw) {
    if (!isObject(raw) || !Array.isArray(raw.queue) || !raw.queue.length || !raw.queue.every(validCase) || !validId(raw.id)) return null;
    if (!Number.isInteger(raw.index) || raw.index < 0 || raw.index >= raw.queue.length) return null;
    const item = isObject(raw.item) && raw.item.caseId === raw.queue[raw.index] ? raw.item : null;
    return {
      id: raw.id, mode: MODES.includes(raw.mode) ? raw.mode : "quick",
      targeted: raw.targeted === true, day: calendar.isDay(raw.day) ? raw.day : null, queue: raw.queue.slice(0, 500), index: raw.index,
      retried: Array.isArray(raw.retried) ? raw.retried.filter(validCase) : [],
      retryFrom: Number.isInteger(raw.retryFrom) ? raw.retryFrom : raw.queue.length,
      results: Array.isArray(raw.results) ? raw.results.filter(r => isObject(r) && validCase(r.caseId) && OUTCOMES.includes(r.outcome)).map(r => ({ caseId: r.caseId, outcome: r.outcome, eventId: validId(r.eventId) ? r.eventId : null, retry: r.retry === true })) : [],
      item: item && validId(item.token) ? {
        caseId: item.caseId, token: item.token, startedAt: Number.isFinite(item.startedAt) ? item.startedAt : null,
        options: Array.isArray(item.options) ? item.options.filter(validGroup).slice(0, 8) : [],
        first: cleanImpression(item.first), pick: item.pick === "?" || validGroup(item.pick) ? item.pick : null,
        confidence: oneOf(confidence.LEVELS, item.confidence), help: Array.isArray(item.help) ? item.help.filter(h => HELP.includes(h)) : [],
        level: oneOf(LEVELS, item.level) || "standard", detail: item.detail === "?" || validGroup(item.detail) ? item.detail : null,
        eventId: validId(item.eventId) ? item.eventId : null
      } : null
    };
  }

  /* Never throws. Reports how many records had to be dropped instead of hiding it. */
  function clean(raw) {
    if (!isObject(raw) || raw.format !== FORMAT) return { ok: false, error: "format" };
    if (![1, 2, VERSION].includes(raw.version)) return { ok: false, error: Number(raw.version) > VERSION ? "newer" : "version" };
    if (!Array.isArray(raw.events)) return { ok: false, error: "schema" };
    const state = empty(), seen = new Set(), lost = new Set();
    let dropped = 0, duplicates = 0;
    for (const item of raw.events) {
      const event = cleanEvent(item);
      if (!event) { dropped += 1; if (item && validCase(item.caseId)) lost.add(item.caseId); continue; }
      if (seen.has(event.id)) { duplicates += 1; continue; }
      seen.add(event.id); state.events.push(event);
    }
    // If a record about a case was unreadable, its exposure history is unknown.
    state.prior = [...new Set([...(Array.isArray(raw.prior) ? raw.prior.filter(validCase) : []), ...lost])];
    state.rev = Number.isInteger(raw.rev) && raw.rev >= 0 ? raw.rev : 0;
    state.epoch = Number.isInteger(raw.epoch) && raw.epoch >= 0 ? raw.epoch : 0;
    state.historyBasis = oneOf(BASES, raw.historyBasis) || "unset";
    for (const key of ["bookmarks", "later", "suspended"]) state[key] = cleanMarks(raw[key]);
    state.settings = cleanSettings(raw.settings);
    state.session = cleanSession(raw.session);
    return { ok: true, state, dropped, duplicates };
  }
  const sameEvent = (a, b) => JSON.stringify(cleanEvent(a)) === JSON.stringify(cleanEvent(b));

  return Object.freeze({ FORMAT, VERSION, HELP, SIZES, SOURCES, ORIGINS, LEVELS, OUTCOMES, BASES, validCase, validGroup, defaults, cleanSettings, empty, cleanEvent, clean, sameEvent });
});
