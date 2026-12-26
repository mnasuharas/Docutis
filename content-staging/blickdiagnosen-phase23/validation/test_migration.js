// Migration from packages 2.3.2 and 2.3.3: every fingerprint, the browser stores, and exported files.
// Usage: node test_migration.js <new package folder> <part 1-3> <extracted 2.3.2 folder> <extracted 2.3.3 folder> <extracted 2.3.3.1 folder>. Test data only.
"use strict";
const {fs, path, assert, root, tmp, ME, TWO, watch, ready, start, fresh, identify, go, state, waitState, gate, approve, edit, exportFile, importFile, test, run} = require("./test_helpers.js");
const old = path.resolve(process.argv[4] || process.env.P23_OLD || "../2.3.2"), oldUrl = "file://" + old + "/INCELEMEYI_BASLAT.html";
const CHANGED = "014 018 029 035 037 038 041 056 057 068 069 070 096 100".split(" ").map(x => "p23-" + x);
const load = dir => { globalThis.window = globalThis; delete globalThis.P23_DATA; (0, eval)(fs.readFileSync(dir + "/dashboard/data/cases.js", "utf8")); return globalThis.P23_DATA; };
const openOld = async (ctx, url = oldUrl) => { const p = watch(await ctx.newPage()); await p.goto(url); await ready(p); return p; };
const dump = p => p.evaluate(() => new Promise(ok => { const q = indexedDB.open("docutis-p23-review"); q.onsuccess = () => { const s = q.result.transaction("kv").objectStore("kv"), k = s.getAllKeys(), v = s.getAll(); v.onsuccess = () => { q.result.close(); ok(JSON.stringify([k.result, v.result])); }; }; }));
const names = p => p.evaluate(() => indexedDB.databases().then(l => l.map(x => x.name).sort()));
const count = (p, k) => p.locator(`#report [data-kind=${k}]`).getAttribute("data-n").then(Number);
const rowsOf = p => p.evaluate(() => P23_STORE.rows());
async function decide(p, kind, reason) { await p.check("#tick-images"); await p.fill("#corrections", reason); await p.check("#attest"); await p.click(kind); }

const lastRelease = path.resolve(process.argv[5] || process.env.P23_LAST || "../2.3.3"), lastUrl = "file://" + lastRelease + "/INCELEMEYI_BASLAT.html";

