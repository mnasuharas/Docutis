"use strict";
/* What v0.2 adds: diagnosis levels, catalogue and lazy loading, event adapter, backup and storage growth. */
const test = require("node:test"), assert = require("node:assert/strict"), fs = require("node:fs"), path = require("node:path"), vm = require("node:vm");
const { store: S, codec, model, transfer, adapter, registry: R, source, demo, links, bench, memory, load, here, root } = require("./helpers");
const levels = require("../data/diagnosis-levels"), taxonomy = require("../data/taxonomy"), catalogue = require("../data/case-catalogue");
const matrix = require("../tools/build-matrix"), build = require("../tools/build-catalogue"), reasoning = require("../review/clinical-review-data");
const NS = "docutis-research-learning-v01", plain = v => JSON.parse(JSON.stringify(v)), { registry, window: prod } = load();
const NOW = Date.parse("2026-12-26T10:00:00Z"), ctx = { now: NOW, timeZone: "UTC", startHour: 0, groupOfCase: registry.groupOfCase, knownCase: id => registry.cases.has(id) };
const labelsOf = () => { const m = new Map(); for (const c of registry.cases.values()) m.set(c.group, (m.get(c.group) || new Set()).add(c.label)); return m; };

/* ---- diagnosis levels and matrix ---- */
test("64 groups after two splits and two mergers, 16 of them with several recorded labels", () => {
  const m = labelsOf(); assert.equal(m.size, 64); assert.equal([...m.values()].filter(s => s.size > 1).length, 16);
});
test("every label of the 16 groups has a decision; every specific answer has a visible basis and a case", () => {
  const m = labelsOf(), used = new Set();
  for (const [group, set] of m) for (const label of set) {
    const row = levels.forLabel(label);
    if (set.size === 1) { assert.equal(row, null, label); continue; }
    assert.ok(row && levels.SUPPORT.includes(row.support), label);
    assert.equal(Boolean(row.entity), ["site", "morphology"].includes(row.support), label);
    if (row.entity) { used.add(row.entity); assert.equal(levels.groupOf(row.entity), group, label); }
  }
  assert.deepEqual([...used].sort(), levels.ENTITIES.map(e => e[0]).sort());
  for (const e of levels.ENTITIES) { assert.ok(e[2].length === 3 && e[2].every(Boolean)); assert.ok(levels.choices(e[1]).length >= 2, "a single choice would give the answer away: " + e[1]); }
});
test("the five pairs named in the review: what may be asked for", () => {
  const asked = l => Boolean(levels.forLabel(l).entity);
  assert.deepEqual(["Lentigo maligna (melanoma in situ)", "Lentigo maligna melanoma"].map(asked), Array(2).fill(false));
  assert.deepEqual(["Plaque psoriasis", "Palmoplantar psoriasis", "Subungual haemorrhage", "Subcorneal haematoma"].map(asked), Array(4).fill(true));
  assert.ok(levels.LABELS.filter(l => /in situ|invasive|superficial spreading|infiltrative/i.test(l[0]) && l[2] === "tissue").every(l => l[1] === null));
});
test("the matrix covers all groups and cases, matches its sources and holds no decision", () => {
  assert.equal(matrix.all.length, 64); assert.equal(new Set(matrix.all.flatMap(g => g.labels.flatMap(l => l.ids))).size, 223); assert.equal(reasoning.length, 64);
  assert.deepEqual(matrix.all.slice(0, 16).map(g => g.multi), Array(16).fill(true)); assert.ok(matrix.all.slice(16).every(g => !g.multi));
  for (const [name, text] of Object.entries(matrix.files)) assert.equal(fs.readFileSync(path.join(here, "review", name), "utf8"), text, name + ": run node tools/build-matrix.js");
  const rows = matrix.files["clinician-review-matrix.csv"].trim().split("\r\n"); assert.ok(rows[0].endsWith(matrix.DECISION.join(","))); assert.ok(rows.slice(1).every(r => r.endsWith(",,,,")));
  assert.ok(!/approved by|☑|☒/i.test(matrix.files["clinician-review-matrix.en.md"])); assert.match(levels.STATUS, /not_clinician_approved/);
});
test("advanced level: choices depend on the learner's pick, never on the right answer", () => {
  const b = bench(); b.store.state.settings.assessment = "advanced"; b.engine.begin(["case-g18-01"], { mode: "single" });
  const item = b.store.state.session.item;
  assert.deepEqual(b.engine.detailChoices(item), []); assert.equal(b.engine.specify("acral-melanoma"), null, "not before a group was chosen");
  for (const o of item.options) { b.engine.choose(o); assert.deepEqual(b.engine.detailChoices(item), levels.choices(o)); }
  b.engine.choose("melanoma"); b.engine.specify("nail-unit-melanoma"); const other = item.options.find(o => o !== "melanoma"); b.engine.choose(other);
  assert.equal(item.detail, null, "a new group clears the specific answer"); assert.equal(b.engine.specify("nail-unit-melanoma"), null);
});
test("a specific answer is graded only where the record supports it and never moves the schedule", () => {
  const run = (id, pick, detail, level = "advanced") => { const b = bench(); b.store.state.settings.assessment = level; b.engine.begin([id], { mode: "single" }); b.engine.choose(pick); if (detail) b.engine.specify(detail); const e = b.engine.submit(); return { e, card: b.engine.card(id) }; };
  const right = run("case-g22-01", "cutaneous-haemorrhage", "subungual-haemorrhage"), wrong = run("case-g22-01", "cutaneous-haemorrhage", "subcorneal-haematoma"), open = run("case-g22-01", "cutaneous-haemorrhage", "?");
  assert.deepEqual([right, wrong, open].map(r => r.e.detail.outcome), ["correct", "incorrect", "insufficient"]);
  assert.deepEqual([wrong.e.outcome, wrong.card.due, open.card.due], ["correct", right.card.due, right.card.due]);
  assert.equal(run("case-g18-01", "melanoma", "acral-melanoma").e.detail.outcome, "not_assessed", "the source names no subtype");
  assert.equal(run("case-g21-07", "lentigo-maligna", null).e.detail, undefined);
  const standard = run("case-g22-01", "cutaneous-haemorrhage", "subungual-haemorrhage", "standard").e; assert.deepEqual([standard.detail, standard.level], [undefined, undefined]);
});

