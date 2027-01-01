"use strict";
/* Checks image-registry.json against the files and against what the app shows.
   node scripts/image-licence-check.js                    exit 1 when there is a problem that is not in the baseline
   node scripts/image-licence-check.js --report           list every problem, also the known ones; always exit 0
   node scripts/image-licence-check.js --prune-baseline   remove solved problems from the baseline; never adds one
   The baseline holds problems that existed when the check was introduced. An entry counts only for the same file content. */
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const { sync, REGISTRY } = require("./image-registry");

const BASELINE = "image-licence-baseline.json";
const ACCEPTED = new Set(["CC0 1.0", "Public domain", "CC BY 4.0", "CC BY-SA 4.0", "Project-owned"]);
const OLDER = new Set(["CC BY 2.0", "CC BY 2.5", "CC BY 3.0", "CC BY-SA 2.0", "CC BY-SA 2.5", "CC BY-SA 3.0"]);
const USES = new Set(["free-academy", "paid-academy", "premium-library", "mobile-app", "paid-pdf", "social-media", "advertising",
  "presentation", "commercial-course", "ai-training", "ai-validation", "segmentation-dataset", "third-party-licensing"]);
// What the public site does today. Add "paid-academy" here on the day a paid area opens.
const CURRENT_USES = ["free-academy"];
const DATA_FILES = ["media-data.js", "mimic-data.js", "early-clue-data.js", "contrast-lab-media.js", "pink-media.js", "insitu-images.js",
  "insitu-clue-media.js", "pattern-context-data.js", "source-study-data.js", "nail-data.js", "hair-data.js", "hairnail-case-data.js", "biopsy-data.js", "vergleich-media.js"];
const MESSAGES = {
  NO_RECORD: "file without a registry record, or the file changed after its record was written",
  NO_LICENCE: "no licence recorded",
  NC_OR_ND: "the licence forbids commercial use or changes",
  LICENCE_NOT_ACCEPTED: "the licence is not on the accepted list",
  LICENCE_VERSION_MISSING: "the source gives no licence version",
  LICENCE_LINK_WRONG: "the licence link does not belong to the licence",
  LICENCE_CONFLICT: "different licences are recorded for this image",
  NO_SOURCE: "no source link",
  NO_AUTHOR: "author missing or unusable",
  NO_ATTRIBUTION: "credit text missing",
  NO_CHANGE_NOTE: "changes not recorded",
  NO_SHAREALIKE_NOTE: "adapted CC BY-SA image without its licence notice",
  PRIVACY_OPEN: "no privacy decision by a person",
  COMMERCIAL_USE_UNVERIFIED: "a paid use is permitted, but licence or privacy is still open",
  USE_NOT_PERMITTED: "the image is shown, but its record does not permit this use",
  UNKNOWN_USE: "permittedUses contains an unknown value",
  DUPLICATE: "the same file is stored more than once",
  HIDDEN_COPY: "an exact copy of a hidden file is outside quarantine",
  DUPLICATE_MISMATCH: "identical files with a different licence or source"
};
const blank = value => !/[\p{L}\d]{2}/u.test(String(value ?? ""));
const nameOf = r => [r.license, r.licenseVersion].filter(Boolean).join(" ");
const plain = label => String(label || "").replace(/^CC[- ]?0(?: 1\.0)?$/, "CC0 1.0");

function matchesLicence(value, link) {
  try {
    const url = new URL(value);
    return url.origin === "https://creativecommons.org" &&
      url.hostname + url.pathname.replace(/\/$/, "") === link;
  } catch {
    return false;
  }
}

/* Licence labels as the app shows them: Map(path -> Set(label)). */
function appLicences(root) {
  const context = { console, URL };
  context.window = context.self = context.globalThis = context;
  context.document = { documentElement: { lang: "en" }, addEventListener() {}, querySelector: () => null, getElementById: () => null };
  context.localStorage = { getItem: () => null, setItem() {} };
  vm.createContext(context);
  const { loadCaseData } = require(path.join(root, "scripts/case.js"));
  context.DOCUTIS_CASES = loadCaseData();
  for (const file of DATA_FILES) vm.runInContext(fs.readFileSync(path.join(root, file), "utf8"), context, { filename: file });
  const found = new Map();
  const visit = (value, inherited, depth) => {
    if (!value || typeof value !== "object" || depth > 12) return;
    const own = typeof value.license === "string" ? value.license : value.license?.name || inherited;
    const file = value.src || value.file;
    if (typeof file === "string" && file.startsWith("assets/") && own) {
      if (!found.has(file)) found.set(file, new Set());
      found.get(file).add(plain(own));
    }
    for (const key of Object.keys(value)) visit(value[key], own, depth + 1);
  };
  for (const key of Object.keys(context)) if (key.startsWith("DOCUTIS_")) visit(context[key], "", 0);
  return found;
}

function hiddenImages(root) {
  const file = path.join(root, "image-quarantine.js");
  if (!fs.existsSync(file)) return new Set();
  const window = {};
  vm.runInNewContext(fs.readFileSync(file, "utf8"), { window });
  return new Set(window.DOCUTIS_QUARANTINE.list.hidden);
}

