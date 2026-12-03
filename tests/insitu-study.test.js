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
  const fresh = { version: 1, prefs: { adaptive: true, dailySize: 12, examSize: 20 }, days: [], daily: null, exams: [], activeExam: null };
  assert.deepEqual(study.sanitizeStudy(null), fresh);
  assert.deepEqual(study.sanitizeStudy({ version: 9, prefs: { adaptive: false } }), study.emptyStudy());
  assert.equal(study.sanitizeStudy({ version: 1, prefs: { adaptive: false } }).prefs.adaptive, false);
  assert.equal(study.sanitizeStudy({ version: 1, prefs: { adaptive: "no" } }).prefs.adaptive, true);
  assert.equal(study.sanitizeStudy({ version: 1, prefs: { dailySize: 15 } }).prefs.dailySize, 15);
  assert.equal(study.sanitizeStudy({ version: 1, prefs: { dailySize: 99 } }).prefs.dailySize, 12);
  const clean = study.sanitizeStudy({ version: 1, days: ["2026-11-02", "bad", "2026-11-01", "2026-11-02", 5], daily: { date: "2026-11-02", size: 12, done: true, correct: 9, total: 99999 } });
  assert.deepEqual(clean.days, ["2026-11-01", "2026-11-02"]);
  assert.deepEqual(clean.daily, { date: "2026-11-02", size: 12, done: true, correct: 9, total: 80 });
  assert.equal(study.sanitizeStudy({ version: 1, daily: { date: "yesterday" } }).daily, null);
  const store = {}; const storage = { getItem: key => store[key] || null, setItem: (key, value) => { store[key] = value; } };
  assert.equal(study.saveStudy(storage, { version: 1, prefs: { adaptive: false, dailySize: 10, examSize: 20 }, days: [], daily: null, exams: [], activeExam: null }), true);
  assert.equal(study.loadStudy(storage).prefs.adaptive, false);
  assert.equal(study.loadStudy(storage).prefs.dailySize, 10);
  store[study.STUDY_KEY] = "{broken";
  assert.equal(study.loadStudy(storage).prefs.adaptive, true);
  assert.equal(study.saveStudy({ setItem() { throw new Error("quota"); } }, study.emptyStudy()), false);
});

test("the daily review fills with due images first, then new ones, keeps both classes and has no repeats", () => {
  const rng = seeded(31);
  const empty = study.dailyQueue(images, engine.emptyState(), NOW, 12, rng);
  assert.equal(empty.length, 12);
  assert.equal(new Set(empty.map(entry => entry.id)).size, 12);
  const classes = empty.map(entry => images.find(image => image.id === entry.id).cls);
  assert.ok(classes.filter(cls => cls === "in_situ").length >= 3 && classes.filter(cls => cls === "benign").length >= 3);
  // Five due images lead the set; the rest is new.
  let state = engine.emptyState();
  const dueImages = images.slice(0, 5);
  dueImages.forEach((image, index) => { state = answer(state, image, true, NOW - 5 * DAY - index * 1000); });
  const mixed = study.dailyQueue(images, state, NOW, 10, rng);
  assert.ok(dueImages.every(image => mixed.some(entry => entry.id === image.id)), "every due image is included");
  assert.equal(mixed.length, 10);
  // Fewer images than the size, and everything seen but not due: the earliest due come next.
  assert.equal(study.dailyQueue(images.slice(0, 4), engine.emptyState(), NOW, 12, rng).length, 4);
  let seen = engine.emptyState();
  images.forEach((image, index) => { seen = answer(seen, image, true, NOW - index * 1000); });
  const ahead = study.dailyQueue(images, seen, NOW, 12, rng);
  assert.equal(ahead.length, 12);
  assert.ok(ahead.every(entry => entry.retry === false));
});

