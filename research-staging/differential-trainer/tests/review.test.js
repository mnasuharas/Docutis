"use strict";
/* node --test research-staging/differential-trainer/tests/review.test.js */
const test = require("node:test"), assert = require("node:assert/strict"), crypto = require("crypto"), fs = require("fs"), path = require("path"), { execFileSync } = require("child_process");
const here = path.resolve(__dirname, "..");
for (const file of ["data/comparisons.js", "data/cases.js", "data/references.js", "data/evidence.js", "i18n/en.js", "i18n/en-2.js", "i18n/de.js", "i18n/de-2.js", "i18n/tr.js", "i18n/tr-2.js", "i18n/review.js", "review-core.js"]) require(path.join(here, file));
const C = globalThis.DDX_REVIEW, pairs = globalThis.DDX_COMPARISONS, ids = new Set(pairs.map(p => p.id)), copy = value => JSON.parse(JSON.stringify(value));
const data = () => ({ i18n: copy(globalThis.DDX_I18N), cases: copy(globalThis.DDX_CASES), refs: copy(globalThis.DDX_REFERENCES), evidence: copy(globalThis.DDX_EVIDENCE) });
const pair = pairs[2], V = C.versions(pair, data());
const row = (extra = {}) => ({ id: "r-1", pairId: pair.id, scope: "content", verdict: "approved", version: V.content, at: "2026-12-26T12:00:00.000Z", reviewer: "Synthetic Reviewer", note: "", flags: [], attestation: C.ATTESTATION, ...extra });

test("SHA-256 equals the reference implementation", () => { for (let n = 0; n < 200; n += 1) { const text = "ğ€a".repeat(n); assert.equal(C.sha256(text), crypto.createHash("sha256").update(text).digest("hex")); } });
test("approval needs a direct human action, a name, the declaration and no open flag", () => {
  assert.throws(() => C.create(row())); assert.throws(() => C.create(row(), false)); assert.ok(C.create(row(), true));
  for (const bad of [{ reviewer: " " }, { attestation: null }, { flags: [`${pair.id}.clue`] }, { version: "x" }]) assert.throws(() => C.create(row(bad), true));
});
test("one approval is enough and is bound to the content version", () => {
  const history = [C.create(row(), true)]; assert.equal(C.status(history, pair.id, "content", V.content).state, "approved"); assert.equal(C.status(history, pair.id, "tr", V.tr).state, "open");
  const change = [d => { d.i18n.en.pairs[pair.id].clue += "."; }, d => { d.cases[pair.target].image.sha256 = "0"; }, d => { d.cases[pair.other].verification.tier = "lesion2"; }, d => { d.evidence[pair.refs[0]].limits += "."; }];
  for (const edit of change) { const d = data(); edit(d); assert.equal(C.status(history, pair.id, "content", C.versions(pair, d).content).state, "outdated"); }
  assert.notEqual(C.versions({ ...pair, scored: false }, data()).content, V.content); assert.notEqual(C.versions({ ...pair, difficulty: 1 + pair.difficulty % 3 }, data()).content, V.content);
});
test("a translation has its own version", () => {
  const d = data(); d.i18n.tr.pairs[pair.id].trap += "."; const next = C.versions(pair, d); assert.equal(next.content, V.content); assert.equal(next.de, V.de); assert.notEqual(next.tr, V.tr);
});
test("history is kept, merged without duplicates and marked as imported", () => {
  const first = C.create(row({ verdict: "changes_requested", note: "x", attestation: null }), true), second = C.create(row({ id: "r-2", at: "2026-12-26T13:00:00.000Z" }), true);
  assert.equal(C.status([first, second], pair.id, "content", V.content).state, "approved"); assert.throws(() => { "use strict"; first.verdict = "approved"; });
  const file = copy(C.exportFile([first, second, { bad: 1 }], "2026-12-26T14:00:00.000Z")), merged = C.merge([first], file, ids); assert.deepEqual([merged.added, merged.dropped, merged.history.length], [1, 1, 2]); assert.equal(merged.history[1].imported, true);
  assert.throws(() => C.merge([], { format: "other" }, ids));
});
test("dashboard wording is complete in three languages", () => { const I = globalThis.DDX_REVIEW_I18N, keys = Object.keys(I.en).sort(); for (const lang of ["de", "tr"]) { assert.deepEqual(Object.keys(I[lang]).sort(), keys); assert.ok(Object.values(I[lang]).every(Boolean)); } });
test("no decision file is tracked and no production key is touched", () => {
  assert.equal(execFileSync("git", ["-C", here, "ls-files", "*.json"], { encoding: "utf8" }).trim(), "");
  const code = fs.readFileSync(path.join(here, "review.js"), "utf8") + fs.readFileSync(path.join(here, "review-core.js"), "utf8");
  assert.deepEqual([...new Set(code.match(/"docutis-[a-z0-9-]+"/g))].sort(), ['"docutis-ddx-review"', '"docutis-ddx-trainer-review-v1"', '"docutis-human-clinical-review-v1"']);
  assert.doesNotMatch(code, /fetch\(|XMLHttpRequest|sendBeacon|WebSocket|innerHTML|serviceWorker|indexedDB|sessionStorage/);
});