/* ---- catalogue and lazy loading ---- */
test("the catalogue matches today's production cases", () => assert.equal(fs.readFileSync(build.file, "utf8"), build.text(), "run node tools/build-catalogue.js"));
test("catalogue and full records give the same cases, options and filters", () => {
  const lazy = R.open(catalogue, { links }), keys = ["id", "lesion", "chunk", "label", "group", "also", "family", "level", "clinical", "dermoscopy", "patterns", "modules", "options", "hardOptions", "evidence", "limited", "relation"];
  assert.deepEqual(lazy.lesions, registry.lesions); assert.deepEqual([lazy.groups, lazy.families, lazy.patternIds, lazy.modules], [registry.groups, registry.families, registry.patternIds, registry.modules]);
  for (const [id, c] of registry.cases) { const o = lazy.cases.get(id); for (const k of keys) assert.deepEqual(plain(o[k] ?? null), plain(c[k] ?? null), id + " " + k); assert.equal(o.record, null); assert.equal(c.record.diagnosisLabel, o.label); }
  assert.ok([...registry.cases.values()].every(c => [[c.options, 4, 4], [c.hardOptions, 5, 6]].every(([o, lo, hi]) => o.includes(c.group) && new Set(o).size === o.length && o.length >= lo && o.length <= hi)));
});
test("names of all diagnoses and patterns exist in Turkish and German", () => {
  assert.deepEqual(build.build().missing, []);
});
test("a case loads one chunk once, and a failed download can be repeated", async () => {
  const win = {}, calls = []; let fail = true;
  const s = source.create({ win, chunkOf: id => (registry.cases.get(id) || {}).chunk, addScript: async p => { calls.push(p); if (fail) throw new Error(p); const box = { window: win }; vm.createContext(box); vm.runInContext(fs.readFileSync(path.join(root, p), "utf8"), box); } });
  assert.equal(s.peek("case-g26-01"), null); await assert.rejects(s.load("case-g26-01")); fail = false;
  const [a, b] = await Promise.all([s.load("case-g26-01"), s.load("case-g26-02")]);
  assert.deepEqual([a.id, b.id, calls], ["case-g26-01", "case-g26-02", ["case-chunks/goal-26.js", "case-chunks/goal-26.js"]]); await assert.rejects(s.load("case-unknown"));
  assert.equal(Object.keys(win.DOCUTIS_CASE_DETAILS).length < 20, true);
});
test("works with the real production loader", async () => {
  const added = [], node = src => ({ getAttribute: k => k === "src" ? src : null }), template = list => ({ content: { querySelectorAll: () => list.map(node) } });
  const html = fs.readFileSync(path.join(root, "index.html"), "utf8"), chunks = [...html.split('id="caseChunkScripts"')[1].split("</template>")[0].matchAll(/src="([^"]+)"/g)].map(m => m[1]);
  assert.deepEqual(new Set(chunks.map(c => c.replace(/^.*\/|\.js.*$/g, ""))), new Set(catalogue.chunks), "production lists the same chunks");
  const win = { DOCUTIS_CASE_INDEX: { cases: catalogue.cases.map(c => ({ id: c[0], chunk: catalogue.chunks[c[1]] })) }, addEventListener() {} };
  const box = { window: win, localStorage: { getItem: () => null }, navigator: {}, document: { readyState: "loading", getElementById: id => id === "caseChunkScripts" ? template(chunks) : id === "caseScripts" ? template([]) : null, createElement: () => ({ remove() {} }),
    head: { appendChild(s) { added.push(s.src); vm.runInContext(fs.readFileSync(path.join(root, s.src.split("?")[0]), "utf8"), box); setImmediate(s.onload); } } } };
  vm.createContext(box); vm.runInContext(fs.readFileSync(path.join(root, "case-loader.js"), "utf8"), box);
  const s = source.create({ win, chunkOf: () => { throw new Error("own loader used"); }, addScript: () => { throw new Error("own loader used"); } });
  assert.equal(s.usesProduction(), true); assert.equal((await s.load("case-g26-01")).id, "case-g26-01"); await s.load("case-g26-02"); assert.equal(added.length, 1, "one chunk, loaded once");
});
test("same lesion links as the production fix: shape and first case", () => {
  for (const l of links) { assert.equal(l.lesionId, l.caseIds[0]); assert.equal(l.verified, true); assert.ok(l.caseIds.every(id => registry.lesionOf(id) === l.lesionId)); }
});

