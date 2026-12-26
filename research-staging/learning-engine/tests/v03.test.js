"use strict";
/* What v0.3 adds: product decisions for two cases, regrouping, fair answers, weak topics, repeated errors, charts, strict demo separation. */
const test = require("node:test"), assert = require("node:assert/strict"), fs = require("node:fs"), path = require("node:path");
const { store: S, codec, model, transfer, scheduler, analytics, demo, bench, memory, load, event, here } = require("./helpers");
const taxonomy = require("../data/taxonomy"), rules = require("../data/answer-rules"), levels = require("../data/diagnosis-levels"), questions = require("../review/open-questions"), matrix = require("../tools/build-matrix");
const { registry } = load(), NS = "docutis-research-learning-v01", plain = v => JSON.parse(JSON.stringify(v)), cases = [...registry.cases.values()], fixture = f => fs.readFileSync(path.join(here, "tests/fixtures", f), "utf8");
const both = c => [c.options, c.hardOptions];

/* ---- the two decided cases ---- */
test("case-g21-07: spectrum group, source label and evidence kept, no invasion question, no overlapping answers", () => {
  const c = registry.cases.get("case-g21-07");
  assert.deepEqual([c.group, c.label, c.evidence, c.limited], ["lentigo-maligna", "Lentigo maligna melanoma", "expert_diagnosis", "source"]);
  assert.match(taxonomy.named(c.group)[0], /spectrum/); assert.match(taxonomy.named(c.group)[1], /spektrumu/);
  for (const o of both(c)) assert.ok(!o.some(g => g !== c.group && taxonomy.lineage(g) === "melanoma") && !o.includes("actinic-keratosis"), "only one answer may be right");
  assert.deepEqual([c.specific.entity, levels.choices(c.group)], [null, []]); assert.equal(c.decision.scoreInvasion, false);
  for (const n of c.decision.note) assert.ok(/(No tissue result|doku sonucu yok|Gewebebefund ist nicht)/.test(n));
});
test("case-e20261225-07: separate answer, linked to the virus, clinical diagnosis without any claimed test", () => {
  const c = registry.cases.get("case-e20261225-07");
  assert.deepEqual([c.group, c.evidence, c.limited, c.relation.cause, c.relation.related], ["eczema-herpeticum", "clinical_diagnosis", "test", "herpes-simplex-virus", ["herpes-simplex"]]);
  assert.equal(taxonomy.lineage("eczema-herpeticum"), taxonomy.lineage("herpes-simplex")); assert.ok(both(c).every(o => !o.includes("herpes-simplex")), "a herpes simplex answer would also be right");
  assert.ok(rules.URGENT.has(c.group)); assert.match(c.decision.note[0], /made clinically; no virus test was done/); assert.match(c.decision.note[0], /urgent/);
  assert.match(rules.context(c.id, "tr"), /2 yaşında/); assert.doesNotMatch(rules.CONTEXT[c.id].join(), /herp|HSV|PCR/i);
  assert.match(c.record.diagnosticGroundTruth.confirmationNotes, /No Tzanck smear, polymerase chain reaction or viral culture was done/);
});
test("an open answer on a case that the picture cannot settle is accepted; elsewhere it stays a gap", () => {
  const b = bench(), e = b.answer("case-e20261225-07", "insufficient"), f = b.answer("case-g25-04", "insufficient");
  assert.deepEqual([e.limited, scheduler.grade(e), b.engine.card(e.caseId).due], [true, "open", "2026-12-15"]);
  assert.deepEqual([f.limited, scheduler.grade(f), b.engine.card(f.caseId).due], [undefined, "insufficient", "2026-12-02"]);
  assert.equal(b.engine.card(e.caseId).errors, 0); assert.equal(b.engine.dashboard(0).first.n, 0, "never counted as right or wrong");
  const back = codec.decode(plain(codec.encode(b.store.state))); assert.equal(back.events.find(x => x.id === e.id).limited, true);
});