test("the daily review leans towards the weak groups when many images are due", () => {
  const rng = seeded(41);
  const lm = images.filter(image => image.subtype === "lm");
  let state = engine.emptyState();
  images.forEach((image, index) => { state = answer(state, image, !(image.subtype === "lm"), NOW - 10 * DAY - index * 1000); });
  let weak = 0, total = 0;
  for (let i = 0; i < 100; i += 1) { const queue = study.dailyQueue(images, state, NOW, 12, rng); total += 12; weak += queue.filter(entry => lm.some(image => image.id === entry.id)).length; }
  assert.ok(weak / total > (lm.length / images.length) * 1.5, (weak / total).toFixed(3));
});

test("the streak counts consecutive local days, stays alive until the end of the next day and remembers the best run", () => {
  const at = (month, day, hour) => new Date(2026, month - 1, day, hour || 10).getTime();
  const keys = (...days) => new Set(days.map(day => study.dayKey(at(11, day))));
  const now = at(11, 29, 20);
  assert.deepEqual(study.streak(keys(), now), { current: 0, best: 0, today: false, total: 0 });
  assert.deepEqual(study.streak(keys(29), now), { current: 1, best: 1, today: true, total: 1 });
  assert.deepEqual(study.streak(keys(26, 27, 28, 29), now), { current: 4, best: 4, today: true, total: 4 });
  const alive = study.streak(keys(26, 27, 28), now);
  assert.deepEqual([alive.current, alive.today], [3, false], "yesterday still counts until today ends");
  const broken = study.streak(keys(10, 11, 12, 13, 14, 25, 26), now);
  assert.deepEqual([broken.current, broken.best], [0, 5]);
  assert.equal(study.streak(keys(10, 11, 12, 13, 14, 27, 28, 29), now).current, 3);
  // Month and daylight-saving boundaries do not break a run.
  const across = new Set([study.dayKey(at(10, 30)), study.dayKey(at(10, 31)), study.dayKey(at(11, 1)), study.dayKey(at(11, 2))]);
  assert.equal(study.streak(across, at(11, 2, 23)).current, 4);
  // Days come from the answer log and from the study record.
  let state = engine.emptyState();
  state = answer(state, images[0], true, at(11, 28));
  const days = study.activeDays(state, { days: [study.dayKey(at(11, 27))] });
  assert.deepEqual(Array.from(days).sort(), [study.dayKey(at(11, 27)), study.dayKey(at(11, 28))]);
  const record = study.emptyStudy();
  assert.equal(study.touchDay(record, at(11, 29)), true);
  assert.equal(study.touchDay(record, at(11, 29, 22)), false);
  assert.deepEqual(record.days, [study.dayKey(at(11, 29))]);
});

function fakeStorage(initial, failKey) {
  const store = Object.assign({}, initial);
  return { store, getItem: key => (key in store ? store[key] : null), setItem: (key, value) => { if (key === failKey) throw new Error("quota"); store[key] = value; } };
}
function progress(count, offset) {
  let state = engine.emptyState();
  for (let i = 0; i < count; i += 1) state = answer(state, images[i + (offset || 0)], i % 3 !== 0, NOW - (count - i) * 60000 * 7);
  return state;
}

