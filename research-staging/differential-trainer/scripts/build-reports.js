#!/usr/bin/env node
/* Writes the inventory, matrix, evidence and review-queue reports from the repository data (READ ONLY). */
"use strict";
const fs = require("fs"), path = require("path"), vm = require("vm");
const here = path.resolve(__dirname, ".."), root = path.resolve(here, "../..");
for (const file of ["data/comparisons.js", "data/cases.js", "data/references.js", "data/evidence.js", "i18n/en.js", "i18n/en-2.js"]) require(path.join(here, file));
const { DDX_COMPARISONS: pairs, DDX_REFERENCES: refs, DDX_CASES: used, DDX_EVIDENCE: EV, DDX_CLAIMS, DDX_REVISIONS, DDX_ANNOTATION_REQUESTS: requests, DDX_I18N: { en } } = globalThis;
const { tier } = require("./build-cases.js"), A = require("./pair-assessment.js");
const { cases, comparisons } = require(path.join(root, "scripts/training.js")).loadAll().caseData;
const byId = new Map(cases.map(item => [item.id, item]));
const cell = text => String(text ?? "").replace(/\|/g, "/").replace(/\s+/g, " ").trim();
const table = (head, rows) => [`| ${head.join(" | ")} |`, `|${head.map(() => "---").join("|")}|`, ...rows.map(row => `| ${row.map(cell).join(" | ")} |`)].join("\n");
const count = (list, key) => { const out = {}; for (const item of list) { const k = key(item); out[k] = (out[k] || 0) + 1; } return Object.entries(out).sort((a, b) => b[1] - a[1]); };
const types = item => [...new Set(item.images.map(image => image.type))].join(" + ");
const TIER = { lesion: "histopathology, this lesion", study: "histopathology, study level", dataset: "histopathology, dataset metadata", unspecified: "histopathology, source not coded", label: "no histopathology" };
const proof = item => { const t = tier(item.diagnosticGroundTruth); return t === "label" ? `${TIER.label} (${item.diagnosticGroundTruth.confirmationMethod.replace(/_/g, " ")})` : TIER[t]; };

/* ---- Records ---- */
const built = new Map(pairs.filter(pair => pair.sourcePair).map(pair => [pair.sourcePair, pair]));
const records = comparisons.map(record => {
  const left = byId.get(record.caseIdA), right = byId.get(record.caseIdB), shared = types(left).split(" + ").filter(type => types(right).split(" + ").includes(type));
  let status, why, modality;
  if (built.has(record.id)) { const pair = built.get(record.id); status = "I"; modality = pair.modality; why = `${pair.id}, ${pair.verdict}. ${en.pairs[pair.id].whySimilar}`; }
  else if (A.deferred(record.id)) { status = "D"; why = A.DEFER; }
  else { if (!A.existing[record.id]) throw new Error(`no assessment for ${record.id}`); [status, why, modality] = A.existing[record.id]; }
  if ((status === "I" || status === "R") && !shared.includes(modality)) throw new Error(`${record.id}: ${modality} is not available on both sides`);
  return { id: record.id, left, right, shared, status, why, modality };
});
for (const id of Object.keys(A.existing)) if (!comparisons.some(record => record.id === id) || built.has(id)) throw new Error(`stale assessment ${id}`);
const added = pairs.filter(pair => !pair.sourcePair);
const n = status => records.filter(record => record.status === status).length;
const totals = { records: records.length, implemented: pairs.length, fromRecords: n("I"), added: added.length, reserve: n("R"), eligible: pairs.length + n("R"), unsuitable: n("U"), deferred: n("D") };

/* ---- Role of every case ---- */
const role = item => {
  const own = pairs.filter(pair => [pair.target, pair.other].includes(item.id)).map(pair => pair.id), rec = records.filter(r => r.left === item || r.right === item);
  if (own.length) return ["implemented", own.join(", ")];
  if (rec.some(r => r.status === "R")) return ["reserve", rec.filter(r => r.status === "R").map(r => r.id).join(", ")];
  if (rec.length) return [rec.every(r => r.status === "D") ? "deferred" : "unsuitable", `see ${rec.map(r => r.id).join(", ")}`];
  const reason = A.uncompared[item.id];
  if (!reason) { missing.push(`${item.id}  ${item.diagnosisLabel}  ${types(item)}  ${proof(item)}`); return ["", ""]; }
  return reason;
};
const missing = [], roles = new Map(cases.map(item => [item.id, role(item)]));
if (missing.length) { console.error(missing.join("\n")); throw new Error(`${missing.length} cases without a reason`); }

