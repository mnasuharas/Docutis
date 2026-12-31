/* Guided practice reads the same case records and pattern links as Focus.
   No clinical findings, pathways, or image rectangles are inferred from the diagnosis. */
(function (root) {
  "use strict";
  const ids = Object.freeze([
    "case-g25-01", "case-m20261224-04", "case-g27-05", "case-g25-05", "case-m20261224-06",
    "case-g27-04", "case-m20261224-11", "case-g25-02", "case-g27-06", "case-g26-07"
  ]);

  // The standalone reader loads case dictionaries without the full reference UI.
  const extraTerms = {
    tr: {
      "Onychomycosis": "Onikomikoz",
      "Lentigo maligna": "Lentigo maligna",
      "Right thigh": "Sağ uyluk",
      "Right lower leg": "Sağ alt bacak",
      "Posterior trunk": "Sırt / arka gövde",
      "Face, periorbital region": "Yüz, periorbital bölge",
      "Volar fingertip, acral skin": "Parmak ucu volar yüz, akral deri",
      "Palmar crease of the left fifth digit, palm side": "Sol 5. parmak palmar kıvrımı, avuç içi yüz",
      "Fingernail, nail unit": "El tırnağı, tırnak ünitesi",
      "Fifth left finger, nail unit": "Sol 5. parmak, tırnak ünitesi",
      "Nail unit of one digit": "Parmak tırnak ünitesi",
      "Great toe, nail unit": "Ayak başparmağı, tırnak ünitesi"
    },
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
      "Melanoma in situ": "Melanoma in situ",
      "Right thigh": "Rechter Oberschenkel",
      "Right lower leg": "Rechter Unterschenkel",
      "Posterior trunk": "Rücken / hinterer Stamm",
      "Face, periorbital region": "Gesicht, Periorbitalregion",
      "Volar fingertip, acral skin": "Volare Fingerkuppe, akrale Haut",
      "Palmar crease of the left fifth digit, palm side": "Palmare Beugefalte des linken Kleinfingers",
      "Fingernail, nail unit": "Fingernagel, Nageleinheit",
      "Fifth left finger, nail unit": "Linker Kleinfinger, Nageleinheit",
      "Nail unit of one digit": "Nageleinheit eines Fingers oder Zehs",
      "Great toe, nail unit": "Großzehe, Nageleinheit"
    }
  };

  // Derive anatomical site group strictly from documented anatomical metadata, never from diagnosis.
  function siteGroupFromMetadata(anatomicalSite) {
    if (typeof anatomicalSite !== "string" || !anatomicalSite.trim()) return "general";
    const s = anatomicalSite.toLowerCase();
    if (/\b(nail|ungual|subungual|fingernail|toenail|great toe.*nail)\b/.test(s)) return "nail";
    if (/\b(acral|volar|palm|palmar|plantar|sole|fingertip)\b/.test(s)) return "acral";
    if (/\b(face|facial|periorbital|cheek|nose|forehead|chin|ear|temple|eyelid|lip)\b/.test(s)) return "facial";
    return "general";
  }

  // Pilot case similarity graph derived solely from documented shared anatomical/pattern comparison groups.
  const relatedPilotMap = Object.freeze({
    "case-g25-01": ["case-g25-02", "case-m20261224-06"],
    "case-g25-02": ["case-g25-01", "case-m20261224-06"],
    "case-m20261224-06": ["case-g25-01", "case-g25-02"],
    "case-g26-04": ["case-g27-04", "case-g27-06"],
    "case-g27-04": ["case-g26-04"],
    "case-g25-05": ["case-g25-01", "case-g25-02"],
    "case-g27-05": ["case-g26-06", "case-g26-07", "case-g27-06"],
    "case-g26-06": ["case-g27-05", "case-g26-07"],
    "case-g26-07": ["case-g27-05", "case-g26-06", "case-g27-06"],
    "case-g27-06": ["case-g26-07", "case-g26-04", "case-g27-05"]
  });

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

  function structures(record, lang, translate, certainty = "clearly_visible") {
    const library = root.GUIDED_PATTERNS;
    const links = root.DOCUTIS_PATTERNS.links;
    const known = library.allIds || library.ids;
    return record.patterns.flatMap(item => {
      if (item.modality !== "dermoscopy" || item.certainty !== certainty) return [];
      const id = links.find(link => link.casePatternId === item.id)?.canonicalId;
      if (!id || !known.includes(id)) return [];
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
    const translate = value => !value ? "" : (dictionary?.[value] || extraTerms[lang]?.[value] || value);
    const confirmationMethod = record.diagnosticGroundTruth.confirmationMethod;
    const evidence = {
      histopathology: ["Histopathology reported by source", "Kaynakta histopatoloji bildirilmiş", "Histopathologie laut Quelle"],
      clinical_diagnosis: ["Clinical diagnosis in source", "Kaynaktaki klinik tanı", "Klinische Diagnose laut Quelle"]
    }[confirmationMethod];
    const image = images[0];
    const rawSite = record.patientContext?.anatomicalSite || "";
    const siteGroup = siteGroupFromMetadata(rawSite);
    const histopathology = record.images.find(i => i.type === "histopathology" && !root.DOCUTIS_QUARANTINE.isHidden(i.src)) || null;
    return {
      id,
      image,
      clinical: record.images.find(i => i.type === "clinical") || null,
      histopathology,
      anatomicalSiteRaw: rawSite,
      anatomicalSite: translate(rawSite),
      siteGroup,
      confirmationMethod,
      ...choices(record, translate),
      reasoning: translate(record.teachingPoints[0].text),
      takeHomeRule: record.takeHomeRule ? translate(record.takeHomeRule) : "",
      diagnosticTrap: record.diagnosticTrap ? translate(record.diagnosticTrap) : "",
      verification: evidence[lang === "tr" ? 1 : lang === "de" ? 2 : 0] + " · " +
        translate(record.teachingPoints.at(-1).text),
      sourceUrl: image.sourceUrl,
      structures: structures(record, lang, translate, "clearly_visible"),
      probableStructures: structures(record, lang, translate, "probably"),
      documentedAbsent: structures(record, lang, translate, "not_visible"),
      similarCases: (relatedPilotMap[id] || []).filter(cid => ids.includes(cid)),
      regions: image.annotations || []
    };
  }

  const api = Object.freeze({ ids, load, siteGroupFromMetadata });
  root.DOCUTIS_GUIDED_DATA = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof window !== "undefined" ? window : globalThis);
