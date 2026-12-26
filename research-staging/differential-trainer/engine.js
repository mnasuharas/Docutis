/* Pure session logic: no DOM, no storage, no network. The random source is injected so that tests can control it. */
(function (root) {
  "use strict";
  const MODES = ["A", "B", "C", "D", "E"];
  const REPEAT = new Set(["incorrect", "cautious", "overcall"]);

  function inMode(pair, mode) {
    if (mode === "C" || mode === "E") return true;
    if (!pair.scored) return false; /* no recorded histopathology on the malignant side, or held until a clinical decision: teaching only */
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
  const NEEDS = ["histo", "clinical", "derm", "history", "compare", "focus", "palpation", "followup", "whole", "scratch"];
  const draw = (list, n, rng) => shuffle(list, rng).slice(0, n);
  /* One exercise. Sides, the diagnosis asked for and the option order are drawn independently every time.
     info = { pairs, familyOf } is only needed for mode E, which builds its steps here. */
  function createItem(pair, mode, rng, info) {
    const swap = rng() < 0.5, askOther = rng() < 0.5;
    const sides = swap ? { A: pair.other, B: pair.target } : { A: pair.target, B: pair.other };
    const ask = askOther ? pair.other : pair.target;
    const item = { pairId: pair.id, mode, sides, ask, optionOrder: mode === "B" ? shuffle([0, 1, 2, 3], rng) : null, review: false };
    if (mode === "E") item.steps = createSteps(pair, item, rng, info);
    return item;
  }
  /* First finding of a list that is documented in the case record; findings of class C or D are never used as an answer. */
  function documented(pair, list, size) {
    const open = new Set(Object.values(pair.basis || {}).flat());
    for (let i = 0; i < size; i += 1) if (!open.has(`${list}.${i}`)) return `${list}.${i}`;
    return null;
  }
  /* Reasoning steps. Uncertain pairs skip the weighing step, because no documented finding carries enough weight. */
  function createSteps(pair, item, rng, info) {
    const other = item.ask === pair.target ? pair.other : pair.target, separable = pair.verdict === "separable";
    const alt = info.familyOf(other), own = info.familyOf(item.ask), linked = new Set([alt, own]);
    for (const p of info.pairs) { const f = [info.familyOf(p.target), info.familyOf(p.other)]; if (f.includes(own)) f.forEach(x => linked.add(x)); }
    const rest = [...new Set(info.pairs.flatMap(p => [info.familyOf(p.target), info.familyOf(p.other)]))].filter(x => !linked.has(x));
    const steps = [{ id: "e1", options: ["A", "B", "U"], model: null }];
    const target = documented(pair, "target", 2), counter = documented(pair, "other", 2), shared = documented(pair, "shared", 2);
    steps.push(separable ? { id: "e2", options: [...shuffle(["opt.0", "opt.1", "opt.2", "opt.3"], rng), "none"], model: "opt.0" }
      : { id: "e2", options: [...shuffle([target, counter, shared].filter(Boolean), rng), "none"], model: "none" });
    steps.push({ id: "e3", options: shuffle([alt, ...draw(rest, 3, rng)], rng), model: alt });
    if (separable && target && counter) {
      const mine = item.ask === pair.target ? target : counter;
      steps.push({ id: "e4", side: sideOf(item, item.ask), options: shuffle([target, counter, shared].filter(Boolean), rng), model: mine });
    }
    steps.push({ id: "e5", options: ["A", "B", "U"], model: separable ? sideOf(item, item.ask) : "U" });
    const extra = draw(NEEDS.filter(x => !pair.needs.includes(x) && !(x === "derm" && pair.modality === "dermoscopy") && x !== "scratch"), 3, rng);
    steps.push({ id: "e6", options: NEEDS.filter(x => pair.needs.includes(x) || extra.includes(x)), model: pair.needs, multiple: true });
    return steps;
  }
  /* Session without repeated lesions. A pair whose lesion is already in the session is held back and offered later as review.
     revealed = lesions whose diagnosis was shown earlier in this tab; such an exercise is marked as review from the start. */
  function planSession(pairs, mode, rng, info, revealed = new Set(), review = false) {
    const used = new Set(), items = [], held = [], known = [];
    const lesions = pair => [info.lesionOf(pair.target), info.lesionOf(pair.other)];
    const order = shuffle(pairs, rng);
    if (!review) order.sort((a, b) => lesions(a).some(x => revealed.has(x)) - lesions(b).some(x => revealed.has(x))); /* unseen lesions first */
    for (const pair of order) {
      if (!review && lesions(pair).some(x => used.has(x))) { held.push(pair.id); continue; }
      lesions(pair).forEach(x => used.add(x));
      const item = createItem(pair, mode, rng, info);
      item.review = review || lesions(pair).some(x => revealed.has(x));
      (item.review && !review ? known : items).push(item);
    }
    return { items: [...items, ...known], held };
  }
  const createSession = (pairs, mode, rng, info) => shuffle(pairs, rng).map(pair => createItem(pair, mode, rng, info));
  const sideOf = (item, caseId) => (item.sides.A === caseId ? "A" : "B");

  /* Answers: "A" | "B" | "U" in modes A, C, D and E (in E this is the sufficiency step); "0".."3" (index into the source option list, 0 = documented clue) in mode B. */
  const answersFor = item => (item.mode === "B" ? item.optionOrder.map(String) : ["A", "B", "U"]);
  function bestAnswer(item, pair) {
    if (item.mode === "B") return "0";
    if (item.mode === "D" && pair.verdict === "uncertain") return "U";
    return sideOf(item, item.ask);
  }
  function grade(item, pair, answer) {
    if (!answersFor(item).includes(answer)) throw new Error(`invalid answer ${answer}`);
    if (item.mode === "C" || item.mode === "E") return { outcome: "impression", hit: answer === sideOf(item, item.ask) };
    const best = bestAnswer(item, pair);
    if (answer === best) return { outcome: "correct", hit: true };
    if (item.mode === "B") return { outcome: "incorrect", hit: false };
    if (best === "U") return { outcome: "overcall", hit: answer === sideOf(item, item.ask) };
    return { outcome: answer === "U" ? "cautious" : "incorrect", hit: false };
  }
  /* A side picked on an uncertain pair that happens to agree with the label is overconfidence, not a mismatch. */
  const isHighMiss = r => r.confidence === "high" && !r.hit && (r.outcome === "incorrect" || r.outcome === "overcall");
  /* Counts for new assessments only. Exercises marked as review are listed separately and never add to the matches. */
  function summarize(results) {
    const fresh = results.filter(r => !r.review), count = test => fresh.filter(test).length;
    return {
      done: results.length, reviewed: results.length - fresh.length, correct: count(r => r.outcome === "correct"), cautious: count(r => r.outcome === "cautious"),
      unscored: count(r => r.outcome === "impression"), highMiss: count(isHighMiss),
      repeat: [...new Set(results.filter(r => REPEAT.has(r.outcome)).map(r => r.pairId))]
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
  root.DDX_ENGINE = { MODES, NEEDS, inMode, pool, shuffle, documented, createItem, createSession, planSession, sideOf, answersFor, bestAnswer, grade, isHighMiss, summarize, seeded };
}(typeof window === "undefined" ? globalThis : window));
