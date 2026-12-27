"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const { load } = require("../dermoscopy-engine/audit-cases.js");
const w = load(), engine = w.DOCUTIS_DERMOSCOPY_ENGINE, KB = w.DOCUTIS_DERMO_KB, C = w.DOCUTIS_DERMO_COMPARISONS, Q = w.DOCUTIS_DERMO_QUESTIONS, F = w.DOCUTIS_DERMO_FEEDBACK, PILOT = w.DOCUTIS_DERMO_PILOT, P = w.DOCUTIS_DERMO_PATHWAYS;
const LANGS = ["en", "tr", "de"];

// Collects every { en, tr, de } object below a value.
function texts(value, trail = "", out = []) {
  if (!value || typeof value !== "object") return out;
  if (LANGS.some(l => typeof value[l] === "string")) { out.push([trail, value]); return out; }
  for (const [key, item] of Object.entries(value)) texts(item, trail + "/" + (item && item.id ? item.id : key), out);
  return out;
}
const all = texts({ KB: { s: KB.structures, f: KB.FAMILIES, l: KB.LOCATIONS, w: KB.WHERE, d: KB.DIAGNOSES, x: KB.disclaimer }, C: C.comparisons, Q: { q: Q.questions, s: Q.SCREENS, t: Q.STATES }, F: { m: F.MESSAGES, l: F.LIMITS }, P: P.PATHWAYS, PILOT: { c: PILOT.cases, n: PILOT.NOT_ASSESSABLE, m: PILOT.MISSING, r: PILOT.REVIEW } });

test("all teaching text exists in English, Turkish and German", () => {
  assert.ok(all.length > 1000);
  for (const [trail, row] of all) for (const l of LANGS) assert.ok(typeof row[l] === "string" && row[l].trim().length > 0, trail + " " + l);
});

test("sentences are translated, not copied", () => {
  for (const [trail, row] of all) if (row.en.split(" ").length > 4) {
    assert.notEqual(row.en, row.tr, trail); assert.notEqual(row.en, row.de, trail); assert.notEqual(row.tr, row.de, trail);
  }
});

test("no language leaks into another", () => {
  const english = /(?<!\p{L})(the|and|with|lesion|vessels|which)(?!\p{L})/iu, turkish = /[ğışİ]/, umlautSharp = /ß|(?<!\p{L})(und|oder|nicht|eine)(?!\p{L})/u;
  for (const [trail, row] of all) {
    if (row.tr.split(" ").length > 3) { assert.doesNotMatch(row.tr, english, trail); assert.doesNotMatch(row.tr, umlautSharp, trail); }
    if (row.de.split(" ").length > 3) { assert.doesNotMatch(row.de.replace(/fat fingers|Chaos and Clues/g, ""), english, trail); assert.doesNotMatch(row.de, turkish, trail); }
    assert.doesNotMatch(row.en, turkish, trail);
  }
});

test("sentences end properly and carry no markup or stray spaces", () => {
  for (const [trail, row] of all) for (const l of LANGS) {
    assert.equal(row[l], row[l].trim(), trail);
    assert.doesNotMatch(row[l], /  |<[a-z]|undefined|TODO|—/, trail + " " + l);
    if (/[.?]$/.test(row.en)) assert.match(row[l], /[.?]$/, trail + " " + l);
  }
});

test("the knowledge base holds at least sixty complete structures", () => {
  assert.ok(KB.structures.length >= 60);
  for (const row of KB.structures) {
    for (const field of ["name", "definition", "recognition", "commonMistake", "limitation", "descriptiveTerm", "traditionalTerm"]) assert.ok(row[field].en, row.id + " " + field);
    for (const field of ["whereToLook", "anatomicalLocations", "similarStructures", "associatedDiagnoses", "referenceIds"]) assert.ok(row[field].length > 0, row.id + " " + field);
    for (const id of [...row.similarStructures, ...row.composedOf, ...row.overlapsWith, ...(row.variantOf ? [row.variantOf] : [])]) assert.ok(KB.get(id) && id !== row.id, row.id + " " + id);
    assert.ok(row.distinguishingFeature || C.forStructure(row.id).length, row.id + " has no distinguishing feature");
  }
});

test("names are unique in every language, so synonyms are not counted twice", () => {
  for (const l of LANGS) assert.equal(new Set(KB.structures.map(row => row.name[l].toLowerCase())).size, KB.structures.length, l);
  for (const row of KB.notSeparate) assert.ok(KB.get(row.handledBy), row.term);
});

test("twenty to thirty comparisons are complete", () => {
  assert.ok(C.comparisons.length >= 20 && C.comparisons.length <= 30);
  assert.equal(C.get("glomerular-vessels", "dotted-vessels"), C.get("dotted-vessels", "glomerular-vessels"));
  for (const row of C.comparisons) assert.ok(row.relevantDiagnoses.length > 0, row.id);
});

test("canonical pattern ids stay compatible with pattern-data.js", () => {
  const patterns = new Map(w.DOCUTIS_PATTERNS.patterns.map(row => [row.id, row]));
  for (const row of KB.structures.filter(item => item.canonicalId)) {
    const original = patterns.get(row.canonicalId);
    assert.ok(original, row.id);
    assert.equal(row.id, row.canonicalId);
    // The existing names must stay findable in the new layer.
    for (const [l, term] of [["en", original.displayName], ["de", original.displayNameDe]]) if (term) {
      const names = [row.name[l], row.traditionalTerm[l], ...row.synonyms].map(x => x.toLowerCase().replace(/-|s$/g, ""));
      assert.ok(names.some(name => name === term.toLowerCase().replace(/-|s$/g, "")) || engine.getStructure(term, l), row.id + ": " + term);
    }
  }
  const dermoscopic = w.DOCUTIS_PATTERNS.patterns.filter(row => row.category === "dermoscopic-structure");
  for (const row of dermoscopic) assert.ok(KB.byCanonical(row.id) || KB.canonicalNotCovered[row.id], row.id + " is neither covered nor explained");
});

test("content calls follow the requested language and fall back to English", () => {
  assert.equal(engine.getStructure("pseudopods", "tr").name, "Psödopodlar");
  assert.equal(engine.getStructure("pseudopods", "fr").language, "en");
  assert.equal(engine.getComparison("milia-like-cysts", "comedo-like-openings", "de").language, "de");
  assert.equal(engine.getStructure("nothing"), null);
  assert.equal(engine.getComparison("pseudopods", "rosettes"), null);
  assert.equal(engine.getNextQuestion(engine.createSession({ language: "tr" })).text, "Görüntü değerlendirme için yeterli mi?");
});

test("switching the language changes text only", () => {
  const s = engine.createSession({ anatomicalSite: "Back" });
  const ids = l => { const q = engine.getNextQuestion(s, l); return [q.id, ...q.options.map(o => o.id)]; };
  assert.deepEqual(ids("en"), ids("tr")); assert.deepEqual(ids("en"), ids("de"));
});