function inspect({ registry, unsynced = [], shown = new Map(), hidden = new Set() }) {
  const problems = [];
  const sameHash = new Map();
  for (const file of unsynced) problems.push({ code: "NO_RECORD", path: file, sha: "" });
  for (const r of registry.records) {
    const add = code => problems.push({ code, path: r.path, sha: r.SHA256.slice(0, 12) });
    const licence = nameOf(r);
    const own = r.license === "Project-owned";
    if (r.commercialLicenseStatus === "conflict") add("LICENCE_CONFLICT");
    else if (blank(r.license)) add("NO_LICENCE");
    else if (/-N[CD]\b/i.test(licence)) add("NC_OR_ND");
    else if (/^CC BY(-SA)?$/.test(licence)) add("LICENCE_VERSION_MISSING");
    else if (!ACCEPTED.has(licence) && !OLDER.has(licence)) add("LICENCE_NOT_ACCEPTED");
    else {
      const labels = new Set([...(shown.get(r.path) || []), ...(r.otherLicenseLabels || []).map(plain)]);
      if ([...labels].some(label => label !== licence)) add("LICENCE_CONFLICT");
    }
    const code = /^CC (BY(?:-SA)?) (\d\.\d)$/.exec(licence);
    const link = code ? `creativecommons.org/licenses/${code[1].toLowerCase()}/${code[2]}` : licence === "CC0 1.0" ? "creativecommons.org/publicdomain/zero/1.0" : "";
    if (link && !matchesLicence(r.licenseUrl, link)) add("LICENCE_LINK_WRONG");
    if (!own && !/^https:\/\//.test(r.sourceUrl || "")) add("NO_SOURCE");
    if (blank(r.author)) add("NO_AUTHOR");
    if (blank(r.attributionText)) add("NO_ATTRIBUTION");
    if (blank(r.modifications)) add("NO_CHANGE_NOTE");
    if (/^CC BY-SA/.test(licence) && !/^none/i.test(r.modifications || "") && blank(r.shareAlikeNotice)) add("NO_SHAREALIKE_NOTE");
    const privacy = r.privacyReviewStatus === r.reviewStatus.privacy ? r.privacyReviewStatus : "pending";
    if (!own && privacy !== "approved") add("PRIVACY_OPEN");
    if (r.permittedUses.some(use => !USES.has(use))) add("UNKNOWN_USE");
    const licenceOpen = !["allowed", "own-work"].includes(r.commercialLicenseStatus) || r.reviewStatus.copyright === "open";
    if (r.permittedUses.some(use => use !== "free-academy") && (licenceOpen || (!own && privacy !== "approved"))) add("COMMERCIAL_USE_UNVERIFIED");
    if (r.modules.length && !hidden.has(r.path) && CURRENT_USES.some(use => !r.permittedUses.includes(use))) add("USE_NOT_PERMITTED");
    sameHash.set(r.SHA256, [...(sameHash.get(r.SHA256) || []), r]);
  }
  for (const group of sameHash.values()) if (group.length > 1) {
    if (group.some(r => hidden.has(r.path))) {
      for (const r of group) if (!hidden.has(r.path)) {
        problems.push({ code: "HIDDEN_COPY", path: r.path, sha: r.SHA256.slice(0, 12) });
      }
    }
    const differs = new Set(group.map(r => `${nameOf(r)}|${r.sourceUrl}`)).size > 1;
    for (const r of group) problems.push({ code: differs ? "DUPLICATE_MISMATCH" : "DUPLICATE", path: r.path, sha: r.SHA256.slice(0, 12) });
  }
  return problems;
}

/* baseline.known = { CODE: { path: first 12 characters of the SHA-256 } } */
const isKnown = (baseline, p) => Boolean(p.sha) && baseline.known[p.code]?.[p.path] === p.sha;

function check(root = path.join(__dirname, "..")) {
  const registry = JSON.parse(fs.readFileSync(path.join(root, REGISTRY), "utf8"));
  const unsynced = sync(root, registry).problems.map(text => text.split(": ")[0]);
  return inspect({ registry, unsynced, shown: appLicences(root), hidden: hiddenImages(root) });
}

function main(argv, root = path.join(__dirname, "..")) {
  const file = path.join(root, BASELINE);
  const baseline = JSON.parse(fs.readFileSync(file, "utf8"));
  const problems = check(root);
  const fresh = problems.filter(p => !isKnown(baseline, p));
  const size = Object.values(baseline.known).reduce((sum, paths) => sum + Object.keys(paths).length, 0);
  const solved = size - (problems.length - fresh.length);
  if (argv.includes("--prune-baseline")) {
    const known = {};
    for (const p of problems) if (isKnown(baseline, p)) (known[p.code] ??= {})[p.path] = p.sha;
    fs.writeFileSync(file, JSON.stringify({ ...baseline, known }, null, 1) + "\n");
    console.log(`${solved} solved problems removed from ${BASELINE}.`);
    return 0;
  }
  const listed = argv.includes("--report") ? problems : fresh;
  for (const p of listed) console.log(`${isKnown(baseline, p) ? "known" : "NEW  "} ${p.code} ${p.path}: ${MESSAGES[p.code]}`);
  console.log(`Image licence check: ${fresh.length} new problems, ${problems.length - fresh.length} known, ${solved} solved since the baseline.`);
  return fresh.length && !argv.includes("--report") ? 1 : 0;
}

module.exports = { inspect, isKnown, check, main, MESSAGES, BASELINE };
if (require.main === module) process.exitCode = main(process.argv.slice(2));
