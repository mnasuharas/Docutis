// Independent two-clinician workflow: identifiers, concealment, disagreement, resolution, duplicates, invalidation.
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
const waitGate = (p, k, v) => p.waitForFunction(([k, v]) => document.querySelector(`[data-gate=${k}]`)?.dataset.ok === v, [k, v]);

test(1, "second reviewer sees no trace of the first assessment until submitting an own one", async () => {
  const p = await fresh(); await go(p, C); const clean = {state: await state(p), list: await p.locator(".item[aria-current] .state").innerText(), log: await p.locator("#log").innerText(), bar: await p.locator("#progressText").innerText()};
  await identify(p); await p.click("#langChange-de"); await p.waitForSelector("#lang-de.warn"); await p.fill("#privacyNote", "SECRETPRIV"); await p.click("#privacy-not_clear"); await p.waitForSelector("#privacyState.warn");
  await p.fill("#privateNote", "SECRETNOTE"); await p.click("#saveNote"); await p.waitForFunction(() => document.querySelector("#log").textContent.includes("SECRETNOTE"));
  await decide(p, "#request", "SECRETCORR"); await waitState(p, "changes"); await p.fill("#flagText", "SECRETFLAG"); await p.click("#addFlag"); await p.waitForSelector("#card-flags .note");
  await endSession(p); await go(p, C);
  for (const step of ["nobody signed in", "second reviewer signed in"]) {
    const text = await pageText(p); assert(!/SECRET|Reviewer One/.test(text), step); assert.equal(await state(p), clean.state, step); assert.equal(await p.locator(".item[aria-current] .state").innerText(), clean.list); assert.equal(await p.locator("#log").innerText(), clean.log); assert.equal(await p.locator("#progressText").innerText(), clean.bar);
    assert.match(await p.locator("#lang-de").innerText(), /İncelenmedi/); assert.match(await p.locator("#privacyState").innerText(), /Gizlilik kararı yok/); assert(!await p.locator("#reopen").count()); assert.match(await p.locator("#blindNote").innerText(), /Bağımsız inceleme/);
    await p.evaluate(() => { document.getElementById("transfer").open = true; }); const [d] = await Promise.all([p.waitForEvent("download"), p.click("#csvBtn")]); const f = path.join(tmp, "c" + Math.random()); await d.saveAs(f); const line = fs.readFileSync(f, "utf8").split("\r\n").find(l => l.includes(C)); assert.match(line, /Karar yok/); assert(!/SECRET/.test(line)); await p.evaluate(() => { document.getElementById("transfer").open = false; });
    if (step === "nobody signed in") await identify(p, TWO);
  }
  await approve(p); await waitState(p, "conflict"); const after = await pageText(p); for (const w of ["SECRETCORR", "SECRETNOTE", "SECRETFLAG", "SECRETPRIV"]) assert(after.includes(w), w + " shown after the own decision"); await p.context().close();
});
test(1, "imported decision of another clinician stays concealed until the own decision", async () => {
  const a = await fresh(); await identify(a); await go(a, C); await a.fill("#decisionNote", "SECRETNOTE"); await approve(a); await waitState(a, "partial"); const f = await exportFile(a, "blind.json");
  const pack = JSON.parse(fs.readFileSync(f)); assert.match(pack.identityAssurance, /not independently authenticated/); assert.equal(pack.format, "docutis-p23-review-export/2");
  const b = await fresh(); await identify(b, TWO); await go(b, C); await importFile(b, f); assert.equal(await state(b), "pending"); assert(!/SECRET|Reviewer One/.test(await pageText(b)));
  await b.selectOption("#uiLang", "de"); await b.selectOption("#uiLang", "tr"); assert.equal(await state(b), "pending"); await approve(b); await waitState(b, "approved"); assert.equal(await gate(b, "independence"), "true"); assert.equal(await gate(b, "conflict"), "true"); assert((await pageText(b)).includes("SECRETNOTE"));
  const r = await rowsOf(b); assert.deepEqual(r.map(x => x.session.independent), [true, true]); assert.notEqual(r[0].session.id, r[1].session.id); assert.notEqual(r[0].reviewer.id, r[1].reviewer.id); await a.context().close(); await b.context().close();
});
test(1, "after a content change the earlier decisions are void and the new round is concealed again", async () => {
  const p = await fresh(); await identify(p); await go(p, C); await approve(p); await waitState(p, "partial"); await handOver(p); await go(p, C); await approve(p); await waitState(p, "approved");
  await edit(p, "content.takeHome", "tr", "TEST yeni metin"); await waitState(p, "invalidated"); assert.equal(await gate(p, "clinical"), "false"); await decide(p, "#request", "SECRETROUND2"); await waitState(p, "changes");
  await handOver(p, ME); await go(p, C); assert(!(await pageText(p)).includes("SECRETROUND2")); assert.equal(await state(p), "invalidated"); await approve(p); await waitState(p, "conflict"); assert((await pageText(p)).includes("SECRETROUND2")); await p.context().close();
});
test(2, "the same person cannot give the second approval under another spelling", async () => {
  const p = await fresh(); await identify(p, as("Dr. med. Test Reviewer Alpha")); await go(p, C); await approve(p); await waitState(p, "partial"); const id = await p.locator("#reviewerId").innerText();
  for (const n of ["Test Reviewer Alpha", "ALPHA, Test Reviewer", "Prof. Dr. T. R. Alpha", "Test Alpha"]) {
    await handOver(p, as(n)); await go(p, C); assert.equal(await p.locator("#reviewerId").innerText(), id, n); await approve(p); assert.match(await p.locator("#decisionMessage").innerText(), /başka bir hekim/, n); assert.equal(await state(p), "partial", n);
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
test(3, "disagreement blocks the case; a resolution is not an approval; the dissenter decides again", async () => {
  const p = await fresh(); await identify(p, ME, true); await go(p, C); await approve(p); await waitState(p, "partial"); await handOver(p); await go(p, C); await decide(p, "#reject", "TEST no"); await waitState(p, "conflict"); assert.equal(await gate(p, "conflict"), "false"); assert.equal(await gate(p, "clinical"), "false");
  assert.equal(JSON.parse(fs.readFileSync(await exportFile(p, "k.json"))).productionCandidates.length, 0, "no candidate while clinicians disagree");
  await p.click("#resolveSave"); assert.match(await p.locator("#conflict [role=alert]").innerText(), /gerekli/); await p.selectOption("#resolveOutcome", "approve"); await p.fill("#resolveReason", "TEST agreed"); await p.click("#resolveSave"); await waitState(p, "redecide"); assert.equal(await gate(p, "clinical"), "false"); assert.equal(await gate(p, "conflict"), "false"); assert.equal((await rowsOf(p)).length, 2, "resolution adds no decision");
  await approve(p); await waitState(p, "approved"); assert.equal(await gate(p, "conflict"), "true"); assert.equal(await gate(p, "independence"), "true"); assert.equal(await p.locator("#log > li").count(), 4, "all versions stay in the history");
  const f = await exportFile(p, "k2.json"), q = await fresh(); await go(q, C); await importFile(q, f); assert.equal(await state(q), "pending", "concealed for an unidentified reader"); await identify(q, TWO); await go(q, C); assert.equal(await state(q), "approved"); await p.context().close(); await q.context().close();
});
test(3, "changing sides without a recorded resolution keeps the disagreement open", async () => {
  const p = await fresh(); await identify(p); await go(p, C); await approve(p); await waitState(p, "partial"); await handOver(p); await go(p, C); await decide(p, "#request", "TEST change"); await waitState(p, "conflict"); await approve(p); await waitState(p, "approved"); assert.equal(await gate(p, "conflict"), "false");
  assert.match(await p.locator("#readiness").innerText(), /eksik/); await p.selectOption("#resolveOutcome", "approve"); await p.fill("#resolveReason", "TEST later note"); await p.click("#resolveSave"); await waitGate(p, "conflict", "true"); await p.context().close();
});
test(3, "resolution as rejection keeps the case without approval; later edit opens a new round", async () => {
  const p = await fresh(); await identify(p); await go(p, C); await approve(p); await waitState(p, "partial"); await handOver(p); await go(p, C); await decide(p, "#request", "TEST change"); await waitState(p, "conflict"); await p.selectOption("#resolveOutcome", "reject"); await p.fill("#resolveReason", "TEST"); await p.click("#resolveSave"); await waitState(p, "rejected"); assert.equal(await gate(p, "clinical"), "false");
  await edit(p, "content.takeHome", "tr", "TEST yeni"); await p.waitForFunction(() => !document.querySelector("#caseState").classList.contains("rejected")); assert.equal(await gate(p, "clinical"), "false"); assert(!await p.locator("#conflict").count()); await p.context().close();
});
test(3, "decision taken while another decision is visible is not counted as independent", async () => {
  const p = await fresh(); await identify(p); await go(p, C); await approve(p); await waitState(p, "partial"); const f = await exportFile(p, "i.json"), x = JSON.parse(fs.readFileSync(f)); await handOver(p); await go(p, C); await approve(p); await waitState(p, "approved");
  const y = JSON.parse(fs.readFileSync(await exportFile(p, "i2.json"))); y.clinical.forEach(r => { if (r.reviewer.displayName === TWO[0]) r.session.independent = false; }); const g = path.join(tmp, "i3.json"); fs.writeFileSync(g, JSON.stringify(y)); assert.equal(x.clinical.length, 1);
  const q = await fresh(); await identify(q); await go(q, C); await importFile(q, g); await waitState(q, "approved"); assert.equal(await gate(q, "independence"), "false"); assert.match(await q.locator("#log").innerText(), /diğer karar görünürken/); await p.context().close(); await q.context().close();
});
test(3, "excluded case p23-059 accepts no decision and never becomes ready; package holds no decision", async () => {
  const p = await fresh(); await identify(p); await go(p, "p23-059"); for (const b of ["#approve", "#request", "#reject", "#later"]) assert(await p.isDisabled(b)); assert.equal(await gate(p, "pool"), "false"); assert.match(await p.locator("#excludedNote").innerText(), /havuzundan çıkarıldı/); assert.match(await p.locator("#progressText").innerText(), /0 \/ 109/); assert.equal((await rowsOf(p)).length, 0); await p.context().close();
});
run();
