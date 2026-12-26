"use strict";
const fs = require("node:fs"), path = require("node:path"), vm = require("node:vm");
const here = path.join(__dirname, ".."), root = path.join(here, "../..");
const DLE = Object.fromEntries(["calendar", "confidence", "codec", "adapter", "integrity", "scheduler", "model", "store", "transfer", "analytics", "engine", "registry", "demo", "source"].map(n => [n, require("../src/" + n)]));
const links = require("../data/lesion-links");
/* Production case files are evaluated in a sandbox: read only, no globals leak into the tests. */
let production;
function load() {
  if (production) return production;
  const box = { window: {} };
  vm.createContext(box);
  const run = f => vm.runInContext(fs.readFileSync(path.join(root, f), "utf8"), box, { filename: f });
  ["case-index.js", "pattern-data.js", "blick-pool.js"].forEach(run);
  for (const chunk of new Set(box.window.DOCUTIS_CASE_INDEX.cases.map(c => c.chunk))) run("case-chunks/" + chunk + ".js");
  const w = box.window;
  production = { window: w, registry: DLE.registry.create({ index: w.DOCUTIS_CASE_INDEX, details: w.DOCUTIS_CASE_DETAILS, patterns: w.DOCUTIS_PATTERNS, blickPool: w.BLICK_POOL, links }) };
  return production;
}
function memory(entries = {}) {
  const data = { ...entries }, log = [];
  return { data, log, getItem: k => { log.push(k); return Object.hasOwn(data, k) ? data[k] : null; }, setItem: (k, v) => { log.push(k); data[k] = String(v); }, removeItem: k => { log.push(k); delete data[k]; } };
}
/* Engine with a clock that the test moves by hand. */
function bench({ start = "2026-12-01T10:00:00Z", timeZone = "UTC", storage = memory(), basis = "none_declared", seed = 7 } = {}) {
  const clock = { ms: Date.parse(start) };
  const store = DLE.store.create(storage);
  const { registry } = load();
  const engine = DLE.engine.create({ store, registry, now: () => clock.ms, rng: DLE.scheduler.seeded(seed), timeZone });
  if (basis) engine.setBasis(basis);
  /* Answers one case completely. want: correct | incorrect | insufficient */
  function answer(caseId, want = "correct", { confidence = null, first = null, targeted = false, stop = true } = {}) {
    if (!store.state.session) engine.begin([caseId], { mode: "single", targeted });
    const item = store.state.session.item, right = registry.groupOfCase(item.caseId), wrong = item.options.find(o => o !== right);
    const pick = w => w === "correct" ? right : w === "incorrect" ? wrong : "?";
    engine.seen(); engine.choose(pick(first || want)); if (first && first !== want) engine.choose(pick(want));
    if (confidence) engine.rate(confidence);
    clock.ms += 20000;
    const event = engine.submit();
    if (stop) engine.stop();
    return event;
  }
  const days = n => { clock.ms += n * 86400000; };
  return { clock, store, storage, engine, registry, answer, days };
}
const event = (caseId, day, outcome = "correct", extra = {}) => ({ id: "engine:" + caseId + ":attempt:" + day + (extra.n || ""), kind: "attempt", caseId, source: "engine", at: Date.parse(day + "T10:00:00Z") + (extra.n || 0) * 60000, day, outcome, pick: null, confidence: null, first: null, blind: false, reasons: [], ...extra });
module.exports = { ...DLE, links, load, memory, bench, event, here, root };
