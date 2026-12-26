// End-to-end test of the review dashboard, opened as a local file. Usage: node test_dashboard.js [package folder] [part 1-4]
"use strict";
const {chromium, fs, path, assert, tmp, ME, TWO, start, fresh, identify, go, state, waitState, gate, approve, edit, exportFile, importFile, test, run} = require("./test_helpers.js");


test(1, "opens offline on the ten strongest cases, Turkish first, image visible", async () => {
  const p = await fresh({offline: true});
  assert.equal(await p.getAttribute("html", "lang"), "tr"); assert.equal(await p.locator(".item").count(), 10);
  await p.waitForFunction(() => document.querySelector("#imageHolder img").naturalWidth > 100);
  assert.equal(await p.evaluate(() => P23_DATA.cases.filter(c => c.firstSession).every(c => c.queue === 1 && !c.minor && c.consentRegister.light === "GREEN" && c.gates.licence === "pass" && !c.privacyCrop)), true);
  assert.equal(await p.locator(".state.approved").count(), 0, "package must contain no decision"); await p.context().close();
});
test(1, "queues hold 24, 33, 7, 42 and 3 cases, the archive one, without double counting", async () => {
  const p = await fresh(), seen = new Set();
  for (const [q, n] of [["q1", 24], ["q2", 33], ["q3", 7], ["q4", 42], ["q5", 3], ["q0", 1]]) {
    await p.selectOption("#viewSelect", q); const ids = await p.locator(".item").evaluateAll(l => l.map(x => x.dataset.id));
    assert.equal(ids.length, n); ids.forEach(i => { assert(!seen.has(i)); seen.add(i); });
  }
  assert.equal(seen.size, 110); await p.context().close();
});
test(1, "search and category, risk and status filters", async () => {
  const p = await fresh(); await p.selectOption("#viewSelect", "all"); await p.fill("#search", "tinea"); assert(await p.locator(".item").count() > 3);
  await p.fill("#search", "p23-084"); assert.equal(await p.locator(".item").count(), 1); await p.fill("#search", ""); await p.click("#filterBox > summary");
  await p.selectOption("#fRisk", "face"); assert.equal(await p.locator(".item").count(), 8); await p.selectOption("#fRisk", ""); await p.selectOption("#fCategory", "nail"); assert.equal(await p.locator(".item").count(), 5);
  await p.selectOption("#fCategory", ""); await p.selectOption("#fStatus", "approved"); assert.equal(await p.locator(".item").count(), 0); await p.context().close();
});
test(1, "zoom and pan, original figure with crop frame, resolutions", async () => {
  const p = await fresh(); await go(p, "p23-008"); await p.click("[data-tool=zoomIn]"); await p.click("[data-tool=zoomIn]");
  const box = await p.locator(".dv-stage").boundingBox(), tr = () => p.locator(".dv-plane").evaluate(n => n.style.transform), a = await tr(); assert(!/scale\(1\)/.test(a));
  await p.mouse.move(box.x + box.width / 2, box.y + box.height / 2); await p.mouse.down(); await p.mouse.move(box.x + box.width / 2 + 60, box.y + box.height / 2 + 40, {steps: 5}); await p.mouse.up(); assert.notEqual(await tr(), a);
  await p.click("[data-tab=original]"); await p.waitForSelector("#imageHolder polygon"); assert.match(await p.locator("#card-images").innerText(), /384 × 392 px[\s\S]*1000 × 768 px/); await p.context().close();
});
for (const [g, from] of [[1, 0], [2, 37], [3, 74]]) test(g, `every case renders in TR, DE and EN with verified image (${from + 1}-${Math.min(from + 37, 110)})`, async () => {
  const p = await fresh(), ids = await p.evaluate(() => P23_DATA.cases.map(c => c.caseId)); await p.selectOption("#viewSelect", "all");
  for (const id of ids.slice(from, from + 37)) {
    await p.click(`.item[data-id="${id}"]`); await p.waitForFunction(x => document.querySelector("#case .title .small")?.textContent.startsWith(x), id);
    for (const l of ["tr", "de", "en"]) { await p.selectOption("#uiLang", l); const text = await p.locator("#layout").innerText(); assert(!/undefined|null|\[object|NaN/.test(text), id + " " + l); }
    await p.click("[data-text=all]"); await p.waitForFunction(() => { const i = document.querySelector("#imageHolder img"); return i?.complete && i.naturalWidth > 50; });
    const r = await p.evaluate(() => ({t: document.documentElement.scrollWidth <= innerWidth, links: [...document.querySelectorAll("#case a")].every(a => a.href.startsWith("https://") && a.rel.includes("noreferrer")), v: !document.querySelector("#approve")?.disabled || P23_DATA.cases.find(c => document.querySelector(".title .small").textContent.startsWith(c.caseId)).confirmation.verificationCategory === "D" || !!document.querySelector("#excludedNote")}));
    assert(r.t && r.links && r.v, id + JSON.stringify(r)); await p.click("[data-tab=original]"); await p.waitForFunction(() => { const i = document.querySelector("#imageHolder img"); return i?.complete && i.naturalWidth > 50; });
  }
  await p.context().close();
});
test(2, "approval needs identity, all sections, source check and human attestation", async () => {
  const p = await fresh(), msg = () => p.locator("#decisionMessage").innerText();
  await p.click("#approve"); assert.match(await msg(), /inceleyen hekim/i); await p.fill("#revName", "X"); await p.fill("#revRole", "AI agent"); await p.fill("#revField", "x"); await p.click("#saveIdentity"); assert.match(await p.locator("#identity [role=alert]").innerText(), /Physician/);
  await identify(p); await p.click("#approve"); assert.match(await msg(), /tüm bölümleri/); await p.check("#markAll"); await p.click("#approve"); assert.match(await msg(), /özgün kaynağı/); await p.check("#sourceTick"); await p.click("#approve"); assert.match(await msg(), /beyanını/);
  await p.evaluate(() => document.getElementById("attest").click()); await p.click("#approve"); assert.match(await msg(), /beyanını/, "scripted attestation must not count"); assert.equal(await state(p), "pending");
  await p.uncheck("#attest"); await p.check("#attest"); await p.fill("#decisionNote", "x"); assert.equal(await p.isChecked("#attest"), false); await p.check("#attest"); await p.click("#approve"); await waitState(p, "approved"); await p.context().close();
});
test(2, "text edit invalidates approval and only the edited language; restore makes it valid again", async () => {
  const p = await fresh(); await identify(p); for (const l of ["tr", "de", "en"]) { await p.click("#langOk-" + l); await p.waitForSelector(`#lang-${l}.good`); } await approve(p); await waitState(p, "approved");
  const old = await p.evaluate(() => P23_DATA.cases.find(c => c.caseId === "p23-093").content.takeHome.de); await edit(p, "content.takeHome", "de", "TEST geänderter Text"); await waitState(p, "invalidated");
  assert.match(await p.locator("#lang-de").innerText(), /yeniden/); assert.match(await p.locator("#lang-tr").innerText(), /Uygun/); assert.match(await p.locator("#lang-en").innerText(), /Uygun/);
  await p.click("#log details summary"); assert.match(await p.locator("#log").innerText(), /teachingPoints.0.de/); assert(await p.locator('[data-path="content.takeHome"] details').count()); assert.equal(await p.evaluate(() => P23_DATA.cases.find(c => c.caseId === "p23-093").content.takeHome.de), old, "original preserved");
  await edit(p, "content.takeHome", "de", old); await waitState(p, "approved"); await p.context().close();
});
test(2, "diagnosis, differential, correct answer and evidence state after editing", async () => {
  const p = await fresh(); await identify(p); await edit(p, "diagnosis", "tr", "TEST tanı"); assert.match(await p.locator("h1").innerText(), /TEST tanı/);
  await edit(p, "content.alternatives.0.feature", "tr", "TEST ayırıcı"); assert.match(await p.locator("#card-differentials").innerText(), /yeniden kontrol/); assert(await p.locator('[data-path^="options."]').count() >= 2);
  const other = await p.locator("#correctKey option:not(:checked)").first().getAttribute("value"); await approve(p); await waitState(p, "approved"); await p.selectOption("#correctKey", other); await p.click("#askYes"); await waitState(p, "invalidated"); assert.equal(await p.inputValue("#correctKey"), other); await p.context().close();
});
test(2, "correction request, reopening, rejection and review later", async () => {
  const p = await fresh(); await identify(p); await p.check("#tick-images"); await p.check("#attest"); await p.click("#request"); assert.match(await p.locator("#decisionMessage").innerText(), /gerekçesini/);
  await p.fill("#corrections", "TEST a\nTEST b"); await p.check("#attest"); await p.click("#request"); await waitState(p, "changes"); assert.equal(await p.locator("#log li li").count(), 2);
  await p.click("#reopen"); await p.fill("#reopenReason", "TEST gerekçe"); await p.click("#askYes"); await waitState(p, "reopened");
  await p.check("#tick-images"); await p.fill("#corrections", "TEST ret"); await p.check("#attest"); await p.click("#reject"); await waitState(p, "rejected"); await p.click("#later"); await waitState(p, "later"); assert(await p.locator("#log > li").count() === 4, "earlier decisions stay in history"); await p.context().close();
});
test(3, "A, B and C need one clinician; the decision survives transfer without a second signature", async () => {
  const a = await fresh(); await identify(a, ME, true);
  assert.deepEqual(await a.evaluate(() => Object.fromEntries(["A", "B", "C", "D"].map(v => [v, [...new Set(P23_DATA.cases.filter(c => c.confirmation.verificationCategory === v).map(c => c.approvalsNeeded))]]))), {A: [1], B: [1], C: [1], D: [null]});
  const pick = await a.evaluate(() => ["A", "B", "C"].map(v => P23_DATA.cases.find(c => c.queue > 0 && c.queue < 3 && c.confirmation.verificationCategory === v).caseId));
  for (const id of pick) { await go(a, id); await approve(a); await waitState(a, "approved"); assert.equal(await gate(a, "clinical"), "true", id); }
  const fa = await exportFile(a, "a.json"), b = await fresh(); await importFile(b, fa); for (const id of pick) { await go(b, id); assert.equal(await state(b), "approved", id); } await a.context().close(); await b.context().close();
});
test(3, "D cannot be approved; YELLOW, RED and face cases never become ready", async () => {
  const p = await fresh(); await identify(p); await go(p, "p23-064"); assert(await p.isDisabled("#approve"));
  await go(p, "p23-010"); await approve(p); await waitState(p, "approved"); await p.fill("#privacyNote", "TEST"); await p.click("#privacy-clear"); await p.waitForSelector("#privacyState.good"); assert.equal(await gate(p, "clinical"), "true"); assert.equal(await gate(p, "privacy"), "true"); assert.equal(await gate(p, "consent"), "false");
  assert.match(await p.locator("#card-privacy").innerText(), /SARI/); await go(p, "p23-001"); assert.equal(await gate(p, "consent"), "false"); await go(p, "p23-085"); assert.equal(await gate(p, "face"), "false"); await p.context().close();
});
test(3, "clinical approval and privacy decision are independent; privacy crop voids both", async () => {
  const p = await fresh(); await identify(p); await go(p, "p23-070"); await approve(p); await waitState(p, "approved"); assert.equal(await gate(p, "privacy"), "false"); await p.fill("#privacyNote", "TEST"); await p.click("#privacy-not_clear"); await p.waitForSelector("#privacyState.warn"); assert.notEqual(await state(p), "invalidated");
  await p.click("[data-tab=privacy]"); await p.click("#choosePrivacy"); await waitState(p, "invalidated"); assert.match(await p.locator("#privacyState").innerText(), /yeniden değerlendir/); assert.equal(await gate(p, "face"), "false"); await p.context().close();
});
const candidates = async (p, f) => JSON.parse(fs.readFileSync(await exportFile(p, f))).productionCandidates;
async function clearChecks(p) {
  for (const l of ["tr", "de", "en"]) { await p.click("#langOk-" + l); await p.waitForSelector(`#lang-${l}.good`); }
  await p.fill("#privacyNote", "TEST"); await p.click("#privacy-clear"); await p.waitForSelector("#privacyState.good");
}
test(3, "approval, confirmation method and privacy are separate: a complete C case becomes a candidate, YELLOW and RED never do", async () => {
  const p = await fresh(); await identify(p, ME, true);
  for (const [id, blocked] of [["p23-010", "consent"], ["p23-006", "consent"]]) { await go(p, id); await approve(p); await waitState(p, "approved"); await clearChecks(p); assert.equal(await gate(p, "clinical"), "true", id); assert.equal(await gate(p, blocked), "false", id); }
  assert.equal((await candidates(p, "c1.json")).length, 0); await go(p, "p23-009"); assert.equal(await gate(p, "candidacy"), "true"); assert.equal(await gate(p, "clinical"), "false", "an eligible method is not an approval"); assert.match(await p.locator("[data-gate=candidacy]").innerText(), /klinik tanı/);
  await approve(p); await waitState(p, "approved"); assert.equal((await candidates(p, "c2.json")).length, 0, "approval alone is not enough"); await clearChecks(p); assert.equal((await candidates(p, "c3.json")).length, 1); await p.context().close();
});
test(3, "candidacy by method: A, B, C and documented patch tests; D and undocumented patch tests never", async () => {
  const p = await fresh(); const r = await p.evaluate(() => {
    const by = {}; for (const c of P23_DATA.cases) { const k = [c.confirmation.verificationCategory, c.candidacy.basis, c.candidacy.ok].join(" "); by[k] = (by[k] || 0) + 1; }
    const full = {clinical: {state: "approved", approvals: 1, need: 1}, languages: {tr: "ok", de: "ok", en: "ok"}, privacy: "clear", flags: []}, none = {clinical: {state: "pending", approvals: 0, need: 1}, languages: {}, privacy: "pending", flags: []};
    const c = structuredClone(P23_DATA.cases.find(c => c.caseId === "p23-069")), bad = (x, s) => P23_MODEL.gates(x, s).filter(g => !g.ok).map(g => g.key).join();
    const nc = structuredClone(c); nc.source.license = "CC BY-NC 4.0"; const open = structuredClone(c); open.gates.licence = "open"; const patch = structuredClone(c); patch.candidacy.ok = false;
    return {by, ready: bad(c, full), nc: bad(nc, full), open: bad(open, full), patch: bad(patch, full), noApproval: bad(c, none), licenceOnly: P23_MODEL.gates(c, none).find(g => g.key === "licence").ok};
  });
  assert.deepEqual(r.by, {"A histopathology true": 14, "B laboratory true": 27, "B patch true": 4, "C clinical true": 51, "D insufficient false": 14});
  assert.deepEqual([r.ready, r.nc, r.open, r.patch], ["", "licence", "licence", "candidacy"], "approval never settles the licence"); assert.equal(r.noApproval, "clinical,lang_tr,lang_de,lang_en,privacy"); assert.equal(r.licenceOnly, true, "a clear licence never settles the clinical review"); await p.context().close();
});
test(3, "a missing language review or a missing privacy decision blocks production export", async () => {
  const p = await fresh(); await identify(p, ME, true); await approve(p); await waitState(p, "approved"); assert.equal((await candidates(p, "m0.json")).length, 0);
  await p.fill("#privacyNote", "TEST"); await p.click("#privacy-clear"); await p.waitForSelector("#privacyState.good"); for (const l of ["tr", "de"]) { await p.click("#langOk-" + l); await p.waitForSelector(`#lang-${l}.good`); } assert.equal(await gate(p, "lang_en"), "false"); assert.equal((await candidates(p, "m1.json")).length, 0, "English review missing");
  await p.click("#langOk-en"); await p.waitForSelector("#lang-en.good"); assert.equal((await candidates(p, "m2.json")).length, 1); await p.fill("#privacyNote", "TEST"); await p.click("#privacy-not_clear"); await p.waitForSelector("#privacyState.warn"); assert.equal((await candidates(p, "m3.json")).length, 0, "privacy decision negative");
  await p.fill("#privacyNote", "TEST"); await p.click("#privacy-clear"); await p.waitForSelector("#privacyState.good"); await edit(p, "content.takeHome", "tr", "TEST yeni metin"); await waitState(p, "invalidated"); assert.equal((await candidates(p, "m4.json")).length, 0, "changed text voids the approval"); await p.context().close();
});
test(3, "flags block approval; private notes stay out of the production packet", async () => {
  const p = await fresh(); await identify(p, ME, true); await p.selectOption("#flagType", "evidence_needed"); await p.fill("#flagText", "TEST kanıt"); await p.click("#addFlag"); await p.waitForSelector("#card-flags .note"); await approve(p); assert.match(await p.locator("#decisionMessage").innerText(), /işaretleri/);
  await p.click("#card-flags .note button"); await p.waitForFunction(() => !document.querySelector("#card-flags .note")); await p.fill("#privateNote", "TEST GIZLI"); await p.click("#saveNote"); await p.waitForFunction(() => document.querySelector("#log").textContent.includes("TEST GIZLI")); await p.check("#attest"); await p.click("#approve"); await waitState(p, "approved");
  assert.equal((await candidates(p, "f0.json")).length, 0, "language and privacy decisions still missing"); await clearChecks(p);
  const pack = JSON.parse(fs.readFileSync(await exportFile(p, "f.json"))); assert.equal(pack.productionCandidates.length, 1); const k = pack.productionCandidates[0]; assert.deepEqual(Object.keys(k).sort(), ["attestationVersion", "decisions", "reviewers", "schemaVersion"]); assert(!JSON.stringify(k).includes("GIZLI")); assert(JSON.stringify(pack.events).includes("GIZLI"));
  assert.deepEqual(Object.keys(k.decisions[0]).sort(), ["assetId", "assetType", "attestationText", "attestationVersion", "contentFingerprint", "evidenceSourcesChecked", "id", "provenance", "requiredCorrections", "reviewDate", "reviewedSections", "reviewerId", "reviewerRole", "schemaVersion", "supersededBy", "verdict"]); await p.context().close();
});
test(4, "export and import round trip; altered files are refused", async () => {
  const a = await fresh(); await identify(a); await edit(a, "content.takeHome", "tr", "TEST düzen"); await approve(a); await waitState(a, "approved"); const f = await exportFile(a, "r.json"), pack = JSON.parse(fs.readFileSync(f));
  const b = await fresh(); await importFile(b, f); await waitState(b, "approved"); assert.match(await b.locator("#card-teachingPoints").innerText(), /TEST düzen/); const again = JSON.parse(fs.readFileSync(await exportFile(b, "r2.json"))); assert.deepEqual(again.clinical, pack.clinical); assert.deepEqual(again.events, pack.events);
  const bad = fn => { const x = JSON.parse(JSON.stringify(pack)); fn(x); const g = path.join(tmp, "x" + Math.random() + ".json"); fs.writeFileSync(g, JSON.stringify(x)); return g; };
  for (const fn of [x => { x.clinical[0].snapshot.content.title = "changed"; x.events = []; }, x => { x.clinical[0].reviewer.professionalRole = "AI agent"; x.events = []; }, x => { x.clinical[0].caseId = "p23-999"; x.events = []; }]) { const c = await fresh(); await importFile(c, bad(fn), false); assert.match(await c.locator("#banner").innerText(), /reddedildi: 1/); assert.equal(await state(c), "pending"); await c.context().close(); }
  await importFile(b, bad(x => { x.clinical[0].reviewerNotes = "other"; x.events = []; }), false); assert.match(await b.locator("#banner").innerText(), /reddedildi: 1/); const junk = path.join(tmp, "j.json"); fs.writeFileSync(junk, "{"); await importFile(b, junk, false); assert.match(await b.locator("#banner").innerText(), /okunamadı/); await a.context().close(); await b.context().close();
});
test(4, "interrupted session: browser killed, form and open editor recovered, attestation not", async () => {
  const dir = path.join(tmp, "profile"), o = {viewport: {width: 1440, height: 900}}; let ctx = await chromium.launchPersistentContext(dir, o), p = await start(ctx); await identify(p); await approve(p); await waitState(p, "approved");
  await go(p, "p23-015"); await p.check("#tick-images"); await p.fill("#corrections", "TEST yarım kalan"); await p.click('[data-path="content.takeHome"] .tools button'); await p.fill("#edit-tr", "TEST taslak metin"); await p.check("#attest"); await p.waitForFunction(() => document.querySelector("#draftState").textContent); await p.waitForTimeout(500);
  await ctx.close(); ctx = await chromium.launchPersistentContext(dir, o); p = await start(ctx); assert.match(await p.locator("#case .title .small").innerText(), /^p23-015/); assert.match(await p.locator("#banner").innerText(), /Kaldığın yerden/); assert.equal(await p.inputValue("#corrections"), "TEST yarım kalan"); assert(await p.isChecked("#tick-images")); assert.equal(await p.isChecked("#attest"), false); assert.equal(await p.inputValue("#edit-tr"), "TEST taslak metin");
  await go(p, "p23-093"); assert.equal(await state(p), "approved"); await ctx.close();
});
test(4, "second window cannot silently overwrite a newer decision", async () => {
  const p = await fresh(); await identify(p); const q = await start(p.context()); await approve(p); await waitState(p, "approved"); await q.check("#tick-images"); await q.fill("#corrections", "TEST"); await q.check("#attest"); await q.click("#request"); await q.waitForSelector("#banner .note.bad"); assert.match(await q.locator("#banner").innerText(), /Başka bir pencerede/); assert.equal(await state(q), "approved"); await p.context().close();
});
test(4, "damaged image blocks decisions", async () => {
  const p = await fresh(); await p.evaluate(() => { P23_IMG["p23-002"] = {case: {mime: "image/jpeg", b64: btoa("broken")}}; }); await go(p, "p23-002"); assert(await p.isDisabled("#approve")); assert.match(await p.locator("#panel").innerText(), /parmak iziyle eşleşmiyor/); await p.context().close();
});
test(4, "phone width, keyboard-only use, dark mode", async () => {
  const p = await fresh({viewport: {width: 390, height: 844}, hasTouch: true, colorScheme: "dark"}); assert(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth)); await p.click("#menuBtn"); assert(await p.isVisible("#queue")); await p.locator(".item").nth(1).click(); assert(!await p.isVisible("#queue")); await p.context().close();
  const k = await fresh(); await k.keyboard.press("Tab"); assert.equal(await k.evaluate(() => document.activeElement.id), "skip"); await k.locator("#nextTop").focus(); await k.keyboard.press("Enter"); await k.waitForFunction(() => document.querySelector("#case .title .small").textContent.startsWith("p23-002")); assert.equal(await k.evaluate(() => document.activeElement.id), "case");
  await k.locator("#tick-images").focus(); await k.keyboard.press("Space"); assert(await k.isChecked("#tick-images")); const names = await k.evaluate(() => [...document.querySelectorAll("button,input,select,textarea")].filter(n => !(n.textContent.trim() || n.labels?.length || n.getAttribute("aria-label"))).map(n => n.outerHTML.slice(0, 80))); assert.deepEqual(names, []); await k.context().close();
});
run();
