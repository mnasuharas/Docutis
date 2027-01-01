"use strict";
/* Keeps image-registry.json, the files under assets/ and THIRD_PARTY_LICENSES.md in step.
   node scripts/image-registry.js          check only; exit 1 when something differs
   node scripts/image-registry.js --write  add an empty record for each new file, refresh hashes, rebuild the table
   New records stay empty on purpose: author, licence and source must be read from the source page, never derived. */
const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");

const REGISTRY = "image-registry.json";
const TABLE = "THIRD_PARTY_LICENSES.md";
const EXTENSIONS = /\.(jpe?g|png|webp|gif|svg|avif|tiff?|bmp)$/i;
const TABLE_START = "<!-- image-table:start - built by scripts/image-registry.js, do not edit by hand -->";
const TABLE_END = "<!-- image-table:end -->";

const hashOf = file => crypto.createHash("sha256").update(fs.readFileSync(file)).digest("hex");

function imageFiles(root, dir = "assets") {
  return fs.readdirSync(path.join(root, dir), { withFileTypes: true }).flatMap(entry => {
    const name = `${dir}/${entry.name}`;
    return entry.isDirectory() ? imageFiles(root, name) : EXTENSIONS.test(name) ? [name] : [];
  });
}

function emptyRecord(file, sha, assetId) {
  return {
    assetId, path: file, caseId: [], modules: [], title: null, sourceUrl: null, originalImageUrl: null, sourceFigure: null,
    author: null, copyrightHolder: null, license: null, licenseVersion: null, licenseUrl: null, otherLicenseLabels: [],
    attributionText: null, modifications: null, shareAlikeNotice: null, commercialLicenseStatus: "open", consentStatus: "not-checked",
    consentEvidence: null, ethicsWaiverStatus: "not-checked", identifiabilityRisk: "restricted", permittedUses: [], evidenceSupportedUses: [], restrictions: [],
    verificationDate: null, evidenceReference: `register:${assetId}`, sourceImageCompared: false,
    reviewStatus: { copyright: "open", privacy: "pending", clinical: "pending" }, privacyReviewStatus: "pending", SHA256: sha, duplicateGroup: null
  };
}

const cell = value => String(value ?? "").replace(/\|/g, "\\|").replace(/\s+/g, " ").trim();
const licenceName = r => [r.license, r.licenseVersion].filter(Boolean).join(" ") ||
  (r.commercialLicenseStatus === "conflict" ? "Unclear: the source states conflicting licences" : "Not recorded");

function buildTable(records) {
  const rows = records.filter(r => r.license !== "Project-owned" && !/\.svg$/i.test(r.path));
  return [TABLE_START, "", `Total third-party raster media files catalogued: **${rows.length}**.`, "",
    "| File | Module | Author / Attribution | License | Source | Changes |", "| --- | --- | --- | --- | --- | --- |",
    ...rows.map(r => `| \`${r.path}\` | ${cell(r.modules.join(", ")) || "Not displayed"} | ${cell(r.author)} | ${
      r.licenseUrl ? `[${cell(licenceName(r))}](${r.licenseUrl})` : cell(licenceName(r)) + (r.license === "CC BY" ? " (version not stated at the source)" : "")} | ${
      r.sourceUrl ? `[Source](${r.sourceUrl})` : "Not recorded"} | ${(/Changed by Docutis: ([^.]*)/.exec(r.attributionText || "") || [, "none"])[1]} |`),
    "", TABLE_END].join("\n");
}

function withTable(text, table) {
  const start = text.indexOf(TABLE_START);
  const end = text.indexOf(TABLE_END);
  if (start < 0 || end < 0) throw new Error(`${TABLE}: table markers are missing.`);
  return text.slice(0, start) + table + text.slice(end + TABLE_END.length);
}

function serialise(registry) {
  const { records, ...head } = registry;
  const top = Object.entries(head).map(([key, value]) => ` ${JSON.stringify(key)}: ${JSON.stringify(value)},`).join("\n");
  return `{\n${top}\n "records": [\n${records.map(r => "  " + JSON.stringify(r)).join(",\n")}\n ]\n}\n`;
}

function sync(root, registry) {
  // Refuse ambiguous input even in --write mode. A Map alone would discard an attestation.
  const known = new Map();
  const ids = new Set();
  for (const record of registry.records) {
    if (known.has(record.path)) throw new Error(`Duplicate registry path: ${record.path}`);
    if (!record.assetId || ids.has(record.assetId)) throw new Error(`Missing or duplicate assetId: ${record.path}`);
    known.set(record.path, record);
    ids.add(record.assetId);
  }
  const problems = [];
  const files = imageFiles(root).sort();
  let next = Math.max(0, ...registry.records.map(r => Number(/\d+$/.exec(r.assetId)?.[0] || 0))) + 1;
  const records = files.map(file => {
    const sha = hashOf(path.join(root, file));
    const old = known.get(file);
    known.delete(file);
    if (!old) {
      problems.push(`${file}: no record`);
      return emptyRecord(file, sha, `DCA-${String(next++).padStart(4, "0")}`);
    }
    if (old.SHA256 === sha) return old;
    problems.push(`${file}: file changed after its record was written`);
    // The old checks were made on other pixels, so they no longer count.
    return { ...old, SHA256: sha, sourceImageCompared: false, privacyReviewStatus: "pending", reviewStatus: { copyright: "open", privacy: "pending", clinical: "pending" } };
  });
  for (const file of known.keys()) problems.push(`${file}: record without a file`);
  const count = records.reduce((map, r) => map.set(r.SHA256, (map.get(r.SHA256) || 0) + 1), new Map());
  for (const [index, record] of records.entries()) {
    const duplicateGroup = count.get(record.SHA256) > 1 ? `dup-${record.SHA256.slice(0, 8)}` : null;
    if (record.duplicateGroup !== duplicateGroup) {
      problems.push(`${record.path}: stale duplicateGroup`);
      records[index] = { ...record, duplicateGroup };
    }
  }
  return { registry: { ...registry, records }, problems };
}

function main(argv, root = path.join(__dirname, "..")) {
  const registry = JSON.parse(fs.readFileSync(path.join(root, REGISTRY), "utf8"));
  const text = fs.readFileSync(path.join(root, TABLE), "utf8");
  const { registry: synced, problems } = sync(root, registry);
  const table = withTable(text, buildTable(synced.records));
  if (table !== text) problems.push(`${TABLE}: the table does not match ${REGISTRY}`);
  if (argv.includes("--write")) {
    fs.writeFileSync(path.join(root, REGISTRY), serialise(synced));
    fs.writeFileSync(path.join(root, TABLE), table);
    console.log(`${synced.records.length} records written.${problems.length ? "\nUpdated:\n" + problems.join("\n") : ""}`);
    return 0;
  }
  console.log(problems.length ? `${problems.join("\n")}\nRun: node scripts/image-registry.js --write` : `Image registry matches ${synced.records.length} files.`);
  return problems.length ? 1 : 0;
}

module.exports = { imageFiles, sync, buildTable, withTable, serialise, REGISTRY, TABLE };
if (require.main === module) process.exitCode = main(process.argv.slice(2));
