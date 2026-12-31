import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { strings } from "../ui/strings.mjs";
import { content } from "../content/index.mjs";
const root = new URL("../", import.meta.url), read = p => readFileSync(new URL(p, root), "utf8");
const files = (function walk(d) { return readdirSync(new URL(d, root)).flatMap(f => statSync(new URL(d + f, root)).isDirectory() ? walk(d + f + "/") : [d + f]); })("");

test("interface texts exist in all three languages", () => { const keys = Object.keys(strings.de).sort(); for (const l of ["tr", "en"]) { assert.deepEqual(Object.keys(strings[l]).sort(), keys); for (const k of keys) assert.ok(strings[l][k].trim(), `${l}.${k}`); } });
test("counts stated in the interface match the content", () => { for (const l of ["de", "tr", "en"]) { assert.ok(strings[l].failIntro.startsWith(String(content.failures.length))); assert.ok(strings[l].decideIntro.startsWith(String(content.decisions.length))); assert.ok(strings[l].masterIntro.includes(String(content.topics.length)) && strings[l].masterIntro.includes(String(content.comparisons.length))); } });
test("the preview is built from the current sources", () => { const out = execFileSync(process.execPath, [fileURLToPath(new URL("scripts/build-preview.mjs", root)), "--check"], { encoding: "utf8" }); assert.match(out, /up to date/); });
test("the reports are built from the current sources", () => { const out = execFileSync(process.execPath, [fileURLToPath(new URL("scripts/report.mjs", root)), "--check"], { encoding: "utf8" }); assert.match(out, /up to date/); });
test("the preview loads nothing from the network", () => { const h = read("preview/therapiekompetenz.html"); assert.doesNotMatch(h, /<script[^>]+src=|<link[^>]+href=|@import|\bfetch\(|XMLHttpRequest|sendBeacon/); assert.match(h, /noindex/); });
test("module code reaches outside its folder only for the existing font", () => { for (const f of files.filter(f => /^(ui|engine|content)\/|^(api\.mjs|index\.html)$/.test(f))) for (const m of read(f).matchAll(/(?:from |import\(|src=|href=|url\()["']((?:\.\.\/)[^"']+)/g)) { const up = m[1].split("/").filter(p => p === "..").length, depth = f.split("/").length - 1; if (up > depth) assert.equal(m[1], "../../assets/fonts/instrument-serif-latin.woff2", `${f}: ${m[1]}`); } });
test("no patient data fields and no storage beyond the module key", () => { const s = read("ui/app.mjs"); assert.doesNotMatch(s, /sessionStorage|document\.cookie|indexedDB/); assert.equal((s.match(/localStorage\.\w+Item/g) || []).length, 2); });
test("no trailing whitespace", () => { for (const f of files.filter(f => /\.(mjs|css|md|html|json|csv)$/.test(f))) assert.doesNotMatch(read(f), /[ \t]+$/m, f); });
