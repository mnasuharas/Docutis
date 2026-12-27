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
      t(`${workflow.ids.length} dermoscopic schematics & methodology`, `${workflow.ids.length} dermatoskopik şema ve yöntem`, `${workflow.ids.length} Schemata & Methodik`),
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

  function renderDrill(findMode, queue = shuffle(workflow.ids).slice(0, 8), idx = 0) {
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
    el(panel, "h2", findMode ? nameOf(target) : t("Which structure does this schematic show?", "Bu şema hangi yapıyı gösteriyor?", "Welche Struktur zeigt dieses Schema?"));
    if (!findMode) panel.append(workflow.icon(target));
    else el(panel, "p", t("Select the matching schematic illustration.", "Eşleşen şematik çizimi seçin.", "Wählen Sie die passende schematische Darstellung."), "muted");

    const grid = el(panel, "div", null, "gd-answers");
    const feedback = el(panel, "div");
    feedback.setAttribute("aria-live", "polite");
    const options = shuffle([target, ...shuffle(workflow.ids.filter(k => k !== target)).slice(0, 3)]);
    options.forEach((id, j) => {
      const b = btn(grid, findMode ? "" : nameOf(id), () => {
        for (const node of grid.children) node.disabled = true;
        b.classList.add("chosen");
        grid.children[options.indexOf(target)].classList.add("correct");
        el(feedback, "strong", id === target ? t("Correct", "Doğru", "Richtig") : t("Expected structure", "Doğru yapı", "Gesuchte Struktur"));
        const card = education(target,true);
        card.open = true;
        feedback.append(card);
        const more = idx + 1 < queue.length;
        btn(feedback, more ? t("Next structure →", "Sonraki yapı →", "Nächste Struktur →") : t("Back to start", "Başlangıca dön", "Zur Startseite"),
          () => more ? renderDrill(findMode, queue, idx + 1) : home(), "primary").focus();
      });
      if (findMode) {
        b.append(workflow.icon(id));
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
    el(top, "strong", `${workflow.ids.length} ` + t("schematics", "şema", "Schemata"));

    const wrap = el(page, "section", null, "panel");
    el(wrap, "div", t("VISUAL REFERENCE", "GÖRSEL BAŞVURU", "VISUELLE REFERENZ"), "kicker");
    el(wrap, "h1", t("Pattern library", "Patern kütüphanesi", "Musterbibliothek"));
    el(wrap, "p", t(
      "Original schematic illustrations for systematic dermoscopic learning. Schematics are teaching diagrams, never clinical photographs.",
      "Sistematik dermatoskopi eğitimi için özgün şematik çizimler. Şemalar eğitim diyagramıdır, klinik fotoğraf değildir.",
      "Original-Schemata für das systematische Dermatoskopie-Training. Schemata sind Lehrgrafiken, keine klinischen Fotografien."
    ), "muted");

    const groups = new Map();
    for (const id of window.DOCUTIS_DERMO_KB.ids) {
      const family = engine.getStructure(id,lang).familyLabel;
      if (!groups.has(family)) groups.set(family,[]);
      groups.get(family).push(id);
    }
    for (const [family,ids] of groups) {
      const sec = el(wrap,"details",null,"gd-lib-group");
      el(sec,"summary",family+" · "+ids.length);
      for (const id of ids) sec.append(education(id,true));
    }
    const other = workflow.ids.filter(id=>!engine.getStructure(id,lang));
    const extra = el(wrap,"details",null,"gd-lib-group");
    el(extra,"summary",t("Other diagrams","Diğer şemalar","Weitere Schemata"));
    for (const id of other) extra.append(patterns.card(id,lang,true));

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

    const stats = engine.summarisePerformance(store.guidedAttempts || []).guided;
    for (const [group,label] of [[stats.first,t("First attempts","İlk denemeler","Erstversuche")],
        [stats.repeat,t("Repeats","Tekrarlar","Wiederholungen")]]) {
      if (group.recognitionRate !== null) addTile(Math.round(100*group.recognitionRate)+"%",label+" · "+t("Recognition","Yapı tanıma","Erkennung"));
    }
    if (Object.keys(missedByStruct).length) {
      el(panel, "h3", t("Structures to review again", "Tekrar gözden geçirilecek yapılar", "Strukturen zum Wiederholen"));
      const reviewList = el(panel, "div", null, "gd-review-group");
      for (const [structId, count] of Object.entries(missedByStruct)) {
        const row = el(reviewList, "div", null, "gd-struct-row");
        row.append(workflow.icon(structId));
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
        state.session = engine.createSession({caseId:id,anatomicalSite:item.anatomicalSiteRaw,
          modalities:["dermoscopy"],language:lang,presentation:"cards"});
      }
      if (!state.revealed) history?.append({caseId:id,source:"case",kind:"hint",token:"guided",hint:true,dermoscopy:true,additional:true});
      showQuestion();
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
  const engine = window.DOCUTIS_DERMOSCOPY_ENGINE;
  const nameOf = id => engine.getStructure(id,lang)?.name || patterns.label(id,lang);

  function education(id, revealed) {
    const tips = engine.getRecognitionTips(id,lang);
    if (!tips) return patterns.card(id,lang,revealed);
    const box = el(null,"details",null,"gdp-card");
    const heading = el(box,"summary");
    const icon = workflow.icon(id);
    if (icon) heading.append(icon);
    else el(heading,"span","·");
    el(heading,"strong",tips.name);
    const body = el(box,"div",null,"gd-lesson");
    const large = workflow.icon(id,true);
    if (large) body.append(large);
    el(body,"p",tips.definition);
    el(body,"p",tips.recognition);
    if (!revealed) return box;

    const entry = engine.getStructure(id,lang);
    if (entry.explanation?.text) {
      const why = el(body,"details",null,"gd-fold");
      el(why,"summary",t("Why does this structure form?","Bu yapı neden oluşur?","Wie entsteht diese Struktur?"));
      el(why,"p",entry.explanation.text);
      el(why,"small",entry.limitation);
    }
    const pair = workflow.paired(id);
    const pairs = entry.comparisons.map(ids=>engine.getComparison(...ids,lang));
    if (pair || pairs.length) {
      const compare = el(body,"details",null,"gd-fold");
      el(compare,"summary",t("Compare","Karşılaştır","Vergleichen"));
      if (pair) {
        const grid = el(compare,"div",null,"gd-pair");
        for (const row of pair) {
          const figure = el(grid,"figure");
          figure.append(workflow.visual(row,true));
          el(figure,"figcaption",workflow.name(row,lang));
        }
      }
      for (const c of pairs) {
        el(compare,"h3",c.structures.map(row=>row.name).join(" / "));
        el(compare,"p",c.keyDifference);
        el(compare,"small",c.recognitionTip);
      }
    }
    return box;
  }

  function showQuestion() {
    const q = engine.getNextQuestion(state.session,lang);
    const stopped = engine.getProgress(state.session).stopped;
    renderStage(stopped ? 0 : !q ? 2 : q.structureId ? 1 : 0);
  }

  function back() {
    state.session = engine.goBack(state.session);
    showQuestion();
  }

  function renderTask(work, nav) {
    const session = state.session;
    const q = engine.getNextQuestion(session,lang);
    const questions = engine.getQuestions(session,lang);
    const index = questions.findIndex(row => row.id === q?.id);
    if (engine.getProgress(session).stopped && !q) {
      el(work,"h2",t("Image not usable","Görüntü değerlendirilemiyor","Bild nicht beurteilbar"));
      btn(nav,t("Reassess","Yeniden değerlendir","Neu beurteilen"),back);
      btn(nav,t("Home","Ana ekran","Start"),home);
      return;
    }
    const deck = questions.filter(row => !!row.structureId === !!q.structureId);
    work.dataset.question = q.id;
    const pos = deck.findIndex(row=>row.id === q.id);
    const progress = el(work,"div",null,"gd-subprogress");
    el(progress,"small",(q.structureId ? t("Schematic","Şema","Schema") : q.screen.title) + " · " + (pos+1) + " / " + deck.length);
    const bars = el(progress,"div",null,"gd-subbars");
    deck.forEach((_,i)=>el(bars,"span",null,i<pos?"is-done":i===pos?"is-now":""));

    if (q.structureId) {
      const info = engine.getRecognitionTips(q.structureId,lang);
      const row = el(work,"div",null,"gd-target");
      row.append(workflow.icon(info.structureId));
      const copy = el(row,"div");
      el(copy,"h2",info.name);
      el(copy,"p",info.recognition);
    } else el(work,"h2",q.text,"gd-question");

    const submit = value => {
      if (state.session !== session) return;
      const next = engine.submitObservation(session,{questionId:q.id,value});
      const rows = engine.getQuestions(next,lang);
      const following = rows[rows.findIndex(row=>row.id===q.id)+1];
      state.session = following?.previousAnswer ? engine.goTo(next,following.id) : next;
      paired = false;
      showQuestion();
    };
    const multiple = q.type === "multiple";
    const selected = new Set(q.previousAnswer?.values || []);
    const buttons = el(work,"div",null,q.structureId ? "gd-s2-btns" : "gd-choices");
    const unsure = q.states.find(row=>row.id==="unsure");
    const options = q.structureId ? [
      {id:"yes",label:t("I see it","Görüyorum","Sichtbar")},
      {id:"no",label:t("I don’t see it","Görmüyorum","Nicht sichtbar")}, unsure
    ] : [...q.options,unsure];
    if (index > 0) btn(nav,"← "+t("Back","Geri","Zurück"),back,"ghost");
    else btn(nav,"← "+t("Home","Ana ekran","Start"),home,"ghost");
    const next = multiple && btn(nav,t("Continue","Devam","Weiter")+" →",()=>submit([...selected]),"primary");
    if (next) next.disabled = !selected.size;
    for (const option of options) {
      const b = btn(buttons,option.label,()=>{
        if (!multiple || option.id==="unsure") return submit(option.id);
        if (selected.has(option.id)) selected.delete(option.id);
        else {
          if (option.exclusive) selected.clear();
          else options.filter(o=>o.exclusive).forEach(o=>selected.delete(o.id));
          selected.add(option.id);
        }
        for (const child of buttons.children) child.setAttribute("aria-pressed",String(selected.has(child.dataset.value)));
        next.disabled = !selected.size;
      },"gd-opt-btn");
      b.dataset.value=option.id;
      b.setAttribute("aria-pressed",String(selected.has(option.id) || q.previousAnswer?.status===option.id));
    }
    if (q.structureId || q.hint) {
      const more = el(work,"details",null,"gd-why-box");
      el(more,"summary",t("Look closer","Yakından incele","Genauer ansehen"));
      if (q.structureId) {
        more.append(workflow.icon(q.structureId,true));
        el(more,"p",engine.getRecognitionTips(q.structureId,lang).definition);
      } else el(more,"p",q.hint);
    }
  }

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

    btn(navBar, "← " + t("Structures", "Yapılar", "Strukturen"), back);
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
      engine.revealCase(engine.getCaseEvidence(source),source),{language:lang});
  }

  function recordAttempt() {
    const result = feedback();
    const prev = store.records[item.id];
    const attempt = engine.createAttempt({caseId:item.id,mode:"guided",previousAttempts:prev?.attempts || 0,
      diagnosis:{chosen:state.dx,correct:item.correctId},confidence:state.confidence,feedback:result});
    const ids = rows => rows.map(row => row.structureId);
    store.records[item.id] = {
      ...prev, attempts:attempt.attemptNumber, answer:state.dx, correct:attempt.diagnosis.correct,
      confidence:state.confidence, recognised:ids(result.confirmedObservations), missed:ids(result.missedDocumented),
      uncertain:ids(result.uncertainObservations), unanswered:ids(result.notAsked), lastAt:Date.now()
    };
    store.guidedAttempts = [...(store.guidedAttempts || []),attempt];
    history?.append({...engine.toHistoryContract(attempt,history.token()),source:"case"});
    history?.expose(item.id,"case");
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

    const result = feedback();
    for (const key of ["confirmedObservations","missedDocumented","uncertainObservations","contradicted",
      "agreedAbsences","probableObservations","documentedUncertain","notAsked","unassessable","notJudged"]) {
      for (const row of result[key]) {
        const group = el(workPanel,"div",null,"gd-outcome");
        el(group,"small",row.message);
        group.append(education(row.structureId,true));
      }
    }
    for (const limit of result.limits) el(workPanel,"small",limit.text);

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
    for (const q of engine.getQuestions(state.session,lang)) {
      const a = q.previousAnswer;
      if (!a) continue;
      const answer = a.status === "answered" ? q.options.filter(o=>a.values.includes(o.id)).map(o=>o.label).join(", ")
        : q.states.find(o=>o.id===a.status)?.label;
      el(notesDet,"p",(q.structureId ? nameOf(q.structureId) : q.text)+" · "+answer,"muted");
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
    btn(topbar, "← "+t("Exit","Çık","Beenden"), home, "ghost");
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
    const media = el(layout, "section", null, "panel gd-media" + (stage === 2 && !state.revealed ? " is-choice" : ""));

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
          candidates: engine.getQuestions(state.session,lang).map(q=>q.structureId).filter(Boolean)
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

    if (stage < 2) renderTask(workPanel, navBar);
    else if (!state.revealed) renderStage3PreReveal(workPanel, navBar);
    else renderStage3Review(workPanel, navBar);
  }

  updateLocaleChrome();
  home();
})();
