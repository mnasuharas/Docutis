"use strict";
// Presentation coverage only. Does not confer clinical review or change source cases.
const { loadCaseData } = require("./case");
const fs = require("node:fs");
const vm = require("node:vm");
const path = require("node:path");
const starterIds = Object.freeze([
  "case-g25-02", "case-g25-01", "case-g25-06", "case-g25-05", "case-g30-01",
  "case-g26-02", "case-g26-01", "case-g30-02", "case-g32-01", "case-g33-01",
  "case-g27-05", "case-g26-06"
]);
const proseFields = Object.freeze(["synthesis", "evidenceWeighting", "diagnosticTrap", "mentorNote", "takeHomeRule"]);
function explanationEntries(item) {
  const entries = [];
  const add = (field, en) => { if (typeof en === "string" && en.trim()) entries.push({ field, en }); };
  proseFields.forEach(field => add(field, item[field]));
  for (const field of ["observations", "interpretations", "observationPrompts", "hints"]) {
    (item[field] || []).forEach((value, index) => add(`${field}.${index}${typeof value === "string" ? "" : ".text"}`, typeof value === "string" ? value : value.text));
  }
  (item.teachingPoints || []).forEach((point, index) => {
    for (const field of ["title", "text"]) add(`teachingPoints.${index}.${field}`, point[field]);
  });
  return entries;
}
function differentialEntries(item) {
  const entries = [];
  const add = (field, en) => { if (typeof en === "string" && en.trim()) entries.push({ field, en }); };
  (item.differentials || []).forEach((diff, index) => {
    if (!diff) return;
    add(`differentials.${index}.diagnosis`, diff.diagnosis);
    add(`differentials.${index}.teachingDistinction`, diff.teachingDistinction);
    (diff.supportingFeatures || []).forEach((value, feature) => add(`differentials.${index}.supportingFeatures.${feature}`, value));
    (diff.contradictingFeatures || []).forEach((value, feature) => add(`differentials.${index}.contradictingFeatures.${feature}`, value));
  });
  return entries;
}
function managementEntries(item) {
  const entries = [];
  const add = (field, en) => { if (typeof en === "string" && en.trim()) entries.push({ field, en }); };
  add("managementBrief", item.managementBrief);
  add("clinicalAction", item.clinicalAction);
  const disposition = item.dispositionTeaching;
  if (disposition) {
    add("dispositionTeaching.summary", disposition.summary);
    add("dispositionTeaching.limitation", disposition.limitation);
    (disposition.options || []).forEach((option, index) => {
      if (!option) return;
      add(`dispositionTeaching.options.${index}.label`, option.label);
      add(`dispositionTeaching.options.${index}.rationale`, option.rationale);
    });
  }
  if (item.closestMimic) {
    add("closestMimic.name", item.closestMimic.name);
    add("closestMimic.whyClosest", item.closestMimic.whyClosest);
  }
  (item.whyNot || []).forEach((row, index) => {
    if (!row) return;
    if (typeof row === "string") add(`whyNot.${index}`, row);
    else {
      add(`whyNot.${index}.mimic`, row.mimic);
      add(`whyNot.${index}.text`, row.text);
    }
  });
  return entries;
}
function confirmationEntries(item) {
  const groundTruth = item.diagnosticGroundTruth || {};
  const entries = [];
  const add = (field, en) => { if (typeof en === "string" && en.trim()) entries.push({ field, en }); };
  add("diagnosticGroundTruth.confirmationNotes", groundTruth.confirmationNotes);
  add("diagnosticGroundTruth.confidenceNote", groundTruth.confidenceNote);
  add("diagnosticGroundTruth.confirmedDiagnosis", groundTruth.confirmedDiagnosis);
  return entries;
}
function modalityEntries(item) {
  const entries = [];
  const add = (field, en) => { if (typeof en === "string" && en.trim()) entries.push({ field, en }); };
  add("title", item.title);
  add("diagnosisLabel", item.diagnosisLabel);
  add("modalityIntegration", item.modalityIntegration);
  const block = item.pairedModality;
  if (block && typeof block === "object") {
    for (const key of ["clinicalObservation", "dermoscopicObservation", "addedValue", "reasoningImpact", "limits", "informationGainNote"]) {
      add(`pairedModality.${key}`, block[key]);
    }
    const comparison = block.comparison;
    if (comparison && typeof comparison === "object") {
      for (const key of ["clinicalClue", "dermoscopicClue", "addedInformation", "diagnosticConflict", "teachingRule"]) {
        add(`pairedModality.comparison.${key}`, comparison[key]);
      }
    }
  }
  return entries;
}
function casePatternEntries(item) {
  const entries = [];
  const add = (field, en) => { if (typeof en === "string" && en.trim()) entries.push({ field, en }); };
  (item.patterns || []).forEach((pattern, index) => {
    if (!pattern) return;
    add(`patterns.${index}.label`, pattern.label);
    add(`patterns.${index}.specificityNote`, pattern.specificityNote);
  });
  return entries;
}
function patternLibraryEntries(library) {
  const entries = [];
  const add = (field, en) => { if (typeof en === "string" && en.trim()) entries.push({ field, en }); };
  add("disclaimer", library.disclaimer);
  const fields = ["displayName", "definition", "lookFor", "supports", "limitsOfClaim"];
  const arrays = ["morphologyClues", "commonContexts", "malignantAssociations", "benignAssociations", "mimics", "traps", "doesNotProve"];
  (library.patterns || []).forEach((pattern, index) => {
    for (const field of fields) add(`library.${index}.${field}`, pattern[field]);
    for (const field of arrays) (pattern[field] || []).forEach((value, item) => add(`library.${index}.${field}.${item}`, value));
  });
  return entries;
}
function imageEntries(item) {
  const entries = [];
  const add = (field, en) => { if (typeof en === "string" && en.trim()) entries.push({ field, en }); };
  (item.images || []).forEach((image, index) => {
    if (!image) return;
    add(`images.${index}.alt`, image.alt);
    add(`images.${index}.caption`, image.caption);
  });
  return entries;
}
function coverageFor(cases, dictionary, entriesFor) {
  return cases.map(item => {
    const entries = entriesFor(item);
    const missing = entries.filter(entry => !dictionary[entry.en]);
    return { id: item.id, total: entries.length, translated: entries.length - missing.length, missing: missing.map(entry => entry.field), complete: entries.length > 0 && missing.length === 0 };
  });
}
function coverage(cases, dictionary) {
  return coverageFor(cases, dictionary, explanationEntries);
}
function loadDictionary() {
  const context = { window: { DOCUTIS_LOCALE: { refresh() {} } } };
  vm.createContext(context);
  vm.runInContext(fs.readFileSync(path.join(__dirname, "..", "german-locale.js"), "utf8"), context);
  vm.runInContext(fs.readFileSync(path.join(__dirname, "..", "german-case-locale.js"), "utf8"), context);
  return context.window.DOCUTIS_GERMAN_LOCALE;
}
if (require.main === module) {
  const rows = coverage(loadCaseData().cases, loadDictionary());
  console.log(JSON.stringify({ scope: "Existing observations, interpretations, prompts, hints, teaching-point titles/text and five synthesis fields. Other case fields are excluded.", starter: rows.filter(row => starterIds.includes(row.id)), complete: rows.filter(row => row.complete).length, total: rows.length, next: rows.filter(row => !row.complete).slice(0, 10).map(row => row.id) }, null, 2));
}
module.exports = { starterIds, proseFields, explanationEntries, differentialEntries, managementEntries, confirmationEntries, modalityEntries, imageEntries, casePatternEntries, patternLibraryEntries, coverageFor, coverage, loadDictionary };
