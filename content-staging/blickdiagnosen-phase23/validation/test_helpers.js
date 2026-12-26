// Shared helpers for the dashboard tests. All decisions are test data in temporary browser profiles; none is stored in the package.
"use strict";
const {chromium} = require("playwright"), fs = require("fs"), os = require("os"), path = require("path"), assert = require("assert");
const root = path.resolve(process.argv[2] || path.join(__dirname, "..")), part = process.argv[3], url = "file://" + root + "/INCELEMEYI_BASLAT.html";
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "p23-")), results = [], problems = [], network = [];
const ME = ["TEST Reviewer One", "Physician (test data)", "Dermatology (test data)"], TWO = ["TEST Reviewer Two", "Physician (test data)", "Dermatology (test data)"];
let browser;
const watch = p => { p.on("pageerror", e => problems.push(e.message)); p.on("console", m => { if (m.type() === "error") problems.push(m.text()); }); p.on("request", r => { if (/^https?:/.test(r.url())) network.push(r.url()); }); return p; };
const ready = p => p.waitForSelector("html[data-ready]", {timeout: 20000});
async function start(ctx) { ctx.setDefaultTimeout(9000); const p = watch(ctx.pages()[0]?.url() === "about:blank" ? ctx.pages()[0] : await ctx.newPage()); await p.goto(url); await ready(p); return p; }
const fresh = async (o = {}) => { const ctx = await browser.newContext({viewport: {width: 1440, height: 900}, ...o}); return start(ctx); };
async function identify(p, who = ME, consent) {
  if (!await p.locator("#identityBox").evaluate(n => n.open)) await p.click("#identityBox > summary");
  await p.fill("#revName", who[0]); await p.fill("#revRole", who[1]); await p.fill("#revField", who[2]); await p.setChecked("#revConsent", !!consent); await p.click("#saveIdentity");
  await p.waitForFunction(n => document.querySelector("#identityBox > summary")?.textContent.includes(n), who[0]);
}
async function go(p, id) {
  await p.selectOption("#viewSelect", "all"); await p.click(`.item[data-id="${id}"]`);
  await p.waitForFunction(x => document.querySelector("#case .title .small")?.textContent.startsWith(x), id);
}
const state = p => p.locator("#caseState").getAttribute("class").then(c => c.replace("state ", ""));
const waitState = (p, s) => p.waitForSelector(`#caseState.${s}`, {timeout: 8000});
const gate = (p, k) => p.locator(`[data-gate=${k}]`).getAttribute("data-ok");
async function approve(p) { await p.check("#markAll"); await p.check("#sourceTick"); await p.check("#attest"); await p.click("#approve"); }
async function edit(p, field, lang, value) { await p.click(`[data-path="${field}"] .tools button`); assert((await p.inputValue("#edit-" + lang)).length > 1, "editor shows current text"); await p.fill("#edit-" + lang, value); await p.click("#editSave"); await p.waitForFunction(v => !document.querySelector("#editSave") && document.querySelector("#log")?.textContent.includes(v), value); }
async function exportFile(p, name) { await p.evaluate(() => { document.getElementById("transfer").open = true; }); const [d] = await Promise.all([p.waitForEvent("download"), p.click("#exportBtn")]); const f = path.join(tmp, name); await d.saveAs(f); return f; }
async function importFile(p, f, accept = true) { await p.setInputFiles("#importFile", f); if (accept) { await p.click("#askYes"); await p.waitForSelector("#banner .note.ok"); } else await p.waitForSelector("#banner .note"); }
const tests = [], test = (group, name, fn) => tests.push({group, name, fn});
async function run() {
  browser = await chromium.launch();
  for (const x of tests.filter(x => !part || x.group === +part)) { const t0 = Date.now(); try { await x.fn(); results.push([true, x.name, Date.now() - t0]); } catch (e) { results.push([false, x.name + "\n      " + String(e.message).slice(0, 700), Date.now() - t0]); } }
  results.push([!problems.length, "no script error or blocked resource " + problems.slice(0, 3).join(" | "), 0], [!network.length, "no network request", 0]);
  await browser.close(); fs.rmSync(tmp, {recursive: true, force: true}); results.forEach(([ok, n, ms]) => console.log(`${ok ? "PASS" : "FAIL"}  ${n}  ${ms} ms`)); process.exit(results.every(r => r[0]) ? 0 : 1);
}

module.exports = {chromium, fs, path, assert, root, part, url, tmp, ME, TWO, watch, ready, start, fresh, identify, go, state, waitState, gate, approve, edit, exportFile, importFile, test, run, getBrowser: () => browser};
