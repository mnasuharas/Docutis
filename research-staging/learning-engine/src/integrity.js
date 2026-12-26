/* Blind assessment rules. Follows learning-history.js (Phase 2.2.1) and adds linked lesions and unknown history.
   Every rule can only remove the blind flag, never grant it back. */
(function (root, factory) {
  "use strict";
  if (typeof module === "object" && module.exports) module.exports = factory();
  else (root.DLE = root.DLE || {}).integrity = factory();
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";
  const KINDS = Object.freeze(["image", "hint", "impression", "attempt", "reveal"]);
  const REASONS = Object.freeze(["revealed", "revealed_elsewhere", "revealed_linked", "hint", "targeted_queue", "repeat", "repeat_linked", "unknown_history", "reported_not_blind", "storage"]);

  function lesionIndex(links) {
    const map = new Map();
    for (const link of links || []) if (link.verified === true) for (const id of link.caseIds) map.set(id, link.lesionId);
    return id => map.get(id) || id;
  }

  /* state: { events, prior, historyBasis }, context: { targeted, storageOk, source, reported } */
  function assess(caseId, state, context = {}, lesionOf = id => id) {
    const reasons = new Set();
    const lesion = lesionOf(caseId);
    for (const event of state.events || []) {
      if (lesionOf(event.caseId) !== lesion) continue;
      const same = event.caseId === caseId;
      if (event.kind === "reveal") reasons.add(!same ? "revealed_linked" : event.source !== (context.source || "engine") ? "revealed_elsewhere" : "revealed");
      if (event.kind === "hint") reasons.add("hint");
      if (event.kind === "attempt") reasons.add(same ? "repeat" : "repeat_linked");
      // An image alone, or a first impression without feedback, does not reveal the diagnosis.
    }
    if ((state.prior || []).some(id => lesionOf(id) === lesion)) reasons.add("unknown_history");
    if (!["none_declared", "imported", "demo"].includes(state.historyBasis)) reasons.add("unknown_history");
    if (context.targeted) reasons.add("targeted_queue");
    if (context.reported === false) reasons.add("reported_not_blind");
    if (context.storageOk === false) reasons.add("storage");
    return { blind: reasons.size === 0, reasons: REASONS.filter(r => reasons.has(r)) };
  }
  return Object.freeze({ KINDS, REASONS, lesionIndex, assess });
});
