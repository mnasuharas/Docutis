"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const tracker = require("../weak-spot.js");

function memory() {
  const data = new Map();
  return {
    getItem: key => (data.has(key) ? data.get(key) : null),
    setItem: (key, value) => { data.set(key, String(value)); },
    removeItem: key => { data.delete(key); }
  };
}

test("the tracker records per-case and per-group results and names missed diagnosis pairs", () => {
  const store = memory();
  tracker.record({ caseId: "case-a", diagnosis: "Amelanotic melanoma", category: "Melanoma", chosen: "BCC", correct: false, at: 1000 }, store);
  tracker.record({ caseId: "case-a", diagnosis: "Amelanotic melanoma", category: "Melanoma", chosen: "BCC", correct: false, at: 2000 }, store);
  tracker.record({ caseId: "case-b", diagnosis: "BCC", category: "Keratinocyte carcinomas", chosen: "BCC", correct: true, at: 3000 }, store);
  const state = tracker.read(store);
  assert.equal(state.cases["case-a"].attempts, 2);
  assert.equal(state.cases["case-a"].misses, 2);
  assert.equal(state.groups.Melanoma.misses, 2);
  assert.equal(state.groups["Keratinocyte carcinomas"].attempts, 1);
  const view = tracker.summary(store);
  assert.equal(view.pairs[0].label, "BCC vs. Amelanotic melanoma");
  assert.equal(view.pairs[0].misses, 2);
  assert.ok(view.groups[0].accuracy <= view.groups[view.groups.length - 1].accuracy);
});

test("spaced repetition puts missed cases first, then unseen, then long-unseen cases", () => {
  const store = memory();
  const now = Date.UTC(2026, 11, 25);
  tracker.record({ caseId: "fresh-hit", diagnosis: "Nevus", category: "Benign melanocytic", chosen: "Nevus", correct: true, at: now - 86400000 }, store);
  tracker.record({ caseId: "old-hit", diagnosis: "Nevus", category: "Benign melanocytic", chosen: "Nevus", correct: true, at: now - 20 * 86400000 }, store);
  tracker.record({ caseId: "missed", diagnosis: "Melanoma", category: "Melanoma", chosen: "Nevus", correct: false, at: now - 2 * 86400000 }, store);
  const ranked = tracker.queue(["fresh-hit", "old-hit", "unseen", "missed"], store, now).map(item => item.id);
  assert.deepEqual(ranked, ["missed", "unseen", "old-hit", "fresh-hit"]);
});

test("reset clears only the local weak-spot store", () => {
  const store = memory();
  store.setItem("docutis-language", "tr");
  tracker.record({ caseId: "case-a", diagnosis: "Melanoma", category: "Melanoma", chosen: "BCC", correct: false }, store);
  tracker.reset(store);
  assert.equal(store.getItem(tracker.STORAGE_KEY), null);
  assert.equal(store.getItem("docutis-language"), "tr");
  assert.deepEqual(tracker.read(store), tracker.emptyState());
  assert.equal(tracker.summary(store).attempts, 0);
});
