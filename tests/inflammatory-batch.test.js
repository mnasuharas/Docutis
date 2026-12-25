"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const { createHash } = require("node:crypto");
const { loadCaseData, loadDiseaseData, validateCaseData } = require("../scripts/case");
const { loadLedger, validateLedger } = require("../scripts/acquisition");
const { validateValueGates } = require("../scripts/value-gate");
const { buildPublicStatus } = require("../scripts/review-governance");
const root = path.join(__dirname, "..");
const data = loadCaseData();
const batch = data.cases.filter(item => item.id.startsWith("case-i20261224-"));
const copy = value => JSON.parse(JSON.stringify(value));

test("the 20 inflammatory and infectious cases match their licensed articles and stored image bytes", () => {
  const ledger = loadLedger();
  const status = new Map(buildPublicStatus().assets.map(item => [item.id, item.status]));
  assert.equal(batch.length, 20);
  assert.doesNotThrow(() => validateCaseData(data));
  assert.doesNotThrow(() => validateLedger(ledger, data));
  let images = 0;
  for (const item of batch) {
    const row = ledger.candidates.find(entry => entry.caseId === item.id);
    assert.equal(row.status, "accepted");
    assert.equal(status.get(item.id), "review required");
    assert.equal(item.clinicalReview, null);
    for (const image of item.images) {
      images += 1;
      assert.match(image.sourceUrl, /^https:\/\/doi\.org\/10\./);
      assert.equal(image.license, "CC BY 4.0");
      assert.match(image.consentBasis, /consent/);
      assert.ok(Math.min(image.dimensions.width, image.dimensions.height) >= 350, image.id);
      const bytes = fs.readFileSync(path.join(root, image.src));
      assert.equal(bytes.includes(Buffer.from("Exif\0")), false, `${image.id} keeps metadata`);
      const hash = createHash("sha256").update(bytes).digest("hex");
      assert.ok(image.modificationsNotes.includes(hash), image.id);
      assert.ok(row.extraction.some(entry => entry.asset === image.src && entry.assetSha256 === hash));
    }
  }
  assert.equal(images, 31);
});

test("each case names its kind of evidence and none claims tissue it does not have", () => {
  const count = method => batch.filter(item => item.diagnosticGroundTruth.confirmationMethod === method).length;
  assert.deepEqual([count("histopathology"), count("laboratory_test"), count("clinical_diagnosis")], [8, 6, 6]);
  for (const item of batch) {
    const truth = item.diagnosticGroundTruth;
    assert.equal(Boolean(truth.histopathologySource), truth.confirmationMethod === "histopathology", item.id);
    if (truth.confirmationMethod === "laboratory_test") assert.match(truth.confirmationNotes, /microscopy|PCR|blood tests|photopatch/, item.id);
  }
});

test("each comparison sets one infection against one inflammatory case", () => {
  const diseases = loadDiseaseData().diseases;
  const group = item => (data.teachingDiagnoses.find(entry => entry.id === item.diseaseId) || {}).mimicGroup
    || (diseases.find(entry => entry.id === item.diseaseId).category === "infectious-infestation" ? "infectious" : "inflammatory");
  const comparisons = data.comparisons.filter(row => row.id.startsWith("cmp-i20261224-"));
  assert.equal(comparisons.length, 10);
  for (const row of comparisons) {
    assert.equal(group(batch.find(item => item.id === row.caseIdA)), "infectious", row.id);
    assert.equal(group(batch.find(item => item.id === row.caseIdB)), "inflammatory", row.id);
  }
});

test("the infection versus inflammation gate rejects a comparison inside one group", () => {
  const broken = copy(data);
  const row = broken.comparisons.find(entry => entry.id === "cmp-i20261224-01");
  row.caseIdB = "case-i20261224-03";
  assert.throws(() => validateValueGates(broken), /comparison must link an existing infectious and an existing inflammatory case/);
  const unnamed = copy(data);
  delete unnamed.teachingDiagnoses.find(entry => entry.id === "secondary-syphilis").mimicGroup;
  assert.throws(() => validateCaseData(unnamed), /mimicGroup/);
});

test("the batch reads completely in English, Turkish and German", () => {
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
    const prose = [item.title, item.diagnosisLabel, item.category, item.patientContext.anatomicalSite, item.diagnosticGroundTruth.confirmationNotes,
      item.diagnosticGroundTruth.confidenceNote, item.clinicalAction, item.modalityIntegration, ...item.observations.map(x => x.text),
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
