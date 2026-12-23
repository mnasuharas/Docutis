"use strict";
// Regression guard for the three-language leakage sweep (2026-12-05). The heuristic lives in scripts/language-leak-scan.js.
// It covers the areas the sweep fixed: German mode used to show English coding notes, ICD-10 WHO labels, profile terms and
// referral lines, and the review-scope line mixed English section names into German text.
const test = require("node:test");
const assert = require("node:assert/strict");
const scanner = require("../scripts/language-leak-scan.js");

test("the heuristic flags German in Turkish and English text, English in Turkish and German text, and Turkish in German and English text", () => {
  assert.ok(scanner.leak("Eine breite übergeordnete Kategorie und kein spezifischer Code.", "tr")?.includes("de"));
  assert.ok(scanner.leak("Eine breite übergeordnete Kategorie und kein spezifischer Code.", "en")?.includes("de"));
  assert.ok(scanner.leak("Document the dominant cutaneous and ocular phenotypes; do not code it as acne.", "de")?.includes("en"));
  assert.ok(scanner.leak("Document the dominant cutaneous and ocular phenotypes; do not code it as acne.", "tr")?.includes("en"));
  assert.ok(scanner.leak("Baskın kutanöz ve oküler fenotipleri belgeleyin; akne olarak kodlamayın.", "de")?.includes("tr"));
  assert.ok(scanner.leak("Baskın kutanöz ve oküler fenotipleri belgeleyin; akne olarak kodlamayın.", "en")?.includes("tr"));
});

test("the heuristic allows Latin names, ICD labels, in situ terms, product names and official German titles", () => {
  assert.equal(scanner.leak("Melanoma in situ", "de"), null);
  assert.equal(scanner.leak("In-situ-Bilder als in situ eingeordnet", "de"), null);
  assert.equal(scanner.leak("Flaches braunes Pigment in parallelen Linien an der Sohle.", "de"), null);
  assert.equal(scanner.leak("Actikerall 5 mg/g + 100 mg/g Lösung zur Anwendung auf der Haut — Fachinformation", "en"), null);
  assert.equal(scanner.leak("S3-Leitlinie Aktinische Keratose und Plattenepithelkarzinom der Haut (Langfassung)", "tr"), null);
  assert.equal(scanner.leak("Kaynak metin melanom der", "tr"), null);
});

test("every Turkish coding, profile and referral string also has a German entry and no dictionary string leaks into another language", () => {
  const report = scanner.scan();
  const show = rows => rows.slice(0, 5).map(row => row.map(part => String(part).slice(0, 80)).join(" | "));
  for (const [direction, rows] of Object.entries(report)) assert.deepEqual(show(rows), [], `${direction}: ${rows.length} flagged`);
});

test("the German review-scope line names every section in German once the reference dictionary is loaded", () => {
  const window = scanner.load(["german-locale.js", "german-case-locale.js", "german-reference-locale.js"]);
  const line = window.DOCUTIS_GERMAN_FORMAT("Scope: overview, clinical-presentation, diagnostics, differential-diagnosis, follow-up, referral, patient-safety, coding. Content integrity ID: sha256-v1:abc.");
  assert.equal(line, "Prüfumfang: Überblick, Klinisches Bild, Diagnostik, Differenzialdiagnose, Nachsorge, Überweisung, Patientensicherheit, Kodierung. Prüf-ID der Inhaltsversion: sha256-v1:abc.");
});

test("German coding rows keep codes, doses and numbers exactly as the English source", () => {
  const window = scanner.load(["german-locale.js", "german-case-locale.js", "german-reference-locale.js", "coding-locale.js", "profile-locale.js", "remainder-locale.js"]);
  const german = { ...window.DOCUTIS_GERMAN_LOCALE, ...window.DOCUTIS_GERMAN_REFERENCE };
  const numbers = text => (String(text).match(/\b[A-Z]\d{2}(?:\.\d+)?(?:-|\._)?|\b\d+(?:[.,]\d+)?(?:\/\d)?/g) || []).map(item => item.replace(",", "."));
  for (const name of scanner.TR_DICTIONARIES) {
    for (const source of Object.keys(window[name])) {
      if (!Object.hasOwn(german, source) || scanner.sameInGerman(source)) continue;
      const missing = numbers(source).filter(item => !numbers(german[source]).includes(item));
      assert.deepEqual(missing, [], `${name}: ${source.slice(0, 80)}`);
    }
  }
});
