"use strict";
const fs = require("node:fs");
const path = require("node:path");
const { loadCaseData } = require("./case");
const { loadPatternData } = require("./pattern");
const { buildPublicStatus } = require("./review-governance");
const BEGIN = "<!-- BEGIN GENERATED CASE COUNTS -->";
const END = "<!-- END GENERATED CASE COUNTS -->";
const files = ["ROADMAP.md", "CASE_SCHEMA.md"];
function snapshot(cases = loadCaseData(), patterns = loadPatternData()) {
  const review = buildPublicStatus().assets;
  const pairs = new Set(cases.pairProvenance.filter(x => ["same_lesion_confirmed", "source_documented_pair"].includes(x.provenance)).map(x => x.caseId));
  const statuses = rows => Object.fromEntries([...new Set(rows.map(x => x.reviewStatus))].sort().map(key => [key, rows.filter(x => x.reviewStatus === key).length]));
  return { reviewUnits: review.length, reviewRequiredUnits: review.filter(x => x.status === "review required").length, cases: cases.cases.length, images: cases.cases.reduce((n,x) => n + x.images.length, 0), pairs: pairs.size, patterns: patterns.patterns.length, caseStatuses: statuses(cases.cases), patternStatuses: statuses(patterns.patterns) };
}
function block(data = snapshot()) {
  const statusText = counts => Object.entries(counts).map(([status,n]) => `${n} ${status === "clinician review required" ? "review_required (clinician review required)" : status}`).join("; ");
  return `${BEGIN}\n### Current case registry — generated\n\n${data.cases} cases, ${data.images} stored case image records, ${data.pairs} true clinical-dermoscopic pairs and ${data.patterns} canonical patterns.\n\nThe separate, multi-asset clinical-governance register contains ${data.reviewUnits} review units; ${data.reviewRequiredUnits} are review required. Its reference-asset decisions do not approve case or pattern teaching.\n\n| Registry measure | Current count |\n| --- | --- |\n| Cases | ${data.cases} |\n| Stored case image records | ${data.images} |\n| Auditable clinical–dermoscopy same-lesion pairs | ${data.pairs} |\n| Canonical patterns derived from cases | ${data.patterns} |\n\nCase review status: ${statusText(data.caseStatuses)}.\n\nPattern review status: ${statusText(data.patternStatuses)}.\n\nGenerated from \`case-data.js\` and \`pattern-data.js\` by \`node scripts/project-docs.js --write\`; check with \`node scripts/project-docs.js --check\`. Historical milestone counts below describe their original batches, not today's totals. Publication and editorial eligibility are not clinical review. Pair counts require explicit same-lesion provenance; clinical photographs do not establish dermoscopic structures.\n${END}`;
}
function update(source, generated = block()) {
  const start = source.indexOf(BEGIN), end = source.indexOf(END);
  if (start >= 0 && end > start) return source.slice(0,start) + generated + source.slice(end + END.length);
  const split = source.indexOf("\n\n", source.indexOf("\n\n") + 2);
  return source.slice(0,split) + "\n\n" + generated + source.slice(split);
}
if (require.main === module) {
  try {
    for (const name of files) {
      const file = path.join(__dirname,"..",name), source = fs.readFileSync(file,"utf8"), next = update(source);
      if (process.argv.includes("--write")) fs.writeFileSync(file,next);
      else if (source !== next) throw new Error(`${name} has stale registry totals; run node scripts/project-docs.js --write`);
    }
    console.log("Generated project counts match current case and pattern registries.");
  } catch(error) { console.error(error.message); process.exitCode = 1; }
}
module.exports = { snapshot, block, update, BEGIN, END };