test(1, "110 cases: only the 14 cases with their own changes need a new review; all other fingerprints are identical", async () => {
  const a = load(old), b = load(root); assert.equal(a.package.version, "2.3.2"); assert.equal(b.package.version, "2.3.4"); assert.deepEqual(a.cases.map(c => c.caseId), b.cases.map(c => c.caseId));
  globalThis.DOCUTIS_REVIEW_POLICY = require(old + "/dashboard/vendor/clinician-review-policy.js"); const M1 = require(old + "/dashboard/model.js"), M2 = require(root + "/dashboard/model.js");
  assert.equal(fs.readFileSync(old + "/dashboard/vendor/clinician-review-policy.js", "utf8"), fs.readFileSync(root + "/dashboard/vendor/clinician-review-policy.js", "utf8"), "production policy unchanged");
  const moved = [], priv = [], lang = {tr: [], de: [], en: []};
  for (let i = 0; i < a.cases.length; i++) {
    const x = a.cases[i], y = b.cases[i], u = await M1.binding(M1.effective(x, []), x.image.sha256), ey = M2.effective(y, []), v = await M2.binding(ey, y.image.sha256);
    if (u.bundle !== v.earlier.bundle) moved.push(x.caseId); assert.equal(M2.covers(v, {bundle: u.bundle}), u.bundle === v.earlier.bundle);
    if (await M1.privacyHash(M1.effective(x, [])) !== await M2.privacyHash(ey)) priv.push(x.caseId);
    for (const l of M1.LANGS) if (await M1.languageHash(M1.effective(x, []), l) !== await M2.languageHash(ey, l)) lang[l].push(x.caseId);
  }
  assert.deepEqual(moved, CHANGED); const active = b.cases.filter(c => !c.excluded).map(c => c.caseId), arch = b.cases.filter(c => c.excluded).map(c => c.caseId); assert.deepEqual([active.length, active.filter(x => !moved.includes(x)).length, active.filter(x => moved.includes(x)).length], [109, 95, 14]); assert.deepEqual(arch, ["p23-059"]); assert(!moved.includes(arch[0])); assert.deepEqual(priv, [], "no privacy decision is invalidated"); const text = CHANGED.filter(c => !["p23-029", "p23-057"].includes(c));
  assert.deepEqual(lang.en, text); assert.deepEqual(lang.tr, text); assert.deepEqual(lang.de, text.filter(c => !["p23-068", "p23-069", "p23-070"].includes(c)));
});
test(1, "2.3.3.1: every content, language and privacy fingerprint is identical, so every decision stays valid", async () => {
  if (!process.argv[6]) throw new Error("path of the extracted 2.3.3.1 package missing");
  const a = load(path.resolve(process.argv[6])), b = load(root); assert.equal(a.package.version, "2.3.3.1"); globalThis.DOCUTIS_REVIEW_POLICY = require(root + "/dashboard/vendor/clinician-review-policy.js"); const M = require(root + "/dashboard/model.js"); assert.equal(b.cases.length, 110);
  for (let i = 0; i < 110; i++) { const x = M.effective(a.cases[i], []), y = M.effective(b.cases[i], []); assert.equal((await M.binding(x, x.image.sha256)).bundle, (await M.binding(y, y.image.sha256)).bundle, y.caseId); assert.equal(await M.privacyHash(x), await M.privacyHash(y), y.caseId); for (const l of M.LANGS) assert.equal(await M.languageHash(x, l), await M.languageHash(y, l), y.caseId); }
});
test(1, "file exported by 2.3.2 imports unchanged, twice without duplicates, and a new export reads back", async () => {
  const c0 = (await fresh()).context(), p = await openOld(c0); await identify(p); await approve(p); await waitState(p, "approved"); await go(p, "p23-008"); await approve(p); await waitState(p, "partial"); await go(p, "p23-056"); await approve(p); await p.waitForSelector("#caseState.approved, #caseState.partial"); await go(p, "p23-059"); await decide(p, "#request", "TEST archive"); await waitState(p, "changes");
  const f = await exportFile(p, "old.json"), pack = JSON.parse(fs.readFileSync(f)); assert.equal(pack.format, "docutis-p23-review-export/1"); assert.equal(pack.clinical.length, 4); await c0.close();
  const q = await fresh(); await identify(q); await importFile(q, f); assert.deepEqual((await rowsOf(q)).sort((a, b) => a.id < b.id ? -1 : 1), pack.clinical.sort((a, b) => a.id < b.id ? -1 : 1), "rows are stored exactly as exported");
  assert.equal(await state(q), "approved"); assert(await q.locator("#addedNote").count()); await go(q, "p23-008"); assert.equal(await state(q), "approved", "one 2.3.2 approval is enough for C"); await go(q, "p23-056"); assert.equal(await state(q), "invalidated"); await q.click("#log details summary"); assert.match(await q.locator("#log").innerText(), /teachingPoints/); await go(q, "p23-059"); assert.match(await q.locator("#log").innerText(), /TEST archive/);
  await q.evaluate(() => { document.getElementById("transfer").open = true; }); await q.click("#reportBtn"); assert.deepEqual([await count(q, "kept"), await count(q, "added"), await count(q, "again"), await count(q, "archived")], [0, 2, 1, 1]); assert.match(await q.locator("#reportCounts").innerText(), /Etkin 109 vaka: 3 karar\. Arşiv \(1 vaka\): 1 karar/); await q.click("#reportClose");
  await importFile(q, f, false); assert.match(await q.locator("#banner").innerText(), /Yeni kayıt yok/); const g = await exportFile(q, "new.json"), r = await fresh(); await importFile(r, g); assert.equal((await rowsOf(r)).length, 4);
  await go(q, "p23-093"); await approve(q); await q.waitForFunction(() => !document.querySelector("#addedNote")); assert.equal(await state(q), "approved", "approving again covers the added sources"); await q.context().close(); await r.context().close();
});
test(2, "browser store of 2.3.2 is copied once, checked, left unchanged, and later additions follow", async () => {
  const first = await fresh(), ctx = first.context(); assert.deepEqual(await names(first), ["docutis-p23-review-233"], "earlier store is not created"); await ctx.close();
  const c = (await (async () => { const {getBrowser} = require("./test_helpers.js"); const x = await getBrowser().newContext({viewport: {width: 1440, height: 900}}); x.setDefaultTimeout(9000); return x; })());
  const p = await openOld(c); await identify(p); await p.click("#langOk-tr"); await p.waitForSelector("#lang-tr.good"); await approve(p); await waitState(p, "approved"); await go(p, "p23-056"); await approve(p); await p.waitForSelector("#caseState.approved, #caseState.partial");
  await go(p, "p23-014"); await edit(p, "content.takeHome", "tr", "TEST kendi cümlem"); await go(p, "p23-010"); await p.fill("#privacyNote", "TEST"); await p.click("#privacy-not_clear"); await p.waitForSelector("#privacyState.warn"); await go(p, "p23-015"); await p.fill("#corrections", "TEST yarım taslak"); await p.waitForFunction(() => document.querySelector("#draftState").textContent); await p.waitForTimeout(300); const before = await dump(p);
  const q = await start(c); await q.waitForSelector("#report"); assert.deepEqual([await count(q, "kept"), await count(q, "added"), await count(q, "again"), await count(q, "archived")], [0, 1, 1, 0]); assert.match(await q.locator("#report [data-kind=again]").innerText(), /p23-056/); await q.click("#reportClose");
  assert.match(await q.locator("#identityBox > summary").innerText(), /TEST Reviewer One/); assert.match(await q.locator("#case .title .small").innerText(), /^p23-015/); assert.equal(await q.inputValue("#corrections"), "TEST yarım taslak");
  await go(q, "p23-093"); assert.equal(await state(q), "approved"); assert.match(await q.locator("#lang-tr").innerText(), /Uygun/); await go(q, "p23-010"); assert.match(await q.locator("#privacyState").innerText(), /Uygun değil/);
  await go(q, "p23-014"); assert.match(await q.locator('[data-path="content.takeHome"]').innerText(), /TEST kendi cümlem/); assert.match(await q.locator('[data-moved="content.takeHome"]').innerText(), /tinea olasılığı/, "new packaged wording is shown beside the owner's edit"); assert.equal(await dump(q), before, "earlier store unchanged");
  await q.reload(); await ready(q); assert.equal(await q.locator("#report").count(), 0); assert.equal((await rowsOf(q)).length, 2, "nothing copied twice");
  await go(p, "p23-002"); await approve(p); await waitState(p, "approved"); await q.reload(); await ready(q); await q.waitForSelector("#report"); await q.click("#reportClose"); await go(q, "p23-002"); assert.equal(await state(q), "approved"); assert.equal((await rowsOf(q)).length, 3); await c.close();
});
test(2, "a damaged earlier record is refused and reported; intact ones are kept", async () => {
  const {getBrowser} = require("./test_helpers.js"), c = await getBrowser().newContext({viewport: {width: 1440, height: 900}}); c.setDefaultTimeout(9000); const p = await openOld(c); await identify(p); await approve(p); await waitState(p, "approved"); await go(p, "p23-002"); await approve(p); await waitState(p, "approved");
  await p.evaluate(() => new Promise(ok => { const q = indexedDB.open("docutis-p23-review"); q.onsuccess = () => { const s = q.result.transaction("kv", "readwrite").objectStore("kv"), k = s.getAllKeys(); k.onsuccess = () => { const key = k.result.find(x => x.startsWith("docutis-clinician")); const g = s.get(key); g.onsuccess = () => { const r = JSON.parse(g.result); r.snapshot.content.title = "changed"; s.put(JSON.stringify(r), key).onsuccess = () => { q.result.close(); ok(); }; }; }; }; }));
  const q = await start(c); await q.waitForSelector("#report"); await q.click("#reportClose"); assert.match(await q.locator("#banner").innerText(), /reddedilen: 1/); assert.equal((await rowsOf(q)).length, 1); await c.close();
});
test(2, "different decisions in two 2.3.2 files: both are kept, the approval counts, the other is an additional opinion", async () => {
  const files = []; for (const [who, no] of [[ME, false], [TWO, true]]) { const c = (await fresh()).context(), p = await openOld(c); await identify(p, who); await go(p, "p23-008"); if (no) await decide(p, "#reject", "TEST no"); else await approve(p); await p.waitForSelector("#caseState.partial, #caseState.rejected"); files.push(await exportFile(p, who[0] + ".json")); await c.close(); }
  const q = await fresh(); await identify(q); await go(q, "p23-008"); await importFile(q, files[0]); await importFile(q, files[1]); assert.equal(await state(q), "approved"); assert.equal((await rowsOf(q)).length, 2); assert.match(await q.locator("#opinions").innerText(), /Reviewer Two[\s\S]*TEST no/); await q.context().close();
});
test(3, "2.3.3 fingerprints are identical for all 109 active cases and the archived case", async () => {
  const a = load(lastRelease), b = load(root); assert.equal(a.package.version, "2.3.3"); globalThis.DOCUTIS_REVIEW_POLICY = require(root + "/dashboard/vendor/clinician-review-policy.js"); const M1 = require(lastRelease + "/dashboard/model.js"), M2 = require(root + "/dashboard/model.js"), same = {active: 0, archived: 0};
  for (let i = 0; i < a.cases.length; i++) { const x = M1.effective(a.cases[i], []), y = M2.effective(b.cases[i], []); assert.equal((await M1.binding(x, a.cases[i].image.sha256)).bundle, (await M2.binding(y, b.cases[i].image.sha256)).bundle, x.caseId); assert.equal(await M1.privacyHash(x), await M2.privacyHash(y)); for (const l of M1.LANGS) assert.equal(await M1.languageHash(x, l), await M2.languageHash(y, l)); same[y.excluded ? "archived" : "active"]++; }
  assert.deepEqual(same, {active: 109, archived: 1});
});
test(3, "decisions made in 2.3.3 continue in the same browser: partial C becomes approved, a recorded resolution stays in the history", async () => {
  const {getBrowser} = require("./test_helpers.js"), c = await getBrowser().newContext({viewport: {width: 1440, height: 900}}); c.setDefaultTimeout(9000); const p = await openOld(c, lastUrl), other = async who => { if (!await p.locator("#identityBox").evaluate(n => n.open)) await p.click("#identityBox > summary"); await p.click("#endSession"); await p.click("#askYes"); await p.waitForFunction(() => !document.querySelector("#endSession")); await identify(p, who); };
  await identify(p); await go(p, "p23-008"); await approve(p); await waitState(p, "partial"); await go(p, "p23-009"); await approve(p); await waitState(p, "partial"); await other(TWO); await go(p, "p23-009"); await decide(p, "#reject", "TEST no"); await waitState(p, "conflict"); await p.selectOption("#resolveOutcome", "approve"); await p.fill("#resolveReason", "TEST agreed"); await p.click("#resolveSave"); await waitState(p, "redecide"); const f = await exportFile(p, "v233.json"), n = (await rowsOf(p)).length; await p.close();
  const q = await start(c), r = await fresh(); await importFile(r, f); for (const x of [q, r]) { assert.equal((await rowsOf(x)).length, n); await go(x, "p23-008"); assert.equal(await state(x), "approved"); await go(x, "p23-009"); assert.equal(await state(x), "approved"); assert.match(await x.locator("#log").innerText(), /TEST agreed/); assert.equal(await x.locator("#opinions").count(), 1); } await c.close(); await r.context().close();
});
run();
