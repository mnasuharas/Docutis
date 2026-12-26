"use strict";
const test = require("node:test"), assert = require("node:assert/strict");
const { calendar, scheduler, bench, event } = require("./helpers");
const C = "case-a", play = (rows, config) => scheduler.replay(rows, { config }).get(C);
const hi = { confidence: "high" };

test("first answer uses the documented starting intervals", () => {
  const due = (outcome, extra) => { const c = play([event(C, "2026-03-01", outcome, extra)]); return calendar.diffDays("2026-03-01", c.due); };
  assert.equal(due("incorrect"), 1);
  assert.equal(due("insufficient"), 1);
  assert.equal(due("correct", { hard: true, ...hi }), 1);
  assert.equal(due("correct", { confidence: "low" }), 3);
  assert.equal(due("correct", { confidence: "medium" }), 3);
  assert.equal(due("correct"), 3, "a missing rating delays growth but is not stored as low");
  assert.equal(due("correct", hi), 7);
  assert.equal(due("correct", { ...hi, first: { outcome: "incorrect" } }), 3, "a corrected first impression is not yet certain");
});
test("successful reviews climb 14, 30, 60, 90 and stay at 90", () => {
  let day = "2026-01-01"; const rows = [], gaps = [];
  for (let i = 0; i < 7; i += 1) { rows.push(event(C, day, "correct", hi)); const c = play(rows); gaps.push(c.interval); day = c.due; }
  assert.deepEqual(gaps, [7, 14, 30, 60, 90, 90, 90]);
  assert.equal(play(rows).state, "review");
});
test("uncertain reviews repeat the interval, hard steps back, an error relearns", () => {
  const base = [event(C, "2026-01-01", "correct", hi), event(C, "2026-01-08", "correct", hi), event(C, "2026-01-22", "correct", hi)];
  assert.equal(play(base).interval, 30);
  assert.equal(play([...base, event(C, "2026-02-21", "correct", { confidence: "low" })]).interval, 30);
  const hard = play([...base, event(C, "2026-02-21", "correct", { hard: true })]);
  assert.deepEqual([hard.interval, hard.step], [1, 2]);
  const lapse = play([...base, event(C, "2026-02-21", "incorrect", hi)]);
  assert.deepEqual([lapse.state, lapse.interval, lapse.lapses, lapse.highConfidenceErrors], ["relearning", 1, 1, 1]);
  const back = play([...base, event(C, "2026-02-21", "incorrect"), event(C, "2026-02-22", "correct", hi)]);
  assert.deepEqual([back.state, back.interval], ["relearning", 7]);
});
test("same-day repeats cannot build mastery, but a same-day error counts", () => {
  const wrong = [event(C, "2026-01-01", "incorrect")];
  for (let n = 1; n < 6; n += 1) wrong.push(event(C, "2026-01-01", "correct", { ...hi, n }));
  const c = play(wrong);
  assert.deepEqual([c.due, c.step, c.counted, c.attempts], ["2026-01-02", 0, 1, 6]);
  const later = play([event(C, "2026-01-01", "correct", hi), event(C, "2026-01-01", "incorrect", { n: 1 })]);
  assert.equal(later.due, "2026-01-02");
});
test("an early correct review keeps the plan, an early error does not", () => {
  const a = event(C, "2026-01-01", "correct", hi);
  assert.equal(play([a, event(C, "2026-01-03", "correct", hi)]).due, "2026-01-08");
  assert.equal(play([a, event(C, "2026-01-03", "incorrect")]).due, "2026-01-04");
});
test("repeated errors are flagged and the flag clears after two successful steps", () => {
  const rows = ["01", "02", "03"].map(d => event(C, "2026-01-" + d, "incorrect"));
  assert.equal(play(rows).repeatedError, true);
  assert.equal(play([...rows, event(C, "2026-01-04", "correct", hi), event(C, "2026-01-11", "correct", hi)]).repeatedError, false);
});
test("intervals are configurable; unusable values fall back", () => {
  assert.equal(play([event(C, "2026-01-01", "correct", hi)], { confident: 5 }).interval, 5);
  const c = scheduler.cleanConfig({ incorrect: 0, hard: 2.5, uncertain: 999, ladder: [30, 14] });
  assert.deepEqual([c.incorrect, c.hard, c.uncertain, c.ladder], [1, 1, 3, [14, 30, 60, 90]]);
});
test("due, overdue, waiting, new and suspended", () => {
  const c = play([event(C, "2026-01-01", "correct", hi)]);
  assert.equal(scheduler.status(c, "2026-01-07").timing, "waiting");
  assert.equal(scheduler.status(c, "2026-01-08").timing, "due");
  assert.deepEqual(scheduler.status(c, "2026-01-11"), { state: "learning", timing: "overdue", overdueDays: 3 });
  assert.equal(scheduler.status(undefined, "2026-01-01").state, "new");
  assert.equal(scheduler.status(c, "2026-01-11", { day: "2026-01-09", until: "2026-01-20" }).state, "suspended");
  assert.equal(scheduler.status(c, "2026-01-20", { day: "2026-01-09", until: "2026-01-20" }).timing, "overdue", "comes back by itself");
});
test("queues are deterministic for a seed and put open high-confidence errors first", () => {
  const cards = scheduler.replay([event("case-a", "2026-01-01", "correct", hi), event("case-b", "2026-01-05", "incorrect", hi), event("case-c", "2026-01-01", "incorrect")]);
  const run = seed => scheduler.buildQueue({ ids: ["case-a", "case-b", "case-c", "case-d", "case-e"], cards, today: "2026-01-09", rng: scheduler.seeded(seed), limits: { size: 5, newPerDay: 1 } });
  assert.deepEqual(run(1), run(1));
  assert.deepEqual(run(1).slice(0, 3), ["case-b", "case-c", "case-a"]);
  assert.equal(run(1).length, 4, "only one new case per day");
  const some = opts => scheduler.buildQueue({ ids: ["case-a", "case-b", "case-c", "case-d"], cards, today: "2026-01-09", rng: scheduler.seeded(1), ...opts });
  assert.deepEqual(some({ mode: "high_confidence" }), ["case-b"]);
  assert.deepEqual(some({ mode: "mistakes" }).sort(), ["case-b", "case-c"]);
  assert.equal(some({ mode: "due", limits: { reviewsPerDay: 3, reviewsDoneToday: 2 } }).length, 1);
  assert.equal(some({ mode: "due", suspended: { "case-b": { day: "2026-01-06" } } }).includes("case-b"), false);
});

