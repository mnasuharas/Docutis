/* Guided practice reads the same case records and pattern links as Focus.
   No clinical findings or image rectangles are inferred from the diagnosis. */
(function (root) {
  "use strict";
  const ids = Object.freeze([
    "case-g25-01", "case-m20261224-04", "case-g27-05", "case-g25-05", "case-m20261224-06",
    "case-g27-04", "case-m20261224-11", "case-g25-02", "case-g27-06", "case-g26-07"
  ]);

  // The standalone reader loads case dictionaries without the full reference UI.
  const extraTerms = {
    tr: { "Onychomycosis": "Onikomikoz", "Lentigo maligna": "Lentigo maligna" },
    de: {
      "Onychomycosis": "Onychomykose",
      "Lentigo maligna": "Lentigo maligna",
      "Lentigo maligna (melanoma in situ)": "Lentigo maligna (Melanoma in situ)",
      "Lentiginous melanocytic nevus with cytologic atypia": "Lentiginöser melanozytärer Nävus mit zytologischer Atypie",
      "Solar lentigo": "Solare Lentigo",
      "Pigmented actinic keratosis": "Pigmentierte aktinische Keratose",
      "Nail-unit melanoma": "Melanom der Nageleinheit",
      "Nail matrix nevus": "Nagelmatrixnävus",
      "Invasive melanoma": "Invasives Melanom",
      "Melanoma in situ": "Melanoma in situ"
    }
  };

  function choices(record, translate) {
    // One source uses the shorter label for the same diagnosis in its differential list.
    const expected = record.id === "case-g25-05" ? "Lentigo maligna" : record.diagnosisLabel;
    const rows = [...record.differentials].sort((a, b) =>
      a.diagnosis < b.diagnosis ? -1 : a.diagnosis > b.diagnosis ? 1 : 0);
    const key = rows.findIndex(row => row.diagnosis === expected);
    if (key < 0 || rows.length < 2) throw new Error("No matching differential for " + record.id);
    const options = rows.map((row, i) => ({ id: "option-" + i, label: translate(row.diagnosis) }));
    if (new Set(options.map(o => o.label)).size !== rows.length) throw new Error("Ambiguous options");
    return {
      options,
      correctId: options[key].id,
      diagnosis: translate(record.diagnosisLabel),
      differentials: rows.flatMap((row, i) => i === key ? [] : [{
        ...options[i], reason: translate(row.teachingDistinction)
      }])
    };
  }

  function structures(record, lang, translate) {
    const library = root.GUIDED_PATTERNS;
    const links = root.DOCUTIS_PATTERNS.links;
    return record.patterns.flatMap(item => {
      if (item.modality !== "dermoscopy" || item.certainty !== "clearly_visible") return [];
      const id = links.find(link => link.casePatternId === item.id)?.canonicalId;
      if (!id || !library.ids.includes(id)) return [];
      return [{ id, label: library.label(id, lang), note: translate(item.specificityNote) }];
    });
  }

  async function load(id, lang = "en") {
    if (!ids.includes(id)) throw new Error("Unknown guided case");
    const record = await root.DOCUTIS_LOAD_CASE_RECORD(id);
    const images = record.images.filter(i => i.type === "dermoscopy");
    if (record.id !== id || images.length !== 1 || !root.DOCUTIS_QUARANTINE.playable(record.images)) {
      throw new Error("Guided image unavailable");
    }
    const dictionary = lang === "de" ? root.DOCUTIS_GERMAN_CASE_LOCALE :
      lang === "tr" ? root.DOCUTIS_CASE_PROSE_LOCALE : null;
    const translate = value => dictionary?.[value] || extraTerms[lang]?.[value] || value;
    const evidence = {
      histopathology: ["Histopathology reported by source", "Kaynakta histopatoloji bildirilmiş", "Histopathologie laut Quelle"],
      clinical_diagnosis: ["Clinical diagnosis in source", "Kaynaktaki klinik tanı", "Klinische Diagnose laut Quelle"]
    }[record.diagnosticGroundTruth.confirmationMethod];
    const image = images[0];
    return {
      id, image, clinical: record.images.find(i => i.type === "clinical"),
      ...choices(record, translate),
      reasoning: translate(record.teachingPoints[0].text),
      verification: evidence[lang === "tr" ? 1 : lang === "de" ? 2 : 0] + " · " +
        translate(record.teachingPoints.at(-1).text),
      sourceUrl: image.sourceUrl,
      structures: structures(record, lang, translate),
      regions: image.annotations || []
    };
  }
  root.DOCUTIS_GUIDED_DATA = Object.freeze({ ids, load });
})(window);
