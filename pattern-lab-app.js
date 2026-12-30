/* Pattern Recognition Lab: one entry point for the existing dermoscopy exercises, plus a short round
   Observe -> Identify -> Reveal -> Compare -> Transfer on the stored contrast pairs.
   Images, observations, diagnoses and evidence are read from contrast-lab-data.js and never rewritten here.
   The learner's description is compared by eye with the stored observation. It is not marked right or wrong,
   because the pairs carry no per-image answer key for structures. */
(function () {
  "use strict";
  const host = document.getElementById("patternLabApp");
  const continuity = window.DOCUTIS_CONTINUITY;
  if (!host || !continuity) return;

  const lang = () => ["tr", "de"].includes(document.documentElement.lang) ? document.documentElement.lang : "en";
  const say = words => words[{ en: 0, tr: 1, de: 2 }[lang()]];
  // Stored teaching text has English and Turkish; German comes from the shared dictionary.
  const stored = value => lang() === "tr" ? value.tr : lang() === "de" ? (value.de || window.DOCUTIS_LOCALE?.translate(value.en) || value.en) : value.en;

  const W = {
    title: ["Pattern Recognition Lab", "Patern Tanıma Laboratuvarı", "Mustererkennungslabor"],
    lead: [
      "Describe a lesion before you see its diagnosis, compare it with a second one, then try a new image.",
      "Tanıyı görmeden önce lezyonu tarif et, ikinci bir lezyonla karşılaştır, sonra yeni bir görüntüde dene.",
      "Beschreiben Sie eine Läsion vor der Diagnose, vergleichen Sie sie mit einer zweiten und üben Sie dann an einem neuen Bild."
    ],
    draft: [
      "Educational draft · clinician review required · no score",
      "Eğitim taslağı · hekim incelemesi gerekli · puan verilmez",
      "Lehrentwurf · ärztliche Prüfung ausstehend · keine Punktwertung"
    ],
    pick: ["What would you like to look for?", "Neye bakmak istersin?", "Worauf möchten Sie achten?"],
    start: ["Start round", "Tura başla", "Runde starten"],
    resume: ["Continue your round", "Tura devam et", "Runde fortsetzen"],
    finished: ["Round finished.", "Tur tamamlandı.", "Runde beendet."],
    map: ["Exercises by step", "Adımlara göre çalışmalar", "Übungen nach Schritt"],
    loading: ["Loading images…", "Görüntüler yükleniyor…", "Bilder werden geladen…"],
    failed: ["The images could not load.", "Görüntüler yüklenemedi.", "Die Bilder konnten nicht geladen werden."],
    retry: ["Try again", "Tekrar dene", "Erneut versuchen"],
    leave: ["← Lab overview", "← Laboratuvar", "← Laborübersicht"],
    pair: ["Pair", "Çift", "Paar"],
    steps: ["Steps", "Adımlar", "Schritte"],
    lesion: ["Lesion", "Lezyon", "Läsion"],
    next: ["Next", "İleri", "Weiter"],
    observe: [
      "Look at the whole image first. Then zoom in and follow colours, lines, dots and vessels from the centre to the edge.",
      "Önce görüntünün tamamına bak. Sonra yakınlaştır; renkleri, çizgileri, noktaları ve damarları merkezden kenara doğru izle.",
      "Betrachten Sie zuerst das ganze Bild. Vergrößern Sie dann und verfolgen Sie Farben, Linien, Punkte und Gefäße vom Zentrum zum Rand."
    ],
    ready: ["I have looked closely", "İnceledim", "Genau betrachtet"],
    identify: ["What can you see? Choose all that apply.", "Neler görüyorsun? Uygun olanların tümünü seç.", "Was erkennen Sie? Wählen Sie alles Zutreffende."],
    reveal: ["Show findings and diagnosis", "Bulguları ve tanıyı göster", "Befund und Diagnose zeigen"],
    noted: ["You noted", "Senin notun", "Ihre Beschreibung"],
    recorded: ["Recorded description", "Kayıtlı tarif", "Hinterlegte Beschreibung"],
    diagnosis: ["Source diagnosis", "Kaynak tanısı", "Quellendiagnose"],
    evidence: ["Evidence", "Kanıt", "Nachweis"],
    source: ["Open the source", "Kaynağı aç", "Quelle öffnen"],
    compareNext: ["Compare with another lesion", "Başka bir lezyonla karşılaştır", "Mit anderer Läsion vergleichen"],
    compare: [
      "Lesion B is new. How does its structure differ from lesion A?",
      "Lezyon B yeni. Yapısı Lezyon A'dan nasıl ayrılıyor?",
      "Läsion B ist neu. Worin unterscheidet sich ihre Struktur von Läsion A?"
    ],
    identifyB: ["What can you see in lesion B?", "Lezyon B'de neler görüyorsun?", "Was erkennen Sie in Läsion B?"],
    lesson: ["What to take away", "Akılda kalması gereken", "Das Wichtigste"],
    transferNext: ["Try a new image", "Yeni bir görüntüde dene", "An neuem Bild üben"],
    transfer: [
      "A different lesion, without hints. Use what you just compared.",
      "Farklı bir lezyon, ipucu yok. Az önce karşılaştırdıklarını kullan.",
      "Eine andere Läsion, ohne Hinweise. Nutzen Sie den Vergleich von eben."
    ],
    mixedTransfer: ["New topic. Describe this lesion independently.", "Yeni konu. Bu lezyonu bağımsız değerlendir.", "Neues Thema. Beurteilen Sie diese Läsion unabhängig."],
    noTransfer: [
      "No unused image is left. Continue with the transfer round.",
      "Kullanılmamış görüntü kalmadı. Transfer turuyla devam et.",
      "Es ist kein ungenutztes Bild mehr vorhanden. Weiter geht es mit der Transferrunde."
    ],
    nextPair: ["Next pair", "Sonraki çift", "Nächstes Paar"],
    finish: ["Finish round", "Turu bitir", "Runde beenden"],
    round: ["Open the blind transfer round", "Kör transfer turunu aç", "Verblindete Transferrunde öffnen"]
  };
  const STEPS = [
    ["Observe", "Gözlemle", "Betrachten"], ["Identify", "Tanımla", "Benennen"], ["Reveal", "Tanıyı aç", "Aufdecken"],
    ["Compare", "Karşılaştır", "Vergleichen"], ["Transfer", "Uygula", "Übertragen"]
  ];
  // The names match the module cards in studio.js and the headings of guided.html and transfer-practice.js.
  const MODULES = [
    [["guided.html", ["Guided dermoscopy", "Rehberli Dermatoskopi", "Geführte Dermatoskopie"], ["One case in four steps", "Dört adımda bir vaka", "Ein Fall in vier Schritten"]]],
    [["#patternExercise", ["Start with What You See", "Önce Gördüğünü Tarif Et", "Beginne mit dem Sichtbaren"], ["Name structures and vessels", "Yapıları ve damarları adlandır", "Strukturen und Gefäße benennen"]],
      ["#subtleClueModule", ["The Subtle Clue", "Silik İpucunu Fark Et", "Der diskrete Hinweis"], ["Find and locate a faint structure", "Silik yapıyı bul ve yerini işaretle", "Eine schwache Struktur finden und verorten"]]],
    [["#patternContextModule", ["Pattern and Context", "Patern ve Bağlam", "Muster und Kontext"], ["Add age, site and history before the diagnosis", "Tanıdan önce yaş, yerleşim ve öyküyü ekle", "Alter, Lokalisation und Verlauf vor der Diagnose"]]],
    [["#contrastLabModule", ["Melanoma and Its Mimics", "Melanom ve Taklitçileri", "Melanom und ähnliche Läsionen"], ["Choose between two similar lesions", "İki benzer lezyon arasında seçim yap", "Zwischen zwei ähnlichen Läsionen wählen"]],
      ["#pinkCaseModule", ["Beyond Pigment", "Pigmentin Ötesinde", "Jenseits des Pigments"], ["Vessels in pink lesions", "Pembe lezyonlarda damarlar", "Gefäße in rosa Läsionen"]]],
    [["#transferPracticeApp", ["Blind Transfer Round", "Kör Transfer Turu", "Verblindete Transferrunde"], ["New cases, diagnosis hidden", "Yeni vakalar, tanı gizli", "Neue Fälle, Diagnose verdeckt"]]]
  ];
  const THEMES = {
    all: ["Mixed", "Karışık", "Gemischt"],
    network: ["Pigment network", "Pigment ağı", "Pigmentnetz"],
    white: ["White structures", "Beyaz yapılar", "Weiße Strukturen"],
    follicles: ["Facial follicles", "Yüz folikülleri", "Gesichtsfollikel"],
    acral: ["Palms and soles", "El içi ve ayak tabanı", "Handflächen und Fußsohlen"]
  };
  const FINDINGS = {
    network: ["Brown network", "Kahverengi ağ", "Braunes Netz"],
    dark: ["Dark areas", "Koyu alanlar", "Dunkle Areale"],
    white: ["White lines or areas", "Beyaz çizgi veya alanlar", "Weiße Linien oder Areale"],
    follicles: ["Pigment around follicles", "Folikül çevresinde pigment", "Pigment um Follikel"],
    parallel: ["Parallel lines or bands", "Paralel çizgi veya bantlar", "Parallele Linien oder Bänder"],
    vessels: ["Vessels or pink areas", "Damarlar veya pembe alanlar", "Gefäße oder rosa Areale"],
    surface: ["Scale or crust", "Skuam veya krut", "Schuppung oder Kruste"],
    uncertain: ["Cannot assess", "Değerlendirilemiyor", "Nicht beurteilbar"]
  };

  let pairs = null, state = restore(), theme = state?.theme || "all", view = "home", notice = "", active = [], syncZoom = state?.syncZoom === true, loadToken = 0;

  /* ---- Session state: opaque record ids and the learner's own ticks, in the tab's shared Academy session. ---- */
  function restore() {
    const s = continuity.readSession().patternLab;
    const list = value => Array.isArray(value) && value.every(id => Object.hasOwn(FINDINGS, id));
    const ok = s && s.version === 1 && Object.hasOwn(THEMES, s.theme) && Array.isArray(s.order) && s.order.length &&
      s.order.every(id => typeof id === "string") && Number.isInteger(s.at) && s.at >= 0 && s.at < s.order.length &&
      Number.isInteger(s.step) && Number.isInteger(s.reached) && s.step >= 0 && s.step <= s.reached && s.reached < STEPS.length &&
      ["a", "b", "c"].every(key => list(s.notes?.[key])) &&
      // A damaged record must never open an answer that was not earned.
      (s.reached < 2 || s.notes.a.length) && (!s.openB || s.notes.b.length) && (!s.openC || s.notes.c.length) && (s.reached < 4 || s.openB);
    return ok ? s : null;
  }
  function save() { continuity.updateSession({ patternLab: state }); }

  function shuffle(items) {
    const copy = [...items];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }
  const pairById = id => pairs.find(pair => pair.id === id);

  const members = id => window.DOCUTIS_LESIONS?.members(id) || [id];
  const lesionIds = pair => pair.sides.flatMap(side => members(side.id));

  // A round is short and shows each lesion once. The other half of a topic is kept for the transfer images.
  function chooseRound() {
    const ready = shuffle(pairs.filter(pair => theme === "all" || pair.theme === theme));
    const size = Math.min(5, Math.ceil(ready.length / 2)), met = new Set(), chosen = [];
    for (const pair of ready) {
      const ids = lesionIds(pair);
      if (chosen.length === size || ids.some(id => met.has(id))) continue;
      chosen.push(pair.id);
      ids.forEach(id => met.add(id));
    }
    return chosen;
  }
  function openPair() {
    const topic = pairById(state.order[state.at]).theme;
    const met = new Set(state.order.flatMap(id => lesionIds(pairById(id))).concat(state.used.flatMap(members)));
    const free = pairs.flatMap(pair => pair.sides.map(side => ({ id: side.id, topic: pair.theme }))).filter(item => !met.has(item.id));
    const same = free.filter(item => item.topic === topic);
    Object.assign(state, {
      // Stored pairs list the melanoma first, so the order is drawn for each pair.
      syncZoom, flip: Math.random() < 0.5, transfer: shuffle(same.length ? same : free)[0]?.id || "",
      step: 0, reached: 0, openB: false, openC: false, notes: { a: [], b: [], c: [] }
    });
    if (state.transfer) state.used.push(state.transfer);
    save();
  }
  function begin() {
    syncZoom = false;
    const ids = chooseRound();
    if (!ids.length) { view = "failed"; draw(true); return; }
    state = { version: 1, theme, order: ids, at: 0, used: [] };
    openPair();
    view = "round";
    draw(true);
  }
  function lesions() {
    const pair = pairById(state.order[state.at]);
    const [a, b] = state.flip ? [pair.sides[1], pair.sides[0]] : pair.sides;
    return { pair, a, b, c: pairs.flatMap(item => item.sides).find(side => side.id === state.transfer) || null };
  }

  function validRound(s) {
    if (!Array.isArray(s.used) || s.order.length > 5 || typeof s.flip !== "boolean" ||
        typeof s.transfer !== "string" || s.used.length > s.at + Number(Boolean(s.transfer)) || (s.transfer && s.used.length !== s.at + 1) ||
        (s.transfer && s.used.at(-1) !== s.transfer)) return false;
    const seen = new Set();
    const add = id => {
      const ids = members(id);
      if (ids.some(key => seen.has(key))) return false;
      ids.forEach(key => seen.add(key));
      return true;
    };
    for (const id of s.order) {
      const pair = pairById(id);
      if (!pair || (s.theme !== "all" && s.theme !== pair.theme) ||
          !pair.sides.every(side => add(side.id))) return false;
    }
    const available = new Set(pairs.flatMap(pair => pair.sides.map(side => side.id)));
    return s.used.every(id => available.has(id) && add(id)) &&
      (Boolean(s.transfer) || [...available].every(id => seen.has(id)));
  }

  async function load() {
    if (pairs) return;
    await Promise.all([window.DOCUTIS_LOAD_VIEWER(), window.DOCUTIS_LOAD_CASES(["contrastdata"])]);
    const playable = window.DOCUTIS_QUARANTINE?.playable || (() => true);
    pairs = window.DOCUTIS_CONTRAST_LAB.filter(pair => playable(pair.sides.map(side => side.image)));
    // Records can change between visits: drop a saved round that names a pair no longer available.
    if (state && !validRound(state)) state = null;
  }
  async function enter(resume) {
    const token = ++loadToken;
    if (!pairs) { view = "loading"; draw(true); }
    try { await load(); } catch (error) {
      if (token !== loadToken) return;
      view = resume ? "failed-resume" : "failed";
      draw(true);
      return;
    }
    if (token !== loadToken) return;
    if (resume && state) { view = "round"; draw(true); } else begin();
  }

  /* ---- View helpers ---- */
  function el(parent, tag, cls, text) {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text) node.textContent = text;
    if (parent) parent.append(node);
    return node;
  }
  function button(parent, text, action, cls = "acf-btn") {
    const node = el(parent, "button", cls, text);
    node.type = "button";
    node.addEventListener("click", action);
    return node;
  }
  function heading(parent, text) {
    const node = el(parent, "h3", "apl-heading", text);
    node.tabIndex = -1;
    return node;
  }
  const lesionName = letter => say(W.lesion) + " " + letter;
  const imageOf = (side, letter, disclosed) => ({ ...side.image, type: "dermoscopy", alt: "", label: lesionName(letter), disclosed });

  function single(parent, side, letter, disclosed) {
    const image = imageOf(side, letter, disclosed);
    const viewer = window.DOCUTIS_VIEWER.create(image, { disclosed, eager: true, label: image.label });
    active.push(viewer);
    parent.append(viewer, window.DOCUTIS_VIEWER.imageCredit(image, { blind: !disclosed }));
    if (disclosed) seen(viewer, side);
    return viewer;
  }
  // A revealed case can no longer count as a blind attempt in Focus or Blickdiagnosen.
  function seen(viewer, side) {
    const stop = window.DOCUTIS_HISTORY?.observe(viewer.querySelector("img"), side.id, "contrast");
    if (stop) active.push({ dispose: stop });
  }

  function chips(parent, key, question, done, action) {
    const chosen = state.notes[key];
    const box = el(parent, "div", "apl-identify");
    const label = el(box, "p", "apl-question", question);
    label.id = "aplQuestion";
    const group = el(box, "div", "apl-chips");
    group.setAttribute("role", "group");
    group.setAttribute("aria-labelledby", label.id);
    const submit = button(null, done, action, "acf-btn is-primary is-wide");
    const buttons = Object.entries(FINDINGS).map(([id, words]) => {
      const chip = button(group, say(words), () => {
        const next = chosen.includes(id) ? chosen.filter(item => item !== id)
          : id === "uncertain" ? [id] : [...chosen.filter(item => item !== "uncertain"), id];
        chosen.splice(0, chosen.length, ...next);
        save();
        sync();
      }, "acf-btn apl-chip");
      return [id, chip];
    });
    function sync() {
      buttons.forEach(([id, chip]) => chip.setAttribute("aria-pressed", String(chosen.includes(id))));
      submit.disabled = !chosen.length;
    }
    box.append(submit);
    sync();
  }
  function facts(parent, side, key, letter) {
    const box = el(parent, "section", "acf-framework-card apl-facts");
    if (letter) el(box, "h4", "", lesionName(letter));
    const list = el(box, "dl");
    const row = (word, text, cls) => { el(list, "dt", "", say(word)); return el(list, "dd", cls, text); };
    row(W.noted, state.notes[key].map(id => say(FINDINGS[id])).join(", "));
    row(W.recorded, stored(side.observation));
    row(W.diagnosis, stored(side.label), "apl-diagnosis");
    const proof = row(W.evidence, stored(side.evidence) + " ");
    const link = el(proof, "a", "", say(W.source));
    link.href = side.source;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    return box;
  }
  function moduleLink(parent, [href, name, hint], cls = "acf-jump-btn apl-module") {
    const link = el(parent, "a", cls);
    link.href = href;
    const copy = el(link, "span");
    el(copy, "strong", "", say(name));
    if (hint) el(copy, "small", "", say(hint));
    el(link, "span", "", "→").setAttribute("aria-hidden", "true");
    link.addEventListener("click", () => leaveFor(href));
    return link;
  }
  function leaveFor(href) {
    if (href !== "#transferPracticeApp") return;
    // studio.js handles the jump itself. The round sits below the guided lessons, which draw later than the jump and push it down.
    window.DOCUTIS_LOAD_CASES(["lessons"]).then(() => requestAnimationFrame(() => {
      if (window.location.hash === href) document.querySelector(href)?.scrollIntoView({ block: "start" });
    }), () => {});
  }

  /* ---- Screens ---- */
  function home(wrap) {
    if (notice) el(wrap, "p", "apl-notice", say(W[notice])).setAttribute("role", "status");
    const setup = el(wrap, "section", "apl-setup");
    if (state) button(setup, say(W.resume) + " · " + say(THEMES[state.theme]) + " " + (state.at + 1) + "/" + state.order.length, () => enter(true), "acf-btn is-primary is-wide apl-resume");
    const label = el(setup, "p", "apl-question", say(W.pick));
    label.id = "aplTheme";
    const group = el(setup, "div", "apl-chips");
    group.setAttribute("role", "group");
    group.setAttribute("aria-labelledby", label.id);
    const options = Object.entries(THEMES).map(([id, words]) => {
      const chip = button(group, say(words), () => { theme = id; mark(); }, "acf-btn apl-chip");
      return [id, chip];
    });
    const mark = () => options.forEach(([id, chip]) => chip.setAttribute("aria-pressed", String(id === theme)));
    mark();
    button(setup, say(W.start), () => { notice = ""; enter(false); }, "acf-btn is-wide apl-start" + (state ? "" : " is-primary"));

    const map = el(wrap, "section", "apl-map");
    el(map, "h3", "", say(W.map));
    const list = el(map, "ol");
    MODULES.forEach((modules, index) => {
      const item = el(list, "li");
      el(item, "h4", "", say(STEPS[index]));
      modules.forEach(entry => moduleLink(item, entry));
    });
  }

  function round(wrap) {
    const { pair, a, b, c } = lesions();
    const bar = el(wrap, "div", "apl-bar");
    button(bar, say(W.leave), () => { view = "home"; draw(true); }, "acf-btn is-ghost apl-leave");
    el(bar, "span", "", say(W.pair) + " " + (state.at + 1) + " / " + state.order.length);
    const nav = el(wrap, "ol", "apl-steps");
    nav.setAttribute("aria-label", say(W.steps));
    STEPS.forEach((words, index) => {
      const step = button(el(nav, "li"), "", () => go(index), "apl-step");
      el(step, "span", "apl-step-no", String(index + 1));
      el(step, "span", "apl-step-name", say(words));
      step.disabled = index > state.reached;
      if (index === state.step) step.setAttribute("aria-current", "step");
    });

    const step = state.step;
    heading(wrap, say(STEPS[step]));
    if (step === 3) {
      if (!state.openB) el(wrap, "p", "apl-prompt", say(W.compare));
      const duo = window.DOCUTIS_VIEWER.createPair([imageOf(a, "A", true), imageOf(b, "B", state.openB)], { syncZoom, onSync: on => { syncZoom = on; state.syncZoom = on; save(); } });
      active.push(duo);
      wrap.append(duo);
      seen(duo.viewers[0], a);
      if (!state.openB) {
        chips(wrap, "b", say(W.identifyB), say(W.reveal), () => { state.openB = true; save(); draw(true); });
        return;
      }
      seen(duo.viewers[1], b);
      const grid = el(wrap, "div", "apl-duo");
      facts(grid, a, "a", "A");
      facts(grid, b, "b", "B");
      const lesson = el(wrap, "section", "acf-clue-box");
      el(lesson, "strong", "", say(W.lesson));
      el(lesson, "p", "", stored(pair.lesson));
      button(wrap, say(W.transferNext), () => go(4), "acf-btn is-primary is-wide");
      return;
    }

    const open = step === 2 || (step === 4 && state.openC);
    if (step === 0) el(wrap, "p", "apl-prompt", say(W.observe));
    if (step === 4 && !open) el(wrap, "p", "apl-prompt", say(!c ? W.noTransfer : pairs.some(p => p.theme === pairById(state.order[state.at]).theme && p.sides.some(side => side.id === c.id)) ? W.transfer : W.mixedTransfer));
    const area = el(wrap, "div", "apl-work");
    if (step < 4) single(el(area, "div"), a, "A", open);
    else if (c) single(el(area, "div"), c, "C", open);
    const panel = el(area, "div", "apl-panel");
    if (step === 0) button(panel, say(W.ready), () => go(1), "acf-btn is-primary is-wide");
    // The description is fixed once the diagnosis is visible.
    if (step === 1 && state.reached < 2) chips(panel, "a", say(W.identify), say(W.reveal), () => go(2));
    if (step === 1 && state.reached >= 2) {
      el(panel, "p", "apl-question", say(W.noted));
      el(panel, "p", "", state.notes.a.map(id => say(FINDINGS[id])).join(", "));
      button(panel, say(W.next), () => go(2), "acf-btn is-primary is-wide");
    }
    if (step === 2) {
      facts(panel, a, "a");
      button(panel, say(W.compareNext), () => go(3), "acf-btn is-primary is-wide");
    }
    if (step === 4) {
      if (c && !open) { chips(panel, "c", say(W.identify), say(W.reveal), () => { state.openC = true; save(); draw(true); }); return; }
      if (c) facts(panel, c, "c");
      const last = state.at + 1 >= state.order.length;
      button(panel, say(last ? W.finish : W.nextPair), last ? finish : () => { state.at += 1; openPair(); draw(true); }, "acf-btn is-primary is-wide");
      const link = el(panel, "a", "acf-btn is-wide", say(W.round));
      link.href = "#transferPracticeApp";
      link.addEventListener("click", () => leaveFor("#transferPracticeApp"));
    }
  }
  function go(step) {
    state.step = step;
    state.reached = Math.max(state.reached, step);
    save();
    draw(true);
  }
  function finish() {
    state = null;
    save();
    view = "home";
    notice = "finished";
    draw(true);
  }

  function draw(focus = false) {
    active.forEach(item => item.dispose());
    active = [];
    const wrap = el(null, "div", "ac-atlas apl");
    wrap.dataset.noTranslate = "";
    const head = el(wrap, "header", "apl-head");
    el(head, "h2", "apl-title", say(W.title)).tabIndex = -1;
    if (view === "home") el(head, "p", "aca-lead", say(W.lead));
    if (view === "home") home(wrap);
    else if (view === "round") round(wrap);
    else {
      const status = el(wrap, "p", "", say(view === "loading" ? W.loading : W.failed));
      status.setAttribute("role", "status");
      if (view !== "loading") button(wrap, say(W.retry), () => enter(view === "failed-resume"));
    }
    el(wrap, "p", "apl-draft", say(W.draft));
    host.replaceChildren(wrap);
    if (!focus) return;
    const target = wrap.querySelector(".apl-heading") || wrap.querySelector("h2");
    target.focus({ preventScroll: true });
    (wrap.querySelector(".apl-bar") || host).scrollIntoView({ block: "start" });
  }

  const styles = document.getElementById("academyModulesStyle");
  if (styles && !document.querySelector('link[href*="academy-modules.css"]')) document.head.append(styles.content.cloneNode(true));
  document.getElementById("docutisLanguage")?.addEventListener("change", () => draw());
  window.addEventListener("docutis:locale-ready", () => draw());
  draw();
}());
