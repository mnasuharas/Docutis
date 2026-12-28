"use strict";
/* Reproducible scientific audit: evidence matrix of the ten pilot cases and coverage table of the knowledge base.
   Reads data only. Paraphrases of publications come from pilot-map.js. This is an AI-assisted source check, not a clinician review.
   node dermoscopy-engine/audit-science.js           prints the summary
   node dermoscopy-engine/audit-science.js --write   writes both reports in docs/dermoscopy-engine
   node dermoscopy-engine/audit-science.js --check   fails when a report does not match the data
   node dermoscopy-engine/audit-science.js --json    prints the matrix as JSON */
const fs = require("node:fs");
const path = require("node:path");
const { load } = require("./audit-cases.js");
const docs = path.join(__dirname, "..", "docs", "dermoscopy-engine");
const REPORTS = Object.freeze({ matrix: path.join(docs, "PILOT-EVIDENCE-MATRIX.md"), knowledge: path.join(docs, "KNOWLEDGE-COVERAGE.md") });

const STATES = Object.freeze(["documented_present", "explicitly_absent", "probable", "uncertain", "undocumented", "unassessable"]);
const OF_STATUS = Object.freeze({ present: "documented_present", absent_in_frame: "explicitly_absent", probable: "probable", uncertain: "uncertain" });
const NOT_IN_FRAME = Object.freeze(["other_frame", "frame_limited"]);
const LABEL = Object.freeze({ documented_present: "Present", explicitly_absent: "Absent (explicit)", probable: "Probable", uncertain: "Uncertain", undocumented: "Undocumented", unassessable: "Unassessable here" });

// Every structure that some question of the pathway offers, in question order.
function offered(w, pathway) {
  const Q = w.DOCUTIS_DERMO_QUESTIONS;
  return [...new Set([...Q.questions.filter(row => row.pathways === "all" || row.pathways.includes(pathway)), ...Q.recognitionCards(pathway)]
    .flatMap(row => row.structureId ? [row.structureId] : row.options.flatMap(option => option.structureId || [])))];
}
// The compact deck that Guided Dermoscopy shows. The deck itself has not changed since version 2.1.
const deck = (w, pathway) => w.DOCUTIS_DERMO_QUESTIONS.recognitionCards(pathway).map(row => row.structureId);

function matrix(w = load()) {
  const engine = w.DOCUTIS_DERMOSCOPY_ENGINE, PILOT = w.DOCUTIS_DERMO_PILOT;
  return PILOT.cases.map(item => {
    const record = w.DOCUTIS_CASE_DETAILS[item.caseId], evidence = engine.getCaseEvidence(record, w.DOCUTIS_PATTERNS);
    const set = PILOT.SOURCE_EVIDENCE[item.caseId] || { statements: [], context: [] };
    const cards = new Set(deck(w, item.pathway));
    const ids = [...new Set([...offered(w, item.pathway), ...evidence.findings.map(row => row.structureId), ...evidence.context.map(row => row.structureId)])];
    const cells = ids.map(structureId => {
      const finding = evidence.findings.find(row => row.structureId === structureId) || null;
      const context = evidence.context.find(row => row.structureId === structureId) || null;
      const raw = finding && finding.sourceStatementId ? set.statements.find(row => row.id === finding.sourceStatementId) : context ? set.context.find(row => row.structureId === structureId) : null;
      const pattern = finding && finding.casePatternId ? (record.patterns || []).find(row => row.id === finding.casePatternId) : null;
      return {
        structureId, card: cards.has(structureId),
        state: finding ? OF_STATUS[finding.status] : context && NOT_IN_FRAME.includes(context.relation) ? "unassessable" : "undocumented",
        baseline: finding && finding.casePatternId ? OF_STATUS[finding.status] : "undocumented",
        origin: pattern ? "record_pattern" : finding ? finding.basis : context ? "context" : null,
        conflict: !!(raw && raw.conflict), relation: context ? context.relation : null,
        recordPath: pattern ? "patterns." + pattern.id : raw && raw.recordText ? raw.recordText.path : null,
        publication: raw && raw.publication ? { doi: raw.publication.doi, locator: raw.publication.locator, states: raw.publication.states } : null
      };
    });
    return { caseId: item.caseId, pathway: item.pathway, imageId: record.images.find(row => row.type === "dermoscopy").id, cells };
  });
}
const count = (cells, key) => Object.fromEntries(STATES.map(state => [state, cells.filter(row => row[key] === state).length]));

