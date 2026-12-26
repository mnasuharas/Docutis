/* Synthetic learner for demonstration. It answers with the real engine on a simulated clock.
   Case records are never altered; only the answers are invented, and every event carries synthetic: true. */
(function (root, factory) {
  "use strict";
  if (typeof module === "object" && module.exports) module.exports = factory(require("./store"), require("./engine"), require("./scheduler"));
  else (root.DLE = root.DLE || {}).demo = factory(root.DLE.store, root.DLE.engine, root.DLE.scheduler);
})(typeof window !== "undefined" ? window : globalThis, function (storeApi, engineApi, scheduler) {
  "use strict";
  const DAY = 86400000;
  // Study days before today, and cases per day. Gaps are deliberate, so some reviews become overdue.
  const PLAN = [[62, 6], [60, 6], [57, 8], [55, 6], [52, 6], [48, 8], [47, 5], [44, 6], [41, 7], [38, 8], [36, 5], [33, 8], [30, 8], [27, 6], [25, 7], [22, 8], [20, 6], [17, 8], [15, 7], [13, 6], [10, 8], [8, 8], [7, 10], [5, 14], [3, 15], [2, 14], [1, 13]];
  const PULL = { "melanoma": ["melanocytic-nevus", "seborrheic-keratosis"], "melanocytic-nevus": ["melanoma"], "seborrheic-keratosis": ["melanoma"], "basal-cell-carcinoma": ["melanoma"], "lentigo-maligna": ["solar-lentigo"], "solar-lentigo": ["lentigo-maligna"], "squamous-cell-carcinoma": ["keratoacanthoma", "actinic-keratosis"] };

  function build({ registry, now, seed = 20261226, timeZone }) {
    const rng = scheduler.seeded(seed);
    let clock = now;
    const box = {};
    const memory = { getItem: k => Object.prototype.hasOwnProperty.call(box, k) ? box[k] : null, setItem: (k, v) => { box[k] = v; }, removeItem: k => { delete box[k]; } };
    const store = storeApi.create(memory, { demo: true, simulate: true });
    const engine = engineApi.create({ store, registry, now: () => clock, rng, timeZone });
    engine.setBasis("demo");
    for (const [ago, size] of PLAN) {
      clock = now - ago * DAY - Math.floor(rng() * 3) * 3600000;
      const due = engine.queue({ mode: "due", size: size + 5 }), fresh = engine.queue({ mode: "quick", size: 300 }).filter(id => !engine.card(id));
      if (!engine.begin(due.concat(fresh.slice(0, ago > 40 ? 6 : ago > 20 ? 3 : 1)), { mode: "quick" })) continue;
      for (let guard = 0; guard < 40 && store.state.session; guard += 1) {
        const item = store.state.session.item, right = registry.groupOfCase(item.caseId), card = engine.card(item.caseId);
        engine.seen(); clock += 4000 + Math.floor(rng() * 9000);
        const skill = Math.min(0.93, 0.5 + (card ? card.attempts * 0.11 : 0) + (62 - ago) * 0.002);
        const wrong = item.options.filter(o => o !== right), pull = wrong.filter(o => (PULL[right] || []).includes(o));
        const miss = () => pull.length && rng() < 0.75 ? pull[Math.floor(rng() * pull.length)] : wrong[Math.floor(rng() * wrong.length)];
        const roll = rng(), final = roll < 0.05 ? "?" : roll < 0.05 + skill * 0.95 ? right : miss();
        const first = rng() < 0.78 ? final : rng() < 0.4 ? "?" : final === right ? miss() : rng() < 0.4 ? right : miss();
        engine.choose(first);
        if (rng() < 0.4 && registry.cases.get(item.caseId).dermoscopy) engine.help("dermoscopy");
        if (first !== final) engine.choose(final);
        clock += 6000 + Math.floor(rng() * 30000);
        const c = rng();
        if (c > 0.1) engine.rate(final === right ? (c > 0.45 ? "high" : c > 0.25 ? "medium" : "low") : (c > 0.68 ? "high" : c > 0.4 ? "medium" : "low"));
        engine.submit();
        if (final === right && rng() < 0.06) engine.hard(true);
        if (rng() < 0.05) engine.toggle("bookmarks", item.caseId);
        clock += 8000; engine.next();
      }
    }
    clock = now;
    const mistakes = engine.mistakes();
    if (mistakes.length > 6) { engine.toggle("later", mistakes[2].caseId); engine.toggle("suspended", mistakes[5].caseId); }
    return JSON.parse(JSON.stringify(store.state));
  }
  return Object.freeze({ build, PLAN });
});
