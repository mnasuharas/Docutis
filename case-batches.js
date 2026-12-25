/* Case batches added from 25 December 2026. Loads after case-data.js and extends the same registry; earlier records are untouched.
   Kept apart so that screens without these cases do not download them. Educational drafts; clinician review required. */
(function () {
  "use strict";
  /* Each batch: letter, date, group, image folder, articles, then rows.
     Article: creator, journal, PMC ID, DOI, licence, consent statement.
     Row: article, label, disease ID, category, level, method, histopathology source, site, Fitzpatrick type stated by the article,
     title, two observations, teaching line, comparison line, evidence notes, then the images
     (c = clinical or d = dermoscopy, figure, panel, width, height, 1 when author marks remain). File names, crop boxes and SHA-256 values are in acquisition-ledger.js. */
  const batches = [
    /* BATCHES */
  ];
  const levels = { i: "introductory", m: "intermediate", a: "advanced" };
  const methods = { h: "histopathology", l: "laboratory_test", c: "clinical_diagnosis", e: "expert_diagnosis" };
  const licenses = { "CC BY 4.0": "by/4.0/", "CC BY 3.0": "by/3.0/", "CC BY-SA 4.0": "by-sa/4.0/", "CC0 1.0": "" };
  const caution = "Source evidence and Docutis clinician review are separate; this case is an educational draft.";
  const limits = "The images cannot show itch, pain, change over time, exposure history or test results.";
  const addedInformation = "Dermoscopy adds color, scale and vessel detail to the clinical overview; it does not replace a laboratory test or biopsy.";
  const pending = { monograph: false, reviewStatus: "clinician review required", clinicalReview: null };
  const number = index => String(index + 1).padStart(2, "0");
  const freeze = value => {
    if (value && typeof value === "object" && !Object.isFrozen(value)) { Object.values(value).forEach(freeze); Object.freeze(value); }
    return value;
  };
  const cases = [], pairs = [], comparisons = [], diagnoses = [];

  batches.forEach(({ letter, date, folder, articles, newDiagnoses, contrasts, rows, comparisonTexts }) => {
    const stamp = `${letter}${date.replaceAll("-", "")}`;
    newDiagnoses.forEach(([id, name, pole, mimicGroup]) => diagnoses.push({
      id, name, pole, ...(mimicGroup ? { mimicGroup } : {}), ...pending, limitation: "Teaching diagnosis for case linkage. Not a condition monograph and not a treatment record."
    }));
    rows.forEach((row, index) => {
      const [article, label, diseaseId, category, level, method, tissueSource, site, skinType, title, first, second, lesson, contrast, notes, ...files] = row;
      const nn = number(index), base = `${stamp}-${nn}`, id = `case-${base}`, at = Math.floor(index / 2);
      const [creator, journal, pmc, doi, license, consentBasis] = articles[article];
      const partner = rows[index % 2 ? index - 1 : index + 1];
      const [shared, commonTrap] = comparisonTexts[at];
      const comparisonId = `cmp-${stamp}-${number(at)}`;
      const isPair = files.length === 2;
      const types = files.map(file => file[0] === "d" ? "dermoscopy" : "clinical");
      const imageIds = types.map(type => `img-${base}-${type}`);
      const texts = [first, second];
      const licenseUrl = license === "CC0 1.0" ? "https://creativecommons.org/publicdomain/zero/1.0/" : `https://creativecommons.org/licenses/${licenses[license]}`;
      const images = files.map(([, figure, panel, width, height, marks], fileIndex) => {
        const place = `${figure}${panel ? ` ${panel}` : ""}`;
        const description = isPair ? texts[fileIndex] : first;
        return {
          id: imageIds[fileIndex], type: types[fileIndex], src: `assets/media/cases/${folder}/${nn}-${types[fileIndex]}.webp`,
          dimensions: { width, height }, alt: description, caption: description,
          source: `${creator}, ${journal}, ${place} (${pmc})`, sourceUrl: `https://doi.org/${doi}`, creator, license, licenseUrl,
          attribution: `${creator}, ${journal}, ${place}, https://doi.org/${doi}. ${license}. Docutis cropped and re-encoded for web use.`,
          attributionRequired: true, modificationStatus: "cropped",
          modificationsNotes: `Cropped to one panel without upscaling, long edge maximum 1600 px, WebP, metadata stripped, output ${width} by ${height} px.${marks ? " Marks printed by the authors were kept." : ""} Source file, crop box and SHA-256 values are in acquisition-ledger.js.`,
          accessDate: date, metadataCheckedAt: date, sourceVerificationStatus: "verified", patientIdentifiable: false,
          consentBasis: `${consentBasis} Stored frame inspected; the person is not recognizable from it.`,
          verificationMethod: "AI-assisted check of the article text, license and image; not clinician review",
          verificationEvidence: `${pmc}, ${place}: license, consent statement, caption and case text read in the open-access full text.`
        };
      });
      const observations = texts.map((text, textIndex) => ({ id: `obs-${base}-${textIndex + 1}`, kind: "observation", modality: types[textIndex] || types[0], text }));
      const truth = { confirmedDiagnosis: label, confirmationMethod: methods[method], confirmationNotes: notes, confidenceNote: caution };
      if (tissueSource) truth.histopathologySource = tissueSource;
      const criteria = isPair && tissueSource ? ["histopath_confirmed_pair"] : [];
      const reasons = isPair && tissueSource ? [`Existing source_documented_pair registry and ${tissueSource} histopathology confirmation; no slide or report is newly inferred.`] : [];
      const contrastName = contrasts[at];
      if (contrastName === "mimic") { criteria.push("inflammatory_infectious_contrast"); reasons.push(`Existing infection versus inflammation comparison: ${comparisonId}.`); }
      if (contrastName === "pole") { criteria.push("benign_malignant_contrast"); reasons.push(`Existing opposite-pole comparison: ${comparisonId}.`); }
      const item = {
        id, slug: base, title, diagnosisLabel: label, diseaseId, category, educationalLevel: levels[level],
        caseType: isPair ? "clinical_dermoscopic" : types[0] === "dermoscopy" ? "dermoscopic" : "clinical",
        patientContext: { anatomicalSite: site, ...(skinType ? { presentationNotes: `The source records Fitzpatrick skin type ${skinType}.` } : {}) },
        images, diagnosticGroundTruth: truth, observations,
        interpretations: [{ id: `int-${base}`, kind: "interpretation", relatedObservationIds: observations.map(entry => entry.id), text: lesson }],
        dermoscopicFeatures: [],
        differentials: [{ diagnosis: partner[1], supportingFeatures: [shared], contradictingFeatures: [contrast], teachingDistinction: lesson }],
        teachingPoints: [{ id: `tp-${base}-a`, title: "Describe before interpreting", text: lesson }, { id: `tp-${base}-b`, title: "Keep evidence levels separate", text: notes }],
        compareWith: [comparisonId], recordedScreeningDecision: null, patterns: [], annotations: [], localization: null,
        reviewStatus: "clinician review required", clinicalReview: null,
        clinicalAction: "For clinical assessment and management principles, consult the linked condition record and current guidance; these images do not define a treatment protocol.",
        valueGate: criteria.length ? { criteria, diagnosticStructures: [], comparisonIds: contrastName ? [comparisonId] : [], justification: reasons.join(" ") }
          : { criteria: ["needs_review"], diagnosticStructures: [], comparisonIds: [], justification: "Look-alike comparison inside one diagnostic group; the owner decides whether it stays in the library." }
      };
      if (isPair) {
        item.pairedModality = {
          clinicalObservation: first, dermoscopicObservation: second, addedValue: addedInformation, reasoningImpact: lesson, limits,
          informationGain: "dermoscopy_adds_support", informationGainNote: lesson,
          comparison: { clinicalClue: first, dermoscopicClue: second, addedInformation, diagnosticConflict: limits, teachingRule: lesson }
        };
        item.modalityIntegration = `${first} ${second}`;
      }
      cases.push(item);
      const single = types[0] === "dermoscopy" ? ["dermoscopic image", "clinical photograph"] : ["clinical photograph", "dermoscopic image"];
      pairs.push({
        caseId: id, provenance: isPair ? "source_documented_pair" : "not_paired",
        basis: isPair ? `${pmc} presents both images as the same case or the same figure series; the article does not state that both frames show the identical spot.`
          : `Only a ${single[0]} is stored. No ${single[1]} of this lesion is in the registry, so the case is not a pair.`,
        clinicalImageIds: imageIds.filter((value, position) => types[position] === "clinical"), dermoscopicImageIds: imageIds.filter((value, position) => types[position] === "dermoscopy"),
        informationGain: isPair ? "dermoscopy_adds_support" : null, informationGainNote: isPair ? lesson : null
      });
      if (index % 2) return;
      comparisons.push({
        id: comparisonId, caseIdA: id, caseIdB: `case-${stamp}-${number(index + 1)}`, sharedFeatures: [shared], favouringA: [contrast], favouringB: [partner[13]],
        discriminator: null, commonTrap, limits: "Different people; these frame-specific differences are teaching observations, not validated diagnostic rules."
      });
    });
  });

  const registry = window.DOCUTIS_CASES;
  const add = (list, extra) => Object.freeze([...list, ...extra.map(freeze)]);
  window.DOCUTIS_CASES = Object.freeze({
    ...registry, cases: add(registry.cases, cases), comparisons: add(registry.comparisons, comparisons),
    pairProvenance: add(registry.pairProvenance, pairs), teachingDiagnoses: add(registry.teachingDiagnoses, diagnoses)
  });
}());