test("a backup file round-trips every stored key and a replace restores it exactly", () => {
  const source = fakeStorage({
    [engine.STORAGE_KEY]: JSON.stringify(progress(30)),
    [study.STUDY_KEY]: JSON.stringify({ version: 1, prefs: { adaptive: false, dailySize: 15 }, days: ["2026-11-27", "2026-11-28"], daily: { date: "2026-11-28", size: 12, done: true, correct: 8, total: 12 } }),
    "docutis-training-revisit-v1": JSON.stringify({ schemaVersion: 1, updatedAt: "2026-11-20T10:00:00.000Z", patternIds: ["p1", "p2"] }),
    "docutis-subtle-revisit-v1": JSON.stringify(["s1"]),
    "docutis-contrast-lab-revisit-v1": JSON.stringify({ version: 1, ids: ["c1", "c2", "c3"] }),
    "docutis-language": "tr", "unrelated": "secret"
  });
  const bundle = study.exportBundle(source, NOW);
  assert.equal(bundle.format, "docutis-progress");
  assert.deepEqual(Object.keys(bundle.keys).sort(), study.BACKUP_KEYS.slice().sort(), "only the progress keys are exported");
  const text = JSON.stringify(bundle);
  assert.ok(!text.includes("secret") && !text.includes("docutis-language"));
  const parsed = study.parseBundle(text, images);
  assert.equal(parsed.ok, true);
  assert.deepEqual(parsed.summary, { items: 30, answers: 30, days: 2, exams: 0, lists: 6, exportedAt: new Date(NOW).toISOString() });
  const target = fakeStorage({ [engine.STORAGE_KEY]: JSON.stringify(progress(5, 100)) });
  const result = study.applyBundle(target, parsed.bundle, "replace", images);
  assert.deepEqual(result, { ok: true, written: study.BACKUP_KEYS.slice(), failed: [] });
  assert.deepEqual(JSON.parse(target.store[engine.STORAGE_KEY]), JSON.parse(source.store[engine.STORAGE_KEY]));
  assert.deepEqual(JSON.parse(target.store[study.STUDY_KEY]), study.sanitizeStudy(JSON.parse(source.store[study.STUDY_KEY])));
  assert.equal(JSON.parse(target.store[study.STUDY_KEY]).prefs.dailySize, 15);
  assert.deepEqual(JSON.parse(target.store[study.STUDY_KEY]).days, ["2026-11-27", "2026-11-28"]);
  assert.deepEqual(JSON.parse(target.store["docutis-subtle-revisit-v1"]), ["s1"]);
  assert.deepEqual(JSON.parse(target.store["docutis-contrast-lab-revisit-v1"]), { version: 1, ids: ["c1", "c2", "c3"] });
  assert.deepEqual(JSON.parse(target.store["docutis-training-revisit-v1"]).patternIds, ["p1", "p2"]);
  assert.ok(!("docutis-language" in target.store));
});

test("merging a backup keeps both devices' answers, the newer record per image and the union of lists", () => {
  const a = progress(12);              // desktop
  const b = progress(12, 6);           // phone: images 6..17, overlapping 6..11 with other timestamps
  const newer = engine.record(b, images[6], images[6].cls, NOW + 1000, { decision: "biopsy", assessment: "classification", observation: null });
  const local = fakeStorage({
    [engine.STORAGE_KEY]: JSON.stringify(a),
    [study.STUDY_KEY]: JSON.stringify({ version: 1, prefs: { adaptive: false, dailySize: 10 }, days: ["2026-11-20"], daily: { date: "2026-11-20", size: 12, done: true, correct: 5, total: 12 } }),
    "docutis-subtle-revisit-v1": JSON.stringify(["s1", "s2"])
  });
  const incoming = study.parseBundle(JSON.stringify({ format: "docutis-progress", version: 1, exportedAt: "2026-11-29T10:00:00Z", keys: {
    [engine.STORAGE_KEY]: newer,
    [study.STUDY_KEY]: { version: 1, prefs: { adaptive: true, dailySize: 15 }, days: ["2026-11-21", "2026-11-20"], daily: { date: "2026-11-21", size: 10, done: false, correct: 2, total: 4 } },
    "docutis-subtle-revisit-v1": ["s2", "s3"], "docutis-training-revisit-v1": { patternIds: ["p9"] }
  } }), images);
  assert.equal(incoming.ok, true);
  const result = study.applyBundle(local, incoming.bundle, "merge", images);
  assert.equal(result.ok, true);
  const merged = JSON.parse(local.store[engine.STORAGE_KEY]);
  const ids = new Set(Object.keys(merged.items));
  for (let i = 0; i < 18; i += 1) assert.ok(ids.has(images[i].id), "image " + i);
  assert.equal(merged.items[images[6].id].lastAt, NOW + 1000, "the more recent record wins");
  const keys = merged.log.map(entry => entry.id + "|" + entry.at);
  assert.equal(new Set(keys).size, keys.length, "no duplicate answers");
  assert.ok(merged.log.length >= 12 + 12, "answers of both devices stay");
  assert.deepEqual(merged.log.map(entry => entry.at), merged.log.map(entry => entry.at).slice().sort((x, y) => x - y));
  const studyRecord = JSON.parse(local.store[study.STUDY_KEY]);
  assert.deepEqual(studyRecord.days, ["2026-11-20", "2026-11-21"]);
  assert.equal(studyRecord.prefs.adaptive, false, "merging keeps this device's preferences");
  assert.equal(studyRecord.daily.date, "2026-11-21");
  assert.deepEqual(JSON.parse(local.store["docutis-subtle-revisit-v1"]).sort(), ["s1", "s2", "s3"]);
  assert.deepEqual(JSON.parse(local.store["docutis-training-revisit-v1"]).patternIds, ["p9"]);
  // Merging the same backup again changes nothing.
  const again = fakeStorage(local.store);
  study.applyBundle(again, incoming.bundle, "merge", images);
  assert.deepEqual(JSON.parse(again.store[engine.STORAGE_KEY]), merged);
});

