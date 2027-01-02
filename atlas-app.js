/* Production Docutis Atlas module — reusable, data-driven editorial disease pages.
   Six flagship disease pages: Cutaneous Melanoma, Basal Cell Carcinoma, Melanocytic Naevus,
   Seborrhoeic Keratosis, Lentigo Maligna, and Actinic Keratosis.
   Uses exclusively existing approved assets, clinical records, and review status metadata.
   Never fabricates missing sections or implies unverified dermoscopic structures in a photograph. */
(function (root, factory) {
  "use strict";
  const api = factory(root);
  if (typeof module === "object" && module && module.exports) module.exports = api;
  if (root) root.DOCUTIS_ATLAS = api;
})(typeof window !== "undefined" ? window : (typeof globalThis !== "undefined" ? globalThis : null), function (win) {
  "use strict";

  const FLAGSHIP_IDS = Object.freeze([
    "cutaneous-melanoma",
    "basal-cell-carcinoma",
    "common-acquired-melanocytic-nevus",
    "seborrheic-keratosis",
    "lentigo-maligna",
    "actinic-keratosis"
  ]);

  // Maps outpatient/monograph disease IDs to canonical case-registry diseaseId values.
  const CASE_LINK_MAP = Object.freeze({
    "common-acquired-melanocytic-nevus": ["common-acquired-melanocytic-nevus", "melanocytic-nevus"]
  });

  const PATTERN_KEYWORD_MAP = Object.freeze({
    "cutaneous-melanoma": ["melanoma"],
    "basal-cell-carcinoma": ["basal cell carcinoma", "bcc"],
    "common-acquired-melanocytic-nevus": ["nevus", "naevus", "melanocytic nevus"],
    "seborrheic-keratosis": ["seborrheic keratosis", "seborrhoeic keratosis"],
    "lentigo-maligna": ["lentigo maligna"],
    "actinic-keratosis": ["actinic keratosis", "pigmented actinic"]
  });

  const WORDS = {
    eyebrow: ["Docutis Academy · Atlas", "Docutis Academy · Atlas", "Docutis Academy · Atlas"],
    flagshipNav: ["Flagship Disease Atlas", "Amiral Gemisi Hastalık Atlası", "Flaggschiff-Krankheitsatlas"],
    onThisPage: ["On this page", "Bu sayfada", "Auf dieser Seite"],
    overview: ["Disease overview", "Hastalık özeti", "Überblick"],
    gallery: ["Clinical & dermoscopic galleries", "Klinik ve dermoskopik galeriler", "Klinische und dermatoskopische Galerien"],
    clinicalGallery: ["Clinical image gallery", "Klinik görsel galerisi", "Klinische Bildergalerie"],
    dermGallery: ["Dermoscopic image gallery", "Dermoskopik görsel galerisi", "Dermatoskopische Bildergalerie"],
    schematicGallery: ["Educational schematics", "Eğitici şemalar", "Lehrschemata"],
    morphology: ["Clinical morphology & presentations", "Klinik morfoloji ve görünümler", "Klinische Morphologie & Erscheinungsbilder"],
    subtypes: ["Clinical context & special populations", "Klinik bağlam ve özel gruplar", "Klinischer Kontext & besondere Gruppen"],
    dermoscopy: ["Dermoscopic structures", "Dermoskopik yapılar", "Dermatoskopische Strukturen"],
    histopathology: ["Histopathology & oncology", "Histopatoloji ve onkoloji", "Histopathologie & Onkologie"],
    differential: ["Differential diagnoses", "Ayırıcı tanılar", "Differenzialdiagnosen"],
    contrastive: ["Side-by-side contrastive learning", "Karşılaştırmalı tanısal öğrenme", "Kontrastives Differenziallernen"],
    diagnostics: ["Diagnostic approach", "Tanısal yaklaşım", "Diagnostisches Vorgehen"],
    treatment: ["Treatment & management", "Tedavi ve yönetim", "Therapie & Management"],
    followup: ["Follow-up", "Takip", "Nachsorge"],
    pitfalls: ["Diagnostic pitfalls & warning signs", "Tanısal tuzaklar ve uyarı bulguları", "Diagnostische Fallstricke & Warnzeichen"],
    relatedCases: ["Related cases", "İlgili vakalar", "Verwandte Fälle"],
    relatedPatterns: ["Related patterns", "İlgili paternler", "Verwandte Muster"],
    references: ["Guidelines, references & review status", "Kılavuzlar, kaynaklar ve inceleme durumu", "Leitlinien, Quellen und Prüfstatus"],
    practiceCases: ["Practise disease session in Focus", "Focus’ta hastalık oturumunu başlat", "Krankheitssitzung in Focus starten"],
    openClassicRecord: ["Open classic reference record", "Klasik tanı kaydını aç", "Klassischen Referenzeintrag öffnen"],
    openImagePage: ["Open the image page", "Görselli sayfayı aç", "Bildseite öffnen"],
    openFollowUp: ["Open staging & follow-up timeline", "Evreleme ve takip çizelgesini aç", "Staging & Nachsorgeplan öffnen"],
    openContrast: ["Open side-by-side comparison", "Yan yana karşılaştırmayı aç", "Direktvergleich öffnen"],
    openDermAtlas: ["Explore in Dermoscopy Atlas", "Dermoskopi Atlası’nda incele", "Im Dermatoskopie-Atlas ansehen"],
    returnSession: ["Return to original Focus session", "Orijinal Focus oturumuna dön", "Zur ursprünglichen Focus-Sitzung zurück"],
    fullscreen: ["Inspect fullscreen", "Tam ekranda incele", "Im Vollbild prüfen"],
    prev: ["Previous image", "Önceki görsel", "Vorheriges Bild"],
    next: ["Next image", "Sonraki görsel", "Nächstes Bild"],
    credits: ["Image credits & licence", "Görsel künyesi ve lisans", "Bildquelle und Lizenz"],
    photo: ["Clinical photograph", "Klinik fotoğraf", "Klinisches Foto"],
    dermoscopyImg: ["Dermoscopy", "Dermoskopi", "Dermatoskopie"],
    illustration: ["Educational schematic", "Eğitici şema", "Lehrschema"],
    galleryNote: [
      "Each image documents a single published example. Disease-level dermoscopic criteria listed below are not implied to be present in every photograph unless individually verified.",
      "Her görsel yayımlanmış tekil bir örneği belgeler. Aşağıda listelenen hastalık düzeyindeki dermoskopik bulguların bireysel doğrulama olmadan her fotoğrafta bulunduğu ima edilmez.",
      "Jedes Bild dokumentiert ein einzelnes publiziertes Beispiel. Die unten genannten krankheitsbezogenen dermatoskopischen Kriterien sind ohne Einzelprüfung nicht für jedes Foto impliziert."
    ],
    atlasBlindNote: [
      "Cases opened from Atlas are marked as viewed and automatically excluded from blind assessment statistics.",
      "Atlas’tan açılan vakalar incelenmiş olarak işaretlenir ve kör değerlendirme istatistiklerinden otomatik olarak hariç tutulur.",
      "Aus dem Atlas geöffnete Fälle werden als angesehen markiert und automatisch aus der verblindeten Auswertung ausgeschlossen."
    ],
    patternCaution: [
      "These links provide context for the disease. They do not establish that a particular finding is visible in every image.",
      "Bu bağlantılar hastalığa ilişkin genel bilgi verir. Bir bulgunun her görüntüde görüldüğü anlamına gelmez.",
      "Die Verweise liefern Hintergrundwissen zur Erkrankung. Das jeweilige Merkmal muss nicht auf jedem Bild erkennbar sein."
    ],
    openDiseaseCase: ["Practise a disease case in Focus (pattern unconfirmed)", "Focus’ta hastalık vakası çalış (patern doğrulanmadı)", "Krankheitsfall in Focus üben (Muster nicht bestätigt)"],
    openCase: ["Open case in Focus", "Vakayı Focus’ta aç", "Fall in Focus öffnen"],
    close: ["Close", "Kapat", "Schließen"],
    reviewReviewed: ["Original disease record reviewed by a clinician", "Ana hastalık kaydı hekim tarafından incelendi", "Originaler Krankheitseintrag ärztlich geprüft"],
    reviewPending: ["Clinician review pending", "Hekim incelemesi bekliyor", "Ärztliche Prüfung ausstehend"],
    metadataChecked: ["Metadata checked", "Üst veri kontrolü", "Metadaten geprüft"],
    patternsLabel: ["Patterns", "Paternler", "Muster"],
    vesselsLabel: ["Vascular structures", "Damar yapıları", "Gefäßstrukturen"],
    pigmentLabel: ["Pigment structures", "Pigment yapıları", "Pigmentstrukturen"],
    highRiskLabel: ["High-risk clues", "Yüksek risk ipuçları", "Hochrisiko-Hinweise"],
    referralLabel: ["Referral considerations", "Sevk değerlendirmesi", "Überweisungshinweise"],
    stagingLabel: ["Staging", "Evreleme", "Staging"],
    sentinelLabel: ["Sentinel node", "Sentinel lenf nodu", "Sentinellymphknoten"],
    systemicLabel: ["Systemic therapy referral", "Sistemik tedavi yönlendirmesi", "Systemtherapie-Überweisung"],
    recurrenceLabel: ["Surveillance", "İzlem", "Nachsorgeintensität"],
    redFlagsLabel: ["Clinical warning signs", "Klinik uyarı bulguları", "Klinische Warnzeichen"],
    typicalSitesLabel: ["Common anatomical sites", "Sık anatomik yerleşimler", "Häufige Lokalisationen"],
    typicalLesionsLabel: ["Typical clinical lesions", "Tipik klinik lezyonlar", "Typische klinische Läsionen"],
    firstLineLabel: ["Primary management", "Birincil yaklaşım", "Primäres Vorgehen"],
    alternativesLabel: ["Alternative options", "Alternatif seçenekler", "Alternativen"],
    doesNotProveLabel: ["Does not prove on its own", "Tek başına kanıtlamaz", "Beweist allein nicht"],
    lookForLabel: ["What to look for", "Nelere dikkat edilmeli", "Worauf zu achten ist"],
    mimicsLabel: ["Important mimics", "Önemli taklitçiler", "Wichtige Imitatoren"],
    disclaimer: [
      "Educational reference only. Does not replace clinical examination, histopathology, or current clinical guidelines.",
      "Yalnızca eğitim amaçlı başvuru kaynağıdır. Klinik muayenenin, histopatolojinin veya güncel kılavuzların yerini tutmaz.",
      "Nur zur fachlichen Fortbildung. Ersetzt weder die klinische Untersuchung noch Histopathologie oder aktuelle Leitlinien."
    ],
    notFound: ["Condition record not found.", "Hastalık kaydı bulunamadı.", "Krankheitseintrag nicht gefunden."]
  };

  const ICONS = {
    arrow: "M5 12H19M13 6L19 12L13 18",
    left: "M19 12H5M11 6L5 12L11 18",
    full: "M4 9V4H9M15 4H20V9M20 15V20H15M9 20H4V15",
    focus: "M12 3V6M12 18V21M3 12H6M18 12H21M12 8A4 4 0 1 0 12 16A4 4 0 1 0 12 8Z",
    compare: "M3 5H10V19H3ZM14 5H21V19H14Z"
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
    if (code === "de" && win?.DOCUTIS_GERMAN_REFERENCE?.[text]) return win.DOCUTIS_GERMAN_REFERENCE[text];
    if (win?.DOCUTIS_LOCALE?.translate) {
      const translated = win.DOCUTIS_LOCALE.translate(text);
      if (translated) return translated;
    }
    return text;
  }

  // Case titles have translations; the stable case-ID suffix is not part of that dictionary key.
  // Atlas renders the alternative-name label and value separately. Some German
  // reference values (e.g. the naevus) exist only in the combined translation.
  // Keep existing EN/TR lookups and the original records unchanged.
  function localizedAlternativeName(value, language, translate) {
    if (language !== "de") return { label: translate("Alternative name"), value: translate(value) };
    const label = "Alternativbezeichnung";
    const prefix = label + ": ";
    const whole = translate("Alternative name: " + value);
    return { label, value: whole.startsWith(prefix) ? whole.slice(prefix.length) : translate(value) };
  }

  function localizedGalleryCaption(item, language, translate) {
    const raw = item.caption || "";
    const whole = translate(raw);
    if (language !== "de" || !item.caseId || whole !== raw) return whole;
    const suffix = " (" + item.caseId + ")";
    if (!raw.endsWith(suffix)) return whole;
    const title = raw.slice(0, -suffix.length);
    return translate(title) + suffix;
  }

  function el(tag, cls, text) {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text != null && text !== "") node.textContent = text;
    return node;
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

  function ensureModuleStyles() {
    if (typeof document === "undefined") return;
    if (document.querySelector('link[href*="academy-modules.css"]')) return;
    const tpl = document.getElementById("academyModulesStyle");
    if (tpl?.content) document.head.appendChild(tpl.content.cloneNode(true));
    else {
      const link = document.createElement("link");
      link.rel = "stylesheet";
      link.href = "academy-modules.css?v=phase22-20261226";
      document.head.appendChild(link);
    }
  }

  function caseIdsForDisease(diseaseId) {
    return CASE_LINK_MAP[diseaseId] || [diseaseId];
  }

  function matchPatternsForDisease(disease, allPatterns) {
    const keywords = PATTERN_KEYWORD_MAP[disease.id] || [String(disease.name || "").toLowerCase()].filter(k => k.length >= 4);
    return (allPatterns || []).filter(p => {
      const hay = JSON.stringify([p.malignantAssociations || [], p.benignAssociations || []]).toLowerCase();
      return keywords.some(kw => hay.includes(kw));
    });
  }

  /**
   * Reusable data-driven model builder for any Docutis disease record.
   * Never fabricates missing sections: sections are included ONLY when backed by real fields.
   */
  function buildAtlasModel(disease, deps = {}) {
    if (!disease) return null;
    const cp = disease.clinicalProfile || {};
    const linkedCaseDiseaseIds = caseIdsForDisease(disease.id);
    const mediaItems = (deps.mediaItems || []).filter(item => item.diseaseId === disease.id);
    const allCases = deps.cases || [];
    const provMap = new Map((deps.pairProvenance || []).map(p => [p.caseId, p.provenance]));
    const relatedCases = allCases.filter(c => linkedCaseDiseaseIds.includes(c.diseaseId));

    // Prefer verified same-lesion pairs first, then source-documented pairs, then single-modality verified cases
    const rankProv = id => {
      const p = provMap.get(id);
      if (p === "same_lesion_confirmed") return 0;
      if (p === "source_documented_pair") return 1;
      return 2;
    };
    const verifiedCaseGalleryCandidates = [...relatedCases]
      .sort((a, b) => rankProv(a.id) - rankProv(b.id) || a.id.localeCompare(b.id))
      .slice(0, 6);

    const patterns = matchPatternsForDisease(disease, deps.patterns || []);
    const comparisons = (deps.contrastivePairs || []).filter(pair =>
      pair.leftDiseaseId === disease.id || pair.rightDiseaseId === disease.id
    );

    const hasSubtypesOrContext = Boolean(
      (Array.isArray(cp.specialPopulations) && cp.specialPopulations.length) ||
      (Array.isArray(cp.subtypes) && cp.subtypes.length) ||
      (Array.isArray(cp.presentation?.localization) && cp.presentation.localization.length) ||
      (Array.isArray(cp.presentation?.commonSites) && cp.presentation.commonSites.length)
    );

    const hasTreatmentOrMgmt = Boolean(
      disease.treatment ||
      (cp.treatment?.steps?.length) ||
      (cp.management?.firstLine?.length) ||
      (cp.management?.alternatives?.length)
    );

    const hasDiagnostics = Boolean(
      (Array.isArray(cp.diagnostics) && cp.diagnostics.length) ||
      (Array.isArray(cp.referral) && cp.referral.length)
    );

    const sections = ["overview"];
    if (mediaItems.length || verifiedCaseGalleryCandidates.length) sections.push("gallery");
    if (disease.clinical || cp.presentation) sections.push("morphology");
    if (hasSubtypesOrContext) sections.push("subtypes");
    if (disease.dermoscopy || cp.dermoscopy) sections.push("dermoscopy");
    if (cp.histopathology || cp.oncology) sections.push("histopathology");
    if (disease.differential || (Array.isArray(cp.differentials) && cp.differentials.length)) sections.push("differential");
    if (comparisons.length) sections.push("contrastive");
    if (hasDiagnostics) sections.push("diagnostics");
    if (hasTreatmentOrMgmt) sections.push("treatment");
    if (disease.followup || cp.followUp) sections.push("followup");
    if (Array.isArray(cp.redFlags) && cp.redFlags.length) sections.push("pitfalls");
    if (relatedCases.length) sections.push("relatedCases");
    if (patterns.length) sections.push("relatedPatterns");
    sections.push("references");

    return {
      disease,
      clinicalProfile: cp,
      mediaItems,
      relatedCases,
      verifiedCaseGalleryCandidates,
      patterns,
      comparisons,
      sections
    };
  }

  function auditFlagshipCoverage(deps = {}) {
    const diseases = deps.diseases || [];
    const expectedAll = [
      "overview", "gallery", "morphology", "subtypes", "dermoscopy", "histopathology",
      "differential", "contrastive", "diagnostics", "treatment", "followup",
      "pitfalls", "relatedCases", "relatedPatterns", "references"
    ];
    return FLAGSHIP_IDS.map(id => {
      const d = diseases.find(item => item.id === id);
      if (!d) return { id, found: false, sections: [], missing: expectedAll, relatedCases: 0, patterns: 0 };
      const model = buildAtlasModel(d, deps);
      return {
        id,
        name: d.name,
        found: true,
        sections: model.sections,
        missing: expectedAll.filter(sec => !model.sections.includes(sec)),
        relatedCases: model.relatedCases.length,
        patterns: model.patterns.length,
        comparisons: model.comparisons.length
      };
    });
  }

  let patternDialog = null;
  function openPatternDetail(pattern, model) {
    if (!patternDialog || !patternDialog.isConnected) {
      patternDialog = document.createElement("dialog");
      patternDialog.className = "acf-modal";
      patternDialog.dataset.noTranslate = "";
      patternDialog.addEventListener("close", () => patternDialog.replaceChildren());
      document.body.appendChild(patternDialog);
    }
    const continuity = win.DOCUTIS_CONTINUITY;
    const head = el("div", "acf-modal-head");
    const displayName = langCode() === "de" && pattern.displayNameDe ? pattern.displayNameDe : locText(pattern.displayName || pattern.id);
    head.appendChild(el("h2", "", displayName));
    const closeBtn = el("button", "acf-btn", t("close"));
    closeBtn.type = "button";
    closeBtn.addEventListener("click", () => patternDialog.close());
    head.appendChild(closeBtn);
    patternDialog.replaceChildren(head);

    if (pattern.definition) patternDialog.appendChild(el("p", "", locText(pattern.definition)));
    if (pattern.lookFor?.length) {
      patternDialog.appendChild(el("h3", "", t("lookForLabel")));
      const ul = el("ul");
      [].concat(pattern.lookFor).forEach(item => ul.appendChild(el("li", "", locText(item))));
      patternDialog.appendChild(ul);
    }
    if (Array.isArray(pattern.mimics) && pattern.mimics.length) {
      patternDialog.appendChild(el("h3", "", t("mimicsLabel")));
      patternDialog.appendChild(el("p", "", pattern.mimics.map(locText).join(" · ")));
    }
    if (pattern.doesNotProve) {
      const box = el("div", "aca-callout is-caution");
      box.append(el("strong", "", t("doesNotProveLabel") + ": "), document.createTextNode([].concat(pattern.doesNotProve).map(locText).join(" ")));
      patternDialog.appendChild(box);
    }
    patternDialog.appendChild(el("p", "", t("patternCaution")));

    const linkedCase = win.DOCUTIS_DERM_ATLAS?.findCasesForPattern?.(pattern, model.relatedCases)?.[0];
    const practiceCase = linkedCase || model.relatedCases[0];

    const actions = el("div", "aca-hero-actions");
    if (practiceCase) {
      const openBtn = el("button", "acf-btn is-primary", t(linkedCase ? "openCase" : "openDiseaseCase"));
      openBtn.type = "button";
      openBtn.appendChild(glyph("arrow"));
      openBtn.addEventListener("click", () => {
        patternDialog.close();
        const session = continuity.readSession();
        continuity.openFocusCase(practiceCase.id, {
          fromAtlas: true,
          preserveOriginFrom: session.originCaseId || session.currentCaseId
        });
      });
      actions.appendChild(openBtn);
    }
    if (win.DOCUTIS_DERM_ATLAS?.openPattern) {
      const dermBtn = el("button", "acf-btn", t("openDermAtlas"));
      dermBtn.type = "button";
      dermBtn.addEventListener("click", () => {
        patternDialog.close();
        win.DOCUTIS_DERM_ATLAS.openPattern(pattern.id);
      });
      actions.appendChild(dermBtn);
    }
    const session = continuity.readSession();
    if (session.originCaseId) {
      const retBtn = el("button", "acf-btn is-accent", t("returnSession"));
      retBtn.type = "button";
      retBtn.prepend(glyph("left"));
      retBtn.addEventListener("click", () => {
        patternDialog.close();
        continuity.returnToOrigin();
      });
      actions.appendChild(retBtn);
    }
    patternDialog.appendChild(actions);
    if (!patternDialog.open) patternDialog.showModal();
  }

  function localizedSchematicSrc(src) {
    const lang = langCode();
    if (/-schematic\.svg$/.test(src) && (lang === "tr" || lang === "de")) {
      return src.replace(/\.svg$/, `.${lang}.svg`);
    }
    return src;
  }

  function renderGalleryGrid(items, diseaseTitle, continuity) {
    const grid = el("div", "aca-card-grid");
    items.forEach(item => {
      const card = el("article", "aca-mini-card");
      const imgBtn = el("button", "aca-gallery-btn");
      imgBtn.type = "button";
      imgBtn.style.borderRadius = "12px";
      imgBtn.style.overflow = "hidden";
      const im = el("img");
      im.src = item.src;
      win.DOCUTIS_HISTORY?.observe(im,item.caseId,"atlas");
      im.alt = locText(item.alt || diseaseTitle);
      im.loading = "lazy";
      imgBtn.appendChild(im);
      imgBtn.addEventListener("click", () => {
        if (item.caseId && imgBtn.querySelector("img")?.naturalWidth) win.DOCUTIS_HISTORY?.expose(item.caseId,"atlas");
        win.DOCUTIS_VIEWER?.openModal?.([{
          id: item.id,
          src: item.src,
          type: item.type === "dermoscopy" ? "dermoscopy" : "clinical",
          alt: locText(item.alt || diseaseTitle)
        }], {
          disclosed: true,
          title: `${diseaseTitle} · ${item.type === "dermoscopy" ? t("dermoscopyImg") : item.type === "illustration" ? t("illustration") : t("photo")}`
        });
      });
      const typeLabel = item.type === "dermoscopy" ? t("dermoscopyImg") : item.type === "illustration" ? t("illustration") : t("photo");
      card.append(imgBtn, el("span", "acf-badge", typeLabel));
      if (item.caption) card.appendChild(el("small", "", localizedGalleryCaption(item, langCode(), locText)));
      grid.appendChild(card);
    });
    return grid;
  }

  let renderToken = 0;
  let mounted = false;

  async function render(explicitDiseaseId) {
    const host = document.getElementById("atlasApp");
    if (!host) return;
    ensureModuleStyles();
    const token = ++renderToken;
    const continuity = win.DOCUTIS_CONTINUITY;
    const session = continuity.readSession();

    const urlCond = new URL(win.location.href).searchParams.get("condition");
    const targetId = explicitDiseaseId || urlCond || session.atlasDiseaseId || "cutaneous-melanoma";
    if (targetId !== session.atlasDiseaseId) {
      continuity.updateSession({ atlasDiseaseId: targetId });
    }

    const diseases = win.DOCUTIS_DATA?.diseases || [];
    const disease = diseases.find(d => d.id === targetId) || diseases.find(d => d.id === "cutaneous-melanoma");
    if (!disease) {
      host.replaceChildren(el("p", "", t("notFound")));
      return;
    }

    const caseIndex = win.DOCUTIS_CASE_INDEX || win.DOCUTIS_CASES || { cases: [], pairProvenance: [] };
    const model = buildAtlasModel(disease, {
      mediaItems: win.DOCUTIS_MEDIA?.items || [],
      cases: caseIndex.cases || [],
      pairProvenance: caseIndex.pairProvenance || [],
      patterns: win.DOCUTIS_PATTERNS?.patterns || [],
      contrastivePairs: win.DOCUTIS_CONTRASTIVE?.PAIRS || []
    });

    // media-data.js stores only the licence name.
    const licenceUrl = name => {
      const cc = /^CC ?(BY(?:-SA)?|0) (\d\.\d)$/.exec(name || "");
      if (!cc) return "";
      return cc[1] === "0" ? "https://creativecommons.org/publicdomain/zero/1.0/" : `https://creativecommons.org/licenses/${cc[1].toLowerCase()}/${cc[2]}/`;
    };
    const galleryItems = [];
    const seenSrc = new Set();
    for (const m of model.mediaItems) {
      if (seenSrc.has(m.src)) continue;
      seenSrc.add(m.src);
      galleryItems.push({
        id: m.id,
        src: localizedSchematicSrc(m.src),
        rawSrc: m.src,
        type: m.type === "dermoscopy" ? "dermoscopy" : m.type === "illustration" ? "illustration" : "clinical",
        alt: m.alt,
        caption: m.caption || m.title || "",
        source: m.source,
        sourceUrl: m.sourceUrl,
        license: m.license,
        licenseUrl: licenceUrl(m.license),
        attribution: m.attribution,
        caseId: null
      });
    }

    if (win.DOCUTIS_LOAD_CASE_RECORD) {
      for (const candidate of model.verifiedCaseGalleryCandidates) {
        try {
          const fullRec = await win.DOCUTIS_LOAD_CASE_RECORD(candidate.id);
          if (token !== renderToken) return;
          for (const img of (fullRec.images || [])) {
            if (seenSrc.has(img.src)) continue;
            if (img.type !== "clinical" && img.type !== "dermoscopy") continue;
            seenSrc.add(img.src);
            galleryItems.push({
              id: img.id || img.src,
              src: img.src,
              rawSrc: img.src,
              type: img.type,
              alt: img.alt,
              caption: `${fullRec.title || fullRec.id} (${fullRec.id})`,
              source: img.source,
              sourceUrl: img.sourceUrl,
              license: img.license,
              licenseUrl: img.licenseUrl,
              attribution: img.attribution,
              modificationsNotes: img.modificationsNotes,
              caseId: fullRec.id
            });
          }
        } catch (_) { /* continue with already loaded approved media */ }
        if (galleryItems.length >= 10) break;
      }
    }
    if (token !== renderToken) return;

    const typeRank = { clinical: 0, dermoscopy: 1, illustration: 2 };
    galleryItems.sort((a, b) => (typeRank[a.type] ?? 3) - (typeRank[b.type] ?? 3));

    const diseaseTitle = locText(disease.name);
    document.title = `Docutis Academy · Atlas · ${diseaseTitle}`;

    const wrap = el("div", "ac-atlas");
    wrap.dataset.noTranslate = "";

    if (session.originCaseId) {
      const banner = el("div", "acf-return-banner");
      banner.appendChild(el("strong", "", t("returnSession")));
      const retBtn = el("button", "acf-btn is-accent", t("returnSession"));
      retBtn.type = "button";
      retBtn.prepend(glyph("left"));
      retBtn.addEventListener("click", () => continuity.returnToOrigin());
      banner.appendChild(retBtn);
      wrap.appendChild(banner);
    }

    // Six Flagship Disease Atlas Switcher
    const flagshipNav = el("nav", "aca-flagship-bar");
    flagshipNav.setAttribute("aria-label", t("flagshipNav"));
    for (const fid of FLAGSHIP_IDS) {
      const fd = diseases.find(d => d.id === fid);
      if (!fd) continue;
      const btn = el("button", "aca-flagship-pill", locText(fd.name));
      btn.type = "button";
      btn.dataset.flagship = fid;
      if (fid === disease.id) btn.setAttribute("aria-current", "page");
      btn.addEventListener("click", () => continuity.openAtlas(fid, "overview"));
      flagshipNav.appendChild(btn);
    }
    wrap.appendChild(flagshipNav);

    // Editorial Hero
    const hero = el("header", "aca-hero");
    const heroCopy = el("div");
    const categoryMeta = (win.DOCUTIS_DATA?.categories || []).find(c => c.id === disease.category);
    const categoryLabel = locText(categoryMeta?.title || categoryMeta?.name || disease.category || "");
    heroCopy.appendChild(el("p", "aca-eyebrow", `${t("eyebrow")}${categoryLabel ? " · " + categoryLabel : ""}`));
    heroCopy.appendChild(el("h2", "aca-title", diseaseTitle));
    heroCopy.appendChild(el("p", "aca-lead", locText(disease.description)));

    const badges = el("div", "aca-badges");
    const publicReview = win.DOCUTIS_REVIEW_UI?.asset?.("disease", disease.id);
    const isReviewed = publicReview ? publicReview.status === "clinician reviewed" : disease.reviewStatus === "clinician reviewed";
    badges.appendChild(el("span", "acf-badge " + (isReviewed ? "is-ok" : "is-warn"), isReviewed ? t("reviewReviewed") : t("reviewPending")));
    if (disease.coding?.icd10) badges.appendChild(el("span", "acf-badge", `ICD-10: ${disease.coding.icd10}`));
    if (disease.coding?.icdO) badges.appendChild(el("span", "acf-badge", `ICD-O: ${disease.coding.icdO}`));
    heroCopy.appendChild(badges);

    const heroActions = el("div", "aca-hero-actions");
    if (model.relatedCases.length) {
      const relatedIds = model.relatedCases.map(c => c.id);
      const practiceIds = win.DOCUTIS_LESIONS?.unique(relatedIds) ?? relatedIds;
      const pracBtn = el("button", "acf-btn is-primary", `${t("practiceCases")} (${practiceIds.length})`);
      pracBtn.type = "button";
      pracBtn.prepend(glyph("focus"));
      pracBtn.addEventListener("click", () => {
        continuity.openFocusDiseaseQueue(disease.id, practiceIds, {
          fromAtlas: true,
          preserveOriginFrom: session.originCaseId || ""
        });
      });
      heroActions.appendChild(pracBtn);
    }
    const classicLink = el("a", "acf-btn", t("openClassicRecord"));
    classicLink.href = `?condition=${encodeURIComponent(disease.id)}#details`;
    heroActions.appendChild(classicLink);
    // The diagnoses in diagnosis-pages/index.js.
    if (["cutaneous-melanoma", "basal-cell-carcinoma", "acral-melanoma", "seborrheic-keratosis", "cutaneous-squamous-cell-carcinoma", "dermatofibroma", "actinic-keratosis", "squamous-cell-carcinoma-in-situ", "lentigo-maligna"].includes(disease.id)) {
      const pageLink = el("a", "acf-btn", t("openImagePage"));
      pageLink.href = `diagnosis.html?d=${disease.id}`;
      heroActions.appendChild(pageLink);
    }
    heroCopy.appendChild(heroActions);
    hero.appendChild(heroCopy);

    // Lead Interactive Gallery
    if (galleryItems.length) {
      const galKey = `${disease.id}:hero`;
      let galIdx = Number(session.atlasGallery?.[galKey] || 0);
      if (galIdx >= galleryItems.length || galIdx < 0) galIdx = 0;

      const fig = el("figure", "aca-gallery");
      const paintGallery = () => {
        const item = galleryItems[galIdx];
        fig.replaceChildren();
        const imgBtn = el("button", "aca-gallery-btn");
        imgBtn.type = "button";
        imgBtn.setAttribute("aria-label", `${t("fullscreen")} · ${(item.caption ? localizedGalleryCaption(item, langCode(), locText) : locText(item.alt || diseaseTitle))}`);
        const img = el("img");
        img.src = item.src;
        win.DOCUTIS_HISTORY?.observe(img,item.caseId,"atlas");
        img.alt = locText(item.alt || diseaseTitle);
        img.decoding = "async";
        const pill = el("span", "aca-gallery-zoom-pill", t("fullscreen"));
        pill.prepend(glyph("full"));
        imgBtn.append(img, pill);
        imgBtn.addEventListener("click", () => {
          if (item.caseId && imgBtn.querySelector("img")?.naturalWidth) win.DOCUTIS_HISTORY?.expose(item.caseId,"atlas");
          win.DOCUTIS_VIEWER?.openModal?.([{
            id: item.id,
            src: item.src,
            type: item.type === "dermoscopy" ? "dermoscopy" : "clinical",
            alt: locText(item.alt || diseaseTitle)
          }], { disclosed: true, title: `${diseaseTitle} · ${item.type === "dermoscopy" ? t("dermoscopyImg") : item.type === "illustration" ? t("illustration") : t("photo")}` });
        });
        fig.appendChild(imgBtn);

        const cap = el("figcaption");
        const typeLabel = item.type === "dermoscopy" ? t("dermoscopyImg") : item.type === "illustration" ? t("illustration") : t("photo");
        cap.appendChild(el("span", "", `${typeLabel}${item.caption ? " · " + localizedGalleryCaption(item, langCode(), locText) : ""}`));
        if (galleryItems.length > 1) {
          const pager = el("div", "aca-pager");
          const prevBtn = el("button", "acf-btn", "←");
          prevBtn.type = "button";
          prevBtn.setAttribute("aria-label", t("prev"));
          prevBtn.addEventListener("click", () => {
            galIdx = (galIdx - 1 + galleryItems.length) % galleryItems.length;
            const cur = continuity.readSession();
            cur.atlasGallery[galKey] = galIdx;
            continuity.writeSession(cur);
            paintGallery();
          });
          const nextBtn = el("button", "acf-btn", "→");
          nextBtn.type = "button";
          nextBtn.setAttribute("aria-label", t("next"));
          nextBtn.addEventListener("click", () => {
            galIdx = (galIdx + 1) % galleryItems.length;
            const cur = continuity.readSession();
            cur.atlasGallery[galKey] = galIdx;
            continuity.writeSession(cur);
            paintGallery();
          });
          pager.append(prevBtn, el("span", "", `${galIdx + 1} / ${galleryItems.length}`), nextBtn);
          cap.appendChild(pager);
        }
        fig.appendChild(cap);

        const creditFold = el("details", "acf-fold");
        creditFold.style.margin = "0 12px 12px";
        creditFold.appendChild(el("summary", "", t("credits")));
        const cb = el("div", "acf-fold-body");
        if (item.source) {
          const p = el("p");
          if (item.sourceUrl) {
            const a = el("a", "", item.source);
            a.href = item.sourceUrl;
            a.target = "_blank";
            a.rel = "noopener noreferrer";
            p.appendChild(a);
          } else p.textContent = item.source;
          if (item.license) {
            p.appendChild(document.createTextNode(" · "));
            const licence = el(item.licenseUrl ? "a" : "span", "", item.license);
            if (item.licenseUrl) {
              licence.href = item.licenseUrl;
              licence.target = "_blank";
              licence.rel = "noopener noreferrer";
            }
            p.appendChild(licence);
          }
          cb.appendChild(p);
        }
        if (item.attribution) cb.appendChild(el("p", "", item.attribution));
        creditFold.appendChild(cb);
        fig.appendChild(creditFold);
      };
      paintGallery();
      hero.appendChild(fig);
    }
    wrap.appendChild(hero);

    // Two-column Atlas body: Sticky TOC + Editorial Sections
    const layout = el("div", "aca-layout");

    const mobileTocWrap = el("div", "aca-mobile-toc");
    const mobileSelect = el("select", "acf-select");
    mobileSelect.style.width = "100%";
    mobileSelect.setAttribute("aria-label", t("onThisPage"));
    model.sections.forEach(secId => {
      const opt = el("option", "", t(secId));
      opt.value = secId;
      mobileSelect.appendChild(opt);
    });
    mobileSelect.addEventListener("change", () => {
      document.getElementById("atlas-sec-" + mobileSelect.value)?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    mobileTocWrap.appendChild(mobileSelect);

    const toc = el("nav", "aca-toc");
    toc.setAttribute("aria-label", t("onThisPage"));
    toc.appendChild(el("p", "aca-toc-label", t("onThisPage")));
    const tocList = el("div", "aca-toc-list");
    model.sections.forEach((secId, idx) => {
      const btn = el("button", "aca-toc-link", t(secId));
      btn.type = "button";
      btn.dataset.atlasSection = secId;
      if (idx === 0) btn.setAttribute("aria-current", "location");
      btn.addEventListener("click", () => {
        document.getElementById("atlas-sec-" + secId)?.scrollIntoView({ behavior: "smooth", block: "start" });
        tocList.querySelectorAll("button").forEach(b => b.setAttribute("aria-current", b === btn ? "location" : "false"));
        mobileSelect.value = secId;
      });
      tocList.appendChild(btn);
    });
    toc.appendChild(tocList);

    const prose = el("div", "aca-prose");
    prose.appendChild(mobileTocWrap);

    function addSection(id, titleText, builder) {
      const sec = el("section");
      sec.id = "atlas-sec-" + id;
      sec.tabIndex = -1;
      sec.appendChild(el("h2", "", titleText));
      builder(sec);
      prose.appendChild(sec);
    }

    const cp = model.clinicalProfile;

    // 1. Overview
    addSection("overview", t("overview"), sec => {
      sec.appendChild(el("p", "", locText(disease.description)));
      if (cp.etiology?.text) sec.appendChild(el("p", "", locText(cp.etiology.text)));
      if (disease.alternative) {
        const p = el("p");
        const alternative = localizedAlternativeName(disease.alternative, langCode(), locText);
        p.append(el("strong", "", alternative.label + ": "), document.createTextNode(alternative.value));
        sec.appendChild(p);
      }
    });

    // 2. Separate Clinical & Dermoscopic Image Galleries
    if (model.sections.includes("gallery")) {
      addSection("gallery", t("gallery"), sec => {
        sec.appendChild(el("div", "aca-callout is-caution", t("galleryNote")));
        const clinItems = galleryItems.filter(i => i.type === "clinical");
        const dermItems = galleryItems.filter(i => i.type === "dermoscopy");
        const schemItems = galleryItems.filter(i => i.type === "illustration");
        if (clinItems.length) {
          sec.appendChild(el("h3", "", `${t("clinicalGallery")} (${clinItems.length})`));
          sec.appendChild(renderGalleryGrid(clinItems, diseaseTitle, continuity));
        }
        if (dermItems.length) {
          sec.appendChild(el("h3", "", `${t("dermGallery")} (${dermItems.length})`));
          sec.appendChild(renderGalleryGrid(dermItems, diseaseTitle, continuity));
        }
        if (schemItems.length) {
          sec.appendChild(el("h3", "", `${t("schematicGallery")} (${schemItems.length})`));
          sec.appendChild(renderGalleryGrid(schemItems, diseaseTitle, continuity));
        }
      });
    }

    // 3. Clinical morphology
    if (model.sections.includes("morphology")) {
      addSection("morphology", t("morphology"), sec => {
        if (disease.clinical) sec.appendChild(el("p", "", locText(disease.clinical)));
        if (cp.presentation?.morphology?.text) sec.appendChild(el("p", "", locText(cp.presentation.morphology.text)));
        if (cp.presentation?.course?.text) sec.appendChild(el("p", "", locText(cp.presentation.course.text)));
        if (Array.isArray(cp.presentation?.typicalLesions) && cp.presentation.typicalLesions.length) {
          sec.appendChild(el("h3", "", t("typicalLesionsLabel")));
          const ul = el("ul");
          cp.presentation.typicalLesions.forEach(item => ul.appendChild(el("li", "", locText(item))));
          sec.appendChild(ul);
        }
      });
    }

    // 4. Clinical context, anatomical sites & special populations (only if supported)
    if (model.sections.includes("subtypes")) {
      addSection("subtypes", t("subtypes"), sec => {
        const sites = cp.presentation?.commonSites || cp.presentation?.localization || [];
        if (Array.isArray(sites) && sites.length) {
          sec.appendChild(el("h3", "", t("typicalSitesLabel")));
          sec.appendChild(el("p", "", sites.map(locText).join(" · ")));
        }
        if (Array.isArray(cp.specialPopulations) && cp.specialPopulations.length) {
          const ul = el("ul");
          cp.specialPopulations.forEach(item => {
            const text = typeof item === "string" ? item : (item.guidance || item.note || item.population || "");
            if (text) ul.appendChild(el("li", "", locText(text)));
          });
          if (ul.childElementCount) sec.appendChild(ul);
        }
      });
    }

    // 5. Dermoscopic structures
    if (model.sections.includes("dermoscopy")) {
      addSection("dermoscopy", t("dermoscopy"), sec => {
        if (disease.dermoscopy) sec.appendChild(el("p", "", locText(disease.dermoscopy)));
        if (cp.dermoscopy) {
          const rows = [
            [t("patternsLabel"), cp.dermoscopy.patterns],
            [t("pigmentLabel"), cp.dermoscopy.pigmentStructures],
            [t("vesselsLabel"), cp.dermoscopy.vascularStructures],
            [t("highRiskLabel"), cp.dermoscopy.highRiskClues]
          ];
          const ul = el("ul");
          for (const [label, list] of rows) {
            if (!Array.isArray(list) || !list.length) continue;
            const li = el("li");
            li.append(el("strong", "", label + ": "), document.createTextNode(list.map(locText).join(" · ")));
            ul.appendChild(li);
          }
          if (ul.childElementCount) sec.appendChild(ul);
        }
        sec.appendChild(el("div", "aca-callout", t("patternCaution")));
      });
    }

    // 6. Histopathology & oncology
    if (model.sections.includes("histopathology")) {
      addSection("histopathology", t("histopathology"), sec => {
        if (cp.histopathology) sec.appendChild(el("p", "", locText(cp.histopathology)));
        if (cp.oncology) {
          const ul = el("ul");
          const fields = [
            [t("stagingLabel"), cp.oncology.staging],
            [t("sentinelLabel"), cp.oncology.sentinelNode],
            [t("systemicLabel"), cp.oncology.systemicTherapyReferral],
            [t("recurrenceLabel"), cp.oncology.recurrenceMetastasis]
          ];
          for (const [label, val] of fields) {
            if (!val) continue;
            const li = el("li");
            li.append(el("strong", "", label + ": "), document.createTextNode(locText(val)));
            ul.appendChild(li);
          }
          if (ul.childElementCount) sec.appendChild(ul);
        }
      });
    }

    // 7. Differential diagnoses
    if (model.sections.includes("differential")) {
      addSection("differential", t("differential"), sec => {
        if (disease.differential) sec.appendChild(el("p", "", locText(disease.differential)));
        if (Array.isArray(cp.differentials) && cp.differentials.length) {
          const list = el("div", "acf-link-list");
          cp.differentials.forEach(item => {
            const name = typeof item === "string" ? item : item.diagnosis;
            if (!name) return;
            const match = diseases.find(d => d.name.toLowerCase() === name.toLowerCase());
            if (match) {
              const btn = el("button", "acf-jump-btn");
              btn.type = "button";
              btn.append(el("span", "", locText(match.name)), glyph("arrow"));
              btn.addEventListener("click", () => continuity.openAtlas(match.id, "overview"));
              list.appendChild(btn);
            } else {
              const row = el("div", "aca-callout", locText(name));
              row.style.margin = "0";
              list.appendChild(row);
            }
          });
          sec.appendChild(list);
        }
      });
    }

    // 8. Side-by-side contrastive diagnostic learning (links directly into DOCUTIS_CONTRASTIVE)
    if (model.sections.includes("contrastive")) {
      addSection("contrastive", t("contrastive"), sec => {
        const list = el("div", "acf-link-list");
        for (const pair of model.comparisons) {
          const btn = el("button", "acf-jump-btn");
          btn.type = "button";
          const title = pair.title?.[langCode()] || pair.title?.en || pair.id;
          btn.append(el("span", "", title), glyph("compare"));
          btn.addEventListener("click", () => {
            win.DOCUTIS_CONTRASTIVE?.openPair?.(pair.id);
          });
          list.appendChild(btn);
        }
        sec.appendChild(list);
      });
    }

    // 9. Diagnostic approach
    if (model.sections.includes("diagnostics")) {
      addSection("diagnostics", t("diagnostics"), sec => {
        if (Array.isArray(cp.diagnostics) && cp.diagnostics.length) {
          const ul = el("ul");
          cp.diagnostics.forEach(d => {
            const li = el("li");
            if (typeof d === "string") li.textContent = locText(d);
            else {
              if (d.method) li.append(el("strong", "", locText(d.method) + ": "));
              li.appendChild(document.createTextNode(locText(d.indication || "")));
            }
            ul.appendChild(li);
          });
          sec.appendChild(ul);
        }
        if (Array.isArray(cp.referral) && cp.referral.length) {
          sec.appendChild(el("h3", "", t("referralLabel")));
          const ul = el("ul");
          cp.referral.forEach(r => {
            const li = el("li");
            if (r.type) li.append(el("strong", "", locText(r.type) + ": "));
            li.appendChild(document.createTextNode(locText(r.indication || "")));
            ul.appendChild(li);
          });
          sec.appendChild(ul);
        }
      });
    }

    // 10. Treatment & management
    if (model.sections.includes("treatment")) {
      addSection("treatment", t("treatment"), sec => {
        if (disease.treatment) sec.appendChild(el("p", "", locText(disease.treatment)));
        if (Array.isArray(cp.treatment?.steps) && cp.treatment.steps.length) {
          const ul = el("ul");
          cp.treatment.steps.forEach(step => {
            (step.interventions || []).forEach(intv => {
              if (intv.intervention) ul.appendChild(el("li", "", locText(intv.intervention)));
            });
          });
          if (ul.childElementCount) sec.appendChild(ul);
        }
        if (Array.isArray(cp.management?.firstLine) && cp.management.firstLine.length) {
          sec.appendChild(el("h3", "", t("firstLineLabel")));
          const ul = el("ul");
          cp.management.firstLine.forEach(item => ul.appendChild(el("li", "", locText(item))));
          sec.appendChild(ul);
        }
        if (Array.isArray(cp.management?.alternatives) && cp.management.alternatives.length) {
          sec.appendChild(el("h3", "", t("alternativesLabel")));
          const ul = el("ul");
          cp.management.alternatives.forEach(item => ul.appendChild(el("li", "", locText(item))));
          sec.appendChild(ul);
        }
      });
    }

    // 11. Follow-up
    if (model.sections.includes("followup")) {
      addSection("followup", t("followup"), sec => {
        if (disease.followup) sec.appendChild(el("p", "", locText(disease.followup)));
        if (cp.followUp?.text) sec.appendChild(el("p", "", locText(cp.followUp.text)));
        const hasProtocol = (win.DOCUTIS_FOLLOW_UP_DATA?.protocols || []).some(p => p.diseaseId === disease.id);
        if (hasProtocol) {
          const a = el("a", "acf-btn is-accent", t("openFollowUp"));
          a.href = `?nachsorge=${encodeURIComponent(disease.id)}#nachsorgeModule`;
          a.appendChild(glyph("arrow"));
          sec.appendChild(a);
        }
      });
    }

    // 12. Diagnostic pitfalls & warning signs
    if (model.sections.includes("pitfalls")) {
      addSection("pitfalls", t("pitfalls"), sec => {
        sec.appendChild(el("h3", "", t("redFlagsLabel")));
        const ul = el("ul");
        cp.redFlags.forEach(flag => ul.appendChild(el("li", "", locText(flag))));
        sec.appendChild(ul);
      });
    }

    // 13. Related cases
    if (model.sections.includes("relatedCases")) {
      addSection("relatedCases", `${t("relatedCases")} (${model.relatedCases.length})`, sec => {
        sec.appendChild(el("div", "aca-callout", t("atlasBlindNote")));
        const grid = el("div", "aca-card-grid");
        model.relatedCases.slice(0, 12).forEach(c => {
          const card = el("article", "aca-mini-card");
          card.appendChild(el("strong", "", locText(c.title || c.id)));
          const mods = [...new Set((c.images || []).map(i => i.type))].map(m => m === "dermoscopy" ? t("dermoscopyImg") : t("photo")).join(" · ");
          if (mods) card.appendChild(el("small", "", `${mods} · ${c.id}`));
          const btn = el("button", "acf-btn", t("openCase"));
          btn.type = "button";
          btn.appendChild(glyph("arrow"));
          btn.addEventListener("click", () => {
            continuity.openFocusCase(c.id, {
              fromAtlas: true,
              preserveOriginFrom: session.originCaseId || ""
            });
          });
          card.appendChild(btn);
          grid.appendChild(card);
        });
        sec.appendChild(grid);
      });
    }

    // 14. Related patterns
    if (model.sections.includes("relatedPatterns")) {
      addSection("relatedPatterns", t("relatedPatterns"), sec => {
        sec.appendChild(el("div", "aca-callout", t("patternCaution")));
        const list = el("div", "acf-link-list");
        model.patterns.forEach(pat => {
          const label = langCode() === "de" && pat.displayNameDe ? pat.displayNameDe : locText(pat.displayName || pat.id);
          const btn = el("button", "acf-jump-btn");
          btn.type = "button";
          btn.append(el("span", "", label), glyph("arrow"));
          btn.addEventListener("click", () => openPatternDetail(pat, model));
          list.appendChild(btn);
        });
        sec.appendChild(list);
      });
    }

    // 15. Guidelines, references and clinical review status
    addSection("references", t("references"), sec => {
      const statusBox = el("div", "aca-callout");
      statusBox.appendChild(el("strong", "", isReviewed ? t("reviewReviewed") : t("reviewPending")));
      if (disease.clinicalReview?.reviewedAt) {
        statusBox.appendChild(document.createTextNode(` · ${disease.clinicalReview.reviewerSpecialty || ""} (${disease.clinicalReview.reviewedAt})`));
      }
      sec.appendChild(statusBox);

      if (Array.isArray(disease.references) && disease.references.length) {
        const ol = el("ol");
        disease.references.forEach(ref => {
          const li = el("li");
          const a = el("a", "", ref.title || ref.url);
          a.href = ref.url;
          a.target = "_blank";
          a.rel = "noopener noreferrer";
          li.appendChild(a);
          const metaParts = [ref.organization, ref.year, ref.version, ref.metadataCheckedAt ? `${t("metadataChecked")}: ${ref.metadataCheckedAt}` : ""].filter(Boolean);
          if (metaParts.length) {
            li.appendChild(document.createElement("br"));
            li.appendChild(el("small", "", metaParts.join(" · ")));
          }
          ol.appendChild(li);
        });
        sec.appendChild(ol);
      }
      sec.appendChild(el("p", "", t("disclaimer")));
    });

    layout.append(toc, prose);
    wrap.appendChild(layout);
    host.replaceChildren(wrap);
  }

  function mount() {
    if (mounted) {
      render();
      return;
    }
    mounted = true;
    const langSelect = document.getElementById("docutisLanguage");
    if (langSelect) langSelect.addEventListener("change", () => {
      if (!document.getElementById("atlasModule")?.hidden) render();
    });
    win.addEventListener("docutis:locale-ready", () => {
      if (!document.getElementById("atlasModule")?.hidden) render();
    });
    win.addEventListener("docutis:atlas-open", e => render(e.detail?.diseaseId));
    win.addEventListener("popstate", () => {
      if (!document.getElementById("atlasModule")?.hidden) render();
    });
    render();
  }

  if (typeof document !== "undefined") {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount);
    else mount();
  }

  return Object.freeze({
    FLAGSHIP_IDS,
    CASE_LINK_MAP,
    mount,
    render,
    buildAtlasModel,
    localizedGalleryCaption,
    localizedAlternativeName,
    auditFlagshipCoverage
  });
});
