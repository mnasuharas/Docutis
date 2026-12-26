/* Which underlying lesion a case shows, and which diagnosis family it belongs to.
   READ-ONLY MIRROR: the links are maintained by the learning-engine research (research-staging/learning-engine/data/lesion-links.js,
   branch research/personal-learning-engine-v01, commit 89ca9b2). This file must never add a link of its own; a test compares both. */
(function (root) {
  "use strict";
  const LINKS = [
    { lesionId: "case-g26-01", caseIds: ["case-g26-01", "case-b20261202-12"], source: "https://doi.org/10.3390/life14060659" },
    { lesionId: "case-g26-02", caseIds: ["case-g26-02", "case-b20261202-13"], source: "https://doi.org/10.3390/life14060659" }
  ];
  const byCase = new Map(LINKS.flatMap(link => link.caseIds.map(id => [id, link.lesionId])));
  /* An unlinked case is its own lesion. Case identity and lesion identity stay separate. */
  const lesionOf = caseId => byCase.get(caseId) || caseId;
  /* Slugs follow the taxonomy of the learning engine; they are derived from the recorded source label. */
  const RULES = [
    ["lentigo-maligna", /lentigo maligna/i], ["melanoma", /melanoma/i], ["squamous-cell-carcinoma-in-situ", /in situ \(bowen/i], ["squamous-cell-carcinoma", /squamous cell/i], ["keratoacanthoma", /keratoacanthoma/i],
    ["basal-cell-carcinoma", /basal cell/i], ["trichoblastoma", /trichoblastoma/i], ["sebaceous-hyperplasia", /sebaceous/i], ["lichen-planus-like-keratosis", /lichen(oid)? planus-like|lichenoid/i], ["seborrheic-keratosis", /seborr/i], ["actinic-keratosis", /actinic/i],
    ["spitz-nevus", /spitz/i], ["blue-nevus", /blue n/i], ["benign-melanonychia", /melanosis/i], ["melanocytic-nevus", /n(a)?ev(us|i)/i], ["dermatofibrosarcoma-protuberans", /dermatofibrosarcoma/i], ["dermatofibroma", /dermatofibroma/i],
    ["solar-lentigo", /(solar|ink spot) lentigo/i], ["lentigo", /lentigo/i], ["cutaneous-haemorrhage", /h(a)?ematoma|h(a)?emorrhage/i], ["angiokeratoma", /angiokeratoma/i], ["psoriasis", /psoriasis/i], ["kaposi-sarcoma", /kaposi/i], ["pyogenic-granuloma", /pyogenic/i], ["lymphangioma", /lymphangioma/i]
  ];
  const familyOf = record => { const rule = RULES.find(([, test]) => test.test(record.sourceLabel)); if (!rule) throw new Error(`no family for ${record.sourceLabel}`); return rule[0]; };
  /* The learning engine (89ca9b2) keeps a lentigo without a stated type in one group with solar lentigo. The trainer shows it separately. */
  const groupOf = record => { const family = familyOf(record); return family === "lentigo" ? "solar-lentigo" : family; };
  root.DDX_LESIONS = { LINKS, lesionOf, familyOf, groupOf };
}(typeof window === "undefined" ? globalThis : window));