test("a damaged, foreign or hostile backup is refused or cleaned, and storage failures are reported", () => {
  assert.deepEqual(study.parseBundle("", images), { ok: false, error: "empty" });
  assert.deepEqual(study.parseBundle("not json", images), { ok: false, error: "json" });
  assert.deepEqual(study.parseBundle(JSON.stringify({ hello: 1 }), images), { ok: false, error: "format" });
  assert.deepEqual(study.parseBundle(JSON.stringify({ format: "docutis-progress", version: 2, keys: {} }), images), { ok: false, error: "format" });
  assert.deepEqual(study.parseBundle(JSON.stringify({ format: "docutis-progress", version: 1, keys: { "other-key": 1 } }), images), { ok: false, error: "empty" });
  assert.deepEqual(study.parseBundle("x".repeat(6000001), images), { ok: false, error: "large" });
  const hostile = study.parseBundle(JSON.stringify({ format: "docutis-progress", version: 1, keys: {
    [engine.STORAGE_KEY]: { version: 3, items: { "__proto__": { box: 1, due: 1 }, "ISIC_FAKE": { box: 1, due: 1 }, [images[0].id]: { box: 99, due: 1 } }, log: [{ id: "nope", at: 1, answer: "in_situ" }] },
    "docutis-subtle-revisit-v1": ["ok-1", "<script>", 5, "x".repeat(200)],
    "docutis-contrast-lab-revisit-v1": { version: 1, ids: ["a b", "fine_2"] },
    "docutis-training-revisit-v1": { patternIds: "all", updatedAt: { toString: "x" } }
  } }), images);
  assert.equal(hostile.ok, true);
  assert.deepEqual(hostile.bundle.insitu.items, {}, "unknown ids and impossible boxes are dropped");
  assert.deepEqual(hostile.bundle.subtle, ["ok-1"]);
  assert.deepEqual(hostile.bundle.contrast.ids, ["fine_2"]);
  assert.deepEqual(hostile.bundle.training, { schemaVersion: 1, updatedAt: null, patternIds: [] });
  assert.equal(Object.prototype.polluted, undefined);
  const good = study.parseBundle(JSON.stringify(study.exportBundle(fakeStorage({ [engine.STORAGE_KEY]: JSON.stringify(progress(3)) }), NOW)), images);
  const result = study.applyBundle(fakeStorage({}, engine.STORAGE_KEY), good.bundle, "merge", images);
  assert.deepEqual(result, { ok: false, written: [], failed: [engine.STORAGE_KEY] });
});

// ---- Home strip -------------------------------------------------------------------
const vm = require("node:vm");
const fs = require("node:fs");
const path = require("node:path");
const strip = require("../study-strip.js");

