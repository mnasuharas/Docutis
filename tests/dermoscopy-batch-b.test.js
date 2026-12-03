"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const { loadCaseData, validateCaseData } = require("../scripts/case");

const root = path.join(__dirname, "..");

test("batch B cases are wired with verified open licences and the malignant teaching diagnosis", () => {
  const data = loadCaseData();
  assert.doesNotThrow(() => validateCaseData(data));
  assert.equal(data.cases.length, 121);
  const teaching = data.teachingDiagnoses.find(item => item.id === "malignant-melanocytic-matricoma");
  assert.ok(teaching);
  assert.equal(teaching.pole, "malignant");
  assert.equal(teaching.monograph, false);
  assert.notEqual(teaching.id, "melanoma");

  const four = data.cases.find(item => item.id === "case-b20261130-04");
  const five = data.cases.find(item => item.id === "case-b20261130-05");
  assert.equal(four.slug, "b20261130-04");
  assert.equal(four.diagnosisLabel, "Malignant melanocytic matricoma");
  assert.equal(four.diseaseId, "malignant-melanocytic-matricoma");
  assert.equal(four.caseType, "combined");
  assert.equal(four.diagnosticGroundTruth.confirmationMethod, "histopathology");
  assert.equal(four.diagnosticGroundTruth.histopathologySource, "case_text");
  assert.match(four.diagnosticGroundTruth.confirmationNotes, /This is not a melanoma diagnosis/);
  assert.equal(five.slug, "b20261130-05");
  assert.equal(five.diagnosisLabel, "Seborrheic keratosis with Meyerson phenomenon");
  assert.equal(five.diseaseId, "seborrheic-keratosis");
  assert.match(five.diagnosticGroundTruth.confirmationNotes, /Meyerson phenomenon/);

  for (const item of [four, five]) {
    assert.equal(item.reviewStatus, "clinician review required");
    assert.equal(item.clinicalReview, null);
    assert.equal(item.images.length, 2);
    assert.equal(item.images[0].type, "dermoscopy");
    assert.equal(item.images[1].type, "histopathology");
    assert.doesNotMatch(item.slug, /melanoma|matricoma|keratosis|meyerson/i);
    for (const image of item.images) {
      assert.equal(image.license, "CC BY 4.0");
      assert.equal(image.sourceVerificationStatus, "verified");
      assert.equal(image.patientIdentifiable, false);
      assert.ok(image.consentBasis.trim());
      assert.ok(image.attribution.includes("CC BY 4.0"));
      assert.ok(image.sourceUrl.startsWith("https://"));
      assert.ok(fs.existsSync(path.join(root, image.src)));
      assert.doesNotMatch(image.src, /melanoma|matricoma|keratosis|meyerson/i);
      assert.match(image.verificationMethod, /not human verification/i);
    }
  }
  assert.equal(fs.existsSync(path.join(root, "assets/media/cases/batch-20261130")), false);
});
