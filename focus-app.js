/* Production Docutis Focus module — image-first clinical & dermoscopic case practice across the full case library.
   Reads exclusively from production case loaders (case-index.js, case-chunks/, how-to-think-data.js, pattern-data.js,
   data.js, review-ui.js, weak-spot.js). Never duplicates clinical records or invents unverified answer keys. */
(function (root, factory) {
  "use strict";
  const api = factory(root);
  if (typeof module === "object" && module && module.exports) module.exports = api;
  if (root) root.DOCUTIS_FOCUS = api;
})(typeof window !== "undefined" ? window : (typeof globalThis !== "undefined" ? globalThis : null), function (win) {
  "use strict";

  const WORDS = {
    moduleTitle: ["Docutis Focus", "Docutis Focus", "Docutis Focus"],
    caseLabel: ["Case", "Vaka", "Fall"],
    session: ["Focus session", "Focus oturumu", "Focus-Sitzung"],
    modeLabel: ["Case set", "Vaka seti", "Fallauswahl"],
    modeCore: ["Core screening cases", "Çekirdek tarama vakaları", "Kernfälle Screening"],
    modePaired: ["Verified clinical + dermoscopy pairs", "Doğrulanmış klinik + dermoskopi çiftleri", "Geprüfte Klinik- und Dermatoskopie-Paare"],
    modeMelanoma: ["Melanoma & mimics", "Melanom ve taklitçileri", "Melanom und Imitatoren"],
    modeContext: ["General dermatology & context", "Genel dermatoloji ve bağlam", "Allgemeine Dermatologie & Kontext"],
    modeAll: ["Full compatible library", "Tüm uyumlu kütüphane", "Gesamte Fallbibliothek"],
    modeSaved: ["Saved cases", "Kaydedilen vakalar", "Gespeicherte Fälle"],
    clinical: ["Clinical", "Klinik", "Klinik"],
    dermoscopy: ["Dermoscopy", "Dermoskopi", "Dermatoskopie"],
    histopathology: ["Histopathology", "Histopatoloji", "Histopathologie"],
    compare: ["Compare", "Karşılaştır", "Vergleich"],
    pairConfirmed: ["Same lesion confirmed", "Aynı lezyon doğrulandı", "Dieselbe Läsion bestätigt"],
    pairSource: ["Source-documented pair", "Kaynakta belgelenmiş çift", "In der Quelle dokumentiertes Paar"],
    question: ["What is the most likely recorded diagnosis?", "En olası kayıtlı tanı nedir?", "Welche dokumentierte Diagnose ist am wahrscheinlichsten?"],
    confidence: ["Confidence", "Güven düzeyi", "Sicherheit"],
    optional: ["optional", "isteğe bağlı", "optional"],
    low: ["Low", "Düşük", "Gering"],
    mid: ["Medium", "Orta", "Mittel"],
    high: ["High", "Yüksek", "Hoch"],
    check: ["Check answer", "Yanıtı kontrol et", "Antwort prüfen"],
    next: ["Next case", "Sonraki vaka", "Nächster Fall"],
    prev: ["Previous case", "Önceki vaka", "Vorheriger Fall"],
    restart: ["New session", "Yeni oturum", "Neue Sitzung"],
    correct: ["Correct diagnosis", "Doğru tanı", "Richtige Diagnose"],
    wrong: ["Incorrect diagnosis", "Yanlış tanı", "Falsche Diagnose"],
    recordedDx: ["Recorded diagnosis", "Kayıtlı tanı", "Dokumentierte Diagnose"],
    yourAnswer: ["Your selection", "Seçiminiz", "Deine Auswahl"],
    keyClue: ["Key clue", "Ayırt edici ipucu", "Entscheidender Hinweis"],
    readExplanation: ["Read diagnostic explanation", "Tanısal açıklamayı incele", "Diagnostische Erklärung lesen"],
    readInAtlas: ["Read in Docutis Atlas", "Docutis Atlas’ta incele", "Im Docutis Atlas nachlesen"],
    returnSession: ["Return to original session", "Orijinal oturuma dön", "Zur ursprünglichen Sitzung zurück"],
    save: ["Save", "Kaydet", "Merken"],
    saved: ["Saved", "Kaydedildi", "Gemerkt"],
    savedList: ["Saved cases", "Kaydedilen vakalar", "Gespeicherte Fälle"],
    noSaved: ["No saved cases yet.", "Henüz kaydedilmiş vaka yok.", "Noch keine Fälle gespeichert."],
    help: ["Keyboard shortcuts", "Klavye kısayolları", "Tastenkürzel"],
    close: ["Close", "Kapat", "Schließen"],
    loading: ["Loading case record…", "Vaka kaydı yükleniyor…", "Fallakte wird geladen…"],
    loadError: ["Could not load this case record.", "Bu vaka kaydı yüklenemedi.", "Diese Fallakte konnte nicht geladen werden."],
    retry: ["Retry", "Tekrar dene", "Erneut versuchen"],
    atlasExcluded: [
      "Practice only. This case does not count as a new blind attempt.",
      "Alıştırma amaçlıdır. Yeni bir kör değerlendirme olarak sayılmaz.",
      "Übungsfall. Zählt nicht als neuer verblindeter Versuch."
    ],
    whyDiagnosis: ["Why this diagnosis?", "Neden bu tanı?", "Warum diese Diagnose?"],
    whyNotOthers: ["Why not the alternatives?", "Neden diğer seçenekler değil?", "Warum nicht die Alternativen?"],
    whichClues: ["Which clues matter?", "Hangi ipuçları belirleyici?", "Welche Hinweise sind entscheidend?"],
    nonSpecific: ["Which findings are non-specific?", "Hangi bulgular özgül değildir?", "Welche Befunde sind unspezifisch?"],
    imageLimits: ["When is image-based differentiation insufficient?", "Görüntüye dayalı ayrım ne zaman yetersizdir?", "Wann reicht eine bildbasierte Abgrenzung nicht aus?"],
    morphology: ["Clinical morphology", "Klinik morfoloji", "Klinische Morphologie"],
    dermFindings: ["Dermoscopic findings", "Dermoskopik bulgular", "Dermatoskopische Befunde"],
    reasoningDraft: ["Clinical reasoning (educational draft)", "Klinik akıl yürütme (eğitim taslağı)", "Klinischer Gedankengang (Lernentwurf)"],
    closestMimic: ["Closest mimic", "En yakın taklitçi", "Engster Imitator"],
    differentials: ["Recorded differentials", "Kayıtlı ayırıcı tanılar", "Dokumentierte Differenzialdiagnosen"],
    relatedPatterns: ["Related dermoscopic patterns", "İlgili dermoskopik paternler", "Verwandte dermatoskopische Muster"],
    relatedCases: ["Related cases", "İlgili vakalar", "Verwandte Fälle"],
    verification: ["Source verification & review status", "Kaynak doğrulaması ve inceleme durumu", "Quellenprüfung und Prüfstatus"],
    credits: ["Image credits & licences", "Görsel kaynakları ve lisanslar", "Bildquellen und Lizenzen"],
    modifications: ["Image processing", "Görsel işlemleri", "Bildbearbeitung"],
    caseIdLabel: ["Case ID", "Vaka kimliği", "Fall-ID"],
    answered: ["answered", "yanıtlandı", "beantwortet"],
    reviewRequired: ["Clinician review required", "Hekim incelemesi gerekli", "Ärztliche Prüfung ausstehend"],
    reviewed: ["Clinician reviewed", "Hekim tarafından incelendi", "Ärztlich geprüft"],
    pendingDifferentialNote: [
      "Additional case-specific differential explanations await clinician review.",
      "Vaka bazlı ek ayırıcı tanı açıklamaları hekim incelemesi beklemektedir.",
      "Weitere fallspezifische Differenzialerklärungen warten auf ärztliche Prüfung."
    ],
    patternCaution: [
      "A single pattern never establishes a diagnosis on its own.",
      "Tek bir patern tek başına tanı koydurmaz.",
      "Ein einzelnes Muster sichert allein keine Diagnose."
    ],
    openCase: ["Open case", "Vakayı aç", "Fall öffnen"],
    disclaimer: [
      "Educational case practice only. Not a diagnostic tool and does not replace clinical judgment.",
      "Yalnızca eğitim amaçlı vaka pratiğidir. Tanı aracı değildir ve klinik yargının yerini tutmaz.",
      "Nur zur fachlichen Fortbildung. Kein Diagnosewerkzeug und kein Ersatz für ärztliche Beurteilung."
    ],
    shortcutsPick: ["Select option 1–4", "1–4 arası seçenek işaretle", "Option 1–4 wählen"],
    shortcutsCheck: ["Check answer", "Yanıtı kontrol et", "Antwort prüfen"],
    shortcutsFull: ["Fullscreen image", "Tam ekran görsel", "Vollbildansicht"],
    shortcutsZoom: ["Zoom in / out / reset", "Yakınlaştır / uzaklaştır / sıfırla", "Vergrößern / Verkleinern / Zurücksetzen"],
    shortcutsPan: ["Pan image or move magnifier", "Görseli kaydır veya büyüteci taşı", "Bild verschieben oder Lupe bewegen"],
    shortcutsClose: ["Close dialog", "Pencereyi kapat", "Dialog schließen"]
  };

  const ICONS = {
    save: "M6 3H18V21L12 16 6 21Z",
    key: "M3 7H21V17H3ZM7 11H7.01M11 11H11.01M15 11H15.01M8 14H16",
    arrow: "M5 12H19M13 6L19 12L13 18",
    left: "M19 12H5M11 6L5 12L11 18",
    down: "M12 5V19M6 13L12 19L18 13",
    check: "M5 13L9 17L19 7",
    x: "M6 6L18 18M18 6L6 18",
    book: "M12 6Q8 3 2 5V20Q8 18 12 21Q16 18 22 20V5Q16 3 12 6V21",
    pair: "M3 5H10V19H3ZM14 5H21V19H14Z",
    list: "M8 6H21M8 12H21M8 18H21M3 6H3.01M3 12H3.01M3 18H3.01"
  };

  function langCode() {
    const raw = typeof document !== "undefined" ? document.documentElement?.lang : "en";
    return raw === "tr" || raw === "de" ? raw : "en";
  }

  function t(key) {
    const entry = WORDS[key];
    if (!entry) return key;
    const code = langCode();
    return code === "tr" ? entry[1] : code === "de" ? entry[2] : entry[0];
  }

  function locText(value) {
    if (!value) return "";
    const text = String(value);
    const code = langCode();
    if (code === "en") return text;
    if (code === "de" && win.DOCUTIS_GERMAN_CASE_LOCALE?.[text]) return win.DOCUTIS_GERMAN_CASE_LOCALE[text];
    if (win?.DOCUTIS_LOCALE?.translate) {
      const translated = win.DOCUTIS_LOCALE.translate(text);
      if (translated) return translated;
    }
    return text;
  }

  // Feedback model strings stay source-exact; only German presentation joins translated title and prose.
  function localizedTeachingFeedback(line, teachingPoints, language, translate) {
    const whole = translate(line);
    if (language !== "de" || whole !== line) return whole;
    const point = (teachingPoints || []).find(item => item?.title && item?.text && line === item.title + ": " + item.text);
    if (!point) return whole;
    const title = translate(point.title);
    const text = translate(point.text);
    return title && text && title !== point.title && text !== point.text ? title + ": " + text : whole;
  }

  function glyph(name) {
    const ns = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(ns, "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("focusable", "false");
    svg.classList.add("acf-icon");
    const path = document.createElementNS(ns, "path");
    path.setAttribute("d", ICONS[name] || ICONS.arrow);
    svg.appendChild(path);
    return svg;
  }

  function el(tag, cls, text) {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text != null && text !== "") node.textContent = text;
    return node;
  }

  function hashString(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i += 1) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function sanitizePreRevealText(text, caseRecord) {
    if (!text) return "";
    const raw = String(text);
    const banned = [
      caseRecord?.diagnosisLabel,
      caseRecord?.diagnosticGroundTruth?.confirmedDiagnosis
    ].filter(Boolean).map(s => String(s).trim().toLowerCase()).filter(s => s.length >= 4);
    const lower = raw.toLowerCase();
    for (const term of banned) {
      if (lower.includes(term)) return "";
    }
    if (/\b(?:melanoma|carcinoma|sarcoma|lymphoma|nevus|naevus|keratosis|psoriasis|syphilis|leishmaniasis|scabies)\b/i.test(raw)) {
      return "";
    }
    return raw;
  }

  const DIAGNOSIS_ABBREVIATIONS = Object.freeze({
    bcc: ["basal", "cell", "carcinoma"],
    bhk: ["bazal", "hucreli", "karsinom"],
    bzk: ["basalzellkarzinom"],
    scc: ["squamous", "cell", "carcinoma"],
    cscc: ["cutaneous", "squamous", "cell", "carcinoma"],
    shk: ["skuamoz", "hucreli", "karsinom"],
    ak: ["actinic", "keratosis"]
  });

  const DIAGNOSIS_TOKEN_SYNONYMS = Object.freeze({
    naevus: "nevus",
    naevi: "nevi",
    haemorrhage: "hemorrhage",
    haematoma: "hematoma",
    tumour: "tumor",
    tumours: "tumors",
    oedema: "edema",
    seborrhoeic: "seborrheic"
  });

  function foldDiagnosisText(value) {
    return String(value || "")
      .normalize("NFKD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/ß/g, "ss")
      .toLowerCase();
  }

  function stemDiagnosisToken(token) {
    if (token.length >= 7 && /(es|er|em|en)$/.test(token) && !/(oma|ome|ium|ion|sis)$/.test(token)) {
      return token.replace(/(es|er|em|en)$/, "");
    }
    return token;
  }

  function canonicalDiagnosisKey(label, stripParentheticals) {
    let text = foldDiagnosisText(label)
      .replace(/\barising from\b/g, "arising")
      .replace(/\barising in\b/g, "arising");
    text = stripParentheticals ? text.replace(/\([^)]*\)/g, " ") : text.replace(/[()]/g, " ");
    const tokens = [];
    for (const raw of text.replace(/[^a-z0-9]+/g, " ").trim().split(/\s+/).filter(Boolean)) {
      if (raw === "a" || raw === "an" || raw === "the") continue;
      const mapped = DIAGNOSIS_TOKEN_SYNONYMS[raw] || raw;
      const expanded = DIAGNOSIS_ABBREVIATIONS[mapped] || [mapped];
      for (const part of expanded) {
        const stemmed = stemDiagnosisToken(part);
        if (stemmed) tokens.push(stemmed);
      }
    }
    return [...new Set(tokens)].sort().join(" ");
  }

  function diagnosisLookupForms(label) {
    const text = String(label || "").trim();
    const forms = new Set();
    if (!text) return forms;
    const add = value => {
      const next = String(value || "").trim();
      if (next) forms.add(next);
    };
    add(text);
    add(locText(text));
    add(win?.DOCUTIS_CASE_PROSE_LOCALE?.[text]);
    add(win?.DOCUTIS_TRAINING_LOCALE?.[text]);
    add(win?.DOCUTIS_CLINICAL_LOCALE?.[text]);
    add(win?.DOCUTIS_DIFFERENTIAL_LOCALE?.[text]);
    add(win?.DOCUTIS_GERMAN_CASE_LOCALE?.[text]);
    add(win?.DOCUTIS_GERMAN_LOCALE?.[text]);
    const translated = win?.DOCUTIS_LOCALE?.translate?.(text);
    if (translated) add(translated);
    return forms;
  }

  function canonicalDiagnosisKeys(label) {
    const keys = new Set();
    for (const form of diagnosisLookupForms(label)) {
      const full = canonicalDiagnosisKey(form, false);
      const core = canonicalDiagnosisKey(form, true);
      if (full) keys.add(full);
      if (core) keys.add(core);
    }
    return keys;
  }

  function sameCanonicalDiagnosis(left, right) {
    const a = String(left || "").trim();
    const b = String(right || "").trim();
    if (!a || !b) return false;
    if (a.toLowerCase() === b.toLowerCase()) return true;
    const keys = canonicalDiagnosisKeys(a);
    for (const key of canonicalDiagnosisKeys(b)) {
      if (keys.has(key)) return true;
    }
    return false;
  }

  function diagnosisFamilyKey(label, diseaseId) {
    const id = String(diseaseId || "").trim().toLowerCase();
    if (id === "basal-cell-carcinoma") return "bcc";
    const folded = foldDiagnosisText(label);
    if (/\bbasal cell\b|\bbasalzell|\bbazal hucre|\bbcc\b|\bbhk\b|\bbzk\b/.test(folded)) return "bcc";
    return id;
  }

  function sameDiagnosisFamily(caseRecord, entry) {
    const entryId = typeof entry === "string" ? "" : String(entry?.id || "").trim();
    const entryName = typeof entry === "string" ? entry : String(entry?.name || entry?.label || "").trim();
    if (caseRecord?.diseaseId && entryId && caseRecord.diseaseId === entryId) return true;
    const left = diagnosisFamilyKey(caseRecord?.diagnosisLabel, caseRecord?.diseaseId);
    const right = diagnosisFamilyKey(entryName, entryId);
    return Boolean(left && right && left === right && left === "bcc");
  }

  function candidateDiagnosisLabel(raw) {
    return String(typeof raw === "string" ? raw : (raw?.name || raw?.label || raw?.condition || raw?.diagnosis || "")).trim();
  }

  function buildChoices(caseRecord, indexCases) {
    const correctLabel = String(caseRecord.diagnosisLabel || caseRecord.title || "").trim();
    const selectedLabels = [correctLabel];
    const distractors = [];

    function pushCandidate(raw) {
      const label = candidateDiagnosisLabel(raw);
      if (!label) return;
      if (selectedLabels.some(existing => sameCanonicalDiagnosis(existing, label))) return;
      selectedLabels.push(label);
      distractors.push(label);
    }

    if (caseRecord.closestMimic) pushCandidate(caseRecord.closestMimic);
    if (Array.isArray(caseRecord.differentials)) {
      for (const diff of caseRecord.differentials) {
        if (distractors.length >= 3) break;
        pushCandidate(diff);
      }
    }
    if (Array.isArray(caseRecord.whyNot)) {
      for (const item of caseRecord.whyNot) {
        if (distractors.length >= 3) break;
        pushCandidate(item?.mimic || item?.condition);
      }
    }
    if (distractors.length < 3) {
      const teaching = (win?.DOCUTIS_CASE_INDEX?.teachingDiagnoses || win?.DOCUTIS_CASES?.teachingDiagnoses || [])
        .filter(d => d && !d.broadCategory && d.name)
        .map(d => ({ id: d.id, name: d.name }));
      const diseases = (win?.DOCUTIS_DATA?.diseases || []).filter(d => d && d.name);
      const diagPool = [
        ...teaching,
        ...diseases.filter(d => d.category === caseRecord.category || !caseRecord.category).map(d => ({ id: d.id, name: d.name })),
        ...diseases.map(d => ({ id: d.id, name: d.name }))
      ];
      const offset = hashString(caseRecord.id || "case") % Math.max(1, diagPool.length);
      for (let i = 0; i < diagPool.length && distractors.length < 3; i += 1) {
        const entry = diagPool[(offset + i) % diagPool.length];
        if (sameDiagnosisFamily(caseRecord, entry)) continue;
        pushCandidate(entry.name);
      }
    }

    const options = [{ label: correctLabel, isCorrect: true }].concat(
      distractors.slice(0, 3).map(label => ({ label, isCorrect: false }))
    );

    // Deterministic Fisher-Yates shuffle seeded by caseRecord.id
    let seed = hashString(caseRecord.id || correctLabel || "docutis");
    for (let i = options.length - 1; i > 0; i -= 1) {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      const j = seed % (i + 1);
      const tmp = options[i];
      options[i] = options[j];
      options[j] = tmp;
    }
    return options;
  }

  /**
   * Reusable structured educational feedback model (Task 6).
   * Populates each of the 5 educational dimensions STRICTLY from supported existing case fields.
   * Never fabricates missing explanations.
   */
  function buildFeedbackModel(caseRecord, context = {}) {
    const lang = context.lang || "en";
    const howToThinkMap = context.howToThink || {};
    const registry = context.patternRegistry || win.DOCUTIS_PATTERNS;
    const patternsList = context.patterns || registry?.patterns || [];
    const comparisonsList = context.comparisons || [];

    const observations = Array.isArray(caseRecord.observations) ? caseRecord.observations : [];
    const clinicalObs = observations.filter(o => o.modality === "clinical" || o.type === "clinical");
    const dermObs = observations.filter(o => o.modality === "dermoscopy" || o.type === "dermoscopy");
    const otherObs = observations.filter(o => !clinicalObs.includes(o) && !dermObs.includes(o));

    // 1. Why this diagnosis?
    const whyThisDiagnosis = [];
    if (caseRecord.synthesis) whyThisDiagnosis.push(String(caseRecord.synthesis));
    if (Array.isArray(caseRecord.teachingPoints)) {
      for (const tp of caseRecord.teachingPoints) {
        if (tp?.text) whyThisDiagnosis.push(tp.title ? `${tp.title}: ${tp.text}` : tp.text);
      }
    }
    const htt = howToThinkMap[caseRecord.id];
    const howToThinkText = htt ? (lang === "tr" ? (htt.tr || htt.en) : (htt[lang] || htt.en || "")) : "";

    // 2. Why not the alternatives?
    const whyNotAlternatives = [];
    if (Array.isArray(caseRecord.whyNot)) {
      for (const entry of caseRecord.whyNot) {
        if (entry?.text) {
          whyNotAlternatives.push({
            mimic: entry.mimic || entry.condition || "",
            text: entry.text
          });
        }
      }
    }
    const linkedComparisons = comparisonsList.filter(cmp =>
      cmp.caseIdA === caseRecord.id || cmp.caseIdB === caseRecord.id ||
      (Array.isArray(caseRecord.compareWith) && caseRecord.compareWith.includes(cmp.id)) ||
      (Array.isArray(cmp.caseIds) && cmp.caseIds.includes(caseRecord.id))
    );
    const relatedCaseIds = new Set();
    for (const cmp of linkedComparisons) {
      for (const id of [cmp.caseIdA, cmp.caseIdB, ...(cmp.caseIds || [])]) {
        if (id && id !== caseRecord.id) relatedCaseIds.add(id);
      }
      if (cmp.contrastPoint || cmp.teachingSummary || cmp.summary) {
        whyNotAlternatives.push({
          mimic: cmp.title || "",
          text: cmp.contrastPoint || cmp.teachingSummary || cmp.summary
        });
      }
    }
    const differentials = Array.isArray(caseRecord.differentials)
      ? caseRecord.differentials.map(d => typeof d === "string" ? d : (d.diagnosis || d.name || d.condition || d.label || "")).filter(Boolean)
      : [];

    // 3. Which clues matter?
    const whichCluesMatter = [];
    if (caseRecord.takeHomeRule) whichCluesMatter.push(String(caseRecord.takeHomeRule));
    if (caseRecord.evidenceWeighting) whichCluesMatter.push(String(caseRecord.evidenceWeighting));
    const majorObs = observations.filter(o => o.weight === "major" || o.significance === "major");
    for (const o of majorObs) {
      if (o.text && !whichCluesMatter.includes(o.text)) whichCluesMatter.push(o.text);
    }
    const rawPatterns = Array.isArray(caseRecord.patterns) ? caseRecord.patterns : [];
    for (const rp of rawPatterns) {
      if (rp && typeof rp === "object" && rp.weight === "major" && rp.label && !whichCluesMatter.includes(rp.label)) {
        whichCluesMatter.push(rp.label);
      }
    }

    // Apply the same certainty and image-modality checks as the pattern atlas.
    const linkedImage = context.linkedImage || win.DOCUTIS_DERM_ATLAS?.linkedImage;
    const linkedPatterns = patternsList.filter(p => linkedImage?.(p, caseRecord, registry));

    // 4. Which findings are non-specific? (ONLY from verified explicit fields!)
    const nonSpecificFindings = [];
    if (caseRecord.diagnosticTrap) nonSpecificFindings.push(String(caseRecord.diagnosticTrap));
    if (caseRecord.modalityIntegration?.limitation) nonSpecificFindings.push(String(caseRecord.modalityIntegration.limitation));
    for (const rp of rawPatterns) {
      if (rp && typeof rp === "object" && rp.weight === "conflicting" && rp.label) {
        nonSpecificFindings.push(rp.label);
      }
    }
    for (const p of linkedPatterns) {
      for (const limit of [].concat(p.doesNotProve || [])) {
        if (limit && !nonSpecificFindings.includes(limit)) nonSpecificFindings.push(limit);
      }
    }

    // 5. When is image-based differentiation insufficient? (ONLY from verified explicit fields!)
    const whenImageInsufficient = [];
    if (caseRecord.mentorNote) whenImageInsufficient.push(String(caseRecord.mentorNote));
    if (caseRecord.diagnosticGroundTruth?.confidenceNote) whenImageInsufficient.push(String(caseRecord.diagnosticGroundTruth.confidenceNote));
    if (caseRecord.dispositionTeaching?.text) whenImageInsufficient.push(String(caseRecord.dispositionTeaching.text));
    else if (typeof caseRecord.dispositionTeaching === "string") whenImageInsufficient.push(caseRecord.dispositionTeaching);
    if (caseRecord.clinicalAction?.note) whenImageInsufficient.push(String(caseRecord.clinicalAction.note));
    if (caseRecord.valueGate?.limitation) whenImageInsufficient.push(String(caseRecord.valueGate.limitation));

    const keyClue = caseRecord.takeHomeRule ||
      caseRecord.teachingPoints?.[0]?.text ||
      caseRecord.synthesis ||
      observations[0]?.text || "";

    return {
      caseId: caseRecord.id,
      keyClue,
      whyThisDiagnosis,
      howToThinkText,
      clinicalObs: clinicalObs.map(o => o.text).filter(Boolean),
      dermObs: dermObs.map(o => o.text).filter(Boolean),
      otherObs: otherObs.map(o => o.text).filter(Boolean),
      closestMimic: typeof caseRecord.closestMimic === "string" ? caseRecord.closestMimic : (caseRecord.closestMimic?.name || caseRecord.closestMimic?.label || ""),
      whyNotAlternatives,
      differentials,
      relatedCaseIds: [...relatedCaseIds],
      whichCluesMatter,
      nonSpecificFindings,
      whenImageInsufficient,
      linkedPatterns,
      hasCaseSpecificWhyNot: Array.isArray(caseRecord.whyNot) && caseRecord.whyNot.length > 0,
      hasNonSpecificDoc: nonSpecificFindings.length > 0,
      hasImageLimitDoc: whenImageInsufficient.length > 0
    };
  }

  let howToThinkPromise = null;
  function loadHowToThink() {
    if (win?.DOCUTIS_HOW_TO_THINK) return Promise.resolve(win.DOCUTIS_HOW_TO_THINK);
    if (typeof document === "undefined") return Promise.resolve({});
    if (!howToThinkPromise) {
      howToThinkPromise = new Promise(resolve => {
        const script = document.createElement("script");
        script.src = "how-to-think-data.js?v=bvl-20261226";
        script.onload = () => resolve(win.DOCUTIS_HOW_TO_THINK || {});
        script.onerror = () => { howToThinkPromise = null; resolve({}); };
        document.head.appendChild(script);
      });
    }
    return howToThinkPromise;
  }

  function ensureModuleStyles() {
    if (typeof document === "undefined") return;
    if (document.querySelector('link[href*="academy-modules.css"]')) return;
    const tpl = document.getElementById("academyModulesStyle");
    if (tpl?.content) {
      document.head.appendChild(tpl.content.cloneNode(true));
    } else {
      const link = document.createElement("link");
      link.rel = "stylesheet";
      link.href = "academy-modules.css?v=phase21-20261226";
      document.head.appendChild(link);
    }
  }

  function pairProvenanceFor(caseId) {
    const list = win?.DOCUTIS_CASE_INDEX?.pairProvenance || win?.DOCUTIS_CASES?.pairProvenance || [];
    return list.find(item => item.caseId === caseId) || null;
  }

  // A session shows each lesion once, even if the library holds two records of it.
  const onePerLesion = (ids, keep) => win?.DOCUTIS_LESIONS?.unique(ids, keep) ?? ids;

  function buildQueueForMode(mode, keep) {
    const index = win?.DOCUTIS_CASE_INDEX || win?.DOCUTIS_CASES;
    const allCases = (index?.cases || []).filter(c => Array.isArray(c.images) && c.images.length > 0);
    const provMap = new Map((index?.pairProvenance || []).map(p => [p.caseId, p.provenance]));
    const curriculumIds = new Set((index?.curriculum?.entries || []).map(e => e.caseId));
    const continuity = win?.DOCUTIS_CONTINUITY;

    let pool = allCases;
    if (mode === "core") {
      const core = allCases.filter(c => curriculumIds.has(c.id));
      pool = core.length ? core : allCases;
    } else if (mode === "paired") {
      pool = allCases.filter(c => {
        const p = provMap.get(c.id);
        return p === "same_lesion_confirmed" || p === "source_documented_pair";
      });
    } else if (mode === "melanoma") {
      pool = allCases.filter(c =>
        c.diseaseId === "cutaneous-melanoma" ||
        c.category === "Melanocytic malignancies" ||
        c.category === "Benign melanocytic" ||
        c.category === "Benign keratinocytic" ||
        curriculumIds.has(c.id)
      );
    } else if (mode === "context") {
      pool = allCases.filter(c => !curriculumIds.has(c.id));
    } else if (mode === "saved") {
      const savedIds = new Set(continuity?.getBookmarks?.() || []);
      pool = allCases.filter(c => savedIds.has(c.id));
    }

    // Cases without a specific source diagnosis stay in the library and in saved cases, but not in practice queues.
    if (mode !== "all" && mode !== "saved" && !String(mode).startsWith("disease:")) pool = pool.filter(c => c.scoredExercise !== false);
    const ids = onePerLesion(pool.map(c => c.id), keep);
    if (win?.DOCUTIS_WEAK_SPOT?.queue && mode !== "saved") {
      const ranked = win.DOCUTIS_WEAK_SPOT.queue(ids);
      return ranked.map(item => item.id);
    }
    return ids;
  }

  let mounted = false;
  let activeViewers = [];
  let activeModal = null;
  let activeCaseRecord = null;
  let activeChoices = [];
  let currentRenderToken = 0;

  function clearViewers() {
    activeViewers.forEach(v => v.dispose?.());
    activeViewers = [];
  }

  function ensureModal() {
    if (activeModal && activeModal.isConnected) return activeModal;
    activeModal = document.createElement("dialog");
    activeModal.className = "acf-modal";
    activeModal.dataset.noTranslate = "";
    activeModal.addEventListener("close", () => activeModal.replaceChildren());
    document.body.appendChild(activeModal);
    return activeModal;
  }

  function openSimpleModal(title, contentBuilder) {
    const dialog = ensureModal();
    const head = el("div", "acf-modal-head");
    head.append(el("h2", "", title));
    const closeBtn = el("button", "acf-btn", t("close"));
    closeBtn.type = "button";
    closeBtn.addEventListener("click", () => dialog.close());
    head.appendChild(closeBtn);
    dialog.replaceChildren(head);
    contentBuilder(dialog);
    if (!dialog.open) dialog.showModal();
  }

  function openPatternModal(pattern) {
    const continuity = win.DOCUTIS_CONTINUITY;
    const index = win.DOCUTIS_CASE_INDEX || win.DOCUTIS_CASES;
    const sampleCase = win.DOCUTIS_DERM_ATLAS?.findCasesForPattern?.(pattern, index?.cases)?.[0];
    openSimpleModal(locText(pattern.displayName || pattern.id), dialog => {
      if (pattern.definition) dialog.appendChild(el("p", "", locText(pattern.definition)));
      if (pattern.lookFor?.length) {
        const list = el("ul");
        [].concat(pattern.lookFor).forEach(item => list.appendChild(el("li", "", locText(item))));
        dialog.appendChild(list);
      }
      if (pattern.doesNotProve) {
        const caution = el("div", "aca-callout is-caution", [].concat(pattern.doesNotProve).map(locText).join(" "));
        dialog.appendChild(caution);
      }
      dialog.appendChild(el("p", "", t("patternCaution")));
      const actions = el("div", "aca-hero-actions");
      if (sampleCase) {
        const openBtn = el("button", "acf-btn is-primary", t("openCase"));
        openBtn.type = "button";
        openBtn.addEventListener("click", () => {
          dialog.close();
          const session = continuity.readSession();
          continuity.openFocusCase(sampleCase.id, {
            fromAtlas: true,
            preserveOriginFrom: session.originCaseId || session.currentCaseId
          });
        });
        actions.appendChild(openBtn);
      }
      dialog.appendChild(actions);
    });
  }

  function openShortcutsModal() {
    openSimpleModal(t("help"), dialog => {
      const rows = [
        ["1 – 4", t("shortcutsPick")],
        ["Enter", t("shortcutsCheck")],
        ["F", t("shortcutsFull")],
        ["+ / − / 0", t("shortcutsZoom")],
        ["← ↑ ↓ →", t("shortcutsPan")],
        ["Esc", t("shortcutsClose")]
      ];
      const list = el("div", "acf-link-list");
      for (const [k, label] of rows) {
        const row = el("div", "acf-jump-btn");
        const kbd = el("kbd", "", k);
        row.append(kbd, el("span", "", label));
        list.appendChild(row);
      }
      dialog.appendChild(list);
    });
  }

  function openSavedModal() {
    const continuity = win.DOCUTIS_CONTINUITY;
    const saved = continuity?.getBookmarks?.() || [];
    const session = continuity?.readSession?.() || { answers: {} };
    openSimpleModal(t("savedList"), dialog => {
      if (!saved.length) {
        dialog.appendChild(el("p", "", t("noSaved")));
        return;
      }
      const list = el("div", "acf-link-list");
      saved.forEach((caseId, idx) => {
        const state = continuity.getCaseState(session, caseId);
        const btn = el("button", "acf-jump-btn");
        btn.type = "button";
        const label = `${t("caseLabel")} #${idx + 1}` + (state.revealed ? ` · ${t("answered")}` : "");
        btn.append(el("span", "", label), glyph("arrow"));
        btn.addEventListener("click", () => {
          dialog.close();
          continuity.openFocusCase(caseId, { preserveOriginFrom: session.currentCaseId });
        });
        list.appendChild(btn);
      });
      dialog.appendChild(list);
    });
  }

  function buildFold(title, bodyBuilder, isOpen = false) {
    const details = el("details", "acf-fold");
    if (isOpen) details.open = true;
    const summary = el("summary", "", title);
    const body = el("div", "acf-fold-body");
    bodyBuilder(body);
    details.append(summary, body);
    return details;
  }

  function buildCreditNode(img) {
    const wrap = el("div");
    const line = el("p");
    if (img.sourceUrl) {
      const a = el("a", "", img.source || img.sourceUrl);
      a.href = img.sourceUrl;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      line.appendChild(a);
    } else if (img.source) {
      line.appendChild(document.createTextNode(img.source));
    }
    if (img.license) {
      line.appendChild(document.createTextNode(" · "));
      if (img.licenseUrl) {
        const la = el("a", "", img.license);
        la.href = img.licenseUrl;
        la.target = "_blank";
        la.rel = "noopener noreferrer";
        line.appendChild(la);
      } else {
        line.appendChild(document.createTextNode(img.license));
      }
    }
    wrap.appendChild(line);
    if (img.attribution) wrap.appendChild(el("p", "", img.attribution));
    if (img.modificationsNotes) {
      wrap.appendChild(buildFold(t("modifications"), b => b.appendChild(el("p", "", img.modificationsNotes))));
    }
    return wrap;
  }

  async function render() {
    const host = document.getElementById("focusApp");
    if (!host) return;
    ensureModuleStyles();
    const token = ++currentRenderToken;
    const continuity = win.DOCUTIS_CONTINUITY;
    const index = win.DOCUTIS_CASE_INDEX || win.DOCUTIS_CASES;
    if (!index?.cases?.length) {
      host.replaceChildren(el("p", "", t("loading")));
      return;
    }

    const session = continuity.readSession();
    const url = new URL(win.location.href);
    const urlCase = url.searchParams.get("focusCase");
    if (urlCase && index.cases.some(c => c.id === urlCase) && session.currentCaseId !== urlCase) {
      session.currentCaseId = urlCase;
      continuity.writeSession(session);
    }

    if (urlCase && session.currentCaseId === urlCase && !session.queue.includes(urlCase)) {
      session.mode = "all";
      session.queue = buildQueueForMode("all", [urlCase]);
      continuity.writeSession(session);
    }
    // Sessions saved before duplicates were linked, and queues opened from the Atlas, may still hold both records.
    const allowed = new Set(index.cases.map(c => c.id));
    const singles = onePerLesion(session.queue.filter(id => allowed.has(id)), [session.currentCaseId, ...session.queue.filter(id => session.answers[id]?.revealed)]);
    if (singles.length !== session.queue.length) {
      session.queue = singles;
      continuity.writeSession(session);
    }
    if (!session.queue.length) {
      session.queue = buildQueueForMode(session.mode || "core");
      if (!session.queue.length) {
        session.mode = "all";
        session.queue = buildQueueForMode("all");
      }
      continuity.writeSession(session);
    }

    if (!session.currentCaseId || !index.cases.some(c => c.id === session.currentCaseId)) {
      session.currentCaseId = session.queue[0] || index.cases[0].id;
      continuity.writeSession(session);
    }

    const caseId = session.currentCaseId;
    if (url.hash === "#focusModule" || urlCase) {
      for (const key of ["focusCase","compare","condition","pattern"]) url.searchParams.delete(key);
      url.hash = "#focusModule";
      win.history.replaceState({...win.history.state,focusId:caseId, focusMode:session.mode, focusQueue:session.queue}, "", url);
    }
    const posInQueue = session.queue.indexOf(caseId);
    const totalCount = session.queue.length;
    const displayNum = posInQueue >= 0 ? posInQueue + 1 : 1;

    host.replaceChildren(el("p", "insitu-status", t("loading")));

    let caseRecord;
    try {
      caseRecord = await win.DOCUTIS_LOAD_CASE_RECORD(caseId);
    } catch (_) {
      if (token !== currentRenderToken) return;
      const errBox = el("div", "acf-panel");
      errBox.appendChild(el("p", "", t("loadError")));
      const retry = el("button", "acf-btn is-primary", t("retry"));
      retry.type = "button";
      retry.addEventListener("click", render);
      errBox.appendChild(retry);
      host.replaceChildren(errBox);
      return;
    }
    const howToThink = await loadHowToThink();
    if (token !== currentRenderToken) return;

    activeCaseRecord = caseRecord;
    activeChoices = buildChoices(caseRecord, index.cases);
    const caseState = continuity.getCaseState(session, caseId);
    const history = win.DOCUTIS_HISTORY;
    const hint = !!caseState.hint || session.mode.startsWith("disease:");
    const atlasExcluded = caseState.revealed ? caseState.blindExcluded :
      Boolean(caseState.blindExcluded || continuity.isAtlasRevealed(caseId) || hint || !history?.status(caseId).blind);
    if (hint) history?.append({caseId,source:"focus",kind:"hint"});
    const unscored = caseRecord.scoredExercise === false;
    const disclosed = unscored || Boolean(caseState.revealed);
    const prov = pairProvenanceFor(caseId);
    const verifiedPair = prov && (prov.provenance === "same_lesion_confirmed" || prov.provenance === "source_documented_pair");

    // Pre-reveal: NEVER show histopathology frames!
    const allImages = Array.isArray(caseRecord.images) ? caseRecord.images : [];
    const availableImages = disclosed
      ? allImages
      : allImages.filter(img => img.type !== "histopathology");
    const clinicalImg = availableImages.find(i => i.type === "clinical");
    const dermImg = availableImages.find(i => i.type === "dermoscopy");
    const histoImg = disclosed ? availableImages.find(i => i.type === "histopathology") : null;

    const modes = [];
    if (clinicalImg) modes.push("clinical");
    if (dermImg) modes.push("dermoscopy");
    if (verifiedPair && clinicalImg && dermImg) modes.push("compare");
    if (histoImg) modes.push("histopathology");
    if (!modes.length && availableImages.length) modes.push(availableImages[0].type || "clinical");

    let viewMode = modes.includes(caseState.viewMode) ? caseState.viewMode : modes[0];
    if (viewMode !== caseState.viewMode) {
      continuity.setCaseState(caseId, { viewMode, dermoscopy: caseState.dermoscopy || ["compare","dermoscopy"].includes(viewMode) });
    }

    // Anti-leakage document title
    document.title = `Docutis Academy · Focus · ${t("caseLabel")} ${String(displayNum).padStart(2, "0")}`;

    clearViewers();
    const wrap = el("div", "ac-focus");
    wrap.dataset.noTranslate = "";
    wrap.dataset.blind = disclosed ? "0" : "1";

    // Return-to-original-session banner when viewing a related or Atlas-linked case
    if (session.originCaseId && (session.originCaseId !== caseId || session.originQueue)) {
      const banner = el("div", "acf-return-banner");
      banner.appendChild(el("strong", "", t("returnSession")));
      const retBtn = el("button", "acf-btn is-accent", t("returnSession"));
      retBtn.type = "button";
      retBtn.prepend(glyph("left"));
      retBtn.addEventListener("click", () => continuity.returnToOrigin());
      banner.appendChild(retBtn);
      wrap.appendChild(banner);
    }

    // Top Focus header: Case counter + mode selector + shortcuts + bookmark
    const head = el("div", "acf-head");
    const headLeft = el("div", "acf-head-left");
    const title = el("h2", "acf-title");
    title.append(
      document.createTextNode(`${t("caseLabel")} ${String(displayNum).padStart(2, "0")} `),
      el("span", "", `/ ${String(totalCount).padStart(2, "0")}`)
    );
    headLeft.appendChild(title);

    // Mode selector (preserves all existing training pools & complete 223-case library)
    const modeSelect = el("select", "acf-select");
    modeSelect.setAttribute("aria-label", t("modeLabel"));
    const modeOptions = [
      ["core", t("modeCore")],
      ["paired", t("modePaired")],
      ["melanoma", t("modeMelanoma")],
      ["context", t("modeContext")],
      ["all", `${t("modeAll")} (${onePerLesion(index.cases.map(c => c.id)).length})`],
      ["saved", `${t("modeSaved")} (${continuity.getBookmarks().length})`]
    ];
    if (String(session.mode || "").startsWith("disease:")) {
      const targetDiseaseId = session.mode.slice("disease:".length);
      const disObj = (win.DOCUTIS_DATA?.diseases || []).find(d => d.id === targetDiseaseId);
      const disLabel = locText(disObj?.name || targetDiseaseId);
      modeOptions.unshift([session.mode, `${disLabel} (${session.queue.length})`]);
    }
    for (const [val, lbl] of modeOptions) {
      const opt = el("option", "", lbl);
      opt.value = val;
      if ((session.mode || "core") === val) opt.selected = true;
      modeSelect.appendChild(opt);
    }
    modeSelect.addEventListener("change", () => {
      const nextMode = modeSelect.value;
      const nextQueue = buildQueueForMode(nextMode);
      if (!nextQueue.length && nextMode === "saved") {
        openSavedModal();
        modeSelect.value = session.mode || "core";
        return;
      }
      continuity.updateSession({
        mode: nextMode, originQueue: null,
        queue: nextQueue,
        currentCaseId: nextQueue[0] || index.cases[0].id,
        originCaseId: ""
      });
      render();
    });
    headLeft.appendChild(modeSelect);

    // Compact step rail (up to 12 around active position so mobile stays clean)
    const stepsWrap = el("div", "acf-steps");
    stepsWrap.setAttribute("role", "group");
    stepsWrap.setAttribute("aria-label", t("session"));
    const windowSize = 10;
    const startIdx = Math.max(0, Math.min(Math.max(0, totalCount - windowSize), (posInQueue >= 0 ? posInQueue : 0) - Math.floor(windowSize / 2)));
    const endIdx = Math.min(totalCount, startIdx + windowSize);
    for (let i = startIdx; i < endIdx; i += 1) {
      const stepId = session.queue[i];
      const dot = el("button", "acf-step-dot");
      dot.type = "button";
      const st = continuity.getCaseState(session, stepId);
      if (stepId === caseId) {
        dot.classList.add("is-here");
        dot.setAttribute("aria-current", "step");
      } else if (st.revealed) {
        dot.classList.add("is-done");
      }
      dot.setAttribute("aria-label", `${t("caseLabel")} ${i + 1}`);
      dot.addEventListener("click", () => {
        continuity.updateSession({ currentCaseId: stepId });
        render();
      });
      stepsWrap.appendChild(dot);
    }
    headLeft.appendChild(stepsWrap);

    const headTools = el("div", "acf-head-tools");
    const savedListBtn = el("button", "acf-btn");
    savedListBtn.type = "button";
    savedListBtn.append(glyph("list"), el("span", "", `${t("savedList")} (${continuity.getBookmarks().length})`));
    savedListBtn.addEventListener("click", openSavedModal);

    const helpBtn = el("button", "acf-btn");
    helpBtn.type = "button";
    helpBtn.title = t("help");
    helpBtn.setAttribute("aria-label", t("help"));
    helpBtn.appendChild(glyph("key"));
    helpBtn.addEventListener("click", openShortcutsModal);

    const bookmarked = continuity.isBookmarked(caseId);
    const saveBtn = el("button", "acf-btn" + (bookmarked ? " is-saved" : ""));
    saveBtn.type = "button";
    saveBtn.setAttribute("aria-pressed", String(bookmarked));
    saveBtn.append(glyph("save"), el("span", "", bookmarked ? t("saved") : t("save")));
    saveBtn.addEventListener("click", () => {
      continuity.toggleBookmark(caseId);
      render();
    });

    headTools.append(savedListBtn, helpBtn, saveBtn);
    head.append(headLeft, headTools);
    wrap.appendChild(head);

    // Main workspace (Image Examination + Answer / Feedback)
    const workspace = el("div", "acf-workspace");
    const exam = el("section", "acf-exam");

    const modeBar = el("div", "acf-modes");
    for (const m of modes) {
      const mBtn = el("button", "acf-mode-btn");
      mBtn.type = "button";
      mBtn.setAttribute("aria-pressed", String(m === viewMode));
      if (m === "compare") mBtn.appendChild(glyph("pair"));
      mBtn.appendChild(el("span", "", t(m)));
      mBtn.addEventListener("click", () => {
        continuity.setCaseState(caseId, { viewMode: m, dermoscopy: caseState.dermoscopy || ["compare","dermoscopy"].includes(m) });
        render();
      });
      modeBar.appendChild(mBtn);
    }
    exam.appendChild(modeBar);

    const isCompare = viewMode === "compare" && clinicalImg && dermImg;
    const frames = el("div", "acf-frames" + (isCompare ? " is-duo" : ""));
    const displayImages = isCompare
      ? [clinicalImg, dermImg]
      : [availableImages.find(i => i.type === viewMode) || availableImages[0]].filter(Boolean);

    for (const img of displayImages) {
      const cell = el("div");
      if (isCompare) cell.appendChild(el("span", "acf-frame-caption", t(img.type)));
      const safeBlindAlt = sanitizePreRevealText(img.alt, caseRecord);
      const viewerNode = win.DOCUTIS_VIEWER.create({
        id: img.id || img.src,
        src: img.src,
        type: img.type || "clinical",
        alt: img.alt,
        blindAlt: safeBlindAlt,
        annotations: img.annotations || caseRecord.annotations
      }, {
        disclosed,
        eager: true,
        onFullscreen: () => {
          const modalImgs = isCompare ? displayImages : [img];
          win.DOCUTIS_VIEWER.openModal(modalImgs.map(item => ({
            id: item.id || item.src,
            src: item.src,
            type: item.type || "clinical",
            alt: item.alt,
            blindAlt: sanitizePreRevealText(item.alt, caseRecord),
            annotations: item.annotations || caseRecord.annotations
          })), {
            disclosed,
            initialIndex: isCompare ? "compare" : 0
          });
        }
      });
      activeViewers.push(viewerNode);
      cell.appendChild(viewerNode);
      frames.appendChild(cell);
    }
    exam.appendChild(frames);

    // Safe pre-reveal metadata (anatomical site / sanitized context / verified pair badge)
    const meta = el("div", "acf-meta-row");
    const pc = caseRecord.patientContext || {};
    if (pc.anatomicalSite) meta.appendChild(el("span", "acf-badge", locText(pc.anatomicalSite)));
    if (pc.ageGroup) meta.appendChild(el("span", "acf-badge", locText(pc.ageGroup)));
    const safeCtx = disclosed ? (pc.clinicalSummary || pc.history || "") : sanitizePreRevealText(pc.clinicalSummary || pc.history || "", caseRecord);
    if (safeCtx) meta.appendChild(el("span", "", locText(safeCtx)));
    if (verifiedPair) {
      meta.appendChild(el("span", "acf-badge is-ok", prov.provenance === "same_lesion_confirmed" ? t("pairConfirmed") : t("pairSource")));
    }
    if (atlasExcluded) {
      meta.appendChild(el("span", "acf-badge is-warn", t("atlasExcluded")));
    }
    exam.appendChild(meta);
    workspace.appendChild(exam);

    // Right column: Question Form (pre-reveal) OR Structured Verdict + Mobile-first Explanation Access (post-reveal)
    if (!disclosed) {
      const form = el("form", "acf-panel");
      const fieldset = el("fieldset");
      fieldset.appendChild(el("legend", "", t("question")));
      activeChoices.forEach((choice, idx) => {
        const label = el("label", "acf-choice");
        const input = el("input");
        input.type = "radio";
        input.name = "focusAnswer";
        input.value = String(idx);
        if (caseState.selectedIndex === idx) input.checked = true;
        input.addEventListener("change", () => {
          continuity.setCaseState(caseId, { selectedIndex: idx, selectedLabel: choice.label });
          submitBtn.disabled = false;
        });
        label.append(input, el("kbd", "", String(idx + 1)), el("span", "acf-choice-label", locText(choice.label)));
        fieldset.appendChild(label);
      });
      form.appendChild(fieldset);

      // Optional confidence assessment
      const conf = el("div", "acf-confidence");
      const confHead = el("div", "acf-confidence-head");
      confHead.append(document.createTextNode(t("confidence") + " "), el("small", "", `· ${t("optional")}`));
      const confOpts = el("div", "acf-confidence-opts");
      for (const level of ["low", "mid", "high"]) {
        const cBtn = el("button", "acf-btn", t(level));
        cBtn.type = "button";
        cBtn.setAttribute("aria-pressed", String(caseState.confidence === level));
        cBtn.addEventListener("click", () => {
          const nextConf = caseState.confidence === level ? null : level;
          caseState.confidence = nextConf;
          continuity.setCaseState(caseId, { confidence: nextConf });
          confOpts.querySelectorAll("button").forEach((b, i) => {
            b.setAttribute("aria-pressed", String(["low", "mid", "high"][i] === nextConf));
          });
        });
        confOpts.appendChild(cBtn);
      }
      conf.append(confHead, confOpts);
      form.appendChild(conf);

      const submitBtn = el("button", "acf-btn is-primary is-wide", t("check"));
      submitBtn.type = "submit";
      submitBtn.dataset.focusSubmit = "1";
      submitBtn.disabled = caseState.selectedIndex == null;
      submitBtn.appendChild(glyph("arrow"));
      form.appendChild(submitBtn);

      form.addEventListener("submit", event => {
        event.preventDefault();
        const latest = continuity.getCaseState(continuity.readSession(), caseId);
        if (latest.selectedIndex == null || latest.revealed || token !== currentRenderToken) return;
        const picked = activeChoices[latest.selectedIndex];
        const isCorrect = Boolean(picked?.isCorrect);
        const attempt = history?.append({caseId, source:"focus",kind:"attempt",token:history.token(),
          confidence:latest.confidence,choice:latest.selectedIndex,dermoscopy:!!latest.dermoscopy,
          hint:hint || !!latest.blindExcluded,final:isCorrect?"correct":"incorrect"});
        const excluded = !attempt?.blind;
        history?.expose(caseId,"focus");
        // Only record genuine blind attempts into DOCUTIS_WEAK_SPOT! Never contaminate blind stats with Atlas-revealed cases.
        if (!excluded && !latest.recordedInWeakSpot && win.DOCUTIS_WEAK_SPOT?.record) {
          win.DOCUTIS_WEAK_SPOT.record({
            caseId,
            correct: isCorrect,
            diagnosis: caseRecord.diagnosisLabel,
            category: caseRecord.category,
            chosen: picked?.label || "",
            source: "focus"
          });
        }
        continuity.setCaseState(caseId, {
          revealed: true,
          blindExcluded: excluded,
          recordedInWeakSpot: !excluded
        });
        render().then(() => {
          const resHeading = document.getElementById("focusResultHeading");
          if (resHeading) {
            resHeading.focus({ preventScroll: true });
            if (win.innerWidth < 960) resHeading.closest(".acf-panel")?.scrollIntoView({ behavior: "smooth", block: "start" });
          }
        });
      });
      workspace.appendChild(form);
    } else {
      const feedbackModel = buildFeedbackModel(caseRecord, {
        lang: langCode(),
        howToThink,
        patterns: win.DOCUTIS_PATTERNS?.patterns || [],
        comparisons: index.comparisons || []
      });
      const picked = activeChoices[caseState.selectedIndex];
      const isCorrect = Boolean(picked?.isCorrect || (caseState.selectedLabel && caseState.selectedLabel === caseRecord.diagnosisLabel));

      const verdictPanel = el("section", "acf-panel");
      const verdictBadge = el("div", "acf-verdict" + (isCorrect ? " is-good" : ""));
      verdictBadge.setAttribute("role", "status");
      verdictBadge.append(glyph(isCorrect ? "check" : "x"), el("span", "", isCorrect ? t("correct") : t("wrong")));
      if (!unscored) verdictPanel.appendChild(verdictBadge);

      verdictPanel.appendChild(el("div", "", t("recordedDx")));
      const dxHeading = el("h3", "acf-diagnosis-title", locText(caseRecord.diagnosisLabel));
      dxHeading.id = "focusResultHeading";
      dxHeading.tabIndex = -1;
      verdictPanel.appendChild(dxHeading);

      if (unscored) verdictPanel.appendChild(el("p", "acf-unscored-note", locText(caseRecord.scoredExerciseNote)));
      if (caseState.selectedLabel && !unscored) {
        const pickedLine = el("p", "", `${t("yourAnswer")}: ${locText(caseState.selectedLabel)}`);
        verdictPanel.appendChild(pickedLine);
      }

      if (feedbackModel.keyClue) {
        const clueBox = el("div", "acf-clue-box");
        clueBox.append(el("strong", "", t("keyClue")), el("p", "", locText(feedbackModel.keyClue)));
        verdictPanel.appendChild(clueBox);
      }

      // Mobile discoverability cue: jumps directly to the structured explanation BEFORE moving to Next Case!
      const explainJump = el("a", "acf-btn is-accent is-wide acf-explain-cue", t("readExplanation"));
      explainJump.href = "#focusDiscussion";
      explainJump.appendChild(glyph("down"));
      explainJump.addEventListener("click", e => {
        e.preventDefault();
        document.getElementById("focusDiscussion")?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
      verdictPanel.appendChild(explainJump);

      const actionStack = el("div", "acf-actions-stack");
      const linkedDisease = (win.DOCUTIS_DATA?.diseases || []).find(d => d.id === caseRecord.diseaseId);
      if (linkedDisease) {
        const atlasBtn = el("button", "acf-btn is-accent is-wide", t("readInAtlas"));
        atlasBtn.type = "button";
        atlasBtn.prepend(glyph("book"));
        atlasBtn.appendChild(glyph("arrow"));
        atlasBtn.addEventListener("click", () => {
          continuity.openAtlas(linkedDisease.id, "overview", { fromCaseId: session.originCaseId || caseId });
        });
        actionStack.appendChild(atlasBtn);
      }

      const nextBtn = el("button", "acf-btn is-primary is-wide", t("next"));
      nextBtn.type = "button";
      nextBtn.appendChild(glyph("arrow"));
      nextBtn.addEventListener("click", () => {
        const curIdx = session.queue.indexOf(caseId);
        const nextId = session.queue[(curIdx + 1) % session.queue.length] || session.queue[0];
        continuity.updateSession({ currentCaseId: nextId });
        render();
      });
      actionStack.appendChild(nextBtn);
      verdictPanel.appendChild(actionStack);
      workspace.appendChild(verdictPanel);

      // Structured 5-question Educational Feedback Discussion (Task 6)
      const discussion = el("section", "acf-discussion");
      discussion.id = "focusDiscussion";

      const leftCol = el("div");
      // 1. Why this diagnosis?
      if (feedbackModel.whyThisDiagnosis.length || feedbackModel.clinicalObs.length || feedbackModel.dermObs.length || feedbackModel.howToThinkText) {
        const card = el("article", "acf-framework-card");
        card.appendChild(el("h3", "", t("whyDiagnosis")));
        for (const p of feedbackModel.whyThisDiagnosis) card.appendChild(el("p", "", localizedTeachingFeedback(p, caseRecord.teachingPoints, langCode(), locText)));
        if (feedbackModel.clinicalObs.length) {
          card.appendChild(buildFold(t("morphology"), body => {
            feedbackModel.clinicalObs.forEach(line => body.appendChild(el("p", "", locText(line))));
          }, true));
        }
        if (feedbackModel.dermObs.length) {
          card.appendChild(buildFold(t("dermFindings"), body => {
            feedbackModel.dermObs.forEach(line => body.appendChild(el("p", "", locText(line))));
          }, true));
        }
        if (feedbackModel.howToThinkText) {
          card.appendChild(buildFold(t("reasoningDraft"), body => {
            body.appendChild(el("p", "", locText(feedbackModel.howToThinkText)));
          }, false));
        }
        leftCol.appendChild(card);
      }

      // 2. Why not the alternatives?
      if (feedbackModel.whyNotAlternatives.length || feedbackModel.closestMimic || feedbackModel.differentials.length) {
        const card = el("article", "acf-framework-card");
        card.appendChild(el("h3", "", t("whyNotOthers")));
        if (feedbackModel.closestMimic) {
          const p = el("p");
          p.append(el("strong", "", t("closestMimic") + ": "), document.createTextNode(locText(feedbackModel.closestMimic)));
          card.appendChild(p);
        }
        if (feedbackModel.whyNotAlternatives.length) {
          const ul = el("ul");
          for (const item of feedbackModel.whyNotAlternatives) {
            const li = el("li");
            if (item.mimic) li.append(el("strong", "", locText(item.mimic) + ": "));
            li.appendChild(document.createTextNode(locText(item.text)));
            ul.appendChild(li);
          }
          card.appendChild(ul);
        } else if (feedbackModel.differentials.length) {
          const p = el("p");
          p.append(el("strong", "", t("differentials") + ": "), document.createTextNode(feedbackModel.differentials.map(locText).join(" · ")));
          card.appendChild(p);
          card.appendChild(el("p", "", t("pendingDifferentialNote")));
        }
        leftCol.appendChild(card);
      }

      // 3. Which clues matter?
      if (feedbackModel.whichCluesMatter.length) {
        const card = el("article", "acf-framework-card");
        card.appendChild(el("h3", "", t("whichClues")));
        for (const clue of feedbackModel.whichCluesMatter) card.appendChild(el("p", "", locText(clue)));
        leftCol.appendChild(card);
      }

      // 4. Which findings are non-specific? (only if supported)
      if (feedbackModel.nonSpecificFindings.length) {
        const card = el("article", "acf-framework-card");
        card.appendChild(el("h3", "", t("nonSpecific")));
        const ul = el("ul");
        for (const item of feedbackModel.nonSpecificFindings) ul.appendChild(el("li", "", locText(item)));
        card.appendChild(ul);
        leftCol.appendChild(card);
      }

      // 5. When is image-based differentiation insufficient? (only if supported)
      if (feedbackModel.whenImageInsufficient.length) {
        const card = el("article", "acf-framework-card");
        card.appendChild(el("h3", "", t("imageLimits")));
        for (const item of feedbackModel.whenImageInsufficient) card.appendChild(el("p", "", locText(item)));
        leftCol.appendChild(card);
      }

      // 6. Clinical Reasoning Quality Pilot (10-case melanoma/melanocytic draft — strictly badged as unreviewed)
      const pilotEntry = win.DOCUTIS_REASONING_PILOT?.getByCaseId?.(caseId);
      if (pilotEntry) {
        const lang = langCode();
        const tiers = win.DOCUTIS_REASONING_PILOT.provenanceTiers || {};
        const tierLabel = tier => (tiers[tier] && (tiers[tier][lang] || tiers[tier].en)) || tier;
        const details = el("details", "acf-framework-card acf-pilot-card");
        const sum = el("summary", "acf-pilot-summary");
        const pilotTitle = lang === "tr"
          ? "Klinik Muhakeme Pilotu (Taslak — Hekim İncelemesi Bekliyor)"
          : lang === "de"
            ? "Pilotprojekt Klinisches Denken (Entwurf — Ärztliche Prüfung ausstehend)"
            : "Clinical Reasoning Pilot (Draft — Awaiting Clinician Review)";
        sum.append(el("strong", "", pilotTitle), el("span", "acf-badge is-warn", lang === "tr" ? "Hekim incelemesi gerekiyor" : lang === "de" ? "Ärztliche Prüfung erforderlich" : "Clinician review required"));
        details.appendChild(sum);
        const note = el("p", "acc-side-sub", lang === "tr"
          ? "Bu 6 soruluk yapılandırılmış taslak eğitim amaçlıdır ve hekim onayı taşımaz. Her ifade kaynak düzeyini açıkça belirtir."
          : lang === "de"
            ? "Dieser 6-Fragen-Entwurf dient der Lehre und ist nicht ärztlich freigegeben. Jede Aussage kennzeichnet ihre Quellenstufe."
            : "This 6-question structured draft is for educational review and has not been clinician-approved. Every statement labels its provenance tier.");
        details.appendChild(note);

        const appendList = (heading, items) => {
          if (!Array.isArray(items) || !items.length) return;
          details.appendChild(el("h4", "", heading));
          const ul = el("ul");
          items.forEach(it => {
            const li = el("li");
            const badge = el("span", "acf-badge", tierLabel(it.tier));
            badge.style.marginRight = "6px";
            li.append(badge, document.createTextNode(it.text));
            ul.appendChild(li);
          });
          details.appendChild(ul);
        };
        win.DOCUTIS_REASONING_PILOT.getSections(caseId, lang).forEach(({ heading, items }, index) => {
          appendList(`${index + 1}. ${heading}`, items);
        });
        leftCol.appendChild(details);
      }

      // Right column of discussion: Related Patterns, Related Cases, Source Verification, Credits
      const rightCol = el("div");
      if (feedbackModel.linkedPatterns.length) {
        rightCol.appendChild(el("h3", "", t("relatedPatterns")));
        const pList = el("div", "acf-link-list");
        for (const pat of feedbackModel.linkedPatterns) {
          const pb = el("button", "acf-jump-btn");
          pb.type = "button";
          pb.append(el("span", "", locText(pat.displayName || pat.id)), glyph("arrow"));
          pb.addEventListener("click", () => openPatternModal(pat));
          pList.appendChild(pb);
        }
        rightCol.appendChild(pList);
      }

      // Related cases from compareWith or same diseaseId
      const compareCaseIds = new Set(feedbackModel.relatedCaseIds);
      const sameDiseaseCases = index.cases.filter(c => c.id !== caseId && !win.DOCUTIS_LESIONS?.same(c.id, caseId) && c.diseaseId && c.diseaseId === caseRecord.diseaseId).slice(0, 3);
      sameDiseaseCases.forEach(c => compareCaseIds.add(c.id));
      const relatedIds = onePerLesion([...compareCaseIds]).slice(0, 4);
      if (relatedIds.length) {
        rightCol.appendChild(el("h3", "", t("relatedCases")));
        const rList = el("div", "acf-link-list");
        relatedIds.forEach((rid, idx) => {
          const rb = el("button", "acf-jump-btn");
          rb.type = "button";
          rb.append(el("span", "", `${t("relatedCases")} #${idx + 1} · ${rid}`), glyph("arrow"));
          rb.addEventListener("click", () => {
            continuity.openFocusCase(rid, { preserveOriginFrom: session.originCaseId || caseId });
          });
          rList.appendChild(rb);
        });
        rightCol.appendChild(rList);
      }

      // Source verification & review status
      rightCol.appendChild(buildFold(t("verification"), body => {
        body.appendChild(el("p", "", `${t("caseIdLabel")}: ${caseRecord.id}`));
        const gt = caseRecord.diagnosticGroundTruth || {};
        if (gt.confirmationMethod) body.appendChild(el("p", "", locText(gt.confirmationMethod)));
        if (gt.confirmationNotes) body.appendChild(el("p", "", locText(gt.confirmationNotes)));
        const reviewStatus = caseRecord.reviewStatus === "clinician reviewed" ? t("reviewed") : t("reviewRequired");
        body.appendChild(el("span", "acf-badge is-warn", reviewStatus));
      }, true));

      // Image credits & licenses
      rightCol.appendChild(buildFold(t("credits"), body => {
        allImages.forEach(img => body.appendChild(buildCreditNode(img)));
      }, false));

      discussion.append(leftCol, rightCol);
      workspace.appendChild(discussion);
    }

    wrap.appendChild(workspace);

    // Footer status & disclaimer bar
    const answeredCount = session.queue.filter(id => continuity.getCaseState(session, id).revealed).length;
    const noteBar = el("div", "acf-note-bar");
    noteBar.append(
      el("span", "", `${t("reviewRequired")} · ${answeredCount}/${totalCount} ${t("answered")}`),
      el("span", "", t("disclaimer"))
    );
    wrap.appendChild(noteBar);

    host.replaceChildren(wrap);
  }

  function handleKeydown(event) {
    const focusSection = document.getElementById("focusModule");
    if (!focusSection || focusSection.hidden) return;
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    if (document.querySelector("dialog[open]")) return;
    if (["INPUT", "TEXTAREA", "SELECT"].includes(event.target?.tagName) && event.target.type !== "radio") return;

    const continuity = win.DOCUTIS_CONTINUITY;
    const session = continuity?.readSession?.();
    const state = session?.currentCaseId ? continuity.getCaseState(session, session.currentCaseId) : null;

    if (/^[1-4]$/.test(event.key) && state && !state.revealed) {
      const radios = focusSection.querySelectorAll('#focusApp input[type="radio"]');
      const target = radios[Number(event.key) - 1];
      if (target) {
        event.preventDefault();
        target.click();
        target.focus();
      }
      return;
    }
    if (event.key === "Enter" && state && !state.revealed && (event.target?.type === "radio" || event.target === document.body)) {
      const form = focusSection.querySelector("#focusApp form");
      if (form) {
        event.preventDefault();
        form.requestSubmit();
      }
      return;
    }
    if (event.key === "?") {
      event.preventDefault();
      openShortcutsModal();
    }
  }

  function mount() {
    if (mounted) {
      render();
      return;
    }
    mounted = true;
    document.addEventListener("keydown", handleKeydown);
    const langSelect = document.getElementById("docutisLanguage");
    if (langSelect) langSelect.addEventListener("change", () => {
      if (!document.getElementById("focusModule")?.hidden) render();
    });
    win.addEventListener("docutis:locale-ready", () => {
      if (!document.getElementById("focusModule")?.hidden) render();
    });
    win.addEventListener("popstate", ({state}) => {
      if (win.location.hash === "#focusModule" && state?.focusId) {
        win.DOCUTIS_CONTINUITY.updateSession({currentCaseId:state.focusId,mode:state.focusMode,queue:state.focusQueue});
        render();
      }
    }, true);
    win.addEventListener("docutis:focus-open", () => render());
    render();
  }

  if (typeof document !== "undefined") {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount);
    else mount();
  }

  return Object.freeze({
    mount,
    render,
    buildChoices,
    buildFeedbackModel,
    localizedTeachingFeedback,
    sanitizePreRevealText,
    buildQueueForMode,
    sameCanonicalDiagnosis
  });
});