/* ---- event adapter ---- */
const focus = extra => Object.assign({ caseId: "case-b20261203-06", token: "tok-1", at: NOW, final: "incorrect", choice: 2, label: "Seborrheic keratosis", confidence: "mid", dermoscopy: true, blind: true }, extra);
test("Focus and Training keep the chosen diagnosis, Blickdiagnosen keeps the chosen case", () => {
  const f = adapter.convert("focus", focus(), ctx).events[0];
  assert.deepEqual([f.id, f.pick, f.chosen, f.outcome, f.confidence, f.blind, f.origin], ["v2:focus:case-b20261203-06:attempt:tok-1", "seborrheic-keratosis", { basis: "label", value: "seborrheic-keratosis" }, "incorrect", "medium", true, "adapter"]);
  const t = adapter.convert("training", { caseId: "case-b20261203-06", token: "a", final: "incorrect", label: "Superficial spreading melanoma", blind: false }, ctx).events[0];
  assert.deepEqual([t.pick, t.chosen.value, t.blind, t.reasons], ["melanoma", "superficial-spreading-melanoma", false, ["reported_not_blind"]]);
  const b = adapter.convert("blick", { caseId: "case-b20261203-06", token: "b", final: "incorrect", first: "correct", firstPick: "case-b20261203-06", finalPick: "case-b20261203-12", confidence: "3", blind: true }, ctx).events[0];
  assert.deepEqual([b.pick, b.chosen, b.first, b.confidence], ["melanocytic-nevus", { basis: "case", value: "case-b20261203-12" }, { outcome: "correct", pick: "basal-cell-carcinoma" }, "high"]);
});
test("a choice that cannot be named stays unnamed", () => {
  const of = extra => adapter.convert("focus", focus(extra), ctx).events[0];
  assert.deepEqual([of({ label: undefined }).pick, of({ label: undefined }).chosen], [null, { basis: "position", value: 2 }]);
  assert.equal(of({ label: "Benign lesion" }).pick, null, "a vague label names no group");
  assert.deepEqual([of({ label: undefined, choice: undefined }).pick, of({ label: undefined, choice: undefined }).chosen], [null, undefined]);
  assert.equal(of({ label: "x".repeat(300) }).chosen.basis, "position");
  for (const bad of [["insitu", focus()], ["focus", null], ["focus", focus({ caseId: "case-none" })], ["focus", focus({ token: "" })], ["focus", focus({ final: "maybe" })], ["focus", focus({ kind: "note" })]]) assert.equal(adapter.convert(bad[0], bad[1], ctx).ok, false);
});
test("connected to the real learning-history.js: nothing changes there, faults stay away from it, and a later import finds the same answers", () => {
  const create = require(path.join(root, "learning-history.js")), box = memory(), plainBox = memory(), b = bench({ basis: "none_declared" }), [x, y] = ["case-b20261203-06", "case-b20261203-12"];
  b.clock.ms = Date.now(); const seen = [], wired = adapter.connect(create(box), (module, payload) => { seen.push(module); b.engine.record(module, Object.assign({ at: b.clock.ms }, payload)); }, e => e.source === "focus" ? { label: "Melanoma" } : {});
  const entries = [{ caseId: x, source: "focus", kind: "attempt", token: "f1", choice: 1, final: "incorrect", confidence: "high" }, { caseId: x, source: "focus", kind: "answer", token: "f2" }, { caseId: y, source: "blick", kind: "impression", token: "b1", first: "insufficient", firstPick: "?" }, { caseId: y, source: "blick", kind: "attempt", token: "b1", first: "insufficient", final: "incorrect", finalPick: x, confidence: "1" }, { caseId: y, source: "atlas", kind: "answer", token: "z" }];
  const bare = create(plainBox); entries.forEach(e => { wired.append(e); bare.append(e); }); wired.expose(y, "blick"); bare.expose(y, "blick");
  const strip = d => JSON.parse(d["docutis-learning-v2"]).events.map(({ at, ...e }) => Object.assign(e, e.kind === "answer" ? { id: "", token: "" } : {})); assert.deepEqual(strip(box.data), strip(plainBox.data));
  assert.deepEqual(seen, ["focus", "focus", "blick", "blick", "blick"]);
  const live = b.store.state.events.filter(e => e.kind === "attempt"); assert.deepEqual(live.map(e => [e.pick, e.blind]), [["melanoma", true], ["basal-cell-carcinoma", true]]);
  const n = b.store.state.events.length, parsed = b.engine.importText(box.data["docutis-learning-v2"]);
  assert.deepEqual([parsed.preview.conflicts, parsed.preview.added, parsed.preview.same], [[], 1, n], "only the Atlas view is new");
  assert.equal(b.engine.applyImport(parsed, { mode: "merge" }).ok, true); assert.equal(b.store.state.events.filter(e => e.kind === "attempt")[0].pick, "melanoma", "the richer record stays");
  const strict = plain(JSON.parse(box.data["docutis-learning-v2"])); strict.events.find(e => e.token === "f1").blind = false; const again = bench({ basis: "none_declared" }); again.clock.ms = b.clock.ms;
  again.engine.record("focus", { caseId: x, token: "f1", final: "incorrect", label: "Melanoma", confidence: "high", blind: true }); again.engine.applyImport(again.engine.importText(JSON.stringify(strict)), { mode: "merge" });
  const joined = again.store.state.events.find(e => e.kind === "attempt" && e.caseId === x); assert.deepEqual([joined.pick, joined.blind, joined.reasons], ["melanoma", false, ["reported_not_blind"]], "the more careful statement wins");
  const broken = adapter.connect(create(memory()), () => { throw new Error("engine fault"); }); assert.ok(broken.append(entries[0]));
});
test("an answer passed on twice is stored once; a repeat or the other copy of a lesion is not blind", () => {
  const b = bench(), send = (caseId, token) => b.engine.record("focus", focus({ caseId, token, at: b.clock.ms }));
  assert.equal(send("case-g26-01", "t1").events[0].blind, true); assert.equal(send("case-g26-01", "t1").duplicate, true);
  const copy = send("case-b20261202-12", "t2").events[0]; assert.equal(copy.blind, false); assert.ok(copy.reasons.includes("repeat_linked"));
});
test("history from before the lesion fix: two old blind marks on one lesion count once, and the old log is not changed", () => {
  const row = (caseId, at) => ({ id: ["focus", caseId, "attempt", "t"].join(":"), token: "t", source: "focus", caseId, kind: "attempt", at: Date.parse(at), blind: true, prior: false, exposed: false, repeat: false, hint: false, final: "correct", choice: 1 });
  const text = JSON.stringify({ version: 2, prior: [], seen: [], events: [row("case-g26-01", "2026-12-01T10:00:00Z"), row("case-b20261202-12", "2026-12-02T10:00:00Z")] }), b = bench({ basis: null });
  const parsed = b.engine.importText(text); b.engine.applyImport(parsed, { mode: "merge" });
  assert.deepEqual([b.engine.dashboard(0).first.n, b.engine.dashboard(0).studied], [1, 1]); assert.equal(JSON.parse(text).events.filter(e => e.blind).length, 2);
  const kept = b.store.state.events; assert.deepEqual(kept.map(e => e.outcome), ["correct", "correct"]); assert.deepEqual(kept.map(e => [e.pick, e.chosen]), Array(2).fill([null, { basis: "position", value: 1 }]), "a list position is never turned into a diagnosis");
});

