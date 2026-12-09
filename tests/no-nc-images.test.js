"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const root = path.join(__dirname, "..");

function assertNoNcNd(license, licenseUrl, label) {
  assert.doesNotMatch(String(license || ""), /NC|ND/i, `NC/ND license prohibited: ${label} (${license})`);
  assert.doesNotMatch(String(licenseUrl || ""), /by-nc|by-nd/i, `NC/ND licenseUrl prohibited: ${label} (${licenseUrl})`);
}

test("early-clue-data.js and early-clue-records.json contain zero NC/ND licenses and full attribution fields", () => {
  const records = JSON.parse(fs.readFileSync(path.join(root, "early-clue-records.json"), "utf8"));
  for (const r of records) {
    assert.ok(r.src && r.author && r.license && r.licenseUrl && r.sourceImageUrl, `missing attribution on ${r.id}`);
    assertNoNcNd(r.license, r.licenseUrl, r.id);
    assert.ok(fs.existsSync(path.join(root, r.src)), `missing file ${r.src}`);
  }
  const src = fs.readFileSync(path.join(root, "early-clue-data.js"), "utf8");
  assert.doesNotMatch(src, /CC BY-NC|by-nc|CC BY-ND|by-nd/i, "early-clue-data.js must contain no NC/ND licenses");
});

test("pink-media.js and pink-media.json contain zero NC/ND licenses and full attribution fields", () => {
  const ctx = { window: {} };
  vm.runInNewContext(fs.readFileSync(path.join(root, "pink-media.js"), "utf8"), ctx);
  const assets = ctx.window.DOCUTIS_PINK_MEDIA;
  assert.ok(Array.isArray(assets) && assets.length === 10);

  for (const a of assets) {
    assert.ok(a.src && a.credit && a.license && a.licenseUrl && a.sourceUrl, `missing attribution on ${a.src}`);
    assert.ok(fs.existsSync(path.join(root, a.src)), `missing file ${a.src}`);
    assertNoNcNd(a.license, a.licenseUrl, a.src);
  }
  const rawJson = fs.readFileSync(path.join(root, "pink-media.json"), "utf8");
  assert.doesNotMatch(rawJson, /CC BY-NC|by-nc|CC BY-ND|by-nd/i, "pink-media.json must contain no NC/ND licenses");
});

test("all other site image datasets (case-data, contrast-lab, nail, hair, biopsy) contain zero NC/ND licenses", () => {
  const contrastRows = JSON.parse(fs.readFileSync(path.join(root, "contrast-lab-media.json"), "utf8"));
  for (const r of contrastRows) {
    assertNoNcNd(r.license, r.licenseUrl, r.src);
  }

  for (const [file, globalName] of [
    ["case-data.js", "DOCUTIS_CASES"],
    ["nail-data.js", "DOCUTIS_NAIL_DATA"],
    ["hair-data.js", "DOCUTIS_HAIR_DATA"],
    ["hairnail-case-data.js", "DOCUTIS_HAIRNAIL_CASES"],
    ["biopsy-data.js", "DOCUTIS_BIOPSY_DATA"]
  ]) {
    const ctx = { window: {} };
    vm.runInNewContext(fs.readFileSync(path.join(root, file), "utf8"), ctx);
    const data = ctx.window[globalName];
    const imgs = [];
    function collect(node) {
      if (!node || typeof node !== "object") return;
      if (Array.isArray(node)) { node.forEach(collect); return; }
      if (node.src && (node.license || node.licenseUrl)) imgs.push(node);
      Object.values(node).forEach(collect);
    }
    collect(data);
    assert.ok(imgs.length > 0, `expected images in ${file}`);
    for (const img of imgs) {
      assertNoNcNd(img.license, img.licenseUrl, `${file}:${img.src}`);
    }
  }
});
