(() => {
  "use strict";
  const $ = id => document.getElementById(id);
  const page = $("lesson");
  const data = window.DOCUTIS_GUIDED_DATA;
  const patterns = window.GUIDED_PATTERNS;
  const workflow = window.DOCUTIS_GUIDED_WORKFLOW;
  const viewer = window.DOCUTIS_VIEWER;
  const history = window.DOCUTIS_HISTORY;

  const STORAGE_KEY = "docutis-guided-v2";
  const LEGACY_KEY = "docutis-guided-v1";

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

  const brandTitle = () => t("Docutis – Guided Dermoscopy", "Docutis – Rehberli Dermatoskopi", "Docutis – Geführte Dermatoskopie");
  const shortTitle = () => t("Guided Dermoscopy", "Rehberli Dermatoskopi", "Geführte Dermatoskopie");
  const stageLabels = () => [
    t("1. Assessment", "1. Değerlendirme", "1. Beurteilung"),
    t("2. Structures", "2. Yapılar", "2. Strukturen"),
    t("3. Review", "3. Çözüm", "3. Auflösung")
  ];
  const confLabels = () => [
    { value: "low", label: t("Low", "Düşük", "Niedrig") },
    { value: "medium", label: t("Medium", "Orta", "Mittel") },
    { value: "high", label: t("High", "Yüksek", "Hoch") }
  ];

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
      answers: {},
      signs: {},
      regions: {},
      dx: "",
      confidence: null,
      revealed: false,
      subStep: 0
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
  let advanceTimer = null;
  let currentView = "home";

  function clearPage() {
    clearTimeout(advanceTimer);
    advanceTimer = null;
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
    el(hero, "div", "DOCUTIS ACADEMY", "kicker");
    el(hero, "h1", brandTitle());
    el(hero, "p", t(
      "Learn to recognise structures and systematically evaluate dermoscopic images.",
      "Dermatoskopik görüntüleri sistematik olarak değerlendirmeyi ve yapıları tanımayı öğrenin.",
      "Lernen Sie, Strukturen zu erkennen und dermatoskopische Bilder systematisch zu beurteilen."
    ));

    // Compact session length selector (5 cases | 10 cases)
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
      btn(mainActions, t("Continue previous session", "Önceki oturuma devam et", "Letzte Sitzung fortsetzen"),
        continueSession, "secondary");
    }

    // Secondary actions
    const secGrid = el(wrap, "section", null, "gd-secondary-grid");
    const addSec = (titleTxt, descTxt, action) => {
      const b = btn(secGrid, "", action, "gd-sec-card");
      el(b, "strong", titleTxt);
      el(b, "span", descTxt);
    };
    addSec(
      t("Structure practice", "Yapı alıştırması", "Strukturtraining"),
      t("Quick visual recognition with schematics", "Şemalarla hızlı görsel tanıma", "Kurzes visuelles Schematraining"),
      () => renderDrill(false)
    );
    addSec(
      t("Pattern library", "Patern kütüphanesi", "Musterbibliothek"),
      t(`${patterns.allIds.length} dermoscopic schematics & methodology`, `${patterns.allIds.length} dermatoskopik şema ve yöntem`, `${patterns.allIds.length} Schemata & Methodik`),
      renderLibrary
    );
    addSec(
      t("My progress", "İlerlemem", "Mein Fortschritt"),
      doneCount
        ? t(`${doneCount} of ${data.ids.length} cases reviewed`, `${doneCount} / ${data.ids.length} vaka incelendi`, `${doneCount} von ${data.ids.length} Fällen bearbeitet`)
        : t("Local study summary on this device", "Bu cihazdaki yerel çalışma özeti", "Lokale Lernübersicht auf diesem Gerät"),
      renderProgress
    );

    // Secondary collapsible manual case selection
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

  function renderDrill(findMode, queue = shuffle(patterns.allIds).slice(0, 8), idx = 0) {
    currentView = "drill";
    clearPage();
    const top = el(page, "div", null, "gd-topbar");
    btn(top, "← " + shortTitle(), home, "ghost");
    btn(top, findMode ? t("Switch: Name structure", "Mod: Yapıyı adlandır", "Modus: Struktur benennen")
      : t("Switch: Find schematic", "Mod: Şemayı bul", "Modus: Schema finden"),
      () => renderDrill(!findMode), "ghost");

    const panel = el(page, "section", null, "panel gd-drill");
    el(panel, "div", t("Structure practice", "Yapı alıştırması", "Strukturtraining") + ` · ${idx + 1} / ${queue.length}`, "kicker");
    const target = queue[idx];
    el(panel, "h2", findMode ? patterns.label(target, lang) : t("Which structure does this schematic show?", "Bu şema hangi yapıyı gösteriyor?", "Welche Struktur zeigt dieses Schema?"));
    if (!findMode) panel.append(patterns.icon(target));
    else el(panel, "p", t("Select the matching schematic illustration.", "Eşleşen şematik çizimi seçin.", "Wählen Sie die passende schematische Darstellung."), "muted");

    const grid = el(panel, "div", null, "gd-answers");
    const feedback = el(panel, "div");
    feedback.setAttribute("aria-live", "polite");
    const options = shuffle([target, ...shuffle(patterns.allIds.filter(k => k !== target)).slice(0, 3)]);
    options.forEach((id, j) => {
      const b = btn(grid, findMode ? "" : patterns.label(id, lang), () => {
        for (const node of grid.children) node.disabled = true;
        b.classList.add("chosen");
        grid.children[options.indexOf(target)].classList.add("correct");
        el(feedback, "strong", id === target ? t("Correct", "Doğru", "Richtig") : t("Expected structure", "Doğru yapı", "Gesuchte Struktur"));
        const card = patterns.card(target, lang, true);
        card.open = true;
        feedback.append(card);
        const more = idx + 1 < queue.length;
        btn(feedback, more ? t("Next structure →", "Sonraki yapı →", "Nächste Struktur →") : t("Back to start", "Başlangıca dön", "Zur Startseite"),
          () => more ? renderDrill(findMode, queue, idx + 1) : home(), "primary").focus();
      });
      if (findMode) {
        b.append(patterns.icon(id));
        el(b, "span", String.fromCharCode(65 + j));
      }
    });
  }

  // ---- PATTERN LIBRARY & SCIENTIFIC METHODOLOGY ----
  function renderLibrary() {
    currentView = "library";
    clearPage();
    const top = el(page, "div", null, "gd-topbar");
    btn(top, "← " + shortTitle(), home, "ghost");
    el(top, "strong", `${patterns.allIds.length} ` + t("schematics", "şema", "Schemata"));

    const wrap = el(page, "section", null, "panel");
    el(wrap, "div", t("VISUAL REFERENCE", "GÖRSEL BAŞVURU", "VISUELLE REFERENZ"), "kicker");
    el(wrap, "h1", t("Pattern library", "Patern kütüphanesi", "Musterbibliothek"));
    el(wrap, "p", t(
      "Original schematic illustrations for systematic dermoscopic learning. Schematics are teaching diagrams, never clinical photographs.",
      "Sistematik dermatoskopi eğitimi için özgün şematik çizimler. Şemalar eğitim diyagramıdır, klinik fotoğraf değildir.",
      "Original-Schemata für das systematische Dermatoskopie-Training. Schemata sind Lehrgrafiken, keine klinischen Fotografien."
    ), "muted");

    const langIdx = lang === "tr" ? 1 : lang === "de" ? 2 : 0;
    for (const group of patterns.groups) {
      const sec = el(wrap, "div", null, "gd-lib-group");
      el(sec, "h3", group.label[langIdx]);
      for (const id of group.items) {
        sec.append(patterns.card(id, lang, true));
      }
    }

    const meth = el(wrap, "details", null, "gd-fold");
    el(meth, "summary", t("Educational framework & scientific references", "Eğitim çerçevesi ve bilimsel kaynaklar", "Didaktisches Konzept & wissenschaftliche Quellen"));
    el(meth, "p", t(
      "Guided Dermoscopy combines Kittler's revised pattern analysis, Chaos and Clues, the two-step approach, International Dermoscopy Society (IDS) 2016 terminology, and site-specific pathways for facial, acral and nail-unit lesions. No single finding proves a diagnosis or excludes melanoma.",
      "Rehberli Dermatoskopi; Kittler'in gözden geçirilmiş patern analizi, Kaos ve İpuçları yaklaşımı, iki basamaklı algoritma, IDS 2016 terminolojisi ve yüz, akral, tırnak ünitesi özel yolaklarını birleştirir. Tek bir bulgu tek başına tanı koymaz veya melanomu dışlamaz.",
      "Die geführte Dermatoskopie verbindet Kittlers revidierte Musteranalyse, Chaos and Clues, den Zwei-Schritt-Algorithmus, die IDS-Terminologie (2016) sowie lokalisationsspezifische Pfade für Gesicht, Akren und Nageleinheit. Kein Einzelmerkmal beweist eine Diagnose oder schließt ein Melanom aus."
    ), "muted");
    for (const ref of workflow.REFERENCES) {
      const p = el(meth, "p");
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
    btn(top, "← " + shortTitle(), home, "ghost");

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
    const seenByStruct = {};

    for (const [, rec] of entries) {
      totalAttempts += rec.attempts || 1;
      if (typeof rec.correct === "boolean") {
        dxKnown++;
        if (rec.correct) dxMatched++;
      }
      if (rec.confidence && Object.hasOwn(confCounts, rec.confidence)) confCounts[rec.confidence]++;
      for (const id of rec.recognised || []) {
        totalRecognised++;
        seenByStruct[id] = (seenByStruct[id] || 0) + 1;
      }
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

    if (Object.keys(missedByStruct).length) {
      el(panel, "h3", t("Structures to review again", "Tekrar gözden geçirilecek yapılar", "Strukturen zum Wiederholen"));
      const reviewList = el(panel, "div", null, "gd-review-group");
      for (const [structId, count] of Object.entries(missedByStruct)) {
        const row = el(reviewList, "div", null, "gd-struct-row");
        row.append(patterns.icon(structId));
        const copy = el(row, "div");
        el(copy, "strong", patterns.label(structId, lang));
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
      item = record;
      state = targetState;
      paired = false;
      renderStage(targetStage);
    } catch (err) {
      if (seq !== requestSeq) return;
      clearPage();
      const box = el(page, "section", null, "panel");
      el(box, "p", t("This case could not be loaded.", "Bu vaka yüklenemedi.", "Dieser Fall konnte nicht geladen werden."));
      const row = el(box, "div", null, "gd-main-actions");
      btn(row, t("Retry", "Yeniden dene", "Erneut versuchen"), () => loadCase(id, targetStage, targetState), "primary");
      btn(row, shortTitle(), home, "secondary");
      console.warn(err);
    }
  }

  // ---- STAGE 1: STEP-BY-STEP SYSTEMATIC ASSESSMENT ----
  function renderStage1(workPanel, navBar) {
    const flow = workflow.getSteps(item.siteGroup, state.answers.pigmented_check, lang);
    const total = flow.steps.length;
    if (state.subStep >= total) state.subStep = total - 1;
    if (state.subStep < 0) state.subStep = 0;
    const current = flow.steps[state.subStep];

    // Substep progress indicator
    const subProg = el(workPanel, "div", null, "gd-subprogress");
    const bars = el(subProg, "div", null, "gd-subbars");
    for (let i = 0; i < total; i++) {
      const cls = i < state.subStep ? "is-done" : i === state.subStep ? "is-now" : "";
      el(bars, "span", null, cls);
    }
    el(subProg, "span", t(`Step ${state.subStep + 1} of ${total}`, `Adım ${state.subStep + 1} / ${total}`, `Schritt ${state.subStep + 1} von ${total}`), "gd-sublabel");

    el(workPanel, "p", flow.pathwayLabel, "gd-pathway-note");
    el(workPanel, "div", current.title, "kicker");
    el(workPanel, "h2", current.question, "gd-question");

    // Visual schematic chips for this step
    if (current.schemas.length) {
      const chips = el(workPanel, "div", null, "gdp-vchips");
      for (const sid of current.schemas) {
        chips.append(patterns.visualChip(sid, lang, false));
      }
    }

    // Response buttons (binary or visual multiple-choice cards)
    const optsWrap = el(workPanel, "div", null, "gd-binary");
    const savedVal = state.answers[current.id];

    for (const opt of current.options) {
      const optBtn = btn(optsWrap, "", () => {
        state.answers[current.id] = opt.value;
        workflow.syncStepToSigns(current, opt.value, state.signs);
        for (const node of optsWrap.children) node.setAttribute("aria-pressed", String(node === optBtn));
        saveSessionSnapshot();
        clearTimeout(advanceTimer);
        advanceTimer = setTimeout(() => {
          const updatedFlow = workflow.getSteps(item.siteGroup, state.answers.pigmented_check, lang);
          if (state.subStep + 1 < updatedFlow.steps.length) {
            state.subStep++;
            saveSessionSnapshot();
            renderStage(0);
          } else {
            saveSessionSnapshot();
            renderStage(1);
          }
        }, 180);
      }, "gd-opt-btn");
      optBtn.setAttribute("aria-pressed", String(savedVal === opt.value));
      if (opt.patternId) {
        const ic = patterns.icon(opt.patternId);
        ic.setAttribute("width", 44);
        ic.setAttribute("height", 44);
        optBtn.append(ic);
      }
      el(optBtn, "strong", opt.label);
    }

    // Optional collapsible explanation
    if (current.why) {
      const whyDet = el(workPanel, "details", null, "gd-why-box");
      el(whyDet, "summary", t("Why does this matter?", "Bu bulgu neden önemli?", "Warum ist das wichtig?"));
      el(whyDet, "p", current.why);
    }

    // Sticky bottom navigation (Back preserves selections; Next advances cleanly)
    if (state.subStep > 0) {
      btn(navBar, "← " + t("Previous", "Önceki", "Zurück"), () => {
        state.subStep--;
        saveSessionSnapshot();
        renderStage(0);
      });
    } else {
      btn(navBar, t("Home", "Ana ekran", "Start"), home);
    }
    const isLast = state.subStep + 1 >= total;
    btn(navBar, isLast ? t("Continue to structures →", "Yapılara geç →", "Weiter zu Strukturen →") : t("Next question →", "Sonraki soru →", "Nächste Frage →"), () => {
      if (isLast) renderStage(1);
      else {
        state.subStep++;
        saveSessionSnapshot();
        renderStage(0);
      }
    }, "primary");
  }

  // ---- STAGE 2: INTERACTIVE STRUCTURE RECOGNITION ----
  function renderStage2(workPanel, navBar, candidates) {
    el(workPanel, "div", t("STAGE 2 · VISUAL RECOGNITION", "2. AŞAMA · GÖRSEL TANIMA", "STUFE 2 · STRUKTURERKENNUNG"), "kicker");
    el(workPanel, "h2", t("Confirm key structures", "Temel yapıları doğrulayın", "Wichtige Strukturen bestätigen"));
    el(workPanel, "p", t(
      "Compare the dermoscopic image with these site-relevant schematics. Tap any schematic to inspect it larger.",
      "Dermatoskopik görüntüyü bu bölgeye özgü şemalarla karşılaştırın. Daha büyük görmek için şemaya dokunun.",
      "Vergleichen Sie das Dermatoskopiebild mit diesen lokalisationsbezogenen Schemata. Zum Vergrößern auf ein Schema tippen."
    ), "muted");

    const list = el(workPanel, "div", null, "gd-s2-list");
    const responseLabels = [
      [0, t("Yes, I see it", "Görüyorum", "Ja, erkennbar")],
      [1, t("No", "Görmüyorum", "Nein")],
      [2, t("Not sure", "Emin değilim", "Unsicher")]
    ];

    for (const sid of candidates) {
      const card = el(list, "div", null, "gd-s2-item");
      const head = el(card, "div", null, "gd-s2-head");
      head.append(patterns.icon(sid));
      const copy = el(head, "div", null, "gd-s2-head-text");
      el(copy, "strong", patterns.label(sid, lang));
      el(copy, "small", patterns.tip(sid, lang));
      btn(head, t("Enlarge", "Büyüt", "Zoom"), () => patterns.openLightbox(sid, lang, false), "gd-s2-zoom");

      const row = el(card, "div", null, "gd-s2-btns");
      for (const [val, lbl] of responseLabels) {
        const b = btn(row, lbl, () => {
          state.signs[sid] = val;
          for (const child of row.children) child.setAttribute("aria-pressed", String(child === b));
          saveSessionSnapshot();
        });
        b.setAttribute("aria-pressed", String(state.signs[sid] === val));
      }
    }

    btn(navBar, "← " + t("Assessment", "Değerlendirme", "Beurteilung"), () => {
      const flow = workflow.getSteps(item.siteGroup, state.answers.pigmented_check, lang);
      state.subStep = flow.steps.length - 1;
      saveSessionSnapshot();
      renderStage(0);
    });
    btn(navBar, t("Continue to diagnosis →", "Tanıya geç →", "Weiter zur Diagnose →"), () => {
      saveSessionSnapshot();
      renderStage(2);
    }, "primary");
  }

  // ---- STAGE 3: DIAGNOSIS & EXPLANATION ----
  function renderStage3PreReveal(workPanel, navBar) {
    el(workPanel, "div", t("STAGE 3 · CLINICAL SYNTHESIS", "3. AŞAMA · KLİNİK SENTEZ", "STUFE 3 · KLINISCHE EINORDNUNG"), "kicker");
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

    btn(navBar, "← " + t("Structures", "Yapılar", "Strukturen"), () => renderStage(1));
    revealBtn = btn(navBar, t("Reveal & review", "Yanıtı gör ve değerlendir", "Auflösen & auswerten"), () => {
      state.revealed = true;
      recordAttempt();
      saveSessionSnapshot();
      renderStage(2);
    }, "primary");
    revealBtn.disabled = !state.dx;
  }

  function recordAttempt() {
    const docIds = item.structures.map(s => s.id);
    const evalRes = workflow.evaluateStructures(docIds, state.signs);
    const prev = store.records[item.id];
    const ok = item.correctId === state.dx;
    store.records[item.id] = {
      attempts: (prev?.attempts || 0) + 1,
      answer: state.dx,
      correct: ok,
      confidence: state.confidence,
      recognised: evalRes.recognised,
      missed: evalRes.missed,
      uncertain: evalRes.uncertain,
      unanswered: evalRes.unanswered,
      lastAt: Date.now()
    };
    persist();
    // Isolate from blind assessment statistics in Focus/Blick.
    history?.expose?.(item.id, "case");
  }

  function renderStage3Review(workPanel, navBar) {
    const ok = item.correctId === state.dx;
    const chosenLabel = item.options.find(o => o.id === state.dx)?.label || "—";
    const confObj = confLabels().find(c => c.value === state.confidence);

    // 1 & 2. Recorded diagnosis + Learner's answer + Verification level
    const verdict = el(workPanel, "div", null, "gd-verdict" + (ok ? " is-match" : ""));
    el(verdict, "div", ok
      ? t("Matches recorded diagnosis", "Kayıtlı tanıyla uyumlu", "Stimmt mit der dokumentierten Diagnose überein")
      : t("Recorded diagnosis", "Kayıtlı tanı", "Dokumentierte Diagnose"), "kicker");
    el(verdict, "h2", item.diagnosis);

    const badges = el(verdict, "div", null, "gd-badge-row");
    el(badges, "span", (ok ? "✓ " : "") + t("Your answer: ", "Yanıtınız: ", "Ihre Wahl: ") + chosenLabel, "gd-badge " + (ok ? "good" : "warn"));
    if (confObj) el(badges, "span", t("Confidence: ", "Güven: ", "Sicherheit: ") + confObj.label, "gd-badge");
    const methodBadge = item.confirmationMethod === "histopathology"
      ? t("Histopathology reported by source", "Kaynakta histopatoloji bildirilmiş", "Histopathologie laut Quelle")
      : t("Clinical diagnosis in source", "Kaynaktaki klinik tanı", "Klinische Diagnose laut Quelle");
    el(badges, "span", methodBadge, "gd-badge");

    // 5 & 6. Key diagnostic clue / Why the diagnosis fits
    if (item.takeHomeRule) {
      const th = el(workPanel, "div", null, "gd-takehome");
      el(th, "strong", t("Key learning point", "Temel çıkarım", "Kernaussage"));
      el(th, "p", item.takeHomeRule);
    }
    el(workPanel, "p", item.reasoning);
    if (item.verification) el(workPanel, "small", item.verification);

    // 3 & 4. Recognised vs Missed documented structures
    const docIds = [...new Set(item.structures.map(s => s.id))];
    const evalRes = workflow.evaluateStructures(docIds, state.signs);

    if (evalRes.recognised.length) {
      el(workPanel, "h3", t("Correctly recognised structures", "Doğru tanıdığınız yapılar", "Richtig erkannte Strukturen") + ` (${evalRes.recognised.length})`);
      const g = el(workPanel, "div", null, "gd-review-group");
      for (const sid of evalRes.recognised) {
        const row = el(g, "div", null, "gd-struct-row");
        row.append(patterns.icon(sid));
        const copy = el(row, "div");
        el(copy, "strong", "✓ " + patterns.label(sid, lang));
        for (const s of item.structures.filter(x => x.id === sid)) if (s.note) el(copy, "p", s.note);
      }
    }

    const notYetFound = [...evalRes.missed, ...evalRes.uncertain, ...evalRes.unanswered];
    if (notYetFound.length) {
      el(workPanel, "h3", t("Documented structures to review", "Gözden geçirilecek kayıtlı yapılar", "Dokumentierte Strukturen zum Nachsehen") + ` (${notYetFound.length})`);
      const g = el(workPanel, "div", null, "gd-review-group");
      for (const sid of notYetFound) {
        const statusTag = evalRes.missed.includes(sid)
          ? t("Missed", "Gözden kaçtı", "Übersehen")
          : evalRes.uncertain.includes(sid)
            ? t("Marked uncertain", "Emin değilim", "Als unsicher markiert")
            : t("Not answered", "Yanıtlanmadı", "Nicht beantwortet");
        const row = el(g, "div", null, "gd-struct-row");
        row.append(patterns.icon(sid));
        const copy = el(row, "div");
        el(copy, "strong", `${patterns.label(sid, lang)} · ${statusTag}`);
        for (const s of item.structures.filter(x => x.id === sid)) if (s.note) el(copy, "p", s.note);
      }
    }

    if (evalRes.unassessed.length) {
      el(workPanel, "small",
        t("Other observations (not documented in this case; absence cannot be inferred): ",
          "Diğer gözlemler (bu vakada kayıtlı değil; yokluğu varsayılmaz): ",
          "Weitere Beobachtungen (in diesem Fall nicht dokumentiert; kein Ausschluss): ") +
        evalRes.unassessed.map(id => patterns.label(id, lang)).join(", "));
    }

    // 7. Why alternative diagnoses are less likely (collapsible)
    if (item.differentials.length) {
      const diffDet = el(workPanel, "details", null, "gd-fold");
      diffDet.open = !ok;
      el(diffDet, "summary", t("Why alternative diagnoses are less likely", "Diğer tanılar neden daha az olası?", "Warum Alternativdiagnosen weniger wahrscheinlich sind"));
      for (const d of item.differentials) {
        const row = el(diffDet, "div", null, "gd-diff-item");
        el(row, "strong", d.label);
        el(row, "p", d.reason);
      }
    }

    // 8. Common diagnostic trap (collapsible, only when documented)
    if (item.diagnosticTrap) {
      const trapDet = el(workPanel, "details", null, "gd-fold");
      el(trapDet, "summary", t("Common diagnostic trap", "Sık düşülen tanı tuzağı", "Häufige diagnostische Falle"));
      el(trapDet, "p", item.diagnosticTrap);
    }

    // Optional histopathology (ONLY when genuine verified histopathology exists on the case)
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

    // 9. Similar existing cases (collapsible)
    if (item.similarCases.length) {
      const simDet = el(workPanel, "details", null, "gd-fold");
      el(simDet, "summary", t("Similar existing cases", "Benzer mevcut vakalar", "Ähnliche Fälle im Bestand"));
      const simRow = el(simDet, "div", null, "gd-similar-row");
      for (const cid of item.similarCases) {
        const num = data.ids.indexOf(cid) + 1;
        btn(simRow, t(`Case ${num}`, `Vaka ${num}`, `Fall ${num}`) + " →", () => openSingleCase(cid), "secondary");
      }
    }

    // Assessment notes + Original source (collapsible)
    const notesDet = el(workPanel, "details", null, "gd-fold");
    el(notesDet, "summary", t("Your assessment notes & source", "Değerlendirme notlarınız ve kaynak", "Ihre Beobachtungen & Quelle"));
    const flow = workflow.getSteps(item.siteGroup, state.answers.pigmented_check, lang);
    for (const s of flow.steps) {
      const val = state.answers[s.id];
      const lbl = s.options.find(o => o.value === val)?.label || "—";
      el(notesDet, "p", `${s.title}: ${lbl}`, "muted");
    }
    if (/^https?:\/\//.test(item.sourceUrl)) {
      const a = el(notesDet, "a", t("Original case source ↗", "Özgün vaka kaynağı ↗", "Originalquelle ↗"));
      a.href = item.sourceUrl;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
    }

    // 10. Next case button
    btn(navBar, t("Home", "Ana ekran", "Start"), home);
    const hasNext = sessionIndex + 1 < sessionQueue.length;
    btn(navBar, hasNext ? t("Next case →", "Sonraki vaka →", "Nächster Fall →") : t("Session summary →", "Oturum özeti →", "Sitzungsübersicht →"), () => {
      if (hasNext) {
        sessionIndex++;
        loadCase(sessionQueue[sessionIndex], 0, freshState());
      } else {
        store.session = null;
        persist();
        renderProgress();
      }
    }, "primary");
  }

  // ---- MAIN WORKSPACE RENDERER ----
  function renderStage(targetStage) {
    stage = targetStage;
    clearPage();
    saveSessionSnapshot();

    const totalCases = sessionQueue.length || data.ids.length;
    const displayNum = sessionIndex + 1;

    // Compact top bar: Back + Case X of Y + anatomical site pill (never diagnosis!)
    const topbar = el(page, "div", null, "gd-topbar");
    btn(topbar, "← " + shortTitle(), home, "ghost");
    const meta = el(topbar, "div", null, "gd-case-meta");
    if (item.anatomicalSite) el(meta, "span", item.anatomicalSite, "gd-site-pill");
    el(meta, "strong", t(`Case ${displayNum} of ${totalCases}`, `Vaka ${displayNum} / ${totalCases}`, `Fall ${displayNum} von ${totalCases}`));

    // Horizontal 3-stage progress indicator
    const stageList = el(page, "ol", null, "gd-stages");
    stageLabels().forEach((lbl, i) => {
      const li = el(stageList, "li", lbl, i < stage ? "is-done" : "");
      if (i === stage) li.setAttribute("aria-current", "step");
    });

    const layout = el(page, "div", null, "gd-layout");
    const media = el(layout, "section", null, "panel gd-media" + (stage === 2 && state.revealed ? " is-stage3" : ""));

    const hasClinical = !!(item.clinical && !window.DOCUTIS_QUARANTINE.isHidden(item.clinical.src));
    if (hasClinical && stage !== 1) {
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

    const activeImage = paired && hasClinical ? item.clinical : item.image;
    const disclosed = stage === 2 && state.revealed;
    const candidates = workflow.stage2Candidates(item.siteGroup, state.answers.pigmented_check, item.structures);

    const mediaComp = stage === 1
      ? window.GUIDED_REGIONS.create(item.image, lang, state.regions, {
          candidates,
          onRecognise: (patternId, matched) => {
            if (matched) state.signs[patternId] = 0;
            saveSessionSnapshot();
          }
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
    const navBar = el(page, "nav", null, "gd-actions");
    navBar.setAttribute("aria-label", t("Lesson controls", "Alıştırma kontrolleri", "Übungssteuerung"));

    if (stage === 0) renderStage1(workPanel, navBar);
    else if (stage === 1) renderStage2(workPanel, navBar, candidates);
    else if (!state.revealed) renderStage3PreReveal(workPanel, navBar);
    else renderStage3Review(workPanel, navBar);
  }

  updateLocaleChrome();
  home();
})();
