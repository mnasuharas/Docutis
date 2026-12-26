/* Export, import preview and merge. Reads only text that the learner supplied. Never reads production storage. */
(function (root, factory) {
  "use strict";
  if (typeof module === "object" && module.exports) module.exports = factory(require("./model"), require("./codec"), require("./store"), require("./calendar"), require("./confidence"), require("./integrity"));
  else (root.DLE = root.DLE || {}).transfer = factory(root.DLE.model, root.DLE.codec, root.DLE.store, root.DLE.calendar, root.DLE.confidence, root.DLE.integrity);
})(typeof window !== "undefined" ? window : globalThis, function (model, codec, store, calendar, confidence, integrity) {
  "use strict";
  const MAX_CHARS = 8000000;
  const FUTURE = 2 * calendar.DAY;
  const PRODUCTION = Object.freeze({
    history: "docutis-learning-v2", weak: "docutis-weak-spot-v1", blick: "docutis-blick-v1",
    revealed: "docutis-ac-atlas-revealed-v1", saved: "docutis-ac-saved-cases-v1"
  });
  const isObject = v => Boolean(v) && typeof v === "object" && !Array.isArray(v);

  /* Backup file. backupVersion describes this wrapper, state.version the learning data, state.pack the row form.
     The check value finds damaged, shortened or edited files. It is not a protection against a deliberate forgery. */
  const BACKUP = "docutis-learning-backup", BACKUP_VERSION = 1;
  function checksum(text) {
    let a = 2166136261, b = 5381;
    for (let i = 0; i < text.length; i += 1) { const c = text.charCodeAt(i); a = Math.imul(a ^ c, 16777619); b = Math.imul(b, 33) ^ c; }
    return (a >>> 0).toString(16).padStart(8, "0") + (b >>> 0).toString(16).padStart(8, "0");
  }
  const count = events => ({ events: events.length, attempts: events.filter(e => e.kind === "attempt").length, cases: new Set(events.map(e => e.caseId)).size });
  function exportText(state, now) {
    const copy = JSON.parse(JSON.stringify(codec.encode(Object.assign({}, state, { session: null })))); // An open session belongs to this device.
    return JSON.stringify({
      format: BACKUP, backupVersion: BACKUP_VERSION, app: "docutis-learning-engine", createdAt: new Date(now).toISOString(), synthetic: state.historyBasis === "demo",
      counts: count(state.events), checksum: checksum(JSON.stringify(copy)), state: copy
    }, null, 1);
  }
  /* Checks the wrapper and returns the plain learning data. Nothing damaged is read in part. */
  function openBackup(raw) {
    if (!Number.isInteger(raw.backupVersion)) return { ok: false, error: "schema" };
    if (raw.backupVersion > BACKUP_VERSION) return { ok: false, error: "newer" };
    if (!isObject(raw.state) || checksum(JSON.stringify(raw.state)) !== raw.checksum) return { ok: false, error: "damaged" };
    let state;
    try { state = codec.decode(raw.state); } catch { return { ok: false, error: "damaged" }; }
    const result = model.clean(state);
    if (result.ok && (result.dropped || !isObject(raw.counts) || count(result.state.events).events !== raw.counts.events)) return { ok: false, error: "damaged" };
    return result.ok ? Object.assign(result, { createdAt: typeof raw.createdAt === "string" ? raw.createdAt : null }) : result;
  }

  /* What the old record really says about the choice. Focus kept a position in a list that is shuffled per case and
     depends on the case text of that day, so the diagnosis behind it stays unknown. Training kept nothing. */
  const chosenOf = e => model.validCase(e.finalPick) ? { basis: "case", value: e.finalPick } : Number.isInteger(e.choice) ? { basis: "position", value: e.choice } : null;
  /* The same answer recorded twice: once live with the diagnosis, once from the old log without it. */
  function richer(mine, theirs) {
    if ((mine.origin === "adapter") === (theirs.origin === "adapter") || ["kind", "caseId", "source", "outcome"].some(k => mine[k] !== theirs[k])) return null;
    const [live, log] = mine.origin === "adapter" ? [mine, theirs] : [theirs, mine];
    if (live.kind !== "attempt") return live;
    if (live.pick && log.pick && live.pick !== log.pick || live.confidence && log.confidence && live.confidence !== log.confidence) return null;
    const blind = live.blind && log.blind; // the more careful of the two statements
    return Object.assign({}, live, { blind, reasons: blind ? [] : [...new Set([...live.reasons, ...log.reasons])] });
  }

  /* learning-history.js v2 -> engine events. groupOfCase resolves a picked case id to its diagnosis group. */
  function fromHistoryV2(raw, ctx) {
    const valid = isObject(raw) && raw.version === 2 && Array.isArray(raw.events) && Array.isArray(raw.prior) && Array.isArray(raw.seen);
    if (!valid) return null;
    const events = [], lost = new Set(), attempts = new Set();
    let dropped = 0;
    const kinds = { reference: "image", hint: "hint", impression: "impression", attempt: "attempt", answer: "reveal" };
    const pick = id => model.validCase(id) ? ctx.groupOfCase(id) : null;
    for (const e of raw.events) {
      const kind = isObject(e) && Object.prototype.hasOwnProperty.call(kinds, e.kind) ? kinds[e.kind] : null;
      const at = e && e.at;
      if (!kind || !model.validCase(e.caseId) || !Number.isFinite(at)) { dropped += 1; if (e && model.validCase(e.caseId)) lost.add(e.caseId); continue; }
      const out = { id: "v2:" + String(e.id).replace(/[^\w:.-]/g, "_").slice(0, 200), kind, caseId: e.caseId, source: e.source, at, day: calendar.dayKey(at, ctx), origin: "learning-v2" };
      if (kind === "impression") out.first = { outcome: e.first, pick: pick(e.firstPick) };
      if (kind === "attempt") {
        const level = confidence.fromHistory(e.source, e.confidence);
        const reasons = [];
        if (e.blind !== true) reasons.push("reported_not_blind");
        if (e.prior) reasons.push("unknown_history");
        if (e.exposed) reasons.push("revealed");
        if (e.hint) reasons.push("hint");
        if (e.repeat) reasons.push("repeat");
        Object.assign(out, {
          outcome: e.final, pick: pick(e.finalPick), first: e.first ? { outcome: e.first, pick: pick(e.firstPick) } : null,
          confidenceRaw: level.level ? { value: level.raw, scale: level.scale } : null,
          blind: e.blind === true && !reasons.length, reasons, chosen: chosenOf(e), help: [e.additional && "site", e.dermoscopy && "dermoscopy"].filter(Boolean)
        });
      }
      const cleaned = model.cleanEvent(out);
      if (!cleaned) { dropped += 1; lost.add(e.caseId); continue; }
      if (kind === "attempt") attempts.add(e.caseId);
      events.push(cleaned);
    }
    const explained = new Set(events.filter(e => e.kind === "reveal").map(e => e.caseId));
    const prior = [...raw.prior, ...raw.seen.filter(id => !explained.has(id)), ...lost].filter(model.validCase);
    return { events, prior: [...new Set(prior)], dropped };
  }

  /* Older stores hold totals only. They prove earlier contact, not dates, outcomes or blindness. */
  function priorFromLegacy(keys) {
    const ids = [];
    const weak = keys[PRODUCTION.weak];
    if (isObject(weak) && isObject(weak.cases)) ids.push(...Object.keys(weak.cases));
    const blick = keys[PRODUCTION.blick];
    if (isObject(blick)) {
      if (Array.isArray(blick.errors)) ids.push(...blick.errors);
      if (isObject(blick.run) && Array.isArray(blick.run.results)) ids.push(...blick.run.results.map(r => r && r.id));
    }
    if (Array.isArray(keys[PRODUCTION.revealed])) ids.push(...keys[PRODUCTION.revealed]);
    return [...new Set(ids.filter(model.validCase))];
  }
  const parseMaybe = v => { if (typeof v !== "string") return v; try { return JSON.parse(v); } catch { return undefined; } };

  /* Reads a text without changing anything. ctx: { now, timeZone, startHour, groupOfCase, knownCase } */
  function read(text, ctx) {
    if (typeof text !== "string" || !text.trim()) return { ok: false, error: "empty" };
    if (text.length > MAX_CHARS) return { ok: false, error: "large" };
    let raw;
    try { raw = JSON.parse(text); } catch { return { ok: false, error: "json" }; }
    if (!isObject(raw)) return { ok: false, error: "format" };
    let incoming, type, dropped = 0, duplicates = 0, createdAt = null;
    if (raw.format === model.FORMAT || raw.format === BACKUP) { // The first form is an export from v0.1 or unwrapped data.
      const result = raw.format === BACKUP ? openBackup(raw) : model.clean(codec.decode(raw));
      if (!result.ok) return result;
      incoming = result.state; dropped = result.dropped; duplicates = result.duplicates; type = "engine"; createdAt = result.createdAt && Number.isFinite(Date.parse(result.createdAt)) ? result.createdAt : null;
    } else {
      const bundle = isObject(raw.keys) ? raw.keys : raw;
      const keys = {};
      let found = false;
      for (const name of Object.values(PRODUCTION)) if (Object.prototype.hasOwnProperty.call(bundle, name)) { keys[name] = parseMaybe(bundle[name]); found = true; }
      const direct = raw.version === 2 && Array.isArray(raw.events) ? raw : null;
      if (!found && !direct) return { ok: false, error: raw.format === "docutis-progress" ? "insitu_backup" : "format" };
      incoming = model.empty(); type = "history";
      const v2 = direct || keys[PRODUCTION.history];
      if (v2 !== undefined) {
        const converted = fromHistoryV2(v2, ctx);
        if (!converted) return { ok: false, error: "schema" };
        const seen = new Set();
        for (const e of converted.events) if (seen.has(e.id)) duplicates += 1; else { seen.add(e.id); incoming.events.push(e); }
        incoming.prior = converted.prior; dropped = converted.dropped;
      }
      const attempted = new Set(incoming.events.map(e => e.caseId));
      incoming.prior = [...new Set([...incoming.prior, ...priorFromLegacy(keys).filter(id => !attempted.has(id))])];
      if (Array.isArray(keys[PRODUCTION.saved])) for (const id of keys[PRODUCTION.saved]) if (model.validCase(id)) incoming.bookmarks[id] = { day: calendar.dayKey(ctx.now, ctx) };
      // Only a full history shows which cases are still unseen. Totals alone do not.
      incoming.historyBasis = v2 !== undefined ? "imported" : "unknown";
    }
    const future = incoming.events.filter(e => e.at > ctx.now + FUTURE);
    if (future.length) {
      incoming.events = incoming.events.filter(e => e.at <= ctx.now + FUTURE);
      incoming.prior = [...new Set([...incoming.prior, ...future.map(e => e.caseId)])];
    }
    const unknownCases = new Set(incoming.events.map(e => e.caseId).filter(id => ctx.knownCase && !ctx.knownCase(id)));
    const synthetic = raw.synthetic === true || incoming.historyBasis === "demo" || incoming.events.some(e => e.synthetic);
    return { ok: true, type, incoming, dropped, duplicates, future: future.length, unknownCases: unknownCases.size, synthetic, createdAt };
  }

  /* Compares a parsed import with the current state. */
  function preview(current, parsed) {
    const own = new Map(current.events.map(e => [e.id, e]));
    let added = 0, same = 0; const conflicts = [];
    for (const e of parsed.incoming.events) {
      const mine = own.get(e.id);
      if (!mine) added += 1; else if (model.sameEvent(mine, e) || richer(mine, e)) same += 1; else conflicts.push(e.id);
    }
    const days = parsed.incoming.events.map(e => e.day).sort();
    return {
      total: parsed.incoming.events.length, attempts: parsed.incoming.events.filter(e => e.kind === "attempt").length, added, same, conflicts,
      prior: parsed.incoming.prior.length, from: days[0] || null, to: days[days.length - 1] || null
    };
  }

  /* Later exposure facts can only remove a blind flag. An outcome is never rewritten. */
  function recheck(state, lesionOf) {
    const past = { events: [], prior: state.prior, historyBasis: "imported" };
    for (const event of state.events) {
      if (event.kind === "attempt" && event.blind) {
        const check = integrity.assess(event.caseId, past, { source: event.source }, lesionOf);
        if (!check.blind) { event.blind = false; event.reasons = check.reasons; }
      }
      past.events.push(event);
    }
    return state;
  }

  function apply(current, parsed, options = {}) {
    const incoming = JSON.parse(JSON.stringify(parsed.incoming));
    const lesionOf = options.lesionOf || (id => id);
    // Demo data and real answers never meet, in either direction and in either mode.
    if (parsed.synthetic !== (current.historyBasis === "demo")) return { ok: false, error: "synthetic" };
    if (options.mode === "replace") {
      if (parsed.type !== "engine") incoming.settings = JSON.parse(JSON.stringify(current.settings));
      return { ok: true, state: recheck(incoming, lesionOf) };
    }
    const next = JSON.parse(JSON.stringify(current));
    const own = new Map(next.events.map((e, i) => [e.id, i]));
    const added = [];
    for (const e of incoming.events) {
      if (!own.has(e.id)) { added.push(e); continue; }
      const full = richer(next.events[own.get(e.id)], e);
      if (full) next.events[own.get(e.id)] = full; // keeps the record that names the choice
      else if (options.conflicts === "incoming") next.events[own.get(e.id)] = e;
    }
    next.events = store.mergeEvents(next.events, added);
    next.prior = [...new Set([...next.prior, ...incoming.prior])];
    for (const key of ["bookmarks", "later", "suspended"]) next[key] = Object.assign({}, incoming[key], next[key]);
    // Merging keeps the more careful of the two history statements.
    const rank = ["unknown", "unset", "imported", "none_declared"];
    const a = next.historyBasis, b = incoming.historyBasis;
    if (a !== "demo" && b !== "unset") next.historyBasis = a === "unset" ? b : parsed.type === "history" && b === "imported" ? "imported" : rank.indexOf(b) < rank.indexOf(a) ? b : a;
    return { ok: true, state: recheck(next, lesionOf) };
  }
  return Object.freeze({ PRODUCTION, MAX_CHARS, BACKUP, BACKUP_VERSION, checksum, exportText, read, preview, apply, recheck, fromHistoryV2 });
});
