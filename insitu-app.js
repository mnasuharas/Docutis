/* In Situ Hunter: clue cards, facial lentigo maligna clues, a spaced-repetition quiz and a bedside decision card.
   The text loads the first time the screen opens. The image list, per-image notes and quiz engine load only when the quiz opens,
   so the home page stays light. Per-image descriptions come from insitu-notes.js and are educational drafts pending physician review. */
(function () {
  "use strict";
  const root = document.getElementById("inSituApp");
  if (!root) return;
  const STAMP = "general-practice-20261225";
  const BASE_SCRIPTS = ["insitu-data.js", "insitu-clue-media.js"];
  const QUIZ_SCRIPTS = ["insitu-images.js", "insitu-notes.js", "insitu-engine.js", "insitu-study.js"];
  const STUDY_UI_SCRIPTS = ["insitu-study-ui.js"];
  const STUDY_VIEWS = ["weak", "daily", "exam", "backup"];
  const PARTS = ["clues", "face", "quiz", "card"];
  const lang = () => {
    const value = document.documentElement.lang;
    return value === "tr" || value === "de" ? value : "en";
  };
  const german = en => {
    if (lang() !== "de" || typeof en !== "string") return en;
    const trimmed = en.trim();
    const translated = window.DOCUTIS_LOCALE?.translate(en) || window.DOCUTIS_LOCALE?.translate(trimmed);
    return translated ? en.replace(trimmed, () => translated.trim()) : en;
  };
  const pick = pair => {
    if (!pair || typeof pair !== "object") return pair || "";
    if (lang() === "tr") return pair.tr || pair.en || "";
    if (lang() === "de") return pair.de || german(pair.en || "");
    return pair.en || "";
  };
  const say = (en, tr) => lang() === "tr" ? tr : german(en);
  const say3 = (en, tr, de) => lang() === "tr" ? tr : (lang() === "de" ? de : en);
  window.addEventListener("docutis:locale-ready", () => { if (data) render(); });

  let data, images, engine, byId, notes, study;
  let state, studyState;
  const view = { part: "clues", quizView: "practice", current: null, answered: null, session: null, forced: null, loading: false, failed: false,
    quizLoading: false, quizFailed: false, queue: null, studyLoading: false, studyFailed: false, region: "all", mode: "all", confidence: null, observationsScroll: 0, settingsOpen: false, compareOpen: false, compareIndex: 0, refocus: null };

  function add(parent, tag, text, className, attributes) {
    const node = document.createElement(tag);
    if (text != null && text !== "") node.textContent = text;
    if (className) node.className = className;
    if (attributes) Object.entries(attributes).forEach(([key, value]) => node.setAttribute(key, value));
    if (parent) parent.appendChild(node);
    return node;
  }
  function button(parent, text, action, className) {
    const node = add(parent, "button", text, className || "insitu-button", { type: "button" });
    node.addEventListener("click", action);
    return node;
  }
  function link(parent, text, href, title) {
    const node = add(parent, "a", text, null, { href, target: "_blank", rel: "noopener noreferrer" });
    if (title) node.title = title;
    return node;
  }
  function storage() { try { return window.localStorage; } catch (error) { return null; } }

  function hasSavedProgress() {
    const store = storage();
    if (!store) return false;
    try {
      const raw = store.getItem("docutis-insitu-v1");
      if (!raw) return false;
      const parsed = JSON.parse(raw);
      return Boolean(parsed && ((parsed.log && parsed.log.length > 0) || (parsed.items && Object.keys(parsed.items).length > 0)));
    } catch (error) { return false; }
  }

  function svgIcon(name, className) {
    if (typeof document.createElementNS !== "function") return null;
    const ns = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(ns, "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("class", className || "insitu-icon");
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("focusable", "false");
    const paths = {
      clues: [
        ["path", { d: "M12 4.5a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z" }],
        ["path", { d: "M7.5 8.5c0-1.4 1.8-2.5 4.5-2.5s4.5 1.1 4.5 2.5l.8 4.8a1.5 1.5 0 0 1-1.5 1.7H15v6.5M9 15H8.2a1.5 1.5 0 0 1-1.5-1.7l.8-4.8" }],
        ["path", { d: "M9 15v6.5" }],
        ["circle", { cx: "13.2", cy: "10.6", r: "1.2" }]
      ],
      face: [
        ["path", { d: "M12 3.5c-4.1 0-6.8 3.1-6.8 7.5 0 4.6 2.8 9 6.8 9s6.8-4.4 6.8-9c0-4.4-2.7-7.5-6.8-7.5Z" }],
        ["path", { d: "M9.2 10.6h.01M14.8 10.6h.01" }],
        ["path", { d: "M12 10.8v2.7h1" }],
        ["path", { d: "M9.8 16.2c.7.6 1.4.8 2.2.8s1.5-.2 2.2-.8" }]
      ],
      quiz: [
        ["rect", { x: "3", y: "5", width: "8", height: "10", rx: "2" }],
        ["rect", { x: "13", y: "5", width: "8", height: "10", rx: "2" }],
        ["circle", { cx: "7", cy: "10", r: "1.8" }],
        ["circle", { cx: "17", cy: "10", r: "1.8" }],
        ["path", { d: "M8 19h8" }]
      ],
      card: [
        ["rect", { x: "5", y: "4", width: "14", height: "17", rx: "2" }],
        ["path", { d: "M9 4V3a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v1" }],
        ["path", { d: "M8.5 10h7M8.5 13.8h5M8.5 17.2h3.5" }]
      ],
      info: [
        ["circle", { cx: "12", cy: "12", r: "9" }],
        ["path", { d: "M12 11v5" }],
        ["path", { d: "M12 8h.01" }]
      ],
      arrow: [
        ["path", { d: "M5 12h14" }],
        ["path", { d: "m13 6 6 6-6 6" }]
      ]
    };
    (paths[name] || []).forEach(([tag, attrs]) => {
      const el = document.createElementNS(ns, tag);
      Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
      svg.appendChild(el);
    });
    return svg;
  }

  const PART_META = {
    clues: {
      title: { en: "Trunk & Extremities", tr: "Gövde ve Ekstremiteler", de: "Rumpf & Extremitäten" },
      desc: { en: "8 dermoscopic clues", tr: "8 dermoskopik ipucu", de: "8 dermatoskopische Hinweise" }
    },
    face: {
      title: { en: "Face & Lentigo Maligna", tr: "Yüz ve Lentigo Maligna", de: "Gesicht & Lentigo maligna" },
      desc: { en: "6 facial clues & inverse approach", tr: "6 yüz ipucu ve ters yaklaşım", de: "6 Gesichtshinweise & Invers-Ansatz" }
    },
    quiz: {
      title: { en: "Mimics & Cases", tr: "Benzer Lezyonlar", de: "Ähnliche Läsionen" },
      desc: { en: "Case training, compare & exam", tr: "Vaka pratiği, karşılaştırma ve sınav", de: "Falltraining, Vergleich & Prüfung" }
    },
    card: {
      title: { en: "Clinical Decision Card", tr: "Klinik Karar Kartı", de: "Klinische Entscheidungskarte" },
      desc: { en: "Bedside algorithm & print view", tr: "Muayene algoritması ve çıktı", de: "Sprechstunden-Algorithmus" }
    }
  };

  function loadScripts(names) {
    return names.reduce((chain, name) => chain.then(() => new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = name + "?v=" + STAMP;
      script.onload = resolve;
      script.onerror = () => reject(new Error(name));
      document.head.appendChild(script);
    })), Promise.resolve());
  }

  function shortCite(source) {
    if (source.type === "web") return source.journal;
    const names = source.authors.split(", ");
    return names[0].split(" ")[0] + (names.length > 1 ? " et al." : "") + " " + source.year;
  }
  function fullCitation(parent, source) {
    const li = add(parent, "li");
    li.id = "insitu-src-" + source.id;
    const volume = source.volume ? ";" + source.volume + (source.issue ? "(" + source.issue + ")" : "") + (source.pages ? ":" + source.pages : "") : "";
    const text = source.type === "web"
      ? source.authors + (source.year ? " (" + source.year + ")" : "") + ". " + source.title + ". " + source.journal + ". " + say("Accessed ", "Erişim: ") + source.accessed + ". "
      : source.authors + ". " + source.title + ". " + source.journal + ". " + source.year + volume + ". ";
    add(li, "span", text);
    if (source.doiUrl) { link(li, "doi:" + source.doi, source.doiUrl); add(li, "span", " · "); }
    if (source.pmid) link(li, "PubMed " + source.pmid, source.url);
    else if (!source.doiUrl) link(li, source.url, source.url);
    if (source.note) add(li, "span", " " + (source.note && typeof source.note === "object" ? pick(source.note) : source.note), "insitu-muted");
  }
  function chips(parent, keys) {
    const row = add(parent, "p", null, "insitu-sources");
    add(row, "span", say("Sources: ", "Kaynaklar: "), "insitu-muted");
    keys.forEach((key, index) => {
      const source = data.sources[key];
      if (index) add(row, "span", " · ", "insitu-muted");
      link(row, shortCite(source), source.doiUrl || source.url, source.title);
    });
  }
  function sourceList(parent, keys) {
    const details = add(parent, "details", null, "insitu-source-list");
    add(details, "summary", pick(data.ui.sourcesHeading) + " (" + keys.length + ")");
    const list = add(details, "ol");
    keys.forEach(key => fullCitation(list, data.sources[key]));
    return details;
  }
  function usedSources(blocks) {
    const keys = [];
    blocks.forEach(block => (block.sources || []).forEach(key => { if (!keys.includes(key)) keys.push(key); }));
    return keys;
  }

  function clueMarkersSvg(markers, className) {
    if (!markers || !markers.length || typeof document.createElementNS !== "function") return null;
    const ns = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(ns, "svg");
    svg.setAttribute("viewBox", "0 0 100 100");
    svg.setAttribute("preserveAspectRatio", "none");
    svg.setAttribute("class", className);
    svg.setAttribute("aria-hidden", "true");
    markers.forEach(m => {
      if (m.type === "circle") {
        const c = document.createElementNS(ns, "circle");
        c.setAttribute("cx", String(m.cx));
        c.setAttribute("cy", String(m.cy));
        c.setAttribute("r", String(m.r || 14));
        svg.appendChild(c);
      }
    });
    return svg;
  }

  function openClueZoom(imageRec, item, opener) {
    const zoomImg = {
      id: pick(imageRec.diagnosisLabel),
      file: imageRec.file,
      width: imageRec.width,
      height: imageRec.height,
      markers: item.markers || null,
      caption: pick(item.caption)
    };
    if (engine) {
      openZoom(zoomImg, false, opener);
      return;
    }
    loadScripts(["insitu-engine.js"]).then(() => {
      engine = window.DOCUTIS_INSITU_ENGINE;
      openZoom(zoomImg, false, opener);
    });
  }

  function clueGallery(card, clue, section) {
    const media = window.DOCUTIS_INSITU_CLUE_MEDIA;
    const bucket = media && media[section || "clues"];
    const entry = bucket && bucket[clue.id];
    if (!entry) return;
    const wrap = add(card, "div", null, "insitu-clue-media");
    add(wrap, "h5", say3("Visual examples", "Görsel örnekler", "Bildbeispiele"));
    if (entry.note) add(wrap, "p", pick(entry.note), "insitu-clue-note");
    const items = entry.items || [];
    if (!items.length && !entry.compare) return;

    const roleLabels = {
      contrast: say3("Contrast", "Karşılaştırma", "Kontrast"),
      overview: say3("Overview", "Genel görünüm", "Übersicht"),
      sequential: say3("Follow-up", "Takip", "Verlauf"),
      clinical: say3("Clinical", "Klinik", "Klinisch")
    };
    const uniqueImages = [];
    const seenIds = new Set();

    function renderThumb(targetGrid, item, badgeText, badgeExtraClass) {
      const rec = media.images[item.imageId];
      if (!rec) return;
      if (!seenIds.has(rec.id)) {
        seenIds.add(rec.id);
        uniqueImages.push(rec);
      }
      const isWide = item.role === "sequential" || (rec.width / rec.height > 1.8);
      const fig = add(targetGrid, "figure", null, "insitu-clue-figure" + (isWide ? " insitu-clue-figure-wide" : ""));
      const thumbBtn = add(fig, "button", null, "insitu-clue-thumb-btn", {
        type: "button",
        "aria-label": say3("Enlarge: ", "Büyüt: ", "Vergrößern: ") + pick(rec.diagnosisLabel)
      });
      const box = add(thumbBtn, "span", null, "insitu-clue-thumb-box" + (isWide ? " insitu-clue-thumb-wide" : ""));
      add(box, "img", null, "insitu-clue-thumb-img", {
        src: rec.file,
        alt: pick(item.caption),
        loading: "lazy",
        width: String(rec.width),
        height: String(rec.height)
      });
      if (!isWide && item.markers && item.markers.length) {
        const svg = clueMarkersSvg(item.markers, "insitu-clue-overlay");
        if (svg) box.appendChild(svg);
      }
      const label = badgeText || (item.role && roleLabels[item.role]);
      if (label) {
        add(box, "span", label, "insitu-clue-badge" + (badgeExtraClass ? " " + badgeExtraClass : ""));
      }
      add(box, "span", "⤢", "insitu-clue-zoom-pill", { "aria-hidden": "true" });
      thumbBtn.addEventListener("click", () => openClueZoom(rec, item, thumbBtn));
      add(fig, "figcaption", pick(item.caption), "insitu-clue-caption");
    }

    if (items.length) {
      const grid = add(wrap, "div", null, "insitu-clue-gallery");
      items.forEach(item => renderThumb(grid, item));
    }

    if (entry.compare && entry.compare.mimic && entry.compare.lm) {
      add(wrap, "h5", say3("Compare with lentigo maligna", "Lentigo maligna ile karşılaştır", "Vergleich mit Lentigo maligna"));
      const cmpGrid = add(wrap, "div", null, "insitu-compare-row");
      renderThumb(cmpGrid, entry.compare.mimic, say3("Mimic", "Taklitçi", "Imitator"));
      renderThumb(cmpGrid, entry.compare.lm, say3("Lentigo maligna", "Lentigo maligna", "Lentigo maligna"), "insitu-clue-badge-lm");
    }

    if (uniqueImages.length) {
      const credits = add(wrap, "details", null, "insitu-source-list insitu-clue-credits");
      add(credits, "summary", say3(
        "Image credits (" + uniqueImages.length + ")",
        "Görsel kaynakları (" + uniqueImages.length + ")",
        "Bildnachweise (" + uniqueImages.length + ")"
      ));
      const list = add(credits, "ol");
      uniqueImages.forEach(rec => {
        const li = add(list, "li");
        add(li, "span", pick(rec.diagnosisLabel) + " — " + rec.attribution + " (");
        link(li, rec.license.name, rec.license.url);
        add(li, "span", ") · ");
        link(li, say3("Source", "Kaynak", "Quelle"), rec.sourceUrl);
      });
    }
  }

  function clueCard(parent, clue, index) {
    const card = add(parent, "article", null, "insitu-card");
    const head = add(card, "h4", null, "insitu-card-title");
    add(head, "span", String(index + 1), "insitu-number", { "aria-hidden": "true" });
    add(head, "span", pick(clue.title));
    add(card, "h5", pick(data.ui.looksHeading));
    add(card, "p", pick(clue.looks));
    add(card, "h5", pick(data.ui.whyHeading));
    add(card, "p", pick(clue.why));
    clueGallery(card, clue);
    chips(card, clue.sources);
  }

  function renderClues(panel) {
    add(panel, "p", pick(data.ui.trunkIntro), "insitu-lead");
    const grid = add(panel, "div", null, "insitu-grid");
    data.trunkClues.forEach((clue, index) => clueCard(grid, clue, index));
    sourceList(panel, usedSources(data.trunkClues));
  }

  function renderFace(panel) {
    add(panel, "p", pick(data.faceIntro), "insitu-lead");
    const grid = add(panel, "div", null, "insitu-grid");
    data.faceClues.forEach((clue, index) => clueCard(grid, clue, index));
    add(panel, "h3", pick(data.inverse.title), "insitu-subtitle");
    add(panel, "p", pick(data.inverse.intro), "insitu-lead");
    chips(panel, data.inverse.sources);
    const mimics = add(panel, "div", null, "insitu-grid");
    data.inverse.mimics.forEach(mimic => {
      const card = add(mimics, "article", null, "insitu-card");
      add(card, "h4", pick(mimic.title), "insitu-card-title");
      add(card, "h5", pick(data.ui.looksHeading));
      add(card, "p", pick(mimic.looks));
      add(card, "h5", pick(data.ui.whyHeading));
      add(card, "p", pick(mimic.why));
      clueGallery(card, mimic, "inverse");
      chips(card, mimic.sources);
    });
    sourceList(panel, usedSources([].concat(data.faceClues, data.inverse.mimics, [data.inverse])));
  }

  function supRefs(parent, keys, orderedKeys, getSourceDetails) {
    if (!keys || !keys.length) return;
    const sup = add(parent, "sup", null, "insitu-sup-refs");
    keys.forEach((key, idx) => {
      const num = orderedKeys.indexOf(key) + 1;
      if (!num) return;
      if (idx) add(sup, "span", ",");
      const a = add(sup, "a", String(num), null, { href: "#insitu-src-" + key });
      a.addEventListener("click", event => {
        const details = getSourceDetails && getSourceDetails();
        if (details) details.open = true;
      });
    });
  }

  function renderCard(panel) {
    const card = data.decisionCard;
    const media = window.DOCUTIS_INSITU_CLUE_MEDIA;
    const flow = media && media.decisionFlow;
    if (!flow) {
      add(panel, "p", pick(card.intro), "insitu-lead");
      add(panel, "p", pick(card.caution), "insitu-callout");
      sourceList(panel, usedSources([].concat(card.steps, card.outcomes)));
      return;
    }

    const orderedKeys = usedSources([].concat(card.steps, card.outcomes));
    let sourceDetailsNode = null;
    const getSourceDetails = () => sourceDetailsNode;

    const topBar = add(panel, "div", null, "insitu-flow-bar");
    add(topBar, "p", pick(flow.intro), "insitu-lead");
    const printWrap = add(topBar, "div", null, "insitu-flow-actions insitu-print-hide");
    button(printWrap, pick(flow.printButton), () => window.print(), "insitu-button insitu-primary");
    add(printWrap, "span", pick(flow.printHint), "insitu-muted");

    const flowEl = add(panel, "div", null, "insitu-flow");

    const entryCard = add(flowEl, "section", null, "insitu-card insitu-flow-entry");
    const entryHead = add(entryCard, "h4", null, "insitu-card-title");
    add(entryHead, "span", flow.entry.step, "insitu-number", { "aria-hidden": "true" });
    add(entryHead, "span", pick(flow.entry.title));
    const entryList = add(entryCard, "ul", null, "insitu-flow-list");
    flow.entry.bullets.forEach(b => {
      const li = add(entryList, "li");
      add(li, "span", pick(b.text));
      supRefs(li, b.sources, orderedKeys, getSourceDetails);
    });
    add(entryCard, "p", pick(flow.entry.splitLabel), "insitu-flow-split-label");

    if (typeof document.createElementNS === "function") {
      const ns = "http://www.w3.org/2000/svg";
      const svg = document.createElementNS(ns, "svg");
      svg.setAttribute("viewBox", "0 0 200 26");
      svg.setAttribute("class", "insitu-flow-fork");
      svg.setAttribute("aria-hidden", "true");
      const path = document.createElementNS(ns, "path");
      path.setAttribute("d", "M100 0 V13 M45 13 H155 M45 13 V25 M155 13 V25");
      svg.appendChild(path);
      flowEl.appendChild(svg);
    }

    const branchGrid = add(flowEl, "div", null, "insitu-flow-branches");
    flow.branches.forEach(branch => {
      const box = add(branchGrid, "section", null, "insitu-card insitu-flow-branch");
      const head = add(box, "div", null, "insitu-flow-branch-head");
      add(head, "h4", pick(branch.badge), "insitu-flow-branch-title");
      const jump = button(head, pick(branch.tabLink), () => setPart(branch.tabTarget), "insitu-flow-jump insitu-print-hide");
      jump.setAttribute("aria-label", pick(branch.badge) + " — " + pick(branch.tabLink));
      const stepsEl = add(box, "ol", null, "insitu-flow-steps");
      branch.steps.forEach(st => {
        const li = add(stepsEl, "li", null, "insitu-flow-step");
        add(li, "h5", pick(st.title));
        const stBody = add(li, "p", pick(st.body));
        supRefs(stBody, st.sources, orderedKeys, getSourceDetails);
      });
    });

    add(flowEl, "h3", pick(flow.outcomesHeading), "insitu-subtitle");
    const outcomes = add(flowEl, "div", null, "insitu-outcomes-grid");
    flow.outcomes.forEach(outcome => {
      const box = add(outcomes, "article", null, "insitu-card insitu-outcome insitu-outcome-" + outcome.tone);
      add(box, "h4", pick(outcome.title), "insitu-card-title");
      const list = add(box, "ul");
      outcome.points.forEach((pt, idx) => {
        const ptLi = add(list, "li", pick(pt));
        if (idx === 0) supRefs(ptLi, outcome.sources, orderedKeys, getSourceDetails);
      });
    });

    if (flow.quickThumbs && flow.quickThumbs.length && media.images) {
      const thumbSection = add(panel, "div", null, "insitu-flow-thumbs insitu-print-hide");
      add(thumbSection, "h5", say3("Quick visual reference", "Hızlı görsel başvuru", "Kurze Bildreferenz"));
      const strip = add(thumbSection, "div", null, "insitu-flow-thumb-strip");
      flow.quickThumbs.forEach(qt => {
        const rec = media.images[qt.imageId];
        if (!rec) return;
        const btn = button(strip, "", () => setPart(qt.tab), "insitu-flow-thumb-link");
        btn.setAttribute("aria-label", pick(qt.label));
        add(btn, "img", null, null, { src: rec.file, alt: pick(qt.label), loading: "lazy", width: String(rec.width), height: String(rec.height) });
        add(btn, "span", pick(qt.label));
      });
    }

    add(panel, "p", pick(card.caution), "insitu-callout");
    sourceDetailsNode = sourceList(panel, orderedKeys);
  }

  // ---- Quiz -------------------------------------------------------------
  const percent = value => new Intl.NumberFormat(lang() === "tr" ? "tr-TR" : "en-GB", { style: "percent", maximumFractionDigits: 0 }).format(value);
  const DERMOSCOPY = { "contact polarized": ["contact polarized", "temaslı polarize"], "contact non-polarized": ["contact non-polarized", "temaslı polarize olmayan"], "non-contact polarized": ["non-contact polarized", "temassız polarize"] };
  function interval(box) {
    const minutes = engine.BOX_MINUTES[box - 1];
    if (minutes < 60) return say("about " + minutes + " minutes", "yaklaşık " + minutes + " dakika");
    const days = Math.round(minutes / 1440);
    return say(days + (days === 1 ? " day" : " days"), days + " gün");
  }
  function context(image) {
    const parts = [pick(image.site)];
    if (image.ageApprox != null) parts.push(say("about " + image.ageApprox + " years", "yaklaşık " + image.ageApprox + " yaş"));
    if (image.sex) parts.push(pick(data.quiz.notes.sexes[image.sex]));
    return parts.join(" · ");
  }
  function persist() {
    const store = storage();
    return store ? engine.save(store, state) : false;
  }
  function pool() { return engine.filterImages(images, state, { region: view.region, mode: view.mode }); }
  function nextCard() {
    view.confidence = null;
    view.step = 1; view.structures = []; view.observationsScroll = 0; view.pattern = ""; view.symmetry = ""; view.clue = ""; view.classification = null; view.decision = null;
    view.compareOpen = false; view.compareIndex = 0;
    if (view.queue) {
      const entry = view.queue.entries[view.queue.index];
      const image = entry && byId.get(entry.id);
      view.current = image ? { image, reason: entry.retry ? "retry" : view.queue.kind } : null;
      if (!image) { view.queue.done = true; view.queue.completed = true; }
    } else if (view.forced) { view.current = { image: view.forced, reason: "retry" }; view.forced = null; }
    else {
      const choices = pool();
      view.current = !choices.length ? null : studyState.prefs.adaptive
        ? study.pickAdaptive(state, choices, Date.now(), view.session, null, images) : engine.pickNext(state, choices, Date.now(), view.session);
    }
    view.answered = null;
  }
  function answer(decision) {
    const { image, reason } = view.current;
    if (view.step !== 3 || !view.classification || !view.decision) return;
    const choice = view.classification;
    decision = view.decision;
    const ok = engine.isCorrect(image, choice);
    state = engine.record(state, image, choice, Date.now(), { retry: reason === "retry", decision, confidence: view.confidence, assessment: "classification", observation: { structures: view.structures, pattern: view.pattern, symmetry: view.symmetry, clue: view.clue } });
    view.session = engine.afterAnswer(view.session, image, ok, reason);
    if (view.queue) {
      const queue = view.queue;
      if (reason !== "retry") {
        queue.results.push({ id: image.id, ok });
        if (!ok) queue.entries.splice(Math.min(queue.entries.length, queue.index + 1 + engine.RETRY_AFTER), 0, { id: image.id, retry: true });
      }
    }
    view.saved = persist();
    view.answered = { choice, ok, decision, confidence: view.confidence };
    window.DOCUTIS_WEAK_SPOT?.record({
      caseId: image.id,
      source: "insitu",
      diagnosis: image.diagnosis && image.diagnosis.en || (image.cls === "in_situ" ? "Melanoma in situ" : "Other diagnoses"),
      category: image.cls === "in_situ" ? "Melanoma in situ" : "Other diagnoses",
      chosen: choice === "in_situ" ? "Melanoma in situ" : "Other diagnoses",
      correct: ok
    });
    render("feedback");
  }

  function provenance(parent, image) {
    const note = add(parent, "p", null, "insitu-provenance");
    link(note, image.id, image.sourceUrl);
    add(note, "span", " · " + say("Histopathology-confirmed", "Histopatolojiyle doğrulanmış") + " · ");
    link(note, image.license.name + (image.license.verified ? "" : "*"), image.license.url);
    add(note, "span", " · " + say("Contributor: ", "Katkı sağlayan: ") + image.attribution + " · ISIC Archive · " + say("Downscaled by Docutis, no other change.", "Docutis tarafından küçültüldü, başka değişiklik yok."));
  }
  function figure(parent, image, hideId, options) {
    const fig = add(parent, "figure", null, "insitu-figure");
    add(fig, "img", null, null, { src: image.file, width: image.width, height: image.height, loading: options && options.lazy ? "lazy" : "eager", decoding: "async",
      alt: hideId ? say("Dermoscopy image to classify", "Sınıflandırılacak dermoskopi görüntüsü") : say("Dermoscopy image ", "Dermoskopi görüntüsü ") + image.id });
    if (!options || options.zoom !== false) {
      const zoom = button(fig, pick(data.quiz.zoom.open), event => openZoom(image, hideId, event.currentTarget), "insitu-button insitu-zoom-open");
      zoom.setAttribute("aria-haspopup", "dialog");
    }
    return fig;
  }
  function difficultyLabel(image) { return pick(data.quiz.difficulty.levels[image.difficulty]); }
  function regionLabel(image) { return pick(data.quiz.filters.regions[image.siteGroup]); }

  // ---- Practice settings ----------------------------------------------------
  function renderSettings(panel) {
    const f = data.quiz.filters;
    const details = add(panel, "details", null, "insitu-settings");
    if (view.settingsOpen) details.open = true;
    details.addEventListener("toggle", () => { view.settingsOpen = details.open; });
    const summary = add(details, "summary");
    add(summary, "span", pick(f.toggle));
    const active = [];
    if (view.region !== "all") active.push(pick(f.regions[view.region]));
    if (view.mode !== "all") active.push(pick(f.modes[view.mode]));
    if (active.length) add(summary, "span", " · " + active.join(" · "), "insitu-muted");
    const row = add(details, "div", null, "insitu-settings-row");
    [["region", f.region, engine.REGIONS, f.regions], ["mode", f.mode, engine.MODES, f.modes]].forEach(([key, label, values, names]) => {
      const field = add(row, "div", null, "insitu-field");
      add(field, "label", pick(label), null, { for: "insitu-" + key });
      const select = add(field, "select", null, null, { id: "insitu-" + key });
      values.forEach(value => { const option = add(select, "option", pick(names[value]), null, { value }); if (view[key] === value) option.selected = true; });
      select.addEventListener("change", () => {
        view[key] = select.value; view.settingsOpen = true; view.forced = null;
        nextCard(); view.refocus = "insitu-" + key; render();
      });
    });
    const smart = add(details, "div", null, "insitu-field insitu-check");
    const box = add(smart, "input", null, null, { type: "checkbox", id: "insitu-adaptive" });
    box.checked = studyState.prefs.adaptive;
    add(smart, "label", say("Smart selection: show my weak spots more often", "Akıllı seçim: zayıf noktalarımı daha sık göster"), null, { for: "insitu-adaptive" });
    box.addEventListener("change", () => {
      studyState.prefs.adaptive = box.checked; study.saveStudy(storage(), studyState);
      view.settingsOpen = true; view.forced = null; nextCard(); view.refocus = "insitu-adaptive"; render();
    });
    add(details, "p", say("Smart selection only changes how the next image is chosen among due and new ones. Nothing else changes, and images stay in random order.", "Akıllı seçim yalnızca zamanı gelen ve yeni görüntüler arasından sıradakinin nasıl seçileceğini değiştirir. Başka bir şey değişmez; görüntüler rastgele sırada gelir."), "insitu-muted");
    add(details, "p", pick(f.count) + ": " + pool().length + " / " + images.length, "insitu-muted");
  }

  function renderQuestion(panel) {
    const { image, reason } = view.current;
    const meta = add(panel, "p", null, "insitu-quiz-meta");
    if (view.queue) add(meta, "span", pick(view.queue.label) + " · " + say("Card ", "Kart ") + Math.min(view.queue.index + 1, view.queue.entries.length) + " / " + view.queue.entries.length);
    else {
      const counts = engine.counts(state, pool(), Date.now());
      add(meta, "span", say("Due ", "Zamanı gelen ") + counts.due + " · " + say("New ", "Yeni ") + counts.new + " · " + say("Card ", "Kart ") + (view.session.asked + 1));
    }
    if (reason === "retry") add(meta, "span", say("Returning: you missed this one", "Geri geldi: bunu kaçırmıştın"), "insitu-chip");
    const stage = add(panel, "div", null, "insitu-stage");
    figure(stage, image, true);
    const side = add(stage, "div", null, "insitu-question");
    const prompt = add(side, "h3", pick(data.quiz.questionPrompt), null, { tabindex: "-1", id: "insitu-question" });
    add(side, "p", say("Context: ", "Bağlam: ") + context(image), "insitu-context");
    add(side, "p", say("Step ", "Adım ") + view.step + " / 3", "insitu-progress");
    function selectField(label, values, field, afterChange) {
      const id = "insitu-" + field;
      add(side, "label", label, "insitu-field-label", { for: id });
      const select = add(side, "select", null, "insitu-select", { id });
      add(select, "option", say("Choose", "Seçin"), null, { value: "" });
      Object.entries(values).forEach(([key, pair]) => add(select, "option", pick(pair), null, { value: key }));
      select.value = view[field];
      select.addEventListener("change", () => { view[field] = select.value; if (afterChange) afterChange(); });
      return select;
    }
    const unavailable = { en: "Cannot assess in this image", tr: "Bu görüntüde değerlendiremiyorum" };
    if (view.step === 1) {
      prompt.textContent = say("1. Which Structures Can You See?", "1. Hangi Yapıları Görüyorsun?");
      add(side, "p", say("Select only visible structures. Describe first, then interpret.", "Yalnızca gördüğün yapıları seç. Önce betimle, sonra yorumla."));
      const fields = add(side, "fieldset", null, "insitu-observations");
      add(fields, "legend", say("Visible structures", "Görülen yapılar"));
      fields.addEventListener("scroll", () => { view.observationsScroll = fields.scrollTop || 0; });
      const options = Object.assign({}, notes.vocabulary.structures, { cannot_assess: unavailable });
      const boxes = {};
      let next;
      Object.entries(options).forEach(([key, pair]) => {
        const label = add(fields, "label", null, "insitu-observation");
        const input = add(label, "input", null, null, { type: "checkbox", value: key });
        boxes[key] = input;
        input.checked = view.structures.includes(key);
        input.addEventListener("change", () => {
          view.observationsScroll = fields.scrollTop || 0;
          view.structures = key === "cannot_assess" ? (input.checked ? [key] : []) : view.structures.filter(value => value !== key && value !== "cannot_assess").concat(input.checked ? [key] : []);
          Object.entries(boxes).forEach(([other, box]) => { box.checked = view.structures.includes(other); });
          if (next) next.disabled = !view.structures.length;
        });
        add(label, "span", pick(pair));
      });
      if (view.observationsScroll) fields.scrollTop = view.observationsScroll;
      const step1Actions = add(side, "div", null, "insitu-step-actions");
      next = button(step1Actions, say("Continue to Pattern", "Paterne Geç"), () => { if (!view.structures.length) return; if (!view.structures.includes(view.clue)) view.clue = ""; view.step = 2; render("question"); }, "insitu-button insitu-primary");
      next.disabled = !view.structures.length;
      return prompt;
    }
    if (view.step === 2) {
      prompt.textContent = say("2. Pattern and Main Clue", "2. Patern ve Belirleyici Bulgu");
      let next;
      const syncStep2 = () => { if (next) next.disabled = !view.pattern || !view.symmetry || !view.clue; };
      selectField(say("Overall pattern", "Genel patern"), Object.assign({}, notes.vocabulary.patterns, { cannot_assess: unavailable }), "pattern", syncStep2);
      selectField(say("Symmetry of colour and structure", "Renk ve yapı simetrisi"), Object.assign({}, notes.vocabulary.symmetry, { cannot_assess: unavailable }), "symmetry", syncStep2);
      const choices = {};
      view.structures.forEach(key => { choices[key] = notes.vocabulary.structures[key] || unavailable; });
      choices.cannot_assess = { en: "No single main clue / cannot assess", tr: "Tek belirleyici bulgu yok / değerlendiremiyorum" };
      selectField(say("Which finding matters most?", "Hangi bulgu en belirleyici?"), choices, "clue", syncStep2);
      const step2Actions = add(side, "div", null, "insitu-step-actions");
      button(step2Actions, say("Back to Structures", "Yapılara Dön"), () => { view.step = 1; render("question"); }, "insitu-button");
      next = button(step2Actions, say("Continue to Assessment", "Değerlendirmeye Geç"), () => { if (!view.pattern || !view.symmetry || !view.clue) return; view.step = 3; render("question"); }, "insitu-button insitu-primary");
      syncStep2();
      return prompt;
    }
    prompt.textContent = say("3. Classification and Management", "3. Tanı Grubu ve Yönetim");
    add(side, "h4", say("Which diagnosis group do you favour?", "Hangi tanı grubunu düşünüyorsun?"));
    const diagnosisRow = add(side, "div", null, "insitu-classifications", { role: "group", "aria-label": say("Diagnosis group", "Tanı grubu") });
    const classificationButtons = {};
    const decisionButtons = {};
    let reveal;
    const syncStep3 = () => { if (reveal) reveal.disabled = !view.classification || !view.decision; };
    [["in_situ", say("Melanoma in situ", "Melanom in situ")], ["benign", say("Other diagnoses (nevi, keratoses, lentigines)", "Diğer tanılar (nevüsler, keratozlar, lentigolar)")]].forEach(([key, label]) => {
      const b = button(diagnosisRow, label, () => {
        view.classification = key;
        Object.entries(classificationButtons).forEach(([other, node]) => node.setAttribute("aria-pressed", String(view.classification === other)));
        syncStep3();
      }, "insitu-button insitu-classification");
      b.dataset.classification = key;
      b.setAttribute("aria-pressed", String(view.classification === key));
      classificationButtons[key] = b;
    });
    const sure = add(side, "div", null, "insitu-confidence", { role: "group", "aria-labelledby": "insitu-confidence-label" });
    add(sure, "span", pick(data.quiz.confidence.prompt), "insitu-confidence-label", { id: "insitu-confidence-label" });
    const toggles = {};
    engine.CONFIDENCE.forEach(level => {
      const on = view.confidence === level;
      toggles[level] = button(sure, pick(data.quiz.confidence[level]), () => {
        view.confidence = view.confidence === level ? null : level;
        engine.CONFIDENCE.forEach(other => { const active = view.confidence === other; toggles[other].setAttribute("aria-pressed", String(active)); toggles[other].classList.toggle("insitu-active", active); });
      }, "insitu-button insitu-toggle" + (on ? " insitu-active" : ""));
      toggles[level].setAttribute("aria-pressed", String(on));
    });
    add(sure, "span", pick(data.quiz.confidence.hint), "insitu-muted insitu-confidence-hint");
    add(side, "h4", pick(data.quiz.questionPrompt));
    const row = add(side, "div", null, "insitu-answers", { role: "group", "aria-label": pick(data.quiz.questionPrompt) });
    engine.DECISIONS.forEach(decision => {
      const b = button(row, pick(data.quiz.decisions[decision]), () => {
        view.decision = decision;
        Object.entries(decisionButtons).forEach(([other, node]) => node.setAttribute("aria-pressed", String(view.decision === other)));
        syncStep3();
      }, "insitu-button insitu-answer insitu-answer-" + decision);
      b.dataset.decision = decision;
      b.setAttribute("aria-pressed", String(view.decision === decision));
      decisionButtons[decision] = b;
    });
    add(side, "p", pick(data.quiz.decisionNote), "insitu-muted insitu-decision-note");
    const step3Actions = add(side, "div", null, "insitu-step-actions");
    button(step3Actions, say("Back to Pattern", "Paterne Dön"), () => { view.step = 2; render("question"); }, "insitu-button");
    reveal = button(step3Actions, say("Save and Reveal", "Kaydet ve Tanıyı Göster"), () => answer(view.decision), "insitu-button insitu-primary");
    reveal.id = "insitu-submit";
    syncStep3();
    return prompt;
  }

  // ---- Per-image notes --------------------------------------------------------
  function noteBlock(parent, image) {
    const q = data.quiz.notes;
    const note = notes.notes[image.id];
    const box = add(parent, "section", null, "insitu-notes", { "aria-labelledby": "insitu-notes-title" });
    add(box, "h4", pick(data.ui.headings.imageNotes), null, { id: "insitu-notes-title" });
    if (!note || note.level !== "detailed") {
      const hint = add(box, "p", null, "insitu-general");
      add(hint, "strong", pick(q.general), "insitu-badge insitu-badge-general");
      add(hint, "span", " " + pick(q.generalText));
      return false;
    }
    const v = notes.vocabulary;
    add(box, "p", pick(data.ui.draft), "insitu-draft-tag");
    const list = add(box, "ul", null, "insitu-facts insitu-note-list");
    if (note.pattern) { const li = add(list, "li"); add(li, "strong", pick(q.pattern) + ": "); add(li, "span", pick(v.patterns[note.pattern])); }
    if (note.structures.length) {
      const li = add(list, "li"); add(li, "strong", pick(q.structures) + ": ");
      const inner = add(li, "ul", null, "insitu-structures");
      note.structures.forEach(key => add(inner, "li", pick(v.structures[key])));
    }
    if (note.symmetry) { const li = add(list, "li"); add(li, "strong", pick(q.symmetry) + ": "); add(li, "span", pick(v.symmetry[note.symmetry])); }
    if (note.caveats.length) { const li = add(list, "li"); add(li, "strong", pick(q.caveats) + ": "); add(li, "span", note.caveats.map(key => pick(v.caveats[key])).join("; ")); }
    const method = add(box, "details", null, "insitu-source-list");
    add(method, "summary", pick(q.methodSummary));
    add(method, "p", pick(notes.method), "insitu-muted");
    add(method, "p", pick(notes.difficultyRule), "insitu-muted");
    return true;
  }
  function metadataLine(parent, image) {
    const q = data.quiz.notes;
    const items = [];
    if (image.dermoscopicType) items.push(pick(q.dermoscopy) + ": " + (DERMOSCOPY[image.dermoscopicType] ? DERMOSCOPY[image.dermoscopicType][lang() === "tr" ? 1 : 0] : image.dermoscopicType));
    if (image.sizeMm != null) items.push(pick(q.size) + ": " + image.sizeMm + " mm");
    if (image.melanocytic != null) items.push(pick(q.melanocytic) + ": " + pick(image.melanocytic ? q.yes : q.no));
    if (items.length) add(parent, "p", pick(q.metadata) + " — " + items.join(" · "), "insitu-muted insitu-metadata");
  }

  // ---- Compare -------------------------------------------------------------------
  function renderCompare(parent, image) {
    const c = data.quiz.compare;
    const partners = (image.compare || []).map(id => byId.get(id)).filter(Boolean);
    if (!partners.length) return;
    const toggle = button(parent, pick(view.compareOpen ? c.close : c.open), () => { view.compareOpen = !view.compareOpen; view.refocus = "insitu-compare-toggle"; render(); }, "insitu-button insitu-compare-toggle");
    toggle.id = "insitu-compare-toggle";
    toggle.setAttribute("aria-expanded", String(view.compareOpen));
    toggle.setAttribute("aria-controls", "insitu-compare");
    if (!view.compareOpen) return;
    const partner = partners[Math.min(view.compareIndex, partners.length - 1)];
    const box = add(parent, "section", null, "insitu-compare", { id: "insitu-compare", "aria-labelledby": "insitu-compare-title" });
    add(box, "h4", pick(data.ui.headings.compare), null, { id: "insitu-compare-title" });
    add(box, "p", pick(c.note), "insitu-muted");
    const grid = add(box, "div", null, "insitu-compare-grid");
    [[image, c.thisImage], [partner, c.otherImage]].forEach(([item, label]) => {
      const cell = add(grid, "figure", null, "insitu-compare-cell");
      add(cell, "p", pick(label), "insitu-compare-badge");
      add(cell, "img", null, null, { src: item.file, width: item.width, height: item.height, loading: "lazy", decoding: "async", alt: label[lang()] + " · " + item.id });
      button(cell, pick(data.quiz.zoom.open), event => openZoom(item, false, event.currentTarget), "insitu-button insitu-compare-zoom");
      const caption = add(cell, "figcaption");
      add(caption, "strong", pick(label));
      add(caption, "span", pick(item.diagnosis), "insitu-compare-diagnosis");
      add(caption, "span", context(item), "insitu-muted");
      const own = notes.notes[item.id];
      if (own && own.level === "detailed" && own.pattern) add(caption, "span", pick(notes.vocabulary.patterns[own.pattern]), "insitu-muted");
      const prov = add(caption, "span", null, "insitu-muted");
      link(prov, item.id, item.sourceUrl);
      add(prov, "span", " · ");
      link(prov, item.license.name + (item.license.verified ? "" : "*"), item.license.url);
      add(prov, "span", " · " + item.attribution);
    });
    const comparison = engine.compareNotes(notes.notes[image.id], notes.notes[partner.id]);
    const list = add(box, "dl", null, "insitu-comparison-notes");
    function comparisonRow(title, keys) {
      add(list, "dt", title);
      add(list, "dd", keys.length ? keys.map(key => pick(notes.vocabulary.structures[key])).join("; ") : say("No difference documented in the draft; this does not establish absence.", "Taslakta kayıtlı ayrım yok; bu, bulgunun yokluğunu göstermez."));
    }
    if (comparison) {
      comparisonRow(say("Shared Draft Findings", "Taslakta Ortak Bulgular"), comparison.shared);
      comparisonRow(say("Only Listed for This Image", "Yalnızca Bu Görüntünün Taslağında"), comparison.left);
      comparisonRow(say("Only Listed for the Comparison", "Yalnızca Karşı Görüntünün Taslağında"), comparison.right);
    } else add(list, "dd", say("At least one image lacks a detailed description. A specific distinguishing structure cannot be supplied from these drafts.", "Görüntülerden en az birinde ayrıntılı betimleme yok. Bu taslaklardan özgül ayırıcı yapı verilemez."));
    add(box, "p", say("Trap: a shared structure does not establish the same diagnosis. Differences between unreviewed drafts are prompts to inspect the images, not validated diagnostic discriminators. The source histology establishes the labels.", "Tanısal tuzak: ortak yapı aynı tanıyı kanıtlamaz. İncelenmemiş taslaklar arasındaki farklar görüntüleri karşılaştırma ipuçlarıdır; doğrulanmış tanısal ayırıcılar değildir. Tanı etiketleri kaynak histolojisine dayanır."), "insitu-muted");
    if (partners.length > 1) {
      const more = button(box, say("Show another similar case", "Başka bir benzer vaka göster"), () => { view.compareIndex = (view.compareIndex + 1) % partners.length; view.refocus = "insitu-compare-more"; render(); }, "insitu-button");
      more.id = "insitu-compare-more";
    }
  }

  function renderFeedback(panel) {
    const { image } = view.current;
    const { ok, decision, confidence } = view.answered;
    const item = state.items[image.id];
    const box = add(panel, "div", null, "insitu-stage");
    figure(box, image, false);
    const side = add(box, "div", null, "insitu-question");
    const headline = ok ? say("Diagnosis Group: Correct", "Tanı Grubu: Doğru")
      : image.cls === "in_situ" ? say("Missed: this was a melanoma in situ", "Kaçırıldı: bu bir melanoma in situ idi")
      : say("Not melanoma in situ: another diagnosis", "Melanom in situ değil: başka bir tanı");
    add(side, "h3", headline, "insitu-result insitu-result-" + (ok ? "ok" : "miss"), { tabindex: "-1", id: "insitu-result" });
    add(side, "p", pick(data.quiz.yourDecision) + ": " + pick(data.quiz.decisions[decision]) + (confidence ? " · " + pick(data.quiz.confidence.names[confidence]) : ""), "insitu-context");
    add(side, "p", say("Your diagnosis group: ", "Tanı grubu seçimin: ") + (view.answered.choice === "in_situ" ? say("Melanoma in situ", "Melanom in situ") : say("Other diagnoses", "Diğer tanılar")), "insitu-context");
    const management = image.cls === "in_situ"
      ? (decision === "biopsy" ? say("You selected biopsy for a source-confirmed melanoma in situ. This management choice is recorded separately from your diagnosis estimate.", "Kaynakta melanom in situ doğrulanan lezyonda biyopsi seçtin. Yönetim tercihin tanı tahmininden ayrı kaydedildi.") : say("The source diagnosis is melanoma in situ; follow-up or routine review could delay its diagnosis. Review the cited teaching guidance.", "Kaynak tanısı melanom in situ; takip veya rutin kontrol tanıyı geciktirebilir. Kaynaklı eğitim notunu incele."))
      : say("The source gives another diagnosis. Biopsy may still be appropriate for a suspicious or uncertain lesion. Histology alone does not establish that a biopsy was unnecessary, or that follow-up or routine review was sufficient.", "Kaynakta başka bir tanı var. Şüpheli veya belirsiz lezyonda biyopsi yine de uygun olabilir. Histoloji sonucu tek başına biyopsinin gereksiz olduğunu ya da takip veya rutin kontrolün yeterli olduğunu göstermez.");
    add(side, "p", management, "insitu-cost");
    if (image.cls === "in_situ" && decision !== "biopsy") chips(side, data.quiz.cost.sources);
    add(side, "h4", say("Your Observation Before Reveal", "Tanı Öncesi Gözlemin"));
    add(side, "p", view.structures.map(key => key === "cannot_assess" ? say("Cannot assess", "Değerlendiremiyorum") : pick(notes.vocabulary.structures[key])).join("; "));
    add(side, "p", say("Pattern: ", "Patern: ") + (notes.vocabulary.patterns[view.pattern] ? pick(notes.vocabulary.patterns[view.pattern]) : say("Cannot assess", "Değerlendiremiyorum")));
    add(side, "p", say("Main clue: ", "Belirleyici bulgu: ") + (notes.vocabulary.structures[view.clue] ? pick(notes.vocabulary.structures[view.clue]) : say("No single main clue / cannot assess", "Tek belirleyici bulgu yok / değerlendiremiyorum")));
    add(side, "p", say("Compare your observations with the draft description below. Structure choices are not scored because the descriptions await physician review.", "Gözlemini aşağıdaki taslak betimlemeyle karşılaştır. Betimlemeler hekim incelemesi beklediğinden yapı seçimlerine puan verilmez."), "insitu-muted");
    const diagnosis = add(side, "p", null, "insitu-diagnosis");
    add(diagnosis, "span", say("Histopathology diagnosis (ISIC): ", "Histopatoloji tanısı (ISIC): ") + pick(image.diagnosis) + " · " + context(image) + " ");
    add(diagnosis, "span", pick(data.quiz.difficulty.label) + ": " + difficultyLabel(image), "insitu-badge insitu-badge-level-" + image.difficulty);
    metadataLine(side, image);
    const detailed = noteBlock(side, image);
    const guidance = data.feedback[image.cls][image.siteGroup];
    add(side, "h4", pick(data.ui.headings.lookFor));
    add(side, "p", pick(guidance.lookFor));
    chips(side, guidance.sources);
    add(side, "p", pick(detailed ? data.feedback.classLevelNoteDetailed : data.feedback.classLevelNote), "insitu-muted");
    renderCompare(side, image);
    add(side, "p", (ok ? say("Moved up to box ", "Kutuya yükseldi: ") : say("Back to box ", "Kutuya döndü: ")) + item.box + " · " + say("returns in ", "geri gelir: ") + interval(item.box)
      + (view.saved === false ? " · " + say("Progress could not be saved in this browser.", "İlerleme bu tarayıcıda kaydedilemedi.") : ""), "insitu-box");
    provenance(side, image);
    const next = button(side, say("Next Image", "Sonraki Görüntü"), () => { if (view.queue) view.queue.index += 1; nextCard(); render(view.queue && view.queue.done ? "summary" : "question"); }, "insitu-button insitu-primary");
    next.id = "insitu-next";
  }

  // ---- Zoom viewer ------------------------------------------------------------------
  // The picture is only scaled and moved with CSS. The file is never redrawn, filtered or cropped.
  let zoomState = null;
  function closeZoom() {
    if (!zoomState) return;
    const { overlay, opener, onKey, onResize } = zoomState;
    document.removeEventListener("keydown", onKey, true);
    window.removeEventListener("resize", onResize);
    overlay.remove();
    document.body.classList.remove("insitu-zoom-lock");
    if (root.inert !== undefined) root.inert = false;
    zoomState = null;
    if (opener && opener.isConnected) opener.focus();
  }
  function openZoom(image, hideId, opener) {
    if (zoomState) closeZoom();
    const z = data.quiz.zoom;
    const overlay = add(document.body, "div", null, "insitu-zoom", { role: "dialog", "aria-modal": "true", "aria-labelledby": "insitu-zoom-title" });
    const bar = add(overlay, "div", null, "insitu-zoom-bar");
    add(bar, "h3", pick(data.ui.headings.zoom), null, { id: "insitu-zoom-title" });
    const level = add(bar, "output", "×1", "insitu-zoom-level", { "aria-label": pick(z.level) });
    const controls = add(bar, "div", null, "insitu-zoom-controls");
    const frame = add(overlay, "div", null, "insitu-zoom-frame", { tabindex: "0", role: "group", "aria-label": pick(z.title) + ": " + (hideId ? say("Dermoscopy image to classify", "Sınıflandırılacak dermoskopi görüntüsü") : image.id) });
    const stage = add(frame, "div", null, "insitu-zoom-stage");
    const picture = add(stage, "img", null, "insitu-zoom-image", { src: image.file, alt: hideId ? say("Dermoscopy image to classify", "Sınıflandırılacak dermoskopi görüntüsü") : say("Dermoscopy image ", "Dermoskopi görüntüsü ") + image.id, draggable: "false" });
    if (image.markers && image.markers.length) {
      const overlaySvg = clueMarkersSvg(image.markers, "insitu-zoom-overlay");
      if (overlaySvg) stage.appendChild(overlaySvg);
    }
    add(overlay, "p", pick(z.hint), "insitu-zoom-hint");
    const status = add(overlay, "p", null, "insitu-zoom-status insitu-muted", { role: "status" });

    const st = { overlay, opener, view: { scale: 1, x: 0, y: 0 }, content: { width: 1, height: 1 }, frame: { width: 1, height: 1 }, natural: { width: image.width, height: image.height } };
    zoomState = st;
    function layout() {
      const rect = frame.getBoundingClientRect();
      st.frame = { width: Math.max(1, rect.width), height: Math.max(1, rect.height) };
      const fit = Math.min(st.frame.width / st.natural.width, st.frame.height / st.natural.height);
      st.content = { width: st.natural.width * fit, height: st.natural.height * fit };
      stage.style.width = st.content.width + "px";
      stage.style.height = st.content.height + "px";
    }
    function apply(next) {
      st.view = engine.clampView(next, st.content, st.frame);
      stage.style.transform = "translate(" + st.view.x + "px," + st.view.y + "px) scale(" + st.view.scale + ")";
      level.textContent = "×" + (Math.round(st.view.scale * 10) / 10).toString().replace(".", lang() === "tr" ? "," : ".");
    }
    const centre = () => ({ x: st.frame.width / 2, y: st.frame.height / 2 });
    const zoomTo = (scale, at) => { const p = at || centre(); apply(engine.zoomAt(st.view, scale, p.x, p.y, st.content, st.frame)); };
    const local = event => { const rect = frame.getBoundingClientRect(); return { x: event.clientX - rect.left, y: event.clientY - rect.top }; };
    function reset() { apply(engine.initialView(st.content, st.frame)); }
    st.onResize = () => { layout(); apply(st.view); };
    layout(); reset();

    button(controls, "−", () => zoomTo(st.view.scale / 1.5), "insitu-button insitu-zoom-step").setAttribute("aria-label", pick(z.zoomOut));
    button(controls, "+", () => zoomTo(st.view.scale * 1.5), "insitu-button insitu-zoom-step").setAttribute("aria-label", pick(z.zoomIn));
    button(controls, pick(z.reset), reset, "insitu-button");
    const close = button(controls, pick(z.close), closeZoom, "insitu-button insitu-primary");

    const pointers = new Map();
    let pinch = null, lastTap = null, moved = 0;
    frame.addEventListener("pointerdown", event => {
      frame.setPointerCapture && frame.setPointerCapture(event.pointerId);
      pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
      moved = 0;
      if (pointers.size === 2) {
        const [a, b] = [...pointers.values()];
        pinch = { distance: Math.hypot(a.x - b.x, a.y - b.y) || 1, scale: st.view.scale };
      }
    });
    frame.addEventListener("pointermove", event => {
      const previous = pointers.get(event.pointerId);
      if (!previous) return;
      const next = { x: event.clientX, y: event.clientY };
      pointers.set(event.pointerId, next);
      if (pointers.size === 2 && pinch) {
        const [a, b] = [...pointers.values()];
        const rect = frame.getBoundingClientRect();
        zoomTo(pinch.scale * (Math.hypot(a.x - b.x, a.y - b.y) / pinch.distance), { x: (a.x + b.x) / 2 - rect.left, y: (a.y + b.y) / 2 - rect.top });
      } else if (pointers.size === 1) {
        moved += Math.abs(next.x - previous.x) + Math.abs(next.y - previous.y);
        apply(engine.panBy(st.view, next.x - previous.x, next.y - previous.y, st.content, st.frame));
      }
    });
    const release = event => {
      const wasOne = pointers.size === 1;
      pointers.delete(event.pointerId);
      if (pointers.size < 2) pinch = null;
      if (event.type === "pointerup" && wasOne && moved < 8) {
        const now = Date.now(), at = local(event);
        if (lastTap && now - lastTap.time < 320 && Math.hypot(at.x - lastTap.x, at.y - lastTap.y) < 30) {
          zoomTo(st.view.scale > 1.05 ? 1 : 3, at); lastTap = null;
        } else lastTap = { time: now, x: at.x, y: at.y };
      }
    };
    frame.addEventListener("pointerup", release);
    frame.addEventListener("pointercancel", release);
    frame.addEventListener("wheel", event => { event.preventDefault(); zoomTo(st.view.scale * Math.exp(-event.deltaY * 0.0018), local(event)); }, { passive: false });

    if (image.caption) {
      add(overlay, "p", image.caption, "insitu-zoom-note");
    }
    if (image.original && image.original.url) {
      const mb = (image.original.bytes / 1048576).toFixed(1).replace(".", lang() === "tr" ? "," : ".");
      const original = button(overlay, pick(z.original), () => {
        original.disabled = true; status.textContent = pick(z.originalLoading);
        const probe = new Image();
        probe.onload = () => {
          if (zoomState !== st) return;
          st.natural = { width: probe.naturalWidth || st.natural.width, height: probe.naturalHeight || st.natural.height };
          picture.src = probe.src; layout(); apply(st.view); status.textContent = "";
          original.hidden = true; note.hidden = true;
        };
        probe.onerror = () => { if (zoomState !== st) return; status.textContent = pick(z.originalFailed); original.disabled = false; };
        probe.referrerPolicy = "no-referrer";
        probe.src = image.original.url;
      }, "insitu-button insitu-zoom-original");
      const note = add(overlay, "p", pick(z.originalNote) + " " + mb + " MB.", "insitu-muted insitu-zoom-note");
    }

    st.onKey = event => {
      if (event.key === "Escape") { event.preventDefault(); event.stopPropagation(); closeZoom(); return; }
      if (event.key === "Tab") {
        const focusable = [...overlay.querySelectorAll("button:not([disabled]):not([hidden]), [tabindex=\"0\"]")];
        if (!focusable.length) return;
        const first = focusable[0], last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
        else if (!overlay.contains(document.activeElement)) { event.preventDefault(); first.focus(); }
        return;
      }
      if (document.activeElement !== frame) return;
      const step = 40;
      const keys = { "+": () => zoomTo(st.view.scale * 1.5), "=": () => zoomTo(st.view.scale * 1.5), "-": () => zoomTo(st.view.scale / 1.5), "0": reset,
        ArrowLeft: () => apply(engine.panBy(st.view, step, 0, st.content, st.frame)), ArrowRight: () => apply(engine.panBy(st.view, -step, 0, st.content, st.frame)),
        ArrowUp: () => apply(engine.panBy(st.view, 0, step, st.content, st.frame)), ArrowDown: () => apply(engine.panBy(st.view, 0, -step, st.content, st.frame)) };
      if (keys[event.key]) { event.preventDefault(); keys[event.key](); }
    };
    document.addEventListener("keydown", st.onKey, true);
    window.addEventListener("resize", st.onResize);
    document.body.classList.add("insitu-zoom-lock");
    if (root.inert !== undefined) root.inert = true;
    layout(); apply(engine.initialView(st.content, st.frame));
    close.focus();
  }

  // ---- Statistics ---------------------------------------------------------------------
  function statsBlock(parent, label, hits, total, rate, ci, hitWord) {
    const box = add(parent, "div", null, "insitu-stat");
    add(box, "p", label, "insitu-stat-label");
    add(box, "p", total ? percent(rate) : "–", "insitu-stat-value");
    add(box, "p", total
      ? hits + say(" of ", " / ") + total + " " + hitWord + (ci ? " · " + say("95% CI ", "%95 GA ") + percent(ci.low) + "–" + percent(ci.high) : "")
      : say("No answers yet", "Henüz cevap yok"), "insitu-muted");
  }
  function breakdownTable(parent, headingKey, rows, labelOf) {
    const visible = rows.filter(row => row.n >= 3);
    add(parent, "h3", pick(data.ui.headings[headingKey]), "insitu-subtitle");
    if (!visible.length) { add(parent, "p", say("Not enough answers yet.", "Henüz yeterli cevap yok."), "insitu-muted"); return; }
    const tableWrap = add(parent, "div", null, "insitu-table-wrap");
    const table = add(tableWrap, "table", null, "insitu-table");
    const head = add(add(table, "thead"), "tr");
    [say("Group", "Grup"), say("Correct", "Doğru"), say("Rate (95% CI)", "Oran (%95 GA)")].forEach(text => add(head, "th", text, null, { scope: "col" }));
    const body = add(table, "tbody");
    visible.forEach(row => {
      const tr = add(body, "tr");
      add(tr, "th", labelOf(row), null, { scope: "row" });
      add(tr, "td", row.ok + say(" of ", " / ") + row.n);
      add(tr, "td", percent(row.rate) + " (" + percent(row.ci.low) + "–" + percent(row.ci.high) + ")");
    });
  }
  function renderStats(panel) {
    const classified = engine.classificationState(state);
    const s = engine.stats(classified);
    const q = data.quiz.stats;
    add(panel, "p", say("Statistics score explicit diagnosis groups only. Older answers inferred from management remain saved for repetition but are excluded here. Management choices are descriptive, not a clinical appropriateness score.", "İstatistikler yalnızca açık tanı grubu seçimlerini puanlar. Eskiden yönetimden türetilen yanıtlar tekrar için korunur; bu hesaplara alınmaz. Yönetim tercihleri betimleyicidir; klinik uygunluk puanı değildir."), "insitu-callout");
    add(panel, "h3", pick(data.ui.headings.yourStats), null, { tabindex: "-1", id: "insitu-stats-title" });
    const grid = add(panel, "div", null, "insitu-stats");
    statsBlock(grid, say("Sensitivity for in situ", "In situ için duyarlılık"), s.tp, s.tp + s.fn, s.sensitivity, s.sensitivityCI, say("in situ images called in situ", "in situ görüntü in situ olarak işaretlendi"));
    statsBlock(grid, say("Specificity", "Özgüllük"), s.tn, s.tn + s.fp, s.specificity, s.specificityCI, say("other-diagnosis images classified as other", "diğer tanılı görüntü doğru gruplandı"));
    add(panel, "p", say(
      "Figures use every first answer to an image, plus later spaced reviews. Immediate repeats after a miss are left out. With few answers the intervals are wide.",
      "Rakamlar bir görüntüye verilen tüm ilk cevapları ve sonraki aralıklı tekrarları kullanır. Kaçırmadan hemen sonraki tekrarlar dışarıda bırakılır. Az cevapla aralıklar geniştir."), "insitu-muted");
    const facts = add(panel, "ul", null, "insitu-facts");
    add(facts, "li", say("Answers counted: ", "Sayılan cevap: ") + s.answered);
    add(facts, "li", say("Images seen: ", "Görülen görüntü: ") + s.seenImages + " / " + images.length);
    add(facts, "li", say("Secure (box 4 or 5): ", "Pekişmiş (4. veya 5. kutu): ") + s.mastered);
    add(facts, "li", say("Images per box (1 to 5): ", "Kutulara göre görüntü (1–5): ") + s.boxes.join(" · "));

    // Calibration: is "sure" worth more than "not sure"?
    add(panel, "h3", pick(data.ui.headings.calibration), "insitu-subtitle");
    add(panel, "p", pick(q.calibrationIntro), "insitu-muted");
    const cal = s.calibration;
    const calGrid = add(panel, "div", null, "insitu-stats");
    statsBlock(calGrid, pick(q.whenSure), cal.sure.ok, cal.sure.n, cal.sure.rate, cal.sure.ci, say("answers correct", "cevap doğru"));
    statsBlock(calGrid, pick(q.whenUnsure), cal.unsure.ok, cal.unsure.n, cal.unsure.rate, cal.unsure.ci, say("answers correct", "cevap doğru"));
    const insight = cal.sure.n >= 8 && cal.unsure.n >= 8 ? (cal.sure.rate - cal.unsure.rate >= 0.1 ? q.tracks : q.noGap) : q.tooFew;
    add(panel, "p", pick(insight), "insitu-callout");
    const calFacts = add(panel, "ul", null, "insitu-facts");
    add(calFacts, "li", pick(q.overconfident) + ": " + cal.overconfidentMisses);
    add(calFacts, "li", pick(q.unrated) + ": " + cal.unrated);

    // Decisions and what the mistakes cost.
    add(panel, "h3", pick(data.ui.headings.decisions), "insitu-subtitle");
    const decisionsWrap = add(panel, "div", null, "insitu-table-wrap");
    const table = add(decisionsWrap, "table", null, "insitu-table");
    const head = add(add(table, "thead"), "tr");
    add(head, "th", pick(data.quiz.yourDecision), null, { scope: "col" });
    add(head, "th", pick(q.inSituImages), null, { scope: "col" });
    add(head, "th", pick(q.benignImages), null, { scope: "col" });
    const body = add(table, "tbody");
    engine.DECISIONS.forEach(decision => {
      const tr = add(body, "tr");
      add(tr, "th", pick(data.quiz.decisions[decision]), null, { scope: "row" });
      add(tr, "td", String(s.decisions[decision].in_situ));
      add(tr, "td", String(s.decisions[decision].benign));
    });
    add(panel, "h3", pick(data.ui.headings.costs), "insitu-subtitle");
    const costs = add(panel, "ul", null, "insitu-facts");
    add(costs, "li", pick(q.delayedCount) + ": " + s.cost.delayed);
    add(costs, "li", pick(q.unnecessaryCount) + ": " + s.cost.unnecessaryBiopsies);
    add(costs, "li", pick(q.yield) + ": " + (s.cost.biopsyYield == null ? "–" : s.decisions.biopsy.in_situ + say(" of ", " / ") + s.cost.biopsies + " (" + percent(s.cost.biopsyYield) + ")"));
    add(panel, "p", pick(q.yieldNote), "insitu-muted");

    // Where the weak spots are.
    add(panel, "p", pick(q.weakest), "insitu-muted");
    breakdownTable(panel, "byDiagnosis", engine.breakdown(classified, images, "subtype"), row => {
      const names = notes.vocabulary.subtypes[row.key];
      return (names ? pick(names) : row.key) + " · " + (row.cls === "in_situ" ? "in situ" : say("other diagnosis", "diğer tanı"));
    });
    breakdownTable(panel, "byDifficulty", engine.breakdown(classified, images, "difficulty"), row => pick(data.quiz.difficulty.levels[row.key]));
    breakdownTable(panel, "byRegion", engine.breakdown(classified, images, "siteGroup"), row => pick(data.quiz.filters.regions[row.key]));

    add(panel, "h3", pick(data.ui.headings.missedCases), "insitu-subtitle");
    const list = engine.missed(state, images);
    if (!list.length) add(panel, "p", say("No missed cases to review right now.", "Şu anda gözden geçirilecek kaçırılan vaka yok."), "insitu-muted");
    const ul = add(panel, "ul", null, "insitu-missed");
    list.forEach(({ image, item }) => {
      const li = add(ul, "li");
      add(li, "img", null, null, { src: image.file, width: image.width, height: image.height, loading: "lazy", decoding: "async", alt: say("Dermoscopy image ", "Dermoskopi görüntüsü ") + image.id });
      const text = add(li, "div");
      add(text, "strong", pick(image.diagnosis));
      add(text, "p", context(image) + " · " + say("missed ", "kaçırılan: ") + item.missed + "×", "insitu-muted");
      add(text, "p", image.id + " · " + image.license.name, "insitu-muted");
      button(text, say("Practise This Image", "Bu Görüntüyü Çalış"), () => { view.queue = null; view.forced = image; view.quizView = "practice"; view.session = view.session || engine.newSession(); nextCard(); render("question"); });
    });
    const reset = add(panel, "p");
    button(reset, say("Reset Progress", "İlerlemeyi Sıfırla"), () => {
      if (!window.confirm(say("Delete all quiz progress stored in this browser?", "Bu tarayıcıda saklanan tüm sınav ilerlemesi silinsin mi?"))) return;
      const store = storage(); if (store) engine.clear(store);
      state = engine.emptyState(); view.queue = null; view.session = engine.newSession(); view.current = null; view.answered = null; view.quizView = "practice"; render();
    }, "insitu-button insitu-danger");
  }

  function licenseNote() {
    return say("* ISIC lists these images as CC-BY without a version number. Docutis reads this as CC BY 4.0, following ISIC's dataset documentation. This still needs a human check.", "* ISIC bu görüntüleri sürüm numarası olmadan CC-BY olarak listeler. Docutis bunu ISIC'in veri seti belgelerine dayanarak CC BY 4.0 olarak okur. Bunun bir kişi tarafından doğrulanması gerekir.");
  }

  // Localisation is a self-observation exercise, never a scored reference map.
  const pinView = { index: 0, order: null, round: 1, clue: "", point: null, revealed: false };
  function renderLocalization(panel) {
    const cards = study.cluePool(images, notes);
    if (!cards.length) return;
    if (!pinView.order || pinView.order.length !== cards.length) { pinView.order = study.clueOrder(cards, state, Date.now(), null, studyState.prefs.adaptive); pinView.index = 0; pinView.round = 1; }
    const cardById = new Map(cards.map(item => [item.id, item]));
    const image = cardById.get(pinView.order[pinView.index]);
    add(panel, "h3", say("Find the Clue in the Image", "İpucunu Görüntüde Bul"));
    add(panel, "p", say("Choose a visible structure, then mark its location. Compare your observation with draft case notes after revealing. Locations are not graded: no clinician-verified reference regions are available.", "Gördüğün yapıyı seç, ardından görüntüde yerini işaretle. Açtıktan sonra gözlemini taslak vaka notlarıyla karşılaştır. Hekimce doğrulanmış referans bölgeler bulunmadığından konumlara puan verilmez."), "insitu-callout");
    add(panel, "p", say("Case ", "Vaka ") + (pinView.index + 1) + " / " + cards.length + (pinView.round > 1 ? " · " + say("Round ", "Tur ") + pinView.round : ""), null, { role: "status" });
    add(panel, "p", context(image), "insitu-context");
    const field = add(panel, "div", null, "insitu-field");
    add(field, "label", say("Structure you see", "Gördüğün Yapı"), null, { for: "insitu-pin-clue" });
    const select = add(field, "select", null, "insitu-select", { id: "insitu-pin-clue" });
    add(select, "option", say("Choose", "Seçin"), null, { value: "" });
    Object.entries(notes.vocabulary.structures).forEach(([key, pair]) => add(select, "option", pick(pair), null, { value: key }));
    select.value = pinView.clue;
    select.disabled = pinView.revealed;
    select.addEventListener("change", () => { pinView.clue = select.value; view.refocus = "insitu-pin-clue"; render(); });
    const frame = add(panel, "div", null, "insitu-pin-frame");
    const photo = add(frame, "img", null, "insitu-pin-photo", { src: image.file, width: image.width, height: image.height, alt: say("Dermoscopy image; diagnosis hidden", "Dermoskopi görüntüsü; tanı gizli") });
    const marker = add(frame, "span", "+", "insitu-pin-marker", { "aria-hidden": "true" });
    const status = add(panel, "p", "", "insitu-muted", { role: "status", "aria-live": "polite" });
    const reveal = button(panel, say("Reveal Case Notes", "Vaka Notlarını Aç"), () => { if (!pinView.clue || !pinView.point) return; pinView.revealed = true; render(); }, "insitu-button insitu-primary");
    function paint() {
      marker.hidden = !pinView.point;
      if (pinView.point) {
        marker.style.left = (pinView.point.x * 100) + "%";
        marker.style.top = (pinView.point.y * 100) + "%";
      }
      status.textContent = pinView.point ? say("Your mark: ", "İşaretin: ") + Math.round(pinView.point.x * 100) + "% / " + Math.round(pinView.point.y * 100) + "%" : say("No location marked yet.", "Henüz konum işaretlenmedi.");
      reveal.disabled = !pinView.clue || !pinView.point || pinView.revealed;
    }
    function mark(x, y) {
      if (pinView.revealed || !Number.isFinite(x) || !Number.isFinite(y)) return;
      pinView.point = { x: Math.max(0, Math.min(1, x)), y: Math.max(0, Math.min(1, y)) };
      paint();
    }
    photo.addEventListener("click", event => {
      const rect = photo.getBoundingClientRect();
      if (rect.width && rect.height) mark((event.clientX - rect.left) / rect.width, (event.clientY - rect.top) / rect.height);
    });
    const controls = add(panel, "div", null, "insitu-pin-controls");
    add(controls, "p", say("Keyboard alternative: select a position in the image grid.", "Klavye alternatifi: görüntü ızgarasından bir konum seç."));
    const row = add(controls, "div", null, "insitu-pin-grid", { role: "group", "aria-label": say("Image position", "Görüntüdeki Konum") });
    const names = [say("Top left", "Sol Üst"), say("Top centre", "Üst Orta"), say("Top right", "Sağ Üst"), say("Middle left", "Sol Orta"), say("Centre", "Merkez"), say("Middle right", "Sağ Orta"), say("Bottom left", "Sol Alt"), say("Bottom centre", "Alt Orta"), say("Bottom right", "Sağ Alt")];
    names.forEach((name, i) => { const b = button(row, name, () => mark(((i % 3) + 0.5) / 3, (Math.floor(i / 3) + 0.5) / 3), "insitu-button"); b.disabled = pinView.revealed; });
    button(controls, say("Clear Mark", "İşareti Temizle"), () => { if (!pinView.revealed) { pinView.point = null; paint(); } }, "insitu-button").disabled = pinView.revealed;
    paint();
    if (pinView.revealed) {
      add(panel, "p", say("Your structure: ", "Seçtiğin Yapı: ") + pick(notes.vocabulary.structures[pinView.clue]));
      add(panel, "h4", pick(image.diagnosis));
      provenance(panel, image);
      noteBlock(panel, image);
      add(panel, "p", say("The cross marks your observation, not an expert reference. A structure in the draft notes does not confirm your marked location. No location score is saved.", "Çarpı, senin gözlemini gösterir; uzman referansı değildir. Bir yapının taslak notlarda bulunması işaretlediğin konumu doğrulamaz. Konum puanı kaydedilmez."), "insitu-callout");
      renderCompare(panel, image);
      if (!image.license.verified) add(panel, "p", licenseNote(), "insitu-muted");
    }
    add(panel, "p", say("Images come in random order from every case with a detailed draft description (" + cards.length + "). Nothing on this screen is scored.", "Görüntüler, ayrıntılı taslak betimlemesi olan tüm vakalardan (" + cards.length + ") rastgele sırayla gelir. Bu ekrandaki hiçbir şey puanlanmaz."), "insitu-muted");
    button(panel, say("Next Image", "Sonraki Görüntü"), () => {
      pinView.index += 1;
      if (pinView.index >= pinView.order.length) { pinView.order = study.clueOrder(cards, state, Date.now(), null, studyState.prefs.adaptive); pinView.index = 0; pinView.round += 1; }
      pinView.clue = ""; pinView.point = null; pinView.revealed = false; view.compareId = null; view.refocus = "insitu-pin-clue"; render(); }, "insitu-button");
  }

  function selectQuizView(id) {
    if (view.queue) { view.queue = null; view.current = null; view.answered = null; view.session = engine.newSession(); }
    view.quizView = id;
    setUrl(STUDY_VIEWS.includes(id) ? id : "quiz");
    render(id === "stats" ? "stats" : STUDY_VIEWS.includes(id) ? "study" : undefined);
  }
  // A short fixed list of images worked through like normal practice (boxes update, a miss returns once).
  function startQueue(kind, label, entries, tab) {
    view.queue = { kind, tab: tab || "weak", label, entries, index: 0, results: [], done: false };
    view.quizView = "practice"; view.forced = null; view.session = engine.newSession(); view.answered = null;
    nextCard();
    render(view.queue.done ? "summary" : "question");
  }
  function renderQueueSummary(panel) {
    const queue = view.queue;
    const total = queue.results.length, right = queue.results.filter(result => result.ok).length;
    if (queue.kind === "daily" && queue.completed && !queue.recorded) {
      queue.recorded = true;
      studyState.daily = { date: study.dayKey(Date.now()), size: total, done: true, correct: right, total };
      study.saveStudy(storage(), studyState);
    }
    add(panel, "h3", pick(queue.label) + " · " + say("Finished", "Tamamlandı"), null, { tabindex: "-1", id: "insitu-queue-summary" });
    add(panel, "p", total ? say("First tries correct: " + right + " of " + total + " (" + percent(right / total) + ").", "İlk denemede doğru: " + total + " görüntüden " + right + " (" + percent(right / total) + ").") : say("No images were answered in this session.", "Bu oturumda hiçbir görüntü cevaplanmadı."), "insitu-callout", { role: "status" });
    add(panel, "p", say("Missed images returned once in the same session. Your review boxes were updated like in normal practice.", "Kaçırılan görüntüler aynı oturumda bir kez geri geldi. Tekrar kutuların normal çalışmadaki gibi güncellendi."), "insitu-muted");
    if (queue.kind === "daily") {
    }
    const row = add(panel, "div", null, "insitu-row");
    button(row, queue.tab === "daily" ? say("Back to Daily Review", "Günlük Tekrara Dön") : queue.tab === "exam" ? say("Back to Exam Mode", "Sınav Moduna Dön") : say("Back to My Weak Spots", "Zayıf Noktalarıma Dön"), () => selectQuizView(queue.tab), "insitu-button insitu-primary");
    button(row, say("Keep Practising", "Çalışmaya Devam Et"), () => selectQuizView("practice"), "insitu-button");
  }
  // After an import: read everything again from storage and start from a clean session.
  function reload() {
    const store = storage();
    state = store ? engine.load(store, images) : engine.emptyState();
    studyState = study.loadStudy(store);
    view.queue = null; view.current = null; view.answered = null; view.forced = null; view.session = engine.newSession();
    pinView.order = null;
  }
  function studyApi() {
    return { add, button, link, say, pick, percent, data, images, notes, engine, study, byId, view, storage, startQueue, render,
      getState: () => state, setState: next => { state = next; view.saved = persist(); }, figure, getStudy: () => studyState, saveStudy: () => study.saveStudy(storage(), studyState), reload };
  }
  function renderStudyView(panel) {
    if (view.studyFailed) {
      const failure = add(panel, "div", null, "insitu-status", { role: "status" });
      add(failure, "p", say("This view could not load.", "Bu görünüm yüklenemedi."));
      button(failure, say("Retry", "Tekrar dene"), () => { view.studyFailed = false; render(); });
      return;
    }
    if (!window.DOCUTIS_INSITU_STUDY_UI) {
      add(panel, "p", say("Loading…", "Yükleniyor…"), "insitu-status", { role: "status" });
      if (!view.studyLoading) {
        view.studyLoading = true;
        loadScripts(STUDY_UI_SCRIPTS).then(() => { view.studyLoading = false; render("study"); }, () => { view.studyLoading = false; view.studyFailed = true; render(); });
      }
      return;
    }
    window.DOCUTIS_INSITU_STUDY_UI.render(panel, studyApi(), view.quizView);
  }

  function renderQuiz(panel) {
    if (view.quizFailed) {
      const failure = add(panel, "div", null, "insitu-status", { role: "status" });
      add(failure, "p", say("The quiz could not load.", "Sınav yüklenemedi."));
      button(failure, say("Retry", "Tekrar dene"), () => { view.quizFailed = false; render(); });
      return;
    }
    if (!engine) { add(panel, "p", say("Loading the quiz…", "Sınav yükleniyor…"), "insitu-status", { role: "status" }); loadQuiz(); return; }
    if (view.quizView === "practice" && (!view.session || view.session.asked === 0) && !view.answered) add(panel, "p", pick(data.quiz.intro), "insitu-lead");
    const bar = add(panel, "div", null, "insitu-subnav", { role: "group", "aria-label": say("Study views", "Çalışma görünümleri") });
    const active = view.queue ? view.queue.tab : view.quizView;
    [["practice", say("Practice", "Çalışma")], ["daily", say("Daily Review", "Günlük Tekrar")], ["exam", say("Exam Mode", "Sınav Modu")], ["localization", say("Find the Clue", "İpucunu Görüntüde Bul")], ["weak", say("My Weak Spots", "Zayıf Noktalarım")], ["stats", say("Statistics", "İstatistik")], ["backup", say("Backup", "Yedek")]].forEach(([id, label]) => {
      const b = button(bar, label, () => selectQuizView(id), "insitu-button" + (active === id ? " insitu-active" : ""));
      b.setAttribute("aria-pressed", String(active === id));
    });
    if (view.quizView === "localization") { renderLocalization(panel); return; }
    if (view.quizView === "stats") { renderStats(panel); return; }
    if (STUDY_VIEWS.includes(view.quizView)) { renderStudyView(panel); return; }
    if (!view.session) view.session = engine.newSession();
    if (!view.current) nextCard();
    if (view.queue && view.queue.done) { renderQueueSummary(panel); return; }
    if (view.queue) {
      const queueBar = add(panel, "div", null, "insitu-queue-bar");
      add(queueBar, "p", pick(view.queue.label), "insitu-queue-title");
      button(queueBar, say("End Session", "Oturumu Bitir"), () => { view.queue.done = true; view.current = null; view.answered = null; render("summary"); }, "insitu-button");
    } else if (!view.answered) renderSettings(panel);
    if (!view.current) {
      add(panel, "p", pick(view.mode === "missed" ? data.quiz.filters.emptyMissed : data.quiz.filters.empty), "insitu-callout", { role: "status" });
    } else if (view.answered) renderFeedback(panel); else renderQuestion(panel);
    add(panel, "p", pick(data.quiz.boxNote), "insitu-muted");
    const sources = add(panel, "p", null, "insitu-sources");
    add(sources, "span", say("Images: ", "Görüntüler: "), "insitu-muted");
    link(sources, "ISIC Archive", data.sources.isic.url, data.sources.isic.title);
    add(sources, "span", say(" · CC-0 and CC-BY only · ", " · yalnızca CC-0 ve CC-BY · "), "insitu-muted");
    link(sources, say("Attribution table", "Atıf tablosu"), "assets/media/insitu/ATTRIBUTION.md");
    add(sources, "span", " · " + images.length + say(" images", " görüntü"), "insitu-muted");
    add(panel, "p", licenseNote(), "insitu-muted");
  }

  // ---- Frame ------------------------------------------------------------
  function setUrl(part) {
    try {
      const url = new URL(window.location.href);
      url.searchParams.set("insitu", part);
      if (window.history && window.history.replaceState) window.history.replaceState(window.history.state, "", url.href);
    } catch (error) { /* Keep the current address. */ }
  }
  function partFromUrl() {
    try {
      const value = new URL(window.location.href).searchParams.get("insitu");
      if (STUDY_VIEWS.includes(value)) return "quiz";
      return PARTS.includes(value) ? value : null;
    } catch (error) { return null; }
  }

  function quizViewFromUrl() {
    try {
      const value = new URL(window.location.href).searchParams.get("insitu");
      return STUDY_VIEWS.includes(value) ? value : null;
    } catch (error) { return null; }
  }

  function renderVisualPreview(parent) {
    const media = window.DOCUTIS_INSITU_CLUE_MEDIA;
    if (!media || !media.images) return;
    const leftRec = media.images["case-33-derm"];
    const rightRec = media.images["case-34-derm"];
    if (!leftRec || !rightRec) return;

    const preview = add(parent, "aside", null, "insitu-preview", {
      "aria-label": say3("Dermoscopic comparison preview", "Dermoskopik karşılaştırma önizlemesi", "Dermatoskopische Vergleichsvorschau")
    });
    const grid = add(preview, "div", null, "insitu-preview-pair");
    [
      { rec: leftRec, tag: say3("Melanoma in situ", "Melanoma in situ", "Melanoma in situ"), tone: "insitu-preview-tag-mis" },
      { rec: rightRec, tag: say3("Contrast lesion", "Benzer lezyon", "Vergleichsläsion"), tone: "insitu-preview-tag-benign" }
    ].forEach(({ rec, tag, tone }) => {
      const fig = add(grid, "figure", null, "insitu-preview-item");
      const btn = add(fig, "button", null, "insitu-preview-btn", {
        type: "button",
        "aria-label": say3("Enlarge: ", "Büyüt: ", "Vergrößern: ") + pick(rec.diagnosisLabel)
      });
      add(btn, "img", null, "insitu-preview-img", {
        src: rec.file,
        alt: pick(rec.diagnosisLabel),
        loading: "lazy",
        decoding: "async",
        width: String(rec.width),
        height: String(rec.height)
      });
      add(btn, "span", tag, "insitu-preview-tag " + tone);
      btn.addEventListener("click", () => openClueZoom(rec, { caption: rec.diagnosisLabel }, btn));
    });
    const credit = add(preview, "p", null, "insitu-preview-credit");
    add(credit, "span", say3("Dermoscopic comparison · ", "Dermoskopik karşılaştırma · ", "Dermatoskopischer Vergleich · "));
    add(credit, "span", leftRec.attribution.replace(/,\s*Figure\s+\S+/i, "") + " (");
    link(credit, leftRec.license.name, leftRec.license.url);
    add(credit, "span", ")");
  }

  function renderInfoFooter(parent) {
    const info = add(parent, "aside", null, "insitu-info-foot", { "aria-labelledby": "insitu-info-heading" });
    const head = add(info, "div", null, "insitu-info-head");
    const icon = svgIcon("info", "insitu-info-icon");
    if (icon) head.appendChild(icon);
    add(head, "h3", say3("Educational and Content Information", "Eğitim ve içerik bilgisi", "Ausbildungs- und Inhaltshinweis"), "insitu-info-title", { id: "insitu-info-heading" });
    add(info, "p", pick(data.ui.disclaimer), "insitu-disclaimer-foot");
    if (data.reviewStatus === "clinician review required" || !data.clinicalReview) {
      const draft = add(info, "p", null, "insitu-draft-foot");
      add(draft, "strong", pick(data.ui.draft));
      add(draft, "span", " " + pick(data.ui.draftDetail));
    }
  }

  function render(focusTarget) {
    root.replaceChildren();
    if (view.failed) {
      const failure = add(root, "div", null, "insitu-status", { role: "status" });
      add(failure, "p", say("In Situ Hunter could not load.", "In Situ Avcısı yüklenemedi."));
      button(failure, say("Retry", "Tekrar dene"), () => { view.failed = false; view.loading = false; start(); });
      return;
    }
    if (!data) { add(root, "p", say("Loading In Situ Hunter…", "In Situ Avcısı yükleniyor…"), "insitu-status", { role: "status" }); return; }

    const showHeroExtras = view.part !== "quiz";
    const header = add(root, "header", null, "insitu-header" + (showHeroExtras ? " insitu-header-with-preview" : ""));
    const heroCopy = add(header, "div", null, "insitu-hero-copy");
    add(heroCopy, "h2", pick(data.ui.moduleTitle), "insitu-title", { tabindex: "-1", id: "insitu-title" });
    add(heroCopy, "p", say3(
      "Learn dermoscopic clues for melanoma in situ, compare look-alike lesions, and practise with cases.",
      "Melanoma in situ için dermoskopik ipuçlarını öğren, benzer lezyonları karşılaştır ve vakalarla pratik yap.",
      "Lerne dermatoskopische Hinweise auf ein Melanoma in situ, vergleiche ähnliche Läsionen und übe an Fällen."
    ), "insitu-lead");

    if (showHeroExtras) {
      const actions = add(heroCopy, "div", null, "insitu-hero-actions");
      const returning = hasSavedProgress();
      const ctaText = returning
        ? say3("Continue Practising", "Kaldığın yerden devam et", "Training fortsetzen")
        : say3("Start Learning", "Eğitime başla", "Training starten");
      const cta = button(actions, "", () => {
        view.quizView = "practice";
        selectPart("quiz");
      }, "insitu-button insitu-primary insitu-cta-primary");
      add(cta, "span", ctaText);
      const arrow = svgIcon("arrow", "insitu-cta-arrow");
      if (arrow) cta.appendChild(arrow);

      button(actions, say3("Timed Exam", "Süreli sınav", "Prüfungsmodus"), () => {
        view.quizView = "exam";
        view.part = "quiz";
        setUrl("exam");
        render();
      }, "insitu-button insitu-cta-secondary");

      renderVisualPreview(header);
    }

    const tabs = add(root, "div", null, "insitu-tabs", { role: "tablist", "aria-label": say("In Situ Hunter parts", "In Situ Avcısı bölümleri") });
    const buttons = data.ui.parts.map((part, index) => {
      const meta = PART_META[part.id];
      const tab = add(tabs, "button", null, "insitu-tab", { type: "button", role: "tab", id: "insitu-tab-" + part.id, "aria-controls": "insitu-panel", "aria-selected": String(view.part === part.id), tabindex: view.part === part.id ? "0" : "-1" });
      const iconWrap = add(tab, "span", null, "insitu-tab-icon", { "aria-hidden": "true" });
      const iconSvg = svgIcon(part.id, "insitu-icon");
      if (iconSvg) iconWrap.appendChild(iconSvg);
      const body = add(tab, "span", null, "insitu-tab-body");
      add(body, "span", meta ? pick(meta.title) : pick(part.title), "insitu-tab-title");
      if (meta && meta.desc) add(body, "span", pick(meta.desc), "insitu-tab-desc");
      add(tab, "span", String(index + 1).padStart(2, "0"), "insitu-tab-number", { "aria-hidden": "true" });
      tab.addEventListener("click", () => selectPart(part.id));
      tab.addEventListener("keydown", event => {
        const move = { ArrowRight: 1, ArrowLeft: -1, Home: "first", End: "last" }[event.key];
        if (move === undefined) return;
        event.preventDefault();
        const ids = data.ui.parts.map(p => p.id);
        const target = move === "first" ? 0 : move === "last" ? ids.length - 1 : (index + move + ids.length) % ids.length;
        selectPart(ids[target], true);
      });
      return tab;
    });
    const activePart = data.ui.parts.find(part => part.id === view.part);
    const panel = add(root, "section", null, "insitu-panel", { id: "insitu-panel", role: "tabpanel", "aria-labelledby": "insitu-tab-" + view.part });
    add(panel, "h3", pick(activePart.title), "insitu-part-title");
    let focusNode = null;
    if (view.part === "clues") renderClues(panel);
    else if (view.part === "face") renderFace(panel);
    else if (view.part === "card") renderCard(panel);
    else renderQuiz(panel);
    renderInfoFooter(root);
    if (view.refocus) {
      const target = document.getElementById(view.refocus);
      view.refocus = null;
      if (target) { try { target.focus({ preventScroll: true }); } catch (error) { target.focus(); } }
    }
    if (focusTarget) {
      focusNode = focusTarget === "question" ? document.getElementById("insitu-question") : focusTarget === "feedback" ? document.getElementById("insitu-result")
        : focusTarget === "stats" ? document.getElementById("insitu-stats-title") : focusTarget === "study" ? document.getElementById("insitu-study-title")
        : focusTarget === "summary" ? document.getElementById("insitu-queue-summary") : null;
      if (focusNode) { try { focusNode.focus({ preventScroll: true }); } catch (error) { focusNode.focus(); } focusNode.scrollIntoView({ block: "nearest" }); }
    }
    return buttons;
  }

  function selectPart(id, focusTab) {
    view.part = id;
    setUrl(id);
    render();
    if (focusTab) { const tab = document.getElementById("insitu-tab-" + id); if (tab) tab.focus(); }
  }

  function ready() {
    data = window.DOCUTIS_INSITU;
    const requested = partFromUrl();
    if (requested) view.part = requested;
    if (quizViewFromUrl()) view.quizView = quizViewFromUrl();
    render();
  }
  function loadQuiz() {
    if (engine || view.quizLoading || view.quizFailed) return;
    view.quizLoading = true;
    loadScripts(QUIZ_SCRIPTS).then(() => {
      images = window.DOCUTIS_INSITU_IMAGES; notes = window.DOCUTIS_INSITU_NOTES; engine = window.DOCUTIS_INSITU_ENGINE; study = window.DOCUTIS_INSITU_STUDY;
      byId = new Map(images.map(image => [image.id, image]));
      const store = storage();
      state = store ? engine.load(store, images) : engine.emptyState();
      studyState = study.loadStudy(store);
      view.quizLoading = false;
      render();
    }, () => { view.quizLoading = false; view.quizFailed = true; render(); });
  }
  function start() {
    if (data) { render(); return; }
    if (view.loading) return;
    view.loading = true;
    render();
    loadScripts(BASE_SCRIPTS).then(ready, () => { view.failed = true; view.loading = false; render(); });
  }
  function onView() {
    if (document.body.dataset.studioView !== "inSituModule") return;
    const requested = partFromUrl();
    const wanted = quizViewFromUrl();
    if (data && requested && (requested !== view.part || (wanted && wanted !== view.quizView && !view.queue))) { view.part = requested; if (wanted && !view.queue) view.quizView = wanted; render(); }
    start();
  }

  function initialize() {
    new MutationObserver(onView).observe(document.body, { attributes: true, attributeFilter: ["data-studio-view"] });
    document.getElementById("docutisLanguage")?.addEventListener("change", () => { closeZoom(); if (data) render(); else if (view.loading) render(); });
    onView();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", initialize); else initialize();
})();
