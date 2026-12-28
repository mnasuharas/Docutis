"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const { load } = require("../dermoscopy-engine/audit-cases.js");
const w = load(), engine = w.DOCUTIS_DERMOSCOPY_ENGINE, P = w.DOCUTIS_DERMO_PATHWAYS, Q = w.DOCUTIS_DERMO_QUESTIONS, KB = w.DOCUTIS_DERMO_KB;
const plain = value => JSON.parse(JSON.stringify(value));
const pathway = context => engine.getProgress(engine.createSession(context)).pathway;
const say = (session, answers) => Object.entries(answers).reduce((s, [questionId, value]) => engine.submitObservation(s, { questionId, value }), session);

test("recorded sites lead to their own pathway", () => {
  const expected = {
    "Fifth left finger, nail unit": "nail", "Volar fingertip, acral skin": "acral", "Heel, plantar sole": "acral", "Palmar crease of the left fifth digit, palm side": "acral",
    "Face, periorbital region": "facial_pigmented", "Left ala of the nose": "facial_pigmented", "Lower lip, vermilion": "mucosal", "Posterior trunk": "general_pigmented", "Scalp vertex": "general_pigmented"
  };
  for (const [site, id] of Object.entries(expected)) assert.equal(pathway({ anatomicalSite: site }), id, site);
});

test("vague or missing sites use the neutral general pathway", () => {
  for (const site of [undefined, "", "Not specified; dermoscopic close-up", "Head and neck", "Feet", "Skin, site not reported in the figure caption"]) assert.equal(pathway({ anatomicalSite: site }), "general_pigmented", String(site));
  assert.equal(P.siteCode("Limb; exact site not specified"), "trunk_extremity");
  assert.equal(pathway(), "general_pigmented");
});

test("every recorded site in the library resolves", () => {
  for (const record of Object.values(w.DOCUTIS_CASE_DETAILS)) assert.ok(P.SITES.includes(P.siteCode(record.patientContext.anatomicalSite)), record.id);
});

test("without a site the learner may recognise a special one", () => {
  const s = engine.submitObservation(engine.createSession({}), { questionId: "image-quality", value: "adequate" });
  assert.equal(engine.getNextQuestion(s).id, "site-seen");
  const seen = value => engine.getProgress(engine.submitObservation(s, { questionId: "site-seen", value }));
  assert.equal(seen("skin_markings").pathway, "acral");
  assert.equal(seen("skin_markings").pathwayReason, "learner_observation");
  assert.equal(seen("no_sign").pathway, "general_pigmented");
  assert.equal(seen("unsure").pathway, "general_pigmented");
  const known = engine.createSession({ anatomicalSite: "Back" });
  assert.ok(!plain(engine.getScreen(known)).questions.some(q => q.id === "site-seen"), "a known site is not asked again");
});

test("special sites keep their pathway whatever the colour is", () => {
  for (const [site, id] of [["Sole", "acral"]]) for (const colour of ["melanin", "red_purple", "no_pigment"]) {
    const s = say(engine.createSession({ anatomicalSite: site }), { "image-quality": "adequate", pigment: colour });
    assert.equal(engine.getProgress(s).pathway, id, colour);
  }
});

test("a pathway can be requested and all eight are offered", () => {
  const rows = engine.getAvailablePathways({ anatomicalSite: "Nail unit" }, "de");
  assert.equal(rows.length, 8);
  assert.deepEqual(plain(rows).filter(row => row.suggested).map(row => row.id), ["nail"]);
  assert.equal(rows.find(row => row.id === "mucosal").limitedEvidence, true);
  for (const { id } of rows) assert.equal(pathway({ requestedPathway: id, anatomicalSite: "Back" }), id);
});

test("pathways ask different questions and stay independent", () => {
  const own = id => new Set(Q.questions.filter(row => row.pathways !== "all" && row.pathways.includes(id) && row.level >= 2).map(row => row.id));
  const sets = ["general_pigmented", "facial_pigmented", "acral", "nail", "vascular", "mucosal"].map(own);
  sets.forEach((a, i) => { assert.ok(a.size > 0); sets.slice(i + 1).forEach(b => assert.ok([...a].every(id => !b.has(id)))); });
});

test("the diagnosis has no influence on path, questions or tips", () => {
  const variants = [{}, { diagnosis: "Melanoma", diagnosisLabel: "Melanoma", diseaseId: "cutaneous-melanoma", category: "Melanoma" }, { diagnosis: "Naevus", diagnosisLabel: "Naevus", diseaseId: "melanocytic-nevus", category: "Benign" }];
  const run = extra => {
    let s = engine.createSession({ caseId: "case-a-1", anatomicalSite: "Back", ...extra }), q; const seen = [];
    while ((q = engine.getNextQuestion(s))) { seen.push(plain(q)); s = engine.submitObservation(s, { questionId: q.id, value: q.type === "multiple" ? q.options.slice(0, 3).map(o => o.id) : q.options[0].id }); }
    return seen;
  };
  const [a, b, c] = variants.map(run);
  assert.deepEqual(a, b); assert.deepEqual(b, c);
  const s = engine.createSession({ ...variants[1], title: "secret title", presentationNotes: "secret note" });
  assert.deepEqual([...s.ignoredContextFields], ["category", "diagnosis", "diagnosisLabel", "diseaseId", "presentationNotes", "title"]);
  assert.doesNotMatch(JSON.stringify(s), /Melanoma|secret/);
});

test("questions name structures, not diagnoses", () => {
  const names = Object.values(KB.DIAGNOSES).flatMap(row => Object.values(row.label)).filter(name => name.length > 5 && !/^(Injury|Yaralanma|Verletzung)$/.test(name)).map(name => name.toLowerCase());
  for (const row of Q.questions) {
    const text = JSON.stringify([row.text, row.hint, row.options.map(o => o.label)]).toLowerCase();
    for (const name of names) assert.ok(!text.includes(name), row.id + ": " + name);
  }
});

test("every structure that a case can document is reachable, and options point to known structures", () => {
  const offered = new Set(Q.questions.flatMap(row => [row.structureId, ...row.options.map(o => o.structureId)]).filter(Boolean));
  for (const id of offered) assert.ok(KB.get(id), id);
  for (const row of KB.structures.filter(item => item.caseFeedbackEligible)) assert.ok(offered.has(row.id), row.id + " is never asked");
  for (const row of Q.questions) {
    assert.equal(new Set(row.options.map(o => o.id)).size, row.options.length, row.id);
    for (const rule of row.when) { const gate = Q.get(rule.question); assert.ok(gate, row.id); rule.in.forEach(id => assert.ok(gate.options.some(o => o.id === id), row.id + ": " + id)); }
  }
});

test("histopathology is never required", () => {
  assert.doesNotMatch(JSON.stringify(Q.questions), /histopatholog|histolog|biops/i);
  const s = engine.createSession({ anatomicalSite: "Back", modalities: ["dermoscopy"] });
  assert.ok(engine.getNextQuestion(s));
  const tips = engine.getRecognitionTips("arborizing-vessels", "en");
  assert.equal("explanation" in tips, false);
  assert.equal("associatedDiagnoses" in tips, false);
});
