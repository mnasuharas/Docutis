(() => {
  "use strict";
  const $ = id => document.getElementById(id);
  const page = $("lesson");
  const data = window.DOCUTIS_GUIDED_DATA;
  const patterns = window.GUIDED_PATTERNS;
  const workflow = window.DOCUTIS_GUIDED_WORKFLOW;
  const viewer = window.DOCUTIS_VIEWER;
  const history = window.DOCUTIS_HISTORY;
  const engine = window.DOCUTIS_DERMOSCOPY_ENGINE;

  const STORAGE_KEY = "docutis-guided-v2";
  const LEGACY_KEY = "docutis-guided-v1";
  const COLOUR_IDS = new Set([
    "light_brown", "dark_brown", "black", "gray",
    "blue", "red_pink", "white", "yellow_orange"
  ]);

  function readStore(k) { try { return localStorage.getItem(k); } catch { return null; } }
  function writeStore(k, v) { try { localStorage.setItem(k, v); } catch { /* Session still works. */ } }

  let lang = new URLSearchParams(location.search).get("lang") || readStore("docutis-language");
  if (!["tr", "de"].includes(lang)) lang = "en";
  const t = (en, tr, de) => ({ en, tr, de })[lang];

  function el(parent, tag, txt, cls) {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (txt !== null && txt !== undefined && txt !== "") node.textContent = txt;
    if (parent) parent.append(node);
    return node;
  }

  function btn(parent, txt, action, cls = "") {
    const node = el(parent, "button", txt, cls);
    node.type = "button";
    node.onclick = action;
    return node;
  }

  function normalizeSearch(str) {
    return String(str || "")
      .replace(/İ/g, "i").replace(/I/g, "i").replace(/ı/g, "i")
      .replace(/ß/g, "ss")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .trim();
  }

  const brandTitle = () => t("Docutis – Guided Dermoscopy", "Docutis – Rehberli Dermatoskopi", "Docutis – Geführte Dermatoskopie");
  const shortTitle = () => t("Guided Dermoscopy", "Rehberli Dermatoskopi", "Geführte Dermatoskopie");
  const stageLabels = () => [
    t("1. Assessment", "1. Değerlendirme", "1. Beurteilung"),
    t("2. Structures", "2. Yapılar", "2. Strukturen"),
    t("3. Review", "3. Sonuç", "3. Ergebnis")
  ];
  const confLabels = () => [
    { value: "low", label: t("Low", "Düşük", "Niedrig") },
    { value: "medium", label: t("Medium", "Orta", "Mittel") },
    { value: "high", label: t("High", "Yüksek", "Hoch") }
  ];
  const nameOf = id => engine.getStructure(id, lang)?.name || patterns.label(id, lang);

  // Native <dialog> lightbox for enlarged schematic inspection
  let schematicDialog = $("schematicDialog");
  if (!schematicDialog) {
    schematicDialog = el(document.body, "dialog", null, "gdp-dialog");
    schematicDialog.id = "schematicDialog";
    schematicDialog.setAttribute("closedby", "any");
    schematicDialog.setAttribute("aria-labelledby", "schematicDialogTitle");
  }
  if (!("closedBy" in HTMLDialogElement.prototype)) {
    const outside = (e, dlg) => {
      const r = dlg.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    let pressedOutside = false;
    schematicDialog.addEventListener("pointerdown", e => { pressedOutside = outside(e, schematicDialog); });
    schematicDialog.addEventListener("pointerup", e => { if (pressedOutside && outside(e, schematicDialog)) schematicDialog.close(); });
  }

  function openSchematicDialog(structureId, revealed = false) {
    const tips = engine.getRecognitionTips(structureId, lang);
    const title = tips?.name || nameOf(structureId);
    schematicDialog.replaceChildren();

    const head = el(schematicDialog, "div", null, "gdp-dialog-head");
    const h1 = el(head, "h1", title);
    h1.id = "schematicDialogTitle";
    const closeBtn = btn(head, "×", () => schematicDialog.close(), "gdp-dialog-close");
    closeBtn.setAttribute("aria-label", t("Close", "Kapat", "Schließen"));
    closeBtn.autofocus = true;

    const fig = el(schematicDialog, "figure", null, "gdp-dialog-figure");
    const art = workflow.icon(structureId, true);
    if (art) fig.append(art);
    el(fig, "figcaption", t("Teaching schematic · not a clinical photograph", "Eğitim şeması · klinik fotoğraf değildir", "Lehrschema · kein klinisches Foto"));

    const body = el(schematicDialog, "div", null, "gdp-dialog-body");
    if (tips?.recognition) el(body, "p", tips.recognition);
    if (tips?.definition) el(body, "p", tips.definition);
    if (revealed) {
      const entry = engine.getStructure(structureId, lang);
      if (entry?.explanation?.text) {
        const why = el(body, "details", null, "gdp-why");
        el(why, "summary", t("Why does this structure form?", "Bu yapı neden oluşur?", "Wie entsteht diese Struktur?"));
        el(why, "p", entry.explanation.text);
        if (entry.limitation) el(why, "small", entry.limitation);
      }
    }

    if (typeof schematicDialog.showModal === "function") schematicDialog.showModal();
    else schematicDialog.setAttribute("open", "");
  }

  function schematicButton(structureId, revealed = false, detailed = false) {
    const art = workflow.icon(structureId, detailed);
    if (!art) return null;
    const label = t("Enlarge schematic: ", "Şemayı büyüt: ", "Schema vergrößern: ") + nameOf(structureId);
    const b = btn(null, "", () => openSchematicDialog(structureId, revealed), "gd-schematic-btn");
    b.setAttribute("aria-label", label);
    b.title = label;
    b.append(art);
    return b;
  }

  // Load persisted v2 store (with graceful read-only migration from v1).
  let store = { version: 2, records: {}, session: null, preferredLength: 5 };
  try {
    const raw = JSON.parse(readStore(STORAGE_KEY) || "null");
    if (raw && raw.version === 2 && typeof raw.records === "object") {
      store = Object.assign(store, raw);
    } else {
      const legacy = JSON.parse(readStore(LEGACY_KEY) || "null");
      if (legacy && typeof legacy === "object") {
        for (const id of data.ids) {
          const row = legacy[id];
          if (row && typeof row.answer === "string" && Array.isArray(row.found)) {
            store.records[id] = {
              attempts: 1,
              answer: row.answer,
              correct: null,
              confidence: null,
              recognised: row.found,
              missed: [],
              uncertain: [],
              unanswered: [],
              lastAt: Date.now()
            };
          }
        }
      }
    }
  } catch { /* Ignore corrupted local storage. */ }

  function persist() {
    writeStore(STORAGE_KEY, JSON.stringify(store));
  }

  function freshState() {
    return {
      session: null,
      regions: {},
      dx: "",
      confidence: null,
      revealed: false
    };
  }

  let item = null;
  let stage = 0;
  let state = freshState();
  let sessionQueue = [...data.ids];
  let sessionIndex = 0;
  let paired = false;
  let requestSeq = 0;
  let activeComponents = [];
  let currentView = "home";

  function clearPage() {
    activeComponents.forEach(c => c.dispose?.());
    activeComponents = [];
    page.replaceChildren();
    page.setAttribute("aria-busy", "false");
    page.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }

  function updateLocaleChrome() {
    document.documentElement.lang = lang;
    $("language").value = lang;
    $("language").setAttribute("aria-label", t("Language", "Dil", "Sprache"));
    $("theme").setAttribute("aria-label", t("Toggle dark theme", "Koyu temayı aç/kapat", "Dunkles Design umschalten"));
    document.title = brandTitle();
    $("notice").textContent = t(
      "Educational material awaiting clinician review. Not for patient care or clinical decision-making. Progress stays on this device.",
      "Hekim incelemesi bekleyen eğitim içeriğidir. Hasta bakımı veya klinik karar için kullanılmaz. İlerlemeniz yalnızca bu cihazda saklanır.",
      "Lernmaterial vor ärztlicher Prüfung. Nicht für Patientenversorgung oder klinische Entscheidungen. Der Fortschritt bleibt lokal auf diesem Gerät."
    );
  }

  $("theme").onclick = () => {
    const dark = document.documentElement.classList.toggle("ac-dark");
    writeStore("docutis-ac-mode", dark ? "dark" : "light");
  };
  document.documentElement.classList.toggle("ac-dark", readStore("docutis-ac-mode") === "dark");

  $("language").onchange = e => {
    lang = e.target.value;
    writeStore("docutis-language", lang);
    updateLocaleChrome();
    if (currentView === "case" && item) loadCase(item.id, stage, state);
    else if (currentView === "library") renderLibrary();
    else if (currentView === "progress") renderProgress();
    else if (currentView === "drill") renderDrill(false);
    else home();
  };

  function saveSessionSnapshot() {
    if (!item) return;
    store.session = {
      queue: sessionQueue,
      index: sessionIndex,
      caseId: item.id,
      stage,
      state
    };
    persist();
  }

  function buildQueue(count) {
    const unseen = data.ids.filter(id => !store.records[id]);
    const seen = data.ids.filter(id => store.records[id]);
    const ordered = [...unseen, ...seen];
    return ordered.slice(0, Math.min(count, data.ids.length));
  }

  function startSession(count) {
    store.preferredLength = count;
    sessionQueue = buildQueue(count);
    sessionIndex = 0;
    persist();
    loadCase(sessionQueue[0], 0, freshState());
  }

  function continueSession() {
    const s = store.session;
    if (s && s.caseId && data.ids.includes(s.caseId)) {
      sessionQueue = Array.isArray(s.queue) && s.queue.length ? s.queue.filter(id => data.ids.includes(id)) : [...data.ids];
      sessionIndex = Math.max(0, sessionQueue.indexOf(s.caseId));
      const restored = Object.assign(freshState(), s.state || {});
      loadCase(s.caseId, Number.isInteger(s.stage) ? s.stage : 0, restored);
      return;
    }
    const nextUnseen = data.ids.find(id => !store.records[id]) || data.ids[0];
    sessionQueue = [...data.ids];
    sessionIndex = sessionQueue.indexOf(nextUnseen);
    loadCase(nextUnseen, 0, freshState());
  }

  function openSingleCase(id) {
    sessionQueue = [...data.ids];
    sessionIndex = Math.max(0, sessionQueue.indexOf(id));
    loadCase(id, 0, freshState());
  }

  // ---- ENTRY SCREEN ----
  function home() {
    requestSeq++;
    item = null;
    currentView = "home";
    clearPage();

    const wrap = el(page, "div", null, "gd-home");
    const hero = el(wrap, "section", null, "panel gd-hero");
    el(hero, "h1", shortTitle());
    el(hero, "p", t(
      "Recognise structures step by step and build a systematic dermoscopic workflow.",
      "Yapıları adım adım tanıyın ve sistematik dermatoskopik değerlendirme pratiği yapın.",
      "Strukturen Schritt für Schritt erkennen und Dermatoskopie systematisch üben."
    ));

    const segRow = el(hero, "div", null, "gd-session-row");
    el(segRow, "small", t("Session length:", "Oturum uzunluğu:", "Sitzungslänge:"));
    const seg = el(segRow, "div", null, "gd-seg");
    for (const n of [5, 10]) {
      const b = btn(seg, t(`${n} cases`, `${n} vaka`, `${n} Fälle`), () => {
        store.preferredLength = n;
        persist();
        for (const child of seg.children) child.setAttribute("aria-pressed", String(child === b));
      });
      b.setAttribute("aria-pressed", String(store.preferredLength === n));
    }

    const doneCount = Object.keys(store.records).length;
    const hasContinue = !!(store.session?.caseId || doneCount > 0);
    const mainActions = el(hero, "div", null, "gd-main-actions");
    btn(mainActions, t("Start guided practice", "Rehberli alıştırmaya başla", "Geführte Übung starten"),
      () => startSession(store.preferredLength || 5), "primary");
    if (hasContinue) {
      btn(mainActions, t("Continue session", "Oturuma devam et", "Sitzung fortsetzen"),
        continueSession, "secondary");
    }

    const secGrid = el(wrap, "section", null, "gd-secondary-grid");
    const addSec = (titleTxt, descTxt, action) => {
      const b = btn(secGrid, "", action, "gd-sec-card");
      el(b, "strong", titleTxt);
      el(b, "span", descTxt);
    };
    addSec(
      t("Structure practice", "Yapı alıştırması", "Strukturtraining"),
      t("Quick schematic recognition", "Şemalarla hızlı tanıma", "Kurzes Schematraining"),
      () => renderDrill(false)
    );
    addSec(
      t("Pattern library", "Patern kütüphanesi", "Musterbibliothek"),
      t(`${workflow.ids.length} schematics & search`, `${workflow.ids.length} şema ve arama`, `${workflow.ids.length} Schemata & Suche`),
      renderLibrary
    );
    addSec(
      t("My progress", "İlerlemem", "Mein Fortschritt"),
      doneCount
        ? t(`${doneCount} of ${data.ids.length} cases reviewed`, `${doneCount} / ${data.ids.length} vaka incelendi`, `${doneCount} von ${data.ids.length} Fällen bearbeitet`)
        : t("Local study summary", "Yerel çalışma özeti", "Lokale Lernübersicht"),
      renderProgress
    );

    const manual = el(wrap, "details", null, "panel gd-manual-cases");
    el(manual, "summary", t("Choose a specific case", "Belirli bir vaka seç", "Einzelnen Fall auswählen") + ` (${data.ids.length})`);
    const list = el(manual, "div", null, "gd-case-list");
    data.ids.forEach((id, i) => {
      const rec = store.records[id];
      const b = btn(list, "", () => openSingleCase(id), "gd-case-btn");
      el(b, "span", String(i + 1).padStart(2, "0"), "num");
      el(b, "span", rec ? t("Review again", "Tekrarla", "Wiederholen") : t("Case", "Vaka", "Fall"));
      el(b, "span", rec ? "✓" : "→", rec ? "mark" : "");
    });
  }

  // ---- STRUCTURE PRACTICE DRILL ----
  function shuffle(arr) {
    const out = [...arr];
    for (let i = out.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [out[i], out[j]] = [out[j], out[i]];
    }
    return out;
  }

  function renderDrill(findMode, queue = shuffle(workflow.ids).slice(0, 8), idx = 0) {
    currentView = "drill";
    clearPage();
    const top = el(page, "div", null, "gd-topbar");
    btn(top, "← " + t("Back", "Geri", "Zurück"), home, "ghost");
    btn(top, findMode
      ? t("Name structure", "Yapıyı adlandır", "Struktur benennen")
      : t("Find schematic", "Şemayı bul", "Schema finden"),
      () => renderDrill(!findMode), "ghost");

    const panel = el(page, "section", null, "panel gd-drill");
    el(panel, "div", t("Structure practice", "Yapı alıştırması", "Strukturtraining") + ` · ${idx + 1} / ${queue.length}`, "kicker");
    const target = queue[idx];
    el(panel, "h2", findMode ? nameOf(target) : t("Which structure does this schematic show?", "Bu şema hangi yapıyı gösteriyor?", "Welche Struktur zeigt dieses Schema?"));
    if (!findMode) {
      const vis = el(panel, "div", null, "gd-drill-visual");
      const sb = schematicButton(target, false, true);
      if (sb) vis.append(sb);
    } else {
      el(panel, "p", t("Select the matching schematic illustration.", "Eşleşen şematik çizimi seçin.", "Wählen Sie das passende Schema."), "muted");
    }

    const grid = el(panel, "div", null, "gd-answers" + (findMode ? " is-find" : ""));
    const feedbackBox = el(panel, "div", null, "gd-drill-feedback");
    feedbackBox.setAttribute("aria-live", "polite");
    const options = shuffle([target, ...shuffle(workflow.ids.filter(k => k !== target)).slice(0, 3)]);
    options.forEach((id, j) => {
      const b = btn(grid, findMode ? "" : nameOf(id), () => {
        for (const node of grid.children) node.disabled = true;
        b.classList.add("chosen");
        grid.children[options.indexOf(target)].classList.add("correct");
        el(feedbackBox, "strong", id === target ? t("Correct", "Doğru", "Richtig") : t("Expected structure", "Doğru yapı", "Gesuchte Struktur"));
        const card = education(target, true);
        card.open = true;
        feedbackBox.append(card);
        const more = idx + 1 < queue.length;
        btn(feedbackBox, more ? t("Next structure →", "Sonraki yapı →", "Nächste Struktur →") : t("Back to overview", "Ana ekrana dön", "Zur Übersicht"),
          () => more ? renderDrill(findMode, queue, idx + 1) : home(), "primary").focus();
      });
      if (findMode) {
        const icon = workflow.icon(id);
        if (icon) b.append(icon);
        el(b, "span", String.fromCharCode(65 + j));
      }
    });
  }

  // ---- PATTERN LIBRARY WITH TRILINGUAL SEARCH ----
  function buildSearchText(id) {
    const parts = [id.replace(/-/g, " ")];
    for (const l of ["en", "tr", "de"]) {
      const s = engine.getStructure(id, l);
      const tips = engine.getRecognitionTips(id, l);
      if (s) parts.push(s.name, s.familyLabel);
      if (tips) parts.push(tips.name, tips.definition, tips.recognition);
      const pLabel = patterns.label(id, l);
      if (pLabel) parts.push(pLabel);
    }
    return normalizeSearch(parts.filter(Boolean).join(" "));
  }

  function renderLibrary() {
    currentView = "library";
    clearPage();
    const top = el(page, "div", null, "gd-topbar");
    btn(top, "← " + t("Back", "Geri", "Zurück"), home, "ghost");
    el(top, "strong", `${workflow.ids.length} ` + t("schematics", "şema", "Schemata"));

    const wrap = el(page, "section", null, "panel");
    el(wrap, "div", t("VISUAL REFERENCE", "GÖRSEL BAŞVURU", "VISUELLE REFERENZ"), "kicker");
    el(wrap, "h1", t("Pattern library", "Patern kütüphanesi", "Musterbibliothek"));
    el(wrap, "p", t(
      "Teaching schematics for systematic dermoscopic learning — never clinical photographs.",
      "Sistematik dermatoskopi eğitimi için öğretici şemalar — klinik fotoğraf değildir.",
      "Lehrschemata für das systematische Dermatoskopie-Training — keine klinischen Fotos."
    ), "muted");

    // Trilingual search bar (matches EN, TR, DE terms simultaneously)
    const searchRow = el(wrap, "div", null, "gd-lib-search");
    const searchInput = el(searchRow, "input");
    searchInput.type = "search";
    searchInput.id = "gd-lib-search";
    searchInput.autocomplete = "off";
    searchInput.placeholder = t(
      "Search patterns (EN / TR / DE)…",
      "Patern ara (TR / EN / DE)…",
      "Muster suchen (DE / EN / TR)…"
    );
    searchInput.setAttribute("aria-label", t(
      "Search patterns in English, Turkish, or German",
      "İngilizce, Türkçe veya Almanca patern ara",
      "Muster auf Deutsch, Englisch oder Türkisch suchen"
    ));
    const countOut = el(searchRow, "output", "", "gd-lib-count");
    countOut.setAttribute("role", "status");
    countOut.setAttribute("aria-live", "polite");

    const searchableGroups = [];
    const groups = new Map();
    for (const id of window.DOCUTIS_DERMO_KB.ids) {
      const family = engine.getStructure(id, lang).familyLabel;
      if (!groups.has(family)) groups.set(family, []);
      groups.get(family).push(id);
    }

    let totalItems = 0;
    for (const [family, ids] of groups) {
      const sec = el(wrap, "details", null, "gd-lib-group");
      const sum = el(sec, "summary", `${family} · ${ids.length}`);
      const items = [];
      for (const id of ids) {
        const card = education(id, true);
        sec.append(card);
        items.push({ node: card, text: buildSearchText(id) });
        totalItems++;
      }
      searchableGroups.push({ sec, sum, label: family, items });
    }

    const other = workflow.ids.filter(id => !engine.getStructure(id, lang));
    if (other.length) {
      const label = t("Other schematics", "Diğer şemalar", "Weitere Schemata");
      const extra = el(wrap, "details", null, "gd-lib-group");
      const sum = el(extra, "summary", `${label} · ${other.length}`);
      const items = [];
      for (const id of other) {
        const card = patterns.card(id, lang, true);
        extra.append(card);
        items.push({ node: card, text: buildSearchText(id) });
        totalItems++;
      }
      searchableGroups.push({ sec: extra, sum, label, items });
    }

    const emptyMsg = el(wrap, "p", t(
      "No matching patterns found. Try another English, Turkish, or German term.",
      "Eşleşen patern bulunamadı. Farklı bir Türkçe, İngilizce veya Almanca terim deneyin.",
      "Keine passenden Muster gefunden. Versuchen Sie einen anderen deutschen, englischen oder türkischen Begriff."
    ), "gd-lib-empty");
    emptyMsg.hidden = true;

    const applyFilter = () => {
      const q = normalizeSearch(searchInput.value);
      const tokens = q ? q.split(/\s+/).filter(Boolean) : [];
      let matchedTotal = 0;

      for (const grp of searchableGroups) {
        let grpMatches = 0;
        for (const row of grp.items) {
          const hit = !tokens.length || tokens.every(tok => row.text.includes(tok));
          row.node.hidden = !hit;
          if (hit) grpMatches++;
        }
        grp.sec.hidden = grpMatches === 0;
        grp.sum.textContent = `${grp.label} · ${grpMatches}`;
        if (tokens.length && grpMatches > 0) grp.sec.open = true;
        else if (!tokens.length) grp.sec.open = false;
        matchedTotal += grpMatches;
      }

      emptyMsg.hidden = matchedTotal > 0;
      countOut.textContent = tokens.length
        ? t(`${matchedTotal} of ${totalItems} patterns`, `${totalItems} paternden ${matchedTotal} sonuç`, `${matchedTotal} von ${totalItems} Mustern`)
        : "";
    };
    searchInput.addEventListener("input", applyFilter);

    const meth = el(wrap, "details", null, "gd-fold");
    el(meth, "summary", t("Educational framework & references", "Eğitim çerçevesi ve kaynaklar", "Didaktisches Konzept & Quellen"));
    const methBody = el(meth, "div", null, "gd-fold-body");
    el(methBody, "p", t(
      "Guided Dermoscopy combines Kittler's revised pattern analysis, Chaos and Clues, the two-step approach, IDS 2016 terminology, and site-specific pathways for facial, acral and nail-unit lesions. No single finding proves a diagnosis or excludes melanoma.",
      "Rehberli Dermatoskopi; Kittler'in gözden geçirilmiş patern analizi, Kaos ve İpuçları yaklaşımı, iki basamaklı algoritma, IDS 2016 terminolojisi ile yüz, akral ve tırnak ünitesi özel yolaklarını birleştirir. Tek bir bulgu tanı koymaz veya melanomu dışlamaz.",
      "Die geführte Dermatoskopie verbindet Kittlers revidierte Musteranalyse, Chaos and Clues, den Zwei-Schritt-Algorithmus, die IDS-Terminologie (2016) sowie lokalisationsspezifische Pfade für Gesicht, Akren und Nageleinheit. Kein Einzelmerkmal beweist eine Diagnose oder schließt ein Melanom aus."
    ), "gd-fold-note");
    for (const ref of workflow.REFERENCES) {
      const p = el(methBody, "p");
      const a = el(p, "a", `${ref.authors} (${ref.year}). ${ref.title}. ${ref.journal}.`);
      a.href = ref.url;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
    }
  }

  // ---- LOCAL LEARNING ANALYTICS (MY PROGRESS) ----
  function renderProgress() {
    currentView = "progress";
    clearPage();
    const top = el(page, "div", null, "gd-topbar");
    btn(top, "← " + t("Back", "Geri", "Zurück"), home, "ghost");

    const panel = el(page, "section", null, "panel");
    el(panel, "div", t("LOCAL STUDY ANALYTICS", "YEREL ÇALIŞMA ANALİZİ", "LOKALE LERNAUSWERTUNG"), "kicker");
    el(panel, "h1", t("My progress", "İlerlemem", "Mein Fortschritt"));
    el(panel, "p", t(
      "Guided practice statistics are stored locally on this device and kept separate from blind assessment scores. Unanswered or uncertain items are never counted as mistakes.",
      "Rehberli alıştırma istatistikleri yalnızca bu cihazda saklanır ve kör değerlendirme puanlarından ayrı tutulur. Yanıtlanmayan veya emin olunmayan gözlemler hata sayılmaz.",
      "Statistiken der geführten Übung werden lokal gespeichert und strikt von blinden Bewertungen getrennt. Unbeantwortete oder unsichere Angaben gelten nicht als Fehler."
    ), "muted");

    const entries = Object.entries(store.records).filter(([id]) => data.ids.includes(id));
    if (!entries.length) {
      el(panel, "p", t(
        "Complete your first guided case to see structure recognition and diagnostic reflection metrics here.",
        "Yapı tanıma ve tanı değerlendirme özetinizi görmek için ilk rehberli vakayı tamamlayın.",
        "Schließen Sie Ihren ersten geführten Fall ab, um hier Ihre Struktur- und Diagnoseübersicht zu sehen."
      ));
      btn(panel, t("Start guided practice", "Rehberli alıştırmaya başla", "Geführte Übung starten"), () => startSession(store.preferredLength || 5), "primary");
      return;
    }

    let totalRecognised = 0, totalMissed = 0, totalUncertain = 0, totalAttempts = 0, dxMatched = 0, dxKnown = 0;
    const confCounts = { low: 0, medium: 0, high: 0 };
    const missedByStruct = {};

    for (const [, rec] of entries) {
      totalAttempts += rec.attempts || 1;
      if (typeof rec.correct === "boolean") {
        dxKnown++;
        if (rec.correct) dxMatched++;
      }
      if (rec.confidence && Object.hasOwn(confCounts, rec.confidence)) confCounts[rec.confidence]++;
      for (const id of rec.recognised || []) totalRecognised++;
      for (const id of rec.missed || []) {
        totalMissed++;
        missedByStruct[id] = (missedByStruct[id] || 0) + 1;
      }
      totalUncertain += (rec.uncertain || []).length;
    }

    const tiles = el(panel, "div", null, "gd-stats-grid");
    const addTile = (val, lbl) => {
      const tile = el(tiles, "div", null, "gd-stat-tile");
      el(tile, "strong", String(val));
      el(tile, "span", lbl);
    };
    addTile(`${entries.length} / ${data.ids.length}`, t("Cases completed", "Tamamlanan vaka", "Abgeschlossene Fälle"));
    addTile(totalRecognised, t("Structures recognised", "Tanınan yapı", "Erkannte Strukturen"));
    addTile(totalMissed, t("Documented structures missed", "Gözden kaçan kayıtlı yapı", "Übersehene Strukturen"));
    addTile(totalUncertain, t("Marked uncertain", "Emin değilim işareti", "Als unsicher markiert"));
    if (dxKnown) addTile(`${dxMatched} / ${dxKnown}`, t("Diagnoses matched", "Uyumlu tanı", "Passende Diagnosen"));
    addTile(totalAttempts, t("Total guided attempts", "Toplam rehberli deneme", "Geführte Durchgänge"));

    const stats = engine.summarisePerformance(store.guidedAttempts || []).guided;
    for (const [group, label] of [
      [stats.first, t("First attempts", "İlk denemeler", "Erstversuche")],
      [stats.repeat, t("Repeats", "Tekrarlar", "Wiederholungen")]
    ]) {
      if (group.recognitionRate !== null) addTile(Math.round(100 * group.recognitionRate) + "%", label + " · " + t("Recognition", "Yapı tanıma", "Erkennung"));
    }
    if (Object.keys(missedByStruct).length) {
      el(panel, "h3", t("Structures to review again", "Tekrar gözden geçirilecek yapılar", "Strukturen zum Wiederholen"));
      const reviewList = el(panel, "div", null, "gd-review-group");
      for (const [structId, count] of Object.entries(missedByStruct)) {
        const row = el(reviewList, "div", null, "gd-struct-row");
        const sb = schematicButton(structId, true, false);
        if (sb) row.append(sb);
        const copy = el(row, "div");
        el(copy, "strong", nameOf(structId));
        el(copy, "p", t(`Missed in ${count} case(s)`, `${count} vakada gözden kaçtı`, `In ${count} Fall/Fällen übersehen`));
      }
    }

    if (confCounts.low + confCounts.medium + confCounts.high > 0) {
      el(panel, "h3", t("Recorded confidence levels", "Kaydedilen güven düzeyleri", "Dokumentierte Sicherheit"));
      el(panel, "p",
        `${t("Low", "Düşük", "Niedrig")}: ${confCounts.low} · ${t("Medium", "Orta", "Mittel")}: ${confCounts.medium} · ${t("High", "Yüksek", "Hoch")}: ${confCounts.high}`,
        "muted");
    }
  }

  // ---- LOAD CASE ----
  async function loadCase(id, targetStage = 0, targetState = freshState()) {
    const seq = ++requestSeq;
    currentView = "case";
    clearPage();
    page.setAttribute("aria-busy", "true");
    el(page, "p", t("Loading case…", "Vaka yükleniyor…", "Fall wird geladen…"));
    try {
      const record = await data.load(id, lang);
      if (seq !== requestSeq) return;
      if (!record?.image || window.DOCUTIS_QUARANTINE.isHidden(record.image.src)) throw new Error("Unavailable");
      const source = window.DOCUTIS_CASE_DETAILS[id];
      if (!engine.classifyCases([source])[0].eligible.guidedAssessment) throw new Error("Ineligible");
      item = record;
      state = targetState;
      paired = false;
      if (state.session?.context?.caseId !== id || state.session.context.presentation !== "cards") {
        if (state.answers) store.legacySession = store.session;
        state = freshState();
        state.session = engine.createSession({
          caseId: id,
          anatomicalSite: item.anatomicalSiteRaw,
          modalities: ["dermoscopy"],
          language: lang,
          presentation: "cards"
        });
      }
      if (!state.revealed) history?.append({ caseId: id, source: "case", kind: "hint", token: "guided", hint: true, dermoscopy: true, additional: true });
      showQuestion();
    } catch (err) {
      if (seq !== requestSeq) return;
      clearPage();
      const box = el(page, "section", null, "panel");
      el(box, "p", t("This case could not be loaded.", "Bu vaka yüklenemedi.", "Dieser Fall konnte nicht geladen werden."));
      const row = el(box, "div", null, "gd-main-actions");
      btn(row, t("Retry", "Yeniden dene", "Erneut versuchen"), () => loadCase(id, targetStage, targetState), "primary");
      btn(row, t("Overview", "Ana ekran", "Übersicht"), home, "secondary");
      console.warn(err);
    }
  }

  // ---- STRUCTURE EDUCATION CARD ----
  function education(id, revealed, teaching = null) {
    const tips = engine.getRecognitionTips(id, lang);
    if (!tips) return patterns.card(id, lang, revealed);
    const box = el(null, "details", null, "gdp-card");
    const heading = el(box, "summary");
    const icon = workflow.icon(id);
    if (icon) heading.append(icon);
    else el(heading, "span", "·");
    el(heading, "strong", tips.name);

    const body = el(box, "div", null, "gd-lesson");
    const vis = el(body, "div", null, "gd-lesson-visual");
    const sb = schematicButton(id, revealed, true);
    if (sb) vis.append(sb);
    el(body, "p", tips.definition);
    el(body, "p", revealed && teaching?.clue || tips.recognition);
    if (!revealed) return box;

    if (teaching) {
      const lesson = el(body, "div", null, "gd-teaching");
      const note = (title, text) => {
        if (!text) return;
        el(lesson, "strong", title);
        el(lesson, "p", text);
      };
      note(t("Common mistake", "Sık yapılan hata", "Häufiger Fehler"), teaching.commonMistake);
      const other = teaching.confusedWith?.name;
      note(other ? t(`Compare with ${other}`, `Karşılaştır · ${other}`, `Vergleich mit ${other}`)
        : t("Distinguishing feature", "Ayırt edici özellik", "Unterscheidungsmerkmal"), teaching.distinction);
      note(t("Look again", "Tekrar bak", "Noch einmal hinsehen"), teaching.check);
      if (teaching.limitation) el(lesson, "small", teaching.limitation);
    }

    const entry = engine.getStructure(id, lang);
    if (entry.explanation?.text) {
      const why = el(body, "details", null, "gd-fold");
      el(why, "summary", t("Why does this structure form?", "Bu yapı neden oluşur?", "Wie entsteht diese Struktur?"));
      const wb = el(why, "div", null, "gd-fold-body");
      el(wb, "p", entry.explanation.text);
      if (entry.limitation && !teaching?.limitation) el(wb, "small", entry.limitation);
    }
    const pair = workflow.paired(id);
    const pairs = entry.comparisons.map(ids => engine.getComparison(...ids, lang));
    if (pair || pairs.length) {
      const compare = el(body, "details", null, "gd-fold");
      el(compare, "summary", t("Compare", "Karşılaştır", "Vergleichen"));
      const cb = el(compare, "div", null, "gd-fold-body");
      if (pair) {
        const grid = el(cb, "div", null, "gd-pair");
        for (const row of pair) {
          const figure = el(grid, "figure");
          figure.append(workflow.visual(row, true));
          el(figure, "figcaption", workflow.name(row, lang));
        }
      }
      for (const c of pairs) {
        el(cb, "h3", c.structures.map(row => row.name).join(" / "));
        el(cb, "p", c.keyDifference);
        el(cb, "small", c.recognitionTip);
      }
    }
    return box;
  }

  function showQuestion() {
    const q = engine.getNextQuestion(state.session, lang);
    const stopped = engine.getProgress(state.session).stopped;
    renderStage(stopped ? 0 : workflow.questionStage(q));
  }

  function back() {
    state.session = engine.goBack(state.session);
    showQuestion();
  }

  // ---- STAGE 1 & STAGE 2 TASK RENDERER ----
  function renderTask(work, nav) {
    const session = state.session;
    const q = engine.getNextQuestion(session, lang);
    const questions = engine.getQuestions(session, lang);
    const index = questions.findIndex(row => row.id === q?.id);
    if (engine.getProgress(session).stopped && !q) {
      el(work, "h2", t("Image not usable", "Görüntü değerlendirilemiyor", "Bild nicht beurteilbar"));
      el(work, "p", t(
        "You marked this image as not usable. Reassess the image or return to the overview.",
        "Bu görüntüyü değerlendirilemez olarak işaretlediniz. Yeniden değerlendirin veya ana ekrana dönün.",
        "Sie haben dieses Bild als nicht verwertbar eingestuft. Bewerten Sie es erneut oder kehren Sie zur Übersicht zurück."
      ), "muted");
      btn(nav, t("Reassess", "Yeniden değerlendir", "Neu beurteilen"), back, "secondary");
      btn(nav, t("Overview", "Ana ekran", "Übersicht"), home, "primary");
      return;
    }

    const deck = questions.filter(row => workflow.questionStage(row) === workflow.questionStage(q));
    work.dataset.question = q.id;
    const pos = deck.findIndex(row => row.id === q.id);
    const progress = el(work, "div", null, "gd-subprogress");
    el(progress, "small", (q.structureId ? t("Structure", "Yapı", "Struktur") : q.screen.title) + " · " + (pos + 1) + " / " + deck.length);
    const bars = el(progress, "div", null, "gd-subbars");
    deck.forEach((_, i) => el(bars, "span", null, i < pos ? "is-done" : i === pos ? "is-now" : ""));

    if (q.structureId) {
      const info = engine.getRecognitionTips(q.structureId, lang);
      const row = el(work, "div", null, "gd-target");
      const sb = schematicButton(info.structureId, false, false);
      if (sb) row.append(sb);
      const copy = el(row, "div");
      el(copy, "h2", info.name);
      el(copy, "p", info.recognition);
    } else {
      el(work, "h2", q.text, "gd-question");
    }

    const submit = value => {
      if (state.session !== session) return;
      const next = engine.submitObservation(session, { questionId: q.id, value });
      const rows = engine.getQuestions(next, lang);
      const following = rows[rows.findIndex(row => row.id === q.id) + 1];
      state.session = following?.previousAnswer ? engine.goTo(next, following.id) : next;
      paired = false;
      showQuestion();
    };

    const multiple = q.type === "multiple";
    const isColourQuestion = q.id === "colours";
    const selected = new Set(q.previousAnswer?.values || []);
    const buttons = el(work, "div", null, q.structureId ? "gd-s2-btns" : isColourQuestion ? "gd-colour-grid" : "gd-choices");
    const unsure = q.states.find(row => row.id === "unsure");
    const options = q.structureId ? [
      { id: "yes", label: t("I see it", "Görüyorum", "Sichtbar") },
      { id: "no", label: t("Not seen", "Görmüyorum", "Nicht sichtbar") },
      unsure
    ] : [...q.options, unsure];

    if (index > 0) btn(nav, "← " + t("Back", "Geri", "Zurück"), back, "ghost");
    const nextBtn = multiple && btn(nav, t("Continue", "Devam", "Weiter") + " →", () => submit([...selected]), "primary");
    if (nextBtn) nextBtn.disabled = !selected.size;

    for (const option of options) {
      const isSwatch = isColourQuestion && COLOUR_IDS.has(option.id);
      const cls = isColourQuestion
        ? ("gd-colour-btn" + (option.id === "unsure" ? " gd-colour-unsure" : ""))
        : "gd-opt-btn";
      const b = btn(buttons, isSwatch ? "" : option.label, () => {
        if (!multiple || option.id === "unsure") return submit(option.id);
        if (selected.has(option.id)) selected.delete(option.id);
        else {
          if (option.exclusive) selected.clear();
          else options.filter(o => o.exclusive).forEach(o => selected.delete(o.id));
          selected.add(option.id);
        }
        for (const child of buttons.children) {
          child.setAttribute("aria-pressed", String(selected.has(child.dataset.value)));
        }
        nextBtn.disabled = !selected.size;
      }, cls);

      if (isSwatch) {
        const dot = el(b, "span", null, "gd-swatch");
        dot.dataset.colour = option.id;
        dot.setAttribute("aria-hidden", "true");
        el(b, "span", option.label);
      }

      b.dataset.value = option.id;
      b.setAttribute("aria-pressed", String(selected.has(option.id) || q.previousAnswer?.status === option.id));
    }

    if (q.structureId || q.hint) {
      const more = el(work, "details", null, "gd-why-box");
      el(more, "summary", q.structureId
        ? t("Definition & details", "Tanım ve ayrıntılar", "Definition & Details")
        : t("Hint", "İpucu", "Hinweis"));
      if (q.structureId) {
        el(more, "p", engine.getRecognitionTips(q.structureId, lang).definition);
      } else {
        el(more, "p", q.hint);
      }
    }
  }

  // ---- STAGE 3: DIAGNOSIS CHOICE (PRE-REVEAL) ----
  function renderStage3PreReveal(workPanel, navBar) {
    workPanel.classList.add("gd-synthesis");
    el(workPanel, "h2", t("What is your most likely diagnosis?", "En olası tanınız nedir?", "Was ist Ihre wahrscheinlichste Diagnose?"));

    const dxWrap = el(workPanel, "div", null, "gd-dx-list");
    let revealBtn;

    for (const opt of item.options) {
      const b = btn(dxWrap, "", () => {
        state.dx = opt.id;
        for (const child of dxWrap.children) child.setAttribute("aria-pressed", String(child === b));
        if (revealBtn) revealBtn.disabled = !state.dx;
        saveSessionSnapshot();
      }, "gd-opt-btn");
      b.setAttribute("aria-pressed", String(state.dx === opt.id));
      el(b, "strong", opt.label);
    }

    el(workPanel, "h3", t("Confidence (optional)", "Güven düzeyi (isteğe bağlı)", "Sicherheit (optional)"));
    const confWrap = el(workPanel, "div", null, "gd-conf-row");
    for (const c of confLabels()) {
      const b = btn(confWrap, c.label, () => {
        state.confidence = state.confidence === c.value ? null : c.value;
        for (const child of confWrap.children) child.setAttribute("aria-pressed", String(child === b && state.confidence === c.value));
        saveSessionSnapshot();
      });
      b.setAttribute("aria-pressed", String(state.confidence === c.value));
    }

    btn(navBar, "← " + t("Back", "Geri", "Zurück"), back, "ghost");
    revealBtn = btn(navBar, t("Reveal answer", "Yanıtı göster", "Auflösen"), () => {
      if (state.revealed) return;
      state.revealed = true;
      recordAttempt();
      saveSessionSnapshot();
      renderStage(2);
    }, "primary");
    revealBtn.disabled = !state.dx;
  }

  function feedback() {
    const source = window.DOCUTIS_CASE_DETAILS[item.id];
    return engine.getEducationalFeedback(state.session,
      engine.revealCase(engine.getCaseEvidence(source), source), { language: lang });
  }

  function recordAttempt() {
    const result = feedback();
    const prev = store.records[item.id];
    const attempt = engine.createAttempt({
      caseId: item.id, mode: "guided", previousAttempts: prev?.attempts || 0,
      diagnosis: { chosen: state.dx, correct: item.correctId }, confidence: state.confidence, feedback: result
    });
    const ids = rows => rows.map(row => row.structureId);
    store.records[item.id] = {
      ...prev, attempts: attempt.attemptNumber, answer: state.dx, correct: attempt.diagnosis.correct,
      confidence: state.confidence, recognised: ids(result.confirmedObservations), missed: ids(result.missedDocumented),
      uncertain: ids(result.uncertainObservations), unanswered: ids(result.notAsked), lastAt: Date.now()
    };
    store.guidedAttempts = [...(store.guidedAttempts || []), attempt];
    history?.append({ ...engine.toHistoryContract(attempt, history.token()), source: "case" });
    history?.expose(item.id, "case");
  }

  // ---- STAGE 3: CONCISE RESULTS & PROGRESSIVE DISCLOSURE ----
  function renderStage3Review(workPanel, navBar) {
    const ok = item.correctId === state.dx;
    const chosenLabel = item.options.find(o => o.id === state.dx)?.label || "—";
    const confObj = confLabels().find(c => c.value === state.confidence);

    // 1. Verdict: Recorded diagnosis + your answer + verification method
    const verdict = el(workPanel, "div", null, "gd-verdict" + (ok ? " is-match" : ""));
    el(verdict, "div", ok
      ? t("Matches recorded diagnosis", "Kayıtlı tanıyla uyumlu", "Stimmt mit der dokumentierten Diagnose überein")
      : t("Recorded diagnosis", "Kayıtlı tanı", "Dokumentierte Diagnose"), "kicker");
    el(verdict, "h2", item.diagnosis);

    const badges = el(verdict, "div", null, "gd-badge-row");
    el(badges, "span", (ok ? "✓ " : "") + t("Your answer: ", "Yanıtınız: ", "Ihre Wahl: ") + chosenLabel, "gd-badge " + (ok ? "good" : "warn"));
    if (confObj) el(badges, "span", t("Confidence: ", "Güven: ", "Sicherheit: ") + confObj.label, "gd-badge");
    const methodBadge = item.confirmationMethod === "histopathology"
      ? t("Histopathology reported", "Histopatoloji bildirilmiş", "Histopathologie angegeben")
      : t("Clinical diagnosis", "Klinik tanı", "Klinische Diagnose");
    el(badges, "span", methodBadge, "gd-badge");

    // 2. Key clue / learning point
    if (item.takeHomeRule) {
      const th = el(workPanel, "div", null, "gd-takehome");
      el(th, "strong", t("Key clue", "Temel ipucu", "Schlüsselmerkmal"));
      el(th, "p", item.takeHomeRule);
    }

    // 3. High-signal meaningful feedback first (confirmed, missed, contradicted, uncertain)
    const result = feedback();
    const keyFeedbackGroups = [
      { key: "confirmedObservations", cls: "is-good", tag: t("Confirmed", "Doğrulandı", "Bestätigt") },
      { key: "missedDocumented", cls: "is-warn", tag: t("Missed — look again", "Gözden kaçtı — tekrar bakın", "Übersehen — nochmals prüfen") },
      { key: "contradicted", cls: "is-warn", tag: t("Not visible in record", "Kayıtta görülmediği belirtilmiş", "Laut Fall nicht sichtbar") },
      { key: "uncertainObservations", cls: "", tag: t("Marked unsure (documented)", "Emin değilim (kayıtta mevcut)", "Unsicher (im Fall dokumentiert)") }
    ];
    const hasKeyFeedback = keyFeedbackGroups.some(g => result[g.key].length > 0);
    if (hasKeyFeedback) {
      const fbList = el(workPanel, "div", null, "gd-feedback-list");
      for (const g of keyFeedbackGroups) {
        for (const row of result[g.key]) {
          const card = el(fbList, "div", null, "gd-outcome");
          el(card, "div", g.tag, "gd-outcome-tag " + g.cls);
          card.append(education(row.structureId, true, row.teaching));
        }
      }
    }

    // 4. Primary Next Case action placed immediately after core feedback
    const hasNext = sessionIndex + 1 < sessionQueue.length;
    btn(navBar, hasNext
      ? t("Next case →", "Sonraki vaka →", "Nächster Fall →")
      : t("Session summary →", "Oturum özeti →", "Sitzungsübersicht →"), () => {
      if (hasNext) {
        sessionIndex++;
        loadCase(sessionQueue[sessionIndex], 0, freshState());
      } else {
        store.session = null;
        persist();
        renderProgress();
      }
    }, "primary");
    workPanel.append(navBar);

    // 5. Secondary explanations — collapsed by default to keep results concise
    if (item.reasoning || item.verification || result.limits.length) {
      const expDet = el(workPanel, "details", null, "gd-fold");
      el(expDet, "summary", t("Case explanation & limits", "Vaka açıklaması ve sınırlılıklar", "Fallerklärung & Grenzen"));
      const eb = el(expDet, "div", null, "gd-fold-body");
      if (item.reasoning) el(eb, "p", item.reasoning);
      if (item.verification) el(eb, "small", item.verification, "muted");
      if (result.limits.length) {
        const ul = el(eb, "ul", null, "gd-limits-list");
        for (const limit of result.limits) el(ul, "li", limit.text);
      }
    }

    // 6. Grouped notJudged observations in ONE expandable section (no repeated boilerplate, all structures preserved)
    if (result.notJudged.length) {
      const njDet = el(workPanel, "details", null, "gd-fold gd-not-judged");
      el(njDet, "summary", t(
        `Not scored (${result.notJudged.length})`,
        `Puanlanmayan yapılar (${result.notJudged.length})`,
        `Nicht gewertet (${result.notJudged.length})`
      ));
      const nb = el(njDet, "div", null, "gd-fold-body");
      const genericRow = result.notJudged.find(r => r.code === "not_judged");
      if (genericRow) el(nb, "p", genericRow.message, "gd-fold-note");

      const itemsWrap = el(nb, "div", null, "gd-not-judged-items");
      for (const row of result.notJudged) {
        const itemBox = el(itemsWrap, "div");
        if (row.code !== "not_judged" && row.message) {
          el(itemBox, "p", row.message, "gd-not-judged-subnote");
        }
        itemBox.append(education(row.structureId, true, row.teaching));
      }
    }

    // 7. Other background observations (agreedAbsences, probable, documentedUncertain, notAsked, unassessable)
    const secondaryRows = [
      ...result.probableObservations,
      ...result.documentedUncertain,
      ...result.agreedAbsences,
      ...result.notAsked,
      ...result.unassessable
    ];
    if (secondaryRows.length) {
      const otherDet = el(workPanel, "details", null, "gd-fold");
      el(otherDet, "summary", t(
        `Additional observations (${secondaryRows.length})`,
        `Diğer gözlemler (${secondaryRows.length})`,
        `Weitere Beobachtungen (${secondaryRows.length})`
      ));
      const ob = el(otherDet, "div", null, "gd-fold-body");
      for (const row of secondaryRows) {
        const card = el(ob, "div", null, "gd-outcome");
        el(card, "p", row.message, "gd-outcome-msg");
        card.append(education(row.structureId, true, row.teaching));
      }
    }

    // 8. Differentials (collapsed by default)
    if (item.differentials.length) {
      const diffDet = el(workPanel, "details", null, "gd-fold");
      el(diffDet, "summary", t("Why other diagnoses are less likely", "Diğer tanılar neden daha az olası?", "Warum Alternativdiagnosen weniger wahrscheinlich sind"));
      const db = el(diffDet, "div", null, "gd-fold-body");
      for (const d of item.differentials) {
        const row = el(db, "div", null, "gd-diff-item");
        el(row, "strong", d.label);
        el(row, "p", d.reason);
      }
    }

    // 9. Common diagnostic trap (collapsed by default)
    if (item.diagnosticTrap) {
      const trapDet = el(workPanel, "details", null, "gd-fold");
      el(trapDet, "summary", t("Common diagnostic trap", "Sık düşülen tanı tuzağı", "Häufige diagnostische Falle"));
      const tb = el(trapDet, "div", null, "gd-fold-body");
      el(tb, "p", item.diagnosticTrap);
    }

    // 10. Optional histopathology (only when verified histopathology exists on the case)
    if (item.histopathology) {
      const histoDet = el(workPanel, "details", null, "gd-fold");
      el(histoDet, "summary", t("Histopathology (optional)", "Histopatoloji (isteğe bağlı)", "Histopathologie (optional)"));
      const hv = viewer.create({
        id: item.histopathology.id,
        type: item.histopathology.type,
        src: item.histopathology.src,
        alt: item.histopathology.alt || ""
      }, { lang, disclosed: true, eager: false });
      activeComponents.push(hv);
      histoDet.append(hv);
    }

    // 11. Similar cases (collapsed by default)
    if (item.similarCases.length) {
      const simDet = el(workPanel, "details", null, "gd-fold");
      el(simDet, "summary", t("Similar cases", "Benzer vakalar", "Ähnliche Fälle"));
      const simRow = el(simDet, "div", null, "gd-similar-row");
      for (const cid of item.similarCases) {
        const num = data.ids.indexOf(cid) + 1;
        btn(simRow, t(`Case ${num}`, `Vaka ${num}`, `Fall ${num}`) + " →", () => openSingleCase(cid), "secondary");
      }
    }

    // 12. Your assessment notes & source (collapsed by default)
    const notesDet = el(workPanel, "details", null, "gd-fold");
    el(notesDet, "summary", t("Your observations & source", "Gözlemleriniz ve kaynak", "Ihre Beobachtungen & Quelle"));
    const notesBody = el(notesDet, "div", null, "gd-fold-body");
    for (const q of engine.getQuestions(state.session, lang)) {
      const a = q.previousAnswer;
      if (!a) continue;
      const answer = a.status === "answered"
        ? q.options.filter(o => a.values.includes(o.id)).map(o => o.label).join(", ")
        : q.states.find(o => o.id === a.status)?.label;
      el(notesBody, "p", (q.structureId ? nameOf(q.structureId) : q.text) + " · " + answer, "gd-fold-note");
    }
    if (/^https?:\/\//.test(item.sourceUrl)) {
      const a = el(notesBody, "a", t("Original case source ↗", "Özgün vaka kaynağı ↗", "Originalquelle ↗"));
      a.href = item.sourceUrl;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
    }
  }

  // ---- MAIN WORKSPACE RENDERER ----
  function renderStage(targetStage) {
    stage = targetStage;
    clearPage();
    saveSessionSnapshot();

    const totalCases = sessionQueue.length || data.ids.length;
    const displayNum = sessionIndex + 1;

    // Compact top bar: Exit + anatomical site + Case X / Y (never diagnosis!)
    const topbar = el(page, "div", null, "gd-topbar");
    btn(topbar, "← " + t("Overview", "Ana ekran", "Übersicht"), home, "ghost");
    const meta = el(topbar, "div", null, "gd-case-meta");
    const age = workflow.ageLabel(window.DOCUTIS_CASE_DETAILS[item.id]?.patientContext?.ageBand, lang);
    if (age) el(meta, "strong", age, "gd-age");
    if (item.anatomicalSite) el(meta, "span", item.anatomicalSite, "gd-site-pill");
    el(meta, "strong", t(`Case ${displayNum} / ${totalCases}`, `Vaka ${displayNum} / ${totalCases}`, `Fall ${displayNum} / ${totalCases}`));

    // Horizontal 3-stage progress indicator
    const stageList = el(page, "ol", null, "gd-stages");
    stageLabels().forEach((lbl, i) => {
      const li = el(stageList, "li", lbl, i < stage ? "is-done" : "");
      if (i === stage) li.setAttribute("aria-current", "step");
    });

    const layout = el(page, "div", null, "gd-layout");
    const media = el(layout, "section", null, "panel gd-media");

    const hasClinical = !!(item.clinical && !window.DOCUTIS_QUARANTINE.isHidden(item.clinical.src));
    if (hasClinical && stage === 2) {
      const mbar = el(media, "div", null, "gd-media-bar");
      const tabs = el(mbar, "div", null, "gd-tabs");
      [t("Dermoscopy", "Dermatoskopi", "Dermatoskopie"), t("Clinical", "Klinik", "Klinik")].forEach((lbl, i) => {
        const tb = btn(tabs, lbl, () => {
          paired = !!i;
          renderStage(stage);
        });
        tb.setAttribute("aria-pressed", String(paired === !!i));
      });
    }

    const activeImage = stage === 2 && paired && hasClinical ? item.clinical : item.image;
    const disclosed = stage === 2 && state.revealed;
    const mediaComp = stage === 1 && item.regions.length && engine.classifyCases([window.DOCUTIS_CASE_DETAILS[item.id]])[0].eligible.spatialExercise
      ? window.GUIDED_REGIONS.create(item.image, lang, state.regions, {
          candidates: engine.getQuestions(state.session, lang).map(q => q.structureId).filter(Boolean)
        })
      : viewer.create({
          id: activeImage.id,
          type: activeImage.type,
          src: activeImage.src,
          alt: disclosed ? (activeImage.alt || "") : ""
        }, { lang, disclosed, eager: true });

    activeComponents.push(mediaComp);
    media.append(mediaComp, viewer.imageCredit(activeImage, { blind: !disclosed }));

    // Show learner's optional personal pin in Stage 3 review if placed
    if (disclosed && !paired && state.regions?.point && item.image.dimensions) {
      const [x, y] = state.regions.point;
      const plane = mediaComp.querySelector(".dv-plane");
      if (plane) {
        const pin = el(plane, "span", null, "gd-pin");
        pin.style.left = (100 * x / item.image.dimensions.width) + "%";
        pin.style.top = (100 * y / item.image.dimensions.height) + "%";
      }
      el(media, "small", t("Your personal pin · unscored", "Kişisel işaretiniz · puanlanmaz", "Eigener Punkt · unbewertet"));
    }

    const workPanel = el(layout, "section", null, "panel gd-work");
    const navBar = el(null, "nav", null, "gd-actions");
    navBar.setAttribute("aria-label", t("Lesson controls", "Alıştırma kontrolleri", "Übungssteuerung"));

    if (stage < 2) {
      renderTask(workPanel, navBar);
      workPanel.append(navBar);
    } else if (!state.revealed) {
      renderStage3PreReveal(workPanel, navBar);
      workPanel.append(navBar);
    } else {
      renderStage3Review(workPanel, navBar);
    }
  }

  updateLocaleChrome();
  home();
})();
