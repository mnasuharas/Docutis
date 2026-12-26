/* Interactive Dermoscopy Atlas — integrates all 45 canonical patterns from pattern-data.js
   with search, role/modality filtering (strictly separating diagnostic structures, descriptive morphology,
   contextual features, and frame artifacts), reusable pattern detail pages, case-linked examples
   via shared image-viewer.js, and full Disease -> Pattern -> Example -> Case -> Session continuity. */
(function (root, factory) {
  "use strict";
  const api = factory(root);
  if (typeof module === "object" && module && module.exports) module.exports = api;
  if (root) root.DOCUTIS_DERM_ATLAS = api;
})(typeof window !== "undefined" ? window : (typeof globalThis !== "undefined" ? globalThis : null), function (win) {
  "use strict";

  const ROLE_META = Object.freeze({
    diagnostic_structure: {
      en: "Diagnostic structure",
      tr: "Tanısal yapı",
      de: "Diagnostische Struktur"
    },
    descriptive_morphology: {
      en: "Descriptive morphology / colour",
      tr: "Tanımlayıcı morfoloji / renk",
      de: "Deskriptive Morphologie / Farbe"
    },
    contextual_feature: {
      en: "Observation limit / context",
      tr: "Gözlem sınırı / bağlam",
      de: "Beobachtungsgrenze / Kontext"
    },
    image_artifact_or_annotation: {
      en: "Frame artifact / non-lesion cue",
      tr: "Kare artefaktı / lezyon dışı öğe",
      de: "Bildartefakt / Nicht-Läsions-Merkmal"
    }
  });

  const MODALITY_META = Object.freeze({
    dermoscopic: { en: "Dermoscopy", tr: "Dermoskopi", de: "Dermatoskopie" },
    clinical: { en: "Clinical", tr: "Klinik", de: "Klinisch" },
    both: { en: "Clinical + Dermoscopy", tr: "Klinik + Dermoskopi", de: "Klinisch + Dermatoskopie" },
    none: { en: "Context / Artifact", tr: "Bağlam / Artefakt", de: "Kontext / Artefakt" }
  });

  const WORDS = {
    eyebrow: ["Docutis Academy · Interactive Dermoscopy Atlas", "Docutis Academy · İnteraktif Dermoskopi Atlası", "Docutis Academy · Interaktiver Dermatoskopie-Atlas"],
    title: ["Dermoscopic & Clinical Pattern Library", "Dermoskopik ve Klinik Patern Kütüphanesi", "Dermatoskopische & Klinische Musterbibliothek"],
    intro: [
      "Search and filter all 45 canonical patterns by modality and structural role. Diagnostic structures, descriptive morphology, observation limits, and frame artifacts are kept explicitly separate.",
      "45 kanonik paterni modalite ve yapısal role göre arayın ve filtreleyin. Tanısal yapılar, tanımlayıcı morfoloji, gözlem sınırları ve kare artefaktları açıkça ayrılır.",
      "Durchsuchen und filtern Sie alle 45 kanonischen Muster nach Modalität und Rolle. Diagnostische Strukturen, deskriptive Morphologie, Grenzen und Artefakte bleiben klar getrennt."
    ],
    searchPlaceholder: ["Search patterns, synonyms, mimics, diagnoses…", "Patern, eş anlamlı, taklitçi veya tanı ara…", "Muster, Synonyme, Imitatoren oder Diagnosen suchen…"],
    allRoles: ["All roles", "Tüm roller", "Alle Rollen"],
    allModalities: ["All modalities", "Tüm modaliteler", "Alle Modalitäten"],
    resultsCount: ["patterns shown", "patern gösteriliyor", "Muster angezeigt"],
    backToLibrary: ["All 45 patterns", "Tüm 45 patern", "Alle 45 Muster"],
    returnSession: ["Return to original Focus session", "Orijinal Focus oturumuna dön", "Zur ursprünglichen Focus-Sitzung zurück"],
    synonyms: ["Synonyms & international terms", "Eş anlamlılar ve uluslararası terimler", "Synonyme & internationale Begriffe"],
    definition: ["Definition", "Tanım", "Definition"],
    lookFor: ["What to look for", "Nelere dikkat edilmeli", "Worauf zu achten ist"],
    morphologyClues: ["Morphology & colour characteristics", "Morfoloji ve renk özellikleri", "Morphologie- & Farbmerkmale"],
    contexts: ["Anatomical & clinical contexts", "Anatomik ve klinik bağlamlar", "Anatomische & klinische Kontexte"],
    associations: ["Associated diagnoses", "İlişkili tanılar", "Assoziierte Diagnosen"],
    malignant: ["Malignant contexts", "Malign bağlamlar", "Maligne Kontexte"],
    benign: ["Benign contexts", "Benign bağlamlar", "Benigne Kontexte"],
    mimics: ["Mimics", "Taklitçiler", "Imitatoren"],
    traps: ["Diagnostic traps", "Tanısal tuzaklar", "Diagnostische Fallstricke"],
    limitations: ["Diagnostic limitations & non-specificity", "Tanısal sınırlar ve özgüllük uyarısı", "Diagnostische Grenzen & Unspezifität"],
    doesNotProve: ["Does not prove on its own", "Tek başına kanıtlamaz", "Beweist allein nicht"],
    usualRole: ["Usual interpretive role", "Genel yorumlama rolü", "Übliche diagnostische Rolle"],
    verifiedExamples: ["Images linked to case observations", "Vaka gözlemleriyle ilişkili görüntüler", "Bilder zu dokumentierten Fallbeobachtungen"],
    relatedCases: ["Related cases", "İlgili vakalar", "Verwandte Fälle"],
    openCase: ["Practise case in Focus", "Vakayı Focus’ta çalış", "Fall in Focus üben"],
    openAtlas: ["Read in Atlas", "Atlas’ta incele", "Im Atlas nachlesen"],
    reviewRequired: ["Clinician review required", "Hekim incelemesi gerekli", "Ärztliche Prüfung ausstehend"],
    reviewed: ["Clinician reviewed", "Hekim tarafından incelendi", "Ärztlich geprüft"],
    relatedPatterns: ["Related patterns", "İlgili paternler", "Verwandte Muster"],
    noExamples: ["No directly linked case image is registered for this pattern yet.", "Bu patern için doğrudan bağlı örnek görsel henüz kayıtlı değildir.", "Für dieses Muster ist noch kein direkt verknüpftes Beispielbild hinterlegt."],
    exampleNote: [
      "These examples use explicit case observations. Their interpretation awaits clinician review. A single finding cannot establish a diagnosis.",
      "Örnekler vaka kayıtlarındaki gözlemlere dayanıyor. Yorumlar hekim incelemesi bekliyor. Tek bir bulgu tanı koydurmaz.",
      "Die Beispiele beruhen auf dokumentierten Fallbeobachtungen. Die ärztliche Prüfung steht aus. Ein Einzelbefund sichert keine Diagnose."
    ]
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
      const trVal = win.DOCUTIS_LOCALE.translate(text);
      if (trVal) return trVal;
    }
    return text;
  }

  function patternTitle(p) {
    const code = langCode();
    if (code === "de" && p.displayNameDe) return p.displayNameDe;
    return locText(p.displayName || p.id);
  }

  function el(tag, cls, text) {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text != null && text !== "") node.textContent = text;
    return node;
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

  function filterPatterns(patterns, query, role, modality) {
    const q = String(query || "").trim().toLowerCase();
    return (patterns || []).filter(p => {
      if (role && role !== "all" && p.educationalRole !== role) return false;
      if (modality && modality !== "all" && p.modality !== modality) return false;
      if (!q) return true;
      const hay = [
        p.id, p.displayName, p.displayNameDe, p.internationalTerm,
        ...(p.aliases || []), p.definition,
        ...(p.malignantAssociations || []), ...(p.benignAssociations || []),
        ...(p.mimics || [])
      ].filter(Boolean).join(" ").toLowerCase();
      return hay.includes(q);
    });
  }

  // Canonical IDs and local case-pattern IDs are different namespaces.
  // A disease association, an uncertain feature or an absent feature is never an example.
  function linkedImage(pattern, record, registry = win.DOCUTIS_PATTERNS) {
    if (!registry || !record || !["diagnostic_structure", "descriptive_morphology"].includes(pattern?.educationalRole)) return null;
    const observations = (record.patterns || []).filter(item =>
      (registry.links || []).some(link => link.canonicalId === pattern.id && link.casePatternId === item.id));
    if (observations.some(item => item.certainty !== "clearly_visible")) return null;
    const dermToken = (record.dermoscopicFeatures || []).some(item => registry.dermoscopicTokenLinks?.[item.token] === pattern.id);
    if (!observations.length && !dermToken) return null;
    const images = (record.images || []).filter(image => {
      if (dermToken && image.type !== "dermoscopy") return false;
      if (pattern.modality === "both") return ["clinical", "dermoscopy"].includes(image.type);
      if (pattern.modality === "dermoscopic") return image.type === "dermoscopy";
      return pattern.modality === "clinical" && image.type === "clinical";
    });
    return images.length === 1 ? images[0] : null;
  }

  function findCasesForPattern(pattern, indexCases, registry = win.DOCUTIS_PATTERNS) {
    return Array.from(indexCases || []).filter(c => linkedImage(pattern, c, registry));
  }

  let activePatternId = "";
  let searchQuery = "";
  let roleFilter = "all";
  let modalityFilter = "all";
  let activeViewers = [];
  let renderToken = 0;
  let mounted = false;

  function clearViewers() {
    activeViewers.forEach(v => v.dispose?.());
    activeViewers = [];
  }

  function openPattern(patternId) {
    activePatternId = patternId || "";
    if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      if (activePatternId) url.searchParams.set("pattern", activePatternId);
      else url.searchParams.delete("pattern");
      url.hash = "#dermoscopyAtlasModule";
      if (window.history?.pushState) window.history.pushState(window.history.state, "", url.href);
      else window.location.hash = "#dermoscopyAtlasModule";
      window.dispatchEvent(new HashChangeEvent("hashchange"));
      render();
    }
  }

  async function renderDetail(host, pattern, allPatterns, indexCases) {
    const token = ++renderToken;
    const lang = langCode();
    const continuity = win.DOCUTIS_CONTINUITY;
    const session = continuity?.readSession?.() || {};
    const diseases = win.DOCUTIS_DATA?.diseases || [];
    const title = patternTitle(pattern);

    document.title = `Docutis Academy · ${title}`;
    clearViewers();

    const wrap = el("div", "ac-atlas acd-root");
    wrap.dataset.noTranslate = "";

    if (session.originCaseId) {
      const banner = el("div", "acf-return-banner");
      banner.appendChild(el("strong", "", t("returnSession")));
      const retBtn = el("button", "acf-btn is-accent", t("returnSession"));
      retBtn.type = "button";
      retBtn.addEventListener("click", () => continuity.returnToOrigin());
      banner.appendChild(retBtn);
      wrap.appendChild(banner);
    }

    const backBar = el("div", "aca-hero-actions");
    backBar.style.marginBottom = "16px";
    const backBtn = el("button", "acf-btn", `← ${t("backToLibrary")}`);
    backBtn.type = "button";
    backBtn.addEventListener("click", () => openPattern(""));
    backBar.appendChild(backBtn);
    wrap.appendChild(backBar);

    const header = el("header", "acc-header");
    header.appendChild(el("p", "aca-eyebrow", t("eyebrow")));
    header.appendChild(el("h2", "aca-title", title));
    const badges = el("div", "aca-badges");
    const roleLabel = ROLE_META[pattern.educationalRole]?.[lang] || pattern.educationalRole;
    const modLabel = MODALITY_META[pattern.modality]?.[lang] || pattern.modality;
    badges.append(
      el("span", "acf-badge is-accent", roleLabel),
      el("span", "acf-badge", modLabel),
      el("span", "acf-badge is-warn", pattern.reviewStatus === "clinician reviewed" ? t("reviewed") : t("reviewRequired"))
    );
    header.appendChild(badges);

    const synParts = [pattern.internationalTerm, pattern.displayNameDe, ...(pattern.aliases || [])].filter(Boolean);
    if (synParts.length) {
      const sp = el("p", "acc-side-sub");
      sp.append(el("strong", "", t("synonyms") + ": "), document.createTextNode([...new Set(synParts)].join(" · ")));
      header.appendChild(sp);
    }
    wrap.appendChild(header);

    // Main 2-column detail grid
    const grid = el("div", "acc-grid");

    // Left: Definition, Look for, Morphology clues, Contexts, Associations, Limitations
    const infoCol = el("div");
    if (pattern.definition) {
      const card = el("article", "acf-framework-card");
      card.append(el("h3", "", t("definition")), el("p", "", locText(pattern.definition)));
      infoCol.appendChild(card);
    }
    if (pattern.lookFor?.length) {
      const card = el("article", "acf-framework-card");
      card.appendChild(el("h3", "", t("lookFor")));
      const ul = el("ul");
      [].concat(pattern.lookFor).forEach(item => ul.appendChild(el("li", "", locText(item))));
      card.appendChild(ul);
      infoCol.appendChild(card);
    }
    if (Array.isArray(pattern.morphologyClues) && pattern.morphologyClues.length) {
      const card = el("article", "acf-framework-card");
      card.appendChild(el("h3", "", t("morphologyClues")));
      const ul = el("ul");
      pattern.morphologyClues.forEach(item => ul.appendChild(el("li", "", locText(item))));
      card.appendChild(ul);
      infoCol.appendChild(card);
    }
    if (Array.isArray(pattern.commonContexts) && pattern.commonContexts.length) {
      const card = el("article", "acf-framework-card");
      card.appendChild(el("h3", "", t("contexts")));
      card.appendChild(el("p", "", pattern.commonContexts.map(locText).join(" · ")));
      infoCol.appendChild(card);
    }

    // Malignant & Benign Associations with direct links to Atlas where disease exists
    const mal = Array.isArray(pattern.malignantAssociations) ? pattern.malignantAssociations : [];
    const ben = Array.isArray(pattern.benignAssociations) ? pattern.benignAssociations : [];
    if (mal.length || ben.length) {
      const card = el("article", "acf-framework-card");
      card.appendChild(el("h3", "", t("associations")));
      const renderAssocGroup = (label, list) => {
        if (!list.length) return;
        card.appendChild(el("strong", "", label));
        const linkList = el("div", "acf-link-list");
        list.forEach(name => {
          const match = diseases.find(d => d.name.toLowerCase() === String(name).toLowerCase() || (d.id === "cutaneous-melanoma" && /melanoma/i.test(name)));
          if (match) {
            const b = el("button", "acf-jump-btn");
            b.type = "button";
            b.append(el("span", "", `${locText(name)} — ${t("openAtlas")}`));
            b.addEventListener("click", () => continuity?.openAtlas?.(match.id, "overview"));
            linkList.appendChild(b);
          } else {
            linkList.appendChild(el("div", "aca-callout", locText(name)));
          }
        });
        card.appendChild(linkList);
      };
      renderAssocGroup(t("malignant"), mal);
      renderAssocGroup(t("benign"), ben);
      infoCol.appendChild(card);
    }

    // Limitations, mimics, traps
    const limCard = el("article", "acf-framework-card");
    limCard.appendChild(el("h3", "", t("limitations")));
    if (pattern.doesNotProve) {
      const c = el("div", "aca-callout is-caution");
      c.append(el("strong", "", t("doesNotProve") + ": "), document.createTextNode([].concat(pattern.doesNotProve).map(locText).join(" ")));
      limCard.appendChild(c);
    }
    if (pattern.limitsOfClaim) limCard.appendChild(el("p", "", locText(pattern.limitsOfClaim)));
    if (pattern.usualRole) {
      const p = el("p");
      p.append(el("strong", "", t("usualRole") + ": "), document.createTextNode(locText(pattern.usualRole)));
      limCard.appendChild(p);
    }
    if (Array.isArray(pattern.mimics) && pattern.mimics.length) {
      const p = el("p");
      p.append(el("strong", "", t("mimics") + ": "), document.createTextNode(pattern.mimics.map(locText).join(" · ")));
      limCard.appendChild(p);
    }
    if (Array.isArray(pattern.traps) && pattern.traps.length) {
      limCard.appendChild(el("strong", "", t("traps")));
      const ul = el("ul");
      pattern.traps.forEach(item => ul.appendChild(el("li", "", locText(item))));
      limCard.appendChild(ul);
    }
    infoCol.appendChild(limCard);

    // Right: Images linked to case observations + Related cases + Related patterns
    const mediaCol = el("div");
    const examplesCard = el("article", "acf-framework-card");
    examplesCard.appendChild(el("h3", "", t("verifiedExamples")));
    examplesCard.appendChild(el("div", "aca-callout", t("exampleNote")));

    const linkedCases = findCasesForPattern(pattern, indexCases);
    let mountedExample = false;
    if (linkedCases.length && win.DOCUTIS_LOAD_CASE_RECORD) {
      for (const candidate of linkedCases.slice(0, 2)) {
        try {
          const full = await win.DOCUTIS_LOAD_CASE_RECORD(candidate.id);
          if (token !== renderToken) return;
          const img = linkedImage(pattern, full);
          if (img && win.DOCUTIS_VIEWER?.create) {
            const v = win.DOCUTIS_VIEWER.create({
              id: img.id || img.src,
              src: img.src,
              type: img.type || "dermoscopy",
              alt: img.alt,
              annotations: img.annotations || full.annotations
            }, { disclosed: true, eager: true });
            activeViewers.push(v);
            examplesCard.appendChild(v);
            if (win.DOCUTIS_VIEWER.imageCredit) examplesCard.appendChild(win.DOCUTIS_VIEWER.imageCredit(img));
            win.DOCUTIS_HISTORY?.observe(v.querySelector("img"),full.id,"pattern",false);
            const capRow = el("div", "aca-hero-actions");
            capRow.style.margin = "8px 0 14px";
            const openBtn = el("button", "acf-btn is-primary", `${t("openCase")} (${full.id})`);
            openBtn.type = "button";
            openBtn.addEventListener("click", () => {
              continuity?.openFocusCase?.(full.id, {
                fromAtlas: true,
                preserveOriginFrom: session.originCaseId || session.currentCaseId || ""
              });
            });
            capRow.appendChild(openBtn);
            examplesCard.appendChild(capRow);
            mountedExample = true;
          }
        } catch (_) { /* continue */ }
      }
    }
    if (!mountedExample) {
      examplesCard.appendChild(el("p", "", t("noExamples")));
    }
    mediaCol.appendChild(examplesCard);

    if (linkedCases.length) {
      const rcCard = el("article", "acf-framework-card");
      rcCard.appendChild(el("h3", "", `${t("relatedCases")} (${linkedCases.length})`));
      const list = el("div", "acf-link-list");
      linkedCases.forEach(c => {
        const b = el("button", "acf-jump-btn");
        b.type = "button";
        b.appendChild(el("span", "", `${locText(c.title || c.id)} · ${c.id}`));
        b.addEventListener("click", () => {
          continuity?.openFocusCase?.(c.id, {
            fromAtlas: true,
            preserveOriginFrom: session.originCaseId || session.currentCaseId || ""
          });
        });
        list.appendChild(b);
      });
      rcCard.appendChild(list);
      mediaCol.appendChild(rcCard);
    }

    if (Array.isArray(pattern.relatedPatternIds) && pattern.relatedPatternIds.length) {
      const rpCard = el("article", "acf-framework-card");
      rpCard.appendChild(el("h3", "", t("relatedPatterns")));
      const list = el("div", "acf-link-list");
      pattern.relatedPatternIds.forEach(rid => {
        const rp = allPatterns.find(x => x.id === rid);
        if (!rp) return;
        const b = el("button", "acf-jump-btn");
        b.type = "button";
        b.appendChild(el("span", "", patternTitle(rp)));
        b.addEventListener("click", () => openPattern(rp.id));
        list.appendChild(b);
      });
      if (list.childElementCount) {
        rpCard.appendChild(list);
        mediaCol.appendChild(rpCard);
      }
    }

    grid.append(infoCol, mediaCol);
    wrap.appendChild(grid);
    host.replaceChildren(wrap);
  }

  function render() {
    const host = document.getElementById("dermoscopyAtlasApp");
    if (!host) return;
    ensureModuleStyles();
    const patterns = win.DOCUTIS_PATTERNS?.patterns || [];
    const indexCases = (win.DOCUTIS_CASE_INDEX || win.DOCUTIS_CASES)?.cases || [];
    const urlPat = new URL(win.location.href).searchParams.get("pattern");
    if (urlPat && patterns.some(p => p.id === urlPat)) activePatternId = urlPat;

    if (activePatternId) {
      const target = patterns.find(p => p.id === activePatternId);
      if (target) {
        renderDetail(host, target, patterns, indexCases);
        return;
      }
      activePatternId = "";
    }

    const lang = langCode();
    document.title = `Docutis Academy · ${t("title")}`;
    clearViewers();

    const wrap = el("div", "ac-atlas acd-root");
    wrap.dataset.noTranslate = "";

    const header = el("header", "acc-header");
    header.appendChild(el("p", "aca-eyebrow", t("eyebrow")));
    header.appendChild(el("h2", "aca-title", t("title")));
    header.appendChild(el("p", "aca-lead", t("intro")));
    wrap.appendChild(header);

    // Search & Role / Modality filters
    const filterBar = el("div", "acd-filter-bar");
    const searchInput = el("input", "acd-search");
    searchInput.type = "search";
    searchInput.value = searchQuery;
    searchInput.placeholder = t("searchPlaceholder");
    searchInput.setAttribute("aria-label", t("searchPlaceholder"));

    const roleSelect = el("select", "acf-select");
    roleSelect.setAttribute("aria-label", t("allRoles"));
    const roleOpts = [["all", t("allRoles")], ...Object.entries(ROLE_META).map(([k, v]) => [k, v[lang] || v.en])];
    for (const [val, lbl] of roleOpts) {
      const opt = el("option", "", lbl);
      opt.value = val;
      if (roleFilter === val) opt.selected = true;
      roleSelect.appendChild(opt);
    }

    const modSelect = el("select", "acf-select");
    modSelect.setAttribute("aria-label", t("allModalities"));
    const modOpts = [["all", t("allModalities")], ...Object.entries(MODALITY_META).map(([k, v]) => [k, v[lang] || v.en])];
    for (const [val, lbl] of modOpts) {
      const opt = el("option", "", lbl);
      opt.value = val;
      if (modalityFilter === val) opt.selected = true;
      modSelect.appendChild(opt);
    }

    filterBar.append(searchInput, roleSelect, modSelect);
    wrap.appendChild(filterBar);

    const statusLine = el("p", "acc-side-sub");
    const cardsGrid = el("div", "aca-card-grid");

    function paintCards() {
      const list = filterPatterns(patterns, searchQuery, roleFilter, modalityFilter);
      statusLine.textContent = `${list.length} / ${patterns.length} ${t("resultsCount")}`;
      cardsGrid.replaceChildren();
      for (const p of list) {
        const card = el("article", "aca-mini-card acd-card");
        const topBadges = el("div", "aca-badges");
        topBadges.style.marginBottom = "4px";
        topBadges.append(
          el("span", "acf-badge is-accent", ROLE_META[p.educationalRole]?.[lang] || p.educationalRole),
          el("span", "acf-badge", MODALITY_META[p.modality]?.[lang] || p.modality)
        );
        card.append(topBadges, el("strong", "", patternTitle(p)));
        if (p.definition) {
          const def = el("small", "", locText(p.definition).slice(0, 150) + (p.definition.length > 150 ? "…" : ""));
          card.appendChild(def);
        }
        const openBtn = el("button", "acf-btn", `${patternTitle(p)} →`);
        openBtn.type = "button";
        openBtn.addEventListener("click", () => openPattern(p.id));
        card.appendChild(openBtn);
        cardsGrid.appendChild(card);
      }
    }

    searchInput.addEventListener("input", () => {
      searchQuery = searchInput.value;
      paintCards();
    });
    roleSelect.addEventListener("change", () => {
      roleFilter = roleSelect.value;
      paintCards();
    });
    modSelect.addEventListener("change", () => {
      modalityFilter = modSelect.value;
      paintCards();
    });

    paintCards();
    wrap.append(statusLine, cardsGrid);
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
      if (!document.getElementById("dermoscopyAtlasModule")?.hidden) render();
    });
    win.addEventListener("docutis:locale-ready", () => {
      if (!document.getElementById("dermoscopyAtlasModule")?.hidden) render();
    });
    win.addEventListener("popstate", () => {
      if (!document.getElementById("dermoscopyAtlasModule")?.hidden) render();
    });
    render();
  }

  if (typeof document !== "undefined") {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount);
    else mount();
  }

  return Object.freeze({
    ROLE_META,
    MODALITY_META,
    filterPatterns,
    findCasesForPattern,
    linkedImage,
    openPattern,
    render,
    mount
  });
});
