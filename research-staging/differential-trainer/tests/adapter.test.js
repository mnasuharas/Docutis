"use strict";
/* node --test research-staging/differential-trainer/tests/adapter.test.js */
const test = require("node:test"), assert = require("node:assert/strict"), fs = require("fs"), os = require("os"), path = require("path"), { execFileSync } = require("child_process");
const here = path.resolve(__dirname, ".."), root = path.resolve(here, "../..");
for (const file of ["data/comparisons.js", "data/cases.js", "data/lesions.js", "engine.js", "adapter.js"]) require(path.join(here, file));
const { DDX_COMPARISONS: pairs, DDX_CASES: cases, DDX_LESIONS: LES, DDX_ENGINE: E, DDX_ADAPTER: A } = globalThis;
const familyOf = id => LES.groupOf(cases[id]), info = { pairs, familyOf: id => LES.familyOf(cases[id]), lesionOf: LES.lesionOf };
/* The engine's own code is loaded from its branch into a temporary folder. It is never copied into this module. */
let engine = null;
try {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "ddx-le-")), tar = path.join(dir, "le.tar");
  execFileSync("git", ["-C", root, "archive", "-o", tar, "origin/research/personal-learning-engine-v01", "research-staging/learning-engine/src", "research-staging/learning-engine/data"], { stdio: "ignore" });
  execFileSync("tar", ["-xf", tar, "-C", dir]); const base = path.join(dir, "research-staging/learning-engine");
  engine = { model: require(path.join(base, "src/model.js")), taxonomy: require(path.join(base, "data/taxonomy.js")), scheduler: require(path.join(base, "src/scheduler.js")), analytics: require(path.join(base, "src/analytics.js")) };
  process.on("exit", () => fs.rmSync(dir, { recursive: true, force: true }));
} catch { /* branch missing: the compatibility tests are skipped */ }

function run(entry, extra = {}) {
  let now = Date.UTC(2026, 11, 26, 12); const log = A.create({ clock: () => (now += 1000), token: "t", familyOf, synthetic: true });
  const pair = pairs.find(p => p.id === entry.pair), item = E.createItem(pair, entry.mode, E.seeded(3), info); item.review = Boolean(extra.review);
  const right = E.sideOf(item, item.ask), answer = { right, wrong: right === "A" ? "B" : "A" }[entry.answer] || entry.answer;
  log.sessionStarted({ mode: entry.mode, exercises: 1, heldBack: 0 });
  const ctx = log.comparisonStarted(item, pair, Boolean(extra.filtered)); log.imagesDisplayed(ctx); log.imagesDisplayed(ctx);
  if (extra.hint) { log.hint(ctx); log.hint(ctx); }
  if (["C", "E"].includes(entry.mode)) log.firstImpression(ctx, answer);
  const grade = E.grade(item, pair, answer); log.finalAnswer(ctx, answer, entry.confidence, grade, 20); log.answerRevealed(ctx);
  log.sessionCompleted(E.summarize([{ pairId: pair.id, ...grade, confidence: entry.confidence, review: item.review }]));
  return { log, item, pair, attempts: log.events.filter(e => e.kind === "attempt") };
}
const F = require("./fixtures.js"), fixture = name => F.find(f => f.name === name);

