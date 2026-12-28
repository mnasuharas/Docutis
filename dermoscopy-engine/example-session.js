"use strict";
/* Runnable example for the integration guide: node dermoscopy-engine/example-session.js
   It prints one question, one session, the feedback before and after the reveal, and one attempt record. */
const { load } = require("./audit-cases.js");
const w = load(), engine = w.DOCUTIS_DERMOSCOPY_ENGINE, record = w.DOCUTIS_CASE_DETAILS["case-g27-04"];
const show = (title, value) => console.log("\n## " + title + "\n" + JSON.stringify(value, null, 2));

let session = engine.createSession({
  caseId: record.id, anatomicalSite: record.patientContext.anatomicalSite,
  modalities: record.images.map(image => image.type), language: "en"
});
show("First question", engine.getNextQuestion(session));

const answers = {
  "image-quality": "adequate", pigment: "melanin", "symmetry-structure": "no", "symmetry-colour": "unsure",
  "acral-pores": "between_pigment", "acral-lines": "parallel-furrow-pattern", "acral-areas": ["none"], "description-confidence": "medium"
};
for (let question; (question = engine.getNextQuestion(session));) {
  session = engine.submitObservation(session, { questionId: question.id, value: answers[question.id], confidence: "medium" });
}
show("One stored answer", session.answers["acral-lines"]);
show("Progress", engine.getProgress(session));

const evidence = engine.getCaseEvidence(record, w.DOCUTIS_PATTERNS);
const before = engine.getEducationalFeedback(session, evidence);
show("Counts before the reveal", before.counts);
show("Missed structure", before.missedDocumented[0]);

const after = engine.getEducationalFeedback(session, engine.revealCase(evidence, record));
show("Differential after the reveal, first option", after.differential.options[0]);

const attempt = engine.createAttempt({ caseId: record.id, feedback: after, diagnosis: { chosen: "option-1", correct: "option-1" }, confidence: "medium" });
show("Attempt", attempt);
show("History contract", engine.toHistoryContract(attempt, "example"));
