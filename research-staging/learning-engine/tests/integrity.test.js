"use strict";
const test = require("node:test"), assert = require("node:assert/strict");
const fs = require("node:fs"), path = require("node:path");
const { integrity, confidence, links, load, bench, root } = require("./helpers");
const lesionOf = integrity.lesionIndex(links);
const state = (events = [], extra = {}) => ({ events, prior: [], historyBasis: "imported", ...extra });
const ev = (kind, caseId = "case-a", source = "engine") => ({ kind, caseId, source });
const why = (s, ctx, id = "case-a") => integrity.assess(id, s, ctx, lesionOf).reasons;

test("an untouched case with a known history is blind", () => assert.deepEqual(integrity.assess("case-a", state()), { blind: true, reasons: [] }));
test("image exposure and a first impression do not reveal a diagnosis", () => assert.deepEqual(why(state([ev("image"), ev("impression")])), []));
test("reveal, hint, repeat and targeted queue each remove the blind flag", () => {
  assert.deepEqual(why(state([ev("reveal")])), ["revealed"]);
  assert.deepEqual(why(state([ev("reveal", "case-a", "atlas")])), ["revealed_elsewhere"]);
  assert.deepEqual(why(state([ev("hint", "case-a", "focus")])), ["hint"]);
  assert.deepEqual(why(state([ev("attempt", "case-a", "blick")])), ["repeat"]);
  assert.deepEqual(why(state(), { targeted: true }), ["targeted_queue"]);
  assert.deepEqual(why(state([ev("reveal", "case-b")])), [], "another case has no effect");
});
test("undetermined history is never blind", () => {
  for (const basis of ["unset", "unknown", undefined, "anything"]) assert.deepEqual(why(state([], { historyBasis: basis })), ["unknown_history"]);
  assert.deepEqual(why(state([], { prior: ["case-a"] })), ["unknown_history"]);
  assert.deepEqual(why(state(), { storageOk: false }), ["storage"]);
  assert.deepEqual(why(state(), { reported: false }), ["reported_not_blind"]);
});
test("a linked lesion shares exposure in both directions", () => {
  assert.deepEqual(why(state([ev("reveal", "case-g26-01", "atlas")]), {}, "case-b20261202-12"), ["revealed_linked"]);
  assert.deepEqual(why(state([ev("attempt", "case-b20261202-13", "blick")]), {}, "case-g26-02"), ["repeat_linked"]);
  assert.deepEqual(why(state([], { prior: ["case-b20261202-12"] }), {}, "case-g26-01"), ["unknown_history"]);
  assert.deepEqual(why(state([ev("reveal", "case-g26-02")]), {}, "case-g26-01"), [], "two lesions of one figure stay separate");
});
test("lesion links are backed by the case records and unverified links are ignored", () => {
  const { window: w } = load();
  for (const link of links) {
    const [a, b] = link.caseIds.map(id => w.DOCUTIS_CASE_DETAILS[id]);
    const panels = c => c.images.map(i => /Figure 2 panel [a-d]/.exec(i.attribution)[0]).join();
    assert.equal(a.images[0].sourceUrl, link.source); assert.equal(b.images[0].sourceUrl, link.source);
    assert.equal(panels(a), panels(b));
    for (const key of ["diagnosisLabel", "diseaseId"]) assert.equal(a[key], b[key]);
    assert.equal(a.patientContext.anatomicalSite, b.patientContext.anatomicalSite);
    assert.equal(a.patientContext.ageBand, b.patientContext.ageBand);
    for (const c of [a, b]) for (const i of c.images) assert.ok(fs.existsSync(path.join(root, i.src)));
  }
  assert.equal(integrity.lesionIndex([{ lesionId: "case-x", caseIds: ["case-x", "case-y"], verified: false }])("case-y"), "case-y");
});
test("one lesion with two case ids has one card and appears once in a queue", () => {
  const b = bench();
  assert.equal(b.registry.lesions.length, b.registry.cases.size - links.length);
  b.answer("case-g26-01", "correct", { confidence: "high" });
  assert.equal(b.engine.card("case-b20261202-12").attempts, 1);
  const second = b.answer("case-b20261202-12", "correct");
  assert.equal(second.blind, false);
  assert.ok(second.reasons.includes("repeat_linked"));
});
test("live session: first answer blind, repeat and disease queue not", () => {
  const b = bench(), [x, y] = b.registry.lesions;
  assert.equal(b.answer(x, "correct").blind, true);
  b.days(3);
  const again = b.answer(x, "correct");
  assert.deepEqual([again.blind, again.reasons.includes("repeat"), again.reasons.includes("revealed")], [false, true, true]);
  assert.deepEqual(b.answer(y, "correct", { targeted: true }).reasons, ["hint", "targeted_queue"]);
  assert.deepEqual(["group", "family", "pattern"].map(k => b.registry.targeted({ [k]: "x" })), [true, true, true]);
  assert.equal(b.registry.targeted({ modality: "clinical", level: "advanced", module: "blick" }), false);
});
test("without a stated history no answer counts as blind", () => {
  const b = bench({ basis: null });
  assert.deepEqual(b.answer(b.registry.lesions[0], "correct").reasons, ["unknown_history"]);
});

/* ---------- confidence ---------- */
test("all existing scales map to three ordinal levels", () => {
  const lv = (v, s) => confidence.normalize(v, s).level;
  assert.deepEqual([lv("low", "focus-3"), lv("mid", "focus-3"), lv("high", "focus-3")], ["low", "medium", "high"]);
  assert.deepEqual([lv("1", "blick-3"), lv(2, "blick-3"), lv("3", "blick-3")], ["low", "medium", "high"]);
  assert.deepEqual([lv("unsure", "insitu-2"), lv("sure", "insitu-2")], ["low", "high"]);
  assert.equal(confidence.fromHistory("blick", "2").scale, "blick-3");
});
test("missing or unknown confidence is unavailable, never low", () => {
  for (const v of [null, undefined, "", "0", "certain", "constructor", "__proto__"]) assert.equal(confidence.normalize(v).level, null, String(v));
  assert.equal(confidence.category("correct", null), "unavailable");
  assert.equal(confidence.category("incorrect", null), "unavailable");
  assert.equal(confidence.category("insufficient", "high"), "insufficient");
  assert.equal(confidence.category("incorrect", "high"), "incorrect_high");
  assert.equal(confidence.category("correct", "medium"), "medium");
});
