"use strict";
// Splits the case registry for the case screens. case-data.js and case-batches.js stay the only place where cases are edited;
// this script derives case-index.js (what the case list, its filters and the practice set-up need) and case-chunks/<track>.js
// (the full, unchanged records, downloaded when a case opens).
//   node scripts/case-chunks.js --write    regenerate the files
//   node scripts/case-chunks.js --check    fail when they are stale
const fs = require("node:fs");
const path = require("node:path");
const { loadCaseData } = require("./case");
const { buildContext } = require("./training");

const root = path.join(__dirname, "..");
const HEADER = "/* Generated from case-data.js and case-batches.js by scripts/case-chunks.js --write. Do not edit by hand. */\n";
// Early cases are grouped by project goal; every later batch, named by letter and date in its case IDs, is a track of its own.
const GOAL_TRACKS = [["goal-21-24", 21, 24], ["goal-29-33", 29, 33]];

function trackOf(id) {
  const batch = id.match(/^case-([a-z]\d{8})-/);
  if (batch) return batch[1];
  const goal = id.match(/^case-g(\d{2})-/);
  if (!goal) return "pilot";
  const number = Number(goal[1]);
  const range = GOAL_TRACKS.find(([, from, to]) => number >= from && number <= to);
  return range ? range[0] : `goal-${goal[1]}`;
}

function indexEntry(item, status) {
  return {
    id: item.id, chunk: trackOf(item.id), title: item.title, diseaseId: item.diseaseId, category: item.category,
    caseType: item.caseType, educationalLevel: item.educationalLevel,
    patientContext: { anatomicalSite: item.patientContext.anatomicalSite },
    images: item.images.map(({ type, src, dimensions }) => ({ type, src, ...(dimensions ? { dimensions: { width: dimensions.width, height: dimensions.height } } : {}) })),
    patterns: (item.patterns || []).map(({ id, label, certainty, weight }) => ({ id, label, certainty, weight })),
    dermoscopicFeatures: (item.dermoscopicFeatures || []).map(({ token }) => ({ token })),
    ...(item.academy ? { academy: { teachingType: item.academy.teachingType } } : {}),
    ...(item.scoredExercise === false ? { scoredExercise: false } : {}),
    compareWith: item.compareWith || [], reviewStatus: item.reviewStatus, training: status
  };
}

function buildFiles() {
  const { cases, ...registry } = loadCaseData();
  const eligibility = buildContext().eligibility;
  const files = new Map();
  const rows = list => list.map(item => JSON.stringify(item)).join(",\n");
  files.set("case-index.js", `${HEADER}window.DOCUTIS_CASE_INDEX = Object.assign(${JSON.stringify(registry)}, { cases: [\n${rows(cases.map(item => indexEntry(item, eligibility.get(item.id).status)))}\n] });\n`);
  const tracks = new Map();
  for (const item of cases) {
    const track = trackOf(item.id);
    if (!tracks.has(track)) tracks.set(track, []);
    tracks.get(track).push(item);
  }
  for (const [track, list] of tracks) {
    files.set(`case-chunks/${track}.js`, `${HEADER}window.DOCUTIS_CASE_DETAILS = window.DOCUTIS_CASE_DETAILS || {};\nfor (const item of [\n${rows(list)}\n]) window.DOCUTIS_CASE_DETAILS[item.id] = item;\n`);
  }
  return files;
}

function storedChunks() {
  const folder = path.join(root, "case-chunks");
  return fs.existsSync(folder) ? fs.readdirSync(folder).map(name => `case-chunks/${name}`) : [];
}

function staleFiles(files = buildFiles()) {
  const read = name => fs.existsSync(path.join(root, name)) ? fs.readFileSync(path.join(root, name), "utf8").replaceAll("\r\n", "\n") : null;
  return [...[...files].filter(([name, text]) => read(name) !== text).map(([name]) => name), ...storedChunks().filter(name => !files.has(name))];
}

function main(args = process.argv.slice(2)) {
  const files = buildFiles();
  if (args.includes("--write")) {
    fs.mkdirSync(path.join(root, "case-chunks"), { recursive: true });
    storedChunks().filter(name => !files.has(name)).forEach(name => fs.unlinkSync(path.join(root, name)));
    for (const [name, text] of files) fs.writeFileSync(path.join(root, name), text);
  }
  const stale = staleFiles(files);
  if (stale.length) throw new Error(`Stale case files: ${stale.join(", ")}. Run node scripts/case-chunks.js --write and name each chunk in index.html.`);
  console.log(`Case index and ${files.size - 1} case chunks match the registry.`);
}

module.exports = { trackOf, buildFiles, staleFiles, main };
if (require.main === module) {
  try { main(); } catch (error) { console.error(error.message); process.exitCode = 1; }
}