test("the home strip reads the same days, streak and due count as the study layer", () => {
  const at = (month, day, hour) => new Date(2026, month - 1, day, hour || 10).getTime();
  const now = at(11, 29, 20);
  let state = engine.emptyState();
  for (const [day, i] of [[26, 0], [27, 1], [28, 2]]) state = answer(state, images[i], true, at(11, day));
  state = answer(state, images[10], true, now - 6 * DAY);
  const record = { version: 1, prefs: { adaptive: true, dailySize: 12 }, days: [study.dayKey(at(11, 25))], daily: null };
  const mine = strip.summarize(JSON.stringify(state), JSON.stringify(record), now);
  const theirs = study.streak(study.activeDays(state, record), now);
  assert.equal(mine.streak, theirs.current);
  assert.equal(mine.streak, 4, "the 25th to the 28th; the answer on the 23rd is cut off by the gap on the 24th");
  assert.equal(mine.due, engine.counts(state, images, now).due);
  assert.equal(mine.started, true);
  assert.equal(mine.done, false);
  const done = strip.summarize(JSON.stringify(state), JSON.stringify({ version: 1, days: [], daily: { date: study.dayKey(now), done: true, correct: 1, total: 2, size: 2 } }), now);
  assert.equal(done.done, true);
  for (const bad of [null, "", "{oops", "[]", "123"]) assert.deepEqual(strip.summarize(bad, bad, now), { due: 0, streak: 0, done: false, started: false });
});

test("the home strip text is bilingual, names the due count and streak, and invites a first session", () => {
  assert.equal(strip.text({ due: 0, streak: 0, done: false, started: false }, true), "Günlük Tekrar: 12 görüntülük kısa bir oturumla başla");
  assert.equal(strip.text({ due: 0, streak: 0, done: false, started: false }, false), "Daily Review: start with a short 12-image session");
  assert.equal(strip.text({ due: 7, streak: 3, done: false, started: true }, true), "Günlük Tekrar · 7 görüntünün zamanı geldi · Seri 3 gün");
  assert.equal(strip.text({ due: 1, streak: 1, done: false, started: true }, false), "Daily Review · 1 image is due · Streak 1 day");
  assert.equal(strip.text({ due: 4, streak: 2, done: true, started: true }, false), "Daily Review · today's review is done · Streak 2 days");
  assert.equal(strip.text({ due: 0, streak: 0, done: false, started: true }, true), "Günlük Tekrar · bugün için kısa bir tekrar seni bekliyor");
  assert.equal(strip.text({ due: 0, streak: 0, done: false, started: false }, "de"), "Tägliche Wiederholung: Starte mit einer kurzen Sitzung aus 12 Bildern");
  assert.equal(strip.text({ due: 1, streak: 1, done: false, started: true }, "de"), "Tägliche Wiederholung · 1 Bild ist fällig · Serie 1 Tag");
  assert.equal(strip.text({ due: 4, streak: 2, done: true, started: true }, "de"), "Tägliche Wiederholung · die heutige Wiederholung ist erledigt · Serie 2 Tage");
});

test("the home strip mounts into the page, opens the daily review and follows the language", () => {
  const listeners = {};
  const host = { textContent: "", hidden: true, listeners: {}, addEventListener(type, fn) { this.listeners[type] = fn; } };
  const select = { addEventListener(type, fn) { listeners.change = fn; } };
  const doc = { documentElement: { lang: "en" }, getElementById: id => id === "studyStrip" ? host : id === "docutisLanguage" ? select : null };
  const store = {};
  const win = { document: doc, location: { href: "https://example.org/Docutis/index.html", hash: "" }, history: { state: null, pushState(state, title, url) { win.replaced = url; win.location.href = new URL(url, win.location.href).href; win.location.hash = new URL(win.location.href).hash; } },
    localStorage: { getItem: key => store[key] ?? null }, addEventListener() {}, Event: class {}, dispatchEvent() {} };
  vm.runInNewContext(fs.readFileSync(path.join(__dirname, "..", "study-strip.js"), "utf8"), { window: win, URL, Date, Set, Number, JSON, Object, Array, String, Math, module: undefined });
  assert.equal(host.hidden, false);
  assert.equal(host.textContent, "Daily Review: start with a short 12-image session");
  doc.documentElement.lang = "tr"; listeners.change();
  assert.equal(host.textContent, "Günlük Tekrar: 12 görüntülük kısa bir oturumla başla");
  host.listeners.click({ preventDefault() {} });
  assert.equal(win.replaced, "/Docutis/index.html?insitu=daily#inSituModule");
  assert.equal(win.location.hash, "#inSituModule");
});

