// Single-clinician workflow: identifiers, sessions, duplicates, optional additional opinions, invalidation, archive.
// Reviewer names below are test data in temporary browser profiles. Usage: node test_workflow.js [package folder] [part 1-3]
"use strict";
const {fs, path, assert, tmp, ME, TWO, fresh, identify, go, state, waitState, gate, approve, edit, exportFile, importFile, test, run} = require("./test_helpers.js");
const C = "p23-008";   // green, category C
const rowsOf = p => p.evaluate(() => P23_STORE.rows());
const as = (n, role = "Physician (test data)") => [n, role, "Dermatology (test data)"];
async function decide(p, kind, reason) { await p.check("#tick-images"); await p.fill("#corrections", reason); await p.check("#attest"); await p.click(kind); }
async function endSession(p) { if (!await p.locator("#identityBox").evaluate(n => n.open)) await p.click("#identityBox > summary"); await p.click("#endSession"); await p.click("#askYes"); await p.waitForFunction(() => document.querySelector("#identityBox")?.open && !document.querySelector("#endSession")); }
async function handOver(p, who = TWO) { await endSession(p); await identify(p, who); }
const pageText = p => p.evaluate(() => document.body.innerText + [...document.querySelectorAll("input,textarea")].map(n => n.value).join(" ") + [...document.querySelectorAll("[title],[aria-label]")].map(n => n.title + n.getAttribute("aria-label")).join(" "));