/* ---- Other collections ---- */
const load = (file, name, ...before) => { const w = { DOCUTIS_CASES: { cases } }; w.window = w; vm.createContext(w); for (const f of [...before, file]) vm.runInContext(fs.readFileSync(path.join(root, f), "utf8"), w, { filename: f }); return w[name]; };
const isic = load("insitu-images.js", "DOCUTIS_INSITU_IMAGES"), early = load("early-clue-data.js", "DOCUTIS_EARLY_CASES"), media = load("contrast-lab-media.js", "DOCUTIS_CONTRAST_MEDIA"), pink = load("pink-case-data.js", "DOCUTIS_PINK_CASES", "pink-media.js"), hair = load("hairnail-case-data.js", "DOCUTIS_HAIRNAIL_CASES").cases;
const array = value => Array.isArray(value) ? value : Object.values(value);
const labelOf = item => typeof item.diagnosis === "string" ? (item.label && item.label.en) || item.diagnosis : (item.diagnosis && item.diagnosis.en) || (item.diagnosticGroundTruth && item.diagnosticGroundTruth.confirmedDiagnosis) || (item.label && item.label.en) || (item.title && item.title.en) || "no diagnosis stored with the image";
const HEAD = "> DRAFT — CLINICIAN REVIEW REQUIRED\n\n";
const inspected = cases.length + isic.length + early.length + array(media).length + pink.length + hair.length;

const inventory = `# Existing case inventory

${HEAD}Generated by \`scripts/build-reports.js\` from the repository data. Nothing in the source files was changed.

"Inspected" means that every record was read and classified by script. The images of the implemented pairs and of the close candidates were also looked at. Images of the other cases were not all viewed one by one.

## Collections

${table(["Collection", "Entries", "Use"], [
  ["Case registry (`case-data.js`, `case-batches.js`)", cases.length, `${roles.size ? [...roles.values()].filter(r => r[0] === "implemented").length : 0} cases used`],
  ["ISIC training pool (`insitu-images.js`)", isic.length, "Not used. Diagnosis metadata exists, but no written findings per image, so case-specific teaching text would have to be invented."],
  ["Early clue cases (`early-clue-data.js`)", early.length, "Not used. Built for single-image clue training."],
  ["Contrast lab media (`contrast-lab-media.js`)", array(media).length, "Not used. Already paired in Contrast Lab; repeating them would add no new comparison."],
  ["Pink lesion cases (`pink-case-data.js`)", pink.length, "Not used. Already paired in the pink lesion exercises."],
  ["Hair and nail cases (`hairnail-case-data.js`)", hair.length, "Not used. History-based cases without a tumour mimic on both sides."],
  ["**Total**", inspected, ""]])}

The quiz, the biopsy module and the source-study links hold no additional lesion cases for pairing and were not counted.

## Registry in numbers

${table(["Verification", "Cases"], count(cases, proof))}

${table(["Modality", "Cases"], count(cases, types))}

${table(["Image licence", "Images"], count(cases.flatMap(item => item.images), image => image.license))}

${table(["Role in this module", "Cases"], count([...roles.values()], r => r[0]))}

All registry cases have the status "${[...new Set(cases.map(item => item.reviewStatus))].join('", "')}". Cases with a completed clinical review: ${cases.filter(item => item.clinicalReview).length}.

## All registry cases

${table(["Case", "Source diagnosis", "Images", "Verification", "Role", "Pair or record"], cases.map(item => [item.id, item.diagnosisLabel, types(item), proof(item), ...roles.get(item.id)]))}

## ISIC training pool

${table(["Recorded diagnosis", "Images"], count(isic, item => item.diagnosis.en))}

Confirmation type: ${count(isic, item => item.confirmType).map(([k, v]) => `${k} (${v})`).join(", ")}.

## Smaller collections

${table(["Collection", "ID", "Diagnosis or title"], [...early.map(item => ["Early clues", item.id, labelOf(item)]), ...array(media).map(item => ["Contrast lab", item.id, labelOf(item)]), ...pink.map(item => ["Pink lesions", item.id, labelOf(item)]), ...hair.map(item => ["Hair and nail", item.id, labelOf(item)])])}
`;

