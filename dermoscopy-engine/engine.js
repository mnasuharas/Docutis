/* Public API of the dermoscopy learning engine: window.DOCUTIS_DERMOSCOPY_ENGINE.
   Pure and deterministic. Sessions are plain frozen objects; every call returns a new one.
   No network, no storage, no clock, no random numbers. Education only: no diagnosis, score or probability is produced.
   Load order: bibliography, knowledge-base, structure-comparisons, evidence, pathways, questions, feedback,
   performance, eligibility, pilot-map, engine. */
(function (root) {
  "use strict";
  const KB = root.DOCUTIS_DERMO_KB, C = root.DOCUTIS_DERMO_COMPARISONS, E = root.DOCUTIS_DERMO_EVIDENCE;
  const P = root.DOCUTIS_DERMO_PATHWAYS, Q = root.DOCUTIS_DERMO_QUESTIONS, F = root.DOCUTIS_DERMO_FEEDBACK;
  const L = root.DOCUTIS_DERMO_ELIGIBILITY, X = root.DOCUTIS_DERMO_PERFORMANCE, B = root.DOCUTIS_DERMO_BIBLIOGRAPHY, PILOT = root.DOCUTIS_DERMO_PILOT;
  const VERSION = "1.1.0", SCHEMA = 1;
  const STATUSES = Object.freeze(["answered", ...Object.keys(Q.STATES)]);
  const CONFIDENCE = X.CONFIDENCE;
  // Only these fields enter a session. Everything else, above all diagnosis data, is dropped and named.
  const CONTEXT_FIELDS = Object.freeze(["caseId", "anatomicalSite", "modalities", "polarisation", "requestedPathway", "depth", "language", "presentation"]);

  class EngineError extends Error {
    constructor(code, message) { super(message); this.name = "DermoscopyEngineError"; this.code = code; }
  }
  const fail = (code, message) => { throw new EngineError(code, message); };
  const freeze = value => {
    if (value && typeof value === "object" && !Object.isFrozen(value)) { Object.values(value).forEach(freeze); Object.freeze(value); }
    return value;
  };
  const lang = value => KB.languages.includes(value) ? value : "en";
  function check(session) {
    if (!session || session.kind !== "dermoscopy_session" || session.schemaVersion !== SCHEMA) fail("INVALID_SESSION", "Not a session of this engine version");
    return session;
  }

  function cleanContext(input = {}) {
    if (input === null || typeof input !== "object") fail("INVALID_CONTEXT", "Context must be an object");
    const modalities = input.modalities === undefined ? null : [...input.modalities];
    if (modalities && !modalities.includes("dermoscopy")) fail("NO_DERMOSCOPY", "Guided dermoscopy needs a dermoscopic image");
    const requested = input.requestedPathway || null;
    if (requested && !P.get(requested)) fail("UNKNOWN_PATHWAY", "Unknown pathway: " + requested);
    return {
      caseId: typeof input.caseId === "string" ? input.caseId : null,
      siteCode: P.siteCode(input.anatomicalSite), modalities,
      polarisation: ["polarised", "non_polarised"].includes(input.polarisation) ? input.polarisation : "unknown",
      presentation: input.presentation === "cards" ? "cards" : "standard",
      requestedPathway: requested, depth: input.depth === "deep" ? "deep" : "routine", language: lang(input.language)
    };
  }

  function createSession(input) {
    const context = cleanContext(input);
    return freeze({
      kind: "dermoscopy_session", schemaVersion: SCHEMA, engineVersion: VERSION, mode: "guided",
      context, ignoredContextFields: Object.keys(input || {}).filter(key => !CONTEXT_FIELDS.includes(key)).sort(),
      answers: {}, cursor: null, lastRemoved: []
    });
  }

  // ---------------------------------------------------------------- which questions are active
  const valueOf = answers => id => answers[id] && answers[id].status === "answered" ? answers[id].values[0] : undefined;
  function active(context, answers) {
    const pathway = P.resolve(context, valueOf(answers));
    const quality = valueOf(answers)("image-quality");
    const rows = Q.questions.filter(row => {
      if (row.pathways !== "all" && !row.pathways.includes(pathway.id)) return false;
      if (row.deep && context.depth !== "deep") return false;
      if (row.context === "site_unknown" && (context.siteCode !== "unknown" || context.requestedPathway)) return false;
      // An unusable image ends the assessment. Guessing on it would teach the wrong habit.
      if (quality === "inadequate" && row.screen !== "context") return false;
      return row.when.every(rule => {
        const answer = answers[rule.question];
        return answer && answer.status === "answered" && answer.values.some(value => rule.in.includes(value));
      });
    });
    if (context.presentation === "cards") {
      const start = rows.filter(row => row.screen === "context" || row.screen === "overview" || row.id === "acral-pores");
      const open = row => row.when.every(rule => answers[rule.question] && answers[rule.question].status === "answered" && answers[rule.question].values.some(value => rule.in.includes(value)));
      return { pathway, questions: quality === "inadequate" ? start : [...start, ...Q.recognitionCards(pathway.id), ...Q.cardFollowUps(pathway.id).filter(open)] };
    }
    const order = Q.SCREENS.map(row => row.id);
    return { pathway, questions: rows.slice().sort((a, b) => order.indexOf(a.screen) - order.indexOf(b.screen) || Q.questions.indexOf(a) - Q.questions.indexOf(b)) };
  }
  // Removes answers that no longer belong to the active path. Repeats, because one removal can close another question.
  function prune(context, answers) {
    const kept = { ...answers }, removed = [];
    for (;;) {
      const ids = new Set(active(context, kept).questions.map(row => row.id));
      const gone = Object.keys(kept).filter(id => !ids.has(id));
      if (!gone.length) return { answers: kept, removed };
      gone.forEach(id => { removed.push(id); delete kept[id]; });
    }
  }

  function present(question, session, language) {
    const l = lang(language || session.context.language), answer = session.answers[question.id] || null;
    const screen = Q.SCREENS.find(row => row.id === question.screen);
    return freeze({
      id: question.id, type: question.type, level: question.level, screen: { id: screen.id, title: screen.title[l] },
      text: question.text[l], hint: question.hint ? question.hint[l] : null, structureId: question.structureId,
      options: question.options.map(row => ({ id: row.id, label: row.label[l], exclusive: !!row.exclusive, structureId: row.structureId || null })),
      states: Object.entries(Q.STATES).map(([id, label]) => ({ id, label: label[l] })),
      optional: question.deep, previousAnswer: answer, language: l, reviewStatus: question.reviewStatus
    });
  }

  function nextRow(session) {
    const { questions } = active(session.context, session.answers);
    return questions.find(row => row.id === session.cursor) || questions.find(row => !session.answers[row.id]) || null;
  }
  function getNextQuestion(session, language) {
    const row = nextRow(check(session));
    return row ? present(row, session, language) : null;
  }
  // All questions of the current screen, for interfaces that show them together.
  function getScreen(session, language) {
    const row = nextRow(check(session));
    if (!row) return null;
    const l = lang(language || session.context.language);
    const list = active(session.context, session.answers).questions.filter(item => item.screen === row.screen);
    return freeze({ id: row.screen, title: Q.SCREENS.find(item => item.id === row.screen).title[l], questions: list.map(item => present(item, session, l)) });
  }

  function normalise(question, observation) {
    let { value, status, confidence = null } = observation;
    if (typeof value === "string" && Q.STATES[value]) { status = value; value = undefined; }
    status = status || "answered";
    if (!STATUSES.includes(status)) fail("INVALID_ANSWER", "Unknown answer status: " + status);
    if (confidence !== null && !CONFIDENCE.includes(confidence)) fail("INVALID_ANSWER", "Unknown confidence: " + confidence);
    if (status !== "answered") return { status, values: [], confidence };
    const values = [...new Set(Array.isArray(value) ? value : value === undefined || value === null ? [] : [value])];
    if (!values.length) fail("INVALID_ANSWER", "Choose an option, or use unsure, not_assessable or not_applicable");
    const allowed = question.options.map(row => row.id);
    const wrong = values.filter(item => !allowed.includes(item));
    if (wrong.length) fail("INVALID_ANSWER", "Unknown option for " + question.id + ": " + wrong.join(", "));
    if (question.type !== "multiple" && values.length > 1) fail("INVALID_ANSWER", question.id + " accepts one option");
    if (values.length > 1 && question.options.some(row => row.exclusive && values.includes(row.id))) fail("INVALID_ANSWER", "\"None\" cannot be combined with other options");
    // Stored in question order, so that the same choices always give the same session.
    return { status, values: allowed.filter(item => values.includes(item)), confidence };
  }

  /* observation: { questionId, value, confidence? }. value is an option id, a list of ids, or
     "unsure" | "not_assessable" | "not_applicable". */
  function submitObservation(session, observation) {
    check(session);
    if (!observation || typeof observation !== "object") fail("INVALID_ANSWER", "Observation must be an object");
    const current = active(session.context, session.answers).questions;
    const question = current.find(row => row.id === observation.questionId) || Q.get(observation.questionId);
    if (!question) fail("UNKNOWN_QUESTION", "Unknown question: " + observation.questionId);
    if (!current.includes(question)) fail("QUESTION_NOT_ACTIVE", "Not part of the current path: " + question.id);
    const old = session.answers[question.id], clean = normalise(question, observation);
    const answers = { ...session.answers, [question.id]: {
      // A learner answer is an observation. It carries no evidence level and cannot become a case finding.
      kind: "learner_observation", questionId: question.id, ...clean, evidenceLevel: null,
      firstValues: old ? old.firstValues : clean.values, firstStatus: old ? old.firstStatus : clean.status, revisions: old ? old.revisions + 1 : 0
    } };
    const next = prune(session.context, answers);
    return freeze({ ...session, answers: next.answers, cursor: null, lastRemoved: next.removed });
  }

  // Moves to the previous answered question. The answer stays visible until it is submitted again.
  function goBack(session) {
    check(session);
    const { questions } = active(session.context, session.answers), current = nextRow(session);
    const before = questions.slice(0, current ? questions.indexOf(current) : questions.length).filter(row => session.answers[row.id]);
    const target = before[before.length - 1];
    return target ? freeze({ ...session, cursor: target.id, lastRemoved: [] }) : session;
  }
  function goTo(session, questionId) {
    check(session);
    const row = active(session.context, session.answers).questions.find(item => item.id === questionId);
    if (!row) fail("QUESTION_NOT_ACTIVE", "Not part of the current path: " + questionId);
    return freeze({ ...session, cursor: session.answers[questionId] ? questionId : null, lastRemoved: [] });
  }
  function resetSession(session) {
    check(session);
    return freeze({ ...session, answers: {}, cursor: null, lastRemoved: [] });
  }

  function getProgress(session) {
    check(session);
    const { pathway, questions } = active(session.context, session.answers);
    const answered = questions.filter(row => session.answers[row.id]).length, current = nextRow(session);
    const screens = Q.SCREENS.map(row => row.id).filter(id => questions.some(row => row.screen === id));
    const stopped = valueOf(session.answers)("image-quality") === "inadequate";
    return freeze({
      pathway: pathway.id, pathwayReason: pathway.reason, answered, total: questions.length, ratio: questions.length ? answered / questions.length : 0,
      screens, currentScreen: current ? current.screen : null, complete: !questions.some(row => !session.answers[row.id]),
      stopped: stopped ? "image_inadequate" : null, removedByLastChange: session.lastRemoved
    });
  }
  function getAvailablePathways(context, language) {
    const l = lang(language || (context || {}).language);
    return freeze(P.available(cleanContext(context)).map(row => ({ ...row, name: row.name[l], summary: row.summary[l] })));
  }

  // ---------------------------------------------------------------- content
  function getStructure(structureId, language) {
    const row = KB.localise(structureId, language) || KB.localise((KB.find(structureId) || {}).id, language);
    return row ? freeze({ ...row, references: row.referenceIds.map(B.get), comparisons: C.forStructure(row.id).map(item => item.structures) }) : null;
  }
  function getComparison(a, b, language) {
    const row = C.localise(a, b, language);
    return row ? freeze({ ...row, references: row.referenceIds.map(B.get) }) : null;
  }
  // Safe before an answer: describes how to look and names no diagnosis field.
  function getRecognitionTips(structureId, language) {
    const row = KB.localise(structureId, language);
    return row ? freeze({
      structureId: row.id, name: row.name, definition: row.definition, recognition: row.recognition, whereToLook: row.whereToLook,
      // Names only. The full comparison can mention diagnoses and belongs after the reveal.
      lookalikes: KB.get(row.id).similarStructures.map(id => ({ structureId: id, name: KB.get(id).name[row.language] })),
      descriptiveTerm: row.descriptiveTerm, polarisedOnly: row.polarisedOnly, language: row.language, reviewStatus: row.reviewStatus
    }) : null;
  }

  // ---------------------------------------------------------------- evidence and feedback
  /* relatedCases: optional list of { caseId } chosen with findRelatedCases. It is shown only after the reveal. */
  function getEducationalFeedback(session, evidence, options = {}) {
    check(session);
    const data = evidence || E.EMPTY;
    if (data.kind !== "case_evidence") fail("INVALID_EVIDENCE", "Use getCaseEvidence to build case evidence");
    if (data.caseId && session.context.caseId && data.caseId !== session.context.caseId) fail("INVALID_EVIDENCE", "Evidence belongs to another case");
    return F.build({
      questions: active(session.context, session.answers).questions, answers: session.answers, evidence: data,
      language: options.language || session.context.language, relatedCases: options.relatedCases
    });
  }
  const getCaseEvidence = (record, patternLibrary) => E.fromCase(record, patternLibrary || root.DOCUTIS_PATTERNS || []);
  const casesOf = registry => Array.isArray(registry) ? registry : registry && registry.cases ? registry.cases : Object.values(registry || {});
  // Records without images or patterns, such as case-index rows, cannot be judged and are reported as such.
  function classifyCases(registry, options = {}) {
    const quarantine = root.DOCUTIS_QUARANTINE;
    const settings = { library: options.library || root.DOCUTIS_PATTERNS || [], isHidden: options.isHidden || (quarantine && quarantine.isHidden) || undefined, fileExists: options.fileExists };
    return freeze(casesOf(registry).map(record => Array.isArray(record.images) ? L.classify(record, settings) : { caseId: record.id, class: null, reasons: ["full_record_needed"], eligible: { guidedAssessment: false, structureRecognition: false, spatialExercise: false } }));
  }
  const getEligibleCases = (registry, options) => classifyCases(registry, options).filter(row => row.eligible.guidedAssessment);
  function findRelatedCases(structureIds, registry, options = {}) {
    const wanted = new Set(structureIds), library = options.library || root.DOCUTIS_PATTERNS || [];
    return freeze(casesOf(registry).filter(record => record.id !== options.excludeCaseId && Array.isArray(record.images)).flatMap(record => {
      if (record.images.some(image => root.DOCUTIS_QUARANTINE?.isHidden(image.src) || options.isHidden?.(image.src))) return [];
      const shared = E.fromCase(record, library).findings.filter(row => row.status === "present" && wanted.has(row.structureId)).map(row => row.structureId);
      return shared.length ? [{ caseId: record.id, sharedStructures: shared }] : [];
    }).sort((a, b) => b.sharedStructures.length - a.sharedStructures.length || (a.caseId < b.caseId ? -1 : 1)).slice(0, options.limit || 5));
  }

  root.DOCUTIS_DERMOSCOPY_ENGINE = Object.freeze({
    version: VERSION, schemaVersion: SCHEMA, reviewStatus: KB.reviewStatus, purpose: "education_only", languages: KB.languages, EngineError,
    getQuestions(session, language) {
      check(session);
      return active(session.context,session.answers).questions.map(q => present(q,session,language));
    },
    createSession, getAvailablePathways, getNextQuestion, getScreen, submitObservation, goBack, goTo, getProgress, resetSession,
    getStructure, getComparison, getRecognitionTips,
    getCaseEvidence, revealCase: E.reveal, getEducationalFeedback, validateEvidence: E.validate,
    getEligibleCases, classifyCases, findRelatedCases, getPilotCase: (id, language) => PILOT.localise(id, language),
    createAttempt: X.createAttempt, summarisePerformance: X.summarise, toHistoryContract: X.toHistoryContract
  });
})(typeof window !== "undefined" ? window : globalThis);
