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
const data = loadCaseData();
const batch = data.cases.filter(item => item.id.startsWith("case-d20261224-"));

test("the 28 diversity cases match their licensed sources and stored image bytes", () => {
  const ledger = loadLedger();
  const status = new Map(buildPublicStatus().assets.map(item => [item.id, item.status]));
  const sources = new Set();
  assert.equal(batch.length, 28);
  assert.doesNotThrow(() => validateCaseData(data));
  assert.doesNotThrow(() => validateLedger(ledger, data));
  for (const item of batch) {
    const row = ledger.candidates.find(entry => entry.caseId === item.id);
    assert.equal(row.status, "accepted");
    assert.equal(status.get(item.id), "review required");
    assert.equal(item.clinicalReview, null);
    for (const image of item.images) {
      assert.ok(!sources.has(image.sourceUrl), image.sourceUrl); sources.add(image.sourceUrl);
      assert.equal(image.license, "CC BY 4.0");
      assert.ok(Math.min(image.dimensions.width, image.dimensions.height) >= 400, image.id);
      const bytes = fs.readFileSync(path.join(root, image.src));
      assert.equal(bytes.includes(Buffer.from("Exif\0")), false, `${image.id} keeps metadata`);
      const hash = createHash("sha256").update(bytes).digest("hex");
      assert.ok(image.modificationsNotes.includes(hash), image.id);
      assert.ok(row.extraction.some(entry => entry.asset === image.src && entry.assetSha256 === hash));
    }
  }
  assert.equal(sources.size, 40);
});

test("cases without a tissue result say so and are never upgraded", () => {
  const untested = batch.filter(item => item.diagnosticGroundTruth.confirmationMethod !== "histopathology");
  assert.equal(untested.length, 8);
  for (const item of untested) {
    assert.equal(item.diagnosticGroundTruth.histopathologySource, undefined);
    assert.match(item.diagnosticGroundTruth.confidenceNote, /not tissue confirmed/);
    assert.equal(item.valueGate.criteria.includes("histopath_confirmed_pair"), false);
    const comparison = data.comparisons.find(row => row.id === item.compareWith[0]);
    assert.match(comparison.limits, /only one of the two cases/);
  }
});

test("each comparison sets one malignant case against one benign case", () => {
  const teaching = new Map(data.teachingDiagnoses.map(item => [item.id, item.pole]));
  const comparisons = data.comparisons.filter(row => row.id.startsWith("cmp-d20261224-"));
  assert.equal(comparisons.length, 14);
  for (const row of comparisons) {
    const [a, b] = [row.caseIdA, row.caseIdB].map(id => batch.find(item => item.id === id));
    assert.notEqual(teaching.get(a.diseaseId), "benign", a.id);
    assert.equal(teaching.get(b.diseaseId), "benign", b.id);
  }
  const darker = batch.filter(item => /type (?:IV|V|VI)\./.test(item.patientContext.presentationNotes || ""));
  assert.equal(darker.length, 6);
});

test("the diversity cases read completely in English, Turkish and German", () => {
  const context = { window: { DOCUTIS_LOCALE: { refresh() {} } } };
  for (const name of ["case-prose-locale.js", "how-to-think-data.js", "german-locale.js", "german-case-locale.js"]) {
    vm.runInNewContext(fs.readFileSync(path.join(root, name), "utf8"), context);
  }
  const tr = context.window.DOCUTIS_CASE_PROSE_LOCALE;
  const de = context.window.DOCUTIS_GERMAN_LOCALE;
  const notes = context.window.DOCUTIS_HOW_TO_THINK;
  for (const item of batch) {
    const comparison = data.comparisons.find(row => row.id === item.compareWith[0]);
    const pair = item.pairedModality || {};
    const prose = [item.title, item.diagnosisLabel, item.diagnosticGroundTruth.confirmationNotes, item.diagnosticGroundTruth.confidenceNote,
      item.clinicalAction, item.modalityIntegration, item.patientContext.presentationNotes, ...item.observations.map(x => x.text),
      ...item.interpretations.map(x => x.text), ...item.differentials.flatMap(x => [x.diagnosis, x.teachingDistinction, ...x.supportingFeatures, ...x.contradictingFeatures]),
      ...item.teachingPoints.flatMap(x => [x.title, x.text]), pair.addedValue, pair.limits,
      ...comparison.sharedFeatures, ...comparison.favouringA, ...comparison.favouringB, comparison.commonTrap, comparison.limits].filter(Boolean);
    for (const text of prose) {
      assert.ok(tr[text], `Turkish missing ${item.id}: ${text}`);
      assert.ok(de[text], `German missing ${item.id}: ${text}`);
    }
    for (const lang of ["en", "tr", "de"]) {
      const words = notes[item.id][lang].trim().split(/\s+/u).length;
      assert.ok(words >= 80 && words <= 150, `${item.id} ${lang}: ${words}`);
    }
    assert.equal(de[notes[item.id].en], notes[item.id].de);
  }
});

test("case 12 names only what its source supports and stays out of scored exercises", () => {
  const item = batch.find(entry => entry.id === "case-d20261224-12");
  assert.equal(item.diagnosisLabel, "Benign vascular lesion");
  assert.equal(item.diagnosticGroundTruth.confirmedDiagnosis, "Benign vascular lesion");
  assert.match(item.diagnosticGroundTruth.confirmationNotes, /specific type is not named and no histopathology is recorded/);
  assert.equal(item.reviewStatus, "clinician review required");
  const partner = batch.find(entry => entry.id === "case-d20261224-11");
  const comparison = data.comparisons.find(row => row.id === item.compareWith[0]);
  assert.doesNotMatch(JSON.stringify([item, partner, comparison]), /cherry|angioma/i);
  assert.equal(item.scoredExercise, false);
  assert.ok(item.scoredExerciseNote);
  assert.equal(data.cases.filter(entry => entry.scoredExercise === false).map(entry => entry.id).join(), item.id);
  assert.equal(data.teachingDiagnoses.find(entry => entry.id === item.diseaseId).broadCategory, true);
  assert.doesNotMatch(fs.readFileSync(path.join(root, "blick-pool.js"), "utf8"), /case-d20261224-12/);
  const index = fs.readFileSync(path.join(root, "case-index.js"), "utf8").split("\n").find(line => line.startsWith('{"id":"case-d20261224-12"'));
  assert.match(index, /"scoredExercise":false/);
  // The separate Commons case with its own caption keeps its recorded diagnosis.
  assert.equal(data.cases.find(entry => entry.id === "case-g21-05").diagnosisLabel, "Cherry angioma");
});
