/* Evidence rules of the dermoscopy engine.
   Five levels stay separate. No function here raises a finding from one level to the next.
   Case evidence is read from the existing case record at run time; nothing is inferred from a diagnosis.
   Pilot cases may add statements that the original publication or the record text makes about the same lesion
   (pilot-map.js, SOURCE_EVIDENCE). They stay at level 3 and never replace a finding of the record. */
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

  // Locators only. Quotes stay in pilot-map.js, so evidence never carries free text before the reveal.
  const sourceOf = row => Object.freeze({ publication: row.publication ? Object.freeze({ doi: row.publication.doi, locator: row.publication.locator }) : null, recordPath: row.recordText ? row.recordText.path : null });

  const linksOf = library => library ? library.links || library : [];

  function spatialRegions(image, structureId) {
    // Same conditions as the shared viewer: reviewed, approved, natural pixels, bound to this file.
    return (image.annotations || []).filter(mark => mark && mark.reviewStatus === REVIEWED && mark.decision === "approved" &&
      mark.reviewId && mark.imageId === image.id && mark.source === image.src && mark.sourceFingerprint &&
      mark.coordinateSpace === "natural-pixels" && mark.patternId === structureId);
  }

  // Reads "observations.obs-1.text" or "patterns.pat-1.specificityNote". Lists are addressed by id or by position.
  function textAt(record, path) {
    return path.split(".").reduce((value, key) => value == null ? value
      : Array.isArray(value) ? value.find(row => row && row.id === key) || value[key] : value[key], record);
  }
  /* Statements that were reconciled by hand for one exact image. A set is ignored as soon as the image, its file or
     the reconciled patterns differ, and a record statement as soon as its wording is gone. */
  function supplements(record, dermoscopy) {
    const pilot = root.DOCUTIS_DERMO_PILOT, set = pilot && pilot.SOURCE_EVIDENCE && pilot.SOURCE_EVIDENCE[record.id];
    if (!set) return { statements: [], context: [] };
    const image = dermoscopy.find(row => row.id === set.imageId && row.src === set.imageSrc);
    const known = new Set((record.patterns || []).map(row => row.id));
    if (!image || !set.reconciledWith.every(id => known.has(id))) return { statements: [], context: [] };
    const holds = row => !row.recordText || String(textAt(record, row.recordText.path) || "").includes(row.recordText.quote);
    return { statements: set.statements.filter(holds), context: set.context.filter(holds) };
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
    const extra = supplements(record, dermoscopy), present = new Set(findings.map(row => row.structureId));
    for (const row of extra.statements) {
      const structure = KB.get(row.structureId);
      // A linked finding of the record always wins. A gap is filled, never overwritten.
      if (!structure || !STATUSES.includes(row.status) || present.has(structure.id)) continue;
      present.add(structure.id);
      findings.push(Object.freeze({
        structureId: structure.id, canonicalId: structure.canonicalId || null, casePatternId: null, sourceStatementId: row.id, status: row.status,
        weight: null, imageId: null, level: "case_documented", clinicianReviewed: false,
        basis: row.publication ? "publication" : "record_text", conflict: !!row.conflict, source: sourceOf(row)
      }));
    }
    return Object.freeze({
      kind: "case_evidence", caseId: record.id, context: Object.freeze(extra.context.map(row => Object.freeze({ structureId: row.structureId, relation: row.relation, source: sourceOf(row) }))),
      findings: Object.freeze(findings), unlinked: Object.freeze(unlinked), excluded: Object.freeze(excluded),
      dermoscopyImageIds: Object.freeze(dermoscopy.map(image => image.id)),
      caseReviewStatus: record.reviewStatus || null, clinicianReviewed: caseReviewed,
      confirmationMethod: (record.diagnosticGroundTruth || {}).confirmationMethod || null,
      revealed: false
    });
  }

  const EMPTY = Object.freeze({
    kind: "case_evidence", caseId: null, context: Object.freeze([]), findings: Object.freeze([]), unlinked: Object.freeze([]), excluded: Object.freeze([]),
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
      need(!!item.casePatternId || !!item.sourceStatementId, "Case evidence needs the case pattern or the source statement it comes from");
      need(STATUSES.includes(item.status), "Case evidence needs a recorded status");
      need(item.derivedFrom !== "diagnosis", "A finding must not be derived from the diagnosis");
      need(item.sourceModality === undefined || item.sourceModality === "dermoscopy", "Dermoscopic findings need a dermoscopic image");
    }
    if (level.rank === 3) need(item.clinicianReviewed !== true, "Level 3 is not clinician reviewed");
    if (item.sourceStatementId) need(level.rank === 3, "A source statement never reaches image or spatial evidence");
    if (level.rank >= 4) {
      need(!!item.imageId, "Image evidence needs the exact image id");
      need(item.clinicianReviewed === true && !!item.reviewId, "Image evidence needs a clinician review id");
    }
    if (level.rank === 5) need(item.region && item.region.coordinateSpace === "natural-pixels" && !!item.region.sourceFingerprint,
      "Spatial evidence needs a region in natural pixels bound to the file");
    if (level.rank < 5) need(!item.region, "Only spatial evidence may carry a region");
    return Object.freeze({ valid: errors.length === 0, errors: Object.freeze(errors) });
  }

  root.DOCUTIS_DERMO_EVIDENCE = Object.freeze({ LEVELS, LEVEL_IDS, CERTAINTY, STATUSES, REVIEWED, EMPTY, fromCase, reveal, validate, spatialRegions, textAt });
})(typeof window !== "undefined" ? window : globalThis);