// ---- Exam mode ------------------------------------------------------------------------
test("an exam is a balanced random set without repeats, spread over groups, avoiding the previous exam", () => {
  for (const [size, inSitu] of [[20, 9], [40, 18]]) {
    const items = study.buildExam(images, size, seeded(size), []);
    assert.equal(items.length, size);
    assert.equal(new Set(items.map(item => item.id)).size, size);
    assert.ok(items.every(item => item.answer === null && item.confidence === null));
    const rows = items.map(item => images.find(image => image.id === item.id));
    assert.equal(rows.filter(image => image.cls === "in_situ").length, inSitu);
    assert.ok(new Set(rows.map(image => image.subtype)).size >= 8, "spread over many diagnosis groups");
    assert.ok(new Set(rows.map(image => image.siteGroup)).size === 3, "all three regions appear");
  }
  const first = study.buildExam(images, 20, seeded(1), []);
  const second = study.buildExam(images, 20, seeded(2), first.map(item => item.id));
  assert.equal(second.filter(item => first.some(other => other.id === item.id)).length, 0, "the previous exam is avoided while the pool allows");
  assert.notDeepEqual(first.map(item => item.id), study.buildExam(images, 20, seeded(3), []).map(item => item.id));
  assert.deepEqual(study.buildExam(images, 20, seeded(1), []).map(item => item.id), first.map(item => item.id), "same random source, same set");
  assert.equal(study.buildExam(images.slice(0, 6), 20, seeded(4), []).length, 6, "a short pool gives a short exam");
  assert.equal(study.examLimitSeconds(20), 900);
  assert.equal(study.examLimitSeconds(40), 1800);
});

function manualExam(at, size, picks) {
  return { at, startedAt: at - 600000, size, limitSec: size * 45, durationSec: 600, items: picks };
}
const inSituImages = images.filter(image => image.cls === "in_situ"), benignImages = images.filter(image => image.cls === "benign");

test("the exam score counts unanswered images as wrong but computes sensitivity and specificity on answered ones", () => {
  const items = [
    ...inSituImages.slice(0, 3).map(image => ({ id: image.id, answer: "in_situ", confidence: "sure" })),
    { id: inSituImages[3].id, answer: "benign", confidence: "sure" },
    { id: inSituImages[4].id, answer: null, confidence: null },
    ...benignImages.slice(0, 3).map(image => ({ id: image.id, answer: "benign", confidence: "unsure" })),
    { id: benignImages[3].id, answer: "in_situ", confidence: null },
    { id: benignImages[4].id, answer: null, confidence: null }
  ];
  const score = study.scoreExam(manualExam(NOW, 20, items), images);
  assert.deepEqual([score.tp, score.fn, score.tn, score.fp], [3, 1, 3, 1]);
  assert.equal(score.total, 10); assert.equal(score.correct, 6); assert.equal(score.answered, 8); assert.equal(score.unanswered, 2);
  assert.equal(score.accuracy, 0.6);
  assert.equal(score.sensitivity, 0.75); assert.equal(score.specificity, 0.75);
  assert.ok(score.sensitivityCI.low < 0.75 && score.sensitivityCI.high > 0.75);
  assert.deepEqual(score.calibration, { sure: { n: 4, ok: 3 }, unsure: { n: 3, ok: 3 } });
  assert.deepEqual(score.missedInSitu.map(row => row.status).sort(), ["unanswered", "wrong"]);
  assert.equal(score.wrong.length, 4);
  assert.equal(score.groups.reduce((sum, group) => sum + group.n, 0), 10);
  for (let i = 1; i < score.groups.length; i += 1) assert.ok(score.groups[i - 1].ok / score.groups[i - 1].n <= score.groups[i].ok / score.groups[i].n);
  // Nothing answered: no rates, no division by zero.
  const blank = study.scoreExam(manualExam(NOW, 20, inSituImages.slice(0, 2).map(image => ({ id: image.id, answer: null, confidence: null }))), images);
  assert.deepEqual([blank.accuracy, blank.sensitivity, blank.specificity], [0, null, null]);
  assert.equal(study.scoreExam(manualExam(NOW, 20, [{ id: "unknown", answer: "benign", confidence: null }]), images).total, 0);
});

