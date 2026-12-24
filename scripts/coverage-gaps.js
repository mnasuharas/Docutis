"use strict";
const fs = require("node:fs");
const path = require("node:path");
const { loadCaseData, loadDiseaseData } = require("./case");
const { lesionPole, specialSite } = require("./pattern");
const file = path.join(__dirname, "..", "docs", "COVERAGE_GAPS.md");
const count = (rows, key) => rows.reduce((result, row) => { const name = key(row); result[name] = (result[name] || 0) + 1; return result; }, {});
const table = (heads, rows) => `| ${heads.join(" | ")} |\n| ${heads.map(() => "---").join(" | ")} |\n` + rows.map(row => `| ${row.map(x => String(x).replace(/\|/g, "\\|").replace(/\n/g, " ")).join(" | ")} |`).join("\n") + "\n";
function build(cases = loadCaseData(), diseases = loadDiseaseData()) {
  const diagnosis = new Map(diseases.diseases.map(x => [x.id, x]));
  const teaching = new Map(cases.teachingDiagnoses.map(x => [x.id, x]));
  const poles = item => teaching.get(item.diseaseId)?.pole || lesionPole(diagnosis.get(item.diseaseId));
  const paired = new Set(cases.pairProvenance.filter(x => ["same_lesion_confirmed", "source_documented_pair"].includes(x.provenance)).map(x => x.caseId));
  const histo = item => item.diagnosticGroundTruth.confirmationMethod === "histopathology";
  const methods = ["histopathology", "source_dataset_diagnosis", "expert_diagnosis", "clinical_diagnosis", "laboratory_test", "other"];
  const siteGroups = ["acral", "nail", "face", "ear", "scalp", "unknown", "not-special"];
  const site = item => specialSite(item.patientContext.anatomicalSite);
  const mimics = {
    inflammatory: cases.cases.filter(x => diagnosis.get(x.diseaseId)?.category === "inflammatory-eczematous" || teaching.get(x.diseaseId)?.mimicGroup === "inflammatory" || x.diseaseId === "lichen-planus-like-keratosis"),
    infectious: cases.cases.filter(x => diagnosis.get(x.diseaseId)?.category === "infectious-infestation" || teaching.get(x.diseaseId)?.mimicGroup === "infectious")
  };
  const byDiagnosis = count(cases.cases, x => x.diseaseId);
  const byPole = count(cases.cases, poles);
  const bySite = count(cases.cases, site);
  const byVerification = count(cases.cases, x => x.diagnosticGroundTruth.confirmationMethod);
  const equivocal = cases.pairProvenance.filter(x => x.informationGain === "dermoscopy_remains_equivocal");
  return { cases, diseases, diagnosis, teaching, poles, paired, histo, methods, siteGroups, site, mimics, byDiagnosis, byPole, bySite, byVerification, equivocal };
}
function report(cases = loadCaseData(), diseases = loadDiseaseData()) {
  const d = build(cases, diseases);
  const name = id => d.teaching.get(id)?.name || d.diagnosis.get(id)?.name || id;
  const diagnosisRows = Object.entries(d.byDiagnosis).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], "en")).map(([id, n]) => {
    const group = cases.cases.filter(x => x.diseaseId === id);
    return [name(id), id, n, d.poles(group[0]), group.filter(x => d.paired.has(x.id)).length, group.filter(d.histo).length];
  });
  const specialRows = d.siteGroups.map(site => {
    const group = cases.cases.filter(x => d.site(x) === site);
    return [site, group.length, group.filter(x => x.images.some(i => i.type === "dermoscopy")).length, group.filter(x => d.paired.has(x.id)).length, group.filter(d.histo).length];
  });
  const few = Object.entries(d.byDiagnosis).filter(([,n]) => n <= 2).sort((a,b) => a[1] - b[1] || a[0].localeCompare(b[0], "en"));
  const zero = diseases.diseases.filter(x => !d.byDiagnosis[x.id]);
  const melanomaIds = new Set(["cutaneous-melanoma", "acral-melanoma", "lentigo-maligna", "lentigo-maligna-melanoma", "nodular-melanoma"]);
  const melanoma = cases.cases.filter(x => melanomaIds.has(x.diseaseId));
  let out = `# Coverage gaps\n\nGenerated from current registries by \`node scripts/coverage-gaps.js --write\`. Check with \`node scripts/coverage-gaps.js --check\`. No cases or observations are added by this report.\n\n## Scope and counting rules\n\n${cases.cases.length} cases; ${cases.cases.flatMap(x => x.images).length} stored case images; ${d.paired.size} auditable same-lesion clinical–dermoscopy pairs; ${cases.comparisons.length} between-case comparisons. Counts describe this curated library, not disease prevalence, competence or diagnostic performance. All cases remain clinician review required.\n\nDiagnosis counts use diseaseId (not substring matching of source diagnoses). Benign teaching diagnoses retain their recorded pole; other poles come from the existing pattern-library classification. Premalignant, uncertain-classification and unknown are not silently counted as benign. LPLK is separately included in the inflammatory-mimic inventory; infectious mimics use the recorded infectious-infestation category.\n\nSpecial-site groups use the existing explicit-site classifier and are mutually exclusive (nail before acral). “Head and neck” does not establish a facial site. Other or unspecified sites are reported separately. Pairing requires an accepted pairProvenance row; merely having two images is insufficient. Verification is the recorded confirmationMethod: dataset labels are never promoted to histopathology. A histopathology method recorded from dataset metadata still does not imply access to a report or slide.\n\n## Counts per diagnosis\n\n`;
  out += table(["Recorded diagnosis group", "diseaseId", "Cases", "Pole", "Same-lesion pairs", "Recorded histopathology"], diagnosisRows);
  out += "\n## Benign, malignant and other poles\n\n" + table(["Recorded pole", "Cases"], ["malignant", "benign", "benign-or-inflammatory", "premalignant", "uncertain-classification", "unknown"].map(key => [key, d.byPole[key] || 0]));
  out += "\n## Inflammatory and infectious mimics\n\n" + table(["Group", "Cases", "Case IDs"], Object.entries(d.mimics).map(([key,rows]) => [key, rows.length, rows.map(x => x.id).join(", ") || "None"]));
  out += "\n## Special sites\n\n" + table(["Explicit site group", "Cases", "With dermoscopy", "Same-lesion pairs", "Recorded histopathology"], specialRows);
  out += "\n## Verification type\n\n" + table(["Recorded method", "Cases", "Same-lesion pairs"], d.methods.map(key => [key, d.byVerification[key] || 0, cases.cases.filter(x => x.diagnosticGroundTruth.confirmationMethod === key && d.paired.has(x.id)).length]));
  out += "\nHistopathology source detail (when explicitly recorded):\n\n" + table(["Source field", "Cases"], Object.entries(count(cases.cases.filter(d.histo), x => x.diagnosticGroundTruth.histopathologySource || "not separately specified")).sort((a,b) => a[0].localeCompare(b[0],"en")));
  out += `\n## Explicitly equivocal pairs\n\n${d.equivocal.length} pair rows explicitly say \`dermoscopy_remains_equivocal\`. Missing informationGain is not treated as either equivocal or discriminating.\n\n`;
  out += table(["Case", "Provenance", "Recorded limitation"], d.equivocal.map(x => [x.caseId, x.provenance, x.informationGainNote]));
  const noDiscriminator = cases.comparisons.filter(x => !x.discriminator);
  out += `\nSeparately, ${noDiscriminator.length} of ${cases.comparisons.length} between-case comparisons have no recorded single discriminator. This is a documentation limit, not a finding of equivalence or evidence of benignity.\n\n` + table(["Comparison", "Case A", "Case B", "Single discriminator recorded?"], cases.comparisons.map(x => [x.id,x.caseIdA,x.caseIdB,x.discriminator ? "Yes" : "No"]));
  out += `\n## Biggest gaps to consider next\n\n- Inflammatory/infectious mimics: ${d.mimics.inflammatory.length} inflammatory-mimic cases and ${d.mimics.infectious.length} infectious cases; expand source-verified mimics before adding more near-duplicate melanoma images.\n- Balance: ${melanoma.length} melanoma-spectrum cases versus ${d.byPole.benign || 0} explicitly benign teaching cases and ${d.byPole["benign-or-inflammatory"] || 0} benign-or-inflammatory condition cases. This is case-library balance, not a clinical frequency estimate.\n- Special-site depth: acral ${d.bySite.acral || 0}, nail ${d.bySite.nail || 0}, face ${d.bySite.face || 0}; assess independent benign/malignant contrasts at these sites and preserve uncertain or missing site metadata. A source simply saying head/neck cannot fill a facial gap.\n- Underrepresented recorded diagnoses (at most two cases): ${few.map(([id,n]) => `${name(id)} (${n})`).join("; ")}. Additional independent cases may be more useful than repeating a source cohort.\n- Equivocal examples: only ${d.equivocal.length} same-lesion pairs explicitly record that dermoscopy remains equivocal. Seek auditable paired examples whose limitations are documented, without inventing distinguishing findings.\n- Verification depth: ${d.byVerification.clinical_diagnosis || 0} clinical-only labels and ${d.byVerification.source_dataset_diagnosis || 0} dataset-diagnosis labels remain separate from ${d.byVerification.histopathology || 0} recorded histopathology methods. Strengthen provenance only when the source explicitly supports it.\n\nThese are editorial priorities for owner review, not acquisition authorization or an arbitrary priority score. Every proposed addition must meet the value gate, compatible licensing and same-lesion provenance rules and remain review required. No new cases were added.\n\n## Condition records without a case\n\nReference-guide coverage is not case coverage. The following ${zero.length} condition records currently have no case; not every monograph necessarily warrants a dermoscopy case.\n\n`;
  out += table(["Condition", "diseaseId"], zero.map(x => [x.name,x.id]).sort((a,b)=>a[1].localeCompare(b[1],"en")));
  return out;
}
if (require.main === module) {
  try { const content = report(); if (process.argv.includes("--write")) { fs.mkdirSync(path.dirname(file),{recursive:true}); fs.writeFileSync(file,content); } else if (!fs.existsSync(file) || fs.readFileSync(file,"utf8") !== content) throw new Error("COVERAGE_GAPS.md is stale; run node scripts/coverage-gaps.js --write"); console.log("Coverage report matches current data."); }
  catch(error) { console.error(error.message); process.exitCode = 1; }
}
module.exports = { build, report };
