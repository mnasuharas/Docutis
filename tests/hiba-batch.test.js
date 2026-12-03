"use strict";

const assert = require("node:assert/strict");
const test = require("node:test");
const { loadCaseData } = require("../scripts/case");
const { loadLedger, validateLedger } = require("../scripts/acquisition");
const { buildPublicStatus } = require("../scripts/review-governance");

test("the 100-case release adds seventeen separately attributed, paired and pathology-linked cases", () => {
  const data = loadCaseData();
  const ledger = loadLedger();
  const rows = ledger.candidates.filter(row => row.goal === 35);
  const statuses = new Map(buildPublicStatus().assets.filter(asset => asset.assetType === "case").map(asset => [asset.id, asset]));
  const sourceIds = new Set();
  const lesions = new Set();
  const comparisonIds = new Set(data.comparisons.filter(item => item.id.startsWith("cmp-hiba-")).map(item => item.id));
  assert.equal(rows.length, 17);
  assert.equal(comparisonIds.size, 10);
  assert.equal(data.cases.length, 100);
  assert.doesNotThrow(() => validateLedger(ledger, data));
  for (const row of rows) {
    const item = data.cases.find(entry => entry.id === row.caseId);
    assert.ok(item);
    const lesion = row.reason.match(/\bIL_\d+\b/)[0];
    assert.ok(!lesions.has(lesion));
    lesions.add(lesion);
    assert.equal(item.diagnosticGroundTruth.confirmationMethod, "histopathology");
    assert.equal(item.diagnosticGroundTruth.histopathologySource, "dataset_metadata");
    assert.deepEqual(Array.from(item.images, pair => pair.type), ["clinical", "dermoscopy"]);
    assert.equal(statuses.get(item.id).status, "review required");
    assert.equal(item.clinicalReview, null);
    assert.equal(data.curriculum.entries.some(entry => entry.caseId === item.id), false);
    assert.ok(item.compareWith.some(id => comparisonIds.has(id)));
    for (const image of item.images) {
      assert.match(image.sourceUrl, /^https:\/\/api\.isic-archive\.com\/images\/ISIC_\d{7}\/$/);
      assert.ok(!sourceIds.has(image.sourceUrl));
      sourceIds.add(image.sourceUrl);
      assert.equal(image.license, "CC BY 4.0");
      assert.ok(Math.min(image.dimensions.width, image.dimensions.height) >= 500);
      assert.equal(image.patientIdentifiable, false);
    }
  }
  assert.equal(sourceIds.size, 34);
});