test("exams are compared newest first with the change from the exam before and a flag for different lengths", () => {
  const perfect = size => study.buildExam(images, size, seeded(size), []).map(item => ({ id: item.id, answer: images.find(image => image.id === item.id).cls, confidence: null }));
  const half = items => items.map((item, index) => index % 2 ? { id: item.id, answer: item.answer === "in_situ" ? "benign" : "in_situ", confidence: null } : item);
  const a = manualExam(NOW - 3 * DAY, 20, half(perfect(20)));
  const b = manualExam(NOW - 2 * DAY, 20, perfect(20));
  const c = manualExam(NOW - DAY, 40, perfect(40));
  const result = study.compareExams([c, a, b], images);
  assert.deepEqual(result.map(entry => entry.exam.at), [c.at, b.at, a.at]);
  assert.equal(result[2].delta, null);
  assert.equal(result[1].delta, 50);
  assert.equal(result[1].sameSize, true);
  assert.equal(result[0].delta, 0);
  assert.equal(result[0].sameSize, false);
});

test("finishing an exam records answered images as ordinary first answers and sends mistakes back to box 1", () => {
  const items = [
    { id: inSituImages[0].id, answer: "in_situ", confidence: "sure" },
    { id: inSituImages[1].id, answer: "benign", confidence: "sure" },
    { id: benignImages[0].id, answer: "benign", confidence: null },
    { id: benignImages[1].id, answer: null, confidence: null }
  ];
  const exam = manualExam(NOW, 20, items);
  const state = study.finishExam(engine.emptyState(), exam, images);
  assert.equal(Object.keys(state.items).length, 3, "the unanswered image is not recorded");
  assert.equal(state.items[inSituImages[1].id].box, 1);
  assert.equal(state.items[inSituImages[0].id].box, 2);
  assert.equal(state.log.length, 3);
  assert.ok(state.log.every(entry => entry.assessment === "classification" && entry.retry === false && entry.at <= NOW && entry.at > NOW - 10000));
  assert.equal(new Set(state.log.map(entry => entry.at)).size, 3);
  const stats = engine.stats(engine.classificationState(state));
  assert.deepEqual([stats.tp, stats.fn, stats.tn, stats.fp], [1, 1, 1, 0]);
  assert.equal(stats.calibration.sure.n, 2);
});