/* ---- storage form, backup, growth ---- */
const demoState = demo.build({ registry, now: NOW, timeZone: "UTC" });
test("the compact form is lossless and about a tenth of the size", () => {
  const packed = JSON.stringify(codec.encode(demoState)), back = model.clean(codec.decode(JSON.parse(packed)));
  assert.equal(back.dropped, 0); assert.deepEqual(plain(back.state), plain(model.clean(demoState).state)); assert.deepEqual(codec.encode(demoState).plain, {});
  assert.ok(packed.length * 8 < JSON.stringify(demoState).length, packed.length + " of " + JSON.stringify(demoState).length);
});
test("unusual records survive the compact form unchanged", () => {
  const e = (id, extra) => model.cleanEvent(Object.assign({ id, kind: "attempt", caseId: "case-g18-01", source: "engine", at: NOW, day: "2026-12-26", outcome: "correct" }, extra));
  const events = [e("odd id".replace(" ", "_")), e("engine:case-g18-01:attempt:a:b"), e("engine:case-g18-01:attempt:half", { at: NOW + 0.5 }), e("engine:case-g18-01:attempt:x", { day: "2027-03-01", help: ["dermoscopy", "site"], seconds: 3600, chosen: { basis: "position", value: 0 }, detail: { outcome: "not_assessed", pick: "x" }, level: "advanced" }), e("v2:blick:case-g18-01:attempt:y", { source: "blick", origin: "learning-v2", confidenceRaw: { value: "2", scale: "blick-3" }, reasons: ["repeat", "hint"], hard: true, retry: true }), e("engine:case-g18-01:attempt:z", { at: 0, day: "1970-01-01" }), model.cleanEvent({ id: "v2:focus:case-g18-01:answer:", kind: "reveal", caseId: "case-g18-01", source: "focus", at: NOW, day: "2026-12-26", origin: "learning-v2" })];
  const state = Object.assign(model.empty(), { events }), packed = codec.encode(state); assert.deepEqual(Object.keys(packed.plain), ["0", "1", "2"]); assert.deepEqual(plain(codec.decode(plain(packed)).events), plain(events));
});
test("the remembering encoder gives the same result after every kind of change", () => {
  const encode = codec.encoder(), state = Object.assign({}, demoState, { events: demoState.events.map(e => Object.assign({}, e)) }), same = what => assert.deepEqual(plain(codec.decode(plain(encode(state))).events), plain(state.events), what);
  same("first"); state.events.find(e => e.kind === "attempt" && e.outcome === "correct" && !e.hard).hard = true; same("hard mark"); state.events.splice(10, 0, Object.assign({}, state.events[3], { id: state.events[3].id + "q" })); same("joined from another tab");
  state.events = state.events.slice(0, 40); same("shorter"); state.events = []; same("empty"); state.events = demoState.events.slice(5, 9); same("replaced");
});
test("v0.1 data is read, kept complete and written in the new version", () => {
  const old = plain(demoState); old.version = 1; delete old.settings.assessment;
  const m = memory({ [NS + ".demo"]: JSON.stringify(old) }), s = S.create(m, { demo: true });
  assert.deepEqual([s.health, s.dropped, s.state.events.length, s.state.settings.assessment], ["ok", 0, old.events.length, "standard"]); assert.ok(s.state.events.every(e => e.level === undefined && e.detail === undefined), "nothing is filled in afterwards");
  s.save(); assert.equal(JSON.parse(m.data[NS + ".demo"]).version, model.VERSION);
});
test("a damaged row is counted and its case marked as met; the original is kept", () => {
  const b = bench(); for (const id of registry.lesions.slice(0, 4)) b.answer(id, "correct");
  const raw = JSON.parse(b.storage.data[NS]), rows = raw.log.split(";"), bad = rows.findIndex(r => r.startsWith("a")); rows[bad] = "??," + rows[bad]; raw.log = rows.join(";");
  const m = memory({ [NS]: JSON.stringify(raw) }), s = S.create(m); assert.equal(s.health, "ok"); assert.ok(s.dropped >= 1); assert.ok(m.data[NS + ".corrupt"]); assert.ok(s.state.events.length < rows.length);
  raw.log = rows.slice(0, 5).join(";"); assert.ok(S.create(memory({ [NS]: JSON.stringify(raw) })).dropped > 0, "missing rows are reported");
});
test("backup file: versioned, checked, and refused when damaged, cut or newer", () => {
  const b = bench(); for (const id of registry.lesions.slice(0, 6)) b.answer(id, "incorrect", { confidence: "low" });
  const text = b.engine.exportText(), file = JSON.parse(text); assert.deepEqual([file.format, file.backupVersion, file.counts.attempts, file.state.version], ["docutis-learning-backup", 1, 6, model.VERSION]);
  const other = bench(), before = plain(other.store.state), err = change => { const f = plain(file); change(f); return other.engine.importText(JSON.stringify(f)).error; };
  assert.deepEqual([err(f => { f.state.log = f.state.log.replace(/a/, "r"); }), err(f => { f.checksum = "0"; }), err(f => { f.backupVersion = 2; }), err(f => { delete f.backupVersion; }), err(f => { delete f.state; }), other.engine.importText(text.slice(0, -40)).error], ["damaged", "damaged", "newer", "schema", "damaged", "json"]);
  assert.deepEqual(plain(other.store.state), before, "nothing changed");
  const parsed = other.engine.importText(text); assert.equal(parsed.createdAt, file.createdAt); assert.equal(other.engine.applyImport(parsed, { mode: "replace" }).ok, true); assert.deepEqual(plain(other.store.state.events), plain(b.store.state.events)); assert.ok(other.store.hasBackup()); assert.equal(other.store.restore().ok, true);
  assert.ok(!/@|Example|patient/i.test(text));
});
test("a replacement that is not written completely is undone", () => {
  const b = bench(); b.answer(registry.lesions[0], "correct"); const saved = b.storage.data[NS], set = b.storage.setItem; let broken = true;
  b.storage.setItem = (k, v) => set(k, broken && k === NS ? (broken = false, String(v).slice(0, 30)) : v);
  assert.deepEqual(b.store.reset(), { ok: false, error: "storage" }); assert.equal(b.storage.data[NS], saved); assert.equal(b.store.state.events.length > 0, true);
});
test("growth: a warning before the limit, and at the limit nothing is deleted or overwritten", () => {
  const m = memory(), s = S.create(m, { limit: 3000 }); assert.equal(s.usage().near, false); let i = 0, near = false;
  const add = () => s.append({ id: "engine:case-g18-01:attempt:t" + i, kind: "attempt", caseId: "case-g18-01", source: "engine", at: NOW + i++ * 1000, day: "2026-12-26", outcome: "correct", blind: true });
  while (s.health === "ok" && i < 500) { add(); near = near || s.health === "ok" && s.usage().near; }
  assert.deepEqual([s.health, near], ["full", true]); const saved = m.data[NS], n = codec.decode(JSON.parse(saved)).events.length; assert.ok(saved.length <= 3000);
  const e = add(); assert.deepEqual([e.blind, m.data[NS] === saved, s.state.events.length], [false, true, n + 2]); assert.deepEqual(s.commit(plain(s.state)), { ok: false, error: "full" });
});
test("room for years of answers at the real limit", () => {
  const answers = demoState.events.filter(e => e.kind === "attempt").length, each = JSON.stringify(codec.encode(demoState)).length / answers;
  assert.ok(S.LIMIT / each > 12000, Math.floor(S.LIMIT / each) + " answers"); assert.ok(S.LIMIT * 2 <= 3000000, "log and safety copy leave space for the production pages");
});
test("a new log starts only on request, keeps a safety copy and never gives blindness back", () => {
  const b = bench(), id = registry.lesions[0]; b.answer(id, "correct"); b.engine.toggle("bookmarks", id); const n = b.store.state.events.length;
  assert.equal(b.engine.startNewLog().ok, true); assert.equal(b.store.state.events.length, 0); assert.ok(b.engine.mark("bookmarks", id)); assert.equal(b.answer(id, "correct").blind, false); assert.equal(codec.decode(JSON.parse(b.storage.data[NS + ".backup"])).events.length, n);
});
