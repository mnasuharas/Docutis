"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { loadCaseData } = require("../scripts/case");
const { loadPatternData } = require("../scripts/pattern");
const { snapshot, block, update, BEGIN, END } = require("../scripts/project-docs");
test("roadmap and case schema contain the current generated counts", () => {
  for (const name of ["ROADMAP.md","CASE_SCHEMA.md"]) {
    const source = fs.readFileSync(path.join(__dirname,"..",name),"utf8");
    assert.equal(source, update(source),name);
    assert.equal(source.split(BEGIN).length,2);
    assert.equal(source.split(END).length,2);
    assert.ok(source.includes(block()));
  }
});
test("documentation totals come from data and respond to case, image, provenance and pattern changes", () => {
  const cases = JSON.parse(JSON.stringify(loadCaseData())), patterns = JSON.parse(JSON.stringify(loadPatternData()));
  const before = snapshot(cases,patterns);
  cases.cases[0].images.pop();
  patterns.patterns.pop();
  cases.pairProvenance.find(x => x.provenance !== "not_paired").provenance = "not_paired";
  const after = snapshot(cases,patterns);
  assert.equal(after.images,before.images-1);
  assert.equal(after.patterns,before.patterns-1);
  assert.equal(after.pairs,before.pairs-1);
  assert.notEqual(block(after),block(before));
  assert.equal(before.caseStatuses["clinician review required"],before.cases);
  assert.equal(before.patternStatuses["clinician review required"],before.patterns);
});
