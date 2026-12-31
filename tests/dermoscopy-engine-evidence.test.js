"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const { load, audit, render, REPORT } = require("../dermoscopy-engine/audit-cases.js");
const bibliography = require("../dermoscopy-engine/build-bibliography.js");
const w = load(), engine = w.DOCUTIS_DERMOSCOPY_ENGINE, KB = w.DOCUTIS_DERMO_KB, B = w.DOCUTIS_DERMO_BIBLIOGRAPHY, E = w.DOCUTIS_DERMO_EVIDENCE;
const plain = value => JSON.parse(JSON.stringify(value));
const say = (session, answers) => Object.entries(answers).reduce((s, [questionId, value]) => engine.submitObservation(s, { questionId, value }), session);

const library = { links: [{ casePatternId: "p-ridge", canonicalId: "parallel-ridge-pattern" }, { casePatternId: "p-furrow", canonicalId: "parallel-furrow-pattern" }, { casePatternId: "p-blotch", canonicalId: "irregular-acral-pigmentation" }, { casePatternId: "p-scale", canonicalId: "measuring-scale-in-frame" }] };
const record = (patterns, extra) => ({ id: "case-test-1", diagnosisLabel: "Hidden label", reviewStatus: "clinician review required", clinicalReview: null, images: [{ id: "img-1", type: "dermoscopy", src: "assets/x.jpg" }], patterns, differentials: [], ...extra });
const pattern = (id, certainty, extra) => ({ id, modality: "dermoscopy", certainty, specificityNote: "Note of " + id, ...extra });
const ACRAL = { "image-quality": "adequate", pigment: "melanin", "symmetry-structure": "yes", "symmetry-colour": "yes", "acral-pores": "no_pores" };
const acral = answers => say(engine.createSession({ anatomicalSite: "Sole" }), { ...ACRAL, ...answers });

test("every structure and comparison cites verified references only", () => {
  const rows = [...KB.structures, ...w.DOCUTIS_DERMO_COMPARISONS.comparisons, ...w.DOCUTIS_DERMO_PATHWAYS.PATHWAYS];
  for (const row of rows) {
    assert.ok(row.referenceIds.length > 0, row.id);
    for (const id of [...row.referenceIds, ...((row.explanation || {}).referenceIds || [])]) assert.ok(B.has(id), row.id + " cites " + id);
  }
  const skipped = new Set(B.notCited.map(row => row.pmid));
  assert.ok(B.references.every(row => !skipped.has(row.pmid)));
});