const name = item => `${item.id} (${item.diagnosisLabel})`;
const word = { I: "implemented", R: "eligible, reserve", U: "unsuitable", D: "deferred" };
const matrix = `# Comparison matrix

${HEAD}Generated by \`scripts/build-reports.js\`. The reasons are editorial judgements in \`scripts/pair-assessment.js\` and need clinical confirmation.

## Method

Not every mathematically possible combination is listed. The matrix covers the ${records.length} comparisons already stored in Docutis, the ${added.length} new pairings built for this module and ${A.considered.length} further pairings that were considered and rejected. Every registry case without a comparison is listed at the end with the reason.

A pair is eligible when all of these hold:

1. The two diagnoses are realistic alternatives to each other.
2. Both sides have an image in the same modality.
3. Image rights and consent basis are recorded and verified.
4. The source records contain findings for both images.
5. Nothing visible outside the lesion gives the answer away.

"Reserve" means that these criteria are met on record level. The wording for such a pair has not been written, and its images still need a close look.

## Result

${table(["Status", "Pairs"], [["Implemented", `${totals.implemented} (${totals.fromRecords} from stored records, ${totals.added} new)`], ["Eligible, reserve", totals.reserve], ["**Eligible in total**", totals.eligible], ["Unsuitable stored records", totals.unsuitable], ["Deferred stored records", totals.deferred], ["Rejected new pairings", A.considered.length]])}

## Implemented pairs

${table(["Pair", "Group", "Target", "Other", "Modality", "Level", "Verdict", "Why comparable"], pairs.map(pair => [pair.id, en.groups[pair.group], name(byId.get(pair.target)), name(byId.get(pair.other)), pair.modality, pair.difficulty, pair.verdict, en.pairs[pair.id].whySimilar]))}

## Assessment of all stored comparisons

${table(["Record", "Case 1", "Case 2", "Shared modality", "Status", "Reason"], records.map(r => [r.id, name(r.left), name(r.right), r.shared.join(" + ") || "none", word[r.status], r.why]))}

## New pairings that were rejected

${table(["Case 1", "Case 2", "Question", "Reason"], A.considered.map(([a, b, question, why]) => [name(byId.get(a)), name(byId.get(b)), question, why]))}

## Cases without any comparison

${table(["Case", "Diagnosis", "Status", "Reason"], cases.filter(item => A.uncompared[item.id]).map(item => [item.id, item.diagnosisLabel, ...A.uncompared[item.id]]))}
`;
fs.writeFileSync(path.join(here, "reports/EXISTING-CASE-INVENTORY.md"), inventory);
fs.writeFileSync(path.join(here, "reports/COMPARISON-MATRIX.md"), matrix);

