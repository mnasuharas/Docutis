/* Compact, lossless storage form of the event log. Nothing is summarised or dropped: every event is decoded again
   while encoding, and an event that would not come back identical is kept as plain JSON instead.
   Row: head,case,time,day offset,token[,answer fields]  Rows of one answer share case and token with the row above them. */
(function (root, factory) {
  "use strict";
  if (typeof module === "object" && module.exports) module.exports = factory(require("./model"), require("./integrity"), require("./calendar"));
  else (root.DLE = root.DLE || {}).codec = factory(root.DLE.model, root.DLE.integrity, root.DLE.calendar);
})(typeof window !== "undefined" ? window : globalThis, function (model, integrity, calendar) {
  "use strict";
  const PACK = 1;
  const KIND = { image: "m", hint: "h", impression: "p", attempt: "a", reveal: "r" }, KIND_OF = Object.fromEntries(Object.entries(KIND).map(([k, v]) => [v, k]));
  const V2_KIND = { image: "reference", hint: "hint", impression: "impression", attempt: "attempt", reveal: "answer" };
  const OUT = { correct: "c", incorrect: "i", insufficient: "n", not_assessed: "u" }, OUT_OF = Object.fromEntries(Object.entries(OUT).map(([k, v]) => [v, k]));
  const FLAG = { blind: 1, hard: 2, retry: 4, site: 8, dermoscopy: 16, helpReversed: 32, advanced: 64, context: 128, limited: 256 };
  const b36 = n => n.toString(36), num = s => parseInt(s, 36);
  const utcDay = at => new Date(at).toISOString().slice(0, 10);
  const idOf = (style, e, token) => style === "e" ? [e.source, e.caseId, e.kind, token].join(":") : ["v2", e.source, e.caseId, V2_KIND[e.kind], token].join(":");
  const tokenOf = (style, e) => { const head = idOf(style, e, ""); return e.id.startsWith(head) && !e.id.slice(head.length).includes(":") ? e.id.slice(head.length) : null; };

  function dictionary(list = []) {
    const at = new Map(list.map((v, i) => [v, i]));
    return { list, ref(v) { if (!at.has(v)) { at.set(v, list.length); list.push(v); } return b36(at.get(v)); } };
  }
  const answer = (x, dict) => x ? OUT[x.outcome] + (x.pick ? dict.ref(x.pick) : "") : "";
  const readAnswer = (s, dict) => s ? { outcome: OUT_OF[s[0]], pick: s.length > 1 ? dict[num(s.slice(1))] : null } : null;

  function toRow(e, prev, dict) {
    const style = tokenOf("e", e) !== null ? "e" : tokenOf("v", e) !== null ? "v" : null;
    if (!style) return null;
    const token = tokenOf(style, e), shared = prev && prev.token === token && prev.caseId === e.caseId;
    const offset = calendar.diffDays(utcDay(e.at), e.day);
    const head = KIND[e.kind] + style + b36(model.SOURCES.indexOf(e.source)) + (e.synthetic ? "s" : "") + (e.origin ? "o" + model.ORIGINS.indexOf(e.origin) : "");
    const row = [head, shared ? "" : dict.ref(e.caseId), shared ? b36(e.at - prev.at) : b36(e.at), offset ? String(offset) : "", shared ? "" : token || "!"]; // reveals from learning-history.js have an empty token
    if (e.kind === "impression") row.push(answer(e.first, dict));
    if (e.kind === "attempt") {
      const flags = (e.blind ? FLAG.blind : 0) + (e.hard ? FLAG.hard : 0) + (e.retry ? FLAG.retry : 0) + (e.help.includes("site") ? FLAG.site : 0) + (e.help.includes("dermoscopy") ? FLAG.dermoscopy : 0) + (e.help[0] === "dermoscopy" && e.help.length > 1 ? FLAG.helpReversed : 0) + (e.level === "advanced" ? FLAG.advanced : 0) + (e.help.includes("context") ? FLAG.context : 0) + (e.limited ? FLAG.limited : 0);
      row.push(answer(e, dict), answer(e.first, dict), e.confidenceRaw ? dict.ref(e.confidenceRaw.scale + "=" + e.confidenceRaw.value) : "", flags ? b36(flags) : "", e.reasons.map(r => b36(integrity.REASONS.indexOf(r))).join("."), e.seconds ? b36(e.seconds) : "",
        e.chosen ? e.chosen.basis[0] + (e.chosen.basis === "position" ? e.chosen.value : dict.ref(e.chosen.value)) : "", answer(e.detail, dict));
      while (row[row.length - 1] === "") row.pop();
    }
    return row.join(",");
  }
  function fromRow(text, prev, dict) {
    const f = text.split(","), head = f[0], shared = f[4] === undefined || f[4] === "";
    if (shared && !prev) throw new Error("row");
    const caseId = shared ? prev.caseId : dict[num(f[1])], at = shared ? prev.at + num(f[2]) : num(f[2]), token = shared ? prev.token : f[4] === "!" ? "" : f[4];
    const e = { kind: KIND_OF[head[0]], caseId, source: model.SOURCES[num(head[2])], at, day: calendar.addDays(utcDay(at), Number(f[3] || 0)) };
    e.id = idOf(head[1], e, token);
    const rest = head.slice(3);
    if (rest.startsWith("s")) e.synthetic = true;
    const origin = rest.indexOf("o"); if (origin >= 0) e.origin = model.ORIGINS[Number(rest[origin + 1])];
    if (e.kind === "impression") e.first = readAnswer(f[5], dict);
    if (e.kind === "attempt") {
      Object.assign(e, readAnswer(f[5], dict)); e.first = readAnswer(f[6], dict);
      if (f[7]) { const [scale, value] = dict[num(f[7])].split("="); e.confidenceRaw = { value, scale }; }
      const flags = f[8] ? num(f[8]) : 0, on = k => Boolean(flags & FLAG[k]);
      e.blind = on("blind"); e.hard = on("hard"); e.retry = on("retry"); e.help = [on("site") && "site", on("dermoscopy") && "dermoscopy", on("context") && "context"].filter(Boolean); if (on("helpReversed")) e.help.reverse();
      if (on("advanced")) e.level = "advanced";
      if (on("limited")) e.limited = true;
      e.reasons = f[9] ? f[9].split(".").map(r => integrity.REASONS[num(r)]) : []; e.seconds = f[10] ? num(f[10]) : null;
      if (f[11]) { const basis = { c: "case", l: "label", p: "position" }[f[11][0]]; e.chosen = { basis, value: basis === "position" ? Number(f[11].slice(1)) : dict[num(f[11].slice(1))] }; }
      if (f[12]) e.detail = readAnswer(f[12], dict);
    }
    return { event: model.cleanEvent(e), token };
  }

  /* state -> object for JSON.stringify. Takes about a tenth of the plain form.
     An encoder remembers the rows it has already made, because every answer saves the whole state again. */
  function encoder() {
    let seen = [], marks = [], rows = [], after = [], plain = {}, dict = dictionary();
    const mark = e => (e.blind ? 1 : 0) + (e.hard ? 2 : 0) + (e.reasons ? e.reasons.length * 4 : 0); // the only fields that change after an answer was stored
    return state => {
      const list = state.events;
      let i = 0;
      while (i < seen.length && i < list.length && seen[i] === list[i] && marks[i] === mark(list[i])) i += 1;
      if (i < seen.length) {
        seen.length = marks.length = rows.length = after.length = i;
        for (const k of Object.keys(plain)) if (Number(k) >= i) delete plain[k];
        if (!i) dict = dictionary();
      }
      for (; i < list.length; i += 1) {
        const e = list[i], prev = i ? after[i - 1] : null;
        let row = null, back = null;
        try { row = toRow(e, prev, dict); back = row && fromRow(row, prev, dict.list); } catch { row = null; }
        const exact = row && back.event && JSON.stringify(back.event) === JSON.stringify(e);
        if (!exact) plain[i] = e;
        rows.push(exact ? row : ""); after.push(exact ? { token: back.token, caseId: e.caseId, at: e.at } : null); seen.push(e); marks.push(mark(e));
      }
      const { events, ...rest } = state;
      return Object.assign({}, rest, { pack: PACK, count: rows.length, dict: dict.list, log: rows.join(";"), plain });
    };
  }
  const encode = state => encoder()(state);
  /* Accepts packed and plain states. An unreadable row becomes an empty record, which model.clean() counts and reports. */
  function decode(raw) {
    if (!raw || typeof raw !== "object" || raw.pack === undefined) return raw;
    if (raw.pack !== PACK) return Object.assign({}, raw, { version: Number(raw.pack) > PACK ? Infinity : raw.version, events: null });
    if (typeof raw.log !== "string" || !Array.isArray(raw.dict)) return Object.assign({}, raw, { events: null });
    const { pack, count, dict, log, plain, ...rest } = raw, rows = count === 0 ? [] : log.split(";");
    let prev = null;
    rest.events = rows.map((row, i) => {
      if (row === "") { prev = null; return plain && plain[i] || {}; }
      try { const r = fromRow(row, prev, dict); if (!r.event) throw new Error("row"); prev = { token: r.token, caseId: r.event.caseId, at: r.event.at }; return r.event; } catch { const id = dict[num(row.split(",")[1])]; prev = null; return { caseId: id }; }
    });
    for (let i = rest.events.length; i < count; i += 1) rest.events.push({}); // rows that are missing altogether are reported too
    return rest;
  }
  return Object.freeze({ PACK, encoder, encode, decode });
});
