(function () {
  "use strict";

  // case-index.js lists every case with the fields the library needs; fullCase() swaps an entry for its complete record.
  const registry = window.DOCUTIS_CASE_INDEX || window.DOCUTIS_CASES;
  const data = window.DOCUTIS_DATA;
  const root = document.getElementById("caseApp");
  const reviewUi = window.DOCUTIS_REVIEW_UI || null;
  const STEPS = Object.freeze([
    { id: "inspect", name: "Inspect", title: "Inspect the image" },
    { id: "observe", name: "Observe", title: "Recorded observations" },
    { id: "differential", name: "Differential", title: "Differentials" },
    { id: "reveal", name: "Reveal", title: "Reveal the diagnosis" },
    { id: "review", name: "Review", title: "Review the case" }
  ]);
  const ZOOM_MIN = 1;
  const ZOOM_MAX = 2.5;
  const ZOOM_STEP = 0.25;
  // Coordinates refer to the displayed, diagnosis-neutral image, not the source composite.
  // Keep this small registry separate from case evidence and clinical review decisions.
  const IMAGE_CALLOUTS = Object.freeze({
    "img-g25-01b": Object.freeze([{ x: 52, y: 55, en: "Darker central area", tr: "Daha koyu merkezî alan" }]),
    "img-g25-02b": Object.freeze([{ x: 64, y: 43, en: "Uneven brown network", tr: "Düzensiz kahverengi ağ" }])
  });
  function appendImageCallouts(container, image) {
    const items = IMAGE_CALLOUTS[image.id];
    if (!diagnosisRevealed || !items) return null;
    const overlay = element("div", undefined, "case-image-callouts");
    overlay.setAttribute("aria-hidden", "true");
    items.forEach(item => {
      const circle = element("span", undefined, "case-image-callout");
      circle.style.left = `${item.x}%`;
      circle.style.top = `${item.y}%`;
      overlay.appendChild(circle);
    });
    overlay.hidden = true;
    container.appendChild(overlay);
    return { overlay, items };
  }
  function appendCalloutToggle(parent, callouts) {
    if (!callouts) return;
    const button = bilingual("button", ["Show finding marker", "Bulgu işaretini göster"], "case-button case-button-secondary case-callout-toggle");
    button.type = "button";
    button.setAttribute("aria-pressed", "false");
    const description = bilingual("p", [callouts.items.map(item => item.en).join("; "), callouts.items.map(item => item.tr).join("; ")], "case-callout-description");
    description.hidden = true;
    button.addEventListener("click", () => {
      const visible = callouts.overlay.hidden;
      callouts.overlay.hidden = !visible;
      description.hidden = !visible;
      button.setAttribute("aria-pressed", String(visible));
    });
    parent.appendChild(button);
    parent.appendChild(description);
  }
  // Governed image.src stays in the clinical payload: caseFingerprint hashes it
  // (only accessDate and metadataCheckedAt are removed). These public paths are
  // byte-identical copies with clinically meaningless names, not a new image.
  const PUBLIC_CASE_IMAGE_SRC = Object.freeze({
    "assets/media/cases/acral-melanoma-plantar-clinical.jpg": "assets/media/cases/case-01-clinical.jpg",
    "assets/media/cases/bcc-nodular-wikiderm-dermoscopy.jpg": "assets/media/cases/case-02-dermoscopy.jpg",
    "assets/media/cases/bcc-pigmented-wikiderm-dermoscopy.jpg": "assets/media/cases/case-03-dermoscopy.jpg",
    "assets/media/cases/ak-field-hand-clinical.jpg": "assets/media/cases/case-04-clinical.jpg",
    "assets/media/cases/scc-ak-paraspinal-clinical.jpg": "assets/media/cases/case-05-clinical.jpg"
  });

  function publicCaseImageSrc(image) {
    if (!image || typeof image.src !== "string") return null;
    if (PUBLIC_CASE_IMAGE_SRC[image.src]) return PUBLIC_CASE_IMAGE_SRC[image.src];
    if (/^assets\/media\/cases\/case-\d{2}-(?:clinical|dermoscopy|histopathology)\.jpg$/.test(image.src)) return image.src;
    if (/^assets\/media\/cases\/batch-\d{8}(?:-[a-z]+)*\/\d{2}-(?:clinical|dermoscopy|histopathology)\.(?:jpg|webp)$/.test(image.src)) return image.src;
    return null;
  }
  const EVIDENCE_LABELS = Object.freeze({
    histopathology: "Histopathology",
    expert_diagnosis: "Expert diagnosis",
    source_dataset_diagnosis: "Source dataset diagnosis",
    clinical_diagnosis: "Clinical diagnosis",
    laboratory_test: "Laboratory test",
    other: "Other"
  });

  // A presentation layer over existing, source-linked cases. No diagnosis or
  // review decision is changed by joining a lesson. Titles and goals are neutral
  // before reveal; comparisons only use cases already completed in this lesson.
  const starterLessons = Object.freeze([
    {
      id: "starter-network", title: ["Brown lines and image artefacts", "Kahverengi çizgiler ve görüntü artefaktları"],
      goal: ["Describe the distribution of brown lines and separate skin findings from bubbles, hairs and scale marks.", "Kahverengi çizgilerin dağılımını tarif et; deri bulgularını hava kabarcıkları, kıllar ve ölçek işaretlerinden ayır."],
      cases: ["case-g25-02", "case-g25-01"]
    },
    {
      id: "starter-face", title: ["Pigment around facial openings", "Yüzde folikül çevresindeki pigment"],
      goal: ["Compare the colour and distribution of pigment around follicular openings in three facial lesions.", "Üç yüz lezyonunda folikül açıklıkları çevresindeki pigmentin rengini ve dağılımını karşılaştır."],
      cases: ["case-g25-06", "case-g25-05", "case-g30-01"]
    },
    {
      id: "starter-acral", title: ["Pigment on the heel", "Topukta pigment dağılımı"],
      goal: ["Describe the organisation of pigment, then compare the regularity of lines, colours and darker areas.", "Pigmentin düzenini tarif et; çizgilerin, renklerin ve koyu alanların dağılımını karşılaştır."],
      cases: ["case-g26-02", "case-g26-01"]
    },
    {
      id: "starter-plaques", title: ["Pink lesions and their surface", "Pembe lezyonlar ve yüzey özellikleri"],
      goal: ["Compare scale, crust, surface breaks and contour. Identify what the images leave unresolved.", "Skuamı, krutu, yüzey kaybını ve kabarıklığı karşılaştır. Görüntülerin hangi soruları yanıtlayamadığını belirt."],
      cases: ["case-x20261203-01", "case-g32-01", "case-g33-01"]
    },
    {
      id: "starter-nails", title: ["Nail bands in context", "Bağlamıyla tırnak bantları"],
      goal: ["Describe band width, line regularity and plate integrity, then add the recorded age and source evidence.", "Bant genişliğini, çizgilerin düzenini ve tırnak plağının bütünlüğünü tarif et; ardından kayıtlı yaşı ve kaynak kanıtını değerlendir."],
      cases: ["case-g27-05", "case-b20261203-01"]
    }
  ]);
  const starterTitle = ["Start here: 12 cases in five lessons", "Buradan başla: Beş derste 12 vaka"];
  const starterPathway = { id: "starter-foundations", title: starterTitle[0], cases: starterLessons.flatMap(lesson => lesson.cases), starter: true };
  const guidedPathways = Object.freeze([
    starterPathway,
    ...starterLessons.map(lesson => ({ ...lesson, title: lesson.title[0], starter: true })),
    { id: "cutaneous-melanoma", title: "Melanoma and its mimics", cases: ["case-g25-02", "case-g25-01", "case-g25-03", "case-g27-02", "case-g26-01"] },
    {
      id: "cutaneous-squamous-cell-carcinoma",
      title: "Cutaneous SCC and keratinocytic mimics",
      cases: ["case-g32-01", "case-g33-01", "case-g30-01"],
      nextPrompt: "What do the images leave uncertain about invasion, and what evidence would resolve it?"
    },
    { id: "squamous-cell-carcinoma-in-situ", title: "Bowen disease and scaly plaque mimics", cases: ["case-b20261203-18", "case-g32-01", "case-scc-ak-paraspinal"] }
  ]);
  const guidedPrompts = Object.freeze([
    ["leading", "Working diagnosis (or uncertain)"],
    ["alternative", "Closest alternative"],
    ["next", "Next evidence to consider"]
  ]);
  let guided = null;
  let completedPathway = null;
  let activeId = null;
  let listEntryId = null;
  let listEntryButton = null;
  let caseListResults = null;
  let teacherFilters = null;
  let activeStep = 0;
  let quickRegion = null;
  let quickRegionOpen = false;
  const quickFindings = Object.freeze([
    ["Colour variation", "Renk farklılığı"], ["Uneven outline", "Düzensiz sınır"],
    ["Scale or crust", "Skuam veya krut"], ["Vessel pattern", "Damar paterni"],
    ["Pigment structure", "Pigment yapısı"], ["Cannot assess", "Değerlendiremiyorum"]
  ]);
  let diagnosisRevealed = false;
  let openComparisonId = null;
  let zoomScales = Object.create(null);
  const impressions = Object.create(null);
  const descriptions = Object.create(null);
  const hintsOpen = Object.create(null);
  let lastHintButton = null;
  const dermoscopyOpen = Object.create(null);
  let lastDermoscopyButton = null;
  const openPatternKeys = Object.create(null);
  let patternFocusId = null;
  let lastPatternButton = null;
  let lastPatternPanel = null;
  const TEACHING_TYPE_LABELS = Object.freeze({
    teaching: "Teaching case",
    reasoning: "Reasoning case",
    "expert-challenge": "Expert-challenge case"
  });
  const CERTAINTY_LABELS = Object.freeze({
    clearly_visible: "Clearly visible",
    probably: "Probably present",
    uncertain: "Uncertain",
    not_visible: "Not visible in this image"
  });
  const WEIGHT_LABELS = Object.freeze({
    major: "Major clue",
    supportive: "Supportive",
    weak: "Weak",
    conflicting: "Conflicts with a simple reading"
  });
  const ROLE_LABELS = Object.freeze({
    characteristic: "Characteristic",
    supportive: "Supportive",
    weak: "Weak",
    conflicting: "Conflicts with a simple reading",
    nonspecific: "Nonspecific",
    "context-dependent": "Context-dependent"
  });
  const EDUCATIONAL_ROLE_LABELS = Object.freeze({
    diagnostic_structure: "Diagnostic structure",
    descriptive_morphology: "Descriptive morphology, not a dermoscopic structure",
    contextual_feature: "Context, not a diagnostic structure",
    image_artifact_or_annotation: "Image mark, not a skin finding"
  });
  const INFORMATION_GAIN_LABELS = Object.freeze({
    dermoscopy_adds_major_discrimination: "Educational label: dermoscopy adds a major discriminating look. Not a validated metric.",
    dermoscopy_adds_support: "Educational label: dermoscopy adds support. Not a validated metric.",
    dermoscopy_changes_leading_differential: "Educational label: dermoscopy changes the leading comparison. Not a validated metric.",
    dermoscopy_remains_equivocal: "Educational label: dermoscopy stays equivocal. Not a validated metric."
  });
  const PAIR_PROVENANCE_LABELS = Object.freeze({
    same_lesion_confirmed: "Same lesion confirmed by the source",
    source_documented_pair: "Source-documented paired view",
    not_paired: "Not a paired lesion"
  });
  const PATTERN_GROUPS = Object.freeze([
    Object.freeze({ id: "clinical-morphology", title: "Clinical morphology", note: "Clinical looks stored on this case. A brown spot, red papule, or other descriptive shape is not a dermoscopic structure." }),
    Object.freeze({ id: "dermoscopic-structure", title: "Dermoscopic structure", note: "Named only when a dermoscopic frame supports it. A clinical photograph is not dermoscopy." }),
    Object.freeze({ id: "case-specific", title: "Case-specific observation", note: "Not promoted to a reusable pattern. Nothing was inferred from the diagnosis." }),
    Object.freeze({ id: "context", title: "Context and image information", note: "Limits and image marks. They do not count as diagnostic structures and they are not a discriminator.", quiet: true })
  ]);
  const filters = {
    diseaseId: "",
    caseType: "",
    modality: "",
    educationalLevel: "",
    anatomicalSite: "",
    pathway: "",
    curriculumLevel: "",
    spectrum: "",
    pattern: "",
    skill: "",
    reviewStatus: "",
    teachingType: ""
  };
  const IMPRESSIONS = Object.freeze([
    ["benign-appearing", "Benign-appearing"],
    ["suspicious", "Suspicious"],
    ["malignant-appearing", "Malignant-appearing"],
    ["uncertain", "Uncertain"]
  ]);

  function element(tag, text, className) {
    const node = document.createElement(tag);
    if (text !== undefined) node.textContent = text;
    if (className) node.className = className;
    return node;
  }

  function bilingual(tag, words, className) {
    const node = element(tag, document.documentElement?.lang === "tr" ? words[1] : words[0], className);
    node.setAttribute("data-no-translate", "");
    node.setAttribute("data-en", words[0]);
    node.setAttribute("data-tr", words[1]);
    return node;
  }

  function starterLesson(caseId) {
    return starterLessons.find(lesson => lesson.cases.includes(caseId));
  }

  function renderStarterEntry(parent) {
    if (!starterPathway.cases.every(id => registry.cases.some(item => item.id === id))) return;
    const section = element("section", undefined, "case-starter");
    section.appendChild(bilingual("h3", starterTitle));
    section.appendChild(bilingual("p", [
      "A first route through the collection: describe, compare and check the source. Start with one lesson or work through all twelve cases in order.",
      "Koleksiyona ilk adım: Tarif et, karşılaştır ve kaynağı incele. Tek bir ders seçebilir veya 12 vakayı sırayla çalışabilirsin."
    ]));
    section.appendChild(bilingual("p", [
      "Educational draft; clinician review required. These selected cases do not represent disease frequency. Notes and progress last only in this tab; leaving a lesson resets its position.",
      "Eğitim taslağıdır; hekim incelemesi gereklidir. Seçilen vakalar hastalıkların görülme sıklığını temsil etmez. Notlar ve ilerleme yalnızca bu sekmede tutulur; dersten çıkınca sıra başa döner."
    ], "case-kind-note"));
    const start = bilingual("button", ["Start all 12 cases", "12 vakanın tamamına başla"], "case-button");
    start.type = "button";
    start.id = "guided-path-starter-foundations";
    start.addEventListener("click", () => openPathway(starterPathway.id, "step"));
    section.appendChild(start);
    const grid = element("div", undefined, "case-starter-grid");
    starterLessons.forEach((lesson, index) => {
      const card = element("article", undefined, "case-starter-card");
      card.appendChild(bilingual("p", [`Lesson ${index + 1} · ${lesson.cases.length} cases`, `Ders ${index + 1} · ${lesson.cases.length} vaka`], "case-meta"));
      card.appendChild(bilingual("h4", lesson.title));
      card.appendChild(bilingual("p", lesson.goal));
      const button = bilingual("button", [`Start lesson ${index + 1}`, `${index + 1}. derse başla`], "case-button case-button-secondary");
      button.type = "button";
      button.id = `guided-path-${lesson.id}`;
      button.addEventListener("click", () => openPathway(lesson.id, "step"));
      card.appendChild(button);
      grid.appendChild(card);
    });
    section.appendChild(grid);
    parent.appendChild(section);
  }

  function renderStarterReview(parent, caseItem) {
    if (!guided?.pathway.starter || !diagnosisRevealed) return;
    const section = element("section", undefined, "case-starter-summary");
    section.appendChild(bilingual("h5", ["Three things to take away", "Akılda kalacak üç nokta"]));
    const paired = caseItem.pairedModality || {};
    const rows = [
      [["What do I see?", "Ne görüyorum?"], paired.dermoscopicObservation],
      [["What does dermoscopy add?", "Dermoskopi ne ekliyor?"], paired.addedValue],
      [["What remains uncertain?", "Ne belirsiz kalıyor?"], paired.limits]
    ];
    rows.forEach(([label, text]) => {
      if (!text) return;
      section.appendChild(bilingual("h6", label));
      section.appendChild(element("p", text));
    });
    section.appendChild(bilingual("p", ["Summary drawn from this case's recorded observations and limitations; clinician review required.", "Özet, bu vakanın kayıtlı gözlemlerinden ve sınırlılıklarından alınmıştır; hekim incelemesi gereklidir."], "case-kind-note"));
    parent.appendChild(section);

    const lesson = starterLesson(caseItem.id);
    const seen = new Set(guided.items.slice(0, guided.index).map(item => item.id));
    const row = asList(registry.comparisons).find(item => {
      const other = item.caseIdA === caseItem.id ? item.caseIdB : item.caseIdB === caseItem.id ? item.caseIdA : null;
      return other && lesson?.cases.includes(other) && seen.has(other);
    });
    if (!row) return;
    const otherId = row.caseIdA === caseItem.id ? row.caseIdB : row.caseIdA;
    const other = fullCase(registry.cases.find(item => item.id === otherId));
    if (!other) return;
    const comparison = element("section", undefined, "case-starter-comparison");
    comparison.appendChild(bilingual("h5", ["Compare the cases you have completed", "Tamamladığın vakaları karşılaştır"]));
    const grid = element("div", undefined, "case-starter-views");
    [other, caseItem].forEach(item => {
      const column = element("div");
      column.appendChild(element("h6", item.title));
      column.appendChild(element("p", item.diagnosisLabel, "case-review-badge"));
      const image = item.images.find(view => view.type === "dermoscopy");
      if (image) renderZoomableImage(column, item, image);
      grid.appendChild(column);
    });
    comparison.appendChild(grid);
    if (row.discriminator) comparison.appendChild(element("p", row.discriminator));
    else comparison.appendChild(bilingual("p", ["No single discriminator is stored for these examples. Compare the context and the source evidence.", "Bu örnekler için tek bir ayırt edici bulgu kayıtlı değildir. Bağlamı ve kaynak kanıtını karşılaştır."]));
    comparison.appendChild(element("p", row.limits, "case-kind-note"));
    parent.appendChild(comparison);
  }

  function showLoadError(message) {
    if (!root) return;
    root.replaceChildren();
    const note = element("p", message, "case-empty");
    note.setAttribute("role", "alert");
    root.appendChild(note);
  }

  if (!root) return;
  if (!registry || !Array.isArray(registry.cases) || !data || !Array.isArray(data.diseases)) {
    showLoadError("Case data did not load. No observations, differentials or diagnoses are shown in their place.");
    return;
  }

  function asList(value) {
    return Array.isArray(value) ? value : [];
  }

  function curriculumMap() {
    return registry.curriculum || null;
  }

  function curriculumEntries() {
    const map = curriculumMap();
    return map && Array.isArray(map.entries) ? map.entries : [];
  }

  function entryFor(caseItem) {
    if (!caseItem) return null;
    return curriculumEntries().find(entry => entry.caseId === caseItem.id) || null;
  }

  function levelMeta(level) {
    const map = curriculumMap();
    return map && Array.isArray(map.levels) ? map.levels.find(item => item.level === level) || null : null;
  }

  // Fold accents and Turkish dotless i for anatomical searches.
  function foldSearch(value) {
    return String(value == null ? "" : value)
      .normalize("NFC")
      .toLocaleLowerCase("tr")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/ı/g, "i")
      .replace(/[^\p{L}\p{N}]+/gu, " ")
      .trim();
  }

  function siteSearchText(item) {
    const site = item.patientContext && item.patientContext.anatomicalSite || "";
    const translate = window.DOCUTIS_LOCALE && window.DOCUTIS_LOCALE.translate;
    const turkish = site && typeof translate === "function" ? translate(site) : "";
    if (document.documentElement?.lang === "de" && site === "Back") return foldSearch("Back Rücken Ruecken");
    return foldSearch(`${site} ${turkish || ""}`);
  }

  function cases() {
    const siteQuery = foldSearch(filters.anatomicalSite);
    const list = registry.cases.filter(item => {
      if (filters.modality === "paired" && !isTruePair(item)) return false;
      if (filters.modality && filters.modality !== "paired" && !asList(item.images).some(image => image.type === filters.modality)) return false;
      if (filters.caseType && item.caseType !== filters.caseType) return false;
      if (filters.educationalLevel && item.educationalLevel !== filters.educationalLevel) return false;
      if (siteQuery && !siteSearchText(item).includes(siteQuery)) return false;
      const entry = entryFor(item);
      if (filters.pathway && (!entry || !curriculumMap() || curriculumMap().id !== filters.pathway)) return false;
      if (filters.curriculumLevel && (!entry || String(entry.level) !== String(filters.curriculumLevel))) return false;
      if (filters.spectrum && (!entry || entry.spectrum !== filters.spectrum)) return false;
      if (filters.skill && (!entry || !asList(entry.skillIds).includes(filters.skill))) return false;
      if (filters.pattern && !asList(item.patterns).some(pattern => pattern && pattern.id === filters.pattern)) return false;
      if (filters.reviewStatus === "reviewed" && !isReviewed(item)) return false;
      if (filters.reviewStatus === "required" && isReviewed(item)) return false;
      if (filters.teachingType && teachingTypeOf(item) !== filters.teachingType) return false;
      return true;
    });
    if (filters.pathway) {
      list.sort((a, b) => ((entryFor(a) || {}).order || 0) - ((entryFor(b) || {}).order || 0));
    }
    return list;
  }


  function teachingTypeOf(caseItem) {
    const entry = entryFor(caseItem);
    if (entry && entry.teachingType) return entry.teachingType;
    if (caseItem && caseItem.academy && caseItem.academy.teachingType) return caseItem.academy.teachingType;
    return "";
  }

  function teachingTypeLabel(caseItem) {
    return TEACHING_TYPE_LABELS[teachingTypeOf(caseItem)] || "";
  }

  function diseaseName(id) {
    return data.diseases.find(item => item.id === id)?.name || id;
  }

  function reviewLabel(caseItem) {
    const publicReview = reviewUi?.asset("case", caseItem.id);
    if (publicReview) return reviewUi.statusLabel(publicReview.status);
    return caseItem.reviewStatus === "clinician reviewed" ? "Clinician reviewed" : "Clinician review required";
  }

  function isReviewed(caseItem) {
    const publicReview = reviewUi?.asset("case", caseItem.id);
    return caseItem.reviewStatus === "clinician reviewed" || publicReview?.status === "clinician reviewed";
  }

  function reviewExplanation(caseItem) {
    if (isReviewed(caseItem)) {
      return "A clinician-reviewed decision is recorded for this exact case version. It is educational material, not clinical decision support.";
    }
    return "Review required. This case is not clinician reviewed. That means it is educational draft material with no physician attestation in Docutis.";
  }

  function evidenceLabel(method) {
    if (Object.prototype.hasOwnProperty.call(EVIDENCE_LABELS, method)) return EVIDENCE_LABELS[method];
    return "Recorded confirmation method";
  }

  const DIAGNOSIS_MODIFIERS = new Set([
    "well", "differentiated", "cutaneous", "adjacent", "nodular", "pigmented",
    "acral", "lentiginous", "superficial", "invasive", "ulcerated", "early",
    "advanced", "amelanotic", "hypomelanotic", "hypertrophic"
  ]);

  function foldDiagnosisToken(token) {
    if (token === "keratoses") return "keratosis";
    if (token === "carcinomas") return "carcinoma";
    if (token === "melanomas") return "melanoma";
    return token;
  }

  function diagnosisTokens(text) {
    return String(text || "")
      .replace(/\([^)]*\)/g, " ")
      .toLocaleLowerCase("en")
      .replace(/[^a-z0-9]+/g, " ")
      .trim()
      .split(/\s+/)
      .filter(Boolean)
      .map(foldDiagnosisToken);
  }

  function recordedDiagnosisPhrases(caseItem) {
    const sources = [
      caseItem.diagnosisLabel,
      caseItem.diagnosticGroundTruth && caseItem.diagnosticGroundTruth.confirmedDiagnosis,
      diseaseName(caseItem.diseaseId)
    ].filter(name => typeof name === "string" && name.trim().length > 3);
    const phrases = [];
    const seen = new Set();
    function add(tokens) {
      if (!tokens.length) return;
      if (tokens.length === 1 && tokens[0].length < 6) return;
      const key = tokens.join(" ");
      if (seen.has(key)) return;
      seen.add(key);
      phrases.push(tokens);
    }
    sources.forEach(source => {
      String(source).replace(/\([^)]*\)/g, " ").split(/\s*(?:\/|\band\b|\bwith\b)\s*/i).forEach(segment => {
        const tokens = diagnosisTokens(segment);
        add(tokens);
        add(tokens.filter(token => !DIAGNOSIS_MODIFIERS.has(token)));
      });
    });
    return phrases;
  }

  function tokensContainPhrase(haystack, phrase) {
    if (!phrase.length || haystack.length < phrase.length) return false;
    for (let index = 0; index <= haystack.length - phrase.length; index += 1) {
      let matched = true;
      for (let offset = 0; offset < phrase.length; offset += 1) {
        if (haystack[index + offset] !== phrase[offset]) {
          matched = false;
          break;
        }
      }
      if (matched) return true;
    }
    return false;
  }

  function mentionsRecordedDiagnosis(text, caseItem) {
    const haystack = diagnosisTokens(text);
    if (!haystack.length) return false;
    return recordedDiagnosisPhrases(caseItem).some(phrase => tokensContainPhrase(haystack, phrase));
  }

  function storedViewSummary(caseItem) {
    const labels = [];
    asList(caseItem.images).forEach(image => {
      if (!image) return;
      const label = imageKindLabel(image);
      if (!labels.includes(label)) labels.push(label);
    });
    return labels.length ? labels.join(" and ") : "No image is stored";
  }

  function imageKindLabel(image) {
    if (image.type === "dermoscopy") return "Dermoscopic image";
    if (image.type === "clinical") return "Clinical photograph";
    if (image.type === "histopathology") return "Microscopy image";
    return "Image";
  }

  function inspectAlt(caseItem, image) {
    if (image.alt && !mentionsRecordedDiagnosis(image.alt, caseItem)) return image.alt;
    const kind = imageKindLabel(image);
    const siteRaw = caseItem.patientContext && caseItem.patientContext.anatomicalSite || "site not recorded";
    const site = mentionsRecordedDiagnosis(siteRaw, caseItem) ? "site not recorded" : siteRaw;
    const recorded = asList(caseItem.observations).map(item => item && item.text).filter(Boolean);
    const observations = recorded.filter(item => !mentionsRecordedDiagnosis(item, caseItem));
    let alt;
    if (!recorded.length) {
      alt = `${kind}, ${site}. No observation text is recorded for this case.`;
    } else if (!observations.length) {
      alt = `${kind}, ${site}. No diagnosis is included in this image description.`;
    } else {
      alt = `${kind}, ${site}. Recorded observations: ${observations.join(" ")}`;
    }
    if (mentionsRecordedDiagnosis(alt, caseItem)) {
      alt = `${kind}, ${site}. No diagnosis is included in this image description.`;
    }
    if (mentionsRecordedDiagnosis(alt, caseItem)) {
      alt = `${kind}. No diagnosis is included in this image description.`;
    }
    return alt;
  }


  const CONFIRMATION_PATTERN = /\b(?:histopathologically\s+confirmed\s+as|was\s+confirmed\s+as|confirmed\s+as|author-labeled|uploader-labeled|uploader\s+[a-z0-9-]+\s+label|source\s+caption\s+specifies|primary\s+teaching\s+diagnosis|in\s+this\s+labeled\s+example)\b/i;
  const EXACT_PRE_REVEAL = new Map([
    ["Multiple AKs on a sun-damaged field illustrate field cancerization rather than an isolated keratosis.", "Multiple rough spots on a sun-damaged field illustrate field change rather than an isolated lesion."],
    ["The pairing illustrates the AK\u2013SCC continuum: a more concerning hypertrophic focus beside an adjacent actinic keratosis in damaged skin.", "A more concerning hypertrophic focus sits beside an adjacent flatter keratotic change in damaged skin."],
    ["Discrete grit-like keratotic AKs on photoaged skin differ from diffuse eczematous plaques", "Discrete grit-like keratotic spots on photoaged skin differ from diffuse eczematous plaques"],
    ["Adjacent AK supports continuum teaching without merging both labels into one lesion.", "A neighboring flatter keratotic change supports continuum teaching without merging both findings into one lesion."]
  ]);

  function stripConfirmingTail(clause) {
    return String(clause || "").replace(/\s+in this labeled example\b/ig, "").replace(/[;,]\s*$/, "").trim();
  }

  function splitDisclosure(text) {
    const original = String(text || "");
    const trimmed = original.trim();
    if (!trimmed) return { visible: "", withheld: "" };
    if (EXACT_PRE_REVEAL.has(trimmed)) return { visible: EXACT_PRE_REVEAL.get(trimmed), withheld: trimmed };
    if (!CONFIRMATION_PATTERN.test(trimmed)) return { visible: original, withheld: "" };
    const clauses = trimmed.split(/\s*;\s*/);
    if (clauses.length > 1) {
      const kept = clauses.map(stripConfirmingTail).filter(clause => clause && !CONFIRMATION_PATTERN.test(clause));
      let visible = kept.join("; ");
      if (visible) visible = visible.charAt(0).toUpperCase() + visible.slice(1);
      return { visible, withheld: trimmed };
    }
    const stripped = stripConfirmingTail(trimmed);
    if (stripped && stripped !== trimmed && !CONFIRMATION_PATTERN.test(stripped)) return { visible: stripped, withheld: trimmed };
    return { visible: "", withheld: trimmed };
  }

  function preRevealDisplay(text) {
    if (text == null) return "";
    if (diagnosisRevealed) return text;
    return splitDisclosure(text).visible;
  }

  function heldSourceNotes(caseItem) {
    const notes = [];
    const seen = new Set();
    function consider(value) {
      const parts = splitDisclosure(value);
      if (!parts.withheld || seen.has(parts.withheld)) return;
      seen.add(parts.withheld);
      notes.push(parts.withheld);
    }
    asList(caseItem.observations).forEach(item => consider(item && item.text));
    asList(caseItem.dermoscopicFeatures).forEach(item => consider(item && (item.label || item.token)));
    asList(caseItem.interpretations).forEach(item => consider(item && item.text));
    asList(caseItem.differentials).forEach(diff => {
      if (!diff) return;
      consider(diff.teachingDistinction);
      asList(diff.supportingFeatures).forEach(consider);
      asList(diff.contradictingFeatures).forEach(consider);
    });
    return notes;
  }

  function appendHeldSourceNotes(parent, caseItem) {
    const notes = heldSourceNotes(caseItem);
    if (!notes.length) return;
    const section = element("section", undefined, "case-held-notes");
    section.appendChild(element("h5", "Source notes"));
    notes.forEach(note => section.appendChild(element("p", note)));
    parent.appendChild(section);
  }

  function appendRecordedOrConcealed(section, items, kindLabel, className, textOfItem, emptyText) {
    if (!renderLabeledList(section, items, kindLabel, className, textOfItem)) {
      const stored = items.some(item => {
        const text = textOfItem(item);
        return text || (item && ((item.text || item.label || item.token || "").trim()));
      });
      if (!stored || diagnosisRevealed) section.appendChild(element("p", emptyText, "case-empty"));
    }
  }

  function flowMessage(caseItem) {
    const step = STEPS[activeStep];
    const nameVisible = diagnosisRevealed && activeStep >= 3 && caseItem.diagnosisLabel;
    const diagnosis = nameVisible
      ? `Diagnosis revealed: ${caseItem.diagnosisLabel}.`
      : "Diagnosis hidden.";
    return `Step ${activeStep + 1} of ${STEPS.length}: ${step.title}. ${diagnosis}`;
  }

  function uniqueValues(getter) {
    return [...new Set(registry.cases.map(getter).filter(Boolean))].sort((a, b) => String(a).localeCompare(String(b)));
  }

  function addSelect(parent, key, label, options) {
    const wrap = element("label", undefined, "case-filter");
    wrap.appendChild(document.createTextNode(label));
    const select = document.createElement("select");
    select.setAttribute("aria-label", label);
    select.setAttribute("data-filter-key", key);
    options.forEach(([value, textValue]) => select.appendChild(new Option(textValue, value)));
    select.value = filters[key] || "";
    select.addEventListener("change", () => { filters[key] = select.value; renderListResults(); });
    wrap.appendChild(select);
    parent.appendChild(wrap);
  }

  function renderFilters(parent, showTeacherFilters) {
    const pathway = curriculumMap();
    if (pathway && pathway.title) {
      const toggle = element("button", pathway.title, "case-button case-button-secondary");
      const note = element("p", undefined, "case-kind-note");
      toggle.type = "button";
      toggle.setAttribute("aria-label", "Learn Melanoma pathway");
      function updatePathwayState() {
        toggle.setAttribute("aria-pressed", String(Boolean(filters.pathway)));
        note.textContent = filters.pathway
          ? "Cases are shown in curriculum order."
          : "Choose Learn Melanoma to browse the curriculum in order.";
      }
      updatePathwayState();
      toggle.addEventListener("click", () => {
        filters.pathway = filters.pathway ? "" : pathway.id;
        updatePathwayState();
        renderListResults();
      });
      parent.appendChild(toggle);
      parent.appendChild(note);
    }
    const bar = element("div", undefined, "case-filters");
    addSelect(bar, "caseType", "Case type", [["", "All"], ...uniqueValues(item => item.caseType).map(value => [value, String(value).replaceAll("_", " ")])]);
    addSelect(bar, "modality", "Image views", [["", "Any view"], ["paired", "Paired clinical and dermoscopic"], ["clinical", "Clinical photograph available"], ["dermoscopy", "Dermoscopy available"]]);
    addSelect(bar, "educationalLevel", "Level", [["", "All"], ...uniqueValues(item => item.educationalLevel).map(value => [value, value])]);
    addSelect(bar, "curriculumLevel", "Curriculum level", [["", "All"], ...((pathway && pathway.levels) || []).map(level => [String(level.level), `${level.level}. ${level.title}`])]);
    addSelect(bar, "teachingType", "Teaching type", [["", "All"], ["teaching", "Teaching case"], ["reasoning", "Reasoning case"], ["expert-challenge", "Expert-challenge case"]]);
    const siteWrap = element("label", undefined, "case-filter");
    siteWrap.appendChild(document.createTextNode("Site contains"));
    const input = document.createElement("input");
    input.type = "search";
    input.setAttribute("aria-label", "Site contains");
    input.setAttribute("data-filter-key", "anatomicalSite");
    input.placeholder = "e.g. hand, back";
    input.value = filters.anatomicalSite;
    input.addEventListener("input", () => { filters.anatomicalSite = input.value; renderListResults(); });
    siteWrap.appendChild(input);
    bar.appendChild(siteWrap);
    parent.appendChild(bar);

    const teacher = document.createElement("details");
    teacher.className = "case-teacher-filters";
    teacher.open = showTeacherFilters;
    teacherFilters = teacher;
    teacher.appendChild(element("summary", "Teacher filters"));
    teacher.appendChild(element("p", "Closed by default. Spectrum and skill filters expose the curriculum class, so leave them closed during a first pass.", "case-kind-note"));
    const teacherBar = element("div", undefined, "case-filters");
    addSelect(teacherBar, "spectrum", "Spectrum", [["", "All"], ["melanoma", "Melanoma-spectrum"], ["mimic", "Mimic"]]);
    addSelect(teacherBar, "skill", "Skill", [["", "All"], ...((pathway && pathway.skills) || []).map(skill => [skill.id, skill.title])]);
    const patternOptions = [["", "All"]];
    const seenPatterns = new Set();
    registry.cases.forEach(item => asList(item.patterns).forEach(pattern => {
      if (!pattern || !pattern.id || seenPatterns.has(pattern.id)) return;
      seenPatterns.add(pattern.id);
      patternOptions.push([pattern.id, pattern.label || pattern.id]);
    }));
    addSelect(teacherBar, "pattern", "Pattern", patternOptions);
    addSelect(teacherBar, "reviewStatus", "Review status", [["", "All"], ["required", "Review required"], ["reviewed", "Clinician reviewed"]]);
    teacher.appendChild(teacherBar);
    parent.appendChild(teacher);
    const reset = element("button", "Reset case filters", "case-button case-button-secondary");
    reset.type = "button";
    reset.addEventListener("click", () => {
      Object.keys(filters).forEach(key => { filters[key] = ""; });
      renderList().focus();
    });
    parent.appendChild(reset);
    return reset;
  }

  function appendSourcePageLink(parent, image) {
    if (!image || !image.sourceUrl) return;
    const link = element("a", "Source page (opens in a new tab)");
    link.href = image.sourceUrl;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    parent.appendChild(link);
  }

  function renderProvenance(parent, image) {
    const box = element("div", undefined, "case-provenance");
    const line = element("p", `${image.creator} · `, "case-provenance-line");
    const licence = element(image.licenseUrl ? "a" : "span", image.license);
    if (image.licenseUrl) {
      licence.href = image.licenseUrl;
      licence.target = "_blank";
      licence.rel = "noopener noreferrer";
    }
    line.appendChild(licence);
    box.appendChild(line);
    if (diagnosisRevealed) appendSourcePageLink(box, image);
    else box.appendChild(element("p", "Source page opens after the diagnosis is revealed.", "case-provenance-held"));
    let attribution = box;
    if (guided?.pathway.starter) {
      attribution = element("details", undefined, "case-disclosure");
      attribution.appendChild(bilingual("summary", ["Attribution and image preparation", "Görsel atfı ve hazırlama bilgileri"]));
      box.appendChild(attribution);
    }
    attribution.appendChild(element("p", image.attribution, "case-attribution"));
    if (image.modificationStatus !== "unmodified" && image.modificationsNotes) {
      let note = `Modification: ${image.modificationsNotes}`;
      if (/BY-SA/i.test(image.license || "")) {
        const lang = document.documentElement?.lang;
        note += lang === "de"
          ? ` · Bearbeitet — lizenziert unter ${image.license}.`
          : lang === "tr"
            ? ` · Düzenlendi — ${image.license} ile lisanslıdır.`
            : ` · Adapted — licensed under ${image.license}.`;
      }
      attribution.appendChild(element("p", note, "case-mod-note"));
    }
    parent.appendChild(box);
  }

  function renderZoomableImage(parent, caseItem, image) {
    const publicSrc = publicCaseImageSrc(image);
    if (!publicSrc) {
      parent.appendChild(element("p", "This image has no diagnosis-neutral public file. The stored filename was not used.", "case-empty"));
      return;
    }
    const figure = element("figure", undefined, "case-figure");
    const controls = element("div", undefined, "case-zoom-controls");
    controls.setAttribute("role", "group");
    controls.setAttribute("aria-label", `Zoom ${imageKindLabel(image)}`);
    const zoomOut = element("button", "Zoom out", "case-button case-button-secondary case-zoom-button");
    const zoomIn = element("button", "Zoom in", "case-button case-button-secondary case-zoom-button");
    const zoomReset = element("button", "Reset zoom", "case-button case-button-secondary case-zoom-button");
    [zoomOut, zoomIn, zoomReset].forEach(button => { button.type = "button"; });
    const zoomStatus = element("p", "", "case-zoom-status");
    zoomStatus.setAttribute("role", "status");
    zoomStatus.setAttribute("aria-live", "polite");
    const viewport = element("div", undefined, "case-zoom-viewport");
    viewport.tabIndex = 0;
    viewport.setAttribute("tabindex", "0");
    viewport.setAttribute("role", "region");
    viewport.setAttribute("aria-label", "Image inspection. Scroll or use arrow keys to pan when zoomed in.");
    const img = document.createElement("img");
    img.src = publicSrc;
    img.alt = inspectAlt(caseItem, image);
    if (image.dimensions) {
      img.width = image.dimensions.width;
      img.height = image.dimensions.height;
    }
    img.loading = "lazy";
    img.decoding = "async";
    function applyZoom() {
      const scale = zoomScales[image.id] || 1;
      imageLayer.style.width = `${Math.round(scale * 100)}%`;
      zoomStatus.textContent = `Image zoom ${Math.round(scale * 100)} percent`;
      zoomOut.disabled = scale <= ZOOM_MIN;
      zoomIn.disabled = scale >= ZOOM_MAX;
      zoomReset.disabled = scale === ZOOM_MIN;
    }
    function setZoom(next) {
      const clamped = Math.min(ZOOM_MAX, Math.max(ZOOM_MIN, Math.round(next * 100) / 100));
      zoomScales[image.id] = clamped;
      applyZoom();
    }
    zoomOut.addEventListener("click", () => setZoom((zoomScales[image.id] || 1) - ZOOM_STEP));
    zoomIn.addEventListener("click", () => setZoom((zoomScales[image.id] || 1) + ZOOM_STEP));
    zoomReset.addEventListener("click", () => setZoom(ZOOM_MIN));
    viewport.addEventListener("keydown", event => {
      const deltas = { ArrowUp: [0, -48], ArrowDown: [0, 48], ArrowLeft: [-48, 0], ArrowRight: [48, 0] };
      const delta = deltas[event.key];
      if (!delta || typeof viewport.scrollBy !== "function") return;
      viewport.scrollBy({ left: delta[0], top: delta[1] });
      if (typeof event.preventDefault === "function") event.preventDefault();
    });
    const imageLayer = element("div", undefined, "case-annotated-image");
    imageLayer.appendChild(img);
    const callouts = appendImageCallouts(imageLayer, image);
    applyZoom();
    controls.appendChild(zoomOut);
    controls.appendChild(zoomIn);
    controls.appendChild(zoomReset);
    controls.appendChild(zoomStatus);
    viewport.appendChild(imageLayer);
    figure.appendChild(controls);
    figure.appendChild(viewport);
    appendCalloutToggle(figure, callouts);
    const site = caseItem.patientContext && caseItem.patientContext.anatomicalSite || "Site not recorded";
    const caption = element("figcaption", `${imageKindLabel(image)} · ${site}. Diagnostic caption stays hidden until you reveal the diagnosis.`);
    figure.appendChild(caption);
    parent.appendChild(figure);
    renderProvenance(parent, image);
  }

  function renderFirstImpression(parent, caseItem) {
    const box = element("fieldset", undefined, "case-impression");
    box.appendChild(element("legend", "First impression, before you read a diagnosis"));
    box.appendChild(element("p", "Self-assessment only. Not a device output, not a score, and not a diagnosis.", "case-kind-note"));
    const row = element("div", undefined, "case-impression-row");
    IMPRESSIONS.forEach(([value, label]) => {
      const button = element("button", label, "case-button case-button-secondary");
      button.type = "button";
      button.setAttribute("aria-pressed", impressions[caseItem.id] === value ? "true" : "false");
      button.addEventListener("click", () => {
        impressions[caseItem.id] = value;
        renderDetail(caseItem, "none");
      });
      row.appendChild(button);
    });
    box.appendChild(row);
    const chosen = IMPRESSIONS.find(item => item[0] === impressions[caseItem.id]);
    if (chosen) box.appendChild(element("p", `Recorded in this page session: ${chosen[1]}. Not submitted and not scored.`, "case-kind-note"));
    parent.appendChild(box);
  }

  function pairedImageViews(caseItem) {
    const images = asList(caseItem.images).filter(Boolean);
    const clinical = images.filter(image => image.type === "clinical");
    const dermoscopy = images.filter(image => image.type === "dermoscopy");
    return { images, clinical, dermoscopy, paired: clinical.length > 0 && dermoscopy.length > 0 };
  }

  function pairRecord(caseItem) {
    return asList(registry && registry.pairProvenance).find(row => row && row.caseId === caseItem.id) || null;
  }

  function isTruePair(caseItem) {
    const record = pairRecord(caseItem);
    return !!(record && record.provenance && record.provenance !== "not_paired" && pairedImageViews(caseItem).paired);
  }

  function dermoscopyContentVisible(caseItem) {
    if (!isTruePair(caseItem)) return true;
    if (diagnosisRevealed) return true;
    return !!dermoscopyOpen[caseItem.id];
  }

  function modalityStatusText(caseItem) {
    const views = pairedImageViews(caseItem);
    if (isTruePair(caseItem)) {
      if (dermoscopyContentVisible(caseItem) && !diagnosisRevealed) {
        return "Modality on screen: clinical photograph and dermoscopic image. The diagnosis is still hidden.";
      }
      if (!dermoscopyContentVisible(caseItem)) {
        return "Modality on screen: clinical photograph only. The dermoscopic image is hidden. Showing dermoscopy does not reveal the diagnosis.";
      }
      return "Modality on screen: clinical photograph and dermoscopic image. The diagnosis is revealed.";
    }
    const hasHisto = views.images.some(image => image.type === "histopathology");
    if (views.dermoscopy.length && !views.clinical.length) {
      if (hasHisto && diagnosisRevealed) return "Modality on screen: dermoscopic and microscopy images. No clinical photograph of this lesion is stored.";
      if (hasHisto) return "Modality on screen: dermoscopic image. The microscopy image opens after the diagnosis is revealed. No clinical photograph of this lesion is stored.";
      return "Modality on screen: dermoscopic image. No clinical photograph of this lesion is stored.";
    }
    if (views.clinical.length && !views.dermoscopy.length) return "Modality on screen: clinical photograph. No dermoscopic image of this lesion is stored.";
    return "Modality on screen: the stored images. This case is not a documented pair.";
  }

  function renderDermoscopyToggle(parent, caseItem) {
    if (!isTruePair(caseItem) || diagnosisRevealed) return;
    const open = !!dermoscopyOpen[caseItem.id];
    const button = element("button", open ? "Hide dermoscopy" : "Show dermoscopy", "case-button case-dermoscopy-toggle");
    button.type = "button";
    button.setAttribute("aria-expanded", open ? "true" : "false");
    button.setAttribute("aria-controls", "caseDermoscopyPanel");
    button.setAttribute("aria-describedby", "caseModalityStatus");
    lastDermoscopyButton = button;
    button.addEventListener("click", () => {
      dermoscopyOpen[caseItem.id] = !open;
      if (guided && !open) guided.dermoscopySeen = true;
      renderDetail(caseItem, "dermoscopy");
    });
    parent.appendChild(button);
    parent.appendChild(element("p", open
      ? "Dermoscopy is open. The clinical photograph stays available. The diagnosis stays hidden."
      : "Dermoscopy is closed. Only the clinical photograph is on screen.", "case-kind-note"));
  }

  function renderPairStage(parent, caseItem) {
    if (!isTruePair(caseItem)) return false;
    const status = element("p", modalityStatusText(caseItem), "case-modality-status");
    status.id = "caseModalityStatus";
    parent.appendChild(status);
    renderDermoscopyToggle(parent, caseItem);
    const open = dermoscopyContentVisible(caseItem);
    const stage = element("div", undefined, open ? "case-pair-stage is-open" : "case-pair-stage");
    const views = pairedImageViews(caseItem);
    const clinicalSection = element("section", undefined, "case-view");
    clinicalSection.appendChild(element("h5", "Clinical view"));
    clinicalSection.appendChild(element("p", "This frame is a clinical photograph. It is not a dermoscopic structure.", "case-kind-note"));
    views.clinical.forEach(image => renderZoomableImage(clinicalSection, caseItem, image));
    stage.appendChild(clinicalSection);
    const dermoSection = element("section", undefined, "case-view");
    dermoSection.id = "caseDermoscopyPanel";
    dermoSection.hidden = !open;
    dermoSection.appendChild(element("h5", "Dermoscopic view"));
    dermoSection.appendChild(element("p", open
      ? "This frame is dermoscopy. Do not read its structures back onto the clinical photograph unless the case says they are there. The diagnosis is not revealed by opening this frame."
      : "Dermoscopic image hidden.", "case-kind-note"));
    if (open) views.dermoscopy.forEach(image => renderZoomableImage(dermoSection, caseItem, image));
    stage.appendChild(dermoSection);
    parent.appendChild(stage);
    const block = caseItem.pairedModality;
    if (block && typeof block.clinicalObservation === "string") {
      parent.appendChild(element("p", block.clinicalObservation));
    }
    if (open && block) {
      const integration = element("section", undefined, "case-view case-view-integration");
      integration.appendChild(element("h5", "What the dermoscopic frame adds"));
      if (block.dermoscopicObservation) integration.appendChild(element("p", block.dermoscopicObservation));
      if (guided?.pathway.starter && !diagnosisRevealed) {
        parent.appendChild(integration);
        return true;
      }
      if (block.addedValue) integration.appendChild(element("p", block.addedValue));
      if (block.reasoningImpact) integration.appendChild(element("p", block.reasoningImpact));
      if (block.limits) integration.appendChild(element("p", block.limits));
      if (!diagnosisRevealed && block.informationGain && INFORMATION_GAIN_LABELS[block.informationGain]) {
        integration.appendChild(element("p", INFORMATION_GAIN_LABELS[block.informationGain], "case-kind-note"));
      }
      if (typeof caseItem.modalityIntegration === "string" && caseItem.modalityIntegration.trim()) {
        integration.appendChild(element("p", caseItem.modalityIntegration));
      }
      parent.appendChild(integration);
    }
    return true;
  }

  function renderPairComparison(parent, caseItem) {
    if (!diagnosisRevealed || !isTruePair(caseItem)) return;
    const block = caseItem.pairedModality;
    const comparison = block && block.comparison;
    if (!comparison) return;
    const section = element("section", undefined, "case-view case-view-integration");
    section.appendChild(element("h5", "Clinical and dermoscopy, after the diagnosis"));
    const record = pairRecord(caseItem);
    if (record) {
      section.appendChild(element("p", `Pair provenance: ${PAIR_PROVENANCE_LABELS[record.provenance] || record.provenance}.`));
      if (record.basis) section.appendChild(element("p", record.basis));
    }
    if (block.informationGain && INFORMATION_GAIN_LABELS[block.informationGain]) {
      section.appendChild(element("p", INFORMATION_GAIN_LABELS[block.informationGain], "case-kind-note"));
    }
    section.appendChild(element("p", `Clinical clue: ${comparison.clinicalClue}`));
    section.appendChild(element("p", `Dermoscopic clue: ${comparison.dermoscopicClue}`));
    section.appendChild(element("p", `Added information: ${comparison.addedInformation}`));
    section.appendChild(element("p", comparison.diagnosticConflict
      ? `Diagnostic conflict: ${comparison.diagnosticConflict}`
      : "Diagnostic conflict: none stored. The two frames do not record different impressions."));
    section.appendChild(element("p", `Teaching rule: ${comparison.teachingRule}`));
    parent.appendChild(section);
  }

  function renderInspect(parent, caseItem) {
    parent.appendChild(element("p", "Look at the image, creator, license and attribution. Zoom only changes the view on this page. The diagnosis stays hidden on this step.", "case-step-intro"));
    renderFirstImpression(parent, caseItem);
    const views = pairedImageViews(caseItem);
    if (!views.images.length) {
      parent.appendChild(element("p", "No image is recorded for this case. None was added.", "case-empty"));
      return;
    }
    if (guided && isTruePair(caseItem) && !diagnosisRevealed) {
      parent.appendChild(element("p", "Start with the clinical photograph. The dermoscopic view opens in Observe.", "case-kind-note"));
      views.clinical.forEach(image => renderZoomableImage(parent, caseItem, image));
      return;
    }
    if (renderPairStage(parent, caseItem)) return;
    const status = element("p", modalityStatusText(caseItem), "case-modality-status");
    status.id = "caseModalityStatus";
    parent.appendChild(status);
    const inspectImages = diagnosisRevealed
      ? views.images
      : views.images.filter(image => image.type !== "histopathology");
    if (views.images.some(image => image.type === "histopathology") && !diagnosisRevealed) {
      parent.appendChild(element("p", "The microscopy image opens after the diagnosis is revealed.", "case-kind-note"));
    }
    inspectImages.forEach(image => renderZoomableImage(parent, caseItem, image));
  }

  function renderLabeledList(parent, items, kindLabel, className, textOfItem) {
    if (!items.length) return false;
    const list = element("ul", undefined, "case-kind-list");
    items.forEach(item => {
      const text = textOfItem(item);
      if (!text) return;
      const li = element("li");
      li.appendChild(element("span", kindLabel, `case-kind ${className}`));
      li.appendChild(document.createTextNode(` ${text}`));
      list.appendChild(li);
    });
    if (!list.children.length) return false;
    parent.appendChild(list);
    return true;
  }

  function renderObservationPrompts(parent, caseItem) {
    const prompts = asList(caseItem.observationPrompts).map(preRevealDisplay).filter(Boolean);
    if (!prompts.length) return;
    const section = element("section", undefined, "case-kind-section case-kind-section-observation");
    section.appendChild(element("h5", "Look for"));
    section.appendChild(element("p", "These prompts name what to inspect. They do not name the diagnosis.", "case-kind-note"));
    const list = element("ul", undefined, "case-kind-list");
    prompts.forEach(prompt => {
      const item = element("li", prompt);
      list.appendChild(item);
    });
    section.appendChild(list);
    const hints = asList(caseItem.hints).map(preRevealDisplay).filter(Boolean);
    if (hints.length) {
      const hintButton = element("button", hintsOpen[caseItem.id] ? "Hide hint" : "Show a hint", "case-button case-button-secondary");
      hintButton.type = "button";
      hintButton.setAttribute("aria-pressed", hintsOpen[caseItem.id] ? "true" : "false");
      hintButton.setAttribute("aria-controls", "caseHintPanel");
      lastHintButton = hintButton;
      hintButton.addEventListener("click", () => {
        hintsOpen[caseItem.id] = !hintsOpen[caseItem.id];
        renderDetail(caseItem, "hint");
      });
      section.appendChild(hintButton);
      const panel = element("div", undefined, "case-hint");
      panel.id = "caseHintPanel";
      panel.hidden = !hintsOpen[caseItem.id];
      if (hintsOpen[caseItem.id]) hints.forEach(hint => panel.appendChild(element("p", hint)));
      section.appendChild(panel);
    }
    parent.appendChild(section);
  }

  function patternGroupId(canonical) {
    if (!canonical) return "case-specific";
    if (canonical.educationalRole === "image_artifact_or_annotation" || canonical.educationalRole === "contextual_feature" || canonical.category === "frame-artifact" || canonical.category === "observation-limit") return "context";
    if (canonical.category === "dermoscopic-structure") return "dermoscopic-structure";
    return "clinical-morphology";
  }

  function patternRows(caseItem) {
    const rows = [];
    asList(caseItem.patterns).forEach(pattern => {
      if (!pattern) return;
      rows.push({ kind: "case-pattern", pattern, canonicalId: canonicalIdForCasePattern(pattern.id) });
    });
    const library = patternLibrary();
    const tokenLinks = library ? (library.dermoscopicTokenLinks || {}) : {};
    asList(caseItem.dermoscopicFeatures).forEach(feature => {
      if (!feature || !feature.token || !tokenLinks[feature.token]) return;
      const canonicalId = tokenLinks[feature.token];
      if (rows.some(row => row.canonicalId === canonicalId)) return;
      rows.push({ kind: "token", feature, canonicalId });
    });
    return rows;
  }

  function visiblePatternRows(caseItem) {
    return patternRows(caseItem).filter(row => {
      if (dermoscopyContentVisible(caseItem)) return true;
      if (row.kind === "case-pattern" && row.pattern.modality === "dermoscopy") return false;
      const canonical = patternRecord(row.canonicalId);
      if (canonical && (canonical.category === "dermoscopic-structure" || canonical.modality === "dermoscopic")) return false;
      return true;
    });
  }

  // The pattern library loads after the case screen. Only this block is filled in when it arrives, so notes, selections and focus elsewhere stay.
  function withPatternLibrary(parent, fill) {
    if (patternLibrary() || typeof window.DOCUTIS_LOAD_CASES !== "function") { fill(parent); return; }
    const slot = element("div");
    const status = bilingual("p", ["Loading case exercises…", "Vaka eğitimleri yükleniyor…"], "case-kind-note");
    status.setAttribute("role", "status");
    slot.appendChild(status);
    parent.appendChild(slot);
    const request = viewRequest;
    const settle = () => {
      if (request !== viewRequest) return;
      slot.replaceChildren();
      fill(slot);
    };
    window.DOCUTIS_LOAD_CASES("patterndata").then(settle, settle);
  }

  function renderGroupedPatterns(parent, caseItem, mode) {
    const rows = visiblePatternRows(caseItem);
    if (!rows.length) return;
    const intro = element("section", undefined, mode === "study" ? "case-pattern-study" : "case-kind-section");
    const heading = element("h5", mode === "study" ? "Patterns in This Case" : "Patterns");
    if (mode === "study") heading.id = "patternsInThisCase";
    intro.appendChild(heading);
    intro.appendChild(element("p", mode === "study"
      ? "Certainty and weight belong to this case. Clinical morphology, dermoscopic structure, and image context are separate. A pattern note does not replace the case weight."
      : "A named look is not a diagnosis. Clinical morphology, dermoscopic structure, and image marks are listed separately.", "case-kind-note"));
    if (isTruePair(caseItem)) {
      intro.appendChild(element("p", "Image marks stay in the context section. They are not part of the paired diagnostic comparison.", "case-kind-note"));
    }
    parent.appendChild(intro);
    PATTERN_GROUPS.forEach(group => {
      const groupRows = rows.filter(row => patternGroupId(patternRecord(row.canonicalId)) === group.id);
      if (!groupRows.length) return;
      const section = element("section", undefined, group.quiet ? "case-pattern-context" : "case-pattern-group");
      section.appendChild(element("h5", group.title));
      section.appendChild(element("p", group.note, "case-kind-note"));
      const body = element("div");
      groupRows.forEach(row => {
        if (mode === "study") appendPatternStudyArticle(body, caseItem, row);
        else appendPreRevealPattern(body, row);
      });
      if (group.quiet) {
        const details = document.createElement("details");
        details.className = "case-context-disclosure";
        const summary = element("summary", group.title);
        details.appendChild(summary);
        details.appendChild(element("p", group.note, "case-kind-note"));
        details.appendChild(body);
        const quiet = element("section", undefined, "case-pattern-context");
        quiet.appendChild(details);
        parent.appendChild(quiet);
        return;
      }
      section.appendChild(body);
      parent.appendChild(section);
    });
  }

  function appendPreRevealPattern(parent, row) {
    const label = preRevealDisplay(row.kind === "case-pattern" ? row.pattern.label : (row.feature.label || row.feature.token));
    const note = row.kind === "case-pattern" ? preRevealDisplay(row.pattern.specificityNote) : "";
    const canonical = patternRecord(row.canonicalId);
    if (label) parent.appendChild(element("h6", label));
    if (canonical && EDUCATIONAL_ROLE_LABELS[canonical.educationalRole]) {
      parent.appendChild(element("p", EDUCATIONAL_ROLE_LABELS[canonical.educationalRole], "case-kind-note"));
    }
    if (note) parent.appendChild(element("p", note));
  }

  function visibleObservations(caseItem) {
    return asList(caseItem.observations).filter(item => {
      if (!item || item.modality !== "dermoscopy") return true;
      return dermoscopyContentVisible(caseItem);
    });
  }

  function visibleInterpretations(caseItem) {
    return asList(caseItem.interpretations).filter(item => {
      if (!item || dermoscopyContentVisible(caseItem)) return true;
      const ids = asList(item.relatedObservationIds);
      if (!ids.length) return true;
      const observations = asList(caseItem.observations);
      return ids.every(id => {
        const found = observations.find(observation => observation && observation.id === id);
        return !found || found.modality !== "dermoscopy";
      });
    });
  }

  const diagnosisMenu = ["Actinic keratosis", "Basal cell carcinoma", "Bowen disease", "Melanocytic nevus", "Melanoma", "Seborrhoeic keratosis", "Squamous cell carcinoma", "Uncertain"];

  function learnerSelect(options, selected, save) {
    const field = element("select", undefined, "case-answer");
    field.appendChild(new Option("Choose an answer", ""));
    options.forEach(value => field.appendChild(new Option(value, value)));
    field.value = selected || "";
    field.addEventListener("change", () => save(field.value));
    return field;
  }

  function renderObserve(parent, caseItem) {
    parent.appendChild(element("p", "Observations and dermoscopic features are separate from interpretations. Only items already stored on this case are shown.", "case-step-intro"));
    if (isTruePair(caseItem)) renderPairStage(parent, caseItem);
    if (!guided?.pathway.starter || diagnosisRevealed) renderObservationPrompts(parent, caseItem);
    const describe = element("label", undefined, "case-filter");
    describe.appendChild(element("span", "Most noticeable finding"));
    const area = learnerSelect(["Colour variation", "Uneven outline", "Scale or crust", "Vessel pattern", "Pigment structure", "Cannot assess"],
      descriptions[caseItem.id], value => { descriptions[caseItem.id] = value; });
    describe.appendChild(area);
    parent.appendChild(describe);
    parent.appendChild(element("p", "This note stays in the page session. It is not saved and not scored.", "case-kind-note"));
    if (guided?.pathway.starter && !diagnosisRevealed) return;
    withPatternLibrary(parent, target => renderGroupedPatterns(target, caseItem, "observe"));
    const observations = visibleObservations(caseItem);
    const features = dermoscopyContentVisible(caseItem) ? asList(caseItem.dermoscopicFeatures) : [];
    const interpretations = visibleInterpretations(caseItem);

    const observationSection = element("section", undefined, "case-kind-section case-kind-section-observation");
    observationSection.appendChild(element("h5", "Observations"));
    observationSection.appendChild(element("p", "Observation means a visible finding written on the case, not a diagnosis.", "case-kind-note"));
    appendRecordedOrConcealed(observationSection, observations, "Observation", "case-kind-observation", item => item && preRevealDisplay(item.text), "No observations are recorded for this case. None were added.");
    parent.appendChild(observationSection);

    const featureSection = element("section", undefined, "case-kind-section");
    featureSection.appendChild(element("h5", "Dermoscopic features"));
    featureSection.appendChild(element("p", "Dermoscopic feature means a recorded structure or vessel finding, not a diagnosis.", "case-kind-note"));
    if (isTruePair(caseItem) && !dermoscopyContentVisible(caseItem)) {
      featureSection.appendChild(element("p", "Dermoscopic features stay hidden until you show the dermoscopic image. Showing it does not reveal the diagnosis.", "case-kind-note"));
    } else {
      appendRecordedOrConcealed(featureSection, features, "Dermoscopic feature", "case-kind-feature", item => item && preRevealDisplay(item.label || item.token), "No dermoscopic features are recorded for this case. None were added.");
    }
    parent.appendChild(featureSection);

    const interpretationSection = element("section", undefined, "case-kind-section case-kind-section-interpretation");
    interpretationSection.appendChild(element("h5", "Interpretations"));
    interpretationSection.appendChild(element("p", "Interpretation means a reading of the observations. It is not a confirmed diagnosis and not clinician review.", "case-kind-note"));
    appendRecordedOrConcealed(interpretationSection, interpretations, "Interpretation", "case-kind-interpretation", item => item && preRevealDisplay(item.text), "No interpretations are recorded for this case. None were added.");
    parent.appendChild(interpretationSection);
  }

  function renderGuidedResponse(parent) {
    const response = element("fieldset", undefined, "guided-case-response");
    response.appendChild(element("legend", "Record your reasoning before the reveal"));
    response.appendChild(element("p", "Use the teaching images only. These answers stay in the current tab and are not scored.", "case-kind-note"));
    guided.prompts.forEach(([key, text]) => {
      const label = element("label", text, "case-filter");
      const options = key === "next"
        ? ["Compare prior images", "Review clinical history", "Review histopathology", "Identify the missing evidence", "Uncertain"]
        : diagnosisMenu;
      const field = learnerSelect(options, guided.answers[key], value => { guided.answers[key] = value; });
      label.appendChild(field);
      response.appendChild(label);
    });
    parent.appendChild(response);
  }

  function renderGuidedDebrief(parent, caseItem) {
    const debrief = element("section", undefined, "case-teaching");
    debrief.appendChild(element("h5", "Compare your reasoning with the source"));
    const answers = element("dl");
    guided.prompts.forEach(([key, text]) => {
      answers.appendChild(element("dt", text));
      answers.appendChild(element("dd", guided.answers[key] || "No answer recorded"));
    });
    debrief.appendChild(answers);
    debrief.appendChild(element("h5", "Source evidence on record"));
    debrief.appendChild(element("p", `Stored views: ${storedViewSummary(caseItem)}.`));
    appendEvidence(debrief, caseItem);
    debrief.appendChild(element("p", "These answers stay in this tab. This comparison is not clinician review.", "case-kind-note"));
    const disposition = caseItem.dispositionTeaching;
    if (disposition?.summary) {
      debrief.appendChild(element("h5", "Educational next step for this case"));
      debrief.appendChild(element("p", disposition.summary));
      const example = asList(disposition.options).find(option => option.id === disposition.preferredEducationalId);
      if (example) debrief.appendChild(element("p", example.rationale));
      if (disposition.limitation) debrief.appendChild(element("p", disposition.limitation, "case-kind-note"));
    } else {
      debrief.appendChild(element("p", "No verified management decision is recorded. Compare your proposed next step with the source evidence below.", "case-kind-note"));
    }
    parent.appendChild(debrief);
  }

  function renderDifferential(parent, caseItem, { debrief = false } = {}) {
    if (!debrief) parent.appendChild(element("p", "These are differentials already stored for this case. Opening the list is optional. It is not a scored quiz and it does not confirm a diagnosis. Order is a teaching rank, not a probability.", "case-step-intro"));
    if (!debrief && isTruePair(caseItem)) {
      renderPairStage(parent, caseItem);
      if (!dermoscopyContentVisible(caseItem)) {
        parent.appendChild(element("p", "This is the initial differential from the clinical photograph. No score is stored. The dermoscopic frame is still hidden.", "case-kind-note"));
      } else if (!diagnosisRevealed && !guided?.pathway.starter && caseItem.pairedModality && caseItem.pairedModality.reasoningImpact) {
        parent.appendChild(element("p", caseItem.pairedModality.reasoningImpact));
      }
    }
    if (guided && !debrief) {
      renderGuidedResponse(parent);
      if (!diagnosisRevealed) return;
    }
    const differentials = asList(caseItem.differentials);
    if (!differentials.length) {
      parent.appendChild(element("p", "No differentials are recorded for this case. None were added.", "case-empty"));
      return;
    }
    const details = document.createElement("details");
    details.className = "case-disclosure";
    details.open = false;
    details.appendChild(element("summary", "Show recorded differentials"));
    const body = element("div", undefined, "case-disclosure-body");
    differentials.forEach(diff => {
      if (!diff) return;
      const card = element("article", undefined, "case-diff");
      card.appendChild(element("h5", diff.diagnosis || "Unlabeled differential"));
      const teaching = preRevealDisplay(diff.teachingDistinction);
      if (teaching) card.appendChild(element("p", teaching));
      const supports = asList(diff.supportingFeatures).map(preRevealDisplay).filter(Boolean);
      if (supports.length) card.appendChild(element("p", `Supports: ${supports.join("; ")}`));
      const against = asList(diff.contradictingFeatures).map(preRevealDisplay).filter(Boolean);
      if (against.length) card.appendChild(element("p", `Against: ${against.join("; ")}`));
      body.appendChild(card);
    });
    details.appendChild(body);
    parent.appendChild(details);
  }

  function appendEvidence(parent, caseItem) {
    const groundTruth = caseItem.diagnosticGroundTruth;
    if (!groundTruth || typeof groundTruth !== "object") {
      parent.appendChild(element("p", "No confirmation record is stored for this case. None was added.", "case-empty"));
      return;
    }
    const method = groundTruth.confirmationMethod;
    parent.appendChild(element("p", `Evidence type on record: ${evidenceLabel(method)}.`));
    if (method === "histopathology") {
      parent.appendChild(element("p", "Histopathology is the confirmation method recorded for this case."));
    }
    if (groundTruth.confirmationNotes) parent.appendChild(element("p", groundTruth.confirmationNotes));
    if (groundTruth.confidenceNote) parent.appendChild(element("p", groundTruth.confidenceNote, "case-confidence"));
  }


  function teachingDiagnosis(id) {
    return asList(registry && registry.teachingDiagnoses).find(item => item && item.id === id) || null;
  }

  function comparisonsFor(caseId) {
    const caseItem = registry.cases.find(item => item.id === caseId);
    const allowed = new Set(asList(caseItem && caseItem.compareWith));
    return asList(registry.comparisons).filter(item => item && allowed.has(item.id) && (item.caseIdA === caseId || item.caseIdB === caseId));
  }

  function appendNamedLines(parent, title, values) {
    parent.appendChild(element("h6", title));
    const lines = asList(values).filter(value => typeof value === "string" && value.trim());
    if (!lines.length) {
      parent.appendChild(element("p", "None stored.", "case-empty"));
      return;
    }
    lines.forEach(value => parent.appendChild(element("p", value)));
  }

  function renderCompare(parent, caseItem) {
    if (!diagnosisRevealed) return;
    const rows = comparisonsFor(caseItem.id);
    if (!rows.length) return;
    const section = element("section", undefined, "case-compare");
    section.appendChild(element("h5", "Compare with"));
    section.appendChild(element("p", "These links are stored relationships. They appear only after this diagnosis is revealed. Opening another case hides that diagnosis again.", "case-kind-note"));
    rows.forEach(row => {
      const otherId = row.caseIdA === caseItem.id ? row.caseIdB : row.caseIdA;
      const other = registry.cases.find(item => item.id === otherId);
      if (!other) return;
      const title = other.title || "Untitled case";
      const button = element("button", `Compare with: ${title}`, "case-button case-button-secondary");
      button.type = "button";
      button.setAttribute("aria-expanded", openComparisonId === row.id ? "true" : "false");
      button.setAttribute("aria-controls", `case-compare-${row.id}`);
      button.addEventListener("click", () => {
        openComparisonId = openComparisonId === row.id ? null : row.id;
        renderDetail(caseItem, "compare");
      });
      section.appendChild(button);
      if (openComparisonId !== row.id) return;
      const panel = element("div", undefined, "case-compare-panel");
      panel.id = `case-compare-${row.id}`;
      panel.setAttribute("role", "region");
      panel.setAttribute("aria-label", `Comparison with ${title}`);
      panel.tabIndex = -1;
      const favourThis = row.caseIdA === caseItem.id ? row.favouringA : row.favouringB;
      const favourOther = row.caseIdA === caseItem.id ? row.favouringB : row.favouringA;
      appendNamedLines(panel, "Shared features", row.sharedFeatures);
      appendNamedLines(panel, "Features favouring this case", favourThis);
      appendNamedLines(panel, `Features favouring ${title}`, favourOther);
      panel.appendChild(element("h6", "Most useful discriminator"));
      panel.appendChild(element("p", row.discriminator || "No single discriminator is stored for this pair."));
      panel.appendChild(element("h6", "Common trap"));
      panel.appendChild(element("p", row.commonTrap));
      panel.appendChild(element("h6", "Limits"));
      panel.appendChild(element("p", row.limits));
      const open = element("button", `Open case: ${title}`, "case-button case-button-secondary");
      open.type = "button";
      open.addEventListener("click", () => {
        activeId = other.id;
        activeStep = 0;
        diagnosisRevealed = false;
        openComparisonId = null;
        zoomScales = Object.create(null);
        patternFocusId = null;
        renderDetail(other, "step");
      });
      if (!guided) panel.appendChild(open);
      section.appendChild(panel);
    });
    parent.appendChild(section);
  }

  function renderReveal(parent, caseItem) {
    parent.appendChild(element("p", "The recorded diagnosis stays hidden until you activate the button. Revealing it is not a score and not a clinical certainty.", "case-step-intro"));
    const revealWrap = element("div", undefined, "case-reveal");
    const revealBtn = element("button", diagnosisRevealed ? "Hide diagnosis" : "Reveal diagnosis", "case-button");
    revealBtn.type = "button";
    revealBtn.id = "caseRevealButton";
    revealBtn.setAttribute("aria-expanded", diagnosisRevealed ? "true" : "false");
    revealBtn.setAttribute("aria-controls", "caseDiagnosisPanel");
    revealBtn.setAttribute("aria-describedby", "caseRevealStatus");
    const status = element("p", diagnosisRevealed && caseItem.diagnosisLabel
      ? `Diagnosis revealed: ${caseItem.diagnosisLabel}`
      : "Diagnosis hidden. You can inspect, observe and open differentials first.", "case-reveal-status");
    status.id = "caseRevealStatus";
    const panel = element("div", undefined, "case-diagnosis-panel");
    panel.id = "caseDiagnosisPanel";
    panel.hidden = !diagnosisRevealed;
    panel.setAttribute("role", "region");
    panel.setAttribute("aria-label", "Recorded diagnosis");
    revealBtn.addEventListener("click", () => {
      diagnosisRevealed = !diagnosisRevealed;
      if (diagnosisRevealed) window.DOCUTIS_HISTORY?.expose(caseItem.id, "case");
      renderDetail(caseItem, "reveal");
    });
    if (diagnosisRevealed) {
      panel.appendChild(element("h5", caseItem.diagnosisLabel || "No diagnosis label is recorded for this case."));
      appendEvidence(panel, caseItem);
      appendHeldSourceNotes(panel, caseItem);
      asList(caseItem.images).forEach(image => appendSourcePageLink(panel, image));
      renderCompare(panel, caseItem);
    }
    revealWrap.appendChild(revealBtn);
    revealWrap.appendChild(status);
    revealWrap.appendChild(panel);
    parent.appendChild(revealWrap);
    return revealBtn;
  }


  function patternLibrary() {
    const library = window.DOCUTIS_PATTERNS;
    if (!library || !Array.isArray(library.patterns)) return null;
    return library;
  }

  function patternRecord(id) {
    const library = patternLibrary();
    if (!library || !id) return null;
    return library.patterns.find(item => item && item.id === id) || null;
  }

  function canonicalIdForCasePattern(casePatternId) {
    const library = patternLibrary();
    if (!library || !casePatternId) return null;
    const link = asList(library.links).find(item => item && item.casePatternId === casePatternId);
    return link ? link.canonicalId : null;
  }

  function unlinkedPatternReason(casePatternId) {
    const library = patternLibrary();
    if (!library) return null;
    const row = asList(library.unlinkedObservations).find(item => item && item.casePatternId === casePatternId);
    return row ? row.reason : null;
  }

  function patternOccurrences(canonicalId) {
    const library = patternLibrary();
    if (!library || !canonicalId) return [];
    const rows = [];
    registry.cases.forEach(caseItem => {
      asList(caseItem.patterns).forEach(pattern => {
        if (!pattern || canonicalIdForCasePattern(pattern.id) !== canonicalId) return;
        rows.push({
          caseId: caseItem.id,
          title: caseItem.title || "Untitled case",
          certainty: pattern.certainty,
          weight: pattern.weight,
          evidence: "case-pattern"
        });
      });
    });
    const tokens = library.dermoscopicTokenLinks || {};
    registry.cases.forEach(caseItem => {
      asList(caseItem.dermoscopicFeatures).forEach(feature => {
        if (!feature || !feature.token || tokens[feature.token] !== canonicalId) return;
        const existing = rows.find(row => row.caseId === caseItem.id);
        if (existing) return;
        rows.push({
          caseId: caseItem.id,
          title: caseItem.title || "Untitled case",
          certainty: "unrated",
          weight: null,
          evidence: "dermoscopic-token"
        });
      });
    });
    return rows;
  }

  function certaintySentence(certainty) {
    if (certainty === "unrated") return "Certainty was not rated on this case";
    return CERTAINTY_LABELS[certainty] || "Certainty not recorded";
  }

  function weightSentence(weight) {
    if (!weight) return "Weight was not rated on this case";
    return WEIGHT_LABELS[weight] || "Weight not recorded";
  }

  function appendPatternLines(parent, title, lines) {
    const usable = asList(lines).filter(line => typeof line === "string" && line.trim());
    if (!usable.length) return;
    parent.appendChild(element("h6", title));
    usable.forEach(line => parent.appendChild(element("p", line)));
  }

  function appendPatternDetail(panel, canonical, row, caseItem) {
    panel.appendChild(element("p", "Pattern text is review required. It is not clinician reviewed, and it is not a diagnosis.", "case-kind-note"));
    const modalityName = row.kind === "case-pattern" && row.pattern.modality
      ? row.pattern.modality
      : (canonical.modality || "not recorded");
    const modalitySentence = modalityName === "dermoscopic" || modalityName === "dermoscopy"
      ? "Modality: dermoscopic image. A clinical photograph cannot supply this structure."
      : modalityName === "clinical"
        ? "Modality: clinical photograph. This is not a dermoscopic structure."
        : modalityName === "both"
          ? "Modality: clinical or dermoscopic, only when that frame is actually stored."
          : "Modality: not a skin image. This is context or an image mark.";
    panel.appendChild(element("p", modalitySentence, "case-kind-note"));
    panel.appendChild(element("h6", "What is visible in this case?"));
    panel.appendChild(element("p", row.kind === "case-pattern" && row.pattern.specificityNote
      ? row.pattern.specificityNote
      : "This case records the feature and does not add a region."));
    panel.appendChild(element("h6", "What is it?"));
    panel.appendChild(element("p", canonical.definition));
    if (canonical.displayName && canonical.displayName !== (row.kind === "case-pattern" ? row.pattern.label : row.feature.label)) {
      panel.appendChild(element("p", `Canonical name: ${canonical.displayName}.`, "case-kind-note"));
    }
    if (canonical.displayNameDe) {
      const germanTerm = element("p", `German term: ${canonical.displayNameDe}.`);
      germanTerm.setAttribute("data-de-gloss", "");
      panel.appendChild(germanTerm);
    }
    if (canonical.internationalTerm) panel.appendChild(element("p", `International term: ${canonical.internationalTerm}.`));
    panel.appendChild(element("h6", "What should I look for?"));
    panel.appendChild(element("p", canonical.lookFor));
    appendPatternLines(panel, "Recognition clues", canonical.morphologyClues);
    panel.appendChild(element("h6", "Why does it matter here?"));
    if (row.kind === "case-pattern" && row.pattern.specificityNote) {
      panel.appendChild(element("p", row.pattern.specificityNote));
    } else {
      panel.appendChild(element("p", "This case records the feature and does not record a Goal 19 certainty or weight. The pattern definition does not add either."));
    }
    panel.appendChild(element("p", `${certaintySentence(row.kind === "case-pattern" ? row.pattern.certainty : "unrated")}. ${weightSentence(row.kind === "case-pattern" ? row.pattern.weight : null)}.`, "case-feature-weight"));
    panel.appendChild(element("p", `Usual teaching role, not this case's weight: ${ROLE_LABELS[canonical.usualRole] || canonical.usualRole}.`, "case-kind-note"));
    if (canonical.educationalRole) {
      panel.appendChild(element("p", `Educational role: ${EDUCATIONAL_ROLE_LABELS[canonical.educationalRole] || canonical.educationalRole}.`, "case-kind-note"));
    }
    appendPatternLines(panel, "Where else can it occur?", canonical.malignantAssociations.concat(canonical.benignAssociations));
    appendPatternLines(panel, "What can mimic it?", canonical.mimics);
    appendPatternLines(panel, "Common trap", canonical.traps);
    appendPatternLines(panel, "Limits", canonical.doesNotProve);
    panel.appendChild(element("h6", "Learn from other cases"));
    const others = patternOccurrences(canonical.id).filter(item => item.caseId !== caseItem.id);
    if (!others.length) {
      panel.appendChild(element("p", "This is the only structured example in the current library. One exposure is not mastery."));
      return;
    }
    panel.appendChild(element("p", "Other cases encode this pattern. Their diagnoses stay hidden until you reveal them there. One extra case is not mastery.", "case-kind-note"));
    others.forEach(other => {
      const otherCase = registry.cases.find(item => item.id === other.caseId);
      if (!otherCase) return;
      const line = element("p", `${other.title}. ${certaintySentence(other.certainty)}. ${weightSentence(other.weight)}.`);
      panel.appendChild(line);
      const open = element("button", `Open case: ${other.title}`, "case-button case-button-secondary");
      open.type = "button";
      open.addEventListener("click", () => {
        activeId = otherCase.id;
        activeStep = 0;
        diagnosisRevealed = false;
        openComparisonId = null;
        zoomScales = Object.create(null);
        patternFocusId = null;
        renderDetail(otherCase, "step");
      });
      if (!guided) panel.appendChild(open);
    });
  }

  function appendPatternStudyArticle(parent, caseItem, row) {
    const article = element("article", undefined, "case-pattern");
    const canonical = patternRecord(row.canonicalId);
    if (canonical && (canonical.educationalRole === "image_artifact_or_annotation" || canonical.educationalRole === "contextual_feature")) {
      article.className = "case-pattern case-pattern-artifact";
    }
    const name = row.kind === "case-pattern" ? (row.pattern.label || "Feature") : (row.feature.label || row.feature.token);
    const certainty = row.kind === "case-pattern" ? row.pattern.certainty : "unrated";
    const weight = row.kind === "case-pattern" ? row.pattern.weight : null;
    article.setAttribute("data-certainty", certainty || "unknown");
    if (row.canonicalId) article.setAttribute("data-pattern-id", row.canonicalId);
    if (canonical && canonical.educationalRole) article.setAttribute("data-educational-role", canonical.educationalRole);
    article.appendChild(element("h6", name));
    if (canonical && EDUCATIONAL_ROLE_LABELS[canonical.educationalRole]) {
      article.appendChild(element("p", EDUCATIONAL_ROLE_LABELS[canonical.educationalRole], "case-kind-note"));
    }
    if (isTruePair(caseItem)) {
      const modalityName = row.kind === "case-pattern" && row.pattern.modality
        ? row.pattern.modality
        : (canonical && canonical.modality) || "not recorded";
      const modalitySentence = modalityName === "dermoscopic" || modalityName === "dermoscopy"
        ? "Modality: dermoscopic image. A clinical photograph cannot supply this structure."
        : modalityName === "clinical"
          ? "Modality: clinical photograph. This is not a dermoscopic structure."
          : modalityName === "both"
            ? "Modality: clinical or dermoscopic, only when that frame is actually stored."
            : "Modality: not a skin image. This is context or an image mark.";
      article.appendChild(element("p", modalitySentence, "case-kind-note"));
    }
    article.appendChild(element("p", `${certaintySentence(certainty)}. ${weightSentence(weight)}.`, "case-feature-weight"));
    if (!canonical) {
      const reason = row.kind === "case-pattern" ? unlinkedPatternReason(row.pattern.id) : null;
      article.appendChild(element("p", reason || "This observation is not linked to a reusable pattern. Nothing was inferred.", "case-kind-note"));
      parent.appendChild(article);
      return;
    }
    const localId = row.kind === "case-pattern" ? row.pattern.id : row.feature.token;
    const key = `${caseItem.id}:${localId}`;
    const open = !!openPatternKeys[key];
    const button = element("button", open ? "Close pattern teaching" : "Open pattern teaching", "case-button case-button-secondary case-pattern-toggle");
    button.type = "button";
    const panelId = `pattern-panel-${key.replace(/[^a-zA-Z0-9_-]/g, "-")}`;
    button.setAttribute("aria-expanded", open ? "true" : "false");
    button.setAttribute("aria-controls", panelId);
    button.setAttribute("data-pattern-key", key);
    if (patternFocusId === key) lastPatternButton = button;
    button.addEventListener("click", () => {
      openPatternKeys[key] = !openPatternKeys[key];
      patternFocusId = key;
      renderDetail(caseItem, openPatternKeys[key] ? "pattern-open" : "pattern-close");
    });
    article.appendChild(button);
    if (open) {
      const panel = element("div", undefined, "case-pattern-panel");
      panel.id = panelId;
      panel.setAttribute("role", "region");
      panel.setAttribute("aria-label", `Pattern teaching: ${canonical.displayName}`);
      panel.tabIndex = -1;
      if (patternFocusId === key) lastPatternPanel = panel;
      appendPatternDetail(panel, canonical, row, caseItem);
      article.appendChild(panel);
    }
    parent.appendChild(article);
  }

  function renderPatternStudy(parent, caseItem) {
    if (!diagnosisRevealed) return;
    lastPatternButton = null;
    lastPatternPanel = null;
    if (!patternLibrary()) {
      const section = element("section", undefined, "case-pattern-study");
      section.appendChild(element("p", "Pattern library did not load. No pattern teaching was invented for this view.", "case-empty"));
      parent.appendChild(section);
      return;
    }
    if (!patternRows(caseItem).length) {
      const section = element("section", undefined, "case-pattern-study");
      section.appendChild(element("p", "No canonical pattern is encoded on this case. The diagnosis was not used to invent one.", "case-empty"));
      parent.appendChild(section);
      return;
    }
    renderGroupedPatterns(parent, caseItem, "study");
  }

  function renderAcademyReview(parent, caseItem) {
    if (!caseItem || (!caseItem.synthesis && !caseItem.managementBrief && !caseItem.whyNot)) return;
    const section = element("section", undefined, "case-teaching");
    section.appendChild(element("h5", "After the source diagnosis"));
    const chosen = IMPRESSIONS.find(item => item[0] === impressions[caseItem.id]);
    if (chosen) section.appendChild(element("p", `Your first impression was ${chosen[1]}. That choice is not scored and is not marked right or wrong.`, "case-kind-note"));
    const patterns = asList(caseItem.patterns).filter(Boolean);
    if (patterns.length) {
      section.appendChild(element("h6", "Feature weights"));
      section.appendChild(element("p", "Certainty is what this image shows. Weight is qualitative. Neither is a sensitivity, a specificity, or a probability.", "case-kind-note"));
      patterns.forEach(pattern => {
        const certainty = CERTAINTY_LABELS[pattern.certainty] || "Certainty not recorded";
        const weight = WEIGHT_LABELS[pattern.weight] || "Weight not recorded";
        const line = element("p", `${pattern.label || "Feature"}: ${certainty}. ${weight}.`, "case-feature-weight");
        section.appendChild(line);
        if (pattern.specificityNote) section.appendChild(element("p", pattern.specificityNote));
      });
    }
    if (caseItem.closestMimic && caseItem.closestMimic.name) {
      section.appendChild(element("h6", "Closest mimic"));
      section.appendChild(element("p", caseItem.closestMimic.name));
      if (caseItem.closestMimic.whyClosest) section.appendChild(element("p", caseItem.closestMimic.whyClosest));
    }
    if (caseItem.synthesis) {
      section.appendChild(element("h6", "Synthesis"));
      section.appendChild(element("p", caseItem.synthesis));
    }
    if (asList(caseItem.differentials).length) {
      section.appendChild(element("h6", "Differential discrimination"));
      section.appendChild(element("p", "Why a stored competitor fits, and why it does not settle the case. This is not a probability.", "case-kind-note"));
      asList(caseItem.differentials).forEach(diff => {
        if (!diff) return;
        section.appendChild(element("p", diff.diagnosis || "Unlabeled differential", "case-feature-weight"));
        const supports = asList(diff.supportingFeatures).filter(Boolean);
        const against = asList(diff.contradictingFeatures).filter(Boolean);
        if (supports.length) section.appendChild(element("p", `Why it fits: ${supports.join("; ")}`));
        if (against.length) section.appendChild(element("p", `Why not: ${against.join("; ")}`));
      });
    }
    asList(caseItem.whyNot).forEach(item => {
      if (!item) return;
      section.appendChild(element("h6", `Why not: ${item.mimic || "Mimic"}`));
      if (item.text) section.appendChild(element("p", item.text));
    });
    if (caseItem.evidenceWeighting) {
      section.appendChild(element("h6", "Evidence weighting"));
      section.appendChild(element("p", caseItem.evidenceWeighting));
    }
    if (caseItem.diagnosticTrap) {
      section.appendChild(element("h6", "Diagnostic trap"));
      section.appendChild(element("p", caseItem.diagnosticTrap));
    }
    if (caseItem.mentorNote) {
      section.appendChild(element("h6", "Mentor note"));
      section.appendChild(element("p", caseItem.mentorNote));
    }
    if (caseItem.takeHomeRule) {
      section.appendChild(element("h6", "Take-home rule"));
      section.appendChild(element("p", caseItem.takeHomeRule));
    }
    if (caseItem.managementBrief) {
      section.appendChild(element("h6", "Management brief"));
      section.appendChild(element("p", "Review required. This is not a protocol and not clinician reviewed.", "case-kind-note"));
      section.appendChild(element("p", caseItem.managementBrief));
    }
    parent.appendChild(section);
    renderPairComparison(parent, caseItem);
  }

  function renderTeachingPoints(parent, caseItem) {
    const teachingPoints = asList(caseItem.teachingPoints);
    const teaching = element("section", undefined, "case-teaching");
    teaching.appendChild(element("h5", "Teaching points"));
    if (!teachingPoints.length) {
      teaching.appendChild(element("p", "No teaching points are recorded for this case. None were added.", "case-empty"));
    } else {
      teachingPoints.forEach(point => {
        if (!point) return;
        teaching.appendChild(element("h6", point.title || "Teaching point"));
        if (point.text) teaching.appendChild(element("p", point.text));
      });
    }
    parent.appendChild(teaching);
  }

  function renderThought(parent, caseItem) {
    const thoughtSlot = element("div", undefined, "case-how-to-think-slot");
    parent.appendChild(thoughtSlot);
    function appendThought() {
      const thought = window.DOCUTIS_HOW_TO_THINK && window.DOCUTIS_HOW_TO_THINK[caseItem.id];
      if (!thought || thoughtSlot.children.length) return;
      const box = element("details", undefined, "case-how-to-think");
      box.appendChild(bilingual("summary", ["How to think", "Nasıl düşünmeli?"]));
      box.appendChild(bilingual("p", ["Educational draft, clinician review required", "Eğitim taslağı, hekim incelemesi bekliyor"], "case-review-note"));
      box.appendChild(bilingual("p", [thought.en, thought.tr]));
      thoughtSlot.appendChild(box);
    }
    appendThought();
    if (document.head && !window.DOCUTIS_HOW_TO_THINK) {
      const current = document.getElementById("howToThinkDataScript");
      const loaded = () => { if (thoughtSlot.isConnected) appendThought(); };
      if (current) { current.addEventListener("load", loaded, { once: true }); return; }
      const script = document.createElement("script");
      script.id = "howToThinkDataScript";
      script.src = "how-to-think-data.js?v=bvl-20261226";
      script.onload = loaded;
      script.onerror = () => script.remove();
      document.head.appendChild(script);
    }
  }

  function renderReview(parent, caseItem) {
    parent.appendChild(element("p", "This step uses only teaching points and confirmation text already stored on the case. It does not add a new reason for the diagnosis.", "case-step-intro"));
    if (!diagnosisRevealed) {
      parent.appendChild(element("p", "The diagnosis is still hidden. Reveal it before the summary. No diagnosis has been filled in.", "case-empty"));
      const jump = element("button", "Go to reveal step", "case-button");
      jump.type = "button";
      jump.addEventListener("click", () => {
        activeStep = 3;
        renderDetail(caseItem, "reveal");
      });
      parent.appendChild(jump);
      return;
    }
    renderStarterReview(parent, caseItem);
    if (guided?.pathway.starter) {
      const details = element("details", undefined, "case-disclosure");
      details.appendChild(bilingual("summary", ["Full case explanation and sources", "Ayrıntılı vaka açıklaması ve kaynaklar"]));
      parent.appendChild(details);
      parent = details;
    }
    if (guided) {
      renderGuidedDebrief(parent, caseItem);
      renderDifferential(parent, caseItem, { debrief: true });
    }
    renderObserve(parent, caseItem);
    withPatternLibrary(parent, target => renderPatternStudy(target, caseItem));
    renderTeachingPoints(parent, caseItem);
    renderThought(parent, caseItem);
    renderAcademyReview(parent, caseItem);
    const summary = element("section", undefined, "case-summary");
    summary.appendChild(element("h5", "Summary"));
    const label = caseItem.diagnosisLabel || "No diagnosis label is recorded";
    summary.appendChild(element("p", `${caseItem.title || "This case"}. Recorded diagnosis: ${label}.`));
    appendEvidence(summary, caseItem);
    appendHeldSourceNotes(summary, caseItem);
    asList(caseItem.images).forEach(image => appendSourcePageLink(summary, image));
    asList(caseItem.images).forEach(image => {
      if (image && image.caption) summary.appendChild(element("p", `Image caption on record: ${image.caption}`, "case-attribution"));
    });
    summary.appendChild(element("p", reviewExplanation(caseItem), "case-review-note"));
    parent.appendChild(summary);
    if (caseItem.clinicalAction) parent.appendChild(element("p", caseItem.clinicalAction, "case-action"));
    if (Object.prototype.hasOwnProperty.call(caseItem, "recordedScreeningDecision") && caseItem.recordedScreeningDecision === null) {
      parent.appendChild(element("p", "No screening decision is stored. A benign label is not a guarantee that the lesion is safe.", "case-kind-note"));
    }
    const teachingRecord = teachingDiagnosis(caseItem.diseaseId);
    if (teachingRecord && teachingRecord.monograph === false) {
      parent.appendChild(element("p", "No condition monograph is stored for this teaching diagnosis. The label is not a reviewed disease record.", "case-kind-note"));
    } else if (caseItem.diseaseId && data.diseases.some(item => item.id === caseItem.diseaseId)) {
      const link = element("a", `Open ${diseaseName(caseItem.diseaseId)} condition record`);
      link.href = `?condition=${encodeURIComponent(caseItem.diseaseId)}`;
      parent.appendChild(link);
    }
    renderCompare(parent, caseItem);
  }

  function renderStepNav(parent, caseItem) {
    const nav = element("nav", undefined, "case-step-nav");
    nav.setAttribute("aria-label", "Case learning steps");
    const list = element("ol", undefined, "case-steps");
    STEPS.forEach((step, index) => {
      const item = element("li");
      const visible = `${index + 1}. ${step.name}`;
      const button = element("button", visible, "case-step-tab");
      button.type = "button";
      button.setAttribute("aria-label", `${visible}, step ${index + 1} of ${STEPS.length}`);
      if (index === activeStep) button.setAttribute("aria-current", "step");
      if (guided && (index > guided.furthestStep || (index === STEPS.length - 1 && !diagnosisRevealed))) button.disabled = true;
      button.addEventListener("click", () => {
        activeStep = index;
        renderDetail(caseItem, "step");
      });
      item.appendChild(button);
      list.appendChild(item);
    });
    nav.appendChild(list);
    parent.appendChild(nav);
  }

  function renderPager(parent, caseItem) {
    const bar = element("div", undefined, "case-pager");
    const previous = element("button", "Previous step", "case-button case-button-secondary");
    previous.type = "button";
    previous.disabled = activeStep === 0;
    previous.addEventListener("click", () => {
      activeStep = Math.max(0, activeStep - 1);
      renderDetail(caseItem, "step");
    });
    const lastStep = activeStep === STEPS.length - 1;
    const nextLabel = lastStep && guided
      ? (guided.index < guided.items.length - 1 ? "Start next comparison case" : "Finish learning path")
      : (lastStep ? "Back to case list" : "Next step");
    const next = element("button", nextLabel, "case-button");
    const notice = element("p", "", "case-kind-note");
    notice.setAttribute("role", "status");
    next.type = "button";
    next.addEventListener("click", () => {
      if (guided && !diagnosisRevealed) {
        if (activeStep === 1 && !descriptions[caseItem.id]?.trim()) {
          notice.textContent = "Record your observations before continuing.";
          return;
        }
        if (activeStep === 2 && (guided.prompts.some(([key]) => !guided.answers[key]?.trim()) ||
            (isTruePair(caseItem) && !guided.dermoscopySeen))) {
          notice.textContent = isTruePair(caseItem) && !guided.dermoscopySeen
            ? "Open the dermoscopic image before advancing to the reveal."
            : "Complete the reasoning fields before advancing to the reveal.";
          return;
        }
        if (activeStep === 3 || lastStep) {
          notice.textContent = "Reveal the source diagnosis before continuing.";
          return;
        }
      }
      if (lastStep) {
        if (guided && guided.index < guided.items.length - 1) {
          guided.index += 1;
          startGuidedCase("step");
          return;
        }
        if (guided) completedPathway = guided.pathway.title;
        returnToCaseList();
        return;
      }
      activeStep += 1;
      if (guided) guided.furthestStep = Math.max(guided.furthestStep, activeStep);
      renderDetail(caseItem, "step");
    });
    bar.appendChild(previous);
    bar.appendChild(next);
    const entry = entryFor(caseItem);
    if (!guided && entry && lastStep) {
      const ordered = curriculumEntries().slice().sort((a, b) => a.order - b.order);
      const index = ordered.findIndex(item => item.caseId === caseItem.id);
      const nextEntry = index >= 0 ? ordered[index + 1] : null;
      const nextCase = nextEntry && registry.cases.find(item => item.id === nextEntry.caseId);
      if (nextCase) {
        const jump = element("button", `Next curriculum case: ${nextCase.title || "Untitled case"}`, "case-button case-button-secondary");
        jump.type = "button";
        jump.addEventListener("click", () => {
          activeId = nextCase.id;
          activeStep = 0;
          diagnosisRevealed = false;
          openComparisonId = null;
          zoomScales = Object.create(null);
          renderDetail(nextCase, "step");
        });
        bar.appendChild(jump);
      }
    }
    parent.appendChild(bar);
    if (guided) parent.appendChild(notice);
  }

  function quickCaseEnabled() {
    return (!guided || guided.pathway.starter) && typeof window.matchMedia === "function" &&
      window.matchMedia("(max-width: 700px)").matches;
  }

  function openQuickImageViewer(image, trigger) {
    const dialog = element("dialog", undefined, "case-quick-viewer");
    if (typeof dialog.showModal !== "function") return;
    dialog.setAttribute("aria-label", trigger.getAttribute("aria-label"));
    const toolbar = element("div", undefined, "case-quick-viewer-tools");
    const viewport = element("div", undefined, "case-quick-viewer-stage");
    const enlarged = document.createElement("img");
    enlarged.src = image.src;
    enlarged.alt = image.alt;
    if (image.dimensions) { enlarged.width = image.dimensions.width; enlarged.height = image.dimensions.height; }
    enlarged.decoding = "async";
    enlarged.draggable = false;
    viewport.appendChild(enlarged);

    const points = new Map();
    const bound = (value, limit) => Math.max(-limit, Math.min(value, limit));
    const maxScale = 4;
    let scale = 1, x = 0, y = 0, gesture = null;
    const add = (words, action) => {
      const button = bilingual("button", words, "case-button case-button-secondary");
      button.type = "button";
      button.addEventListener("click", action);
      // A touch tap after panning can arrive without a compatibility click.
      // Keep native clicks for mouse/keyboard and consume only a real toolbar tap.
      let tap = null;
      button.addEventListener("touchstart", event => {
        tap = event.touches.length === 1 ? event.changedTouches[0] : null;
      }, { passive: true });
      button.addEventListener("touchcancel", () => { tap = null; });
      button.addEventListener("touchend", event => {
        const start = tap;
        tap = null;
        if (!start || event.touches.length) return;
        const end = Array.from(event.changedTouches).find(touch => touch.identifier === start.identifier);
        if (!end || Math.hypot(end.clientX - start.clientX, end.clientY - start.clientY) > 10 || !event.cancelable) return;
        event.preventDefault();
        action();
      }, { passive: false });
      toolbar.appendChild(button);
      return button;
    };
    const close = add(["Close image", "Görüntüyü Kapat"], () => dialog.close());
    const smaller = add(["Zoom out", "Uzaklaştır"], () => scaleTo(scale / 1.5));
    const larger = add(["Zoom in", "Yakınlaştır"], () => scaleTo(scale * 1.5));
    const reset = add(["Reset zoom", "Yakınlaştırmayı Sıfırla"], () => scaleTo(1));
    const status = element("output", "100%", "case-quick-viewer-status");
    toolbar.appendChild(status);

    function paint(announce = false) {
      x = bound(x, Math.max(0, (enlarged.offsetWidth * scale - viewport.clientWidth) / 2));
      y = bound(y, Math.max(0, (enlarged.offsetHeight * scale - viewport.clientHeight) / 2));
      enlarged.style.transform = `translate(${x}px, ${y}px) scale(${scale})`;
      smaller.disabled = scale <= 1;
      larger.disabled = scale >= maxScale;
      reset.disabled = scale === 1;
      if (announce) {
        const value = Math.round(scale * 100) + "%";
        if (status.textContent !== value) status.textContent = value;
      }
    }
    paint(true);

    function scaleTo(value) {
      const old = scale;
      scale = Math.max(1, Math.min(maxScale, value));
      x *= scale / old;
      y *= scale / old;
      paint(true);
    }

    function sample() {
      const [a, b] = Array.from(points.values());
      if (!a) return null;
      if (!b) return { x: a.x, y: a.y, distance: 0 };
      return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, distance: Math.hypot(a.x - b.x, a.y - b.y) };
    }
    function rebase() { gesture = sample(); }
    function drop(event) {
      if (!points.delete(event.pointerId)) return;
      rebase();
      paint(true);
    }

    viewport.addEventListener("pointerdown", event => {
      if (points.size === 2 || (event.pointerType === "mouse" && event.button !== 0)) return;
      points.set(event.pointerId, { x: event.clientX, y: event.clientY });
      viewport.setPointerCapture(event.pointerId);
      rebase();
    });
    viewport.addEventListener("pointermove", event => {
      if (!points.has(event.pointerId) || !gesture) return;
      points.set(event.pointerId, { x: event.clientX, y: event.clientY });
      const now = sample();
      if (gesture.distance > 0) {
        const old = scale;
        scale = Math.max(1, Math.min(maxScale, scale * now.distance / gesture.distance));
        const ratio = scale / old;
        const rect = viewport.getBoundingClientRect();
        // Keep the content beneath the centre of the pinch under the fingers.
        const centerX = rect.left + rect.width / 2, centerY = rect.top + rect.height / 2;
        x = now.x - centerX - (gesture.x - centerX - x) * ratio;
        y = now.y - centerY - (gesture.y - centerY - y) * ratio;
      } else {
        x += now.x - gesture.x;
        y += now.y - gesture.y;
      }
      gesture = now;
      paint();
    });
    for (const type of ["pointerup", "pointercancel", "lostpointercapture"]) viewport.addEventListener(type, drop);
    viewport.tabIndex = 0;
    viewport.setAttribute("role", "region");
    const panLabel = "Use the arrow keys to pan around the image.";
    const panLabelTr = "Görüntüyü incelemek için ok tuşlarını kullanın.";
    const lang = document.documentElement.lang;
    viewport.setAttribute("data-en-aria-label", panLabel);
    viewport.setAttribute("data-tr-aria-label", panLabelTr);
    viewport.setAttribute("aria-label", lang === "tr" ? panLabelTr : lang === "de" ? (window.DOCUTIS_LOCALE?.translate(panLabel) || panLabel) : panLabel);
    viewport.addEventListener("keydown", event => {
      const shifts = { ArrowLeft: [40, 0], ArrowRight: [-40, 0], ArrowUp: [0, 40], ArrowDown: [0, -40] };
      const shift = shifts[event.key];
      if (!shift) return;
      x += shift[0]; y += shift[1];
      paint();
      event.preventDefault();
    });

    const hint = bilingual("p", ["Pinch to zoom or use the buttons. Drag to move around.", "İki parmakla veya düğmelerle yakınlaştır. Görüntüyü sürükleyerek incele."], "case-quick-viewer-hint");
    dialog.appendChild(toolbar);
    dialog.appendChild(viewport);
    dialog.appendChild(hint);
    dialog.addEventListener("close", () => {
      dialog.remove();
      window.removeEventListener("resize", paint);
      if (trigger.isConnected) trigger.focus({ preventScroll: true });
    });
    enlarged.addEventListener("load", () => paint());
    document.body.appendChild(dialog);
    dialog.showModal();
    window.addEventListener("resize", paint);
    close.focus();
    paint();
  }

  function renderQuickCase(parent, caseItem, focusTarget) {
    const section = element("section", undefined, "case-quick");
    const heading = bilingual("h4", ["Inspect the images", "Görüntüleri İncele"]);
    heading.tabIndex = -1;
    section.appendChild(heading);
    const images = element("div", undefined, "case-quick-images");
    const views = asList(caseItem.images).filter(image => image && image.type !== "histopathology" && publicCaseImageSrc(image));
    const markable = views.find(image => image.type === "dermoscopy") || views[0];
    let picker;
    const canOpenImage = typeof document.createElement("dialog").showModal === "function";
    views.forEach(image => {
      const figure = element("figure", undefined, "case-quick-figure");
      const frame = element("div", undefined, "case-quick-frame");
      const img = document.createElement("img");
      img.src = publicCaseImageSrc(image);
      img.alt = inspectAlt(caseItem, image);
      if (image.dimensions) { img.width = image.dimensions.width; img.height = image.dimensions.height; }
      img.loading = "lazy";
      img.decoding = "async";
      if (canOpenImage) {
        const trigger = document.createElement("button");
        const labels = image.type === "dermoscopy"
          ? ["Open dermoscopic image full screen", "Dermoskopik Görüntüyü Tam Ekran Aç"]
          : ["Open clinical image full screen", "Klinik Görüntüyü Tam Ekran Aç"];
        trigger.type = "button";
        trigger.className = "case-quick-image-trigger";
        trigger.setAttribute("aria-haspopup", "dialog");
        trigger.setAttribute("data-en-aria-label", labels[0]);
        trigger.setAttribute("data-tr-aria-label", labels[1]);
        const labelFor = () => {
          const lang = document.documentElement.lang;
          return lang === "tr" ? labels[1] : lang === "de" ? (window.DOCUTIS_LOCALE?.translate(labels[0]) || labels[0]) : labels[0];
        };
        trigger.setAttribute("aria-label", labelFor());
        // Read the current language on activation as it may have changed without a rerender.
        trigger.addEventListener("click", () => {
          trigger.setAttribute("aria-label", labelFor());
          openQuickImageViewer(img, trigger);
        });
        trigger.appendChild(img);
        frame.appendChild(trigger);
      } else frame.appendChild(img);
      const callouts = appendImageCallouts(frame, image);
      if (image === markable) {
        const marker = element("span", undefined, "case-quick-marker");
        marker.setAttribute("aria-hidden", "true");
        marker.hidden = quickRegion === null;
        const showMarker = () => {
          marker.hidden = quickRegion === null;
          if (!marker.hidden) {
            marker.style.left = `${(quickRegion % 3 + .5) / 3 * 100}%`;
            marker.style.top = `${(Math.floor(quickRegion / 3) + .5) / 3 * 100}%`;
          }
        };
        showMarker();
        frame.appendChild(marker);
        picker = element("div", undefined, "case-quick-region-grid");
        picker.id = "caseQuickRegionGrid";
        picker.hidden = !quickRegionOpen;
        const select = cell => {
          quickRegion = quickRegion === cell ? null : cell;
          Array.from(picker.children).forEach((button, index) => button.setAttribute("aria-pressed", String(quickRegion === index)));
          showMarker();
        };
        const rows = [["Top", "Üst"], ["Middle", "Orta"], ["Bottom", "Alt"]];
        const cols = [["left", "sol"], ["centre", "orta"], ["right", "sağ"]];
        rows.forEach((row, r) => cols.forEach((col, c) => {
          const index = r * 3 + c;
          const cell = bilingual("button", [row[0] + " " + col[0], row[1] + " " + col[1]], "case-quick-cell");
          cell.type = "button";
          cell.setAttribute("aria-pressed", String(quickRegion === index));
          cell.addEventListener("click", () => select(index));
          picker.appendChild(cell);
        }));
        frame.appendChild(picker);
      }
      figure.appendChild(frame);
      appendCalloutToggle(figure, callouts);
      figure.appendChild(bilingual("figcaption", image.type === "dermoscopy" ? ["Dermoscopic image", "Dermoskopik görüntü"] : ["Clinical image", "Klinik görüntü"]));
      images.appendChild(figure);
    });
    if (!views.length) images.appendChild(bilingual("p", ["No image is available for this case.", "Bu vaka için görüntü yok."]));

    if (picker) {
      const mark = bilingual("button", ["Mark region (optional)", "İstersen işaretle"], "case-button case-button-secondary case-quick-mark");
      mark.type = "button";
      mark.setAttribute("aria-controls", picker.id);
      mark.setAttribute("aria-expanded", String(quickRegionOpen));
      mark.addEventListener("click", () => {
        quickRegionOpen = !quickRegionOpen;
        picker.hidden = !quickRegionOpen;
        mark.setAttribute("aria-expanded", String(quickRegionOpen));
        if (quickRegionOpen) picker.children[quickRegion ?? 0]?.focus();
      });
      // The control precedes its grid in DOM and keyboard order.
      section.appendChild(mark);
    }
    section.appendChild(images);

    const choices = element("fieldset", undefined, "case-quick-findings");
    choices.appendChild(bilingual("legend", ["Choose a finding", "Bir Bulgu Seç"]));
    const options = element("div", undefined, "case-quick-options");
    const reveal = bilingual("button", ["Open explanation", "Açıklamayı Aç"], "case-button case-quick-reveal");
    reveal.type = "button";
    reveal.disabled = !descriptions[caseItem.id] || diagnosisRevealed;
    reveal.setAttribute("aria-expanded", String(diagnosisRevealed));
    quickFindings.forEach(words => {
      const button = bilingual("button", words, "case-button case-button-secondary");
      button.type = "button";
      button.disabled = diagnosisRevealed;
      button.setAttribute("aria-pressed", String(descriptions[caseItem.id] === words[0]));
      button.addEventListener("click", () => {
        descriptions[caseItem.id] = words[0];
        Array.from(options.children).forEach(option => option.setAttribute("aria-pressed", String(option === button)));
        reveal.disabled = false;
      });
      options.appendChild(button);
    });
    choices.appendChild(options);
    section.appendChild(choices);
    if (!diagnosisRevealed) {
      reveal.addEventListener("click", () => {
        if (!descriptions[caseItem.id]) return;
        diagnosisRevealed = true;
        window.DOCUTIS_HISTORY?.expose(caseItem.id, "case");
        activeStep = STEPS.length - 1;
        if (guided) guided.furthestStep = activeStep;
        renderDetail(caseItem, "quick-result");
      });
      section.appendChild(reveal);
    }

    let resultHeading;
    if (diagnosisRevealed) {
      const result = element("section", undefined, "case-quick-explanation case-diagnosis-panel");
      resultHeading = bilingual("h4", ["Recorded diagnosis", "Kayıtlı Tanı"], "case-quick-result");
      resultHeading.tabIndex = -1;
      result.appendChild(resultHeading);
      result.appendChild(element("h5", caseItem.diagnosisLabel || "No diagnosis label is recorded for this case."));
      renderThought(result, caseItem);
      renderStarterReview(result, caseItem);
      renderTeachingPoints(result, caseItem);
      const sources = element("details", undefined, "case-disclosure case-quick-sources");
      sources.appendChild(bilingual("summary", ["Source details", "Kaynak Ayrıntıları"]));
      appendEvidence(sources, caseItem);
      appendHeldSourceNotes(sources, caseItem);
      asList(caseItem.images).forEach(image => {
        if (!image) return;
        if (image.type === "histopathology") { renderZoomableImage(sources, caseItem, image); return; }
        renderProvenance(sources, image);
        if (image.caption) sources.appendChild(element("p", `Image caption on record: ${image.caption}`, "case-attribution"));
      });
      renderAcademyReview(sources, caseItem);
      result.appendChild(sources);
      section.appendChild(result);
      if (guided?.pathway.starter) {
        const more = guided.index < guided.items.length - 1;
        const next = bilingual("button", more ? ["Next case", "Sonraki Vaka"] : ["Finish lesson", "Dersi Bitir"], "case-button");
        next.type = "button";
        next.addEventListener("click", () => {
          if (more) { guided.index += 1; startGuidedCase("step"); }
          else { completedPathway = guided.pathway.title; returnToCaseList(); }
        });
        section.appendChild(next);
      } else if (!guided) {
        const filtered = cases();
        const index = filtered.findIndex(item => item.id === caseItem.id);
        const nextCase = index < 0 ? null : filtered[index + 1];
        if (nextCase) {
          const next = bilingual("button", ["Next case", "Sonraki Vaka"], "case-button");
          next.type = "button";
          next.addEventListener("click", () => {
            listEntryId = nextCase.id;
            initializeCase(nextCase);
            renderDetail(nextCase, "step");
          });
          section.appendChild(next);
        } else {
          const back = bilingual("button", ["Back to case list", "Vaka listesine dön"], "case-button case-button-secondary");
          back.type = "button";
          back.addEventListener("click", returnToCaseList);
          section.appendChild(back);
        }
      }
    }
    parent.appendChild(section);
    if (focusTarget === "quick-result") resultHeading?.focus();
    else if (focusTarget !== "none") heading.focus();
  }

  // Counts every change of view, so a record that arrives late cannot replace what the reader opened since.
  let viewRequest = 0;

  function fullCase(item) {
    return item && item.chunk ? window.DOCUTIS_CASE_RECORD(item.id) : item;
  }

  function waitForCase(caseItem, focusTarget) {
    const request = viewRequest;
    root.replaceChildren();
    const back = element("button", "Back to case list", "case-button case-button-secondary");
    back.type = "button";
    back.addEventListener("click", returnToCaseList);
    root.appendChild(back);
    const status = bilingual("p", ["Loading case exercises…", "Vaka eğitimleri yükleniyor…"], "case-meta");
    status.setAttribute("role", "status");
    status.tabIndex = -1;
    root.appendChild(status);
    // The button that opened the case is gone, so keyboard focus waits on the status until the case heading exists.
    if (focusTarget !== "none") status.focus();
    window.DOCUTIS_LOAD_CASE_RECORD(caseItem.id).then(() => {
      if (request === viewRequest) renderDetail(caseItem, focusTarget);
    }, () => {
      if (request !== viewRequest) return;
      const failure = bilingual("p", ["The case exercises could not load.", "Vaka eğitimleri yüklenemedi."], "case-empty");
      failure.setAttribute("role", "alert");
      const retry = bilingual("button", ["Retry", "Tekrar dene"], "case-button");
      retry.type = "button";
      retry.addEventListener("click", () => renderDetail(caseItem, "step"));
      status.replaceWith(failure, retry);
      if (focusTarget !== "none") retry.focus();
    });
  }

  function renderDetail(entry, focusTarget) {
    viewRequest += 1;
    const caseItem = fullCase(entry);
    if (entry && entry.id && !caseItem) { waitForCase(entry, focusTarget); return; }
    try {
      if (!caseItem || !caseItem.id) {
        showLoadError("This case is missing from the published registry. No substitute case was added.");
        return;
      }
      if (activeStep < 0 || activeStep >= STEPS.length) activeStep = 0;
      root.replaceChildren();
      const back = element("button", "Back to case list", "case-button case-button-secondary");
      back.type = "button";
      back.addEventListener("click", returnToCaseList);
      root.appendChild(back);
      if (guided?.pathway.starter) {
        const lesson = starterLesson(caseItem.id);
        root.appendChild(bilingual("p", [`Starter path · Case ${guided.index + 1} of ${guided.items.length}`, `Başlangıç müfredatı · Vaka ${guided.index + 1} / ${guided.items.length}`], "case-meta"));
        root.appendChild(bilingual("p", lesson.title, "case-starter-goal"));
        root.appendChild(bilingual("p", lesson.goal, "case-kind-note"));
      } else if (guided) root.appendChild(element("p", `${guided.pathway.title} · Case ${guided.index + 1} of ${guided.items.length}`, "case-meta"));
      const site = caseItem.patientContext && caseItem.patientContext.anatomicalSite || "Site not recorded";
      const caseType = caseItem.caseType ? String(caseItem.caseType).replaceAll("_", " ") : "case";
      const lesson = teachingTypeLabel(caseItem);
      root.appendChild(element("p", `${caseType} · ${caseItem.educationalLevel || "level not recorded"} · ${site}${lesson ? ` · ${lesson}` : ""}`, "case-meta"));
      root.appendChild(element("h3", caseItem.title || "Untitled case"));
      root.appendChild(element("p", reviewLabel(caseItem), "case-review-badge"));
      root.appendChild(element("p", reviewExplanation(caseItem), "case-review-note"));
      if (reviewUi) {
        reviewUi.appendReviewPanel(root, "case", caseItem.id, "Case review status");
        if (reviewUi.appendFeedbackActions) {
          const feedback = { title: caseItem.title, assetType: "case" };
          if (diagnosisRevealed) feedback.id = caseItem.id;
          reviewUi.appendFeedbackActions(root, feedback);
        }
      }
      const live = element("p", flowMessage(caseItem), "visually-hidden");
      live.id = "caseFlowStatus";
      live.setAttribute("role", "status");
      live.setAttribute("aria-live", "polite");
      root.appendChild(live);
      if (quickCaseEnabled()) {
        renderQuickCase(root, caseItem, focusTarget);
        return;
      }
      renderStepNav(root, caseItem);
      const region = element("div", undefined, "case-step");
      region.setAttribute("role", "region");
      region.setAttribute("aria-labelledby", "caseStepHeading");
      const heading = element("h4", `Step ${activeStep + 1} of ${STEPS.length}: ${STEPS[activeStep].title}`);
      heading.id = "caseStepHeading";
      heading.tabIndex = -1;
      heading.setAttribute("tabindex", "-1");
      region.appendChild(heading);
      let revealButton = null;
      const stepId = STEPS[activeStep].id;
      if (stepId === "inspect") renderInspect(region, caseItem);
      else if (stepId === "observe") renderObserve(region, caseItem);
      else if (stepId === "differential") renderDifferential(region, caseItem);
      else if (stepId === "reveal") revealButton = renderReveal(region, caseItem);
      else renderReview(region, caseItem);
      root.appendChild(region);
      renderPager(root, caseItem);
      if (focusTarget === "reveal" && revealButton && typeof revealButton.focus === "function") revealButton.focus();
      else if (focusTarget === "dermoscopy" && lastDermoscopyButton && typeof lastDermoscopyButton.focus === "function") lastDermoscopyButton.focus();
      else if (focusTarget === "hint" && lastHintButton && typeof lastHintButton.focus === "function") lastHintButton.focus();
      else if (focusTarget === "pattern-open" && lastPatternPanel && typeof lastPatternPanel.focus === "function") lastPatternPanel.focus();
      else if (focusTarget === "pattern-close" && lastPatternButton && typeof lastPatternButton.focus === "function") lastPatternButton.focus();
      else if (focusTarget === "compare") {
        const comparePanel = (function findPanel(node) {
          if (node && node.className === "case-compare-panel") return node;
          for (const child of (node && node.children) || []) {
            const found = findPanel(child);
            if (found) return found;
          }
          return null;
        })(region);
        if (comparePanel && typeof comparePanel.focus === "function") comparePanel.focus();
        else if (typeof heading.focus === "function") heading.focus();
      }
      else if (focusTarget !== "none" && typeof heading.focus === "function") heading.focus();
    } catch (error) {
      showLoadError("The case view could not be shown. No substitute clinical content was added.");
    }
  }

  function returnToCaseList() {
    const pathwayId = guided?.pathway.id;
    guided = null;
    activeId = null;
    renderList();
    const pathwayButton = pathwayId && document.getElementById(`guided-path-${pathwayId}`);
    (pathwayButton || listEntryButton || root).focus();
    listEntryId = null;
  }

  function renderList() {
    const teacherOpen = Boolean(teacherFilters?.open);
    viewRequest += 1;
    root.replaceChildren();
    root.appendChild(element("p", registry.disclaimer || "Educational cases only. Not clinical decision support.", "case-inline-disclaimer"));
    renderStarterEntry(root);
    renderGuidedPathways(root);
    const reset = renderFilters(root, teacherOpen);
    const status = element("p", undefined, "case-result-status");
    status.setAttribute("role", "status");
    status.setAttribute("aria-live", "polite");
    root.appendChild(status);
    const results = element("div");
    root.appendChild(results);
    caseListResults = { status, results };
    renderListResults();
    return reset;
  }

  function renderListResults() {
    const { status, results } = caseListResults;
    try {
      results.replaceChildren();
      listEntryButton = null;
      const list = cases();
      status.textContent = `${list.length} case${list.length === 1 ? "" : "s"} shown. Diagnosis stays hidden until you reveal it inside a case.`;
      if (!list.length) {
        results.appendChild(element("p", "No cases match the current filters.", "case-empty"));
        return;
      }
      const grid = element("div", undefined, "case-grid");
      list.forEach(item => {
        const card = element("article", undefined, "case-card");
        const thumbImage = asList(item.images).find(image => image && image.type === "clinical" && publicCaseImageSrc(image))
          || asList(item.images).find(image => image && image.type === "dermoscopy" && publicCaseImageSrc(image));
        if (thumbImage) {
          const thumb = element("div", undefined, "case-card-thumb");
          const img = document.createElement("img");
          img.src = publicCaseImageSrc(thumbImage);
          img.alt = "";
          if (thumbImage.dimensions) { img.width = thumbImage.dimensions.width; img.height = thumbImage.dimensions.height; }
          img.loading = "lazy";
          img.decoding = "async";
          thumb.appendChild(img);
          card.appendChild(thumb);
        }
        card.appendChild(element("p", reviewLabel(item), "case-review-badge"));
        if (!isReviewed(item)) card.appendChild(element("p", "Review required. Not clinician reviewed.", "case-review-note"));
        card.appendChild(element("h3", item.title || "Untitled case"));
        const caseType = item.caseType ? String(item.caseType).replaceAll("_", " ") : "case";
        card.appendChild(element("p", `${caseType} · ${item.educationalLevel || "level not recorded"}`));
        const entry = entryFor(item);
        if (entry) {
          const meta = levelMeta(entry.level);
          card.appendChild(element("p", `Curriculum level ${entry.level}${meta ? `: ${meta.title}` : ""}`, "case-site"));
          const lesson = teachingTypeLabel(item);
          if (lesson) card.appendChild(element("p", lesson, "case-teaching-type"));
        }
        card.appendChild(element("p", item.patientContext && item.patientContext.anatomicalSite || "Site not recorded", "case-site"));
        const open = element("button", "Start case", "case-button");
        open.type = "button";
        open.setAttribute("aria-label", `Start case: ${item.title || item.id}`);
        if (item.id === listEntryId) listEntryButton = open;
        open.addEventListener("click", () => {
          listEntryId = item.id;
          initializeCase(item);
          renderDetail(item, "step");
        });
        card.appendChild(open);
        grid.appendChild(card);
      });
      results.appendChild(grid);
      results.appendChild(element("p", "Card images come from the cited publications. Each case shows its own attribution and license.", "case-thumb-credit"));
    } catch (error) {
      showLoadError("The case list could not be shown. No substitute clinical content was added.");
    }
  }

  function renderGuidedPathways(parent) {
    const entry = element("section", undefined, "case-teaching");
    entry.appendChild(element("h3", "Guided skin cancer cases"));
    entry.appendChild(element("p", "Work through a short series of unknown lesions, including mimics. Record your reasoning, then compare it with the source diagnosis and its evidence.", "case-kind-note"));
    if (completedPathway) {
      const starter = guidedPathways.find(pathway => pathway.starter && pathway.title === completedPathway);
      const words = starter?.id === starterPathway.id ? starterTitle : starterLessons.find(lesson => lesson.id === starter?.id)?.title;
      const completion = words
        ? bilingual("p", [`Completed: ${words[0]}.`, `Tamamlandı: ${words[1]}.`])
        : element("p", `Completed: ${completedPathway}.`);
      completion.setAttribute("role", "status");
      entry.appendChild(completion);
    }
    const actions = element("div", undefined, "case-pager");
    guidedPathways.filter(pathway => !pathway.starter).forEach(pathway => {
      if (!pathway.cases.every(id => registry.cases.some(item => item.id === id))) return;
      const launch = element("button", pathway.title, "case-button case-button-secondary");
      launch.id = `guided-path-${pathway.id}`;
      launch.type = "button";
      launch.addEventListener("click", () => openPathway(pathway.id, "step"));
      actions.appendChild(launch);
    });
    entry.appendChild(actions);
    parent.appendChild(entry);
  }

  function initializeCase(item) {
    quickRegion = null;
    quickRegionOpen = false;
    if (quickCaseEnabled()) delete descriptions[item.id];
    activeId = item.id;
    activeStep = 0;
    diagnosisRevealed = false;
    openComparisonId = null;
    zoomScales = Object.create(null);
    patternFocusId = null;
  }

  function startGuidedCase(focusTarget) {
    const item = guided.items[guided.index];
    initializeCase(item);
    guided.answers = Object.create(null);
    guided.furthestStep = 0;
    guided.dermoscopySeen = false;
    delete dermoscopyOpen[item.id];
    delete descriptions[item.id];
    delete impressions[item.id];
    delete hintsOpen[item.id];
    renderDetail(item, focusTarget);
  }

  function pathwayFor(id) {
    const pathway = guidedPathways.find(path => path.id === id);
    if (!pathway) return null;
    return { id: pathway.id, title: pathway.title, count: pathway.cases.length };
  }

  function openPathway(id, focusTarget = "none") {
    const pathway = guidedPathways.find(path => path.id === id);
    if (!pathway) return false;
    const items = pathway.cases.map(caseId => registry.cases.find(item => item.id === caseId));
    if (items.some(item => !item)) return false;
    completedPathway = null;
    listEntryId = null;
    const prompts = pathway.nextPrompt
      ? guidedPrompts.map(([key, text]) => [key, key === "next" ? pathway.nextPrompt : text])
      : guidedPrompts;
    guided = { pathway, items, prompts, index: 0 };
    startGuidedCase(focusTarget);
    return true;
  }

  function openCase(id) {
    const item = registry.cases.find(caseItem => caseItem.id === id);
    if (!item) return false;
    guided = null;
    initializeCase(item);
    renderDetail(item, "none");
    return true;
  }

  function refreshAnatomyFilterLocale() {
    if (filters.anatomicalSite && caseListResults?.results.isConnected) renderListResults();
  }

  window.DOCUTIS_CASE_APP = Object.freeze({ renderList, renderDetail, openCase, openPathway, pathwayFor, foldSearch, refreshAnatomyFilterLocale });
  if (typeof window.DOCUTIS_REFRESH_LEARNING_PATH === "function") window.DOCUTIS_REFRESH_LEARNING_PATH();
  if (activeId) {
    const item = registry.cases.find(caseItem => caseItem.id === activeId);
    if (item) renderDetail(item, "step");
    else renderList();
  } else renderList();
}());
