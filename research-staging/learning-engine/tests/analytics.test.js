"use strict";
const test = require("node:test"), assert = require("node:assert/strict");
const { analytics, scheduler, load, event, bench, demo, model } = require("./helpers");
const { registry } = load();
const [a, b, c, d] = ["case-b20261203-06", "case-b20261203-12", "case-x20261203-04", "case-g25-05"];
const today = "2026-06-30", board = (events, days = 0) => analytics.dashboard({ events, registry, cards: scheduler.replay(events, { lesionOf: registry.lesionOf }), statusOf: () => ({ state: "new", timing: "none" }), today, days });
const report = (events, days = 0, scope) => analytics.confidenceReport({ events, registry, today, days, scope });

test("blind first answers, reviews, open first answers and practice stay apart", () => {
  const r = board([event(a, "2026-06-01", "correct", { blind: true }), event(a, "2026-06-01", "incorrect", { n: 1 }), event(a, "2026-06-08", "incorrect"), event(b, "2026-06-02", "correct", { reasons: ["hint"] }), event(c, "2026-06-03", "insufficient", { blind: true })]);
  assert.deepEqual([r.first.correct, r.first.n, r.first.insufficient], [1, 1, 1]);
  assert.deepEqual([r.review.correct, r.review.n], [0, 1]);
  assert.deepEqual([r.firstOpen.correct, r.firstOpen.n, r.practice], [1, 1, 1]);
  assert.deepEqual([r.studied, r.reviewed, r.unseen], [3, 1, registry.lesions.length - 3]);
});
test("small samples carry no usable percentage", () => {
  const rows = n => Array.from({ length: n }, (_, i) => event(registry.lesions[i], "2026-06-01", "correct", { blind: true }));
  assert.equal(board(rows(9)).first.enough, false);
  const r = board(rows(10)).first;
  assert.equal(r.enough, true); assert.ok(r.interval.low < 0.75 && r.interval.high === 1);
  const none = board([]);
  assert.deepEqual([none.first.value, none.first.n, none.first.interval], [null, 0, null]);
});
test("period filters use whole local days and never turn a review into a first answer", () => {
  const events = [event(a, "2026-01-01", "correct", { blind: true }), event(a, "2026-06-24", "correct"), event(b, "2026-06-23", "correct", { blind: true })];
  assert.deepEqual([board(events, 7).review.n, board(events, 7).first.n], [1, 0]);
  assert.deepEqual([board(events, 30).review.n, board(events, 30).first.n], [1, 1]);
  assert.deepEqual([board(events, 90).first.n, board(events).first.n], [1, 2]);
});
test("confusion pairs need a recorded diagnosis and a stored choice", () => {
  const r = board([event(a, "2026-06-01", "incorrect", { pick: "melanoma", confidence: "high" }), event(b, "2026-06-01", "incorrect", { pick: "melanoma" }), event(c, "2026-06-01", "incorrect", { pick: "melanocytic-nevus" }), event(d, "2026-06-01", "incorrect"), event(d, "2026-06-05", "insufficient")]).pairs;
  const key = [registry.groupOfCase(b), "melanoma"].sort().join("|");
  assert.equal(key, "melanocytic-nevus|melanoma");
  const pair = r.list.find(p => p.key === key);
  assert.deepEqual([pair.n, pair.directions], [2, { "melanocytic-nevus>melanoma": 1, "melanoma>melanocytic-nevus": 1 }]);
  assert.equal(r.unrecorded, 1);
});
test("retention is grouped by the gap since the previous answer", () => {
  const r = board([event(a, "2026-06-01", "correct"), event(a, "2026-06-04", "correct"), event(a, "2026-06-11", "incorrect"), event(a, "2026-06-30", "correct")]).retentionByGap;
  assert.deepEqual(r.map(g => g.n), [1, 1, 0, 1, 0]);
  assert.deepEqual([r[1].correct, r[3].correct], [0, 1]);
});
test("a pattern is only counted when the case documents it", () => {
  const withPattern = registry.lesions.find(id => registry.cases.get(id).patterns.length), without = registry.lesions.find(id => !registry.cases.get(id).patterns.length);
  assert.equal(board([event(without, "2026-06-01", "correct", { blind: true })]).byPattern.length, 0);
  assert.deepEqual(board([event(withPattern, "2026-06-01", "correct", { blind: true })]).byPattern.map(p => p.key).sort(), [...registry.cases.get(withPattern).patterns].sort());
});
test("confidence categories, unavailable and insufficient answers are separate", () => {
  const r = report([event(a, "2026-06-01", "correct", { confidence: "high" }), event(b, "2026-06-01", "incorrect", { confidence: "high" }), event(c, "2026-06-01", "incorrect", { confidence: "low" }), event(d, "2026-06-01", "correct"), event(d, "2026-06-03", "insufficient", { confidence: "low" }), event(a, "2026-06-01", "incorrect", { confidence: "high", n: 1 })]);
  assert.deepEqual(r.counts, { correct_high: 1, correct_low: 0, incorrect_high: 1, incorrect_low: 1, medium: 0, unavailable: 1, insufficient: 1 });
  assert.equal(r.total, 5, "same-day practice is left out");
  assert.deepEqual([r.byLevel.low.n, r.byLevel.low.insufficient, r.byLevel.unavailable.n], [1, 1, 1]);
  assert.equal(r.pattern, "insufficient");
});
test("a comparison of low and high needs ten answers each", () => {
  const rows = (n, level, good) => Array.from({ length: n }, (_, i) => event(registry.lesions[i + (level === "low" ? 50 : 0)], "2026-06-01", i < good ? "correct" : "incorrect", { confidence: level }));
  assert.equal(report([...rows(9, "low", 1), ...rows(12, "high", 12)]).pattern, "insufficient");
  assert.equal(report([...rows(10, "low", 4), ...rows(12, "high", 10)]).pattern, "rises");
  assert.equal(report([...rows(10, "low", 9), ...rows(12, "high", 3)]).pattern, "falls");
});
test("first impression and final answer are compared, not merged", () => {
  const r = report([event(a, "2026-06-01", "correct", { first: { outcome: "incorrect" } }), event(b, "2026-06-01", "incorrect", { first: { outcome: "correct" } }), event(c, "2026-06-01", "correct", { first: { outcome: "insufficient" } }), event(d, "2026-06-01", "correct")]).shift;
  assert.deepEqual([r.corrected, r.lost, r.other, r.none], [1, 1, 1, 1]);
});
test("no probability score is derived from ordinal confidence", () => {
  assert.doesNotMatch(JSON.stringify(report([event(a, "2026-06-01", "correct", { confidence: "high" })])), /brier|ece|probab/i);
});
test("mistake list counts errors per lesion and keeps the latest choice", () => {
  const events = [event(a, "2026-06-01", "incorrect", { pick: "melanoma", confidence: "high" }), event(a, "2026-06-03", "incorrect"), event(b, "2026-06-02", "correct"), event(c, "2026-06-02", "insufficient")];
  const list = analytics.mistakes({ events, registry, cards: scheduler.replay(events) });
  assert.equal(list.length, 1);
  assert.deepEqual([list[0].count, list[0].high, list[0].last.pick, list[0].pairs.length, list[0].card.due], [2, 1, null, registry.groupOfCase(a) === "melanoma" ? 0 : 1, "2026-06-04"]);
});

