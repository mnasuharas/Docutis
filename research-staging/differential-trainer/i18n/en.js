/* DRAFT — CLINICIAN REVIEW REQUIRED. English is the working language of this module; no clinician has reviewed it. */
(function (root) {
  "use strict";
  (root.DDX_I18N = root.DDX_I18N || {}).en = {
    ui: {
      title: "Differential Diagnosis Trainer", tagline: "Why does this lesion resemble another diagnosis, and which findings help to tell them apart?",
      prototype: "Research prototype v0.1", draftLocal: "All teaching text is an unreviewed draft.",
      disclaimer: "For education only. Not a diagnostic aid and not a substitute for clinical judgement, histopathology or current guidelines.",
      sessionOnly: "Progress lives in this tab only and disappears when you close or reload it.",
      language: "Language", mode: "Learning mode", difficulty: "Difficulty", group: "Diagnosis group", allLevels: "All levels", allGroups: "All groups",
      level1: "Foundation", level2: "Intermediate", level3: "Advanced", start: "Start session", available: "{n} exercises match", none: "No exercise matches this combination. Widen a filter.",
      modeA: "Side-by-side challenge", modeAd: "Two anonymised lesions. Find the target diagnosis.",
      modeB: "Find the distinguishing clue", modeBd: "Choose the documented finding that helps most.",
      modeC: "Guided comparison", modeCd: "Commit to a first impression, then work through the full comparison.",
      modeD: "Diagnostic uncertainty", modeDd: "Decide whether the images support a diagnosis at all.",
      exit: "End session", progress: "Exercise {i} of {n}", caseA: "Case A", caseB: "Case B", dermoscopy: "Dermoscopy", clinical: "Clinical photograph",
      imageAlt: "{case}, {modality}, diagnosis hidden", imageAltDone: "{case}, {modality}, recorded diagnosis: {dx}", imageError: "This image could not be loaded.",
      zoomIn: "Zoom in", zoomOut: "Zoom out", reset: "Reset view", enlarge: "Enlarge", close: "Close", switchTo: "Switch to {case}", showCase: "Show case",
      viewerHelp: "Zoom with + and −, move with the arrow keys, reset with 0. Drag to pan once zoomed.",
      letterNote: "A letter printed inside an image is the panel label of the source figure. It has nothing to do with Case A or Case B.",
      arrowNote: "The coloured arrows were printed by the source authors on both images. They are not Docutis annotations.",
      qA: "Which case has the recorded diagnosis “{dx}”?", qB: "One case is recorded as “{dx1}”, the other as “{dx2}”. Which finding helps most to tell these two images apart?",
      qC: "First impression: which case has the recorded diagnosis “{dx}”?", qD: "“{dx1}” or “{dx2}”: what do these images support?",
      optA: "Case A", optB: "Case B", optUnsure: "I cannot tell from these images", optDA: "Case A is more likely “{dx}”", optDB: "Case B is more likely “{dx}”", optDU: "These images alone do not allow a reliable distinction",
      confidence: "How confident are you?", low: "Low", medium: "Medium", high: "High", check: "Check answer", needBoth: "Choose an answer and a confidence level first.",
      correct: "Matches the documented evidence", incorrect: "Does not match the documented evidence", cautious: "A cautious answer",
      cautiousText: "Holding back is defensible in practice. In these two images, though, a documented finding does favour one side.",
      overcall: "More certainty than the images allow", overcallHit: "Your choice matches the recorded diagnosis, but the documented findings do not carry that conclusion.", overcallMiss: "Your choice does not match the recorded diagnosis, and the documented findings do not allow a reliable separation.",
      impression: "First impression noted", impressionText: "Guided comparison is not scored. Compare your impression with the evidence below.",
      yourAnswer: "Your answer", recorded: "Recorded diagnosis", highWrong: "You were highly confident. This is the most useful kind of error to review.",
      whyOptions: "Why each option fits or does not fit", best: "Most useful", notBest: "Less useful",
      compare: "Guided comparison", whySimilar: "Why they look alike", shared: "Shared findings", differences: "What differs in these two images", clue: "Most useful documented clue", noClue: "No documented clue separates these two images reliably.",
      misleading: "Potentially misleading", trap: "Common trap", uncertainty: "Residual uncertainty", limits: "Limits of these images", takeHome: "Take-home message",
      general: "General knowledge from the literature", generalNote: "This section describes the diseases in general. It does not describe findings in these two cases.",
      evidence: "Evidence and image source", references: "References", caseId: "Case ID", pairId: "Comparison ID", site: "Body site", verification: "Verification", sourceNote: "Source wording (English)", licence: "Licence", source: "Source", changes: "Image processing", review: "Clinical review status", notReviewed: "Not reviewed by a clinician", objective: "Learning objective",
      next: "Next exercise", finish: "Show summary", summary: "Session summary", sumDone: "Answered", sumCorrect: "Matched the evidence", sumCautious: "Cautious", sumReview: "To review", sumHigh: "Not matched despite high confidence", sumUnscored: "Unscored impressions",
      sumNote: "These counts describe this session only. They are not a measure of competence.", repeat: "Repeat {n} exercises", newSession: "New session", item: "Exercise", result: "Result", conf: "Confidence", allClear: "Nothing to repeat in this session.",
      tierLesion: "Histopathology reported for this lesion in the source publication", tierStudy: "Histopathology stated for the study as a whole, not for this image individually", tierDataset: "Histopathology recorded in dataset metadata; report and slides not available", tierLabel: "Source label only; no histopathology documented", tierUnspecified: "Histopathology named without a traceable source",
      creditLater: "Image credits and licences appear together with the answer.", answered: "Answered", chosen: "Your choice", modality: "Modality", skip: "Skip to content",
      translation: ""
    },
    groups: {
      "mel-nevus": "Melanoma vs melanocytic nevus", "mel-sk": "Melanoma vs seborrheic keratosis", "bcc-mel": "Pigmented BCC vs melanoma", "lm-lentigo": "Lentigo maligna / melanoma in situ vs lentigo", "lm-pak": "Lentigo maligna vs pigmented actinic keratosis",
      "df-nevus": "Dermatofibroma vs melanocytic nevus", "bcc-sgh": "BCC vs sebaceous hyperplasia", "mel-pink-bcc": "Amelanotic melanoma vs BCC", "scc-ka": "SCC vs keratoacanthoma", "ak-scc": "Actinic keratosis vs SCC", "vasc-mel": "Vascular lesion vs melanoma",
      "nail-blood": "Subungual haemorrhage vs nail melanoma", "nail-band": "Nail matrix nevus vs subungual melanoma in situ", "acral": "Acral nevus vs acral melanoma in situ", "bcc-tb": "BCC vs trichoblastoma"
    },
    sites: {
      "case-g25-01": "Right thigh", "case-g25-02": "Right lower leg", "case-m20261224-17": "Posterior trunk", "case-m20261224-18": "Posterior trunk", "case-b20261203-10": "Upper extremity", "case-b20261203-12": "Back",
      "case-d20261224-13": "Head and neck", "case-d20261224-14": "Head and neck", "case-s20261204-01": "Posterior trunk", "case-s20261204-02": "Anterior trunk", "case-b20261203-07": "Back", "case-b20261203-09": "Back",
      "case-g25-05": "Face, periorbital", "case-g25-06": "Face, upper eyelid", "case-g30-01": "Face, cheek below the eye", "case-m20261224-21": "Head and neck", "case-m20261224-22": "Head and neck", "case-b20261203-22": "Lower extremity", "case-b20261203-14": "Lower extremity",
      "case-bcc-nodular-dermoscopy": "Not specified", "case-g21-08": "Chest", "case-g25-03": "Scalp, vertex", "case-x20261203-09": "Head and neck", "case-b20261203-15": "Upper extremity", "case-g18-16": "Not specified", "case-x20261203-06": "Head and neck", "case-x20261203-01": "Head and neck",
      "case-b20261203-16": "Lower extremity", "case-b20261203-19": "Head and neck", "case-d20261224-09": "Anterior trunk", "case-d20261224-10": "Not specified", "case-g26-07": "Great toe, nail unit", "case-g27-06": "Nail unit, digit not specified", "case-b20261203-01": "Nail unit", "case-g27-05": "Fingernail",
      "case-g26-03": "Sole", "case-g26-02": "Heel, sole", "case-b20261203-03": "Nasal ala", "case-b20261203-02": "Nasal ala"
    },
    dx: {
      "case-g25-01": "Melanoma in situ", "case-g25-02": "Lentiginous melanocytic nevus with cytologic atypia", "case-m20261224-17": "Melanoma in situ", "case-m20261224-18": "Atypical melanocytic nevus", "case-b20261203-10": "Melanoma, subtype not specified", "case-b20261203-12": "Melanocytic nevus",
      "case-d20261224-13": "Cutaneous melanoma", "case-d20261224-14": "Seborrheic keratosis", "case-s20261204-01": "Cutaneous melanoma", "case-s20261204-02": "Seborrheic keratosis", "case-b20261203-07": "Basal cell carcinoma", "case-b20261203-09": "Melanoma, subtype not specified",
      "case-g25-05": "Lentigo maligna (melanoma in situ)", "case-g25-06": "Solar lentigo", "case-g30-01": "Pigmented actinic keratosis", "case-m20261224-21": "Melanoma in situ", "case-m20261224-22": "Lentigo, type not specified", "case-b20261203-22": "Dermatofibroma", "case-b20261203-14": "Melanocytic nevus",
      "case-bcc-nodular-dermoscopy": "Nodular basal cell carcinoma", "case-g21-08": "Sebaceous hyperplasia", "case-g25-03": "Nodular melanoma, amelanotic", "case-x20261203-09": "Basal cell carcinoma", "case-b20261203-15": "Cutaneous squamous cell carcinoma, subtype not specified", "case-g18-16": "Keratoacanthoma",
      "case-x20261203-06": "Squamous cell carcinoma", "case-x20261203-01": "Actinic keratosis", "case-b20261203-16": "Cutaneous squamous cell carcinoma, subtype not specified", "case-b20261203-19": "Actinic keratosis", "case-d20261224-09": "Cutaneous melanoma", "case-d20261224-10": "Angiokeratoma",
      "case-g26-07": "Nail-unit melanoma", "case-g27-06": "Subungual haemorrhage", "case-b20261203-01": "Subungual melanoma in situ", "case-g27-05": "Nail matrix nevus", "case-g26-03": "Acral lentiginous melanoma in situ", "case-g26-02": "Acral melanocytic nevus", "case-b20261203-03": "Nodulo-infiltrative basal cell carcinoma", "case-b20261203-02": "Trichoblastoma"
    },
    pairs: {
      "ddx-001": {
        objective: "Recognise when an atypical pigment network does not settle the diagnosis.",
        whySimilar: "Both are small brown macules on the leg, and the source authors call the network atypical in both.",
        shared: ["Uneven brown network that is darker and thicker towards the centre", "Irregular outline"],
        target: ["A few small dark dots in the darker centre", "Separate brown lobe on one side"],
        other: ["Same type of network, without documented dark dots", "Air bubbles and hairs hide parts of the network"],
        misleading: ["The central dots are few and only probable. They are not a rule."],
        trap: "Reading the atypical network as proof of melanoma, or using the benign result of one lesion to dismiss the next one.",
        uncertainty: "Histopathology separated these two lesions, not dermoscopy. Both were excised.",
        limits: "Two single frames from one publication, at low resolution and without follow-up images.",
        takeHome: "An atypical network justifies tissue diagnosis. It does not predict the result.",
        general: "In a study of 1285 flat pigmented lesions, an atypical network was associated with melanoma in situ. Compared only with excised nevi, irregular hyperpigmented areas and prominent skin markings were the two criteria that remained strong indicators."
      },
      "ddx-002": {
        objective: "Notice when the more conspicuous lesion draws the diagnosis towards itself.",
        whySimilar: "Both are dark brown lesions on the back with lighter zones at the edge.",
        shared: ["Dark brown main colour", "Lighter areas at the periphery"],
        target: ["Large oval lesion that fades to reddish-brown at the edge", "Fine pale lines across the centre and a yellowish-brown corner at the lower left"],
        other: ["Narrow lesion with an angular outline", "Several dark areas merge off-centre, with lighter zones at both ends"],
        misleading: ["The nevus shows the stronger contrast and the more angular outline."],
        trap: "Assuming that the more alarming image must be the melanoma.",
        uncertainty: "The recorded observations describe differences in shape and colour. None of them is a validated discriminator for this pair.",
        limits: "Dermoscopy only. No clinical overview, no history of change and no comparison with the patient's other nevi.",
        takeHome: "If neither image explains the diagnosis, say so and obtain what is missing: context, comparison lesions or tissue.",
        general: "European guidance requires histopathological examination whenever melanoma is suspected. Sequential digital dermoscopy can improve early detection in high-risk patients."
      },
      "ddx-003": {
        objective: "Look beyond brown pigment and judge the pink component and the transitions.",
        whySimilar: "Both show soft light-brown pigment without a sharp border around the whole lesion.",
        shared: ["Brown pigment with soft edges in at least part of the field"],
        target: ["Diffuse pink areas with patchy brown pigment", "Poorly defined transitions between the zones"],
        other: ["One bent brown band", "The band fades to lighter brown along its edge"],
        misleading: ["Pale pigment looks harmless and can hide how extensive the lesion is.", "The two images have different colour casts."],
        clue: "Diffuse pink areas mixed with patchy brown pigment, compared with a single band that fades evenly.",
        trap: "Equating little pigment with low risk.",
        uncertainty: "Pink colour is nonspecific and also occurs with inflammation or irritation.",
        limits: "Different body sites and lighting. The melanoma subtype and thickness are not recorded.",
        takeHome: "In a lesion with little pigment, the pink part deserves as much attention as the brown part.",
        general: "Dermoscopy is less accurate for melanomas without significant pigment than for more pigmented ones. Irregularly shaped depigmentation, several colours and a central vessel pattern were among the positive predictors in a large multicentre study.",
        options: [
          ["Diffuse pink areas mixed with patchy brown pigment", "Documented in one image only. It describes a mixed, poorly delimited lesion and is the most useful difference here."],
          ["Brown pigment with soft edges", "Documented in both images, so it cannot separate them."],
          ["Irregular streaks at the periphery", "A recognised dermoscopic criterion, but not documented in either of these images."],
          ["Bluish colour cast of the photograph", "This comes from lighting and camera settings. It is not a property of the skin."]
        ]
      },
      "ddx-004": {
        objective: "Use colour variety and border to question a raised brown lesion on the scalp.",
        whySimilar: "Both are raised brown lesions in hair-bearing skin and can be overlooked or dismissed as seborrheic keratosis.",
        shared: ["Raised brown lesion", "Hair crosses the field"],
        target: ["Brown, blue-gray and black areas together", "Irregular edge, dark dots and separate pigment spots nearby"],
        other: ["Adjoining areas of even brown", "Sharp edge and small pale scales, no visible blue-gray area"],
        misleading: ["A bumpy surface suggests a keratosis but does not exclude melanoma."],
        clue: "Blue-gray and black areas together with an irregular edge.",
        trap: "Labelling every raised brown lesion on the scalp as a seborrheic keratosis.",
        uncertainty: "The absence of blue-gray in one frame does not prove a benign lesion.",
        limits: "Hair hides parts of both lesions. The two frames differ in lighting.",
        takeHome: "Blue-gray and black in a supposed keratosis should stop you from calling it benign.",
        general: "In 134 histologically proven melanomas resembling seborrheic keratosis, 17.9% also looked like a keratosis on dermoscopy. The blue-black sign was the only feature significantly associated with a correct diagnosis in the multivariate analysis.",
        options: [
          ["Blue-gray and black areas with an irregular edge", "Documented in one image and explicitly not visible in the other. This is the strongest documented difference."],
          ["Raised brown surface", "Shared by both lesions."],
          ["Many milia-like cysts", "A typical clue for keratoses in general, but not documented in either image."],
          ["Hairs crossing the lesion", "A feature of the site, not of the lesion. Hair can hide structures."]
        ]
      },
      "ddx-005": {
        objective: "Avoid sorting lesions by how dramatic they look.",
        whySimilar: "Both are pigmented lesions on sun-damaged trunk skin with a dark brown to gray focus.",
        shared: ["Dark brown to gray focal area", "Fine vessels in or around the lesion"],
        target: ["Asymmetric brown-to-gray blotch with a darker focal centre", "Faint light-brown pigment patches next to it"],
        other: ["Broad, warm tan, irregularly bordered plaque with a dark eccentric cluster", "Tiny pale pinpoint dots"],
        misleading: ["The keratosis is larger, has more colours and carries the more conspicuous dark focus.", "The melanoma is small and understated."],
        trap: "Choosing the larger and more colourful lesion as the melanoma.",
        uncertainty: "The tiny pale dots are documented, but the record does not identify them as milia-like cysts. They should not be used as proof of a keratosis.",
        limits: "Two different patients and body sites. Slides and reports are not available.",
        takeHome: "A small, unspectacular lesion can be the melanoma, and a keratosis can look alarming.",
        general: "Melanomas and seborrheic keratoses can share surface features on dermoscopy. In one series of keratosis-like melanomas, comedo-like openings were seen in 30.5% and milia-like cysts in 22.4%."
      },
      "ddx-006": {
        objective: "Assess how blue-gray and dark areas are arranged, not only that they are present.",
        whySimilar: "Both show several dark areas with blue-gray and brown tones on the back.",
        shared: ["Several dark areas separated by lighter zones", "Blue-gray and brown tones"],
        target: ["Separate dark blue-gray to brown clusters", "Pink tissue between the clusters"],
        other: ["Several uneven dark areas", "Blue-gray, brown and pink tones side by side"],
        misleading: ["Blue-gray colour occurs in both lesions."],
        clue: "Discrete blue-gray to brown clusters set apart by pink tissue.",
        trap: "Reading blue-gray as a synonym for melanoma.",
        uncertainty: "The record describes clusters and does not name them as ovoid nests or leaf-like areas. The label does not specify a BCC subtype.",
        limits: "Single frames. Vessels are not described in the record of either image.",
        takeHome: "With blue-gray pigment, ask how it is distributed and whether a network is present.",
        general: "The classic model for pigmented BCC requires the absence of a pigment network and at least one positive feature, such as large blue-gray ovoid nests, leaf-like areas or arborizing vessels. It reached 93% specificity against invasive melanoma in its test set.",
        options: [
          ["Discrete dark clusters with pink tissue between them", "Documented in one image. The other shows uneven dark areas with several tones side by side."],
          ["Blue-gray colour", "Documented in both images. Colour alone does not decide."],
          ["Spoke-wheel areas", "A recognised structure, but not documented in either image."],
          ["More than one dark area", "Both lesions have several dark areas."]
        ]
      },
      "ddx-007": {
        objective: "On the face, look for gray around the follicular openings instead of relying on the pseudonetwork.",
        whySimilar: "Both are flat brown patches around the eye. Follicular openings interrupt the pigment and create a pseudonetwork.",
        shared: ["Flat brown patch on sun-damaged facial skin", "Pigment interrupted by pale follicular openings"],
        target: ["Gray and gray-brown dots around several openings, judged probable", "Pigment denser and darker on one side"],
        other: ["Orange-brown pigment around the openings", "No gray dots seen; fine vessels and white scale at the edge"],
        misleading: ["The facial pseudonetwork occurs in both lesions."],
        clue: "Gray dots around the follicular openings.",
        trap: "Being reassured by a facial pseudonetwork.",
        uncertainty: "The gray dots are clear only in parts of the field. Not seeing them in the other image does not rule out lentigo maligna.",
        limits: "Histopathology is stated for the study as a whole, not for each panel.",
        takeHome: "Gray around the follicles calls for a closer look and a low threshold for biopsy.",
        general: "One facial series identified asymmetric pigmented follicular openings, dark rhomboidal structures and slate-gray dots and globules as the key features of lentigo maligna. In another series, gray colour was present in 88.6% of lentigo maligna cases.",
        options: [
          ["Gray dots around the follicular openings", "Documented in one image and not seen in the other. Certainty is recorded as probable."],
          ["Pigment interrupted by pale follicular openings", "This facial pseudonetwork is present in both images."],
          ["Dark rhomboidal structures", "An important criterion in general, but not documented in either image."],
          ["Printed scale at the edge", "Part of the photograph, not a skin finding."]
        ]
      },
      "ddx-008": {
        objective: "Separate two facial look-alikes with care and accept a remaining overlap.",
        whySimilar: "Both are flat brown periorbital lesions with a pseudonetwork on sun-damaged skin.",
        shared: ["Brown pigment interrupted by follicular openings", "Sun-damaged facial skin"],
        target: ["Gray and gray-brown dots around several openings, judged probable", "Pigment darker and denser on one side"],
        other: ["Homogeneous brown reticular pigment that spares the openings", "No gray dots seen; fine vessels on reddish background skin"],
        misleading: ["Pigmented actinic keratosis is a well-known simulator of lentigo maligna. This applies in both directions."],
        clue: "Gray dots around follicles with one-sided density, compared with even brown pigment that spares the openings.",
        trap: "Treating every facial pseudonetwork as lentigo maligna, or treating one missing gray clue as clearance.",
        uncertainty: "The two diagnoses share many features. This image pair shows one constellation, not a rule.",
        limits: "Histopathology is stated at study level. Surface texture on palpation cannot be judged from an image.",
        takeHome: "Favouring one diagnosis is reasonable here. Relying on the image alone is not.",
        general: "In a multicentre comparison, gray rhomboids, non-evident follicles and intense pigmentation pointed to lentigo maligna. White circles, scales and red colour pointed to pigmented actinic keratosis. The authors describe the accuracy of dermoscopy for this question as limited.",
        options: [
          ["Gray dots around follicles with denser pigment on one side", "Documented in one image. The other shows homogeneous brown pigment without gray dots."],
          ["Brown pseudonetwork", "Present in both images and typical of facial skin."],
          ["White circles", "Useful in the literature, but not documented in either image."],
          ["Location around the eye", "Both lesions are periorbital."]
        ]
      },
      "ddx-009": {
        objective: "Accept that a flat light-brown patch may not be classifiable from one dermoscopic image.",
        whySimilar: "Both are broad light-brown patches on the head with repeated pale openings.",
        shared: ["Broad, light-brown, flat-looking patch", "Repeated small round pale openings"],
        target: ["Curved, fairly clear outline around islands of pink skin", "A few slightly darker spots in the lower part"],
        other: ["Uneven outline between short dark hairs", "No dark gray lines between the openings"],
        misleading: ["The even light-brown colour of the melanoma in situ looks harmless."],
        trap: "Calling a flat brown patch on the head a lentigo without tissue although doubt remains.",
        uncertainty: "The slightly darker spots are subtle. The record mentions no gray in the melanoma in situ, so the familiar warning colour is missing.",
        limits: "Dermoscopy only. The lentigo type is not specified in the source, and the melanoma is not labelled as lentigo maligna.",
        takeHome: "The absence of classic criteria does not exclude melanoma in situ.",
        general: "Gray colour is common in lentigo maligna but not universal. It was absent in about one in nine cases of a series of 201."
      },
      "ddx-010": {
        objective: "Recognise the classic centre-and-periphery pattern on the leg and know its limits.",
        whySimilar: "Both are small brownish lesions on the leg.",
        shared: ["Small, roughly round lesion on the lower extremity", "Light to medium brown colour"],
        target: ["Central pale round area", "Fairly even light-brown halo"],
        other: ["Predominantly uniform brown centre", "Slightly softer border"],
        misleading: ["A brown rim can suggest a melanocytic lesion if the centre is ignored."],
        clue: "Central pale area with an even light-brown halo.",
        trap: "Assessing only the colour of the rim and not the centre.",
        uncertainty: "A pale centre is not specific. Scars and regression can also look pale.",
        limits: "Firmness and the dimple sign can only be assessed by palpation.",
        takeHome: "On the leg, compare centre with periphery and then palpate.",
        general: "In 412 dermatofibromas, the pattern of central white patch and peripheral pigment network was the most common, but it accounted for only 34.7%. Other patterns included simulators of melanoma.",
        options: [
          ["Central pale area with an even light-brown halo", "Documented in one image. The other has a uniformly brown centre."],
          ["Brown colour", "Present in both images."],
          ["Atypical pigment network", "Not documented in either image."],
          ["Location on the lower extremity", "Both lesions are on the lower extremity, so the site does not help."]
        ]
      },
      "ddx-011": {
        objective: "Compare vessels and background structure in pink to skin-coloured papules.",
        whySimilar: "Both can present as small pink to skin-coloured papules, and both may show vessels.",
        shared: ["No regular pigment network described", "Pink to yellowish background"],
        target: ["Branching, telangiectatic vessels crossing the lesion", "Translucent to pink background"],
        other: ["Clustered yellow-white lobules", "Several grouped lesions in the field"],
        misleading: ["A vessel near a papule does not make it a BCC."],
        clue: "Branching vessels across the lesion, compared with clustered yellow-white lobules.",
        trap: "Calling every shiny papule a BCC, or every yellowish papule sebaceous hyperplasia.",
        uncertainty: "Neither image has documented histopathology. Both labels come from the source authors.",
        limits: "The sebaceous hyperplasia is on the chest and arranged in a line, which is an unusual presentation. The BCC site is not given.",
        takeHome: "Describe the vessels and the background structure before naming the papule.",
        general: "Arborizing vessels were found in 82.1% of vessel-bearing BCCs in one study and in 59% across a systematic review. Yellowish-white lobulated structures were present in all 31 patients of a sebaceous hyperplasia series, crown vessels in about one third.",
        options: [
          ["Branching vessels across the lesion", "Documented in one image. The other is described by its yellow-white lobules."],
          ["Pink background", "Too nonspecific, and present to some degree in both images."],
          ["Blue-gray ovoid nests", "Typical of pigmented BCC, but not documented in either image."],
          ["Gel bubble at the edge", "An artefact of the contact fluid."]
        ]
      },
      "ddx-012": {
        objective: "Describe vessel morphology precisely in a pink papule.",
        whySimilar: "Both are pink raised lesions of the head or neck with visible vessels, a small crust and no brown network.",
        shared: ["Pink field without a brown network", "Visible vessels", "Small crust"],
        target: ["Fine purple-red lines in short irregular curves", "Scattered small red dots around them"],
        other: ["Conspicuous winding red lines around a pink zone", "Small brown-red crust"],
        misleading: ["Missing pigment does not lower the risk.", "The crust occurs in both lesions."],
        clue: "Fine short irregular vessels together with red dots, compared with large, conspicuous vessels.",
        trap: "Calling every pink papule with vessels a BCC.",
        uncertainty: "The vessels in the melanoma image are fine and only probable at this resolution.",
        limits: "Single frames. White hairs cross the melanoma image.",
        takeHome: "Several vessel types in one pink lesion are a reason for biopsy, even without pigment.",
        general: "In a study of excised lesions with vessels, arborizing vessels had a positive predictive value of 94.1% for BCC. Linear-irregular, dotted and polymorphous vessels were the most frequent in melanoma.",
        options: [
          ["Fine irregular vessels together with red dots", "Documented in one image. The other shows large, conspicuous winding vessels."],
          ["Small crust", "Present in both images."],
          ["Absence of a brown network", "Applies to both and does not reassure."],
          ["Milky-red globules", "A recognised clue in melanoma, but not documented in either image."]
        ]
      },
      "ddx-013": {
        objective: "Understand why a crateriform keratinising nodule cannot be classified with certainty from a photograph.",
        whySimilar: "Both are raised lesions with dark central material and a red or pink rim.",
        shared: ["Dark central keratin, crust or plug", "Red to pink rim"],
        target: ["Raised dark gray-brown nodule with dense surface crust", "Pink rim"],
        other: ["Round red nodule that fills most of the frame", "Darker centre that looks like a plug or crater"],
        misleading: ["A symmetrical crater looks convincing but does not prove keratoacanthoma."],
        trap: "Waiting for spontaneous regression because the lesion looks like a keratoacanthoma.",
        uncertainty: "The keratoacanthoma label comes from an atlas plate without a quoted tissue report. The growth history is unknown for both lesions.",
        limits: "Clinical photographs only. The atlas plate is soft and low in detail. A second small lesion in the SCC image is not described in the record.",
        takeHome: "Treat a crateriform keratinising nodule as a possible SCC until histopathology is available.",
        general: "Central keratin was more common in keratoacanthoma than in SCC on dermoscopy (51.2% vs 30.0%), but the features overlapped widely. Whether keratoacanthoma is a separate entity or a variant of SCC is still debated. European guidance confirms the diagnosis of SCC by histopathology."
      },
      "ddx-014": {
        objective: "Recognise a focal keratin mass as a warning sign on sun-damaged skin.",
        whySimilar: "Both show pink sun-damaged skin of the head or neck with keratin or scale.",
        shared: ["Pink to red background", "Sun-damaged skin of the head and neck"],
        target: ["Central yellow-white keratin mass", "Surrounding pink skin with fine red lines"],
        other: ["Diffuse pink colour with fine pale scale", "A few small red points, no thick central crust"],
        misleading: ["Redness is present in both lesions."],
        clue: "A localised central keratin mass, compared with fine diffuse scale.",
        trap: "Accepting a keratotic lesion as a thick actinic keratosis without examining its base.",
        uncertainty: "A hypertrophic actinic keratosis can also carry thick keratin. Keratin does not prove invasion.",
        limits: "Tenderness, induration and growth are not recorded.",
        takeHome: "Localised thick keratin on a red base needs palpation and a low threshold for biopsy.",
        general: "In a facial series, a central keratin mass, white structureless areas, hairpin or linear-irregular vessels and ulceration were associated with invasive SCC. A red pseudonetwork was associated with actinic keratosis. Compared with actinic keratosis and Bowen disease, keratin had a positive predictive value of only 50% for SCC or keratoacanthoma.",
        options: [
          ["Localised central keratin mass", "Documented in one image. The record of the other states that no thick central crust is visible."],
          ["Pink background", "Present in both images."],
          ["White circles", "A specific clue in the literature, but not documented in either image."],
          ["Sun-damaged surrounding skin", "Common to both lesions."]
        ]
      },
      "ddx-015": {
        objective: "Recognise that scale on a pink area does not reveal whether a tumour is invasive.",
        whySimilar: "Both show irregular white scale on a pink area.",
        shared: ["White scale", "Pink area beneath it"],
        target: ["Irregular white flaking over a broad pink area"],
        other: ["Irregular branching outlines of whitish scale over the pink area"],
        misleading: ["The amount of scale is easily mistaken for a measure of invasion."],
        trap: "Classifying a flat scaly lesion as actinic keratosis without considering the course, the base and the response to treatment.",
        uncertainty: "The recorded findings are nearly the same. The shape of the scale is not a validated discriminator.",
        limits: "Different body sites. The SCC subtype and depth are not recorded. Scale hides the vessels beneath it.",
        takeHome: "When scale hides the base, the image is incomplete. Palpate, remove the scale if appropriate and consider biopsy.",
        general: "Actinic keratosis, intraepidermal carcinoma and invasive SCC have been described as a progression model with overlapping dermoscopic features. European guidance confirms the diagnosis of invasive SCC by histopathology."
      },
      "ddx-016": {
        objective: "Distinguish sharply bounded dark lacunae from a mixture of black, blue and red.",
        whySimilar: "Both contain black and blue tones and appear very dark at first glance.",
        shared: ["Black and blue tones", "Red or pink areas in or around the lesion"],
        target: ["Black to blue-gray nodule with red areas and whitish streaks", "Dark crusted edge and fresh blood"],
        other: ["Several round, sharply bounded black areas in a blue-violet lesion", "No brown network"],
        misleading: ["Black colour can come from blood or from melanin.", "Bleeding occurs in vascular lesions as well as in melanoma."],
        clue: "Several round, sharply bounded dark areas in a blue-violet field.",
        trap: "Explaining a black bleeding nodule as a thrombosed vascular lesion.",
        uncertainty: "The angiokeratoma label is not confirmed by tissue in the source.",
        limits: "This pair does not contain a lesion labelled as a thrombosed angioma. The body site of the angiokeratoma is not given.",
        takeHome: "Diagnose a vascular lesion only if the lacunae are clearly visible throughout. Otherwise obtain tissue.",
        general: "In a study of 256 lesions, dark lacunae had a sensitivity of 93.8% and a specificity of 99.1% for solitary angiokeratoma. They were not found in the 32 melanomas examined.",
        options: [
          ["Several round, sharply bounded dark areas", "Documented in one image. They correspond to the description of dark lacunae in the literature."],
          ["Black and blue tones", "Present in both images."],
          ["Atypical pigment network", "Not documented in either image."],
          ["Ruler markings at the edge", "Part of the device, not of the lesion."]
        ]
      },
      "ddx-017": {
        objective: "Compare a rounded blood spot with longitudinal pigment bands in the nail.",
        whySimilar: "Both nails are dark and the plate is damaged.",
        shared: ["Dark discolouration of the nail", "Damaged nail surface or plate"],
        target: ["Longitudinal yellow-brown to dark-brown bands of different width and colour", "Central fissure with white scale and black-brown dots"],
        other: ["Homogeneous black to dark-red area", "Rounded red to red-black globules at the border and red streaks at the distal end"],
        misleading: ["Lines within the blood spot are plate texture, not a pigmented band.", "Blood does not exclude a tumour underneath."],
        clue: "Longitudinal bands of different width and colour, compared with a homogeneous red-black area with globules at its border.",
        trap: "Being reassured by blood without checking that the spot grows out.",
        uncertainty: "Neither nail has documented histopathology. The source gives no follow-up for the haemorrhage.",
        limits: "Different digits and sources. A single image cannot show growth with the nail.",
        takeHome: "Document suspected blood and follow it until it has grown out. If it does not, clarify further.",
        general: "In one study, longitudinal irregular bands were found in 81% of nail-unit melanomas and in none of the subungual haemorrhages. A homogeneous pattern was present in 92% of haemorrhages and globules in 42%.",
        options: [
          ["Longitudinal bands of different width and colour", "Documented in one image. The record of the other states that no band of brown lines is present."],
          ["Dark discolouration of the nail", "Present in both nails."],
          ["Damage to the nail plate", "Seen in both images and possible after trauma as well as with a tumour."],
          ["Air bubbles in the field", "An artefact of the contact fluid."]
        ]
      },
      "ddx-018": {
        objective: "Include the periungual skin in the assessment of every pigmented nail band.",
        whySimilar: "Both show brown pigment in the nail unit.",
        shared: ["Brown longitudinal pigment in the nail plate"],
        target: ["Uneven light and dark brown pigment on the proximal nail fold", "Fold pigment continuous with the pigment in the plate"],
        other: ["Narrow band of thin, parallel, evenly spaced lines", "No pigment seen on the fold; intact plate"],
        misleading: ["A narrow regular band is reassuring but no guarantee."],
        clue: "Uneven pigment on the nail fold that continues into the plate.",
        trap: "Examining only the nail plate and overlooking the surrounding skin.",
        uncertainty: "Pigment on the fold also occurs in benign conditions. In the other image, the periphery is out of focus.",
        limits: "The melanoma image is very small. The two frames show different parts of the nail unit.",
        takeHome: "Always examine the nail fold, hyponychium and plate together.",
        general: "Irregular lines on a brown background, micro-Hutchinson sign, a wide band and triangular pigmentation are described as suspicious features of early nail melanoma. In a follow-up study, lesions with intermediate findings remained a gray zone.",
        options: [
          ["Uneven pigment on the nail fold", "Documented in one image. No pigment on the fold is seen in the other."],
          ["Brown pigment in the nail plate", "Present in both images."],
          ["Destruction of the nail plate", "Not documented in either of these images."],
          ["Triangular shape of the band", "A criterion from the literature that is not documented here."]
        ]
      },
      "ddx-019": {
        objective: "Judge the regularity of a fibrillar pattern on the sole, not just its presence.",
        whySimilar: "Both show short oblique brown strokes on weight-bearing plantar skin.",
        shared: ["Short oblique brown strokes", "Plantar location"],
        target: ["Strokes and small dots spread unevenly", "Dense dark areas next to sparse pale ones"],
        other: ["Fine strokes in evenly spaced parallel rows", "One light-brown colour, no blotch"],
        misleading: ["The fibrillar arrangement itself occurs in both lesions."],
        clue: "Irregular distribution of strokes and dots, compared with evenly spaced rows of one colour.",
        trap: "Calling every fibrillar pattern benign.",
        uncertainty: "Ridges and furrows cannot be identified reliably in either image.",
        limits: "Two lesions from two studies. Histopathology is stated at study level.",
        takeHome: "On weight-bearing skin, regularity counts for more than the name of the pattern.",
        general: "In a multicentre study of 712 acral lesions, the parallel ridge pattern had a specificity of 99.0% and irregular diffuse pigmentation 96.6% for melanoma. Neither pattern should be assumed here, because ridges are not resolved.",
        options: [
          ["Irregular distribution of strokes and dots", "Documented in one image. The other shows evenly spaced rows of one colour."],
          ["Short oblique brown strokes", "Present in both images."],
          ["Parallel ridge pattern", "Highly specific in the literature, but it cannot be confirmed in either image."],
          ["Printed scale at the edge", "Part of the image, not a finding."]
        ]
      },
      "ddx-020": {
        objective: "Recognise the limits of BCC criteria when a trichoblastoma is possible.",
        whySimilar: "Both are partly pigmented nodules on the nasal ala with branching vessels and a large blue-gray area.",
        shared: ["Branching red vessels", "Large blue-gray oval area"],
        target: ["Smaller dark foci near the blue-gray area"],
        other: ["Dark surface crust"],
        misleading: ["Branching vessels and blue-gray areas are regarded as BCC criteria but also occur in this trichoblastoma."],
        trap: "Treating branching vessels or blue-gray areas as proof of BCC.",
        uncertainty: "The remaining differences are minor. The source study itself considers these features unreliable for the distinction.",
        limits: "Very small images. The printed arrows direct the eye. Histopathology is described for the study as a whole.",
        takeHome: "Dermoscopy cannot replace histopathology for this differential diagnosis.",
        general: "In 502 BCCs and 61 benign trichoblastic tumours, ulceration was more common in BCC, while brown dots and globules were more common in trichoblastic tumours. The authors conclude that a distinction based on these features is not reliable."
      }
    }
  };
}(typeof window === "undefined" ? globalThis : window));
