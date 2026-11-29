"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");

const images = require("../insitu-images.js");
const notes = require("../insitu-notes.js");
const engine = require("../insitu-engine.js");
const study = require("../insitu-study.js");

const DAY = 86400000;
const NOW = Date.UTC(2026, 10, 29, 12, 0, 0);
function seeded(seed) {
  let a = seed >>> 0;
  return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
const first = predicate => images.find(predicate);
// Records one explicit classification answer, like the quiz does.
function answer(state, image, ok, at, extra) {
  const choice = ok ? image.cls : (image.cls === "in_situ" ? "benign" : "in_situ");
  return engine.record(state, image, choice, at, Object.assign({ decision: "biopsy", assessment: "classification", observation: null }, extra));
}

test("shuffle keeps every element exactly once and follows the random source", () => {
  const list = Array.from({ length: 50 }, (_, i) => i);
  const a = study.shuffle(list, seeded(7)), b = study.shuffle(list, seeded(7)), c = study.shuffle(list, seeded(8));
  assert.deepEqual(a.slice().sort((x, y) => x - y), list);
  assert.deepEqual(a, b);
  assert.notDeepEqual(a, c);
  assert.notDeepEqual(a, list);
  assert.deepEqual(list, Array.from({ length: 50 }, (_, i) => i), "the input is not changed");
});

test("weighted order puts heavy items first more often, but light items still come first sometimes", () => {
  const rng = seeded(11);
  const items = ["heavy", "light"];
  let heavyFirst = 0;
  for (let i = 0; i < 1000; i += 1) if (study.weightedOrder(items, item => item === "heavy" ? 4 : 1, rng)[0] === "heavy") heavyFirst += 1;
  assert.ok(heavyFirst > 700 && heavyFirst < 900, "about 80% heavy first, got " + heavyFirst);
  assert.equal(study.weightedPick([], () => 1), null);
  assert.equal(study.weightedPick(["only"], () => 0), "only");
});

test("the weakness profile rises with misses, falls with correct answers, fades with age and ignores retries and legacy answers", () => {
  const lm = first(image => image.subtype === "lm");
  const nevus = first(image => image.subtype === "nevus");
  let state = engine.emptyState();
  const flat = study.profile(state, images, NOW);
  assert.equal(flat.answered, 0);
  assert.ok(Math.abs(flat.weakness("subtype", "lm") - 0.3) < 1e-9, "the prior alone gives 30%");
  for (let i = 0; i < 6; i += 1) state = answer(state, lm, false, NOW - i * 1000);
  for (let i = 0; i < 6; i += 1) state = answer(state, nevus, true, NOW - i * 1000);
  const after = study.profile(state, images, NOW);
  assert.ok(after.weakness("subtype", "lm") > 0.6);
  assert.ok(after.weakness("subtype", "nevus") < 0.15);
  // The same misses, but eight weeks ago, count for less.
  let old = engine.emptyState();
  for (let i = 0; i < 6; i += 1) old = answer(old, lm, false, NOW - 56 * DAY - i * 1000);
  assert.ok(study.profile(old, images, NOW).weakness("subtype", "lm") < after.weakness("subtype", "lm"));
  // Retries are not first answers, and answers inferred from management carry no explicit classification.
  let noisy = engine.emptyState();
  for (let i = 0; i < 6; i += 1) noisy = answer(noisy, lm, false, NOW - i * 1000, { retry: true });
  for (let i = 0; i < 6; i += 1) noisy = engine.record(noisy, lm, "benign", NOW - i * 1000, { decision: "routine" });
  assert.equal(study.profile(noisy, images, NOW).answered, 0);
});

test("image weights favour weak groups and recent misses", () => {
  const lm = first(image => image.subtype === "lm");
  const nevus = first(image => image.subtype === "nevus" && image.siteGroup === lm.siteGroup && image.difficulty === lm.difficulty) || first(image => image.subtype === "nevus");
  let state = engine.emptyState();
  for (let i = 0; i < 8; i += 1) state = answer(state, lm, false, NOW - i * 1000);
  for (let i = 0; i < 8; i += 1) state = answer(state, nevus, true, NOW - i * 1000);
  const prof = study.profile(state, images, NOW);
  assert.ok(study.imageWeight(lm, prof, null) > 2 * study.imageWeight(nevus, prof, null));
  const missedItem = { box: 1, due: NOW, seen: 1, correct: 0, missed: 1, lastCorrect: false, lastAt: NOW };
  assert.ok(study.imageWeight(nevus, prof, missedItem) > study.imageWeight(nevus, prof, null));
});

test("adaptive selection returns missed images first, never repeats the last card and still sees every new image eventually", () => {
  const rng = seeded(3);
  const session = engine.newSession();
  const state = engine.emptyState();
  const seen = new Set();
  let current = session;
  for (let i = 0; i < 60; i += 1) {
    const pick = study.pickAdaptive(state, images, NOW, current, rng);
    assert.ok(pick && pick.reason === "new");
    assert.notEqual(pick.image.id, current.last);
    seen.add(pick.image.id);
    current = Object.assign({}, current, { asked: current.asked + 1, last: pick.image.id });
  }
  assert.ok(seen.size > 45, "random order, not a fixed list: " + seen.size);
  const target = images[5];
  const retrying = { asked: 6, retry: [{ id: target.id, after: 5 }], last: images[0].id, lastNewClass: null };
  assert.deepEqual({ id: study.pickAdaptive(state, images, NOW, retrying, rng).image.id, reason: study.pickAdaptive(state, images, NOW, retrying, rng).reason }, { id: target.id, reason: "retry" });
});

test("adaptive selection picks due images before new ones and falls back to the earliest due image", () => {
  const rng = seeded(5);
  const dueImage = images[10], restImages = images.filter(image => image.id !== dueImage.id).slice(0, 4);
  const pool = [dueImage, ...restImages];
  let state = engine.emptyState();
  state = answer(state, dueImage, true, NOW - 3 * DAY);
  const pick = study.pickAdaptive(state, pool, NOW + 2 * DAY, engine.newSession(), rng);
  assert.equal(pick.reason === "due" || pick.reason === "new", true);
  const duePicks = Array.from({ length: 200 }, () => study.pickAdaptive(state, pool, NOW + 2 * DAY, engine.newSession(), rng)).filter(entry => entry.image.id === dueImage.id).length;
  assert.ok(duePicks > 60, "a due image outweighs a single new one: " + duePicks);
  // Nothing due and nothing new: the image due soonest comes next.
  let all = engine.emptyState();
  pool.forEach((image, index) => { all = answer(all, image, true, NOW - index * 1000); });
  const ahead = study.pickAdaptive(all, pool, NOW, engine.newSession(), rng);
  assert.equal(ahead.reason, "ahead");
});

test("weak subtypes appear more often among new images after a run of misses", () => {
  const lm = images.filter(image => image.subtype === "lm");
  let state = engine.emptyState();
  for (let i = 0; i < 10; i += 1) state = answer(state, lm[0], false, NOW - i * 1000);
  // Let every other image stay unseen so the weights decide.
  const fresh = images.filter(image => image.id !== lm[0].id);
  const rng = seeded(9);
  let weak = 0;
  const trials = 1500;
  for (let i = 0; i < trials; i += 1) if (study.pickAdaptive(state, fresh, NOW, engine.newSession(), rng, images).image.subtype === "lm") weak += 1;
  const share = lm.length - 1 > 0 ? (lm.length - 1) / fresh.length : 0;
  assert.ok(weak / trials > share * 1.3, "lm share " + (weak / trials).toFixed(3) + " vs uniform " + share.toFixed(3));
});

test("queues hold unique images, respect their filters and keep retry flags off", () => {
  const rng = seeded(21);
  const queue = study.groupQueue(images, engine.emptyState(), NOW, image => image.siteGroup === "acral", rng);
  assert.ok(queue.length === 10);
  assert.equal(new Set(queue.map(entry => entry.id)).size, 10);
  assert.ok(queue.every(entry => entry.retry === false && images.find(image => image.id === entry.id).siteGroup === "acral"));
  assert.deepEqual(study.groupQueue(images, engine.emptyState(), NOW, () => false, rng), []);

  const inSitu = images.filter(image => image.cls === "in_situ");
  let state = engine.emptyState();
  for (const image of inSitu.slice(0, 4)) state = answer(state, image, false, NOW);
  const missed = study.missedQueue(images, state, NOW, rng);
  const kinds = missed.map(entry => images.find(image => image.id === entry.id).cls);
  assert.equal(missed.length, 6, "four missed melanomas in situ plus two other-diagnosis images");
  assert.equal(kinds.filter(kind => kind === "in_situ").length, 4);
  assert.ok(inSitu.slice(0, 4).every(image => missed.some(entry => entry.id === image.id)));
  assert.equal(new Set(missed.map(entry => entry.id)).size, 6);
  assert.deepEqual(study.missedQueue(images, engine.emptyState(), NOW, rng), [], "nothing missed, no session");
});

test("confident misses are listed newest first without repeats and ignore unsure answers and retries", () => {
  let state = engine.emptyState();
  const [a, b, c, d] = images;
  state = answer(state, a, false, NOW - 4000, { confidence: "sure" });
  state = answer(state, b, false, NOW - 3000, { confidence: "unsure" });
  state = answer(state, c, false, NOW - 2000, { confidence: "sure" });
  state = answer(state, a, false, NOW - 1000, { confidence: "sure" });
  state = answer(state, d, false, NOW, { confidence: "sure", retry: true });
  assert.deepEqual(study.overconfidentIds(state, images), [a.id, c.id]);
  assert.deepEqual(study.overconfidentQueue(images, state, seeded(1)).map(entry => entry.id).sort(), [a.id, c.id].sort());
});

test("the clue pool is every image with a detailed note and at least one structure, and a round covers each once", () => {
  const pool = study.cluePool(images, notes);
  assert.equal(pool.length, 196);
  assert.ok(pool.every(image => notes.notes[image.id].level === "detailed" && notes.notes[image.id].structures.length > 0));
  assert.ok(pool.some(image => image.cls === "in_situ") && pool.some(image => image.cls === "benign"));
  for (const adaptive of [false, true]) {
    const order = study.clueOrder(pool, engine.emptyState(), NOW, seeded(4), adaptive);
    assert.equal(order.length, 196);
    assert.equal(new Set(order).size, 196);
  }
  assert.notDeepEqual(study.clueOrder(pool, engine.emptyState(), NOW, seeded(4), false), study.clueOrder(pool, engine.emptyState(), NOW, seeded(5), false));
  // Weak groups tend to come earlier when the order is adaptive.
  const lm = pool.filter(image => image.subtype === "lm");
  let state = engine.emptyState();
  for (let i = 0; i < 10; i += 1) state = answer(state, lm[0], false, NOW - i * 1000);
  const rng = seeded(6);
  let early = 0;
  for (let i = 0; i < 200; i += 1) early += study.clueOrder(pool, state, NOW, rng, true).slice(0, 40).filter(id => pool.find(image => image.id === id).subtype === "lm").length;
  let flat = 0;
  for (let i = 0; i < 200; i += 1) flat += study.clueOrder(pool, state, NOW, rng, false).slice(0, 40).filter(id => pool.find(image => image.id === id).subtype === "lm").length;
  assert.ok(early > flat * 1.15, early + " vs " + flat);
});

test("weak spots list only groups with enough answers, weakest first, and count only classification answers", () => {
  const lm = first(image => image.subtype === "lm");
  const nevus = first(image => image.subtype === "nevus");
  let state = engine.emptyState();
  for (let i = 0; i < 4; i += 1) state = answer(state, lm, i === 0, NOW - i * 1000);   // 1 of 4
  for (let i = 0; i < 4; i += 1) state = answer(state, nevus, true, NOW - i * 1000);  // 4 of 4
  state = answer(state, first(image => image.subtype === "ak"), false, NOW);          // 1 answer only: hidden
  const spots = study.weakSpots(state, images, NOW);
  assert.equal(spots.answered, 9);
  assert.ok(spots.rows.every(row => row.n >= study.MIN_GROUP));
  assert.ok(!spots.rows.some(row => row.dim === "subtype" && row.key === "ak"));
  const lmRow = spots.rows.find(row => row.dim === "subtype" && row.key === "lm");
  assert.deepEqual([lmRow.n, lmRow.ok, lmRow.miss], [4, 1, 3]);
  assert.ok(spots.rows[0].weakness >= lmRow.weakness);
  for (let i = 1; i < spots.rows.length; i += 1) assert.ok(spots.rows[i - 1].weakness >= spots.rows[i].weakness);
});

test("the weekly trend buckets first answers by age, newest last", () => {
  const image = images[0];
  let state = engine.emptyState();
  state = answer(state, image, true, NOW - 1 * DAY);
  state = answer(state, image, false, NOW - 2 * DAY);
  state = answer(state, image, true, NOW - 9 * DAY);
  state = answer(state, image, true, NOW - 100 * DAY);
  state = answer(state, image, true, NOW - 3 * DAY, { retry: true });
  const weeks = study.trend(state, images, NOW, 6);
  assert.equal(weeks.length, 6);
  assert.deepEqual([weeks[5].n, weeks[5].ok, weeks[4].n, weeks[4].ok], [2, 1, 1, 1]);
  assert.equal(weeks[5].rate, 0.5);
  assert.equal(weeks[0].rate, null);
  assert.equal(weeks.reduce((sum, week) => sum + week.n, 0), 3, "answers older than six weeks and retries are left out");
});

test("the study record keeps safe defaults and reads only what it understands", () => {
  assert.deepEqual(study.sanitizeStudy(null), { version: 1, prefs: { adaptive: true } });
  assert.deepEqual(study.sanitizeStudy({ version: 9, prefs: { adaptive: false } }), study.emptyStudy());
  assert.equal(study.sanitizeStudy({ version: 1, prefs: { adaptive: false } }).prefs.adaptive, false);
  assert.equal(study.sanitizeStudy({ version: 1, prefs: { adaptive: "no" } }).prefs.adaptive, true);
  const store = {}; const storage = { getItem: key => store[key] || null, setItem: (key, value) => { store[key] = value; } };
  assert.equal(study.saveStudy(storage, { version: 1, prefs: { adaptive: false } }), true);
  assert.equal(study.loadStudy(storage).prefs.adaptive, false);
  store[study.STUDY_KEY] = "{broken";
  assert.equal(study.loadStudy(storage).prefs.adaptive, true);
  assert.equal(study.saveStudy({ setItem() { throw new Error("quota"); } }, study.emptyStudy()), false);
});