test("references carry traceable metadata", () => {
  assert.equal(new Set(B.references.map(row => row.id)).size, B.references.length);
  for (const row of B.references) {
    assert.ok(row.title && row.authors && row.journal && row.section && row.type && row.supports, row.id);
    assert.match(row.verifiedOn, /^\d{4}-\d\d-\d\d$/);
    assert.ok(["abstract", "full_text", "page_extract"].includes(row.checked), row.id);
    if (row.pmid) assert.equal(row.url, `https://pubmed.ncbi.nlm.nih.gov/${row.pmid}/`);
    else assert.match(row.url, /^https:\/\//);
    if (row.doi) assert.match(row.doi, /^10\.\d{4,}\//);
  }
  assert.equal(fs.readFileSync(bibliography.target, "utf8"), bibliography.render(w));
});

test("all new medical content stays a draft", () => {
  for (const row of [...KB.structures, ...w.DOCUTIS_DERMO_COMPARISONS.comparisons, ...w.DOCUTIS_DERMO_QUESTIONS.questions, ...w.DOCUTIS_DERMO_PATHWAYS.PATHWAYS, ...w.DOCUTIS_DERMO_PILOT.cases]) {
    assert.equal(row.reviewStatus, "clinician review required", row.id || row.caseId);
  }
  assert.ok(KB.structures.every(row => row.clinicalReview === null));
});

test("explanations are general teaching and mark uncertainty", () => {
  const rows = KB.structures.filter(row => row.explanation);
  assert.ok(rows.length >= 40);
  for (const row of rows) {
    assert.equal(row.explanation.scope, "general_textbook_explanation");
    assert.ok(["described", "proposed", "uncertain"].includes(row.explanation.status));
  }
  assert.equal(KB.get("negative-pigment-network").explanation.status, "uncertain");
  assert.ok(KB.structures.some(row => !row.explanation), "no explanation is given where no source was read");
});

test("case evidence keeps the recorded certainty and never exceeds level three without a review", () => {
  const evidence = engine.getCaseEvidence(record([pattern("p-furrow", "clearly_visible"), pattern("p-blotch", "probably"), pattern("p-ridge", "not_visible")]), library);
  assert.deepEqual(plain(evidence.findings).map(row => [row.structureId, row.status, row.level]), [
    ["parallel-furrow-pattern", "present", "case_documented"], ["irregular-acral-pigmentation", "probable", "case_documented"], ["parallel-ridge-pattern", "absent_in_frame", "case_documented"]]);
  assert.ok(evidence.findings.every(row => row.clinicianReviewed === false));
});

test("clinical photographs, artefacts and unlinked notes do not become dermoscopic findings", () => {
  const evidence = engine.getCaseEvidence(record([pattern("p-furrow", "clearly_visible", { modality: "clinical" }), pattern("p-scale", "clearly_visible", { modality: "none" }), pattern("p-free", "clearly_visible"), pattern("p-ridge", undefined)]), library);
  assert.equal(evidence.findings.length, 0);
  assert.deepEqual(plain(evidence.excluded).map(row => row.reason), ["clinical_photograph", "not_a_skin_structure"]);
  assert.deepEqual(plain(evidence.unlinked).map(row => row.reason), ["no_canonical_link", "certainty_not_recorded"]);
});

test("a diagnosis alone creates no finding", () => {
  const evidence = engine.getCaseEvidence(record([], { diagnosisLabel: "Basal cell carcinoma", diseaseId: "basal-cell-carcinoma" }), library);
  assert.equal(evidence.findings.length, 0);
  assert.equal(JSON.stringify(evidence).includes("carcinoma"), false);
});

test("image and spatial levels need a review bound to the exact image", () => {
  const mark = { reviewStatus: "clinician reviewed", decision: "approved", reviewId: "r1", imageId: "img-1", source: "assets/x.jpg", sourceFingerprint: "sha256:1", coordinateSpace: "natural-pixels", patternId: "parallel-ridge-pattern" };
  const level = (patternExtra, recordExtra) => engine.getCaseEvidence(record([pattern("p-ridge", "clearly_visible", patternExtra)], recordExtra), library).findings[0].level;
  const reviewed = { reviewStatus: "clinician reviewed", clinicalReview: { decision: "approved" } };
  const image = annotations => ({ images: [{ id: "img-1", type: "dermoscopy", src: "assets/x.jpg", annotations }] });
  assert.equal(level({ imageId: "img-1" }), "case_documented", "an unreviewed case stays at level three");
  assert.equal(level({}, reviewed), "case_documented", "a review without an image id stays at level three");
  assert.equal(level({ imageId: "img-1" }, reviewed), "image_confirmed");
  assert.equal(level({ imageId: "img-1" }, image([mark])), "spatial");
  for (const broken of [{ reviewId: null }, { decision: "draft" }, { imageId: "img-2" }, { sourceFingerprint: "" }, { patternId: "fibrillar-pattern" }, { source: "assets/y.jpg" }]) {
    assert.equal(level({ imageId: "img-1" }, image([{ ...mark, ...broken }])), "case_documented", JSON.stringify(broken));
  }
});

test("validateEvidence refuses mixed or upgraded statements", () => {
  const ok = item => engine.validateEvidence(item).valid;
  const base = { level: "case_documented", structureId: "peppering", caseId: "case-a-1", casePatternId: "p1", status: "present" };
  assert.equal(ok({ level: "literature", structureId: "peppering", referenceIds: ["kittler-terminology-2016"] }), true);
  assert.equal(ok({ level: "literature", structureId: "peppering", referenceIds: ["made-up-2020"] }), false);
  assert.equal(ok({ level: "literature", structureId: "peppering", referenceIds: ["kittler-terminology-2016"], caseId: "case-a-1" }), false);
  assert.equal(ok({ level: "association", structureId: "peppering", referenceIds: ["kittler-terminology-2016"] }), false);
  assert.equal(ok(base), true);
  assert.equal(ok({ ...base, status: undefined }), false);
  assert.equal(ok({ ...base, derivedFrom: "diagnosis" }), false);
  assert.equal(ok({ ...base, sourceModality: "clinical" }), false);
  assert.equal(ok({ ...base, clinicianReviewed: true }), false);
  assert.equal(ok({ ...base, region: {} }), false);
  assert.equal(ok({ ...base, level: "image_confirmed", imageId: "i" }), false);
  assert.equal(ok({ ...base, level: "spatial", imageId: "i", clinicianReviewed: true, reviewId: "r" }), false);
  assert.equal(ok({ level: "certain", structureId: "peppering" }), false);
  assert.equal(ok(null), false);
});

test("feedback separates documented, missed, contradicted and unknown", () => {
  const evidence = engine.getCaseEvidence(record([pattern("p-furrow", "clearly_visible"), pattern("p-ridge", "not_visible")]), library);
  const hit = engine.getEducationalFeedback(acral({ "acral-lines": "parallel-furrow-pattern", "acral-areas": ["irregular-blotch"] }), evidence);
  assert.deepEqual(plain(hit.confirmedObservations).map(row => row.structureId), ["parallel-furrow-pattern"]);
  assert.deepEqual(plain(hit.agreedAbsences).map(row => row.structureId), ["parallel-ridge-pattern"]);
  assert.deepEqual(plain(hit.notJudged).map(row => row.structureId), ["irregular-blotch"], "no documentation means no verdict");
  const miss = engine.getEducationalFeedback(acral({ "acral-lines": "parallel-ridge-pattern" }), evidence);
  assert.deepEqual(plain(miss.missedDocumented).map(row => row.structureId), ["parallel-furrow-pattern"]);
  assert.deepEqual(plain(miss.contradicted).map(row => row.structureId), ["parallel-ridge-pattern"]);
  assert.equal(miss.distinctions[0].id, "parallel-ridge-pattern--parallel-furrow-pattern");
});

test("uncertain, unassessable and unanswered questions are not counted as missed", () => {
  const evidence = engine.getCaseEvidence(record([pattern("p-furrow", "clearly_visible")]), library);
  const of = value => engine.getEducationalFeedback(acral({ "acral-lines": value }), evidence);
  assert.equal(of("unsure").uncertainObservations.length, 1);
  assert.equal(of("not_assessable").unassessable.length, 1);
  const open = engine.getEducationalFeedback(acral({}), evidence);
  assert.equal(open.notAsked.length, 1);
  for (const row of [of("unsure"), of("not_assessable"), open]) assert.equal(row.missedDocumented.length, 0);
});

test("probable findings are never an error when they are not selected", () => {
  const evidence = engine.getCaseEvidence(record([pattern("p-furrow", "probably")]), library);
  const row = engine.getEducationalFeedback(acral({ "acral-lines": "no_order" }), evidence);
  assert.equal(row.missedDocumented.length, 0);
  assert.equal(row.probableObservations[0].code, "possible_unselected");
});

test("a gate question that rules out an element counts for the structures behind it", () => {
  const links = { links: [{ casePatternId: "p-v", canonicalId: "polymorphous-vessels" }] };
  const evidence = engine.getCaseEvidence(record([pattern("p-v", "clearly_visible")]), links);
  const s = say(engine.createSession({ anatomicalSite: "Back" }), { "image-quality": "adequate", pigment: "melanin", "symmetry-structure": "no", "symmetry-colour": "no", colours: ["black"], elements: ["dots"] });
  assert.deepEqual(plain(engine.getEducationalFeedback(s, evidence).missedDocumented).map(row => row.structureId), ["polymorphous-vessels"]);
});

test("a finer reading than the record is named as undocumented, not as an error", () => {
  const links = { links: [{ casePatternId: "p-n", canonicalId: "longitudinal-nail-plate-lines" }] };
  const evidence = engine.getCaseEvidence(record([pattern("p-n", "clearly_visible")]), links);
  const s = say(engine.createSession({ anatomicalSite: "Nail unit" }), { "image-quality": "adequate", "nail-lines": "yes", "nail-blood": "no", "nail-regularity": "irregular-nail-lines" });
  const f = engine.getEducationalFeedback(s, evidence);
  assert.equal(f.confirmedObservations.length, 1);
  assert.equal(f.notJudged[0].code, "confirmed_general");
});

test("missing evidence gives neutral feedback instead of a verdict", () => {
  const f = engine.getEducationalFeedback(acral({ "acral-lines": "parallel-ridge-pattern" }));
  assert.equal(f.contradicted.length + f.missedDocumented.length + f.confirmedObservations.length, 0);
  assert.ok(f.limits.some(row => row.code === "no_evidence"));
});

test("a learner answer stays an observation", () => {
  const s = acral({ "acral-lines": "parallel-ridge-pattern" });
  for (const row of Object.values(s.answers)) { assert.equal(row.kind, "learner_observation"); assert.equal(row.evidenceLevel, null); }
  assert.throws(() => engine.getEducationalFeedback(s, s.answers["acral-lines"]), error => error.code === "INVALID_EVIDENCE");
});

test("diagnosis, notes and related cases appear only after the reveal", () => {
  const source = record([pattern("p-furrow", "clearly_visible")], { differentials: [{ diagnosis: "Hidden label", supportingFeatures: ["a"], contradictingFeatures: ["b"], teachingDistinction: "c" }, { diagnosis: "Other label", supportingFeatures: [], contradictingFeatures: [], teachingDistinction: "d" }] });
  const evidence = engine.getCaseEvidence(source, library), s = acral({ "acral-lines": "parallel-furrow-pattern" }), relatedCases = [{ caseId: "case-other-1" }];
  const before = engine.getEducationalFeedback(s, evidence, { relatedCases });
  assert.equal(before.differential, null);
  assert.equal(before.relatedCases.length, 0);
  assert.doesNotMatch(JSON.stringify(before), /Hidden label|Other label|Note of/);
  const after = engine.getEducationalFeedback(s, engine.revealCase(evidence, source), { relatedCases });
  assert.equal(after.differential.diagnosis, "Hidden label");
  assert.equal(after.differential.options.length, 2);
  assert.equal(after.confirmedObservations[0].note, "Note of p-furrow");
  assert.equal(after.relatedCases.length, 1);
  assert.throws(() => engine.revealCase(evidence, { ...source, id: "case-other-1" }));
});

test("the audit covers the current registry and its report is up to date", () => {
  const result = audit(w), index = w.DOCUTIS_CASE_INDEX.cases;
  assert.equal(result.rows.length, index.length);
  assert.equal(new Set(result.rows.map(row => row.caseId)).size, index.length);
  const c = result.counts;
  assert.equal(c.dermoscopy + c.withoutDermoscopy, c.total);
  assert.equal(c.clinicalAndDermoscopy + c.dermoscopyOnly + c.dermoscopyAndHistopathology, c.dermoscopy);
  assert.equal(Object.values(c.classes).reduce((a, b) => a + b), c.dermoscopy);
  assert.equal(fs.readFileSync(REPORT, "utf8"), render(result), "run node dermoscopy-engine/audit-cases.js --write");
});

test("eligibility respects image access, scope and spatial evidence", () => {
  const cases = w.DOCUTIS_CASE_DETAILS, base = plain(cases["case-g27-04"]);
  const grade = (item, options) => engine.classifyCases([item], { library: w.DOCUTIS_PATTERNS, ...options })[0];
  assert.equal(grade(base).class, "A");
  assert.equal(grade(base).eligible.spatialExercise, false);
  assert.equal(grade(base, { isHidden: () => true }).class, "D");
  assert.equal(grade({ ...base, images: base.images.filter(i => i.type === "clinical") }).class, "D");
  assert.equal(grade({ ...base, category: "Fungal infection" }).class, "D");
  assert.equal(grade({ ...base, patterns: [], observations: [] }).class, "C");
  assert.equal(grade({ ...base, diagnosticGroundTruth: { confirmationMethod: "source_dataset_diagnosis" } }).class, "B");
  assert.equal(engine.classifyCases([{ id: "case-index-row" }])[0].reasons[0], "full_record_needed");
  assert.ok(engine.getEligibleCases(cases, { library: w.DOCUTIS_PATTERNS }).every(row => ["A", "B"].includes(row.class)));
  assert.ok(E.LEVEL_IDS.length === 5);
});

test("the report names no recorded diagnosis or patient detail", () => {
  const text = fs.readFileSync(REPORT, "utf8");
  assert.doesNotMatch(text, /\byears?\b|\bfemale\b|\bmale\b|carcinoma|melanoma|keratosis/i);
});
