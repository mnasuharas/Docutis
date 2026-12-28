"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const { load } = require("../dermoscopy-engine/audit-cases.js");
const science = require("../dermoscopy-engine/audit-science.js");
const w = load(), engine = w.DOCUTIS_DERMOSCOPY_ENGINE, KB = w.DOCUTIS_DERMO_KB, E = w.DOCUTIS_DERMO_EVIDENCE, F = w.DOCUTIS_DERMO_FEEDBACK;
const PILOT = w.DOCUTIS_DERMO_PILOT, P = w.DOCUTIS_DERMO_PATHWAYS, records = w.DOCUTIS_CASE_DETAILS, SOURCES = PILOT.SOURCE_EVIDENCE;
const plain = value => JSON.parse(JSON.stringify(value));
const say = (session, answers) => Object.entries(answers).reduce((s, [questionId, value]) => engine.submitObservation(s, { questionId, value }), session);
const cards = (id, extra) => engine.createSession({ caseId: id, anatomicalSite: records[id].patientContext.anatomicalSite, presentation: "cards", ...extra });
const finding = (record, structureId) => engine.getCaseEvidence(record).findings.find(row => row.structureId === structureId);

test("every source statement is bound to an existing image and quotes the record word for word", () => {
  for (const [id, set] of Object.entries(SOURCES)) {
    const record = records[id], image = record.images.find(row => row.id === set.imageId);
    assert.ok(PILOT.ids.includes(id));
    assert.equal(image.type, "dermoscopy"); assert.equal(image.src, set.imageSrc);
    for (const patternId of set.reconciledWith) assert.ok(record.patterns.some(row => row.id === patternId), patternId);
    for (const row of [...set.statements, ...set.context]) {
      assert.ok(KB.get(row.structureId), row.structureId);
      assert.ok(row.recordText || row.publication, id + " " + row.structureId + " has no source");
      if (row.recordText) assert.ok(String(E.textAt(record, row.recordText.path)).includes(row.recordText.quote), row.recordText.path);
      if (row.publication) {
        assert.ok(record.images.some(item => item.sourceUrl.includes(row.publication.doi)), "the publication is the source of this case");
        assert.ok(row.publication.locator && /^PMC\d+$/.test(row.publication.pmcid));
      }
    }
    const ids = set.statements.map(row => row.id);
    assert.equal(new Set(ids).size, ids.length);
    // All statements arrive. A stale image id would silently drop them.
    assert.equal(engine.getCaseEvidence(record).findings.filter(row => row.sourceStatementId).length, set.statements.length, id);
    assert.equal(engine.getCaseEvidence(record).context.length, set.context.length, id);
  }
});

test("absence always rests on an explicit negative statement", () => {
  for (const set of Object.values(SOURCES)) for (const row of set.statements.filter(item => item.status === "absent_in_frame")) {
    assert.ok(row.recordText, row.id);
    assert.match(row.recordText.quote, /^(No|not) /, row.id);
  }
});

test("source findings stay at level three and are never clinician reviewed", () => {
  for (const id of PILOT.ids) for (const row of engine.getCaseEvidence(records[id]).findings) {
    assert.equal(row.level, "case_documented"); assert.equal(row.clinicianReviewed, false);
    const statement = { level: row.level, structureId: row.structureId, caseId: id, casePatternId: row.casePatternId, sourceStatementId: row.sourceStatementId, status: row.status };
    assert.equal(engine.validateEvidence(statement).valid, true, id + " " + row.structureId);
    if (row.sourceStatementId) assert.equal(engine.validateEvidence({ ...statement, level: "image_confirmed", imageId: "i", clinicianReviewed: true, reviewId: "r" }).valid, false);
  }
  // A later review of the case must not lift them either: the reviewer has not seen these statements in the record.
  const reviewed = plain(records["case-g27-04"]);
  Object.assign(reviewed, { reviewStatus: "clinician reviewed", clinicalReview: { decision: "approved" } });
  assert.equal(finding(reviewed, "lattice-like-pattern").level, "case_documented");
});

test("a changed image, pattern or sentence switches the statement off", () => {
  const change = edit => { const copy = plain(records["case-g26-04"]); edit(copy); return finding(copy, "fibrillar-pattern"); };
  assert.equal(change(() => {}).status, "absent_in_frame");
  assert.equal(change(copy => { copy.images.find(row => row.type === "dermoscopy").src = "assets/other.jpg"; }), undefined);
  assert.equal(change(copy => { copy.patterns = copy.patterns.slice(0, 1); }), undefined);
  assert.equal(change(copy => { copy.patterns.find(row => row.id === "pat-g26-04-ridge").specificityNote = "Rewritten."; }), undefined);
});

