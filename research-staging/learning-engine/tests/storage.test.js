"use strict";
const test = require("node:test"), assert = require("node:assert/strict");
const { store: S, codec, model, transfer, bench, memory, event, load } = require("./helpers");
const NS = "docutis-research-learning-v01";
const ctx = b => ({ now: b.clock.ms, timeZone: "UTC", startHour: 0, groupOfCase: b.registry.groupOfCase, knownCase: id => b.registry.cases.has(id) });
const plain = v => JSON.parse(JSON.stringify(v));
const plainState = b => plain(b.store.state); // the form that v0.1 exported
const onDisk = text => codec.decode(JSON.parse(text));
function filled() {
  const b = bench(), ids = b.registry.lesions.slice(0, 5);
  b.answer(ids[0], "correct", { confidence: "high" }); b.answer(ids[1], "incorrect", { confidence: "high", first: "correct" }); b.answer(ids[2], "insufficient");
  b.engine.toggle("bookmarks", ids[1]); b.engine.toggle("suspended", ids[2], "2027-01-01"); b.days(1); b.answer(ids[1], "correct");
  return b;
}
const v2 = (events, extra = {}) => JSON.stringify({ version: 2, events, prior: [], seen: [], ...extra });
const h2 = (caseId, kind, at, extra = {}) => ({ id: ["blick", caseId, kind, "t" + at].join(":"), token: "t" + at, source: "blick", caseId, kind, at: Date.parse(at), prior: false, exposed: false, repeat: false, hint: false, blind: kind === "attempt", confidence: null, first: null, final: null, firstPick: null, finalPick: null, ...extra });