/* The QA scenario: "yes" on every compact card. Counts how many answers stay without a verdict. */
function answerYes(w = load()) {
  const engine = w.DOCUTIS_DERMOSCOPY_ENGINE;
  return w.DOCUTIS_DERMO_PILOT.cases.map(item => {
    const record = w.DOCUTIS_CASE_DETAILS[item.caseId], cards = new Set(deck(w, item.pathway));
    let session = engine.createSession({ caseId: item.caseId, anatomicalSite: record.patientContext.anatomicalSite, modalities: ["dermoscopy"], presentation: "cards" });
    for (let q; (q = engine.getNextQuestion(session));) session = engine.submitObservation(session, { questionId: q.id, value: q.structureId ? "yes" : q.options[0].id });
    const feedback = engine.getEducationalFeedback(session, engine.getCaseEvidence(record, w.DOCUTIS_PATTERNS));
    const open = feedback.notJudged.filter(row => cards.has(row.structureId));
    return { caseId: item.caseId, cards: cards.size, notJudged: open.length, explained: open.filter(row => row.code !== "not_judged").length, silent: open.filter(row => row.code === "not_judged").map(row => row.structureId) };
  });
}

const table = (head, rows) => ["| " + head.join(" | ") + " |", "|" + head.map(() => "---").join("|") + "|", ...rows.map(row => "| " + row.join(" | ") + " |")].join("\n");
const source = cell => [
  cell.recordPath && "record `" + cell.recordPath + "`",
  cell.publication && `[${cell.publication.doi}](https://doi.org/${cell.publication.doi}), ${cell.publication.locator}: ${cell.publication.states}`
].filter(Boolean).join("; ") || "none";

function renderMatrix(w) {
  const rows = matrix(w), all = rows.flatMap(row => row.cells), cards = all.filter(row => row.card), yes = answerYes(w);
  const sum = key => yes.reduce((total, row) => total + row[key], 0);
  const states = cells => { const before = count(cells, "baseline"), after = count(cells, "state"); return STATES.map(state => [LABEL[state], before[state], after[state]]); };
  return `# Evidence matrix of the ten pilot cases

Generated by \`node dermoscopy-engine/audit-science.js --write\`. Do not edit by hand. Check with \`--check\`.

This is an AI-assisted check of records, publication text and figure captions. **It is not a clinician review.** Every finding stays at evidence level 3 (documented in this case, not clinician reviewed). According to PubMed, the publications were read in PubMed Central on 2026-12-28. They are paraphrased here. The public ISIC record of case-m20261224-06 was read on the same day; it lists diagnosis and histological data but no dermoscopic structure and no light mode.

## Rules

- **Present, probable, uncertain, absent**: only with an explicit statement about the same lesion and this image.
- **Absent (explicit)**: the record or the publication says that the structure is not visible. Silence never counts.
- **Unassessable here**: the publication shows the structure in a frame that Docutis does not store, or the frame does not show the area.
- **Undocumented**: neither source makes a statement. This is the honest result, not a gap to fill by guessing.
- Where source and record disagree, the more cautious status is used and the row is marked as a conflict.

## Coverage before and after

"Before" counts the pattern links of the case files, which was all that version 2.1 used.

### Compact cards of Guided Dermoscopy (${cards.length} case and structure pairs)

${table(["State", "Before", "After"], states(cards))}

### All structures that the pathways can ask about (${all.length} pairs)

${table(["State", "Before", "After"], states(all))}

One sentence in case-g25-01 excludes vessels as a whole. It accounts for ten of the explicit absences in the second table.

### "Yes" on every card

${table(["Case", "Cards", "Without verdict", "Of these explained", "Still silent"], yes.map(row => [row.caseId, row.cards, row.notJudged, row.explained, row.silent.join(", ") || "none"]).concat([["**Total**", sum("cards"), sum("notJudged"), sum("explained"), yes.reduce((n, row) => n + row.silent.length, 0)]]))}

"Explained" means that the feedback names the reason: the opposite reading is documented, the structure lies in another frame, or only the clinical photograph mentions it. These answers remain unscored.

## Matrix

${rows.map(row => {
    const known = row.cells.filter(cell => cell.state !== "undocumented" || cell.relation), silent = row.cells.filter(cell => cell.state === "undocumented" && !cell.relation);
    return `### ${row.caseId}

Pathway \`${row.pathway}\`, image \`${row.imageId}\`.

${table(["Structure", "State", "Before", "Card", "Source"], known.map(cell => ["`" + cell.structureId + "`", LABEL[cell.state] + (cell.conflict ? " **(conflict)**" : "") + (cell.relation ? " (" + cell.relation + ")" : ""), LABEL[cell.baseline], cell.card ? "yes" : "", source(cell)]))}

Undocumented on a card: ${silent.filter(cell => cell.card).map(cell => "`" + cell.structureId + "`").join(", ") || "none"}.

Undocumented elsewhere on the pathway: ${silent.filter(cell => !cell.card).map(cell => "`" + cell.structureId + "`").join(", ") || "none"}.`;
  }).join("\n\n")}
