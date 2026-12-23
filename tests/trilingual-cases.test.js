"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const path = require("node:path");
const { loadCaseData } = require("../scripts/case");
const { loadLedger, validateLedger } = require("../scripts/acquisition");
const { buildPublicStatus } = require("../scripts/review-governance");

test("five new source-linked pairs have complete Turkish and German teaching prose", () => {
  const data = loadCaseData();
  const added = data.cases.filter(item => item.id.startsWith("case-t20261203-"));
  assert.equal(added.length, 5);
  const context = { window: { DOCUTIS_LOCALE: { refresh() {} } } };
  for (const file of ["case-prose-locale.js", "how-to-think-data.js", "german-locale.js", "german-case-locale.js"]) {
    vm.runInNewContext(fs.readFileSync(path.join(__dirname, "..", file), "utf8"), context);
  }
  const tr = context.window.DOCUTIS_CASE_PROSE_LOCALE;
  const de = context.window.DOCUTIS_GERMAN_LOCALE;
  const statuses = new Map(buildPublicStatus().assets.map(item => [item.id, item.status]));
  const images = data.cases.flatMap(item => item.images.map(image => image.sourceUrl));
  const ledger = loadLedger();
  assert.doesNotThrow(() => validateLedger(ledger, data));
  const lesionIds = new Set();
  for (const item of added) {
    assert.equal(item.reviewStatus, "clinician review required");
    assert.equal(item.clinicalReview, null);
    assert.equal(statuses.get(item.id), "review required");
    assert.equal(item.diagnosticGroundTruth.confirmationMethod, "histopathology");
    const row = ledger.candidates.find(entry => entry.caseId === item.id);
    const lesionId = row.reason.match(/IL_\d+/)[0];
    assert.ok(!lesionIds.has(lesionId));
    lesionIds.add(lesionId);
    assert.equal(ledger.candidates.filter(entry => entry.reason.includes(lesionId)).length, 1);
    assert.deepEqual(Array.from(item.images, image => image.type), ["clinical", "dermoscopy"]);
    const prose = [item.title, item.diagnosisLabel, item.patientContext.anatomicalSite,
      item.diagnosticGroundTruth.confirmationNotes, item.diagnosticGroundTruth.confidenceNote,
      item.clinicalAction, item.modalityIntegration,
      ...item.observations.map(entry => entry.text), ...item.interpretations.map(entry => entry.text),
      ...item.teachingPoints.flatMap(entry => [entry.title, entry.text]),
      ...item.differentials.flatMap(entry => [entry.diagnosis, entry.teachingDistinction, ...entry.supportingFeatures]),
      ...["clinicalObservation", "dermoscopicObservation", "addedValue", "reasoningImpact", "limits", "informationGainNote"].map(key => item.pairedModality[key])];
    for (const image of item.images) {
      assert.equal(images.filter(url => url === image.sourceUrl).length, 1, image.sourceUrl);
      assert.equal(image.license, "CC BY 4.0");
      prose.push(image.alt, image.caption);
    }
    for (const text of prose) {
      assert.ok(tr[text], `Turkish: ${text}`);
      assert.ok(de[text], `German: ${text}`);
    }
    const note = context.window.DOCUTIS_HOW_TO_THINK[item.id];
    for (const language of ["en", "tr", "de"]) {
      const count = note[language].trim().split(/\s+/u).length;
      assert.ok(count >= 80 && count <= 150, `${item.id} ${language}: ${count}`);
    }
    assert.equal(de[note.en], note.de, "German language switching uses the exact note source");
  }
});
