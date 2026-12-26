/* Pure session logic: no DOM, no storage, no network. The random source is injected so that tests can control it. */
(function (root) {
  "use strict";
  const MODES = ["A", "B", "C", "D"];
  const REPEAT = new Set(["incorrect", "cautious", "overcall"]);

  function inMode(pair, mode) {
    if (mode === "C") return true;
    if (mode === "D") return pair.verdict === "uncertain" || pair.control;
    return pair.verdict === "separable";
  }
  function pool(pairs, filter) {
    return pairs.filter(pair => inMode(pair, filter.mode) &&
      (!filter.level || pair.difficulty === Number(filter.level)) && (!filter.group || pair.group === filter.group));
  }
  function shuffle(list, rng) {
    const out = list.slice();
    for (let i = out.length - 1; i > 0; i -= 1) {
      const j = Math.floor(rng() * (i + 1));
      [out[i], out[j]] = [out[j], out[i]];
    }
    return out;
  }
  /* One exercise. Sides, the diagnosis asked for and the option order are drawn independently every time. */
  function createItem(pair, mode, rng) {
    const swap = rng() < 0.5, askOther = rng() < 0.5;
    const sides = swap ? { A: pair.other, B: pair.target } : { A: pair.target, B: pair.other };
    const ask = askOther ? pair.other : pair.target;
    return { pairId: pair.id, mode, sides, ask, optionOrder: mode === "B" ? shuffle([0, 1, 2, 3], rng) : null };
  }
  const createSession = (pairs, mode, rng) => shuffle(pairs, rng).map(pair => createItem(pair, mode, rng));
  const sideOf = (item, caseId) => (item.sides.A === caseId ? "A" : "B");

  /* Answers: "A" | "B" | "U" in modes A, C and D; "0".."3" (index into the source option list, 0 = documented clue) in mode B. */
  const answersFor = item => (item.mode === "B" ? item.optionOrder.map(String) : ["A", "B", "U"]);
  function bestAnswer(item, pair) {
    if (item.mode === "B") return "0";
    if (item.mode === "D" && pair.verdict === "uncertain") return "U";
    return sideOf(item, item.ask);
  }
  function grade(item, pair, answer) {
    if (!answersFor(item).includes(answer)) throw new Error(`invalid answer ${answer}`);
    if (item.mode === "C") return { outcome: "impression", hit: answer === sideOf(item, item.ask) };
    const best = bestAnswer(item, pair);
    if (answer === best) return { outcome: "correct", hit: true };
    if (item.mode === "B") return { outcome: "incorrect", hit: false };
    if (best === "U") return { outcome: "overcall", hit: answer === sideOf(item, item.ask) };
    return { outcome: answer === "U" ? "cautious" : "incorrect", hit: false };
  }
  /* A side picked on an uncertain pair that happens to agree with the label is overconfidence, not a mismatch. */
  const isHighMiss = r => r.confidence === "high" && !r.hit && (r.outcome === "incorrect" || r.outcome === "overcall");
  function summarize(results) {
    const count = test => results.filter(test).length;
    return {
      done: results.length, correct: count(r => r.outcome === "correct"), cautious: count(r => r.outcome === "cautious"),
      unscored: count(r => r.outcome === "impression"),
      highMiss: count(isHighMiss),
      repeat: results.filter(r => REPEAT.has(r.outcome)).map(r => r.pairId)
    };
  }
  /* Small deterministic generator for previews and tests (?seed=7). */
  function seeded(seed) {
    let a = seed >>> 0;
    return () => {
      a = (a + 0x6D2B79F5) >>> 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  root.DDX_ENGINE = { MODES, inMode, pool, shuffle, createItem, createSession, sideOf, answersFor, bestAnswer, grade, isHighMiss, summarize, seeded };
}(typeof window === "undefined" ? globalThis : window));
