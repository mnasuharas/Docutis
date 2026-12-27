/* Case eligibility for guided dermoscopy. Shared by engine.js and audit-cases.js.
   Class A means that the data are complete. It is not a clinical approval: that needs a physician decision.
   The diagnosis is used for scope and for leakage checks only, never to infer a finding. */
(function (root) {
  "use strict";
  const KB = root.DOCUTIS_DERMO_KB, E = root.DOCUTIS_DERMO_EVIDENCE, P = root.DOCUTIS_DERMO_PATHWAYS;
  const CLASSES = Object.freeze({
    A: "Ready for guided educational assessment", B: "Suitable for partially guided assessment",
    C: "Requires additional clinical review or annotations", D: "Not suitable for guided dermoscopy"
  });
  // The pathways cover tumours and pigmented or nail lesions. General dermatology follows other parameters.
  const OUT_OF_SCOPE = /infection|psoriasis|eczema|dermatitis|hair loss|eruption|pigment loss|keratinization|congenital skin/i;
  const STRONG_SOURCES = Object.freeze(["histopathology", "clinical_diagnosis", "laboratory_test"]);
  const STOP = new Set(["with", "nail", "unit", "skin", "type", "situ", "benign", "lesion", "cell", "invasive", "large", "small", "like", "case", "disease", "plaque", "pigmented", "acral", "common", "basal", "blue", "vascular"]);

  function leakage(record) {
    const words = String(record.diagnosisLabel || "").toLowerCase().match(/[a-z]{4,}/g) || [];
    const keys = words.filter(word => !STOP.has(word));
    const places = {
      title: record.title, slug: record.slug, observationPrompts: (record.observationPrompts || []).join(" "), hints: (record.hints || []).join(" "),
      imageAlt: record.images.map(image => image.alt).join(" "), imageCaption: record.images.map(image => image.caption).join(" "),
      imagePath: record.images.map(image => image.src).join(" "), presentationNotes: (record.patientContext || {}).presentationNotes
    };
    return Object.keys(places).filter(name => keys.some(word => new RegExp("\\b" + word).test(String(places[name] || "").toLowerCase())));
  }

  /* options: { library, isHidden(src), fileExists(src) } */
  function classify(record, options = {}) {
    const images = record.images || [], dermoscopy = images.filter(image => image.type === "dermoscopy");
    const hidden = src => root.DOCUTIS_QUARANTINE?.isHidden(src) || options.isHidden?.(src), exists = options.fileExists || (() => true);
    const accessible = dermoscopy.filter(image => image.src && !hidden(image.src) && exists(image.src));
    const evidence = E.fromCase(record, options.library || []);
    const site = P.siteCode((record.patientContext || {}).anatomicalSite);
    const freeText = (record.observations || []).filter(row => row.modality === "dermoscopy");
    const documented = evidence.findings.filter(row => row.status === "present");
    // A reviewed flag alone does not bind geometry to a usable image.
    const spatial = accessible.some(image => image.sourceFingerprint && image.dimensions &&
      documented.some(f => f.imageId === image.id && f.level === "spatial" &&
        E.spatialRegions(image, f.canonicalId).some(mark =>
          mark.imageDimensions?.width === image.dimensions.width &&
          mark.imageDimensions?.height === image.dimensions.height &&
          root.DOCUTIS_VIEWER?.validateAnnotationRecord(mark, image.id, { sourceFingerprint: image.sourceFingerprint }))));
    const method = (record.diagnosticGroundTruth || {}).confirmationMethod || null;
    const reasons = [], missing = [];

    if (!evidence.findings.length) missing.push("canonical_dermoscopic_structure");
    if (!freeText.length) missing.push("dermoscopic_observation_text");
    if (["unknown", "head_neck", "foot_hand_unspecified"].includes(site)) missing.push("specific_anatomical_site");
    if ((record.differentials || []).length < 2) missing.push("second_differential");
    if (!evidence.clinicianReviewed) missing.push("clinician_review");
    if (!spatial) missing.push("clinician_reviewed_annotation");
    if (!STRONG_SOURCES.includes(method)) missing.push("stronger_diagnostic_confirmation");
    missing.push(...(dermoscopy.length && dermoscopy.every(image => image.polarisation) ? [] : ["light_mode"]));

    let grade;
    if (!dermoscopy.length) { grade = "D"; reasons.push("no_dermoscopic_image"); }
    else if (images.some(image => hidden(image.src))) { grade = "D"; reasons.push("quarantined_case_image"); }
    else if (!accessible.length) { grade = "D"; reasons.push("dermoscopic_image_not_accessible"); }
    else if (OUT_OF_SCOPE.test(record.category || "")) { grade = "D"; reasons.push("outside_tumour_and_pigment_pathways"); }
    else if (documented.length && STRONG_SOURCES.includes(method) && (record.differentials || []).length >= 2) { grade = "A"; reasons.push("documented_structure_with_source_confirmation"); }
    else if (documented.length || evidence.findings.length) { grade = "B"; reasons.push("documentation_incomplete_for_full_guidance"); }
    else if (freeText.length && STRONG_SOURCES.includes(method)) { grade = "B"; reasons.push("free_text_observation_without_canonical_link"); }
    else { grade = "C"; reasons.push(freeText.length ? "weak_diagnostic_confirmation" : "no_dermoscopic_observation"); }

    const usable = grade !== "D";
    return Object.freeze({
      caseId: record.id, class: grade, classLabel: CLASSES[grade], reasons: Object.freeze(reasons),
      modalities: Object.freeze([...new Set(images.map(image => image.type))].sort()),
      anatomicalSite: (record.patientContext || {}).anatomicalSite || null, siteCode: site,
      dermoscopyAccessible: accessible.length > 0,
      pathway: usable ? P.resolve({ siteCode: site, requestedPathway: null }, () => undefined).id : null,
      findings: evidence.findings, unlinked: evidence.unlinked, freeTextObservations: freeText.length,
      confirmationMethod: method, caseReviewStatus: record.reviewStatus || null, clinicianReviewed: evidence.clinicianReviewed,
      eligible: Object.freeze({
        guidedAssessment: grade === "A" || grade === "B",
        structureRecognition: usable && documented.length > 0,
        // Spatial tasks need a region that a clinician approved for this very image.
        spatialExercise: usable && spatial
      }),
      missing: Object.freeze(missing), leakage: Object.freeze(leakage(record))
    });
  }
  root.DOCUTIS_DERMO_ELIGIBILITY = Object.freeze({ CLASSES, STRONG_SOURCES, classify, leakage });
})(typeof window !== "undefined" ? window : globalThis);
