/* Clinical Reasoning Quality Pilot (Phase 2.2 — Task 5)
   10 representative melanoma / melanocytic cases from CLINICAL_REVIEW_BACKLOG.md (51-case queue).
   STRICT GOVERNANCE:
   - All new synthesis is marked as unreviewed educational draft (reviewStatus: "clinician review required").
   - Every statement carries an explicit provenance tier:
     "source_documented" | "clinician_reviewed" | "draft_observation" | "disease_level" | "unavailable"
   - Zero items are marked "clinician_reviewed" until an authorized human clinician reviews and approves them. */
(function (root, factory) {
  "use strict";
  const api = factory();
  if (typeof module === "object" && module && module.exports) module.exports = api;
  if (root) root.DOCUTIS_REASONING_PILOT = api;
})(typeof window !== "undefined" ? window : (typeof globalThis !== "undefined" ? globalThis : null), function () {
  "use strict";

  const PROVENANCE_TIERS = Object.freeze({
    source_documented: {
      en: "Source-documented finding",
      tr: "Kaynakta belgelenmiş bulgu",
      de: "Quellendokumentierter Befund"
    },
    clinician_reviewed: {
      en: "Clinician-reviewed finding",
      tr: "Hekim tarafından incelenmiş bulgu",
      de: "Ärztlich geprüfter Befund"
    },
    draft_observation: {
      en: "Draft educational synthesis (unreviewed)",
      tr: "Taslak eğitim sentezi (incelenmedi)",
      de: "Entwurfs-Synthese (ungeprüft)"
    },
    disease_level: {
      en: "General disease-level knowledge",
      tr: "Genel hastalık düzeyi bilgi",
      de: "Allgemeines Krankheitswissen"
    },
    unavailable: {
      en: "Unavailable in current record",
      tr: "Mevcut kayıtta yok",
      de: "Im aktuellen Datensatz nicht verfügbar"
    }
  });

  const CASES = [
    {
      caseId: "case-g18-01",
      diagnosisLabel: "Cutaneous melanoma",
      modality: "clinical-only",
      reviewStatus: "clinician review required",
      clinicalReview: null,
      provenance: "ai-draft-awaiting-clinician-review",
      whySupported: [
        { tier: "source_documented", text: "The NCI source catalogue identifies this lesion as asymmetrical cutaneous melanoma and notes that one side is visibly thicker than the other." },
        { tier: "source_documented", text: "The clinical photograph shows a dark brown-black lesion with asymmetric elevation/thickness." }
      ],
      whyAlternativesLessLikely: [
        { diagnosis: "Pigmented keratinocyte tumor", tier: "draft_observation", rationale: "A dark raised keratinocyte tumour (such as pigmented BCC or irritated SK) can mimic asymmetric pigmentation clinically; the recorded NCI catalogue diagnosis is melanoma, though clinical appearance alone does not exclude keratinocytic mimics." },
        { diagnosis: "Hemorrhage in a benign lesion", tier: "draft_observation", rationale: "Intralesional haemorrhage can appear very dark brown-black, but the source catalogue specifically classifies this lesion as asymmetrical melanoma rather than a haemorrhagic benign lesion." }
      ],
      mostUsefulFindings: [
        { tier: "source_documented", text: "Asymmetric thickness between the two halves of the dark brown-black lesion." }
      ],
      nonSpecificFindings: [
        { tier: "source_documented", text: "Dark colour and asymmetry alone are non-specific and do not prove melanoma without dermoscopy and histopathology." },
        { tier: "source_documented", text: "The measuring scale along the lower edge is a photographic reference artifact, not a clinical lesion feature." }
      ],
      cannotBeDetermined: [
        { tier: "unavailable", text: "Histopathology report, Breslow thickness, histologic subtype, dermoscopic structures, and clinical evolution history are not provided in the source record." }
      ],
      additionalExamNeeded: [
        { tier: "disease_level", text: "Dermoscopic examination, lesion evolution history (ABCDE / EFG), full-body skin check, and excisional biopsy with histopathology when melanoma is suspected." }
      ]
    },
    {
      caseId: "case-g18-06",
      diagnosisLabel: "Superficial spreading melanoma with a contiguous nodule",
      modality: "clinical-only",
      reviewStatus: "clinician review required",
      clinicalReview: null,
      provenance: "ai-draft-awaiting-clinician-review",
      whySupported: [
        { tier: "source_documented", text: "The NCI source caption describes advanced malignant melanoma composed of a radial-growth superficial spreading melanoma plaque contiguous with a pink amelanotic vertical-growth nodule." },
        { tier: "source_documented", text: "The clinical photograph shows a raised shiny red nodule immediately adjacent to a smaller dark brown macule." }
      ],
      whyAlternativesLessLikely: [
        { diagnosis: "Pigmented lesion with a separate angioma", tier: "source_documented", rationale: "While a shiny red papule can mimic a vascular lesion, the source record explicitly documents a single contiguous melanoma with radial and vertical growth phases rather than two unrelated lesions." },
        { diagnosis: "Nodular basal cell carcinoma", tier: "draft_observation", rationale: "A pink shiny nodule can closely mimic nodular BCC; however, the contiguous dark brown macular component and NCI source classification point to melanoma rather than BCC." }
      ],
      mostUsefulFindings: [
        { tier: "source_documented", text: "Contiguity of a raised shiny red/pink amelanotic nodule directly abutting a flat dark brown pigmented macule." }
      ],
      nonSpecificFindings: [
        { tier: "source_documented", text: "Black marker ink around the field is a clinical marking artifact and must not be read as a lesion border." },
        { tier: "draft_observation", text: "A shiny red nodule on its own is non-specific and overlaps with vascular tumours, nodular BCC, and amelanotic melanoma." }
      ],
      cannotBeDetermined: [
        { tier: "unavailable", text: "Histopathology report, Breslow depth, ulceration status, dermoscopy, and patient outcome are absent from the source record." }
      ],
      additionalExamNeeded: [
        { tier: "disease_level", text: "Dermoscopy (assessing polymorphous/atypical vessels and residual pigment), regional lymph node palpation, and urgent excisional biopsy with full staging histopathology." }
      ]
    },
    {
      caseId: "case-g18-07",
      diagnosisLabel: "Superficial spreading melanoma arising from a dysplastic nevus",
      modality: "clinical-only",
      reviewStatus: "clinician review required",
      clinicalReview: null,
      provenance: "ai-draft-awaiting-clinician-review",
      whySupported: [
        { tier: "source_documented", text: "The NCI source caption classifies this lesion as superficial spreading melanoma arising from a dysplastic nevus, mapping the pink-tan flat component (at the printed arrow) to the nevus, the blue-black raised component to invasive melanoma, and the adjacent gray zone to regression." }
      ],
      whyAlternativesLessLikely: [
        { diagnosis: "Melanoma without a precursor nevus", tier: "source_documented", rationale: "A dark raised melanoma can occur de novo, but the source caption specifically documents a contiguous flat brown-pink precursor nevus component at the arrow." },
        { diagnosis: "Pigmented basal cell carcinoma", tier: "draft_observation", rationale: "Irregular dark pigmentation can occur in pigmented BCC, but clinical photography cannot demonstrate BCC-specific dermoscopic structures and the source classification is melanoma arising in a dysplastic nevus." }
      ],
      mostUsefulFindings: [
        { tier: "source_documented", text: "Three distinct contiguous zones: a flatter brown-pink area, an adjacent blue-black raised area with an uneven edge, and a gray zone along the lower left." }
      ],
      nonSpecificFindings: [
        { tier: "source_documented", text: "Gray coloration clinically does not by itself confirm histological regression without dermoscopy and pathology." },
        { tier: "source_documented", text: "The printed arrow is a source figure annotation rather than an anatomical structure." }
      ],
      cannotBeDetermined: [
        { tier: "unavailable", text: "Histopathology slides, Breslow thickness, mitotic rate, and dermoscopic views are not included in the source record." }
      ],
      additionalExamNeeded: [
        { tier: "disease_level", text: "Dermoscopic evaluation of all three colour zones, clinical history of focal change within a pre-existing naevus, and complete excisional biopsy with dermatopathology." }
      ]
    },
    {
      caseId: "case-b20261202-01",
      diagnosisLabel: "Lentigo maligna (melanoma in situ)",
      modality: "clinical+dermoscopy",
      reviewStatus: "clinician review required",
      clinicalReview: null,
      provenance: "ai-draft-awaiting-clinician-review",
      whySupported: [
        { tier: "source_documented", text: "The published case narrative confirms melanoma in situ of lentigo maligna type on histopathology with SOX-10 and MART-1 immunohistochemical staining." },
        { tier: "source_documented", text: "Clinical and dermoscopic views show a faint light-brown cheek patch with a finely speckled dermoscopic surface on sun-exposed facial skin." }
      ],
      whyAlternativesLessLikely: [
        { diagnosis: "Solar lentigo", tier: "draft_observation", rationale: "Clinically a faint light-brown facial macule closely mimics solar lentigo; however, in this lesion the speckled dermoscopic appearance was non-reassuring and biopsy confirmed lentigo maligna." }
      ],
      mostUsefulFindings: [
        { tier: "source_documented", text: "Subtle light-brown facial macule on sun-damaged cheek skin with fine speckling on dermoscopy." }
      ],
      nonSpecificFindings: [
        { tier: "source_documented", text: "Angled lines and follicular dots are not clearly resolvable in this dermoscopic frame; faint brown colour alone overlaps heavily with solar lentigo and early pigmented actinic keratosis." },
        { tier: "source_documented", text: "Purple skin-marker ink and the printed millimetre scale are procedural frame artifacts." }
      ],
      cannotBeDetermined: [
        { tier: "unavailable", text: "Histopathology slides, lesion duration/evolution, and reflectance confocal microscopy (RCM) findings are not shown in this case record." }
      ],
      additionalExamNeeded: [
        { tier: "disease_level", text: "High-resolution non-contact polarized dermoscopy of follicular openings, comparison with surrounding facial lentigines, RCM if available, and targeted/excisional biopsy." }
      ]
    },
    {
      caseId: "case-b20261202-03",
      diagnosisLabel: "Melanoma in situ",
      modality: "clinical+dermoscopy",
      reviewStatus: "clinician review required",
      clinicalReview: null,
      provenance: "ai-draft-awaiting-clinician-review",
      whySupported: [
        { tier: "source_documented", text: "The source case narrative reports histopathology confined to the epidermis with no dermal invasion, classifying the lesion as melanoma in situ." },
        { tier: "source_documented", text: "The paired images show an uneven dark brown-black abdominal plaque with irregular dark zones, a red-brown lower area, and scattered white specks on dermoscopy." }
      ],
      whyAlternativesLessLikely: [
        { diagnosis: "Melanocytic nevus", tier: "draft_observation", rationale: "A small dark abdominal plaque can resemble a benign or atypical melanocytic naevus, but the combination of uneven outline, multiple dark brown-black tones, and a distinct red-brown zone warranted biopsy, which confirmed melanoma in situ." }
      ],
      mostUsefulFindings: [
        { tier: "source_documented", text: "Uneven clinical outline combined with dermoscopic colour asymmetry (irregular dark brown-black areas alongside a red-brown lower zone and scattered white specks)." }
      ],
      nonSpecificFindings: [
        { tier: "source_documented", text: "Peripheral streaks/projections are not clearly resolvable in this frame and must not be inferred." },
        { tier: "source_documented", text: "The printed scale and small triangle marker at the top of the dermoscopic field are image artifacts." }
      ],
      cannotBeDetermined: [
        { tier: "unavailable", text: "Histopathology slides, sequential digital dermoscopy change over time, and total naevus phenotype (ugly-duckling context) are not available." }
      ],
      additionalExamNeeded: [
        { tier: "disease_level", text: "Comparison against the patient's other naevi (ugly-duckling sign), history of recent change, and complete excisional biopsy for histopathologic confirmation." }
      ]
    },
    {
      caseId: "case-b20261202-04",
      diagnosisLabel: "Invasive cutaneous melanoma",
      modality: "clinical+dermoscopy",
      reviewStatus: "clinician review required",
      clinicalReview: null,
      provenance: "ai-draft-awaiting-clinician-review",
      whySupported: [
        { tier: "source_documented", text: "The source case report documents histopathology of this scalp crown lesion as invasive melanoma with vertical growth, Clark level III, and Breslow thickness 1.4 mm." },
        { tier: "source_documented", text: "Dermoscopy shows a grey-blue centre, asymmetric brown pigment toward one side, and adjacent red-brown crust." }
      ],
      whyAlternativesLessLikely: [
        { diagnosis: "Seborrheic keratosis", tier: "source_documented", rationale: "The source paper notes that this scalp lesion was initially suspected to be a seborrhoeic keratosis, but the grey-blue central pigmentation and crust did not support a classic stuck-on SK plate, and histopathology proved invasive melanoma." }
      ],
      mostUsefulFindings: [
        { tier: "source_documented", text: "Grey-blue central coloration with asymmetric peripheral brown pigment and adjacent red-brown crust on the scalp." }
      ],
      nonSpecificFindings: [
        { tier: "source_documented", text: "Printed yellow circle, blue arrows, black chevrons, and millimetre scale are source figure annotations, not dermoscopic structures; the circle alone does not prove a blue-white veil." },
        { tier: "source_documented", text: "Overlying scalp hairs partially obscure the clinical and dermoscopic fields." }
      ],
      cannotBeDetermined: [
        { tier: "unavailable", text: "Histopathology slides, ulceration/mitotic index details, and nodal staging results are not included in the teaching record." }
      ],
      additionalExamNeeded: [
        { tier: "disease_level", text: "Careful scalp examination parting overlying hair, polarized/immersion dermoscopy, excisional biopsy, and guideline-based staging (including sentinel lymph node discussion for Breslow 1.4 mm)." }
      ]
    },
    {
      caseId: "case-b20261202-11",
      diagnosisLabel: "Acral melanoma in situ",
      modality: "clinical+dermoscopy",
      reviewStatus: "clinician review required",
      clinicalReview: null,
      provenance: "ai-draft-awaiting-clinician-review",
      whySupported: [
        { tier: "source_documented", text: "The source case text reports histopathology confirming residual acral melanoma in situ (and a subsequent post-treatment punch biopsy also showed in situ disease)." },
        { tier: "source_documented", text: "Clinical and dermoscopic views show a small brown macule with small dark brown dots on ridged plantar skin adjacent to a pale scar." }
      ],
      whyAlternativesLessLikely: [
        { diagnosis: "Acral melanocytic nevus", tier: "draft_observation", rationale: "A small plantar macule with dark dots can appear orderly and mimic a benign acral naevus; however, its location beside a prior scar and the source histopathology establish residual acral melanoma in situ." }
      ],
      mostUsefulFindings: [
        { tier: "source_documented", text: "Pigmented macule with dark brown dots arising on ridged plantar skin immediately adjacent to a pale scar." }
      ],
      nonSpecificFindings: [
        { tier: "source_documented", text: "A classic parallel ridge pattern is not clearly resolvable in this dermoscopic frame; small dark dots alone cannot separate benign acral naevus from early acral melanoma in situ." }
      ],
      cannotBeDetermined: [
        { tier: "unavailable", text: "Histopathology slides, prior resection margin details, and higher-magnification furrow-versus-ridge ink-test views are not available." }
      ],
      additionalExamNeeded: [
        { tier: "disease_level", text: "High-magnification acral dermoscopy (clarifying ridge vs furrow pigment distribution), review of prior pathology/scar history, and excisional biopsy of recurrent/residual plantar pigment." }
      ]
    },
    {
      caseId: "case-b20261203-01",
      diagnosisLabel: "Subungual melanoma in situ",
      modality: "clinical+dermoscopy",
      reviewStatus: "clinician review required",
      clinicalReview: null,
      provenance: "ai-draft-awaiting-clinician-review",
      whySupported: [
        { tier: "source_documented", text: "The published case results report subungual melanoma in situ on biopsy, with histologic atypia predominantly in the nail fold." },
        { tier: "source_documented", text: "Clinical and dermoscopic images show a brown patch on the proximal nail fold contiguous with a darker longitudinal streak in the nail plate, with unevenly distributed light and dark brown pigment." }
      ],
      whyAlternativesLessLikely: [
        { diagnosis: "Nail matrix nevus", tier: "draft_observation", rationale: "A benign nail matrix naevus can also produce longitudinal melanonychia, but contiguous uneven brown pigmentation extending onto the proximal nail fold (periungual pigment) raises strong suspicion for subungual melanoma and biopsy confirmed melanoma in situ." }
      ],
      mostUsefulFindings: [
        { tier: "source_documented", text: "Uneven light and dark brown pigment on the proximal nail fold contiguous with a darker longitudinal band in the nail plate." }
      ],
      nonSpecificFindings: [
        { tier: "source_documented", text: "A longitudinal brown nail band on its own does not distinguish benign nail matrix naevus from subungual melanoma." }
      ],
      cannotBeDetermined: [
        { tier: "unavailable", text: "Histopathology slides, optical coherence tomography (OCT) images referenced in the source paper, patient age, and band evolution timeline are not included." }
      ],
      additionalExamNeeded: [
        { tier: "disease_level", text: "Full-nail and periungual dermoscopy (evaluating band width, parallelism, and Hutchinson/micro-Hutchinson sign), trauma/medication history, and nail matrix/fold biopsy." }
      ]
    },
    {
      caseId: "case-b20261203-09",
      diagnosisLabel: "Melanoma, subtype not specified",
      modality: "clinical+dermoscopy",
      reviewStatus: "clinician review required",
      clinicalReview: null,
      provenance: "ai-draft-awaiting-clinician-review",
      whySupported: [
        { tier: "source_documented", text: "Linked public ISIC records for both clinical and dermoscopic images confirm the same lesion with histopathology as the confirmation method for melanoma (subtype not specified)." },
        { tier: "source_documented", text: "The images show uneven dark brown and black zones curving around a paler area on the back, with blue-gray, brown, and pink tones on dermoscopy." }
      ],
      whyAlternativesLessLikely: [
        { diagnosis: "Pigmented basal cell carcinoma", tier: "draft_observation", rationale: "Dark brown-black curved areas and blue-gray tones can overlap with pigmented BCC; however, overall multi-colour asymmetry (blue-gray, dark brown/black, and pink) is suspicious for melanoma and histopathology in ISIC confirmed melanoma." }
      ],
      mostUsefulFindings: [
        { tier: "source_documented", text: "Marked colour and architectural asymmetry with uneven dark brown-black areas distributed among blue-gray, brown, and pink tones." }
      ],
      nonSpecificFindings: [
        { tier: "source_documented", text: "A single image pair cannot establish clinical evolution or prove a diagnosis from one isolated colour clue; blue-gray and dark zones also occur in pigmented BCC and benign mimics." }
      ],
      cannotBeDetermined: [
        { tier: "unavailable", text: "Specific melanoma histologic subtype, Breslow thickness, pathology slides, and lesion history are not provided in the public ISIC metadata." }
      ],
      additionalExamNeeded: [
        { tier: "disease_level", text: "Complete clinical history, full-body skin check, polarized dermoscopy for arborizing vessels vs melanocytic structures, and excisional biopsy with histopathology." }
      ]
    },
    {
      caseId: "case-s20261204-01",
      diagnosisLabel: "Cutaneous melanoma",
      modality: "clinical+dermoscopy",
      reviewStatus: "clinician review required",
      clinicalReview: null,
      provenance: "ai-draft-awaiting-clinician-review",
      whySupported: [
        { tier: "source_documented", text: "Matching public ISIC records link the clinical and polarized dermoscopic photographs to the same lesion with histopathology confirming cutaneous melanoma." },
        { tier: "source_documented", text: "Polarized dermoscopy reveals an asymmetric brown-to-gray central blotch with a darker focal centre, faint adjacent light-brown pigment patches, and background pink vessels." }
      ],
      whyAlternativesLessLikely: [
        { diagnosis: "Seborrheic keratosis", tier: "draft_observation", rationale: "Clinically a small dark gray-brown spot on sun-damaged back skin can appear understated like a small seborrhoeic keratosis or lentigo, but dermoscopy lacks classic sharply demarcated milia-like cysts or comedo-like openings and instead shows an asymmetric brown-gray blotch; histopathology confirmed melanoma." }
      ],
      mostUsefulFindings: [
        { tier: "source_documented", text: "Asymmetric brown-to-gray central blotch with a darker focal centre on polarized dermoscopy despite a small, understated clinical appearance." }
      ],
      nonSpecificFindings: [
        { tier: "source_documented", text: "Small clinical size and adjacent freckles on pale sun-damaged skin are non-specific and can falsely reassure if dermoscopy is omitted." }
      ],
      cannotBeDetermined: [
        { tier: "unavailable", text: "Histopathology report, Breslow depth, histologic subtype, and lesion growth timeline are not provided in the ISIC metadata." }
      ],
      additionalExamNeeded: [
        { tier: "disease_level", text: "Routine dermoscopy of small dark 'ugly-duckling' spots on sun-damaged skin, evolution history, and excisional biopsy when asymmetric gray-brown blotches are present." }
      ]
    }
  ];

  const BY_ID = Object.freeze(Object.fromEntries(CASES.map(c => [c.caseId, c])));

  return {
    schemaVersion: "docutis-reasoning-pilot-v1",
    reviewStatus: "clinician review required",
    clinicalReview: null,
    provenance: "ai-draft-awaiting-clinician-review",
    provenanceTiers: PROVENANCE_TIERS,
    cases: CASES,
    getByCaseId(caseId) {
      return BY_ID[caseId] || null;
    }
  };
});
