/* Case ids that show the same photographed lesion.
   Curated by hand: an entry needs documented evidence from the source and nothing here is inferred at run time.
   Sharing an article, a figure, a diagnosis or a patient is not enough. Both case records stay in the library. */
(function (root, factory) {
  "use strict";
  const api = factory();
  if (typeof module === "object" && module && module.exports) module.exports = api;
  if (root) root.DOCUTIS_LESIONS = api;
})(typeof window !== "undefined" ? window : null, function () {
  "use strict";

  // The first case id is the one offered when a session may show the lesion only once.
  const LINKS = Object.freeze([
    {
      lesionId: "case-g26-01", caseIds: ["case-g26-01", "case-b20261202-12"], verified: true,
      source: "https://doi.org/10.3390/life14060659", panels: "Figure 2, panels a and b",
      basis: "Same article, figure, panels, age, sex, site and 10 mm size. Both crops show the same frames at different resolution."
    },
    {
      lesionId: "case-g26-02", caseIds: ["case-g26-02", "case-b20261202-13"], verified: true,
      source: "https://doi.org/10.3390/life14060659", panels: "Figure 2, panels c and d",
      basis: "Same article, figure, panels, age, sex, site and 8 mm size. Both crops show the same frames at different resolution."
    }
  ].map(row => Object.freeze({ ...row, caseIds: Object.freeze(row.caseIds) })));

  const byCase = new Map();
  for (const row of LINKS) if (row.verified === true) for (const id of row.caseIds) byCase.set(id, row);

  const idOf = caseId => byCase.get(caseId)?.lesionId || caseId;
  const members = caseId => byCase.get(caseId)?.caseIds || [caseId];
  const same = (a, b) => idOf(a) === idOf(b);

  /* One case id per lesion, at the position where the lesion first appears.
     Order of choice: an id in `keep`, then the first id of the link, then whichever id is in the list. */
  function unique(caseIds, keep = []) {
    const list = [...new Set(caseIds || [])], present = new Set(list), done = new Set();
    return list.flatMap(id => {
      const lesion = idOf(id);
      if (done.has(lesion)) return [];
      done.add(lesion);
      const options = members(id).filter(item => present.has(item));
      return [keep.find(item => options.includes(item)) || options[0]];
    });
  }

  return Object.freeze({ LINKS, idOf, members, same, unique });
});
