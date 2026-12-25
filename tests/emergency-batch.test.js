"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const { createHash } = require("node:crypto");
const { loadCaseData, loadDiseaseData, validateCaseData } = require("../scripts/case");
const { loadLedger, validateLedger } = require("../scripts/acquisition");
const { buildPublicStatus } = require("../scripts/review-governance");
const root = path.join(__dirname, "..");
const data = loadCaseData();
const copy = value => JSON.parse(JSON.stringify(value));
// Prefix, cases, comparisons, stored images, [histopathology, laboratory test, clinical diagnosis].
const batches = [
  ["e20261225", 17, 9, 17, [10, 3, 4]],
  ["p20261225", 13, 8, 16, [8, 2, 3]]
];
const casesOf = prefix => data.cases.filter(item => item.id.startsWith(`case-${prefix}-`));

test("each 25 December batch matches its licensed articles, consent statements and stored image bytes", () => {
  const ledger = loadLedger();
  const status = new Map(buildPublicStatus().assets.map(item => [item.id, item.status]));
  assert.doesNotThrow(() => validateCaseData(data));
  assert.doesNotThrow(() => validateLedger(ledger, data));
  for (const [prefix, cases, , images, methods] of batches) {
    const batch = casesOf(prefix);
    assert.equal(batch.length, cases, prefix);
    assert.equal(batch.flatMap(item => item.images).length, images, prefix);
    assert.deepEqual(["histopathology", "laboratory_test", "clinical_diagnosis"].map(method =>
      batch.filter(item => item.diagnosticGroundTruth.confirmationMethod === method).length), methods, prefix);
    for (const item of batch) {
      const row = ledger.candidates.find(entry => entry.caseId === item.id);
      assert.equal(row.status, "accepted");
      assert.equal(status.get(item.id), "review required");
      assert.equal(item.clinicalReview, null);
      assert.equal(Boolean(item.diagnosticGroundTruth.histopathologySource), item.diagnosticGroundTruth.confirmationMethod === "histopathology", item.id);
      for (const image of item.images) {
        assert.match(image.sourceUrl, /^https:\/\/doi\.org\/10\./);
        assert.match(image.license, /^(?:CC BY(?:-SA)? [34]\.0|CC0 1\.0)$/);
        assert.match(image.consentBasis, /consent/);
        assert.doesNotMatch(image.consentBasis, /waived/);
        assert.ok(Math.min(image.dimensions.width, image.dimensions.height) >= 350, image.id);
        const bytes = fs.readFileSync(path.join(root, image.src));
        assert.ok(bytes.length <= 250 * 1024, image.id);
        assert.equal(bytes.toString("latin1", 8, 12), "WEBP", image.id);
        assert.equal(/EXIF|XMP /.test(bytes.toString("latin1", 12, 64)), false, `${image.id} keeps metadata`);
        const hash = createHash("sha256").update(bytes).digest("hex");
        assert.ok(row.extraction.some(entry => entry.asset === image.src && entry.assetSha256 === hash), image.id);
      }
    }
  }
});

test("the pediatric and mucosal batch records a Fitzpatrick type only where its article states one", () => {
  const typed = casesOf("p20261225").filter(item => /^The source records Fitzpatrick skin type (?:IV|V|VI)\.$/.test(item.patientContext.presentationNotes || ""));
  assert.deepEqual(Array.from(typed, item => item.id.slice(-2)), ["02", "05", "06", "08", "10", "12"]);
});

test("a ledger row whose output size differs from the case note is rejected", () => {
  const ledger = copy(loadLedger());
  ledger.candidates.find(row => row.id === "cand-e20261225-01").extraction[0].outputDimensions[0] += 1;
  assert.throws(() => validateLedger(ledger, data), /notes do not reproduce/);
});

test("cases withdrawn over their consent wording leave no trace, and their partners are linked to retained cases", () => {
  const withdrawn = ["e20261225-11", "e20261225-12", "e20261225-13", "p20261225-01", "p20261225-04", "p20261225-15"];
  const status = fs.readFileSync(path.join(root, "review-status.json"), "utf8");
  const ledger = JSON.stringify(loadLedger());
  const licenses = fs.readFileSync(path.join(root, "THIRD_PARTY_LICENSES.md"), "utf8");
  for (const id of withdrawn) {
    const [batch, number] = id.split("-");
    const folder = batch[0] === "e" ? "batch-20261225-emergency" : "batch-20261225-pediatric-mucosal";
    for (const text of [JSON.stringify(data), status, ledger]) assert.equal(text.includes(`case-${id}`), false, id);
    assert.equal(licenses.includes(`${folder}/${number}-`), false, id);
    assert.equal(fs.readdirSync(path.join(root, "assets/media/cases", folder)).some(name => name.startsWith(`${number}-`)), false, id);
  }
  assert.doesNotMatch(JSON.stringify(casesOf("e20261225").concat(casesOf("p20261225"))), /does not mention images/);
  const partners = { "case-e20261225-14": "case-e20261225-01", "case-p20261225-02": "case-d20261224-14", "case-p20261225-03": "case-g27-04", "case-p20261225-16": "case-i20261224-01" };
  for (const [id, partner] of Object.entries(partners)) {
    const row = data.comparisons.find(entry => entry.id === data.cases.find(item => item.id === id).compareWith[0]);
    assert.deepEqual([row.caseIdA, row.caseIdB], [id, partner]);
  }
});

test("each comparison names its contrast honestly", () => {
  const diseases = loadDiseaseData().diseases;
  const group = item => (data.teachingDiagnoses.find(entry => entry.id === item.diseaseId) || {}).mimicGroup
    || ((diseases.find(entry => entry.id === item.diseaseId) || {}).category === "infectious-infestation" ? "infectious" : "inflammatory");
  for (const [prefix, , count] of batches) {
    const comparisons = data.comparisons.filter(row => row.id.startsWith(`cmp-${prefix}-`));
    assert.equal(comparisons.length, count, prefix);
    for (const row of comparisons) {
      const pair = [row.caseIdA, row.caseIdB].map(id => data.cases.find(item => item.id === id));
      for (const item of pair) {
        if (item.valueGate.criteria.includes("inflammatory_infectious_contrast")) assert.deepEqual(pair.map(group).sort(), ["infectious", "inflammatory"], row.id);
      }
    }
  }
});

test("each batch reads completely in English, Turkish and German", () => {
  const context = { window: { DOCUTIS_LOCALE: { refresh() {} } } };
  for (const name of ["case-prose-locale.js", "how-to-think-data.js", "german-locale.js", "german-case-locale.js"]) {
    vm.runInNewContext(fs.readFileSync(path.join(root, name), "utf8"), context);
  }
  const tr = context.window.DOCUTIS_CASE_PROSE_LOCALE;
  const de = context.window.DOCUTIS_GERMAN_LOCALE;
  const notes = context.window.DOCUTIS_HOW_TO_THINK;
  for (const item of batches.flatMap(([prefix]) => casesOf(prefix))) {
    const comparison = data.comparisons.find(row => row.id === item.compareWith[0]);
    const pair = item.pairedModality || {};
    const prose = [item.title, item.diagnosisLabel, item.category, item.patientContext.anatomicalSite, item.patientContext.presentationNotes, item.diagnosticGroundTruth.confirmationNotes,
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
      assert.ok(words >= 80 && words <= 160, `${item.id} ${lang}: ${words}`);
    }
    assert.equal(de[notes[item.id].en], notes[item.id].de);
  }
});
