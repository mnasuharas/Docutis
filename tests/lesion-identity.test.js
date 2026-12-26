"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const lesions = require("../lesion-identity");
const createHistory = require("../learning-history");
const continuity = require("../academy-continuity");
const tracker = require("../weak-spot");
const engine = require("../training-engine");
const { loadCaseData } = require("../scripts/case");
const { loadPatternData } = require("../scripts/pattern");

const root = path.join(__dirname, "..");
const read = file => fs.readFileSync(path.join(root, file), "utf8");
const PAIRS = [["case-g26-01", "case-b20261202-12"], ["case-g26-02", "case-b20261202-13"]];
const BOTH_WAYS = PAIRS.flatMap(([a, b]) => [[a, b], [b, a]]);
const data = loadCaseData();
const byId = new Map(data.cases.map(item => [item.id, item]));
const memory = (entries = {}) => ({ entries, getItem: key => entries[key] ?? null, setItem: (key, value) => { entries[key] = String(value); }, removeItem: key => { delete entries[key]; } });
const attempt = (caseId, token = "one", source = "focus") => ({ caseId, source, token, kind: "attempt", final: "correct" });
const panels = item => item.images.map(image => image.attribution.match(/Figure (\d+) panel (\w)/).slice(1).join(""));
function load(file, name) {
  const context = { window: {} };
  vm.runInNewContext(read(file), context, { filename: file });
  return context.window[name];
}

test("only the two confirmed duplicate pairs are linked, each with evidence that matches the case records", () => {
  assert.deepEqual(lesions.LINKS.map(row => [...row.caseIds]), PAIRS);
  for (const row of lesions.LINKS) {
    assert.equal(row.verified, true);
    assert.ok(row.basis && row.panels);
    const [first, second] = row.caseIds.map(id => byId.get(id));
    assert.ok(first && second, "both original records stay in the library");
    assert.equal(row.lesionId, first.id);
    assert.equal(first.diagnosisLabel, second.diagnosisLabel);
    assert.equal(first.patientContext.anatomicalSite, second.patientContext.anatomicalSite);
    assert.equal(first.patientContext.ageBand, second.patientContext.ageBand);
    for (const image of [...first.images, ...second.images]) assert.equal(image.sourceUrl, row.source);
    assert.deepEqual(panels(first), panels(second), "same panels of the same figure");
  }
  assert.equal(new Set(lesions.LINKS.flatMap(row => row.caseIds)).size, 4, "no case belongs to two lesions");
});

test("unrelated lesions stay separate, even from the same figure, patient or diagnosis", () => {
  const linked = new Set(PAIRS.flat());
  for (const item of data.cases) if (!linked.has(item.id)) {
    assert.equal(lesions.idOf(item.id), item.id);
    assert.deepEqual([...lesions.members(item.id)], [item.id]);
  }
  assert.equal(lesions.same("case-g26-01", "case-g26-02"), false, "two lesions of one figure");
  assert.equal(lesions.same("case-b20261202-12", "case-b20261202-13"), false);
  const api = createHistory(memory());
  api.append(attempt("case-g26-01"));
  api.expose("case-g26-01", "focus");
  for (const item of data.cases) if (!lesions.same(item.id, "case-g26-01")) assert.equal(api.status(item.id).blind, true, item.id);
});

test("a second answer to the same lesion is never a second blind score, in either order and in any module", () => {
  for (const [first, second] of BOTH_WAYS) for (const source of ["focus", "training", "practice", "blick"]) {
    const storage = memory(), api = createHistory(storage);
    assert.equal(api.append(attempt(first)).blind, true);
    const again = createHistory(storage).append(attempt(second, "two", source));
    assert.equal(again.blind, false, `${first} then ${second} in ${source}`);
    assert.equal(again.repeat, true);
    assert.equal(again.caseId, second, "the event keeps the id that was answered");
    assert.equal(api.read().events.filter(event => event.blind).length, 1);
  }
});

