"use strict";
// Read-only preflight for a single manually supplied workbench candidate.
// This script never writes, merges, restores, approves or publishes decisions.
const fs = require("node:fs");
const { buildPublicStatus, completeVerdicts } = require("./review-governance");

function validateCandidate(packet) {
  if (Object.keys(packet || {}).sort().join(",") !== "attestationVersion,decisions,reviewers,schemaVersion" ||
      !Array.isArray(packet.reviewers) || packet.reviewers.length !== 1 ||
      !Array.isArray(packet.decisions) || packet.decisions.length !== 1) {
    throw new Error("Expected one public-schema case candidate, not a private history archive.");
  }
  const status = buildPublicStatus(packet);
  const decision = packet.decisions[0];
  const asset = status.assets.find(a => a.assetType === "case" && a.id === decision.assetId);
  if (decision.assetType !== "case" || !asset || asset.currentFingerprint !== decision.contentFingerprint ||
      decision.supersededBy !== null || !decision.reviewedSections.length ||
      !(completeVerdicts.has(decision.verdict) || decision.verdict === "changes_requested")) {
    throw new Error("Not a current case candidate.");
  }
  if (completeVerdicts.has(decision.verdict) && (decision.requiredCorrections.length ||
      asset.awaitingSections.length || asset.evidenceSources.some(url => !decision.evidenceSourcesChecked.includes(url)) ||
      (decision.verdict === "approved_with_minor_corrections" && !decision.reviewerNotes))) {
    throw new Error("Incomplete scope, missing notes or unresolved corrections.");
  }
  return true;
}
module.exports = {validateCandidate};
if (require.main === module) {
  try {
    if (process.argv.length !== 3) throw new Error("Usage: node scripts/validate-local-review.js candidate.json");
    validateCandidate(JSON.parse(fs.readFileSync(process.argv[2], "utf8")));
    console.log("Candidate schema and current case checked. Identity, draft versions and publication require independent human review.");
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