/* ---- all groups ---- */
test("no case offers a second answer that its own rules call defensible", () => {
  for (const c of cases) for (const o of both(c)) {
    const others = o.filter(g => g !== c.group), never = [...(rules.BLOCK.get(c.group) || []), ...(rules.CASE_BLOCK.get(c.id) || [])];
    assert.deepEqual(others.filter(g => never.includes(g) || c.also.includes(g)), [], c.id); assert.equal(new Set(o.map(taxonomy.lineage)).size, o.length, c.id + ": two relatives");
    assert.ok(others.every(g => registry.groups.includes(g) || ["onychomycosis", "molluscum-contagiosum"].includes(g)), c.id + " " + others);
  }
});
test("rules name only groups and cases that exist, and every group has realistic alternatives", () => {
  const known = g => registry.groups.includes(g) || ["onychomycosis", "molluscum-contagiosum"].includes(g);
  for (const m of [rules.BLOCK, rules.NEAR]) for (const [g, list] of m) { assert.ok(known(g), g); assert.deepEqual(list.filter(x => !known(x)), [], g); }
  for (const m of [rules.CASE_BLOCK, rules.CASE_NEAR]) for (const [id, list] of m) { assert.ok(registry.cases.has(id), id); assert.deepEqual(list.filter(x => !known(x)), [], id); }
  assert.ok([...rules.LIMITED_CASES.keys(), ...Object.keys(rules.CONTEXT), ...Object.keys(rules.DECISIONS)].every(id => registry.cases.has(id))); assert.ok([...rules.LIMITED_GROUPS.keys(), ...rules.URGENT].every(known));
  assert.deepEqual(registry.groups.filter(g => !rules.NEAR.has(g) && !["cutaneous-haemorrhage", "benign-melanonychia", "oral-squamous-papilloma"].includes(g)), []);
  for (const v of Object.values(rules.CONTEXT)) assert.ok(v.length === 3 && v.every(Boolean));
});
test("context before the answer never names the diagnosis", () => {
  for (const [id, texts] of Object.entries(rules.CONTEXT)) { const c = registry.cases.get(id), names = [c.label, ...(taxonomy.named(c.group) || [])].join(" ").toLowerCase().split(/[^a-zçğıöşüäß]+/).filter(w => w.length > 6 && !["disease", "systemic", "symptoms", "reaction", "döküntü"].includes(w)); for (const s of texts) assert.deepEqual(names.filter(w => s.toLowerCase().includes(w)), [], id + ": " + s); }
});
test("standard and advanced differ in every case, not only where a type can be asked", () => {
  assert.ok(cases.every(c => c.hardOptions.length > c.options.length)); const c = registry.cases.get("case-g18-01"), b = bench(); b.store.state.settings.assessment = "advanced"; b.engine.begin([c.id]); assert.deepEqual(b.store.state.session.item.options, c.hardOptions);
});
test("the physician list is short, complete and unanswered", () => {
  assert.ok(questions.length <= 8); for (const q of questions) { assert.deepEqual([q.status, q.answer, q.physician, q.date], ["open", null, null, null]); assert.ok(q.cases.every(id => registry.cases.has(id) && registry.cases.get(id).limited), q.id); assert.ok(q.options.length >= 2 && /şu anki durum/.test(q.options[0][1])); }
  assert.ok(matrix.DECISION.length === 4 && !/☑|☒/.test(Object.values(matrix.files).join("")));
});

/* ---- answers and backups from v0.2 ---- */
test("v0.2 storage and backup load completely; outcomes, dates and choices stay as they were", () => {
  const want = JSON.parse(fixture("v02-expected.json")), b = bench({ storage: memory({ [NS]: fixture("v02-state.json") }), start: "2026-12-20T10:00:00Z", basis: null });
  assert.deepEqual([b.store.health, b.store.dropped, b.store.state.events.length], ["ok", 0, want.events]);
  assert.deepEqual(b.store.state.events.filter(e => e.kind === "attempt").map(e => [e.id, e.outcome, e.pick, e.confidence, e.blind]), want.attempts);
  assert.deepEqual([...b.engine.cards()].map(([id, c]) => [id, c.due, c.step, c.errors]), want.cards); assert.ok(b.engine.mark("bookmarks", "case-g21-07"));
  assert.deepEqual([b.store.state.settings.assessment, b.store.state.settings.newPerDay, b.store.state.settings.sessionSize], ["advanced", 10, 10]);
  const c = bench({ basis: "none_declared" }); c.clock.ms = Date.parse("2026-12-20T10:00:00Z"); const parsed = c.engine.importText(fixture("v02-backup.json")); assert.deepEqual([parsed.ok, parsed.dropped, parsed.preview.added], [true, 0, want.events]);
  assert.equal(c.engine.applyImport(parsed, { mode: "merge" }).ok, true); const byId = x => plain(x.store.state.events).sort((p, q) => (p.id < q.id ? -1 : 1)); assert.deepEqual(byId(c), byId(b)); assert.equal(JSON.parse(c.engine.exportText()).state.version, model.VERSION);
});
test("an open v0.2 session gets the answers that are offered today, and its first impression stays logged", () => {
  const b = bench({ storage: memory({ [NS]: fixture("v02-state.json") }), start: "2026-12-20T10:00:00Z", basis: null }), old = JSON.parse(fixture("v02-state.json")).session, s = b.engine.resume();
  assert.ok(old.item.options.includes("melanoacanthoma")); assert.deepEqual([s.queue, s.item.caseId], [old.queue, old.item.caseId]); assert.ok(s.item.options.includes("seborrheic-keratosis") && !s.item.options.includes("melanoacanthoma"));
});
test("choices from old groups are read with today's group and never rewritten", () => {
  assert.deepEqual(["lentigo", "melanoacanthoma", "eczema", "melanoma"].map(taxonomy.current), ["solar-lentigo", "seborrheic-keratosis", "eczema", "melanoma"]); assert.ok(taxonomy.named("eczema")[1].includes("eski grup"));
  const b = bench({ storage: memory({ [NS]: fixture("v02-state.json") }), start: "2026-12-20T10:00:00Z", basis: null }), pairs = b.engine.dashboard(0).pairs;
  assert.ok(pairs.list.some(p => p.key === "bullous-pemphigoid|eczema"), "a split group keeps its old name"); assert.ok(!pairs.list.some(p => p.key.includes("melanoacanthoma")), "melanoacanthoma chosen for a seborrheic keratosis is no mix-up any more"); assert.equal(pairs.unrecorded, 0);
  assert.equal(b.store.state.events.filter(e => e.pick === "melanoacanthoma" && e.outcome === "incorrect").length, 1);
});