test("exposure, hints and earlier progress carry over to the duplicate", () => {
  for (const [first, second] of BOTH_WAYS) {
    for (const source of ["atlas", "case", "contrast"]) {
      const exposed = createHistory(memory());
      exposed.expose(first, source);
      assert.equal(exposed.status(second).exposed, true);
      assert.equal(exposed.append(attempt(second)).blind, false);
    }
    const hinted = createHistory(memory());
    hinted.append({ caseId: first, source: "focus", kind: "hint" });
    assert.equal(hinted.append(attempt(second)).hint, true);
    assert.equal(hinted.append(attempt(second, "two")).blind, false);
    for (const old of [
      { "docutis-weak-spot-v1": JSON.stringify({ cases: { [first]: {} } }) },
      { "docutis-ac-atlas-revealed-v1": JSON.stringify([first]) }
    ]) assert.equal(createHistory(memory(old)).append(attempt(second)).blind, false);
    const local = memory();
    continuity.markAtlasRevealed(first, local);
    assert.equal(continuity.isAtlasRevealed(second, local), true);
    assert.deepEqual(continuity.getAtlasRevealed(local), [first], "the stored list is not rewritten");
  }
});

test("a history from before the link is kept byte for byte and new answers are added after it", () => {
  const [first, second] = PAIRS[0];
  const event = (caseId, at) => ({ id: `focus:${caseId}:attempt:t${at}`, token: `t${at}`, source: "focus", caseId, kind: "attempt", at,
    prior: false, exposed: false, repeat: false, hint: false, blind: true, final: "correct" });
  const saved = { version: 2, events: [event(first, 1), event(second, 2)], prior: [], seen: [first, second] };
  const raw = JSON.stringify(saved), storage = memory({ "docutis-learning-v2": raw });
  const api = createHistory(storage);
  api.read();
  api.status(first);
  api.status(second);
  assert.equal(storage.entries["docutis-learning-v2"], raw);
  assert.equal(api.append(attempt(second, "new")).blind, false);
  const after = JSON.parse(storage.entries["docutis-learning-v2"]);
  assert.deepEqual(after.events.slice(0, 2), saved.events);
  assert.deepEqual(after.seen, saved.seen);
  api.expose(PAIRS[1][0], "atlas");
  api.expose(PAIRS[1][1], "atlas");
  assert.deepEqual(api.read().seen.slice(2), PAIRS[1], "each id that was really shown is recorded");
});

test("without the lesion list no answer is counted as blind", () => {
  const window = { localStorage: memory(), sessionStorage: memory() };
  vm.runInNewContext(read("learning-history.js"), { window });
  assert.equal(window.DOCUTIS_HISTORY.append(attempt("case-g25-01")).blind, false);
  const complete = { localStorage: memory(), sessionStorage: memory() };
  for (const file of ["lesion-identity.js", "learning-history.js"]) vm.runInNewContext(read(file), { window: complete });
  assert.equal(complete.DOCUTIS_HISTORY.append(attempt("case-g25-01")).blind, true);
  assert.equal(complete.DOCUTIS_HISTORY.append(attempt("case-g26-01")).blind, true);
  assert.equal(complete.DOCUTIS_HISTORY.append(attempt("case-b20261202-12")).blind, false);
});

test("every page loads the lesion list before the learning history, with one stamp per file", () => {
  for (const file of ["index.html", "blickdiagnosen.html"]) {
    const page = read(file).replace(/<template[\s\S]*?<\/template>/g, "");
    assert.ok(page.indexOf("lesion-identity.js?v=") > 0 && page.indexOf("lesion-identity.js?v=") < page.indexOf("learning-history.js?v="), file);
  }
  const pages = read("index.html") + read("blickdiagnosen.html");
  for (const file of ["lesion-identity", "learning-history", "academy-continuity", "weak-spot"]) {
    assert.equal(new Set(pages.match(new RegExp(`"${file}\\.js\\?v=[\\w-]+`, "g"))).size, 1, file);
  }
});

