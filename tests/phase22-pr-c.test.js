"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { loadCaseData } = require("../scripts/case");
const pilot = require("../reasoning-pilot-data");

const root = path.join(__dirname, "..");
const VALID_TIERS = new Set(["source_documented", "clinician_reviewed", "draft_observation", "disease_level", "unavailable"]);
const MELANOMA_CATS = new Set(["Melanocytic malignancies", "Melanoma", "Malignant melanocytic", "Melanocytic malignancy"]);

test("Clinical Reasoning Quality Pilot covers 10 real melanoma/melanocytic backlog cases with strict provenance separation", () => {
  const { cases } = loadCaseData();
  const byId = new Map(cases.map(c => [c.id, c]));

  assert.equal(pilot.schemaVersion, "docutis-reasoning-pilot-v1");
  assert.equal(pilot.reviewStatus, "clinician review required");
  assert.equal(pilot.clinicalReview, null);
  assert.equal(pilot.provenance, "ai-draft-awaiting-clinician-review");
  assert.equal(pilot.cases.length, 10);

  const seen = new Set();
  for (const entry of pilot.cases) {
    assert.ok(!seen.has(entry.caseId), `unique caseId ${entry.caseId}`);
    seen.add(entry.caseId);

    const prod = byId.get(entry.caseId);
    assert.ok(prod, `pilot case ${entry.caseId} exists in production case library`);
    assert.ok(MELANOMA_CATS.has(prod.category), `${entry.caseId} belongs to melanoma/melanocytic backlog`);
    assert.equal(entry.diagnosisLabel, prod.diagnosisLabel, `exact recorded diagnosisLabel for ${entry.caseId}`);
    assert.equal(entry.reviewStatus, "clinician review required");
    assert.equal(entry.clinicalReview, null);

    const arrays = [
      ["whySupported", entry.whySupported],
      ["whyAlternativesLessLikely", entry.whyAlternativesLessLikely],
      ["mostUsefulFindings", entry.mostUsefulFindings],
      ["nonSpecificFindings", entry.nonSpecificFindings],
      ["cannotBeDetermined", entry.cannotBeDetermined],
      ["additionalExamNeeded", entry.additionalExamNeeded]
    ];
    for (const [field, list] of arrays) {
      assert.ok(Array.isArray(list) && list.length > 0, `${entry.caseId}.${field} must be non-empty`);
      for (const item of list) {
        assert.ok(VALID_TIERS.has(item.tier), `${entry.caseId}.${field} has valid tier (${item.tier})`);
        assert.notEqual(item.tier, "clinician_reviewed", `AI draft must never self-mark clinician_reviewed (${entry.caseId}.${field})`);
        const body = item.diagnosis ? item.rationale : item.text;
        assert.ok(typeof body === "string" && body.trim().length >= 15, `${entry.caseId}.${field} text present`);
      }
    }
  }
});

test("Local Clinician Case & Annotation Review Workbench enforces human attestation and local-only storage", () => {
  const html = fs.readFileSync(path.join(root, "clinician-review-workbench.html"), "utf8");
  assert.match(html, /docutis-clinician-review-drafts-v1/);
  assert.match(html, /docutis-human-clinical-review-v1/);
  assert.match(html, /approved_with_minor_corrections/);
  assert.match(html, /changes_requested/);
  assert.match(html, /rejected/);
  assert.match(html, /reasoning-pilot-data\.js/);
  assert.match(html, /image-viewer\.js/);
  assert.match(html, /annotation-workbench\.html/);
});