/* ---- backup, demo ---- */
test("backup round trip: file, empty device, same schedule and statistics", () => {
  const a = bench({ seed: 3 }); registry.lesions.slice(0, 40).forEach((id, i) => { a.answer(id, ["correct", "incorrect", "insufficient"][i % 3], { confidence: ["high", null, "low"][i % 3] }); if (i % 10 === 9) a.days(2); });
  const b = bench({ basis: null, start: "2026-12-20T10:00:00Z" }); a.clock.ms = b.clock.ms; assert.equal(b.engine.applyImport(b.engine.importText(a.engine.exportText()), { mode: "replace" }).ok, true);
  assert.deepEqual(plain(b.store.state.events), plain(a.store.state.events)); assert.deepEqual(plain([...b.engine.cards()]), plain([...a.engine.cards()])); assert.deepEqual(plain(b.engine.dashboard(90)), plain(a.engine.dashboard(90))); assert.deepEqual(plain(b.engine.weak()), plain(a.engine.weak()));
});
const NOW = Date.parse("2026-12-26T10:00:00Z"), demoState = demo.build({ registry, now: NOW, timeZone: "UTC" });
test("demo and real answers never meet: storage, import, merge, replace and single answers", () => {
  const m = memory(), real = bench({ storage: m, start: "2026-12-26T10:00:00Z" }), d = S.create(m, { demo: true }); real.answer(registry.lesions[0], "correct"); assert.equal(d.commit(plain(demoState)).ok, true);
  assert.deepEqual(Object.keys(m.data).sort(), [NS, NS + ".demo"]); assert.equal(S.create(m).state.events.some(e => e.synthetic), false);
  const demoText = transfer.exportText(demoState, NOW), realText = real.engine.exportText(), before = plain(real.store.state);
  for (const mode of ["merge", "replace"]) { assert.deepEqual(real.engine.applyImport(real.engine.importText(demoText), { mode }), { ok: false, error: "synthetic" }); const parsed = transfer.read(realText, { now: NOW, timeZone: "UTC", startHour: 0, groupOfCase: registry.groupOfCase }); assert.deepEqual(transfer.apply(d.state, parsed, { mode }), { ok: false, error: "synthetic" }); }
  assert.deepEqual(plain(real.store.state), before); assert.deepEqual(real.store.commit(plain(demoState)), { ok: false, error: "synthetic" }); assert.equal(real.store.append(Object.assign(event("case-g18-01", "2026-12-26"), { synthetic: true })), null); assert.equal(d.append(event("case-g18-01", "2026-12-26")), null);
  const mixed = plain(m.data[NS + ".demo"]), wrong = memory({ [NS]: mixed }), s = S.create(wrong); assert.deepEqual([s.health, s.state.events.length, wrong.data[NS] === mixed], ["corrupt", 0, true], "demo data under the real key is not shown as the learner's own");
});

