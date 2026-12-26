/* Turns an answer given in a production module into learning events. Prepared for a later integration; nothing calls it yet.
   The module hands over what it knows at the moment of the answer, so the chosen diagnosis does not get lost:
     focus     { caseId, token, final, choice, label, confidence, dermoscopy, blind, hint }   label = text of the chosen option
     training  { caseId, token, final, label, dermoscopy, blind }                              label = working diagnosis
     blick     { caseId, token, kind, final, first, finalPick, firstPick, confidence, additional, dermoscopy, blind }   picks = case ids
   Event ids equal the ids of learning-history.js, so a later import of that log finds the same answer instead of a second one.
   A choice that cannot be named reliably stays unnamed. */
(function (root, factory) {
  "use strict";
  if (typeof module === "object" && module.exports) module.exports = factory(require("./model"), require("./calendar"), require("./confidence"), require("../data/taxonomy"));
  else (root.DLE = root.DLE || {}).adapter = factory(root.DLE.model, root.DLE.calendar, root.DLE.confidence, root.DLE.taxonomy);
})(typeof window !== "undefined" ? window : globalThis, function (model, calendar, confidence, taxonomy) {
  "use strict";
  const VERSION = 1;
  const MODULES = Object.freeze({ focus: "label", training: "label", blick: "case" });
  const isObject = v => Boolean(v) && typeof v === "object" && !Array.isArray(v);
  const clean = token => String(token || "").replace(/[^\w-]/g, "").slice(0, 80); // same rule as learning-history.js

  /* Names the choice only from evidence: a case id, or a label that the answer groups know. */
  function choice(module, value, ctx) {
    if (value === undefined || value === null || value === "" || value === "?") return { pick: null, chosen: null };
    if (MODULES[module] === "case") {
      if (!model.validCase(value)) return { pick: null, chosen: null };
      return { pick: ctx.groupOfCase(value) || null, chosen: { basis: "case", value } };
    }
    if (typeof value !== "string" || value.length > 200) return { pick: null, chosen: null };
    const slug = taxonomy.slug(value);
    return { pick: taxonomy.groupOf(value), chosen: slug ? { basis: "label", value: slug } : null };
  }
  function convert(module, input, ctx) {
    if (!Object.prototype.hasOwnProperty.call(MODULES, module)) return { ok: false, error: "module" };
    if (!isObject(input) || !model.validCase(input.caseId) || !ctx.knownCase(input.caseId)) return { ok: false, error: "case" };
    const kind = input.kind || "attempt", token = clean(input.token), at = Number.isFinite(input.at) ? input.at : ctx.now;
    if (!token && kind !== "answer") return { ok: false, error: "token" }; // expose() writes one reveal per case and module, without a token
    if (kind !== "attempt" && kind !== "impression" && kind !== "answer") return { ok: false, error: "kind" };
    const base = (k, name) => ({ id: ["v2", module, input.caseId, name, token].join(":"), kind: k, caseId: input.caseId, source: module, at, day: calendar.dayKey(at, ctx), origin: "adapter" });
    const first = model.OUTCOMES.includes(input.first) ? { outcome: input.first, pick: choice(module, input.firstPick, ctx).pick } : null;
    let event;
    if (kind === "answer") event = base("reveal", "answer");
    else if (kind === "impression") event = Object.assign(base("impression", "impression"), { first });
    else {
      const final = choice(module, MODULES[module] === "case" ? input.finalPick : input.label, ctx), level = confidence.fromHistory(module, input.confidence);
      const position = Number.isInteger(input.choice) ? { basis: "position", value: input.choice } : null;
      const reasons = [input.blind !== true && "reported_not_blind", input.hint && "hint"].filter(Boolean);
      event = Object.assign(base("attempt", "attempt"), {
        outcome: input.final, pick: final.pick, chosen: final.chosen || position, first,
        confidenceRaw: level.level ? { value: level.raw, scale: level.scale } : null, blind: !reasons.length, reasons,
        help: [input.additional && "site", input.dermoscopy && "dermoscopy"].filter(Boolean)
      });
    }
    const event2 = model.cleanEvent(event);
    if (!event2) return { ok: false, error: "record" };
    return { ok: true, events: [event2] };
  }
  /* For the integration: wraps append() of learning-history.js. Production behaviour and result stay the same;
     a fault in the learning engine can never break the module. extra(entry) may add the label of the chosen option. */
  function connect(history, onEvent, extra = () => ({})) {
    const wrapped = Object.assign({}, history, {
      expose: (caseId, source) => wrapped.append({ kind: "answer", caseId, source }), // same call as inside learning-history.js
      append(entry) {
        const stored = history.append(entry);
        try { if (stored && MODULES[entry.source] && ["attempt", "impression", "answer"].includes(entry.kind)) onEvent(entry.source, Object.assign({}, entry, { token: stored.token, at: stored.at, blind: stored.blind, hint: stored.hint }, extra(entry))); } catch { /* the module goes on */ }
        return stored;
      }
    });
    return wrapped;
  }
  return Object.freeze({ VERSION, MODULES, choice, convert, connect });
});
