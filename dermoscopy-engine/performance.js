/* Personal performance model. Pure functions: records in, plain data out. Nothing is stored here,
   no clock is read, and blind statistics are never touched. */
(function (root) {
  "use strict";
  const CONFIDENCE = Object.freeze(["low", "medium", "high"]);
  const MODES = Object.freeze(["guided", "blind"]);
  const OUTCOMES = Object.freeze(["recognised", "missed", "uncertain", "incorrect", "unassessable", "not_judged"]);

  /* feedback: result of getEducationalFeedback. diagnosis: { chosen, correct } with option ids, or null. */
  function createAttempt({ caseId, lesionId, mode = "guided", previousAttempts = 0, feedback = null, diagnosis = null, confidence = null, hintsUsed = 0 }) {
    if (!/^case-[\w-]+$/.test(caseId || "")) throw new Error("An attempt needs a case id");
    if (!MODES.includes(mode)) throw new Error("Unknown attempt mode: " + mode);
    if (confidence !== null && !CONFIDENCE.includes(confidence)) throw new Error("Unknown confidence: " + confidence);
    if (!Number.isInteger(previousAttempts) || previousAttempts < 0) throw new Error("previousAttempts must be a whole number");
    const structures = [];
    const add = (rows, outcome) => (rows || []).forEach(row => structures.push(Object.freeze({ structureId: row.structureId, outcome, confidence: row.confidence || null })));
    if (feedback) {
      if (feedback.caseId && feedback.caseId !== caseId) throw new Error("Feedback belongs to another case");
      add(feedback.confirmedObservations, "recognised");
      add(feedback.missedDocumented, "missed");
      add(feedback.uncertainObservations, "uncertain");
      // Only an explicit "not visible" in the record makes a selection incorrect.
      add(feedback.contradicted, "incorrect");
      add(feedback.unassessable, "unassessable");
      add(feedback.notJudged, "not_judged");
    }
    const answered = !!(diagnosis && diagnosis.chosen);
    return Object.freeze({
      kind: "dermoscopy_attempt", schemaVersion: 1, caseId, lesionId: lesionId || caseId, mode,
      first: previousAttempts === 0, attemptNumber: previousAttempts + 1,
      // Guided work is never a blind attempt, not even the first one.
      blindEligible: mode === "blind" && previousAttempts === 0 && hintsUsed === 0,
      structures: Object.freeze(structures),
      diagnosis: answered ? Object.freeze({ chosen: diagnosis.chosen, correct: diagnosis.chosen === diagnosis.correct }) : null,
      confidence, hintsUsed
    });
  }

  const rate = (part, whole) => whole ? part / whole : null;
  const tally = rows => Object.fromEntries(OUTCOMES.map(name => [name, rows.filter(row => row.outcome === name).length]));
  function group(attempts) {
    const structures = attempts.flatMap(row => row.structures), counts = tally(structures);
    const diagnoses = attempts.filter(row => row.diagnosis);
    const correct = diagnoses.filter(row => row.diagnosis.correct).length;
    const calibration = CONFIDENCE.map(level => {
      const rows = diagnoses.filter(row => row.confidence === level), right = rows.filter(row => row.diagnosis.correct).length;
      return { confidence: level, answered: rows.length, correct: right, accuracy: rate(right, rows.length) };
    });
    return {
      attempts: attempts.length, structures: counts,
      // Recognition uses documented structures only: recognised against recognised plus missed.
      recognitionRate: rate(counts.recognised, counts.recognised + counts.missed),
      diagnosis: { answered: diagnoses.length, correct, accuracy: rate(correct, diagnoses.length) }, calibration
    };
  }

  function summarise(attempts) {
    const list = [...(attempts || [])];
    if (list.some(row => !row || row.kind !== "dermoscopy_attempt")) throw new Error("summarise expects attempts from createAttempt");
    const split = rows => ({ first: group(rows.filter(row => row.first)), repeat: group(rows.filter(row => !row.first)) });
    const guided = list.filter(row => row.mode === "guided"), blind = list.filter(row => row.mode === "blind");
    const byStructure = {};
    for (const row of list.flatMap(item => item.structures)) {
      (byStructure[row.structureId] = byStructure[row.structureId] || Object.fromEntries(OUTCOMES.map(name => [name, 0])))[row.outcome] += 1;
    }
    const highConfidenceErrors = list.flatMap(row => [
      ...(row.diagnosis && !row.diagnosis.correct && row.confidence === "high" ? [{ caseId: row.caseId, mode: row.mode, type: "diagnosis", chosen: row.diagnosis.chosen }] : []),
      ...row.structures.filter(item => item.outcome === "incorrect" && item.confidence === "high").map(item => ({ caseId: row.caseId, mode: row.mode, type: "structure", structureId: item.structureId }))
    ]);
    const need = row => row.missed + row.incorrect + row.uncertain;
    return {
      kind: "dermoscopy_performance", schemaVersion: 1,
      guided: split(guided), blind: split(blind),
      highConfidenceErrors, structures: byStructure,
      revisionTopics: Object.entries(byStructure).filter(([, row]) => need(row) > 0)
        .sort((a, b) => need(b[1]) - need(a[1]) || (a[0] < b[0] ? -1 : 1)).map(([structureId, row]) => ({ structureId, ...row })),
      note: "Structures without documentation are listed as not_judged and never count as errors."
    };
  }

  /* Output contract for learning-history.js. The integration layer decides whether and how to store it.
     blind stays false for guided work, so existing blind statistics remain clean. */
  function toHistoryContract(attempt, token) {
    const result = attempt.diagnosis ? (attempt.diagnosis.correct ? "correct" : "incorrect") : null;
    return Object.freeze({
      caseId: attempt.caseId, kind: attempt.mode === "blind" ? "attempt" : "hint", token: String(token || ""), dermoscopy: true, additional: attempt.mode === "guided",
      hint: attempt.mode === "guided" || attempt.hintsUsed > 0, confidence: attempt.confidence, first: attempt.first ? result : null, final: result,
      blindEligible: attempt.blindEligible, sourceDecision: "The integration layer chooses the history source. This engine does not write to storage."
    });
  }

  root.DOCUTIS_DERMO_PERFORMANCE = Object.freeze({ CONFIDENCE, MODES, OUTCOMES, createAttempt, summarise, toHistoryContract });
})(typeof window !== "undefined" ? window : globalThis);