const cite = id => { const r = refs[id]; return `${r.authors} ${r.title}. *${r.journal}* ${r.year};${r.cite}. ${r.doi ? `[doi:${r.doi}](https://doi.org/${r.doi}), ` : "No DOI in PubMed. "}[PubMed ${r.pmid}](https://pubmed.ncbi.nlm.nih.gov/${r.pmid}/)`; };
const evidence = `# Medical evidence

${HEAD}Generated by \`scripts/build-reports.js\`.

## How evidence is used

- **Case findings** come only from the observations stored in the Docutis case records. They were checked against the images, but not by a clinician.
- **General statements** come from the literature below and appear in a separate section of the interface.
- According to PubMed, all references exist as cited. ${Object.values(EV).filter(x => x.access === "full text").length} of ${Object.keys(EV).length} were read in full text, the others as abstracts. EVIDENCE-AUDIT.md lists what was read and which statement depends on it.
- PubMed lists published corrections for Mun 2013 and Nirenberg 2021. A reviewer should check whether they affect the numbers quoted here.
- A dermoscopic criterion that is known from the literature but not documented for a case is never presented as a finding of that case.

## Statements by comparison

${pairs.map(pair => `### ${pair.id}: ${en.groups[pair.group]}\n\n${en.pairs[pair.id].general}\n\n${pair.refs.map(id => `- ${cite(id)} Read: ${EV[id].access}.`).join("\n")}`).join("\n\n")}

## Diagnostic verification of the cases used

"Dataset metadata" means that the archive states histopathology as the confirmation type. Report and slides are not available to Docutis.

${table(["Case", "Source diagnosis", "Verification", "Licence", "Source"], Object.values(used).map(item => [item.id, item.sourceLabel, proof(byId.get(item.id)), item.image.license, item.image.sourceUrl]))}
`;
const weak = pair => [pair.target, pair.other].filter(id => used[id].verification.tier === "label");
const priority = pair => weak(pair).length ? 1 : pair.verdict === "separable" ? 2 : 3;
const queue = `# Clinician review queue

${HEAD}Generated by \`scripts/build-reports.js\`. No comparison has been reviewed by a clinician. Nothing in this module may be published before that. One approval by a qualified clinician is enough; the reviewer is Dr. Murat Nasuh Aras.

The review itself takes place in \`review.html\`. It shows the images, claims and all three languages, and binds each decision to the content version. This list only suggests an order.

## What to decide for each comparison

1. Can the described findings really be seen in both images?
2. Is the verdict "separable" or "uncertain" justified?
3. Is the best clue in mode B clearly better than the other options?
4. In mode E: does the finding offered in step 4 weigh as described, and is the missing information in step 6 the right one?
5. Are trap, limits and take-home message clinically sound?
6. Are the German and Turkish texts medically correct and natural?

## Order

Priority 1: at least one side has no documented histopathology. Priority 2: the module claims that a finding favours one side. Priority 3: the module teaches uncertainty.

${table(["Priority", "Pair", "Group", "Verdict", "Level", "Clue or claim to confirm", "Graded", "Without histopathology"], pairs.slice().sort((a, b) => priority(a) - priority(b)).map(pair => [priority(pair), pair.id, en.groups[pair.group], pair.verdict, pair.difficulty, en.pairs[pair.id].clue || en.pairs[pair.id].uncertainty, pair.scored ? "yes" : "no", weak(pair).join(", ") || "none"]))}

## Specific questions

${table(["Topic", "Question"], [
  ["ddx-006", "Do the dark clusters of the BCC qualify as ovoid nests? The record does not say so, and the module does not either."],
  ["ddx-007, ddx-008", "Both use the same lentigo maligna image. The gray dots are recorded as probable. Is that enough for \"separable\"?"],
  ["ddx-010", "Is the pale centre with a tan rim enough at foundation level?"],
  ["ddx-011", "The BCC has no histopathology. The pair is now unscored (modes C and E). Is it still useful?"],
  ["ddx-012", "Are the fine vessels in the melanoma image visible enough at this resolution?"],
  ["ddx-013", "The clinical SCC image shows a second small lesion that the source does not describe. The pair is now unscored. Is it still suitable? Is showing keratoacanthoma and SCC as separate labels acceptable?"],
  ["ddx-016", "The task asked for thrombosed angioma. The available case is an angiokeratoma, and the module says so. It is not graded, because the angiokeratoma has a source label only. Is the label acceptable?"],
  ["ddx-017", "Neither nail has histopathology, and the haemorrhage has no follow-up. The pair is now unscored and teaches the open question. Do you agree?"],
  ["ddx-018", "The melanoma image is only 272 px wide. Is the pigment of the nail fold judgeable?"],
  ["ddx-019", "Ridges and furrows cannot be assigned in either image. Is regularity alone an acceptable clue?"],
  ["ddx-020", "Printed author arrows are visible on both sides. Acceptable for teaching?"],
  ["case-m20261224-22", "Purple ink is visible beside the lentigo. Does it act as a cue?"],
  ["ddx-005", "Separable or uncertain? The deployed contrastive module lists differences, this module rates the pair as uncertain. It stays ungraded until a clinician has decided."],
  ["ddx-022, ddx-028, ddx-042, ddx-048", "The case findings are now limited to what the record says. Do they describe the images correctly?"],
  ["ddx-024", "Are the small dark round structures comedo-like openings? They are not recorded and not used."],
  ["ddx-023", "If brown pigment at the base of the nodule is confirmed, the pair could become separable."],
  ["ddx-037, ddx-038", "The benign side has a source label only. The Kaposi sarcoma has recorded histopathology. The pairs are not graded for this reason. Is the label acceptable?"],
  ["ddx-040", "The ink spot lentigo has a source label only. Acceptable?"],
  ["Mode D", "Is the mix of uncertain and separable exercises right?"],
  ["Colour", "Several frames have a blue, purple or yellow cast. Which pairs suffer from it?"]])}

## Observations about existing records

These records were not changed. They belong to the production content.

- \`case-b20261202-12\` and \`case-g26-01\` use the same source figure panels (Tognetti 2024, Figure 2 a and b). \`case-b20261202-13\` and \`case-g26-02\` do the same (panels c and d). They count as separate cases in the registry.
- \`case-x20261203-02\` is described with a "darker rim". The image looks more like a central plaque with a peripheral network.
- \`case-b20261203-15\` shows a second, smaller lesion in the clinical image that the record does not mention.

## Annotation requests

Nothing was drawn. These structures would teach better with a mark set by a clinician.

${table(["Pair", "Case", "Structure", "Reason"], requests.map(r => [r.pair, r.caseId, r.structure, r.reason]))}
`;
const claims = pairs.flatMap(pair => DDX_CLAIMS(pair, en.pairs[pair.id], used).map(claim => ({ ...claim, pair }))), KIND = { A: "Documented in the case record", B: "General knowledge from the literature", C: "Seen on the image only", D: "Needs clinician confirmation" };
const audit = `# Evidence audit

${HEAD}Generated by \`scripts/build-reports.js\`. ${claims.length} claims in ${pairs.length} comparisons.

## Classes

${table(["Class", "Meaning", "Claims"], Object.keys(KIND).map(key => [key, KIND[key], claims.filter(c => c.class === key).length]))}

Class A means that the finding is written in the Docutis case record. It does not mean that a clinician has confirmed it. Classes C and D are labelled in the interface and are never used as an answer option in mode E, step 4. Teaching texts written for this module (traps, limits, take-home messages) are class D.

## References and what was read

Bibliographic data: according to PubMed, read on 2026-12-26. "Abstract" means that the full text was not freely available to this environment. The German long versions at register.awmf.org could not be read either.

${table(["Reference", "DOI or PMID", "Access", "Section read", "Type of evidence", "Limits", "Used in"], Object.entries(EV).map(([id, e]) => [`${refs[id].authors} ${refs[id].year}`, refs[id].doi ? `[${refs[id].doi}](https://doi.org/${refs[id].doi})` : `PMID ${refs[id].pmid}`, e.access, e.read, e.strength, e.limits, pairs.filter(p => p.refs.includes(id)).map(p => p.id).join(", ")]))}

## Wording changed after the audits of v0.1 and v0.2

${table(["Claim", "Change"], Object.entries(DDX_REVISIONS))}

## Claim ledger

"Applies to the case" says whether a statement may be read as a finding of this case. General statements never may.

${pairs.map(pair => `### ${pair.id}: ${en.groups[pair.group]}\n\n${table(["Claim ID", "Class", "Exact claim", "Basis", "Applies to the case", "Revised"], claims.filter(c => c.pair === pair).map(c => [c.id, c.class, c.text, c.refs.length ? c.refs.map(id => `${refs[id].authors} ${refs[id].year}${refs[id].doi ? `, doi:${refs[id].doi}` : `, PMID ${refs[id].pmid}`} (${EV[id].access})`).join("; ") : `${c.source}${c.cases && c.cases.length ? `, ${c.cases.join(", ")}` : ""}`, { A: "yes", B: "no", C: "unconfirmed", D: "unconfirmed" }[c.class], c.revised ? "yes" : "no"]))}`).join("\n\n")}
`;
fs.writeFileSync(path.join(here, "reports/EVIDENCE-AUDIT.md"), audit);
fs.writeFileSync(path.join(here, "reports/MEDICAL-EVIDENCE.md"), evidence);
fs.writeFileSync(path.join(here, "reports/CLINICIAN-REVIEW-QUEUE.md"), queue);
console.log(JSON.stringify({ inspected, registry: cases.length, ...totals, roles: Object.fromEntries(count([...roles.values()], r => r[0])) }, null, 1));
