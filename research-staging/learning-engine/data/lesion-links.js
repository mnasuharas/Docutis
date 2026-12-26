/* Case ids that show the same lesion. Only entries with verified: true are linked. Evidence: reports/BLIND-ASSESSMENT-RULES.md */
(function (root, factory) {
  "use strict";
  if (typeof module === "object" && module.exports) module.exports = factory();
  else (root.DLE = root.DLE || {}).lesionLinks = factory();
})(typeof window !== "undefined" ? window : globalThis, () => Object.freeze([
  { lesionId: "case-g26-01", caseIds: ["case-g26-01", "case-b20261202-12"], verified: true, source: "https://doi.org/10.3390/life14060659", panels: "Figure 2, panels a and b",
    basis: "Same article, figure, panels, age, sex, site and 10 mm size; both crops show the same frame at different resolution." },
  { lesionId: "case-g26-02", caseIds: ["case-g26-02", "case-b20261202-13"], verified: true, source: "https://doi.org/10.3390/life14060659", panels: "Figure 2, panels c and d",
    basis: "Same article, figure, panels, age, sex, site and 8 mm size; both crops show the same frame at different resolution." }
]));