/* ---------- dates ---------- */
test("civil dates ignore 23- and 25-hour days", () => {
  const tz = { timeZone: "Europe/Berlin" };
  for (const [now, next] of [["2026-03-28T22:30:00Z", "2026-03-29"], ["2026-10-24T21:30:00Z", "2026-10-25"]]) {
    const day = calendar.dayKey(Date.parse(now), tz);
    assert.equal(calendar.addDays(day, 1), next);
    assert.equal(calendar.diffDays(day, next), 1);
  }
  assert.equal(calendar.dayKey(Date.parse("2026-10-25T00:30:00Z"), tz), calendar.dayKey(Date.parse("2026-10-25T01:30:00Z"), tz), "the repeated hour stays on one day");
  assert.equal(calendar.addDays("2028-02-28", 1), "2028-02-29");
  assert.equal(calendar.addDays("2026-12-31", 1), "2027-01-01");
  assert.equal(calendar.isDay("2026-02-30"), false);
  assert.equal(calendar.weekKey("2026-12-27"), "2026-12-21");
});
test("midnight is decided by the local zone and the optional day start", () => {
  const ms = Date.parse("2026-12-26T22:30:00Z");
  assert.equal(calendar.dayKey(ms, { timeZone: "Europe/Berlin" }), "2026-12-26");
  assert.equal(calendar.dayKey(ms, { timeZone: "Europe/Istanbul" }), "2026-12-27");
  assert.equal(calendar.dayKey(ms, { timeZone: "Europe/Istanbul", startHour: 4 }), "2026-12-26");
});
test("23:59 and 00:01 are two days across a daylight saving change", () => {
  const b = bench({ start: "2026-03-28T22:59:00Z", timeZone: "Europe/Berlin" });
  const id = b.registry.lesions[0];
  b.answer(id, "incorrect");
  assert.equal(b.engine.statusOf(id).timing, "waiting");
  b.clock.ms = Date.parse("2026-03-28T23:01:00Z");
  assert.equal(b.engine.today(), "2026-03-29");
  assert.equal(b.engine.statusOf(id).timing, "due");
});
test("a clock that jumps back never moves a due date earlier", () => {
  const b = bench({ start: "2026-05-10T10:00:00Z" }), id = b.registry.lesions[0];
  b.answer(id, "correct", { confidence: "high" });
  assert.equal(b.engine.card(id).due, "2026-05-17");
  b.days(-40);
  assert.equal(b.engine.clockBehind(), true);
  b.answer(id, "correct", { confidence: "high" });
  const card = b.engine.card(id);
  assert.deepEqual([card.due, card.step, card.clockAdjusted], ["2026-05-17", 1, true]);
});