test("a list keeps one record per lesion in place, preferring the requested id", () => {
  const [first, second] = PAIRS[0];
  assert.deepEqual(lesions.unique(["case-a", second, "case-b", first, "case-a"]), ["case-a", first, "case-b"]);
  assert.deepEqual(lesions.unique([first, "case-a", second], [second]), [second, "case-a"]);
  assert.deepEqual(lesions.unique([second, "case-a"], [first]), [second, "case-a"], "never adds a case the list did not hold");
  assert.deepEqual(lesions.unique(["case-g26-01", "case-g26-02"]), ["case-g26-01", "case-g26-02"]);
  assert.equal(lesions.unique(data.cases.map(item => item.id)).length, data.cases.length - PAIRS.length);
});

test("the review order holds each lesion once and uses progress saved under either id", () => {
  const now = Date.UTC(2026, 11, 26);
  for (const [seen] of BOTH_WAYS) {
    const store = memory(), first = lesions.idOf(seen);
    tracker.record({ caseId: seen, diagnosis: "A", category: "B", chosen: "C", correct: false, at: now }, store);
    const saved = store.entries[tracker.STORAGE_KEY];
    const ranked = tracker.queue(["case-g25-01", ...lesions.members(seen)], store, now);
    assert.deepEqual(ranked.map(row => row.id), [first, "case-g25-01"]);
    assert.equal(ranked[0].misses, 1);
    assert.equal(ranked[0].unseen, false);
    assert.equal(store.entries[tracker.STORAGE_KEY], saved, "ranking does not change saved progress");
  }
});

test("Focus sets hold each lesion once, except that a requested case is always kept", () => {
  const saved = { window: global.window, modules: [require.resolve("../focus-app")] };
  const local = memory();
  const wide = PAIRS.flat();
  global.window = { DOCUTIS_CASES: data, DOCUTIS_LESIONS: lesions, DOCUTIS_WEAK_SPOT: { queue: ids => tracker.queue(ids, local) },
    DOCUTIS_CONTINUITY: { getBookmarks: () => wide } };
  saved.modules.forEach(file => { delete require.cache[file]; });
  try {
    const focus = require("../focus-app");
    for (const mode of ["core", "paired", "melanoma", "context", "all", "saved"]) {
      const queue = focus.buildQueueForMode(mode);
      assert.equal(new Set(queue.map(lesions.idOf)).size, queue.length, mode);
    }
    assert.equal(focus.buildQueueForMode("all").length, data.cases.length - PAIRS.length);
    assert.deepEqual(focus.buildQueueForMode("saved"), PAIRS.map(pair => pair[0]));
    assert.deepEqual(wide, PAIRS.flat(), "both bookmarks remain");
    for (const [wanted, other] of BOTH_WAYS) {
      const queue = focus.buildQueueForMode("all", [wanted]);
      assert.ok(queue.includes(wanted) && !queue.includes(other));
    }
  } finally {
    if (saved.window === undefined) delete global.window; else global.window = saved.window;
    saved.modules.forEach(file => { delete require.cache[file]; });
  }
});

test("mixed training, quick rounds and the curated sets never hold the same lesion twice", () => {
  const training = load("training-data.js", "DOCUTIS_TRAINING_DATA");
  const context = engine.createContext(data, load("data.js", "DOCUTIS_DATA"), loadPatternData(), training);
  for (const pair of PAIRS) assert.equal(context.groups.get(pair[0]), context.groups.get(pair[1]));
  for (const blueprint of training.blueprints) for (const length of engine.availableLengths(context, blueprint.id)) for (let seed = 1; seed <= 25; seed += 1) {
    const ids = engine.composeSession(context, { blueprintId: blueprint.id, lengthId: length.id, seed }).items.map(item => item.caseId);
    assert.equal(new Set(ids.map(lesions.idOf)).size, ids.length, blueprint.id);
  }
  const single = (name, ids) => assert.equal(new Set(ids.map(lesions.idOf)).size, new Set(ids).size, name);
  single("Blickdiagnosen", load("blick-pool.js", "BLICK_POOL").flat(2));
  for (const file of ["balanced-clue-app.js", "transfer-practice.js", "pattern-exercise.js", "contrast-lab-data.js"]) {
    single(file, read(file).match(/case-[a-z]?\d*[\w-]+/g).filter(id => byId.has(id)));
  }
});
