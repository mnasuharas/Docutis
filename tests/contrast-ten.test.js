"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const { createHash } = require("node:crypto");
const { loadCaseData, validateCaseData } = require("../scripts/case");
const { loadLedger, validateLedger } = require("../scripts/acquisition");
const { buildPublicStatus } = require("../scripts/review-governance");
const root = path.join(__dirname, "..");

// Check the independent source linkage and the transformed bytes, not just the item count.
test("ten contrast cases have unique licensed lesion pairs and matching local provenance", () => {
  const data = loadCaseData();
  const cases = data.cases.filter(item => item.id.startsWith("case-x20261203-"));
  const ledger = loadLedger();
  assert.equal(cases.length, 10);
  assert.doesNotThrow(() => validateCaseData(data));
  assert.doesNotThrow(() => validateLedger(ledger, data));
  const lesions = new Set();
  const sources = new Set();
  const status = new Map(buildPublicStatus().assets.map(item => [item.id, item.status]));
  for (const item of cases) {
    const row = ledger.candidates.find(entry => entry.caseId === item.id);
    assert.equal(row.status, "accepted");
    const lesion = row.reason.match(/IL_\d+/)[0];
    assert.ok(!lesions.has(lesion)); lesions.add(lesion);
    assert.equal(item.diagnosticGroundTruth.confirmationMethod, "histopathology");
    assert.equal(item.diagnosticGroundTruth.histopathologySource, "dataset_metadata");
    assert.equal(status.get(item.id), "review required");
    assert.equal(item.clinicalReview, null);
    assert.deepEqual(Array.from(item.images, image => image.type), ["clinical", "dermoscopy"]);
    assert.equal(item.compareWith.length, 1);
    for (const image of item.images) {
      assert.ok(!sources.has(image.sourceUrl)); sources.add(image.sourceUrl);
      assert.equal(image.license, "CC BY 4.0");
      assert.equal(image.patientIdentifiable, false);
      assert.ok(Math.min(image.dimensions.width, image.dimensions.height) >= 500, image.id);
      const p = path.join(root, image.src);
      assert.ok(fs.existsSync(p), p);
      const hash = createHash("sha256").update(fs.readFileSync(p)).digest("hex");
      assert.ok(image.modificationsNotes.includes(hash), image.id);
      assert.ok(row.extraction.some(entry => entry.asset === image.src && entry.assetSha256 === hash));
    }
  }
  assert.equal(lesions.size, 10);
  assert.equal(sources.size, 20);
});

test("all ten case explanations and post-reveal reasoning notes are available in Turkish and German", () => {
  const context = { window: { DOCUTIS_LOCALE: { refresh() {} } } };
  for (const name of ["case-prose-locale.js", "how-to-think-data.js", "german-locale.js", "german-case-locale.js"]) {
    vm.runInNewContext(fs.readFileSync(path.join(root, name), "utf8"), context);
  }
  const tr = context.window.DOCUTIS_CASE_PROSE_LOCALE;
  const de = context.window.DOCUTIS_GERMAN_LOCALE;
  const notes = context.window.DOCUTIS_HOW_TO_THINK;
  for (const item of loadCaseData().cases.filter(item => item.id.startsWith("case-x20261203-"))) {
    const prose = [item.title, item.diagnosisLabel, item.patientContext.anatomicalSite,
      item.diagnosticGroundTruth.confirmationNotes, item.diagnosticGroundTruth.confidenceNote,
      item.clinicalAction, item.modalityIntegration, ...item.observations.map(x => x.text),
      ...item.interpretations.map(x => x.text), ...item.images.flatMap(x => [x.alt, x.caption]),
      ...item.differentials.flatMap(x => [x.diagnosis, x.teachingDistinction, ...x.supportingFeatures]),
      ...item.teachingPoints.flatMap(x => [x.title, x.text]),
      ...["clinicalObservation", "dermoscopicObservation", "addedValue", "reasoningImpact", "limits", "informationGainNote"].map(key => item.pairedModality[key])];
    for (const text of prose) {
      assert.ok(tr[text], `Turkish missing ${item.id}: ${text}`);
      assert.ok(de[text], `German missing ${item.id}: ${text}`);
    }
    const note = notes[item.id];
    for (const lang of ["en", "tr", "de"]) {
      const words = note[lang].trim().split(/\s+/u).length;
      assert.ok(words >= 80 && words <= 150, `${item.id} ${lang}: ${words}`);
    }
    assert.equal(de[note.en], note.de);
  }
});
