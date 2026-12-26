/* DRAFT — CLINICIAN REVIEW REQUIRED.
   Language-neutral pair definitions. All wording lives in i18n/. Ids are neutral on purpose: they never name a diagnosis.
   target = the case the learner is asked to find. verdict "separable" = a documented finding favours one side in THESE images.
   verdict "uncertain" = the images do not support a reliable separation; such pairs are only offered in modes C and D. */
(function (root) {
  "use strict";
  const pair = (id, group, target, other, modality, difficulty, verdict, control, refs, sourcePair) =>
    ({ id, group, target, other, modality, difficulty, verdict, control, refs, sourcePair, reviewStatus: "DRAFT — CLINICIAN REVIEW REQUIRED", clinicalReview: null });
  const D = "dermoscopy", C = "clinical";
  root.DDX_COMPARISONS = [
    pair("ddx-001", "mel-nevus", "case-g25-01", "case-g25-02", D, 3, "uncertain", false, ["lallas2018", "garbe2025"], "cmp-g25-network"),
    pair("ddx-002", "mel-nevus", "case-m20261224-17", "case-m20261224-18", D, 3, "uncertain", false, ["lallas2018", "garbe2025"], "cmp-m20261224-09"),
    pair("ddx-003", "mel-nevus", "case-b20261203-10", "case-b20261203-12", D, 2, "separable", false, ["menzies2008", "garbe2025"], "cmp-hiba-20261203-04"),
    pair("ddx-004", "mel-sk", "case-d20261224-13", "case-d20261224-14", D, 1, "separable", false, ["carrera2017", "garbe2025"], "cmp-d20261224-07"),
    pair("ddx-005", "mel-sk", "case-s20261204-01", "case-s20261204-02", D, 3, "uncertain", false, ["carrera2017", "garbe2025"], "cmp-s20261204-01"),
    pair("ddx-006", "bcc-mel", "case-b20261203-07", "case-b20261203-09", D, 2, "separable", false, ["menzies2000", "reiter2021"], "cmp-hiba-20261203-02"),
    pair("ddx-007", "lm-lentigo", "case-g25-05", "case-g25-06", D, 2, "separable", true, ["schiffner2000", "tiodorovic2015"], "cmp-g25-face"),
    pair("ddx-008", "lm-pak", "case-g25-05", "case-g30-01", D, 3, "separable", false, ["lallas2016", "nascimento2014"], "cmp-g30-pak-lm"),
    pair("ddx-009", "lm-lentigo", "case-m20261224-21", "case-m20261224-22", D, 3, "uncertain", false, ["schiffner2000", "tiodorovic2015"], "cmp-m20261224-11"),
    pair("ddx-010", "df-nevus", "case-b20261203-22", "case-b20261203-14", D, 1, "separable", true, ["zaballos2008"], null),
    pair("ddx-011", "bcc-sgh", "case-bcc-nodular-dermoscopy", "case-g21-08", D, 1, "separable", false, ["argenziano2004", "lin2023", "reiter2021"], null),
    pair("ddx-012", "mel-pink-bcc", "case-g25-03", "case-x20261203-09", D, 2, "separable", true, ["argenziano2004", "menzies2008"], null),
    pair("ddx-013", "scc-ka", "case-b20261203-15", "case-g18-16", C, 3, "uncertain", false, ["rosendahl2012", "nirenberg2021", "stratigos2026"], null),
    pair("ddx-014", "ak-scc", "case-x20261203-06", "case-x20261203-01", D, 1, "separable", true, ["zalaudek2012", "rosendahl2012"], "cmp-x20261203-01"),
    pair("ddx-015", "ak-scc", "case-b20261203-16", "case-b20261203-19", D, 3, "uncertain", false, ["zalaudek2012", "stratigos2026"], "cmp-hiba-20261203-08"),
    pair("ddx-016", "vasc-mel", "case-d20261224-09", "case-d20261224-10", D, 2, "separable", false, ["zaballos2007"], "cmp-d20261224-05"),
    pair("ddx-017", "nail-blood", "case-g26-07", "case-g27-06", D, 1, "separable", false, ["mun2013", "wu2026"], "cmp-g27-nail-blood-melanocytic"),
    pair("ddx-018", "nail-band", "case-b20261203-01", "case-g27-05", D, 2, "separable", false, ["koga2011", "sawada2014"], "cmp-nail-fold-matrix-nevus"),
    pair("ddx-019", "acral", "case-g26-03", "case-g26-02", D, 2, "separable", true, ["saida2004"], "cmp-g26-fibrillar"),
    pair("ddx-020", "bcc-tb", "case-b20261203-03", "case-b20261203-02", D, 3, "uncertain", false, ["slawinska2022"], "cmp-nasal-bcc-trichoblastoma")
  ];
  /* Marks printed into the source picture. Declared here because they can mislead (a printed "B" on the image shown as A). */
  root.DDX_PRINTED_MARKS = {
    "case-g25-01": ["letter", "scale"], "case-g25-02": ["letter", "scale"], "case-g26-02": ["letter"], "case-g26-03": ["letter", "scale"],
    "case-g27-06": ["letter"], "case-g26-07": ["letter"], "case-g27-05": ["letter"], "case-b20261203-01": ["letter"],
    "case-b20261203-02": ["letter", "arrows"], "case-b20261203-03": ["letter", "arrows"],
    "case-g25-06": ["scale"], "case-b20261203-22": ["scale"], "case-bcc-nodular-dermoscopy": ["scale"], "case-d20261224-10": ["scale"]
  };
}(typeof window === "undefined" ? globalThis : window));