test("only the prototype namespace is ever read or written", () => {
  const b = filled();
  b.store.backup(); b.store.reset(); b.store.restore();
  assert.ok(b.storage.log.length > 10);
  assert.deepEqual([...new Set(b.storage.log)].filter(k => !k.startsWith(NS)), []);
  const d = S.create(memory(), { demo: true });
  assert.ok(Object.values(d.KEYS).every(k => k.startsWith(NS + ".demo")));
});
test("export and import round trip keeps every answer, mark and setting", () => {
  const a = filled(), text = a.engine.exportText(), b = bench();
  b.clock.ms = a.clock.ms;
  const parsed = b.engine.importText(text);
  assert.equal(parsed.ok, true); assert.equal(parsed.preview.added, a.store.state.events.length); assert.equal(parsed.dropped, 0);
  assert.deepEqual(b.engine.applyImport(parsed, { mode: "replace" }), { ok: true });
  for (const key of ["events", "bookmarks", "suspended", "later", "settings", "historyBasis"]) assert.deepEqual(plain(b.store.state[key]), plain(a.store.state[key]), key);
  assert.deepEqual([...b.engine.cards()], [...a.engine.cards()]);
  assert.equal(JSON.parse(text).state.session, null);
});
test("importing the same file twice adds nothing", () => {
  const b = filled(), n = b.store.state.events.length, parsed = b.engine.importText(b.engine.exportText());
  assert.deepEqual([parsed.preview.added, parsed.preview.same, parsed.preview.conflicts.length], [0, n, 0]);
  b.engine.applyImport(parsed, { mode: "merge" });
  assert.equal(b.store.state.events.length, n);
  assert.equal(b.store.append(b.store.state.events[0]), null, "a duplicate event is refused");
});
test("a differing record is reported; the learner decides which one stays", () => {
  const b = filled(), raw = plainState(b), i = raw.events.findIndex(e => e.kind === "attempt" && e.outcome === "incorrect");
  raw.events[i].outcome = "correct";
  const parsed = b.engine.importText(JSON.stringify(raw));
  assert.equal(parsed.preview.conflicts.length, 1);
  b.engine.applyImport(parsed, { mode: "merge", conflicts: "own" });
  assert.equal(b.store.state.events[i].outcome, "incorrect");
  b.engine.applyImport(parsed, { mode: "merge", conflicts: "incoming" });
  assert.equal(b.store.state.events[i].outcome, "correct");
});
test("unusable imports are refused and change nothing", () => {
  const b = filled(), before = b.storage.data[NS];
  const err = text => b.engine.importText(text).error;
  assert.deepEqual([err(""), err("{"), err("[]"), err("{}"), err('{"format":"docutis-learning-engine","version":9,"events":[]}'), err('{"format":"docutis-learning-engine","version":1}'), err('{"format":"docutis-progress","version":1,"keys":{}}'), err('{"version":2,"events":[]}')],
    ["empty", "json", "format", "format", "newer", "schema", "insitu_backup", "schema"]);
  assert.equal(b.storage.data[NS], before);
});
test("learning-history v2 is converted without inventing picks, dates or blindness", () => {
  const b = bench({ basis: null }), [x, y, z] = ["case-b20261203-06", "case-b20261203-12", "case-x20261203-04"];
  const parsed = b.engine.importText(v2([
    h2(x, "impression", "2026-11-01T10:00:00Z", { first: "incorrect", firstPick: y }),
    h2(x, "attempt", "2026-11-01T10:00:30Z", { final: "incorrect", finalPick: y, first: "incorrect", firstPick: y, confidence: "3", dermoscopy: true }),
    h2(x, "answer", "2026-11-01T10:00:31Z"),
    { ...h2(y, "attempt", "2026-11-02T10:00:00Z", { final: "incorrect", confidence: "mid", choice: 2 }), source: "focus", id: "focus:q" },
    h2(z, "attempt", "2026-11-03T10:00:00Z", { final: "insufficient", hint: true, blind: false })
  ], { prior: ["case-g26-01"] }));
  assert.equal(parsed.ok, true);
  assert.deepEqual(b.engine.applyImport(parsed, { mode: "merge" }), { ok: true });
  const [ax, ay, az] = b.store.state.events.filter(e => e.kind === "attempt");
  assert.deepEqual([ax.pick, ax.confidence, ax.blind, ax.help, ax.day], ["melanocytic-nevus", "high", true, ["dermoscopy"], "2026-11-01"]);
  assert.deepEqual([ay.pick, ay.confidence, ay.source], [null, "medium", "focus"]);
  assert.deepEqual([az.outcome, az.confidence, az.blind], ["insufficient", null, false]);
  assert.ok(az.reasons.includes("hint"));
  assert.equal(b.store.state.historyBasis, "imported");
  assert.deepEqual(b.engine.dashboard(0).pairs, { list: b.engine.dashboard(0).pairs.list, unrecorded: 1 });
  assert.equal(b.engine.dashboard(0).pairs.list.length, 1);
  assert.deepEqual(b.engine.integrityNow("case-b20261202-12").reasons, ["unknown_history"], "legacy exposure reaches the linked lesion");
  assert.equal(b.engine.integrityNow("case-g26-02").blind, true);
});
test("totals from older stores only prove earlier contact", () => {
  const b = bench({ basis: null });
  const parsed = b.engine.importText(JSON.stringify({ keys: { "docutis-weak-spot-v1": '{"schemaVersion":1,"cases":{"case-g18-15":{"attempts":3,"misses":2}}}', "docutis-blick-v1": { errors: ["case-t20261203-01"] }, "docutis-ac-atlas-revealed-v1": ["case-g25-05"], "docutis-ac-saved-cases-v1": ["case-g25-06", "bad id"] } }));
  assert.deepEqual([parsed.incoming.events.length, parsed.incoming.prior.sort(), Object.keys(parsed.incoming.bookmarks), parsed.incoming.historyBasis], [0, ["case-g18-15", "case-g25-05", "case-t20261203-01"], ["case-g25-06"], "unknown"]);
});
test("a later import can withdraw a blind flag but never change an answer", () => {
  const b = bench(), id = "case-b20261203-06", mine = b.answer(id, "correct");
  assert.equal(mine.blind, true);
  const parsed = b.engine.importText(v2([{ ...h2(id, "answer", "2026-11-01T10:00:00Z"), source: "atlas", id: "atlas:x" }]));
  b.engine.applyImport(parsed, { mode: "merge" });
  const after = b.store.state.events.find(e => e.id === mine.id);
  assert.deepEqual([after.blind, after.reasons, after.outcome], [false, ["revealed_elsewhere"], "correct"]);
});
test("records from the future are skipped and make their case unknown", () => {
  const b = bench(), parsed = b.engine.importText(v2([h2("case-b20261203-06", "attempt", "2030-01-01T10:00:00Z", { final: "correct" })]));
  assert.deepEqual([parsed.future, parsed.incoming.events.length, parsed.incoming.prior], [1, 0, ["case-b20261203-06"]]);
});
test("synthetic data never mixes with real progress", () => {
  const b = filled(), raw = plainState(b); raw.synthetic = true;
  const parsed = b.engine.importText(JSON.stringify(raw));
  for (const mode of ["merge", "replace"]) assert.deepEqual(b.engine.applyImport(parsed, { mode }), { ok: false, error: "synthetic" });
});
test("free text and identifying fields are dropped on import", () => {
  const b = filled(), raw = plainState(b);
  raw.patient = "Example Name"; raw.events.forEach(e => { e.note = "Example Name"; }); raw.settings.name = "Example Name";
  b.engine.applyImport(b.engine.importText(JSON.stringify(raw)), { mode: "replace" });
  assert.equal(b.storage.data[NS].includes("Example Name"), false);
});
test("corrupt storage is kept, reported and not overwritten", () => {
  for (const raw of ["{broken", "null", "[]", '{"format":"x"}']) {
    const m = memory({ [NS]: raw }), b = bench({ storage: m, basis: null });
    assert.equal(b.store.health, "corrupt"); assert.equal(m.data[NS], raw); assert.equal(m.data[NS + ".corrupt"], raw);
    assert.equal(b.answer(b.registry.lesions[0], "correct").blind, false);
    assert.equal(m.data[NS], raw, "answering does not overwrite it");
    assert.equal(b.store.reset().ok, true); assert.equal(b.store.health, "ok"); assert.equal(b.store.rawCorrupt(), raw);
  }
});
test("readable records survive next to damaged ones", () => {
  const b = filled(), raw = onDisk(b.storage.data[NS]), lost = raw.events[0].caseId;
  raw.events[0].day = "nonsense"; raw.events.push(null, { kind: "attempt" });
  const m = memory({ [NS]: JSON.stringify(raw) }), s = S.create(m);
  assert.deepEqual([s.health, s.dropped, s.state.events.length], ["ok", 3, raw.events.length - 3]);
  assert.ok(s.state.prior.includes(lost)); assert.ok(m.data[NS + ".corrupt"]);
});
test("a newer version is left untouched", () => {
  const raw = '{"format":"docutis-learning-engine","version":99,"events":[]}', m = memory({ [NS]: raw }), s = S.create(m);
  assert.equal(s.health, "newer"); assert.equal(s.save(), false); assert.equal(m.data[NS], raw);
});
test("a full storage keeps the last saved state and withdraws the blind flag", () => {
  const m = memory(), b = bench({ storage: m });
  b.answer(b.registry.lesions[0], "correct"); const saved = m.data[NS], set = m.setItem;
  m.setItem = () => { throw Object.assign(new Error("full"), { name: "QuotaExceededError" }); };
  const e = b.answer(b.registry.lesions[1], "correct");
  assert.deepEqual([b.store.health, e.blind, m.data[NS]], ["quota", false, saved]);
  assert.deepEqual(b.store.reset(), { ok: false, error: "backup" }, "no destructive step without a backup");
  assert.equal(b.store.state.events.length > 4, true);
  m.setItem = set; b.store.save();
  assert.equal(b.store.health, "ok"); assert.ok(onDisk(m.data[NS]).events.some(x => x.id === e.id));
});
test("disabled storage falls back to memory", () => {
  for (const storage of [null, { getItem() { throw new Error("denied"); }, setItem() { throw new Error("denied"); } }]) {
    const b = bench({ storage });
    assert.equal(b.store.health, "disabled");
    const e = b.answer(b.registry.lesions[0], "correct");
    assert.deepEqual([e.outcome, e.blind], ["correct", false]);
    assert.equal(b.engine.card(b.registry.lesions[0]).attempts, 1);
  }
});
test("reset makes a backup, keeps language and theme, and can be undone", () => {
  const b = filled(), n = b.store.state.events.length; b.store.state.settings.lang = "de"; b.store.save();
  assert.equal(b.store.reset().ok, true);
  assert.deepEqual([b.store.state.events.length, b.store.state.settings.lang, b.store.hasBackup()], [0, "de", true]);
  assert.equal(b.store.restore().ok, true); assert.equal(b.store.state.events.length, n);
});
test("two tabs join their answers; a reset in one tab is respected by the other", () => {
  const m = memory(), a = bench({ storage: m }), b = bench({ storage: m, basis: null, seed: 9 }), [x, y, z] = a.registry.lesions;
  a.answer(x, "correct"); b.answer(y, "incorrect");
  const cases = () => new Set(onDisk(m.data[NS]).events.map(e => e.caseId));
  assert.deepEqual(cases(), new Set([x, y]));
  a.store.reset(); b.answer(z, "correct");
  assert.equal(cases().has(x), false, "deleted answers do not come back");
});
test("an interrupted session continues at the same case and step", () => {
  const m = memory(), a = bench({ storage: m }), ids = a.registry.lesions.slice(0, 3);
  a.engine.begin(ids); a.answer(null, "correct", { stop: false }); a.engine.next(); a.engine.choose(a.store.state.session.item.options[0]); a.engine.rate("medium");
  const b = bench({ storage: m, basis: null }), s = b.engine.resume();
  assert.deepEqual([s.index, s.item.caseId, s.item.confidence, Boolean(s.item.first), s.results.length], [1, ids[1], "medium", true, 1]);
  const raw = JSON.parse(m.data[NS]); raw.session.queue = ["case-gone"]; raw.session.index = 0; m.data[NS] = JSON.stringify(raw);
  assert.equal(bench({ storage: m, basis: null }).engine.resume(), null, "a session with missing cases ends");
});
test("an answer that was saved just before a crash is not asked twice", () => {
  const m = memory(), a = bench({ storage: m }); a.engine.begin(a.registry.lesions.slice(0, 2)); const e = a.answer(null, "correct", { stop: false });
  const raw = JSON.parse(m.data[NS]); raw.session.item.eventId = null; m.data[NS] = JSON.stringify(raw);
  assert.equal(bench({ storage: m, basis: null }).engine.resume().item.eventId, e.id);
});
test("history import matches the production module's own output", () => {
  const create = require("../../../learning-history"), box = memory(), api = create(box), id = "case-b20261203-06";
  api.append({ caseId: id, source: "blick", kind: "impression", token: "a", first: "correct", firstPick: id });
  api.append({ caseId: id, source: "blick", kind: "attempt", token: "a", first: "correct", final: "correct", finalPick: id, confidence: "3" }); api.expose(id, "blick");
  const b = bench({ basis: null }); b.clock.ms = Date.now();
  const parsed = b.engine.importText(box.data["docutis-learning-v2"]);
  assert.deepEqual([parsed.ok, parsed.dropped, parsed.incoming.events.map(e => e.kind), parsed.incoming.events[1].blind], [true, 0, ["impression", "attempt", "reveal"], true]);
  assert.equal(transfer.PRODUCTION.history, api.key);
});
