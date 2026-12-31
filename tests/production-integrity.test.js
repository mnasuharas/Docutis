"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { sync } = require("../scripts/image-registry");
const { inspect } = require("../scripts/image-licence-check");
const root = path.resolve(__dirname, "..");
const read = file => fs.readFileSync(path.join(root, file), "utf8");
const { records } = require("../image-registry.json");

test("registry sync refuses ambiguous identities before writing or dropping a record", () => {
  const first = records[0];
  assert.throws(() => sync(root, { records: [first, { ...first, assetId: "other" }] }), /Duplicate registry path/);
  assert.throws(() => sync(root, { records: [first, { ...first, path: "other" }] }), /duplicate assetId/);
});

test("checking stale duplicate metadata reports drift without rewriting input", () => {
  const stale = { ...records[0], duplicateGroup: "obsolete" };
  const result = sync(root, { records: [stale, ...records.slice(1)] });
  assert.deepEqual(result.problems, [stale.path + ": stale duplicateGroup"]);
  assert.equal(stale.duplicateGroup, "obsolete");
  assert.equal(result.registry.records.find(r => r.path === stale.path).duplicateGroup, records[0].duplicateGroup);
});

test("an exact copy outside a hold fails even when the duplicate itself is known", () => {
  const a = records[0], b = { ...a, path: "assets/copy.png" };
  const copies = hidden => inspect({ registry: { records: [a, b] }, hidden: new Set(hidden) })
    .filter(p => p.code === "HIDDEN_COPY").map(p => p.path);
  assert.deepEqual(copies([a.path]), [b.path]);
  assert.deepEqual(copies([a.path, b.path]), []);
  assert.deepEqual(copies([]), []);
});

test("licence links must point to the recorded licence on Creative Commons", () => {
  const record = records.find(r => r.license === "CC BY" && r.licenseVersion === "4.0");
  for (const licenseUrl of ["https://example.org/creativecommons.org/licenses/by/4.0/", "https://creativecommons.org/licenses/by/4.01/"]) {
    assert.ok(inspect({ registry: { records: [{ ...record, licenseUrl }] } }).some(p => p.code === "LICENCE_LINK_WRONG"));
  }
});

test("literal page, stylesheet, manifest and media references resolve on Pages", () => {
  const exclusions = [...read("_config.yml").matchAll(/^  - "([^"]+)"$/gm)].map(m => m[1]);
  const missing = [];
  function check(file, value) {
    if (/^(?:[a-z]+:|\/\/|#)/i.test(value) || value.includes("${")) return;
    const target = decodeURIComponent(value.split(/[?#]/)[0]);
    if (!target) return;
    const local = path.posix.join(path.posix.dirname(file), target);
    if (!fs.existsSync(path.join(root, local)) || exclusions.some(x => local === x || local.startsWith(x + "/"))) {
      missing.push(file + " → " + local);
    }
  }
  for (const file of fs.readdirSync(root).filter(name => /\.(html|css)$/.test(name))) {
    // Retain opening script tags and lazy templates, skip JavaScript calls such as new URL(value).
    const markup = read(file).replace(/(<script\b[^>]*>)[\s\S]*?<\/script>/gi, "$1");
    for (const match of markup.matchAll(/(?:\b(?:src|href)\s*=\s*["']|url\(["']?)([^ "'\r\n)]+)/gi)) check(file, match[1]);
  }
  const manifest = JSON.parse(read("manifest.webmanifest"));
  check("manifest.webmanifest", manifest.start_url);
  for (const entry of manifest.icons) check("manifest.webmanifest", entry.src);
  for (const file of fs.globSync("assets/**/*.md", { cwd: root })) {
    for (const match of read(file).matchAll(/\]\(([^ )\n]+)/g)) check(file, match[1]);
  }
  assert.deepEqual(missing, []);
});

test("literal image paths in application data have a registry entry, including held files", () => {
  const paths = new Set(records.map(r => r.path));
  const missing = [];
  for (const file of fs.globSync(["*.js", "case-chunks/*.js", "diagnosis-pages/*.js", "fach/**/*.mjs"], { cwd: root })) {
    for (const [, asset] of read(file).matchAll(/["'`](assets\/[\w./-]+\.(?:jpe?g|webp|svg|png|gif|avif))(?=["'`?#])/gi)) {
      if (!paths.has(asset)) missing.push(file + " → " + asset);
    }
  }
  assert.deepEqual(missing, []);
});