`;
}

function knowledge(w = load()) {
  const KB = w.DOCUTIS_DERMO_KB, C = w.DOCUTIS_DERMO_COMPARISONS, B = w.DOCUTIS_DERMO_BIBLIOGRAPHY, Q = w.DOCUTIS_DERMO_QUESTIONS;
  const asked = new Set(Q.questions.flatMap(row => [row.structureId, ...row.options.map(option => option.structureId)]).filter(Boolean));
  const decks = new Set(w.DOCUTIS_DERMO_PATHWAYS.PATHWAYS.flatMap(row => deck(w, row.id)));
  return KB.structures.map(row => ({
    id: row.id, references: row.referenceIds.length, fullText: row.referenceIds.filter(id => B.get(id).checked === "full_text").length,
    explanation: row.explanation ? row.explanation.status : null, comparisons: C.forStructure(row.id).length, asked: asked.has(row.id), card: decks.has(row.id),
    caseLinked: !!row.canonicalId
  }));
}
function renderKnowledge(w) {
  const rows = knowledge(w), ids = test => rows.filter(test).map(row => "`" + row.id + "`").join(", ") || "none", n = test => rows.filter(test).length;
  return `# Coverage of the knowledge base

Generated by \`node dermoscopy-engine/audit-science.js --write\`. Do not edit by hand. Check with \`--check\`. The assessment of these numbers stands in [SCIENTIFIC-AUDIT-2-2.md](SCIENTIFIC-AUDIT-2-2.md).

${table(["Check", "Structures"], [
    ["All structures", rows.length], ["One reference only", n(row => row.references === 1)], ["No reference read in full text", n(row => !row.fullText)],
    ["No mechanism text", n(row => !row.explanation)], ["No comparison", n(row => !row.comparisons)], ["Offered by no question", n(row => !row.asked)],
    ["Shown as a compact card", n(row => row.card)], ["Linked to a canonical case pattern", n(row => row.caseLinked)]
  ])}

- **One reference only:** ${ids(row => row.references === 1)}
- **No reference read in full text:** ${ids(row => !row.fullText)}
- **Offered by no question:** ${ids(row => !row.asked)}
- **No comparison:** ${ids(row => !row.comparisons)}

${table(["Structure", "References", "Full text", "Mechanism", "Comparisons", "Asked", "Card", "Case link"], rows.map(row => ["`" + row.id + "`", row.references, row.fullText, row.explanation || "", row.comparisons || "", row.asked ? "yes" : "no", row.card ? "yes" : "", row.caseLinked ? "yes" : ""]))}
`;
}

const RENDER = { matrix: renderMatrix, knowledge: renderKnowledge };
if (require.main === module) {
  const w = load(), args = process.argv.slice(2);
  if (args.includes("--json")) console.log(JSON.stringify(matrix(w), null, 1));
  else if (args.includes("--write")) for (const [name, file] of Object.entries(REPORTS)) { fs.writeFileSync(file, RENDER[name](w)); console.log("Wrote " + path.basename(file)); }
  else if (args.includes("--check")) {
    for (const [name, file] of Object.entries(REPORTS)) if (!fs.existsSync(file) || fs.readFileSync(file, "utf8") !== RENDER[name](w)) { console.error(path.basename(file) + " is out of date. Run with --write."); process.exitCode = 1; }
    if (!process.exitCode) console.log("Both reports match the data.");
  } else {
    const cells = matrix(w).flatMap(row => row.cells);
    console.log({ cardsBefore: count(cells.filter(row => row.card), "baseline"), cardsAfter: count(cells.filter(row => row.card), "state"), allBefore: count(cells, "baseline"), allAfter: count(cells, "state") });
    console.log(answerYes(w));
  }
}
module.exports = { matrix, answerYes, knowledge, renderMatrix, renderKnowledge, REPORTS, STATES };
