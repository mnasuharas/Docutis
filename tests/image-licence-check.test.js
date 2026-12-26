"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { inspect, isKnown, check, MESSAGES, BASELINE } = require("../scripts/image-licence-check");

const good = (change = {}) => ({
  path: "assets/a.jpg", SHA256: "a".repeat(64), modules: ["Case Review"], license: "CC BY", licenseVersion: "4.0",
  licenseUrl: "https://creativecommons.org/licenses/by/4.0/", otherLicenseLabels: [], sourceUrl: "https://example.org/1", author: "A. Author",
  attributionText: "A. Author. CC BY 4.0", modifications: "cropped", shareAlikeNotice: null, commercialLicenseStatus: "allowed",
  privacyReviewStatus: "approved", reviewStatus: { copyright: "approved", privacy: "approved", clinical: "approved" },
  permittedUses: ["free-academy", "paid-academy"], ...change
});
const codes = (records, more = {}) => inspect({ registry: { records }, ...more }).map(p => p.code);

test("a complete and approved record passes", () => assert.deepEqual(codes([good()]), []));

for (const [code, change] of Object.entries({
  NO_LICENCE: { license: null, licenseVersion: null },
  NC_OR_ND: { license: "CC BY-NC-SA" },
  LICENCE_NOT_ACCEPTED: { license: "Free for research", licenseVersion: null },
  LICENCE_VERSION_MISSING: { licenseVersion: null, licenseUrl: null },
  LICENCE_LINK_WRONG: { licenseUrl: "https://creativecommons.org/licenses/by-nc/4.0/" },
  LICENCE_CONFLICT: { commercialLicenseStatus: "conflict", permittedUses: ["free-academy"] },
  NO_SOURCE: { sourceUrl: null },
  NO_AUTHOR: { author: "\"" },
  NO_ATTRIBUTION: { attributionText: " " },
  NO_CHANGE_NOTE: { modifications: null },
  PRIVACY_OPEN: { privacyReviewStatus: "pending", permittedUses: ["free-academy"] },
  COMMERCIAL_USE_UNVERIFIED: { reviewStatus: { copyright: "open", privacy: "approved", clinical: "approved" } },
  USE_NOT_PERMITTED: { permittedUses: [] },
  UNKNOWN_USE: { permittedUses: ["free-academy", "everything"] }
})) test(`${code} is found: ${MESSAGES[code]}`, () => assert.deepEqual(codes([good(change)]), [code]));

test("BY-SA without its notice, unregistered files and duplicates are found", () => {
  assert.deepEqual(codes([good({ license: "CC BY-SA", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/" })]), ["NO_SHAREALIKE_NOTE"]);
  assert.deepEqual(codes([good()], { unsynced: ["assets/new.jpg"] }), ["NO_RECORD"]);
  assert.deepEqual(codes([good(), good({ path: "assets/b.jpg" })]), ["DUPLICATE", "DUPLICATE"]);
  assert.deepEqual(codes([good(), good({ path: "assets/b.jpg", sourceUrl: "https://example.org/2" })]), ["DUPLICATE_MISMATCH", "DUPLICATE_MISMATCH"]);
});

test("a licence label in the app that differs from the registry is a conflict", () => {
  assert.deepEqual(codes([good()], { shown: new Map([["assets/a.jpg", new Set(["CC BY-SA 4.0"])]]) }), ["LICENCE_CONFLICT"]);
});

test("an image on hold no longer counts as shown", () => {
  assert.deepEqual(codes([good({ permittedUses: [] })], { hidden: new Set(["assets/a.jpg"]) }), []);
});

test("privacy approval cannot be inferred from the licence, and both privacy fields must agree", () => {
  assert.ok(codes([good({ privacyReviewStatus: "approved", reviewStatus: { copyright: "approved", privacy: "pending", clinical: "approved" } })]).includes("PRIVACY_OPEN"));
});

test("the baseline covers a problem only for the same file content", () => {
  const baseline = { known: { NO_AUTHOR: { "assets/a.jpg": "aaaaaaaaaaaa" } } };
  assert.equal(isKnown(baseline, { code: "NO_AUTHOR", path: "assets/a.jpg", sha: "aaaaaaaaaaaa" }), true);
  assert.equal(isKnown(baseline, { code: "NO_AUTHOR", path: "assets/a.jpg", sha: "bbbbbbbbbbbb" }), false);
  assert.equal(isKnown(baseline, { code: "NO_RECORD", path: "assets/a.jpg", sha: "" }), false);
});

test("the repository has no image problem outside the baseline, and the baseline names no reason or person", () => {
  const baseline = JSON.parse(fs.readFileSync(path.join(__dirname, "..", BASELINE), "utf8"));
  assert.deepEqual(check().filter(p => !isKnown(baseline, p)), []);
  assert.deepEqual(Object.keys(baseline), ["note", "known"]);
  for (const code of Object.keys(baseline.known)) assert.ok(MESSAGES[code], code);
});