test("a pattern link of the record wins over a source statement", () => {
  const copy = plain(records["case-g27-04"]), library = { links: [...w.DOCUTIS_PATTERNS.links, { casePatternId: "pat-new", canonicalId: "fibrillar-pattern" }] };
  copy.patterns.push({ id: "pat-new", modality: "dermoscopy", certainty: "probably" });
  const evidence = engine.getCaseEvidence(copy, library);
  assert.equal(evidence.findings.filter(row => row.structureId === "fibrillar-pattern").length, 1);
  for (const id of PILOT.ids) {
    const list = engine.getCaseEvidence(records[id]).findings.map(row => row.structureId);
    assert.equal(new Set(list).size, list.length, id);
  }
});

test("a disagreement between source and record never becomes a scored presence", () => {
  const rows = Object.entries(SOURCES).flatMap(([id, set]) => set.statements.filter(row => row.conflict).map(row => [id, row]));
  assert.ok(rows.length >= 3);
  for (const [id, row] of rows) {
    assert.ok(["probable", "uncertain"].includes(row.status), row.id);
    assert.ok(PILOT.get(id).clinicianReview.includes("source_conflict"), id);
  }
});

test("a structure from another frame is explained but never counted", () => {
  const evidence = engine.getCaseEvidence(records["case-g27-04"]);
  assert.equal(evidence.findings.some(row => row.structureId === "fibrillar-pattern"), false);
  const s = say(cards("case-g27-04"), { "image-quality": "adequate", pigment: "melanin", "recognise-fibrillar-pattern": "yes" });
  const f = engine.getEducationalFeedback(s, evidence);
  assert.equal(f.notJudged.find(row => row.structureId === "fibrillar-pattern").code, "other_frame");
  assert.equal(f.contradicted.length, 0);
});

test("the opposite reading is pointed out without being called wrong", () => {
  const s = say(cards("case-g25-02"), { "image-quality": "adequate", pigment: "melanin", "recognise-typical-pigment-network": "yes", "recognise-pseudopods": "yes" });
  const f = engine.getEducationalFeedback(s, engine.getCaseEvidence(records["case-g25-02"]));
  assert.deepEqual(plain(f.notJudged).map(row => [row.structureId, row.code]), [["typical-pigment-network", "documented_as_alternative"], ["pseudopods", "not_judged"]]);
  assert.equal(f.contradicted.length, 0);
  assert.equal(f.distinctions[0].id, "typical-pigment-network--atypical-pigment-network");
  for (const pair of F.OPPOSITES) for (const id of pair) assert.ok(KB.get(id), id);
});

test("teaching text with diagnoses is attached after the reveal only", () => {
  const record = records["case-g26-04"], evidence = engine.getCaseEvidence(record);
  const s = say(cards(record.id), { "image-quality": "adequate", pigment: "red_purple", "acral-pores": "no_pores", "recognise-parallel-ridge-pattern": "yes" });
  for (const language of ["en", "tr", "de"]) {
    const before = engine.getEducationalFeedback(s, evidence, { language }), after = engine.getEducationalFeedback(s, engine.revealCase(evidence, record), { language });
    assert.equal(before.contradicted[0].teaching, null);
    const teaching = after.contradicted[0].teaching;
    assert.equal(teaching.confusedWith.name, KB.get(teaching.confusedWith.structureId).name[language]);
    assert.equal(teaching.distinction, engine.getComparison("parallel-ridge-pattern", teaching.confusedWith.structureId, language).keyDifference);
    for (const field of ["clue", "commonMistake", "limitation", "distinction", "check"]) assert.ok(teaching[field].length > 5, field);
  }
});

test("evidence and feedback before the reveal carry locators but no source text", () => {
  for (const id of PILOT.ids) {
    const evidence = engine.getCaseEvidence(records[id]), text = JSON.stringify(evidence);
    for (const row of [...(SOURCES[id] || { statements: [] }).statements]) {
      if (row.publication) assert.ok(!text.includes(row.publication.states));
      if (row.recordText) assert.ok(!text.includes(row.recordText.quote));
    }
  }
});