/* ---- priority, weak topics, patterns, series ---- */
test("cases missed while sure come first in daily review and in the mistakes session", () => {
  const b = bench(), ids = ["case-g18-01", "case-g18-02", "case-g18-03", "case-g18-13"]; ids.forEach((id, i) => b.answer(id, "incorrect", { confidence: i === 2 ? "high" : "low" })); b.days(20);
  for (const mode of ["quick", "due", "mistakes", "high_confidence"]) assert.equal(b.engine.queue({ mode, size: 5 })[0], "case-g18-03", mode); assert.deepEqual(b.engine.queue({ mode: "high_confidence" }), ["case-g18-03"]);
});
test("weak topics need two errors, put sure errors first and disappear once relearned", () => {
  const b = bench(), miss = (id, c) => b.answer(id, "incorrect", { confidence: c }); miss("case-g18-13", "low"); assert.deepEqual(b.engine.weak(), []); miss("case-g18-14", "low"); miss("case-g18-01", "high"); miss("case-g18-02", "high");
  assert.deepEqual(b.engine.weak().map(g => [g.key, g.wrong, g.high]), [["melanoma", 2, 2], ["basal-cell-carcinoma", 2, 0]]);
  for (let i = 0; i < 2; i += 1) { b.days(8); for (const id of ["case-g18-01", "case-g18-02"]) b.answer(id, "correct", { confidence: "high" }); } assert.deepEqual(b.engine.weak().map(g => g.key), ["basal-cell-carcinoma"]);
});
test("the weak-topic session starts with the missed cases, mixes in confused diagnoses and is not a first encounter", () => {
  const b = bench({ seed: 5 }), missed = ["case-g18-01", "case-g18-02", "case-g18-03", "case-g18-04"]; missed.forEach(id => b.answer(id, "incorrect", { confidence: "high" }));
  for (const size of model.SIZES) { const q = b.engine.weakQueue(size), groups = q.map(id => registry.cases.get(id).group); assert.equal(q.length, size); assert.equal(new Set(q).size, size); assert.ok(missed.slice(0, Math.ceil(size * 2 / 3)).every(id => q.includes(id)), size); assert.ok(groups.some(g => g !== "melanoma"), "topic alone gives the answer away"); }
  const s = b.engine.startWeak(10), fresh = s.queue.find(id => !b.engine.card(id)); assert.equal(s.targeted, true); b.engine.stop(); b.engine.begin([fresh], { targeted: true, mode: "weak" }); assert.ok(b.answer(fresh, "correct").reasons.includes("targeted_queue"));
});
test("repeated errors: pair, overused diagnosis, sure errors, lost impression, same case again", () => {
  const b = bench(), put = (caseId, day, pick, extra = {}) => b.store.append(Object.assign(event(caseId, day, "incorrect", { pick, n: extra.n }), extra)); b.clock.ms = Date.parse("2026-12-20T10:00:00Z");
  put("case-g18-01", "2026-12-10", "melanocytic-nevus", { confidenceRaw: { value: "high", scale: "engine-3" } }); put("case-g18-02", "2026-12-11", "melanocytic-nevus", { confidenceRaw: { value: "high", scale: "engine-3" }, first: { outcome: "correct", pick: "melanoma" } }); put("case-g18-13", "2026-12-12", "melanocytic-nevus", { first: { outcome: "correct", pick: "basal-cell-carcinoma" } }); put("case-g18-13", "2026-12-14", "melanoma");
  const by = Object.fromEntries(b.engine.patterns(30).map(p => [p.type, p])); assert.deepEqual(Object.keys(by).sort(), ["again", "confident", "lost", "pair", "pick"]);
  assert.deepEqual([by.pair.recorded, by.pair.picked, by.pair.n, by.pair.high], ["melanoma", "melanocytic-nevus", 2, 2]); assert.deepEqual([by.pick.picked, by.pick.n, by.pick.groups], ["melanocytic-nevus", 3, 2]); assert.deepEqual(by.again.lesions, ["case-g18-13"]); assert.equal(by.lost.n, 2);
  assert.deepEqual(b.engine.patterns(7), analytics.errorPatterns({ events: [], registry, cards: new Map(), today: "2026-12-20", days: 7 }).concat(b.engine.patterns(7))); const s = b.engine.startPattern(by.pair.lesions); assert.deepEqual([s.queue.slice().sort(), s.targeted], [["case-g18-01", "case-g18-02"], true]);
});
test("two photographs of one lesion are one case in every new view", () => {
  const b = bench(), pair = ["case-g26-01", "case-b20261202-12"]; pair.forEach(id => { b.answer(id, "incorrect", { confidence: "high" }); b.days(1); });
  const d = b.engine.dashboard(30); assert.deepEqual([d.studied, d.series.reduce((n, p) => n + p.first.n, 0), d.series.reduce((n, p) => n + p.review.n, 0)], [1, 1, 1]);
  assert.ok(b.engine.patterns(30).every(p => p.lesions.length === 1), "no pattern counts the copy as a second case"); assert.ok(!b.engine.patterns(30).some(p => p.type === "pair"), "one lesion is no repeated mix-up"); assert.equal(b.engine.weak()[0].open, 1); assert.equal(new Set(b.engine.weakQueue(20)).size, b.engine.weakQueue(20).length);
});
test("chart steps cover the period exactly, and first encounters and reviews are never added together", () => {
  const b = bench({ start: "2026-12-26T10:00:00Z" }); b.store.commit(Object.assign(plain(demoState), { historyBasis: "none_declared", events: demoState.events.map(e => { const { synthetic, ...rest } = e; return rest; }) }));
  for (const [days, steps] of [[7, 7], [30, 10], [90, 9]]) { const d = b.engine.dashboard(days), s = d.series; assert.equal(s.length, steps); assert.equal(s[s.length - 1].to, "2026-12-26"); for (let i = 1; i < s.length; i += 1) assert.ok(s[i].from > s[i - 1].to); for (const k of ["first", "review"]) for (const f of ["n", "correct", "insufficient"]) assert.equal(s.reduce((n, p) => n + p[k][f], 0), d[k][f], days + " " + k + " " + f); }
  const all = b.engine.dashboard(0); assert.equal(all.series.reduce((n, p) => n + p.first.n, 0), all.first.n);
});
test("session sizes 5, 10, 15 and 20 are kept and deliver that many cases", () => {
  for (const n of [5, 10, 15, 20]) { const b = bench(); b.store.state.settings.sessionSize = n; b.store.save(); assert.equal(b.engine.queue({ mode: "quick", size: n }).length, n); assert.equal(S.create(b.storage).state.settings.sessionSize, n); } assert.equal(model.cleanSettings({ sessionSize: 7 }).sessionSize, 10);
});

