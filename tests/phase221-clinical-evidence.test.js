"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const pilot = require("../reasoning-pilot-data");
const { PAIRS } = require("../contrastive-app");
const derm = require("../dermoscopy-atlas-app");
const { loadCaseData } = require("../scripts/case");
const { loadPatternData, validatePatternLibrary } = require("../scripts/pattern");

const data = loadCaseData();
const byId = new Map(data.cases.map(c => [c.id, c]));
const library = loadPatternData();

test("The ten pilot drafts retain their source, observations and all six localized questions", () => {
  const sources = {};
  for (const item of pilot.cases) {
    const c = byId.get(item.caseId);
    assert.equal(item.confirmationMethod, c.diagnosticGroundTruth.confirmationMethod);
    assert.equal(item.histopathologySource, c.diagnosticGroundTruth.histopathologySource || null);
    const source = item.histopathologySource || item.confirmationMethod;
    sources[source] = (sources[source] || 0) + 1;
    assert.deepEqual(item.imageIds, Array.from(c.images, image => image.id));
    assert.deepEqual(item.observationIds, Array.from(c.observations, observation => observation.id));
    assert.equal(item.modality, c.images.length === 1 ? "clinical-only" : "clinical+dermoscopy");
    assert.equal(item.whySupported[0].tier, "source_documented");
    assert.equal(item.mostUsefulFindings[0].tier, "draft_observation");
    assert.equal(item.cannotBeDetermined[0].tier, "unavailable");
    assert.deepEqual(item.whyAlternativesLessLikely[0].evidence, ["observations", "differentials"]);
    assert.ok(c.differentials.length);
    const sections = ["en", "tr", "de"].map(lang => pilot.getSections(c.id, lang));
    for (const entries of sections) assert.equal(entries.length, 6);
    sections[0].forEach(({ field, items }, index) => {
      assert.equal(new Set(sections.map(s => s[index].heading)).size, 3);
      items.forEach(({ tier }, j) => {
        for (const key of item[field][j].evidence) {
          assert.ok(key.split(".").reduce((obj, name) => obj?.[name], c), c.id + " " + key);
        }
        const text = sections.map(s => s[index].items[j]);
        assert.equal(new Set(text.map(row => row.text)).size, 3);
        assert.ok(text.every(row => row.tier === tier && row.text.trim().length > 14));
      });
    });
  }
  assert.deepEqual(sources, { source_dataset_diagnosis: 3, case_text: 5, dataset_metadata: 2 });
  assert.deepEqual(pilot.getSections("unknown", "tr"), []);
});

test("Comparison IDs match both actual source lesions in either order, with both modalities documented", () => {
  for (const pair of PAIRS) {
    const ids = [pair.leftCaseId, pair.rightCaseId];
    if (pair.comparisonId) {
      const record = data.comparisons.find(c => c.id === pair.comparisonId);
      assert.deepEqual(ids.slice().sort(), [record.caseIdA, record.caseIdB].sort());
    }
    for (const id of ids) {
      const c = byId.get(id);
      const provenance = data.pairProvenance.find(row => row.caseId === id);
      assert.ok(["same_lesion_confirmed", "source_documented_pair"].includes(provenance.provenance));
      for (const modality of ["clinical", "dermoscopy"]) {
        assert.equal(c.images.filter(img => img.type === modality).length, 1);
        assert.ok(c.observations.some(obs => obs.modality === modality && obs.text));
      }
    }
  }
});

test("Examples require explicit observation links and a single eligible image, never a diagnosis match", () => {
  assert.ok(validatePatternLibrary(library, data));
  const pattern = library.patterns.find(p => p.id === "asymmetric-thickness");
  const actual = byId.get("case-g18-01");
  const lookup = c => derm.linkedImage(pattern, c, library);
  assert.equal(lookup(actual).id, "img-g18-01");
  assert.equal(lookup({ ...actual, patterns: [] }), null);
  assert.equal(lookup({ ...actual, images: [{ type: "dermoscopy" }] }), null);
  assert.equal(lookup({ ...actual, images: [...actual.images, { type: "clinical" }] }), null);
  for (const certainty of ["not_visible", "uncertain", "probably"]) {
    assert.equal(lookup({ ...actual, patterns: [{ ...actual.patterns[0], certainty }] }), null);
  }
  const counts = library.patterns.map(p => {
    const cases = derm.findCasesForPattern(p, data.cases, library);
    if (p.modality === "none") assert.equal(cases.length, 0);
    return cases.length;
  });
  assert.equal(counts.filter(Boolean).length, 34);
  assert.equal(counts.reduce((sum, n) => sum + n, 0), 76);
});

test("Focus resolves registry IDs in both directions without manufacturing exclusion rationales", () => {
  const { buildFeedbackModel } = require("../focus-app");
  const model = id => buildFeedbackModel(byId.get(id), {
    patternRegistry: library, linkedImage: derm.linkedImage, comparisons: data.comparisons
  });
  const first = model("case-g18-01");
  assert.ok(first.differentials.includes("Pigmented keratinocyte tumor"));
  assert.deepEqual(Array.from(first.linkedPatterns, p => p.id), ["asymmetric-thickness"]);
  assert.equal(first.hasCaseSpecificWhyNot, false);
  assert.ok(model("case-g25-05").relatedCaseIds.includes("case-g30-01"));
  assert.ok(model("case-g30-01").relatedCaseIds.includes("case-g25-05"));
});
