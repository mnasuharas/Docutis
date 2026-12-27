/* Evidence rules of the dermoscopy engine.
   Five levels stay separate. No function here raises a finding from one level to the next.
   Case evidence is read from the existing case record at run time; nothing is copied or inferred from a diagnosis. */
(function (root) {
  "use strict";
  const KB = root.DOCUTIS_DERMO_KB;
  const t = (en, tr, de) => Object.freeze({ en, tr, de });

  const LEVELS = Object.freeze({
    literature: Object.freeze({ rank: 1, id: "literature", label: t("Described in the literature", "Literatürde tanımlı", "In der Literatur beschrieben") }),
    association: Object.freeze({ rank: 2, id: "association", label: t("Associated with a diagnosis", "Bir tanıyla ilişkili", "Mit einer Diagnose assoziiert") }),
    case_documented: Object.freeze({ rank: 3, id: "case_documented", label: t("Documented in this case, not clinician reviewed", "Bu vakada belgelenmiş, hekim onayı yok", "In diesem Fall dokumentiert, nicht ärztlich geprüft") }),
    image_confirmed: Object.freeze({ rank: 4, id: "image_confirmed", label: t("Confirmed on this exact image by a clinician", "Bu görüntüde hekim tarafından doğrulanmış", "Auf genau diesem Bild ärztlich bestätigt") }),
    spatial: Object.freeze({ rank: 5, id: "spatial", label: t("Clinician-reviewed region on this image", "Bu görüntüde hekimce onaylı bölge", "Ärztlich geprüfte Region auf diesem Bild") })
  });
  const LEVEL_IDS = Object.freeze(Object.keys(LEVELS));

  // What a case record says about a structure. "not_visible" is explicit negative evidence for one frame only.
  const CERTAINTY = Object.freeze({
    clearly_visible: "present", probably: "probable", uncertain: "uncertain", not_visible: "absent_in_frame"
  });
  const STATUSES = Object.freeze(["present", "probable", "uncertain", "absent_in_frame"]);
  const REVIEWED = "clinician reviewed";

  const linksOf = library => library ? library.links || library : [];

  function spatialRegions(image, structureId) {
    // Same conditions as the shared viewer: reviewed, approved, natural pixels, bound to this file.
    return (image.annotations || []).filter(mark => mark && mark.reviewStatus === REVIEWED && mark.decision === "approved" &&
      mark.reviewId && mark.imageId === image.id && mark.source === image.src && mark.sourceFingerprint &&
      mark.coordinateSpace === "natural-pixels" && mark.patternId === structureId);
  }

  /* record: one case record. library: DOCUTIS_PATTERNS or its links array. */
  function fromCase(record, library) {
    const links = new Map(linksOf(library).map(link => [link.casePatternId, link.canonicalId]));
    const dermoscopy = (record.images || []).filter(image => image.type === "dermoscopy");
    const caseReviewed = record.reviewStatus === REVIEWED && !!record.clinicalReview;
    const findings = [], unlinked = [], excluded = [];
    for (const item of record.patterns || []) {
      const canonicalId = links.get(item.id) || null;
      if (item.modality !== "dermoscopy") {
        excluded.push({ casePatternId: item.id, reason: item.modality === "clinical" ? "clinical_photograph" : "not_a_skin_structure" });
        continue;
      }
      const status = CERTAINTY[item.certainty] || null;
      const structure = canonicalId && KB.byCanonical(canonicalId);
      if (!structure || !status) {
        unlinked.push({ casePatternId: item.id, canonicalId, status, reason: !status ? "certainty_not_recorded" : canonicalId ? "outside_knowledge_base" : "no_canonical_link" });
        continue;
      }
      // Level 4 needs a reviewed case and a pattern that names the image. One image in the case is not enough.
      const image = dermoscopy.find(row => row.id === item.imageId) || null;
      const confirmed = caseReviewed && !!image;
      const regions = image ? spatialRegions(image, canonicalId) : [];
      findings.push(Object.freeze({
        structureId: structure.id, canonicalId, casePatternId: item.id, status,
        weight: item.weight || null, imageId: image ? image.id : null,
        level: regions.length ? "spatial" : confirmed ? "image_confirmed" : "case_documented",
        clinicianReviewed: confirmed || regions.length > 0
      }));
    }
    return Object.freeze({
      kind: "case_evidence", caseId: record.id,
      findings: Object.freeze(findings), unlinked: Object.freeze(unlinked), excluded: Object.freeze(excluded),
      dermoscopyImageIds: Object.freeze(dermoscopy.map(image => image.id)),
      caseReviewStatus: record.reviewStatus || null, clinicianReviewed: caseReviewed,
      confirmationMethod: (record.diagnosticGroundTruth || {}).confirmationMethod || null,
      revealed: false
    });
  }

  const EMPTY = Object.freeze({
    kind: "case_evidence", caseId: null, findings: Object.freeze([]), unlinked: Object.freeze([]), excluded: Object.freeze([]),
    dermoscopyImageIds: Object.freeze([]), caseReviewStatus: null, clinicianReviewed: false, confirmationMethod: null, revealed: false
  });

  /* Diagnosis teaching enters only through this call, which the interface makes after the learner has committed.
     It references existing record fields and keeps their wording. */
  function reveal(evidence, record) {
    if (!evidence || evidence.caseId !== record.id) throw new Error("Evidence and record belong to different cases");
    // One source writes the recorded label with an addition in brackets and the differential without it.
    const options = (record.differentials || []).map(row => row.diagnosis);
    const recorded = options.find(name => name === record.diagnosisLabel) || options.find(name => record.diagnosisLabel.startsWith(name + " (")) || null;
    return Object.freeze({
      ...evidence, revealed: true, diagnosisLabel: record.diagnosisLabel, diseaseId: record.diseaseId,
      differentials: Object.freeze((record.differentials || []).map(row => Object.freeze({
        diagnosis: row.diagnosis, isRecordedDiagnosis: row.diagnosis === recorded,
        supporting: Object.freeze([...(row.supportingFeatures || [])]),
        contradicting: Object.freeze([...(row.contradictingFeatures || [])]),
        distinction: row.teachingDistinction || null
      }))),
      closestMimic: record.closestMimic || null, trap: record.diagnosticTrap || null,
      notes: Object.freeze(Object.fromEntries((record.patterns || []).map(item => [item.id, item.specificityNote || null])))
    });
  }

  /* Checks one evidence statement. Returns { valid, errors }. It never repairs or upgrades a statement. */
  function validate(item) {
    const errors = [];
    const need = (ok, message) => { if (!ok) errors.push(message); };
    need(item && typeof item === "object", "Evidence must be an object");
    if (errors.length) return Object.freeze({ valid: false, errors: Object.freeze(errors) });
    const level = LEVELS[item.level], structure = KB.get(item.structureId);
    need(level, "Unknown evidence level");
    need(structure, "Unknown structure");
    if (!level) return Object.freeze({ valid: false, errors: Object.freeze(errors) });
    const references = item.referenceIds || [];
    const bibliography = root.DOCUTIS_DERMO_BIBLIOGRAPHY;
    if (level.rank <= 2) {
      need(references.length > 0, "Literature statements need a reference");
      if (bibliography) references.forEach(id => need(bibliography.has(id), "Unknown reference: " + id));
      need(!item.caseId && !item.imageId && !item.region, "A literature statement cannot name a case, an image or a region");
      if (level.rank === 2) need(item.diagnosisId && KB.DIAGNOSES[item.diagnosisId], "An association needs a known diagnosis");
    }
    if (level.rank >= 3) {
      need(/^case-[\w-]+$/.test(item.caseId || ""), "Case evidence needs a case id");
      need(!!item.casePatternId, "Case evidence needs the case pattern it comes from");
      need(STATUSES.includes(item.status), "Case evidence needs a recorded status");
      need(item.derivedFrom !== "diagnosis", "A finding must not be derived from the diagnosis");
      need(item.sourceModality === undefined || item.sourceModality === "dermoscopy", "Dermoscopic findings need a dermoscopic image");
    }
    if (level.rank === 3) need(item.clinicianReviewed !== true, "Level 3 is not clinician reviewed");
    if (level.rank >= 4) {
      need(!!item.imageId, "Image evidence needs the exact image id");
      need(item.clinicianReviewed === true && !!item.reviewId, "Image evidence needs a clinician review id");
    }
    if (level.rank === 5) need(item.region && item.region.coordinateSpace === "natural-pixels" && !!item.region.sourceFingerprint,
      "Spatial evidence needs a region in natural pixels bound to the file");
    if (level.rank < 5) need(!item.region, "Only spatial evidence may carry a region");
    return Object.freeze({ valid: errors.length === 0, errors: Object.freeze(errors) });
  }

  root.DOCUTIS_DERMO_EVIDENCE = Object.freeze({ LEVELS, LEVEL_IDS, CERTAINTY, STATUSES, REVIEWED, EMPTY, fromCase, reveal, validate, spatialRegions });
})(typeof window !== "undefined" ? window : globalThis);