/* ---------- registry ---------- */
test("every case can be asked fairly with four different answers", () => {
  const { lineage } = require("../data/taxonomy");
  for (const id of registry.lesions) {
    const o = registry.options(id), item = registry.cases.get(id);
    assert.equal(o.length, 4, id); assert.ok(o.includes(item.group), id);
    assert.equal(new Set(o.map(lineage)).size, 4, id + " offers close relatives");
    for (const second of item.also) if (second !== item.group) assert.equal(o.includes(second), false, id + " offers its second lesion");
    assert.deepEqual(registry.options(id), o, "stable order"); assert.ok(item.family, id); assert.ok(item.clinical || item.dermoscopy, id);
  }
});
test("the registry covers all production cases and copies no findings", () => {
  const { window: w } = load();
  assert.equal(registry.cases.size, w.DOCUTIS_CASE_INDEX.cases.length);
  for (const item of registry.cases.values()) assert.equal(item.record, w.DOCUTIS_CASE_DETAILS[item.id]);
});

/* ---------- session ---------- */
test("a session retries a missed case once, only after other cases, and does not count it", () => {
  const x = bench(), ids = x.registry.lesions.slice(0, 5);
  x.engine.begin(ids); x.answer(null, "incorrect", { stop: false }); x.engine.next();
  for (let i = 1; i < 5; i += 1) { x.answer(null, "correct", { stop: false }); x.engine.next(); }
  assert.equal(x.store.state.session.item.caseId, ids[0]);
  const retry = x.answer(null, "correct", { stop: false, confidence: "high" });
  assert.equal(retry.retry, true); assert.equal(x.engine.next().finished, true);
  assert.equal(x.engine.card(ids[0]).due, "2026-12-02"); assert.equal(x.engine.dashboard(0).practice, 1);
  const short = bench(); short.engine.begin(ids.slice(0, 2)); short.answer(null, "incorrect", { stop: false }); assert.equal(short.store.state.session.queue.length, 2); short.engine.next(); short.answer(null, "correct", { stop: false });
  assert.equal(short.engine.next().finished, true, "too few cases in between: no retry");
});
test("help stays locked until the first impression, and the first impression never changes", () => {
  const x = bench(); x.engine.begin([x.registry.lesions[0]]); const item = x.store.state.session.item;
  x.engine.help("dermoscopy"); assert.deepEqual(item.help, []); assert.equal(x.engine.submit(), null);
  x.engine.choose(item.options[0]); const first = { ...item.first }; x.engine.help("dermoscopy"); x.engine.choose(item.options[1]);
  assert.deepEqual([item.first, item.help, item.pick], [first, ["dermoscopy"], item.options[1]]);
  assert.equal(x.engine.choose("not-an-option"), null);
  const e = x.engine.submit(); assert.equal(x.engine.submit(), null, "one answer per question"); assert.equal(e.kind, "attempt");
});
test("marking an answer as hard moves the review to the next day", () => {
  const x = bench(), id = x.registry.lesions[0]; x.engine.begin([id]); x.answer(null, "correct", { stop: false, confidence: "high" });
  assert.equal(x.engine.card(id).interval, 7); x.engine.hard(true); assert.equal(x.engine.card(id).interval, 1); x.engine.hard(false); assert.equal(x.engine.card(id).interval, 7);
});
test("daily limits count what was already done today", () => {
  const x = bench(); x.store.state.settings.newPerDay = 3; const ids = x.registry.lesions;
  x.answer(ids[0], "correct"); x.answer(ids[1], "correct");
  assert.equal(x.engine.overview().newLeft, 1); assert.equal(x.engine.queue({ mode: "quick", size: 10 }).length, 1);
  x.days(1); assert.equal(x.engine.overview().newLeft, 3);
});
test("the demo learner is synthetic, repeatable and valid", () => {
  const now = Date.parse("2026-12-26T10:00:00Z"), make = () => demo.build({ registry, now, timeZone: "UTC" }), s = make();
  assert.deepEqual(make(), s); assert.equal(s.historyBasis, "demo"); assert.ok(s.events.every(e => e.synthetic === true));
  const checked = model.clean(s); assert.deepEqual([checked.dropped, checked.duplicates], [0, 0]);
  assert.ok(s.events.every(e => e.at <= now && registry.cases.has(e.caseId)));
});
