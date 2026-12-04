"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { loadCaseData, loadDiseaseData } = require("../scripts/case");
const { build, report } = require("../scripts/coverage-gaps");
test("coverage report is current and deterministic", () => {
  assert.equal(fs.readFileSync(path.join(__dirname,"..","docs","COVERAGE_GAPS.md"),"utf8"),report());
  assert.equal(report(), report());
});
test("coverage totals reconcile without promoting uncertain classifications", () => {
  const d = build();
  for (const counts of [d.byDiagnosis,d.byPole,d.bySite,d.byVerification]) assert.equal(Object.values(counts).reduce((a,b)=>a+b,0),d.cases.cases.length);
  assert.ok(d.byPole["uncertain-classification"] > 0);
  assert.ok(d.byPole.premalignant > 0);
});
test("coverage reflects new evidence, distinguishes dataset labels and never guesses a facial site", () => {
  const data = JSON.parse(JSON.stringify(loadCaseData()));
  const item = data.cases[0];
  item.patientContext.anatomicalSite = "Head and neck";
  item.diagnosticGroundTruth.confirmationMethod = "source_dataset_diagnosis";
  const d = build(data);
  assert.equal(d.site(item), "not-special");
  assert.equal(d.byVerification.histopathology, build().byVerification.histopathology - 1);
  assert.notEqual(report(data), report());
  const row = data.pairProvenance.find(x => x.provenance !== "not_paired");
  row.provenance = "not_paired";
  assert.equal(build(data).paired.size, build().paired.size - 1);
  assert.ok(report(data,loadDiseaseData()).includes("dataset labels are never promoted"));
});