test("image licences: every used image has a complete record, and licence and consent are judged apart", () => {
  const { rows, FILES } = require("../tools/build-image-licences"), { registry } = load();
  const images = [...registry.cases.values()].flatMap(c => c.record.images);
  assert.equal(rows.length, images.length);
  for (const r of rows) for (const k of ["lisans", "hak_sahibi", "atif", "kaynak", "ticari", "ticari_not", "onam", "onam_not"]) assert.ok(r[k], r.dosya + " " + k);
  assert.ok(rows.every(r => !/NC|ND/.test(r.lisans)), "a licence forbids commercial use or changes");
  assert.ok(rows.some(r => r.ticari === "Uygun görünüyor" && r.onam === "Bilinmiyor"), "consent follows the licence");
  for (const [name, text] of Object.entries(FILES)) assert.equal(fs.readFileSync(path.join(here, "reports", name), "utf8"), text, name + " is out of date");
});

test("guards hold on their own: transfer, one lesion missed twice, amelanotic look-alikes", () => {
  const parsed = { type: "engine", synthetic: true, incoming: { events: [], settings: {} } };
  assert.deepEqual(transfer.apply({ historyBasis: "none_declared", events: [], settings: {} }, parsed, { mode: "replace" }), { ok: false, error: "synthetic" });
  const wrong = day => Object.assign(event("case-g18-01", day), { outcome: "incorrect", pick: "melanocytic-nevus", confidence: "medium" });
  const found = analytics.errorPatterns({ events: [wrong("2026-12-10"), wrong("2026-12-20")], registry, cards: new Map(), today: "2026-12-26", days: 30 }).map(p => p.type);
  assert.ok(found.includes("again") && !found.includes("pair"), found.join());
  for (const c of cases.filter(x => x.group === "pyogenic-granuloma")) for (const list of both(c)) assert.ok(!list.includes("melanoma"), c.id);
  assert.ok(rules.BLOCK.get("pyogenic-granuloma").includes("melanoma"));
});

test("counted words follow the number in German and English", () => {
  const plural = /\{(\w+)\|([^|}]*)\|([^}]*)\}/g;
  for (const l of ["en", "de"]) {
    const dict = require("../i18n/" + l), used = Object.entries(dict).filter(([, v]) => v.includes("|"));
    assert.ok(used.length >= 10, l);
    for (const [k, v] of used) { assert.ok([...v.matchAll(plural)].every(m => v.includes("{" + m[1] + "}")), l + " " + k); assert.doesNotMatch(v.replace(plural, ""), /\|/, l + " " + k); }
  }
  assert.ok(Object.values(require("../i18n/tr")).every(v => !v.includes("|")));
});
