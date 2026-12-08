"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const root = path.join(__dirname, "..");

// Only these 3 unresolved pink cases remain NC pending owner decision (no clean CC BY/CC0 paired replacement without identifiable face/tattoo found).
const DOCUMENTED_UNRESOLVED_NC_PINK = new Set([
  "assets/media/pink/pink-02-clinical.jpg",
  "assets/media/pink/pink-02-dermoscopy.jpg",
  "assets/media/pink/pink-07-clinical.jpg",
  "assets/media/pink/pink-07-dermoscopy.jpg",
  "assets/media/pink/pink-08-clinical.jpg",
  "assets/media/pink/pink-08-dermoscopy.jpg"
]);

test("early-clue-data.js and early-clue-records.json contain zero NC/ND licenses and full attribution fields", () => {
  const records = JSON.parse(fs.readFileSync(path.join(root, "early-clue-records.json"), "utf8"));
  for (const r of records) {
    assert.ok(r.src && r.author && r.license && r.licenseUrl && r.sourceImageUrl, `missing attribution on ${r.id}`);
    assert.doesNotMatch(r.license, /NC|ND/i, `NC/ND license found in early-clue-records.json: ${r.id} (${r.license})`);
    assert.doesNotMatch(r.licenseUrl, /by-nc|by-nd/i, `NC/ND licenseUrl found: ${r.id}`);
    assert.ok(fs.existsSync(path.join(root, r.src)), `missing file ${r.src}`);
  }
  const src = fs.readFileSync(path.join(root, "early-clue-data.js"), "utf8");
  assert.doesNotMatch(src, /CC BY-NC|by-nc|CC BY-ND|by-nd/i, "early-clue-data.js must contain no NC/ND licenses");
});

test("pink-media.js contains no NC/ND licenses outside the documented unresolved set and keeps full attribution", () => {
  const ctx = { window: {} };
  vm.runInNewContext(fs.readFileSync(path.join(root, "pink-media.js"), "utf8"), ctx);
  const assets = ctx.window.DOCUTIS_PINK_MEDIA;
  assert.ok(Array.isArray(assets) && assets.length === 16);

  const remainingNc = new Set();
  for (const a of assets) {
    assert.ok(a.src && a.credit && a.license && a.licenseUrl && a.sourceUrl, `missing attribution on ${a.src}`);
    assert.ok(fs.existsSync(path.join(root, a.src)), `missing file ${a.src}`);
    assert.doesNotMatch(a.license, /ND/i, `ND license prohibited on ${a.src}`);
    if (/NC/i.test(a.license) || /by-nc/i.test(a.licenseUrl)) {
      remainingNc.add(a.src);
    }
  }
  assert.deepEqual(
    [...remainingNc].sort(),
    [...DOCUMENTED_UNRESOLVED_NC_PINK].sort(),
    "remaining NC pink assets must exactly match the documented unresolved list"
  );
});