test("exam records in the study record are validated, capped and merged without duplicates", () => {
  const good = id => ({ at: 1700000000000 + id, startedAt: 1700000000000 + id - 1000, size: 20, durationSec: 12, items: [{ id: "ISIC_0000001", answer: "in_situ", confidence: "sure" }] });
  const raw = { version: 1, exams: [good(5), good(5), { at: 1, size: 7, items: [] }, { at: 2, startedAt: 1, size: 20, items: [] }, { size: 20 }, null,
    { at: 1700000000100, startedAt: 1700000000000, size: 40, items: [{ id: "bad id!", answer: "in_situ" }, { id: "ISIC_0000002", answer: "maybe", confidence: "sure" }] }],
    activeExam: { startedAt: 1700000001000, size: 20, index: 99, items: [{ id: "ISIC_0000003", answer: null, confidence: "sure" }, { id: "ISIC_0000004", answer: "benign", confidence: "unsure" }] },
    prefs: { examSize: 40 } };
  const record = study.sanitizeStudy(raw);
  assert.equal(record.prefs.examSize, 40);
  assert.equal(record.exams.length, 2, "duplicates, empty and malformed exams are dropped");
  const odd = record.exams.find(exam => exam.size === 40);
  assert.deepEqual(odd.items, [{ id: "ISIC_0000002", answer: null, confidence: null }], "bad ids and impossible answers are cleaned");
  assert.equal(odd.limitSec, 1800);
  assert.deepEqual(record.activeExam, { startedAt: 1700000001000, size: 20, limitSec: 900, durationSec: 0, items: [{ id: "ISIC_0000003", answer: null, confidence: null }, { id: "ISIC_0000004", answer: "benign", confidence: "unsure" }], index: 1 });
  assert.equal(study.sanitizeStudy({ version: 1, prefs: { examSize: 33 } }).prefs.examSize, 20);
  const many = study.sanitizeStudy({ version: 1, exams: Array.from({ length: 45 }, (_, i) => good(i * 10)) });
  assert.equal(many.exams.length, study.MAX_EXAMS);
  assert.equal(many.exams[many.exams.length - 1].at, 1700000000000 + 440, "the newest are kept");
  const merged = study.mergeStudy(study.sanitizeStudy({ version: 1, exams: [good(1), good(2)], activeExam: raw.activeExam }), study.sanitizeStudy({ version: 1, exams: [good(2), good(3)] }));
  assert.deepEqual(merged.exams.map(exam => exam.at), [1700000000001, 1700000000002, 1700000000003]);
  assert.ok(merged.activeExam, "this device's running exam is kept");
});


test("home shortcuts preserve browser history and modified clicks, repaint after the actual language change and refresh from storage", () => {
  const listeners = {}, events = {};
  const makeLink = part => ({ textContent: "", hidden: true, listeners: {}, getAttribute: () => part,
    addEventListener(type, fn) { this.listeners[type] = fn; } });
  const host = makeLink("daily"), weak = makeLink("weak"), exam = makeLink("exam"), backup = makeLink("backup");
  const links = [host, weak, exam, backup], store = {};
  const select = { addEventListener(type, fn) { listeners[type] = fn; } };
  const doc = { documentElement: { lang: "en" }, querySelectorAll: () => links,
    getElementById: id => id === "studyStrip" ? host : id === "docutisLanguage" ? select : null };
  let languageChanged, changed = 0;
  const win = { document: doc, location: { href: "https://example.org/Docutis/?condition=acne&nachsorge=old#mainContent" },
    history: { state: { keep: true }, pushState(state, title, url) { assert.equal(state.keep, true); win.location.href = new URL(url, win.location.href).href; } },
    MutationObserver: class { constructor(fn) { languageChanged = fn; } observe() {} },
    localStorage: { getItem: key => store[key] ?? null }, addEventListener(type, fn) { events[type] = fn; },
    Event: class {}, dispatchEvent() { changed++; } };
  strip.mount(win);
  listeners.change(); // This listener can run before locale.js updates the language.
  doc.documentElement.lang = "tr"; languageChanged();
  assert.match(host.textContent, /^Günlük Tekrar/);
  let prevented = false;
  exam.listeners.click({ ctrlKey: true, preventDefault() { prevented = true; } });
  assert.equal(prevented, false); assert.equal(changed, 0);
  for (const [link, part] of [[host, "daily"], [weak, "weak"], [exam, "exam"], [backup, "backup"]]) {
    link.listeners.click({ preventDefault() {} });
    const url = new URL(win.location.href);
    assert.equal(url.searchParams.get("insitu"), part); assert.equal(url.hash, "#inSituModule");
    assert.equal(url.searchParams.has("condition"), false); assert.equal(url.searchParams.has("nachsorge"), false);
  }
  assert.equal(changed, 4);
  store["docutis-insitu-v1"] = JSON.stringify({ items: { x: { due: 0 } } });
  events.storage();
  assert.match(host.textContent, /1 görüntünün zamanı geldi/);
});
