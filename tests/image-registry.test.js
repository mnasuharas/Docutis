"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { sync, buildTable, withTable, REGISTRY, TABLE } = require("../scripts/image-registry");
const root = path.join(__dirname, "..");
const registry = JSON.parse(fs.readFileSync(path.join(root, REGISTRY), "utf8"));

test("every image file has exactly one current record and the licence table is built from it", () => {
  assert.deepEqual(sync(root, registry).problems, []);
  assert.equal(new Set(registry.records.map(r => r.assetId)).size, registry.records.length);
  const text = fs.readFileSync(path.join(root, TABLE), "utf8");
  assert.equal(withTable(text, buildTable(registry.records)), text);
});

test("no record has a broken author, a guessed licence version or a merged approval", () => {
  for (const r of registry.records) {
    assert.match(r.author || "", /[\p{L}\d]{2}/u, r.path);
    if (r.license !== "Project-owned") assert.match(r.sourceUrl || "", /^https:\/\//, r.path);
    if (r.license === "CC BY" && !r.licenseVersion) assert.equal(r.commercialLicenseStatus, "version-unclear", r.path);
    assert.deepEqual(Object.keys(r.reviewStatus), ["copyright", "privacy", "clinical"], r.path);
  }
});

test("the public registry gives no single-image privacy assessment", () => {
  for (const r of registry.records) assert.ok(["restricted", "not-applicable"].includes(r.identifiabilityRisk), r.path);
  assert.doesNotMatch(JSON.stringify(registry), /"(privacyNote|identifiability|patientName|privacy_note)"/i);
});

test("a new file gets an empty record and a changed file loses its earlier checks", () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "docutis-registry-"));
  try {
    fs.mkdirSync(path.join(dir, "assets"));
    fs.writeFileSync(path.join(dir, "assets/new.png"), "a");
    const first = sync(dir, { records: [] });
    assert.deepEqual([first.registry.records[0].author, first.registry.records[0].license, first.registry.records[0].permittedUses.length], [null, null, 0]);
    Object.assign(first.registry.records[0], { sourceImageCompared: true, reviewStatus: { copyright: "approved", privacy: "approved", clinical: "approved" } });
    fs.writeFileSync(path.join(dir, "assets/new.png"), "b");
    const second = sync(dir, first.registry).registry.records[0];
    assert.equal(second.sourceImageCompared, false);
    assert.equal(second.reviewStatus.privacy, "pending");
  } finally { fs.rmSync(dir, { recursive: true, force: true }); }
});