test("all requested moments are recorded", () => {
  const types = run(fixture("wrong answer"), { hint: true }).log.records.map(r => r.type);
  for (const type of ["session_started", "comparison_started", "images_displayed", "hint", "final_answer", "incorrect_comparison", "answer_revealed", "session_completed"]) assert.equal(types.filter(x => x === type).length, 1, type);
  assert.ok(run(fixture("guided comparison")).log.records.some(r => r.type === "first_impression"));
});
test("both sides of a comparison are tracked with their own case id", () => {
  for (const entry of F) { const { log, pair } = run(entry); for (const kind of ["image", "reveal"]) assert.deepEqual(log.events.filter(e => e.kind === kind).map(e => e.caseId).sort(), [pair.target, pair.other].sort(), entry.name); }
});
test("right, wrong and undecided answers stay different", () => {
  assert.deepEqual(run(fixture("correct answer")).attempts.map(e => e.outcome), ["correct", "correct"]);
  const wrong = run(fixture("wrong answer")).attempts; assert.deepEqual(wrong.map(e => e.outcome), ["incorrect", "incorrect"]);
  for (const e of wrong) assert.notEqual(e.pick, familyOf(e.caseId));
  const held = run(fixture("holds back although a finding helps")); assert.deepEqual(held.attempts.map(e => [e.outcome, e.pick]), [["insufficient", null], ["insufficient", null]]);
  assert.equal(held.log.records.find(r => r.type === "diagnostic_uncertainty").response, "cautious"); assert.ok(!held.log.records.some(r => r.type === "incorrect_comparison"));
  const fair = run(fixture("holds back when the images do not decide")); assert.equal(fair.log.records.find(r => r.type === "diagnostic_uncertainty").response, "appropriate"); assert.ok(fair.attempts.every(e => e.outcome === "insufficient"));
});
test("no recognition is credited without support", () => {
  for (const name of ["picks a side when the images do not decide", "names a finding", "guided comparison", "pair without histopathology"]) assert.equal(run(fixture(name)).attempts.length, 0, name);
});
test("a comparison is never reported as blind; review, hint and filter are named", () => {
  assert.deepEqual(run(fixture("correct answer")).attempts[0].reasons, ["reported_not_blind"]);
  const { attempts } = run(fixture("correct answer"), { review: true, hint: true, filtered: true });
  for (const e of attempts) { assert.equal(e.blind, false); assert.deepEqual(e.reasons.slice().sort(), ["hint", "reported_not_blind", "revealed", "targeted_queue"]); assert.equal(e.retry, true); }
});
test("event ids are unique and fixtures are marked synthetic", () => {
  for (const entry of F) { const { log } = run(entry, { hint: true }); assert.equal(new Set(log.events.map(e => e.id)).size, log.events.length); assert.ok(log.events.every(e => e.synthetic)); }
});
test("the learning engine accepts every event unchanged", t => {
  if (!engine) { t.skip("learning-engine branch not available"); return; }
  for (const entry of F) for (const extra of [{}, { review: true, hint: true, filtered: true }]) for (const event of run(entry, extra).log.events) {
    const clean = engine.model.cleanEvent(event); assert.ok(clean, JSON.stringify(event)); for (const [key, value] of Object.entries(event)) if (value !== null) assert.deepEqual(clean[key], value, `${entry.name} ${key}`);
  }
});
test("diagnosis groups equal the taxonomy of the learning engine", t => {
  if (!engine) { t.skip("learning-engine branch not available"); return; }
  for (const record of Object.values(cases)) assert.equal(familyOf(record.id), engine.taxonomy.groupOf(record.sourceLabel), record.sourceLabel);
});