test("tips before an answer name lookalikes and no diagnosis", () => {
  const names = Object.values(KB.DIAGNOSES).flatMap(row => Object.values(row.label)).filter(name => name.length > 5).map(name => name.toLowerCase());
  for (const id of KB.ids) for (const language of ["en", "tr", "de"]) {
    const tips = engine.getRecognitionTips(id, language), text = JSON.stringify([tips.name, tips.lookalikes]).toLowerCase();
    assert.equal(tips.lookalikes.length, KB.get(id).similarStructures.length);
    for (const name of names) assert.ok(!text.includes(name), id + ": " + name);
  }
});

test("follow-up questions depend on the learner's answers and never on the record", () => {
  const ids = s => plain(engine.getQuestions(s)).map(row => row.id);
  for (const id of ["case-g27-05", "case-g26-06", "case-g27-06", "case-g26-07"]) {
    const start = say(cards(id), { "image-quality": "adequate" });
    assert.ok(!ids(start).includes("nail-regularity"));
    assert.ok(ids(say(start, { "nail-lines": "yes" })).includes("nail-regularity"), id);
    assert.ok(!ids(say(start, { "nail-lines": "no" })).includes("nail-regularity"), id);
    assert.deepEqual(ids(cards(id, { diagnosisLabel: "Melanoma" })), ids(engine.createSession({ anatomicalSite: "Nail unit", presentation: "cards" })));
  }
  // A changed first answer removes the follow-up answer.
  const s = say(cards("case-g26-06"), { "image-quality": "adequate", "nail-lines": "yes", "nail-regularity": "irregular-nail-lines" });
  assert.equal(engine.getEducationalFeedback(s, engine.getCaseEvidence(records["case-g26-06"])).confirmedObservations.length, 2);
  assert.equal(say(s, { "nail-lines": "no" }).answers["nail-regularity"], undefined);
});

test("several acral patterns can be described together", () => {
  const start = say(engine.createSession({ anatomicalSite: "Palm" }), { "image-quality": "adequate", pigment: "melanin", "symmetry-structure": "no", "symmetry-colour": "no", "acral-pores": "on_pigment" });
  assert.deepEqual([...say(start, { "acral-lines": ["lattice-like-pattern", "parallel-furrow-pattern"] }).answers["acral-lines"].values], ["parallel-furrow-pattern", "lattice-like-pattern"]);
  assert.throws(() => say(start, { "acral-lines": ["no_order", "fibrillar-pattern"] }), error => error.code === "INVALID_ANSWER");
});

test("volar arm and cutaneous lip do not start the wrong special pathway", () => {
  const expected = { "Volar forearm": "trunk_extremity", "Volar aspect of the left forearm": "trunk_extremity", "Volar wrist": "trunk_extremity", "Volar index finger": "acral", "Cutaneous upper lip": "face", "Lower lip, vermilion": "mucosa", "Malar region": "face", Groin: "trunk_extremity" };
  for (const [site, code] of Object.entries(expected)) assert.equal(P.siteCode(site), code, site);
  assert.equal(new Set(P.SITES).size, P.SITES.length);
});

test("both audit reports match the data", () => {
  assert.equal(fs.readFileSync(science.REPORTS.matrix, "utf8"), science.renderMatrix(w), "run node dermoscopy-engine/audit-science.js --write");
  assert.equal(fs.readFileSync(science.REPORTS.knowledge, "utf8"), science.renderKnowledge(w), "run node dermoscopy-engine/audit-science.js --write");
});

test("the matrix uses the six states and leaves record findings unchanged", () => {
  for (const { caseId, cells } of science.matrix(w)) for (const cell of cells) {
    assert.ok(science.STATES.includes(cell.state));
    if (cell.baseline !== "undocumented") assert.equal(cell.state, cell.baseline, caseId + " " + cell.structureId);
    if (cell.state !== "undocumented") assert.ok(cell.recordPath || cell.publication, caseId + " " + cell.structureId);
  }
});

test("every structure on the clinician queue exists", () => {
  const text = fs.readFileSync(require("node:path").join(__dirname, "../docs/dermoscopy-engine/CLINICIAN-REVIEW-QUEUE.md"), "utf8");
  for (const id of PILOT.ids) assert.ok(text.includes(id), id);
  assert.doesNotMatch(text, /clinician reviewed: yes|reviewed by claude/i);
});
