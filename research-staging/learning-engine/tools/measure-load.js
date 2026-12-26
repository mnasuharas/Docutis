/* Compares what two versions of the page load: files, bytes and script memory. Needs no browser, so the figures repeat.
   node tools/measure-load.js [old commit] [new commit]     default: bc9f665 (v0.1) and the working tree
   Bytes: every script file that the version requests, raw and with gzip level 6 (servers may send brotli, which is smaller).
   Memory: heap growth after evaluating the same files in a fresh V8 context, after garbage collection. */
"use strict";
const { execFileSync, spawnSync } = require("node:child_process"), fs = require("node:fs"), path = require("node:path"), vm = require("node:vm"), zlib = require("node:zlib");
const root = path.join(__dirname, "../../.."), here = "research-staging/learning-engine/";
const read = (rev, file) => rev === "tree" ? fs.readFileSync(path.join(root, file), "utf8") : execFileSync("git", ["-C", root, "show", rev + ":" + file], { encoding: "utf8", maxBuffer: 1 << 28 });
const own = rev => [...read(rev, here + "index.html").matchAll(/<script src="([^"]+)"/g)].map(m => here + m[1]).filter(f => !f.endsWith("app.js"));
const locale = { tr: ["case-prose-locale.js", "training-locale.js"], de: ["german-locale.js", "german-case-locale.js"], en: [] };
const CASE = "case-b20261203-06";
function plan(rev, lang) {
  const index = JSON.parse(JSON.stringify((() => { const b = { window: {} }; vm.createContext(b); vm.runInContext(read(rev, "case-index.js"), b); return b.window.DOCUTIS_CASE_INDEX.cases.map(c => [c.id, c.chunk]); })()));
  const lazy = read(rev, here + "index.html").includes("case-catalogue.js"), chunk = "case-chunks/" + index.find(c => c[0] === CASE)[1] + ".js";
  if (!lazy) { const all = ["case-index.js", "pattern-data.js", "blick-pool.js", ...new Set(index.map(c => "case-chunks/" + c[1] + ".js")), ...locale[lang]]; return { start: own(rev).concat(all), exercise: [], explain: [] }; }
  return { start: own(rev), exercise: [chunk], explain: locale[lang] };
}
if (process.argv[2] === "--child") {
  const files = JSON.parse(process.argv[4]), texts = files.map(f => read(process.argv[3], f)), box = { console, setTimeout }; box.window = box; box.document = { getElementById: () => null }; box.DOCUTIS_LOCALE = { refresh() {}, extend() {} };
  vm.createContext(box); global.gc(); const before = process.memoryUsage().heapUsed;
  files.forEach((f, i) => { vm.runInContext(texts[i], box, { filename: f }); }); global.gc(); global.gc();
  console.log(Math.round((process.memoryUsage().heapUsed - before) / 1024)); process.exit(0);
}
const heap = (rev, files) => Number(spawnSync(process.execPath, ["--expose-gc", __filename, "--child", rev, JSON.stringify(files)], { encoding: "utf8" }).stdout.trim());
const kb = n => Math.round(n / 1024);
const rows = [];
for (const [name, rev] of [["old", process.argv[2] || "bc9f665"], ["new", process.argv[3] || "tree"]]) for (const lang of ["tr", "de", "en"]) {
  const p = plan(rev, lang); let files = [];
  for (const step of ["start", "exercise", "explain"]) {
    files = files.concat(p[step]); const texts = files.map(f => read(rev, f));
    rows.push({ version: name + " " + rev, lang, "loaded until": step, files: files.length + 1, rawKB: kb(texts.reduce((n, t) => n + Buffer.byteLength(t), 0)), gzipKB: kb(texts.reduce((n, t) => n + zlib.gzipSync(t).length, 0)), heapKB: heap(rev, files) });
  }
}
console.table(rows);