/* ---------- v0.2.1: effect on the learner's record, measured with the engine's own code ---------- */
const cleaned = (entry, extra) => run(entry, extra).log.events.map(e => engine.model.cleanEvent(e));
test("an accepted 'cannot be determined' never lowers the success rate or shortens the interval", t => {
  if (!engine) { t.skip("learning-engine branch not available"); return; }
  const fair = cleaned(fixture("holds back when the images do not decide")), attempts = fair.filter(e => e.kind === "attempt");
  assert.equal(attempts.length, 2); for (const e of attempts) { assert.equal(e.limited, true); assert.equal(engine.scheduler.grade(e), "open"); }
  const rows = engine.analytics.classify(fair), wrong = rows.filter(r => r.event.outcome === "incorrect"); assert.equal(wrong.length, 0);
  for (const card of engine.scheduler.replay(fair).values()) { assert.equal(card.errors, 0); assert.ok(card.interval >= 14, String(card.interval)); }
  /* Holding back on a pair whose images do support a side stays an ordinary "insufficient": no error, but an early review. */
  const held = cleaned(fixture("holds back although a finding helps")).filter(e => e.kind === "attempt"); assert.ok(held.every(e => !e.limited && engine.scheduler.grade(e) === "insufficient"));
});
test("ungraded and uncertain answers never create an error in the learner's record", t => {
  if (!engine) { t.skip("learning-engine branch not available"); return; }
  for (const pair of pairs) for (const mode of ["C", "D", "E"]) for (const answer of ["right", "wrong", "U"]) {
    if (!E.inMode(pair, mode) || (mode === "D" && pair.verdict === "separable")) continue;
    const events = cleaned({ pair: pair.id, mode, answer, confidence: "high" }); assert.ok(!events.some(e => e.kind === "attempt" && e.outcome !== "insufficient"), `${pair.id} ${mode} ${answer}`);
    for (const card of engine.scheduler.replay(events).values()) assert.equal(card.errors, 0);
  }
});
test("ddx-005 sends no attempt at all while it waits for the clinician", () => {
  for (const mode of ["C", "E"]) for (const answer of ["right", "wrong", "U"]) assert.equal(run({ pair: "ddx-005", mode, answer, confidence: "high" }).attempts.length, 0);
});
test("a mixed-up pair reaches the engine with recorded and chosen diagnosis", t => {
  if (!engine) { t.skip("learning-engine branch not available"); return; }
  const events = cleaned(fixture("wrong answer")), registry = { groupOfCase: familyOf };
  const found = events.filter(e => e.kind === "attempt").map(e => engine.analytics.pairOf(e, registry)); assert.equal(found.length, 2);
  for (const p of found) assert.deepEqual([p.recorded, p.picked].sort(), ["melanocytic-nevus", "melanoma"]);
});
test("a lesion already shown in another module is offered as review, also through its linked case", () => {
  const pair = pairs.find(p => p.id === "ddx-033"), foreign = ["case-b20261202-12"]; /* shown elsewhere under its other case id */
  const plan = E.planSession([pair], "A", E.seeded(1), info, new Set(foreign.map(LES.lesionOf))); assert.equal(plan.items[0].review, true);
  const log = run({ pair: "ddx-033", mode: "A", answer: "right", confidence: "high" }, { review: true }).log; assert.ok(log.events.filter(e => e.kind === "attempt").every(e => e.reasons.includes("revealed") && e.retry));
});

test("licence gate: a blocked, unknown or changed image takes its pairs away and nothing else", () => {
  const records = Object.values(cases).map((item, i) => ({ assetId: `T-${i}`, path: item.image.src, SHA256: item.image.sha256, permittedUses: ["free-academy"] })), use = "free-academy", gate = options => globalThis.DDX_ADAPTER.availablePairs(pairs, cases, { records, use, ...options });
  const src = cases["case-g25-05"].image.src, ids = result => result.withdrawn.map(row => row.pairId), swap = change => records.map(r => r.path === src ? { ...r, ...change } : r);
  assert.equal(gate({}).open.length, 48); assert.deepEqual(ids(gate({ hidden: [src] })), ["ddx-007", "ddx-008"]); assert.equal(gate({ hidden: [src] }).open.length, 46);
  assert.deepEqual(ids(gate({ records: records.filter(r => r.path !== src) })), ["ddx-007", "ddx-008"]);
  assert.equal(gate({ records: swap({ SHA256: "0" }) }).withdrawn[0].reasons[0].code, "file_changed"); assert.equal(gate({ records: swap({ permittedUses: [] }) }).withdrawn[0].reasons[0].code, "use_not_permitted");
  for (const options of [{ records: null }, { use: undefined }, { use: "paid-academy" }]) assert.equal(gate(options).open.length, 0);
});
test("asset table lists every image with its current hash, cases and pairs and gives no commercial approval", () => {
  const fs = require("fs"), path = require("path"), lines = fs.readFileSync(path.join(__dirname, "../reports/ASSET-CASE-IDS.csv"), "utf8").trim().split("\r\n").slice(1); assert.equal(lines.length, Object.keys(cases).length);
  for (const item of Object.values(cases)) { const line = lines.find(text => text.includes(`"${item.id}"`)), own = pairs.filter(p => [p.target, p.other].includes(item.id)).map(p => p.id).join(" "); assert.ok(line && line.includes(item.image.sha256) && line.includes(item.image.src) && line.includes(`"${own}"`) && line.endsWith('"none given by this module"'), item.id); }
});
