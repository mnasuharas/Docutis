/* One documented mapping from the confidence scales that exist in Docutis to three ordinal levels.
   Missing or unknown values stay "unavailable". They are never read as low confidence. */
(function (root, factory) {
  "use strict";
  if (typeof module === "object" && module.exports) module.exports = factory();
  else (root.DLE = root.DLE || {}).confidence = factory();
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";
  const LEVELS = Object.freeze(["low", "medium", "high"]);
  const SCALES = Object.freeze({
    "engine-3": { low: "low", medium: "medium", high: "high" },
    "focus-3": { low: "low", mid: "medium", high: "high" },       // focus-app.js
    "blick-3": { 1: "low", 2: "medium", 3: "high" },              // blick.js
    "insitu-2": { unsure: "low", sure: "high" }                   // insitu-engine.js; two steps, no middle
  });
  const bySource = { focus: "focus-3", blick: "blick-3", training: "focus-3" };
  const has = (o, k) => Object.prototype.hasOwnProperty.call(o, k);

  function normalize(raw, scale) {
    if (raw === null || raw === undefined || raw === "") return { level: null, raw: null, scale: null };
    const key = String(raw);
    const names = has(SCALES, scale || "") ? [scale] : ["engine-3", "focus-3", "blick-3"];
    for (const name of names) if (has(SCALES[name], key)) return { level: SCALES[name][key], raw: key, scale: name };
    return { level: null, raw: null, scale: null };
  }
  const fromHistory = (source, raw) => {
    const direct = normalize(raw, bySource[source]);
    return direct.level ? direct : normalize(raw); // learning-v2 accepts all three spellings from any source.
  };
  /* The six requested categories. "insufficient" answers are neither correct nor incorrect and stay separate. */
  function category(outcome, level) {
    if (outcome === "insufficient") return "insufficient";
    if (outcome !== "correct" && outcome !== "incorrect") return null;
    if (!level) return "unavailable";
    if (level === "medium") return "medium";
    return outcome + "_" + level;
  }
  const CATEGORIES = Object.freeze(["correct_high", "correct_low", "incorrect_high", "incorrect_low", "medium", "unavailable"]);
  return Object.freeze({ LEVELS, SCALES, CATEGORIES, normalize, fromHistory, category });
});