test(1, "an additional opinion is shown but never blocks or removes a valid approval", async () => {
  const p = await fresh(); await identify(p, ME, true); await go(p, C); await approve(p); await waitState(p, "approved"); assert.equal(await p.locator("#opinions").count(), 0);
  await handOver(p); await go(p, C); assert.equal(await state(p), "approved"); await decide(p, "#reject", "TEST other view"); await p.waitForSelector("#opinions"); assert.equal(await state(p), "approved"); assert.equal(await gate(p, "clinical"), "true"); assert.match(await p.locator("#opinions").innerText(), /Reviewer Two[\s\S]*TEST other view/);
  const f = await exportFile(p, "o.json"), q = await fresh(); await importFile(q, f); await go(q, C); assert.equal(await state(q), "approved"); assert.equal(await q.locator("#opinions").count(), 1); await p.context().close(); await q.context().close();
});
test(1, "no second-reviewer step is left in the interface, in any language", async () => {
  const p = await fresh(); await identify(p); await go(p, C); for (const l of ["tr", "de", "en"]) { await p.selectOption("#uiLang", l); const text = await pageText(p); assert(!/iki hekim|ikinci hekim|zwei (ärztliche|Prüfende)|zweite (ärztliche|Freigabe)|two (independent )?clinicians|second (clinician|reviewer|approval)/i.test(text), l); }
  for (const x of ["conflict", "blindNote", "resolveSave"]) assert.equal(await p.locator("#" + x).count(), 0); for (const g of ["independence", "conflict"]) assert.equal(await p.locator(`[data-gate=${g}]`).count(), 0); await p.context().close();
});
test(1, "the entry of the primary clinician decides; without one, a single approval is enough", async () => {
  const p = await fresh(); const r = await p.evaluate(() => {
    const M = P23_MODEL, c = {caseId: "x", approvalsNeeded: 1}, b = {bundle: "n", earlier: {bundle: "o"}}, me = {displayName: "TEST Primary"};
    const row = (who, verdict, at, bundle = "n") => ({id: who + at, caseId: "x", reviewer: {id: who, displayName: "TEST " + who}, verdict, savedAt: "2026-01-0" + at, bundle}), reopen = {id: "e", caseId: "x", kind: "reopen", reviewerId: "Primary", reviewerName: "TEST Primary", at: "2026-01-05"};
    const s = (rows, events = [], need = 1) => { const x = M.clinicalStatus({...c, approvalsNeeded: need}, rows, events, b, me); return [x.state, x.approvals, x.additional.length]; };
    return {name: !!P23_DATA.package.primaryReviewer.displayName, yesNo: s([row("Primary", "approved", 1), row("Guest", "rejected", 2)]), noYes: s([row("Primary", "rejected", 1), row("Guest", "approved", 2)]), guest: s([row("Guest", "approved", 1)]), guests: s([row("Guest", "changes_requested", 1), row("Third", "approved", 2)]),
      reopened: s([row("Primary", "approved", 1), row("Guest", "approved", 2)], [reopen]), stale: s([row("Primary", "approved", 1, "gone")]), covered: s([row("Primary", "approved", 1, "o")]), d: s([row("Primary", "approved", 1)], [], null)[1]};
  });
  assert.deepEqual(r, {name: true, yesNo: ["approved", 1, 1], noYes: ["rejected", 0, 1], guest: ["approved", 1, 0], guests: ["approved", 1, 1], reopened: ["reopened", 0, 1], stale: ["invalidated", 0, 0], covered: ["approved", 1, 0], d: 0}); await p.context().close();
});
test(1, "a content change voids the approval of A, B and C; the earlier decision stays readable", async () => {
  const p = await fresh(); await identify(p); await go(p, C); await approve(p); await waitState(p, "approved"); await edit(p, "content.takeHome", "tr", "TEST yeni metin"); await waitState(p, "invalidated"); assert.equal(await gate(p, "clinical"), "false"); assert.equal((await rowsOf(p)).length, 1); assert.match(await p.locator("#log").innerText(), /Artık geçerli değil/);
  await approve(p); await waitState(p, "approved"); assert.equal((await rowsOf(p)).length, 2); await p.context().close();
});
test(2, "the same person is recognised under another spelling and cannot approve twice", async () => {
  const p = await fresh(); await identify(p, as("Dr. med. Test Reviewer Alpha")); await go(p, C); await approve(p); await waitState(p, "approved"); const id = await p.locator("#reviewerId").innerText();
  for (const n of ["Test Reviewer Alpha", "ALPHA, Test Reviewer", "Prof. Dr. T. R. Alpha", "Test Alpha"]) {
    await handOver(p, as(n)); await go(p, C); assert.equal(await p.locator("#reviewerId").innerText(), id, n); await approve(p); assert.match(await p.locator("#decisionMessage").innerText(), /zaten onayladın/, n); assert.equal(await state(p), "approved", n);
  }
  assert.equal((await rowsOf(p)).length, 1); assert.match(await p.locator("#notAuth").innerText(), /doğrulanmaz/); await p.context().close();
});
test(2, "changing the name asks whether it is a correction or another clinician; drafts stay separate", async () => {
  const p = await fresh(); await identify(p); await go(p, C); const id = await p.locator("#reviewerId").innerText(); await p.fill("#corrections", "DRAFTONE"); await p.click("#identityBox > summary"); await p.fill("#revName", "Completely Different"); await p.click("#saveIdentity"); await p.click("#pick-same"); await p.waitForFunction(() => document.querySelector("#identityBox > summary").textContent.includes("Completely Different"));
  assert.equal(await p.locator("#reviewerId").innerText(), id, "identifier is stable"); assert.equal(await p.inputValue("#corrections"), "DRAFTONE"); await p.click("#identityBox > summary"); await p.fill("#revName", TWO[0]); await p.click("#saveIdentity"); await p.click("#pick-other"); await p.waitForFunction(n => document.querySelector("#identityBox > summary").textContent.includes(n), TWO[0]);
  assert.notEqual(await p.locator("#reviewerId").innerText(), id); assert.equal(await p.inputValue("#corrections"), "", "draft of the first reviewer is not shown"); await handOver(p, as("Completely Different")); await go(p, C); assert.equal(await p.locator("#reviewerId").innerText(), id); assert.equal(await p.inputValue("#corrections"), "DRAFTONE"); await p.context().close();
});
test(2, "repeated approval is refused and a double click stores one decision", async () => {
  const p = await fresh(); await identify(p); await p.check("#markAll"); await p.check("#sourceTick"); await p.check("#attest"); await p.dblclick("#approve"); await waitState(p, "approved"); assert.equal((await rowsOf(p)).length, 1);
  await approve(p); assert.match(await p.locator("#decisionMessage").innerText(), /zaten onayladın/); assert.equal((await rowsOf(p)).length, 1); await p.click("#reopen"); await p.fill("#reopenReason", "TEST"); await p.click("#askYes"); await waitState(p, "reopened"); await approve(p); await waitState(p, "approved"); assert.equal((await rowsOf(p)).length, 2);
  assert.match(await p.locator("#log").innerText(), /sonraki kaydıyla değişti/); await p.context().close();
});
test(2, "an unrelated edit, language or interface change leaves an approval untouched", async () => {
  const p = await fresh(); await identify(p); await approve(p); await waitState(p, "approved"); await go(p, "p23-002"); await edit(p, "content.takeHome", "en", "TEST other case"); await edit(p, "diagnosis", "de", "TEST andere"); await p.selectOption("#uiLang", "de"); await p.selectOption("#uiLang", "tr"); await go(p, "p23-093"); assert.equal(await state(p), "approved"); assert.equal(await gate(p, "clinical"), "true"); await p.context().close();
});
test(3, "archived case cannot return to an active queue, not even through an imported decision", async () => {
  const p = await fresh(); await identify(p); await go(p, "p23-059"); const pack = JSON.parse(fs.readFileSync(await exportFile(p, "z.json")));
  const row = await p.evaluate(async () => { const M = P23_MODEL, P = DOCUTIS_REVIEW_POLICY, c = P23_DATA.cases.find(c => c.caseId === "p23-059"), {earlier, ...b} = await M.binding(M.effective(c, []), c.image.sha256); return {schemaVersion: 2, id: "test-archive", version: 1, parents: [], savedAt: new Date().toISOString(), caseId: c.caseId, fingerprint: b.fingerprint, bundle: b.bundle, snapshot: b.snapshot, reviewer: {id: "reviewer-test", displayName: "TEST Reviewer One", professionalRole: "Physician (test data)", specialtyOrField: "Dermatology (test data)", publicDisplayConsent: true}, reviewDate: P.today(), reviewedSections: ["images"], supplementalSections: [], evidenceSourcesChecked: [], verdict: "changes_requested", requiredCorrections: ["TEST"], reviewerNotes: "", attestationVersion: P.attestationVersion, attestationText: P.attestationText, provenance: "human-submitted"}; });
  pack.clinical.push(row); const g = path.join(tmp, "z2.json"); fs.writeFileSync(g, JSON.stringify(pack)); await importFile(p, g); assert.equal((await rowsOf(p)).length, 1, "history is kept"); await go(p, "p23-059"); assert(await p.isDisabled("#approve")); assert.equal(await gate(p, "pool"), "false"); assert.match(await p.locator("#progressText").innerText(), /0 \/ 109/);
  for (const v of await p.locator("#viewSelect option").evaluateAll(l => l.map(o => o.value))) { await p.selectOption("#viewSelect", v); const n = await p.locator('.item[data-id="p23-059"]').count(); assert.equal(n, v === "all" || /0$/.test(v) ? 1 : 0, "view " + v); }
  assert.equal(JSON.parse(fs.readFileSync(await exportFile(p, "z3.json"))).productionCandidates.length, 0); await p.context().close();
});
test(3, "excluded case p23-059 accepts no decision and never becomes ready; package holds no decision", async () => {
  const p = await fresh(); await identify(p); await go(p, "p23-059"); for (const b of ["#approve", "#request", "#reject", "#later"]) assert(await p.isDisabled(b)); assert.equal(await gate(p, "pool"), "false"); assert.match(await p.locator("#excludedNote").innerText(), /havuzundan çıkarıldı/); assert.match(await p.locator("#progressText").innerText(), /0 \/ 109/); assert.equal((await rowsOf(p)).length, 0); await p.context().close();
});
run();
