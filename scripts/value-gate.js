"use strict";
const fs = require("node:fs");
const path = require("node:path");
const { loadCaseData, loadDiseaseData } = require("./case");
const { loadPatternData, lesionPole, specialSite } = require("./pattern");
const criteria = new Set(["histopath_confirmed_pair", "teachable_diagnostic_structure", "benign_malignant_contrast", "inflammatory_infectious_contrast", "in_situ_invasive_contrast", "special_site_gap", "needs_review"]);
const paired = row => row && ["same_lesion_confirmed", "source_documented_pair"].includes(row.provenance);
function pole(item, cases, diseases) {
  return cases.teachingDiagnoses.find(x => x.id === item.diseaseId)?.pole || lesionPole(diseases.diseases.find(x => x.id === item.diseaseId));
}
function contrastIds(item, cases, diseases) {
  return cases.comparisons.filter(row => {
    const otherId = row.caseIdA === item.id ? row.caseIdB : row.caseIdB === item.id ? row.caseIdA : null;
    const other = cases.cases.find(x => x.id === otherId);
    if (!other) return false;
    const poles = [pole(item, cases, diseases), pole(other, cases, diseases)];
    return poles.includes("malignant") && poles.some(x => ["benign", "benign-or-inflammatory"].includes(x));
  }).map(x => x.id);
}
// "infectious" or "inflammatory" for a non-tumour diagnosis, otherwise null.
function mimicGroup(item, cases, diseases) {
  if (pole(item, cases, diseases) !== "benign-or-inflammatory") return null;
  const teaching = cases.teachingDiagnoses.find(x => x.id === item.diseaseId);
  if (teaching) return teaching.mimicGroup;
  return diseases.diseases.find(x => x.id === item.diseaseId).category === "infectious-infestation" ? "infectious" : "inflammatory";
}
function mimicContrastIds(item, cases, diseases) {
  const own = mimicGroup(item, cases, diseases);
  if (!own) return [];
  return cases.comparisons.filter(row => {
    const otherId = row.caseIdA === item.id ? row.caseIdB : row.caseIdB === item.id ? row.caseIdA : null;
    const other = cases.cases.find(x => x.id === otherId);
    const group = other && mimicGroup(other, cases, diseases);
    return Boolean(group) && group !== own;
  }).map(x => x.id);
}
// "in_situ" or "invasive" when the recorded melanoma label states it, otherwise null.
function melanomaExtent(item) {
  if (/\bmelanoma in situ\b/i.test(item.diagnosisLabel)) return "in_situ";
  return /^invasive melanoma\b/i.test(item.diagnosisLabel) ? "invasive" : null;
}
function extentContrastIds(item, cases) {
  const own = melanomaExtent(item);
  if (!own || item.diagnosticGroundTruth.confirmationMethod !== "histopathology") return [];
  return cases.comparisons.filter(row => {
    const otherId = row.caseIdA === item.id ? row.caseIdB : row.caseIdB === item.id ? row.caseIdA : null;
    const other = cases.cases.find(x => x.id === otherId);
    const extent = other && other.diagnosticGroundTruth.confirmationMethod === "histopathology" && melanomaExtent(other);
    return Boolean(extent) && extent !== own;
  }).map(x => x.id);
}
function structures(item, library) {
  const result = [];
  for (const feature of item.patterns || []) {
    if (!["clearly_visible", "probably"].includes(feature.certainty)) continue;
    const canonicalId = library.links.find(x => x.casePatternId === feature.id)?.canonicalId;
    const pattern = library.patterns.find(x => x.id === canonicalId);
    if (!pattern || pattern.educationalRole !== "diagnostic_structure") continue;
    // Do not assign a multi-image observation to an invented frame or ROI.
    const images = item.images.filter(x => pattern.modality === "both" ? ["clinical", "dermoscopy"].includes(x.type) : x.type === (pattern.modality === "dermoscopic" ? "dermoscopy" : "clinical"));
    if (images.length !== 1) continue;
    result.push({ canonicalId, casePatternId: feature.id, imageId: images[0].id });
  }
  for (const feature of item.dermoscopicFeatures || []) {
    const canonicalId = library.dermoscopicTokenLinks[feature.token];
    const pattern = library.patterns.find(x => x.id === canonicalId);
    const images = item.images.filter(x => x.type === "dermoscopy");
    if (pattern?.educationalRole === "diagnostic_structure" && images.length === 1) result.push({ canonicalId, token: feature.token, imageId: images[0].id });
  }
  return result;
}
function initialGate(item, cases, library, diseases) {
  const accepted = [], reasons = [], refs = structures(item, library);
  const pair = cases.pairProvenance.find(x => x.caseId === item.id);
  if (item.diagnosticGroundTruth.confirmationMethod === "histopathology" && paired(pair)) {
    accepted.push("histopath_confirmed_pair");
    reasons.push(`Existing ${pair.provenance} registry and ${item.diagnosticGroundTruth.histopathologySource || "source-reported"} histopathology confirmation; no slide or report is newly inferred.`);
  }
  if (refs.some(ref => item.images.find(x => x.id === ref.imageId)?.type === "dermoscopy")) {
    accepted.push("teachable_diagnostic_structure");
    reasons.push("Existing positive case-pattern/token observations map to diagnostic structures on a stored dermoscopic image, not its caption.");
  }
  const comparisons = contrastIds(item, cases, diseases);
  if (comparisons.length) { accepted.push("benign_malignant_contrast"); reasons.push(`Existing opposite-pole comparison: ${comparisons.join(", ")}.`); }
  const mimics = mimicContrastIds(item, cases, diseases);
  if (mimics.length) { accepted.push("inflammatory_infectious_contrast"); reasons.push(`Existing infection versus inflammation comparison: ${mimics.join(", ")}.`); }
  const extents = extentContrastIds(item, cases);
  if (extents.length) { accepted.push("in_situ_invasive_contrast"); reasons.push(`Existing in situ versus invasive melanoma comparison: ${extents.join(", ")}.`); }
  const site = specialSite(item.patientContext.anatomicalSite);
  if (["acral", "nail", "face"].includes(site)) {
    accepted.push("special_site_gap"); reasons.push(`Explicit ${site} site in patientContext. ${item.images.some(x => x.type === "dermoscopy") ? "Dermoscopy is stored separately." : "Clinical morphology only; no dermoscopic inference."}`);
  }
  const rich = (item.patterns || []).length > 0 || item.dermoscopicFeatures.length > 0;
  if (!accepted.length || (rich && !refs.length)) return { criteria: ["needs_review"], justification: rich ? "Existing pattern labels lack an unambiguous positive diagnostic-structure reference to a stored image; captions and generic morphology are insufficient to establish this gate." : "No documented histopathology-confirmed same-lesion pair, linked benign/malignant comparison, explicit acral/nail/facial gap, or structured diagnostic observation establishes a gate from existing records." };
  return { criteria: accepted, justification: reasons.join(" "), diagnosticStructures: refs, comparisonIds: [...comparisons, ...mimics, ...extents] };
}
function validateValueGates(cases = loadCaseData(), library = loadPatternData(), diseases = loadDiseaseData()) {
  for (const item of cases.cases) {
    const gate = item.valueGate;
    const fail = text => { throw new Error(`${item.id}: valueGate ${text}`); };
    if (!gate || !Array.isArray(gate.criteria) || !gate.criteria.length) fail("is required");
    if (new Set(gate.criteria).size !== gate.criteria.length || gate.criteria.some(x => !criteria.has(x))) fail("has unsupported/duplicate criteria");
    if (typeof gate.justification !== "string" || gate.justification.trim().length < 20) fail("needs a substantive justification");
    if (gate.criteria.includes("needs_review")) {
      if (gate.criteria.length !== 1 || (gate.diagnosticStructures || []).length || (gate.comparisonIds || []).length) fail("needs_review cannot assert a passed criterion");
      continue;
    }
    const supports = initialGate(item, cases, library, diseases);
    for (const criterion of gate.criteria) if (!supports.criteria.includes(criterion)) fail(`criterion ${criterion} is not supported by existing structured evidence`);
    const refs = gate.diagnosticStructures || [];
    if (((item.patterns || []).length || item.dermoscopicFeatures.length) && !refs.length) fail("pattern-rich case needs an image-supported diagnostic structure");
    const allowed = structures(item, library).map(ref => JSON.stringify(ref));
    for (const ref of refs) if (!allowed.includes(JSON.stringify(ref))) fail("structure must resolve to an existing positive observation, canonical diagnostic structure and modality-compatible image; no caption-only evidence");
    if (gate.criteria.includes("teachable_diagnostic_structure") && !refs.some(ref => item.images.find(x => x.id === ref.imageId)?.type === "dermoscopy")) fail("teachable dermoscopic structure requires a dermoscopic image");
    if (gate.criteria.includes("benign_malignant_contrast")) {
      if (!Array.isArray(gate.comparisonIds) || !gate.comparisonIds.length || gate.comparisonIds.some(id => !contrastIds(item, cases, diseases).includes(id))) fail("comparison must link existing opposite-pole cases");
    }
    if (gate.criteria.includes("inflammatory_infectious_contrast")) {
      if (!Array.isArray(gate.comparisonIds) || !gate.comparisonIds.length || gate.comparisonIds.some(id => !mimicContrastIds(item, cases, diseases).includes(id))) fail("comparison must link an existing infectious and an existing inflammatory case");
    }
    if (gate.criteria.includes("in_situ_invasive_contrast")) {
      if (!Array.isArray(gate.comparisonIds) || !gate.comparisonIds.length || gate.comparisonIds.some(id => !extentContrastIds(item, cases).includes(id))) fail("comparison must link a tissue-confirmed in situ and a tissue-confirmed invasive melanoma");
    }
  }
  return true;
}
function audit(cases = loadCaseData()) {
  const pending = cases.cases.filter(x => x.valueGate.criteria.includes("needs_review"));
  const recent = cases.cases.filter(x => /2026120[23]/.test(x.id));
  const escape = value => String(value).replace(/\|/g, "\\|").replace(/\n/g, " ");
  return `# Value gate audit\n\nGenerated by \`node scripts/value-gate.js --write\`. Editorial eligibility is not clinical approval. All ${cases.cases.length} cases remain clinician review required. No cases were removed.\n\n${cases.cases.length - pending.length} have a structurally supported criterion; ${pending.length} need the owner's review. The Dec 2–3 ID batches contain ${recent.length} cases, of which ${recent.filter(x => x.valueGate.criteria.includes("needs_review")).length} need review. Dates refer to ID batches, not inferred acquisition dates.\n\nDataset metadata reporting histopathology stays dataset metadata: no pathology report, slide, subtype or stronger confirmation was added. A clinical image never proves a dermoscopic pattern. Positive structure references come only from existing case patterns/tokens; image captions cannot create observations. A multi-image observation is left unassigned when its frame is ambiguous.\n\n## Cases needing a decision\n\n| Case | Recorded diagnosis | Reason |\n| --- | --- | --- |\n${pending.map(x => `| ${x.id} | ${escape(x.diagnosisLabel)} | ${escape(x.valueGate.justification)} |`).join("\n")}\n\n## Full gate inventory\n\n| Case | Criteria | Existing evidence / limitation |\n| --- | --- | --- |\n${cases.cases.map(x => `| ${x.id} | ${x.valueGate.criteria.join(", ")} | ${escape(x.valueGate.justification)} |`).join("\n")}\n\nOwner decision: retain, strengthen with auditable evidence, or remove each needs_review case in later work. Passing this editorial gate does not promote clinical review status.\n`;
}
if (require.main === module) {
  try {
    validateValueGates();
    const file = path.join(__dirname, "..", "docs", "VALUE_GATE_AUDIT.md");
    if (process.argv.includes("--write")) { fs.mkdirSync(path.dirname(file), { recursive: true }); fs.writeFileSync(file, audit()); }
    else if (!fs.existsSync(file) || fs.readFileSync(file, "utf8") !== audit()) throw new Error("VALUE_GATE_AUDIT.md is stale; run node scripts/value-gate.js --write");
    console.log("Value gates and audit are valid; no clinical verification is upgraded.");
  } catch (error) { console.error(error.message); process.exitCode = 1; }
}
module.exports = { criteria, initialGate, structures, validateValueGates, audit };
