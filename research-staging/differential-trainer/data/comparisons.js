/* DRAFT — CLINICIAN REVIEW REQUIRED.
   Language-neutral pair definitions. All wording lives in i18n/. Ids are neutral on purpose: they never name a diagnosis.
   target = the case the learner is asked to find. verdict "separable" = a documented finding favors one side in THESE images.
   verdict "uncertain" = the images do not support a reliable separation; such pairs are only offered in modes C, D and E.
   scored false = educational only, never graded. Used when the malignant side has no recorded histopathology, or while a clinical decision is pending (clinicalHold).
   needs = information that would help (codes, wording in i18n). basis = findings that are NOT taken from the case record:
   C = seen on the image by the author, D = needs clinician confirmation. Every finding not listed there is class A (documented). */
(function (root) {
  "use strict";
  const pair = (id, group, target, other, modality, difficulty, verdict, control, refs, sourcePair) =>
    ({ id, group, target, other, modality, difficulty, verdict, control, refs, sourcePair, reviewStatus: "DRAFT — CLINICIAN REVIEW REQUIRED", clinicalReview: null, scored: true, needs: [], basis: {} });
  const D = "dermoscopy", C = "clinical";
  root.DDX_COMPARISONS = [
    pair("ddx-001", "mel-nevus", "case-g25-01", "case-g25-02", D, 3, "uncertain", false, ["lallas2018"], "cmp-g25-network"),
    pair("ddx-002", "mel-nevus", "case-m20261224-17", "case-m20261224-18", D, 3, "uncertain", false, ["garbe2025"], "cmp-m20261224-09"),
    pair("ddx-003", "mel-nevus", "case-b20261203-10", "case-b20261203-12", D, 2, "separable", false, ["menzies2008"], "cmp-hiba-20261203-04"),
    pair("ddx-004", "mel-sk", "case-d20261224-13", "case-d20261224-14", D, 1, "separable", false, ["carrera2017"], "cmp-d20261224-07"),
    pair("ddx-005", "mel-sk", "case-s20261204-01", "case-s20261204-02", D, 3, "uncertain", false, ["carrera2017"], "cmp-s20261204-01"),
    pair("ddx-006", "bcc-mel", "case-b20261203-07", "case-b20261203-09", D, 2, "separable", false, ["menzies2000"], "cmp-hiba-20261203-02"),
    pair("ddx-007", "lm-lentigo", "case-g25-05", "case-g25-06", D, 2, "separable", true, ["schiffner2000", "tiodorovic2015"], "cmp-g25-face"),
    pair("ddx-008", "lm-pak", "case-g25-05", "case-g30-01", D, 3, "separable", false, ["lallas2016"], "cmp-g30-pak-lm"),
    pair("ddx-009", "lm-lentigo", "case-m20261224-21", "case-m20261224-22", D, 3, "uncertain", false, ["tiodorovic2015"], "cmp-m20261224-11"),
    pair("ddx-010", "df-nevus", "case-b20261203-22", "case-b20261203-14", D, 1, "separable", true, ["zaballos2008"], null),
    pair("ddx-011", "bcc-sgh", "case-bcc-nodular-dermoscopy", "case-g21-08", D, 1, "separable", false, ["argenziano2004", "lin2023", "reiter2021"], null),
    pair("ddx-012", "mel-pink-bcc", "case-g25-03", "case-x20261203-09", D, 2, "separable", true, ["argenziano2004"], null),
    pair("ddx-013", "scc-ka", "case-b20261203-15", "case-g18-16", C, 3, "uncertain", false, ["rosendahl2012", "nirenberg2021", "stratigos2026"], null),
    pair("ddx-014", "ak-scc", "case-x20261203-06", "case-x20261203-01", D, 1, "separable", true, ["zalaudek2012", "rosendahl2012"], "cmp-x20261203-01"),
    pair("ddx-015", "ak-scc", "case-b20261203-16", "case-b20261203-19", D, 3, "uncertain", false, ["zalaudek2012", "stratigos2026"], "cmp-hiba-20261203-08"),
    pair("ddx-016", "vasc-mel", "case-d20261224-09", "case-d20261224-10", D, 2, "separable", false, ["zaballos2007"], "cmp-d20261224-05"),
    pair("ddx-017", "nail-blood", "case-g26-07", "case-g27-06", D, 1, "separable", false, ["mun2013", "wu2026"], "cmp-g27-nail-blood-melanocytic"),
    pair("ddx-018", "nail-band", "case-b20261203-01", "case-g27-05", D, 2, "separable", false, ["koga2011", "sawada2014"], "cmp-nail-fold-matrix-nevus"),
    pair("ddx-019", "acral", "case-g26-03", "case-g26-02", D, 2, "separable", true, ["saida2004"], "cmp-g26-fibrillar"),
    pair("ddx-020", "bcc-tb", "case-b20261203-03", "case-b20261203-02", D, 3, "uncertain", false, ["slawinska2022"], "cmp-nasal-bcc-trichoblastoma"),
    pair("ddx-021", "ak-scc", "case-b20261203-17", "case-b20261203-18", D, 1, "separable", true, ["zalaudek2012", "rosendahl2012"], "cmp-hiba-20261203-09"),
    pair("ddx-022", "mel-pink-bcc", "case-x20261203-05", "case-x20261203-09", D, 3, "uncertain", false, ["argenziano2004", "menzies2008"], "cmp-x20261203-04"),
    pair("ddx-023", "mel-pink-bcc", "case-b20261203-11", "case-b20261203-08", D, 3, "uncertain", false, ["menzies2008", "argenziano2004"], "cmp-hiba-20261203-03"),
    pair("ddx-024", "mel-sk", "case-x20261203-04", "case-x20261203-03", D, 2, "separable", false, ["carrera2017"], "cmp-x20261203-03"),
    pair("ddx-025", "mel-df", "case-d20261224-27", "case-d20261224-28", D, 3, "uncertain", false, ["zaballos2008", "garbe2025"], "cmp-d20261224-14"),
    pair("ddx-026", "mel-nevus", "case-m20261224-19", "case-m20261224-20", D, 3, "uncertain", false, ["lallas2018"], "cmp-m20261224-10"),
    pair("ddx-027", "mel-lplk", "case-m20261224-23", "case-m20261224-24", D, 3, "uncertain", false, ["bugatti2007", "watanabe2016"], "cmp-m20261224-12"),
    pair("ddx-028", "bcc-sk", "case-p20261225-02", "case-d20261224-14", D, 2, "separable", true, ["menzies2000", "reiter2021"], "cmp-p20261225-01"),
    pair("ddx-029", "bcc-nevus", "case-d20261224-17", "case-d20261224-18", D, 2, "separable", false, ["menzies2000"], "cmp-d20261224-09"),
    pair("ddx-030", "mel-nevus", "case-t20261203-01", "case-t20261203-05", D, 1, "separable", true, ["lallas2018", "garbe2025"], null),
    pair("ddx-031", "bcc-scc", "case-s20261204-06", "case-s20261204-05", D, 2, "separable", false, ["rosendahl2012", "reiter2021"], "cmp-s20261204-03"),
    pair("ddx-032", "scc-sk", "case-x20261203-06", "case-b20261203-20", D, 3, "uncertain", false, ["papageorgiou2021"], null),
    pair("ddx-033", "acral", "case-g26-01", "case-g26-02", D, 1, "separable", true, ["saida2004"], "cmp-g26-heel"),
    pair("ddx-034", "acral", "case-g27-03", "case-g27-01", D, 2, "separable", false, ["saida2004"], "cmp-g27-furrow-ridge-histology"),
    pair("ddx-035", "acral-blood", "case-g26-01", "case-g26-04", D, 1, "separable", false, ["elmas2020", "won2023"], "cmp-g26-blood"),
    pair("ddx-036", "nail-band", "case-b20261203-01", "case-b20261202-17", D, 3, "uncertain", false, ["koga2011", "sawada2014"], null),
    pair("ddx-037", "ks-pg", "case-d20261224-01", "case-d20261224-02", D, 3, "uncertain", false, ["pgks2019"], "cmp-d20261224-01"),
    pair("ddx-038", "ks-lymph", "case-d20261224-03", "case-d20261224-04", D, 1, "separable", false, ["zaballos2018", "ks2026"], "cmp-d20261224-02"),
    pair("ddx-039", "dfsp-df", "case-d20261224-07", "case-d20261224-08", D, 2, "separable", false, ["ozdemir2026", "zaballos2008"], "cmp-d20261224-04"),
    pair("ddx-040", "mel-ink", "case-d20261224-15", "case-d20261224-16", D, 1, "separable", false, ["bottoni2013", "garbe2025"], "cmp-d20261224-08"),
    pair("ddx-041", "bcc-sk", "case-d20261224-19", "case-d20261224-20", C, 1, "separable", false, ["peris2023", "bccs2k2024"], "cmp-d20261224-10"),
    pair("ddx-042", "mel-sk", "case-d20261224-21", "case-d20261224-22", C, 1, "separable", false, ["carrera2017", "garbe2025"], "cmp-d20261224-11"),
    pair("ddx-043", "scc-sk", "case-d20261224-23", "case-d20261224-24", C, 2, "separable", false, ["papageorgiou2021", "stratigos2026"], "cmp-d20261224-12"),
    pair("ddx-044", "bcc-mel", "case-p20261225-02", "case-b20261203-09", D, 2, "separable", false, ["menzies2000", "reiter2021"], null),
    pair("ddx-045", "mel-blue", "case-d20261224-09", "case-b20261202-08", D, 1, "separable", false, ["argenziano2011", "stojkovic2021"], null),
    pair("ddx-046", "lm-pak", "case-b20261202-02", "case-g30-01", D, 2, "separable", false, ["idslm2026", "lallas2016"], null),
    pair("ddx-047", "bowen-pso", "case-g32-01", "case-i20261224-02", D, 3, "uncertain", false, ["pan2008"], null),
    pair("ddx-048", "spitz-mel", "case-b20261202-03", "case-p20261225-13", D, 3, "uncertain", false, ["lallas2017"], null)
  ];
  const set = (id, extra) => Object.assign(root.DDX_COMPARISONS.find(p => p.id === id), extra);
  /* Reassessed for v0.2: the malignant side has no recorded histopathology, so the pair teaches but is never graded. */
  for (const id of ["ddx-011", "ddx-013", "ddx-017"]) set(id, { scored: false });
  /* Temporary product decisions of the project owner, 2026-12-26 (reports/CLINICAL-DECISIONS.md). They are NOT a clinical approval: clinicalReview stays null.
     Held back, modes C and E only: 005 is uncertain; 007 and 008 rest on gray dots recorded as probable; the benign side of the others has a source label only.
     022 is rated uncertain since the same decision and stays in mode D, where recognizing uncertainty is the exercise. */
  for (const id of ["005", "007", "008", "016", "035", "037", "038", "040", "043", "047"]) set("ddx-" + id, { scored: false, clinicalHold: true });
  const needs = {
    "001": "histo compare followup", "002": "clinical compare histo", "003": "histo history", "004": "histo clinical", "005": "histo compare", "006": "histo clinical", "007": "histo whole", "008": "histo palpation whole",
    "009": "histo focus history", "010": "palpation clinical", "011": "histo clinical", "012": "histo history", "013": "histo history", "014": "palpation histo history", "015": "histo palpation", "016": "histo clinical",
    "017": "histo history followup", "018": "histo history whole", "019": "histo focus whole", "020": "histo focus", "021": "histo palpation history", "022": "histo history", "023": "histo whole clinical", "024": "histo clinical",
    "025": "histo palpation history", "026": "histo compare followup", "027": "histo history clinical", "028": "histo focus", "029": "histo clinical", "030": "histo compare", "031": "histo history", "032": "histo history palpation",
    "033": "histo focus whole", "034": "histo whole", "035": "history scratch followup", "036": "histo history followup", "037": "histo history clinical", "038": "histo clinical history", "039": "histo palpation history", "040": "clinical compare histo",
    "041": "derm histo", "042": "derm histo", "043": "derm histo palpation", "044": "histo clinical", "045": "histo history", "046": "histo whole", "047": "focus histo clinical", "048": "histo history clinical"
  };
  for (const [id, codes] of Object.entries(needs)) set("ddx-" + id, { needs: codes.split(" ") });
  /* 022, 023, 024, 028, 042 and 048 list recorded findings only since v0.2.1. What was merely suspected on their images is a question for the clinician. */
  const basis = {
    "001": { D: ["target.0"] }, "004": { C: ["shared.1"] }, "007": { D: ["target.0"] }, "008": { D: ["target.0"] }, "011": { C: ["shared.1"] },
    "026": { C: ["shared.0"] }, "029": { C: ["shared.0"] }, "036": { C: ["shared.1", "other.1"] }, "047": { D: ["shared.1"] }
  };
  for (const [id, map] of Object.entries(basis)) set("ddx-" + id, { basis: map });
  /* Requests for a clinician to mark a structure. Nothing is drawn by the author. */
  root.DDX_ANNOTATION_REQUESTS = [
    { pair: "ddx-007", caseId: "case-g25-05", structure: "Gray dots around follicular openings", reason: "Recorded as probable. The clue of ddx-007 and ddx-008 depends on it." },
    { pair: "ddx-023", caseId: "case-b20261203-11", structure: "Brown pigment at the base of the nodule", reason: "Seen by the author only. If confirmed, the pair could become separable." },
    { pair: "ddx-023", caseId: "case-b20261203-08", structure: "Vessels in the red center", reason: "Vessel type is not recorded." },
    { pair: "ddx-024", caseId: "case-x20261203-03", structure: "Small dark round openings on the surface", reason: "Seen by the author only; comedo-like openings are not recorded." },
    { pair: "ddx-028", caseId: "case-p20261225-02", structure: "Blue-gray areas and curved vessels", reason: "Would show learners which structures outweigh the plugged openings." },
    { pair: "ddx-031", caseId: "case-s20261204-06", structure: "Looped and coiled vessels between the white bands", reason: "Small structures that are hard to find on a phone." },
    { pair: "ddx-034", caseId: "case-g27-03", structure: "Ridges and furrows", reason: "The record describes bands between white scale lines and does not name a parallel ridge pattern." },
    { pair: "ddx-047", caseId: "case-g32-01", structure: "Vessels at the edge of the plaque", reason: "Reflections hide most of the field." }
  ];
  /* Marks printed into the source picture. Declared here because they can mislead (a printed "B" on the image shown as A). */
  root.DDX_PRINTED_MARKS = {
    "case-g25-01": ["letter", "scale"], "case-g25-02": ["letter", "scale"], "case-g26-02": ["letter"], "case-g26-03": ["letter", "scale"],
    "case-g27-06": ["letter"], "case-g26-07": ["letter"], "case-g27-05": ["letter"], "case-b20261203-01": ["letter"],
    "case-b20261203-02": ["letter", "arrows"], "case-b20261203-03": ["letter", "arrows"],
    "case-g25-06": ["scale"], "case-b20261203-22": ["scale"], "case-bcc-nodular-dermoscopy": ["scale"], "case-d20261224-10": ["scale"],
    "case-g26-01": ["letter"], "case-g26-04": ["letter", "scale"], "case-g27-01": ["letter"], "case-g27-03": ["letter", "scale"], "case-b20261202-17": ["scale"], "case-b20261202-02": ["scale"], "case-b20261202-03": ["scale"],
    "case-g32-01": ["scale"], "case-t20261203-01": ["scale"], "case-d20261224-04": ["scale"], "case-d20261224-07": ["scale"], "case-m20261224-20": ["ink"], "case-m20261224-23": ["ink"]
  };
}(typeof window === "undefined" ? globalThis : window));
