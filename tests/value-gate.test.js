"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { loadCaseData, validateCaseData, caseFingerprint } = require("../scripts/case");
const { validateValueGates, audit } = require("../scripts/value-gate");
const copy = () => JSON.parse(JSON.stringify(loadCaseData()));

test("every existing case has an explicit supported value gate or an honest review deferral", () => {
  const data = loadCaseData();
  assert.equal(validateValueGates(data), true);
  for (const item of data.cases) {
    assert.equal(item.reviewStatus, "clinician review required");
    assert.equal(item.clinicalReview, null);
    const without = { ...item }; delete without.valueGate;
    assert.equal(caseFingerprint(item), caseFingerprint(without), "editorial gate cannot change clinical fingerprints");
  }
});
test("the production validator rejects a missing value gate", () => {
  const data = copy(); delete data.cases[0].valueGate;
  assert.throws(() => validateCaseData(data), /valueGate is required/);
});
test("unknown criteria, empty explanations and approval mixed with needs_review fail", () => {
  for (const gate of [{ criteria: ["fabricated"], justification: "This is not a real criterion." }, { criteria: ["needs_review"], justification: "" }, { criteria: ["needs_review", "histopath_confirmed_pair"], justification: "Uncertain evidence must not pass." }]) {
    const data = copy(); data.cases[0].valueGate = gate;
    assert.throws(() => validateValueGates(data), /valueGate/);
  }
});
test("clinical photographs, absent or uncertain observations and captions cannot establish a dermoscopic structure", () => {
  const data = copy();
  const item = data.cases.find(x => x.valueGate.criteria.includes("teachable_diagnostic_structure"));
  const ref = item.valueGate.diagnosticStructures.find(x => item.images.find(y => y.id === x.imageId).type === "dermoscopy");
  const wrongImage = copy();
  wrongImage.cases.find(x => x.id === item.id).images.find(x => x.id === ref.imageId).type = "clinical";
  assert.throws(() => validateValueGates(wrongImage), /valueGate/);
  const caption = copy();
  const changed = caption.cases.find(x => x.id === item.id);
  changed.valueGate.diagnosticStructures[0] = { canonicalId: "arborizing-vessels", imageId: ref.imageId, casePatternId: "invented-from-caption" };
  assert.throws(() => validateValueGates(caption), /valueGate/);
  const missing = copy();
  missing.cases.find(x => x.id === item.id).valueGate.diagnosticStructures = [];
  assert.throws(() => validateValueGates(missing), /image-supported diagnostic structure/);
});
test("histopathology and opposite-pole gates cannot upgrade weaker source evidence or make unrelated pairs", () => {
  const data = copy();
  data.cases[0].valueGate = { criteria: ["histopath_confirmed_pair"], justification: "A clinical photograph alone is insufficient." };
  assert.throws(() => validateValueGates(data), /not supported/);
  data.cases[0].valueGate = { criteria: ["benign_malignant_contrast"], justification: "An unrelated comparison cannot pass.", comparisonIds: ["invented-pair"] };
  assert.throws(() => validateValueGates(data), /valueGate/);
});
test("value-gate audit is reproducible and includes every needs_review case", () => {
  assert.equal(fs.readFileSync(path.join(__dirname, "..", "docs", "VALUE_GATE_AUDIT.md"), "utf8"), audit());
});
