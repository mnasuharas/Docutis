"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const { loadCaseData } = require("../scripts/case");
const { loadPatternData } = require("../scripts/pattern");

const root = path.join(__dirname, "..");
const atlas = require("../atlas-app");
const contrastive = require("../contrastive-app");

function loadAllDiseases() {
  const ctx = vm.createContext({ window: {} });
  vm.runInContext(fs.readFileSync(path.join(root, "data.js"), "utf8"), ctx);
  vm.runInContext(fs.readFileSync(path.join(root, "outpatient-data.js"), "utf8"), ctx);
  vm.runInContext(fs.readFileSync(path.join(root, "media-data.js"), "utf8"), ctx);
  return {
    diseases: ctx.window.DOCUTIS_DATA.diseases,
    mediaItems: ctx.window.DOCUTIS_MEDIA.items
  };
}

test("all 6 flagship Atlas disease pages resolve real data, cases, patterns, and hide unsupported sections honestly", () => {
  const { diseases, mediaItems } = loadAllDiseases();
  const caseData = loadCaseData();
  const patternData = loadPatternData();

  assert.deepEqual(atlas.FLAGSHIP_IDS, [
    "cutaneous-melanoma",
    "basal-cell-carcinoma",
    "common-acquired-melanocytic-nevus",
    "seborrheic-keratosis",
    "lentigo-maligna",
    "actinic-keratosis"
  ]);

  const audit = atlas.auditFlagshipCoverage({
    diseases,
    mediaItems,
    cases: caseData.cases,
    pairProvenance: caseData.pairProvenance,
    patterns: patternData.patterns,
    contrastivePairs: contrastive.PAIRS
  });

  assert.equal(audit.length, 6);
  for (const row of audit) {
    assert.equal(row.found, true, `flagship disease ${row.id} must exist`);
    assert.ok(row.relatedCases >= 3, `${row.id} should link to real repository cases (got ${row.relatedCases})`);
    assert.ok(row.sections.includes("overview"), `${row.id} has overview`);
    assert.ok(row.sections.includes("gallery"), `${row.id} has gallery`);
    assert.ok(row.sections.includes("morphology"), `${row.id} has morphology`);
    assert.ok(row.sections.includes("dermoscopy"), `${row.id} has dermoscopy`);
    assert.ok(row.sections.includes("differential"), `${row.id} has differential`);
    assert.ok(row.sections.includes("contrastive"), `${row.id} has contrastive link`);
    assert.ok(row.sections.includes("treatment"), `${row.id} has treatment/management`);
    assert.ok(row.sections.includes("followup"), `${row.id} has follow-up`);
    assert.ok(row.sections.includes("references"), `${row.id} has references`);
  }

  // Verify honest omission of unsupported sections (never fabricated)
  const nevus = audit.find(r => r.id === "common-acquired-melanocytic-nevus");
  assert.equal(nevus.relatedCases, 21, "Melanocytic naevus maps to all 21 melanocytic-nevus cases");
  assert.ok(!nevus.sections.includes("histopathology"), "Nevus omits unsupported histopathology");
  const sk = audit.find(r => r.id === "seborrheic-keratosis");
  assert.ok(!sk.sections.includes("histopathology"), "SK omits unsupported histopathology");
  const lm = audit.find(r => r.id === "lentigo-maligna");
  assert.ok(!lm.sections.includes("histopathology"), "LM omits unsupported histopathology");
});

test("all 5 priority contrastive comparisons reference genuine paired repository cases and valid Atlas diseases", () => {
  const { diseases } = loadAllDiseases();
  const caseData = loadCaseData();
  const diseaseIds = new Set(diseases.map(d => d.id));
  const caseMap = new Map(caseData.cases.map(c => [c.id, c]));
  const provMap = new Map(caseData.pairProvenance.map(p => [p.caseId, p.provenance]));

  assert.equal(contrastive.PAIRS.length, 5);
  for (const pair of contrastive.PAIRS) {
    assert.ok(diseaseIds.has(pair.leftDiseaseId), `valid leftDiseaseId ${pair.leftDiseaseId}`);
    assert.ok(diseaseIds.has(pair.rightDiseaseId), `valid rightDiseaseId ${pair.rightDiseaseId}`);
    const leftCase = caseMap.get(pair.leftCaseId);
    const rightCase = caseMap.get(pair.rightCaseId);
    assert.ok(leftCase, `leftCase exists: ${pair.leftCaseId}`);
    assert.ok(rightCase, `rightCase exists: ${pair.rightCaseId}`);
    assert.notEqual(provMap.get(leftCase.id), "not_paired", `${leftCase.id} must be a verified pair`);
    assert.notEqual(provMap.get(rightCase.id), "not_paired", `${rightCase.id} must be a verified pair`);
    for (const lang of ["en", "tr", "de"]) {
      assert.ok(pair.title[lang], `${pair.id} title.${lang}`);
      assert.ok(pair.shared[lang], `${pair.id} shared.${lang}`);
      assert.ok(pair.discriminating[lang], `${pair.id} discriminating.${lang}`);
      assert.ok(pair.nonSpecific[lang], `${pair.id} nonSpecific.${lang}`);
      assert.ok(pair.limitations[lang], `${pair.id} limitations.${lang}`);
    }
  }
});
