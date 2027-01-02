/* Fine Distinctions: two similar photos, one separating feature, then the same pair again with new photos.
   Content: vergleich-data.js. Rules: vergleich-engine.js. Progress stays in this browser. */
(() => {
  "use strict";
  const $ = s => document.querySelector(s);
  const KEY = "docutis-vergleich-v1";
  const read = key => { try { return localStorage.getItem(key); } catch { return null; } };
  const save = (key, value) => { try { localStorage.setItem(key, value); } catch { /* private browsing */ } };
  const params = new URLSearchParams(location.search);
  const lang = [params.get("lang"), read("docutis-language")].find(code => ["de", "tr", "en"].includes(code)) || "en";
  const t = (en, tr, de) => ({ en, tr, de })[lang];
  const say = text => text[{ de: 0, tr: 1, en: 2 }[lang]];
  const engine = window.DOCUTIS_VERGLEICH_ENGINE, data = window.DOCUTIS_VERGLEICH, history = window.DOCUTIS_HISTORY;
  const media = new Map(window.DOCUTIS_VERGLEICH_MEDIA.map(m => [m.id, m]));
  const main = $("main");
  const name = t("Fine Distinctions", "İnce Ayrım", "Trennschärfe");

  document.documentElement.lang = lang;
  document.title = name + " · Docutis Academy";
  const setDark = on => { document.body.classList.toggle("dark", on); document.documentElement.classList.toggle("ac-dark", on); };
  setDark(read("docutis-ac-mode") === "dark");
  $("#theme").ariaLabel = t("Switch theme", "Tema değiştir", "Design wechseln");
  $("#theme").onclick = () => { setDark(!document.body.classList.contains("dark")); save("docutis-ac-mode", document.body.classList.contains("dark") ? "dark" : "light"); };
  $("#language").value = lang.toUpperCase();
  $("#language").ariaLabel = t("Language", "Dil", "Sprache");
  $("#language").onchange = e => { const code = e.target.value.toLowerCase(); save("docutis-language", code); location.search = "?lang=" + code; };
  $("footer").textContent = t("AI-assisted educational draft, clinician review required. The diagnosis under each photo is the one documented in its source. Not for clinical decisions.",
    "Yapay zekâ destekli eğitim taslağı, hekim incelemesi bekliyor. Fotoğrafların altındaki tanı kaynağında belgelenen tanıdır. Klinik karar için kullanma.",
    "KI-gestützter Lernentwurf, die ärztliche Prüfung steht noch aus. Die Diagnose unter jedem Foto ist die der Quelle. Nicht für klinische Entscheidungen.");

  const el = (parent, tag, text, cls) => {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    if (cls) node.className = cls;
    parent?.append(node);
    return node;
  };
  const btn = (parent, text, fn, cls) => {
    const node = el(parent, "button", text, cls);
    node.type = "button";
    node.onclick = fn;
    return node;
  };

  // Rounds that need a photo on hold are left out. A pair needs a first attempt and a transfer check.
  const onHold = id => window.DOCUTIS_QUARANTINE?.isHidden(media.get(id).src);
  const stations = data.stations.filter(s => !s.trials.slice(0, 2).some(x => x.photos.some(onHold)))
    .map(s => ({ ...s, trials: s.trials.filter(x => !x.photos.some(onHold)) }));
  let stored = null;
  try { stored = JSON.parse(read(KEY)); } catch { /* damaged entry */ }
  let state = engine.clean(stored, stations);
  const persist = () => save(KEY, JSON.stringify(state));
  const station = id => stations.find(s => s.id === id);
  const diagnosis = (s, id) => {
    const { label, dx } = data.photos[id];
    return say(label || (dx === "a" || dx === "b" ? s[dx] : data.other[dx]));
  };
  const BASIS = {
    path: ["Histopathology reported in the article", "Makalede bildirilen histopatoloji", "Histopathologie laut Fallbericht"],
    cohort: ["Histology required for melanomas in this study", "Çalışmaya yalnızca histolojik doğrulamalı melanomlar alınmış", "Histologische Bestätigung als Einschlusskriterium für Melanome"],
    sample: ["One spot biopsied, cluster followed over time", "Kümedeki tek odaktan biyopsi ve izlem", "Biopsie eines einzelnen Flecks und Verlaufskontrolle der Gruppe"],
    stable: ["Dermoscopy and at least five years of stability, no biopsy", "Dermoskopi ve en az beş yıl stabil seyir, biyopsi yok", "Dermatoskopie und mindestens fünf Jahre stabiler Verlauf ohne Biopsie"],
    matrix: ["Matrix biopsy showed melanosis without atypia. The drug association is clinical.", "Matriks biyopsisinde atipisiz melanoz. İlaç ilişkisi klinik değerlendirmeye dayanıyor.", "Matrixbiopsie mit Melanose ohne Atypien. Der Arzneimittelbezug ist klinisch begründet."],
    viral: ["HSV PCR from vesicles", "Vezikülden HSV PCR", "HSV-PCR aus Bläschen"],
    support: ["Clinical course and supportive histopathology", "Klinik seyir ve destekleyici histopatoloji", "Klinischer Verlauf und stützende Histopathologie"],
    micro: ["Clinical findings, blister culture and sequencing", "Klinik bulgular, bül sıvısı kültürü ve dizileme", "Klinik, Kultur aus Blasenflüssigkeit und Sequenzierung"],
    bp: ["Histology and BP180/BP230 antibodies. Direct immunofluorescence was inconclusive.", "Histoloji ve BP180/BP230 antikorları. Direkt immünfloresan değerlendirilememiş.", "Histologie und BP180/BP230-Antikörper. Direkte Immunfluoreszenz nicht beurteilbar."],
    systemic: ["Clinical course with detachment and mucosal involvement beyond this view. No biopsy reported.", "Kadraj dışında epidermal ayrışma ve mukoza tutulumu ile klinik tanı. Biyopsi bildirilmemiş.", "Klinische Diagnose mit Ablösung und Schleimhautbefall außerhalb des Bildes. Keine Biopsie angegeben."],
    dress: ["Drug history, fever, liver tests, eosinophilia and an arm biopsy", "İlaç öyküsü, ateş, karaciğer testleri, eozinofili ve koldan alınan biyopsi", "Arzneimittelanamnese, Fieber, Leberwerte, Eosinophilie und Biopsie am Arm"],

    histo: ["Biopsy", "Biyopsi", "Biopsie"], dif: ["Biopsy and direct immunofluorescence", "Biyopsi ve direkt immünofloresan", "Biopsie und direkte Immunfluoreszenz"],
    clin: ["Clinical diagnosis", "Klinik tanı", "Klinische Diagnose"], myc: ["Mycology", "Mikolojik inceleme", "Mykologie"], cult: ["Culture", "Kültür", "Kultur"],
    pcr: ["Biopsy and PCR", "Biyopsi ve PCR", "Biopsie und PCR"], us: ["Venous ultrasound", "Venöz ultrason", "Venensonographie"], lab: ["CK and myositis antibodies", "CK ve miyozit antikorları", "CK und Myositis-Antikörper"],
    patch: ["Patch test", "Yama testi", "Epikutantest"], sero: ["Serology", "Seroloji", "Serologie"], wood: ["Clinical, with Wood light", "Klinik, Wood ışığıyla", "Klinisch, mit Wood-Licht"],
    doc: ["As documented in the source", "Kaynakta belgelendiği gibi", "Wie in der Quelle dokumentiert"] };
  const OPEN = t("The photo alone cannot settle it", "Yalnızca fotoğrafla karar verilemez", "Vom Foto allein nicht zu entscheiden");

  function clear(focusOn) {
    $(".dv-dialog[open]")?.close();
    main.replaceChildren();
    scrollTo(0, 0);
    if (focusOn) requestAnimationFrame(() => $(focusOn)?.focus({ preventScroll: true }));
  }
  // The library counts these cases as seen, so they never enter its blind statistics.
  function expose(id) {
    const caseId = media.get(id).caseId;
    if (!caseId || !history) return;
    history.append({ kind: "reference", caseId, source: "contrast" });
    history.expose(caseId, "contrast");
  }

  /* One photo. Before the answer nothing in the page names its diagnosis or its article. */
  function photo(parent, ids, index, open, title) {
    const m = media.get(ids[index]), letter = "AB"[index] || "";
    const figure = el(parent, "figure", null, "vg-photo");
    const frame = btn(figure, "", () => window.DOCUTIS_VIEWER.openModal(ids.map((id, i) => ({
      id: "vergleich-" + id, src: media.get(id).src, type: "clinical", label: title ? title(id) : t("Photo ", "Fotoğraf ", "Foto ") + "AB"[i],
      alt: open ? say(data.photos[id].note) : "", blindAlt: t("Clinical photo", "Klinik fotoğraf", "Klinisches Foto")
    })), { lang, disclosed: open, title: name, initialIndex: index }), "vg-frame");
    const img = el(frame, "img");
    img.width = m.width;
    img.height = m.height;
    img.decoding = "async";
    img.alt = open ? say(data.photos[ids[index]].note) : t("Photo ", "Fotoğraf ", "Foto ") + letter + t(", clinical photo", ", klinik fotoğraf", ", klinisches Foto");
    img.onerror = () => { frame.hidden = true; el(figure, "p", t("Photo unavailable. Check the connection and reload.", "Fotoğraf yüklenemedi. Bağlantıyı kontrol edip yenile.", "Foto fehlt. Verbindung prüfen und neu laden."), "vg-missing"); };
    img.src = m.src;
    el(frame, "span", t("Enlarge", "Büyüt", "Vergrößern"), "vg-zoom");
    return figure;
  }
  function credit(parent, id, blind) {
    const m = media.get(id);
    parent.append(window.DOCUTIS_VIEWER.imageCredit({ creator: m.credit, sourceUrl: m.sourceUrl, license: m.license, licenseUrl: m.licenseUrl,
      modificationStatus: m.changes === "none" ? "unmodified" : m.changes === "re-encoded" ? "other-described" : "cropped" }, { blind }));
  }

  // Quick comparisons ask for the published case, never a definitive diagnosis.
  const owner = new Map();
  for (const s of stations) for (const trial of s.trials) for (const id of trial.photos) owner.set(id, s);
  const pool = Object.values(data.quickGroups || {}).flatMap(group => group.split(" "))
    .filter(key => key.split("-").every(id => media.has(id) && !onHold(id) && (owner.has(id) || data.photos[id]?.label)));
  const seenKey = KEY + "-quick";
  function seenPairs() {
    try {
      const keys = JSON.parse(read(seenKey));
      return new Set(Array.isArray(keys) ? keys.filter(k => pool.includes(k)) : []);
    } catch { return new Set(); }
  }

  const cardKey = KEY + "-cards";
  const topics = {
    scalp: ["Kopfhaut und Haare", "Saç ve saçlı deri", "Hair and scalp"],
    rings: ["Ringförmige Herde", "Halkalı lezyonlar", "Annular lesions"],
    leg: ["Rötung und Purpura", "Eritem ve purpura", "Erythema and purpura"],
    wound: ["Blasen und Ulzera", "Büller ve ülserler", "Blisters and ulcers"],
    hands: ["Akren und lineare Herde", "Akral ve çizgisel lezyonlar", "Acral and linear lesions"],
    rash: ["Flecken und Plaques", "Makül ve plaklar", "Macules and plaques"],
    nail: ["Nagelveränderungen und Tumoren", "Tırnak değişiklikleri ve tümörleri", "Nail changes and tumours"],
    pigment: ["Pigment und Knoten", "Pigment ve nodüller", "Pigment and nodules"]
  };
  const galleries = Object.entries(data.quickGroups || {}).map(([key, group]) => ({
    title: say(topics[key]), ids: [...new Set(group.split(" ").filter(k => pool.includes(k)).flatMap(k => k.split("-")))]
  }));
  function schedule() {
    try {
      const raw = JSON.parse(read(cardKey));
      return Object.fromEntries(Object.entries(raw || {}).filter(([id, due]) =>
        Number.isFinite(due) && galleries.some(g => g.ids.includes(id))));
    } catch { return {}; }
  }
  function card(id, recall = false) {
    const group = galleries.find(g => g.ids.includes(id));
    if (!group) return;
    const dialog = el(document.body, "dialog", null, "vg-card");
    dialog.setAttribute("aria-labelledby", "vg-card-title");
    dialog.onclose = () => { dialog.remove(); if (recall) home(); };
    const top = el(dialog, "div", null, "vg-bar");
    el(top, "strong", group.title);
    btn(top, t("Close", "Kapat", "Schließen"), () => dialog.close(), "vg-quiet");
    const title = el(dialog, "h2", t("Recall the diagnosis", "Tanıyı hatırla", "Diagnose abrufen"));
    title.id = "vg-card-title";
    const view = el(dialog, "div");
    const label = x => diagnosis(owner.get(x), x);
    function revealCard() {
      title.textContent = label(id);
      view.replaceChildren();
      const ids = [id, ...group.ids.filter(x => x !== id)];
      const strip = el(view, "div", null, "vg-strip");
      function add(x) {
        const fig = photo(strip, [x], 0, true, label);
        expose(x);
        el(fig, "small", label(x));
        credit(fig, x, false);
      }
      ids.slice(0, 3).forEach(add);
      if (ids.length > 3) btn(view, t(`Show all ${ids.length} photos`, `${ids.length} fotoğrafın tümünü göster`, `Alle ${ids.length} Fotos anzeigen`), e => {
        ids.slice(3).forEach(add);
        e.currentTarget.remove();
      }, "vg-all");
      const sections = [];
      const row = el(view, "div", null, "row");
      for (const open of [true, false]) btn(row, open ? t("Expand all", "Tümünü aç", "Alle öffnen") : t("Collapse all", "Tümünü kapat", "Alle schließen"),
        () => sections.forEach(section => section.open = open), "vg-quiet");
      function section(text, open = false) {
        const box = el(view, "details");
        box.open = open;
        sections.push(box);
        el(box, "summary", text);
        return box;
      }
      el(section(t("Visible findings", "Görünür bulgular", "Sichtbarer Befund"), true), "p", say(data.photos[id].note));
      const related = pool.filter(k => k.split("-").includes(id)).map(k => k.split("-").find(x => x !== id));
      const compare = section(t("Compare cases", "Vakaları karşılaştır", "Fälle vergleichen"));
      for (const x of related) {
        el(compare, "strong", label(x));
        el(compare, "p", say(data.photos[x].note));
        credit(compare, x, false);
      }
      if (owner.has(id) && ["a","b"].includes(data.photos[id].dx)) teaching(section(say(owner.get(id).title)), owner.get(id));
      const source = section(t("Diagnosis and source", "Tanı dayanağı ve kaynak", "Diagnose und Quelle"));
      el(source, "p", words(BASIS[data.photos[id].basis]));
      credit(source, id, false);
      el(view, "h3", t("Review again in", "Tekrar zamanı", "Wiederholen in"));
      const choices = el(view, "div", null, "vg-times");
      for (const [minutes, text] of [[10,t("10 min","10 dk","10 Min.")],[1440,t("1 day","1 gün","1 Tag")],[4320,t("3 days","3 gün","3 Tage")],[10080,t("1 week","1 hafta","1 Woche")]]) {
        btn(choices, text, () => {
          save(cardKey, JSON.stringify({ ...schedule(), [id]: Date.now() + minutes * 60000 }));
          dialog.close();
        });
      }
    }
    if (recall) {
      photo(view, [id], 0, false);
      btn(view, t("Reveal", "Yanıtı göster", "Auflösen"), revealCard, "primary");
    } else revealCard();
    dialog.showModal();
  }

  function quickStart() {
    const seen = seenPairs();
    if (seen.size === pool.length) seen.clear();
    const keys = engine.quickDeck(pool, seen);
    const run = { at: 0, items: keys.map(key => ({ key, ids: engine.shuffle(key.split("-")), target: engine.shuffle(key.split("-"))[0] })) };
    function show() {
      const item = run.items[run.at], { ids, target, outcome } = item;
      clear("#vg-quick");
      bar(run);
      const title = el(main, "h1", null, "vg-question");
      title.id = "vg-quick";
      title.tabIndex = -1;
      const label = id => diagnosis(owner.get(id), id);
      if (!outcome) {
        el(title, "small", t("Which case had this reported diagnosis?", "Kaynakta hangi vaka bu tanıyla bildirildi?", "Welcher Fall wurde so beschrieben?"));
        el(title, "strong", label(target));
        el(main, "small", t("Match the case report. Some diagnoses require findings outside the photograph.",
          "Yayımlanmış vakayı eşleştir. Bazı tanılar fotoğraf dışında ek bulgular gerektirir.",
          "Ordne den publizierten Fall zu. Manche Diagnosen erfordern zusätzliche Befunde."));
      } else {
        title.className = "vg-result vg-" + outcome;
        title.textContent = (outcome === "uncertain" ? t("Published case", "Yayımlanan vaka", "Publizierter Fall") : outcome === "right" ? t("Correct", "Doğru", "Richtig") : t("Correct answer", "Doğru yanıt", "Richtige Antwort")) +
          " · " + "AB"[ids.indexOf(target)] + " · " + label(target);
      }
      const pair = el(main, "div", null, "vg-pair vg-quick");
      const picks = [];
      ids.forEach((id, i) => {
        const fig = photo(pair, ids, i, !!outcome, outcome ? label : undefined);
        if (outcome) {
          if (id === target) fig.classList.add("vg-match");
          caption(fig, owner.get(id), id, "AB"[i]);
        } else {
          const pick = btn(fig, t("Photo ", "Fotoğraf ", "Foto ") + "AB"[i], () => {
            item.outcome = id === target ? "right" : "wrong";
            ids.forEach(expose);
            seen.add(item.key);
            save(seenKey, JSON.stringify([...seen]));
            show();
          }, "vg-choice");
          pick.disabled = true;
          picks.push(pick);
        }
      });
      if (!outcome) {
        const images = [...pair.querySelectorAll("img")];
        const ready = () => {
          if (images.every(img => img.complete && img.naturalWidth)) picks.forEach(b => b.disabled = false);
        };
        images.forEach(img => img.addEventListener("load", ready));
        ready();
        const hint = el(main, "details", null, "card");
        el(hint, "summary", t("Show a clue", "İpucu göster", "Hinweis zeigen"));
        hint.ontoggle = () => {
          if (hint.open && !hint.querySelector("p")) el(hint, "p", say(data.photos[target].note).split(" (")[0]);
        };
        btn(main, OPEN, () => {
          item.outcome = "uncertain";
          ids.forEach(expose);
          show();
        }, "vg-quiet");
        btn(main, t("Skip", "Atla", "Überspringen"), next, "vg-quiet");
      } else {
        btn(main, run.at + 1 < keys.length ? t("Next", "Sonraki", "Weiter") : t("Finish", "Bitir", "Abschließen"), next, "primary");
      }
    }
    function next() {
      if (++run.at < keys.length) return show();
      clear("#vg-end");
      const title = el(main, "h1", t("Round complete", "Tur tamamlandı", "Runde beendet"));
      title.id = "vg-end";
      title.tabIndex = -1;
      const answered = run.items.filter(i => i.outcome && i.outcome !== "uncertain");
      const correct = answered.filter(i => i.outcome === "right").length;
      el(main, "p", t("Answered", "Yanıtlanan", "Beantwortet") + " " + answered.length + " / " + keys.length +
        " · " + t("Correct", "Doğru", "Richtig") + " " + correct);
      btn(main, t("New round", "Yeni tur", "Neue Runde"), quickStart, "primary");
      btn(main, t("Overview", "Genel bakış", "Übersicht"), home, "vg-quiet");
    }
    show();
  }

  function begin(run) {
    state.run = run;
    persist();
    round();
  }
  function home() {
    clear();
    const now = Date.now(), done = Object.keys(state.progress);
    const intro = el(main, "section", null, "vg-intro");
    el(intro, "h1", name).tabIndex = -1;
    el(intro, "p", t("Two similar photos. Which feature separates them?", "Birbirine benzeyen iki fotoğraf. Onları hangi özellik ayırır?", "Zwei ähnliche Fotos. Welches Merkmal trennt sie?"), "vg-lead");
    el(intro, "p", t("Every pair comes twice: once now and later with new photos. That shows whether you learned the feature or just the picture.",
      "Her çift iki kez gelir: önce bir fotoğraf çiftiyle, sonra yeni fotoğraflarla. Böylece özelliği mi, yoksa yalnızca görüntüyü mü öğrendiğini görürsün.",
      "Jedes Paar kommt zweimal, beim zweiten Mal mit neuen Fotos. So merkst du, ob du das Merkmal gelernt hast oder nur das Bild."));
    el(intro, "p", t("Some rounds cannot be settled by a photo. Saying so is then the right answer.",
      "Bazı turlarda fotoğraf karar için yetmez. O zaman doğru yanıt da budur.",
      "Manche Runden lassen sich vom Foto allein nicht entscheiden. Dann ist genau das die richtige Antwort."));
    const row = el(intro, "div", null, "row");
    if (state.run) btn(row, t("Continue round", "Tura devam et", "Runde fortsetzen") + " (" + (state.run.at + 1) + "/" + state.run.items.length + ")", round, "primary");
    const count = Math.min(5, stations.length);
    btn(row, t(`Practise ${count} pairs`, `${count} çift çalış`, `${count} Paare üben`), () => begin(engine.mixed(stations, state.progress, Date.now(), count)), state.run ? "" : "primary");

    const cards = schedule();
    const due = Object.keys(cards).sort((a,b) => cards[a] - cards[b]).filter(id => cards[id] <= now);
    if (pool.length) {
      const quick = el(main, "section", null, "card vg-short");
      const total = new Set(pool.flatMap(k => k.split("-"))).size;
      el(quick, "h2", t("Quick comparisons", "Hızlı karşılaştırma", "Schnellvergleich"));
      el(quick, "p", t(`${pool.length} comparisons · ${total} photos`, `${pool.length} eşleşme · ${total} fotoğraf`, `${pool.length} Vergleiche · ${total} Fotos`));
      el(quick, "p", t("Match the published case to its diagnosis. A photo alone may be inconclusive.",
        "Tanıyı kaynakta bildirilen vakayla eşleştir. Fotoğraf tek başına tanı için yeterli olmayabilir.",
        "Ordne die Diagnose dem publizierten Fall zu. Ein Foto allein reicht dafür nicht immer aus."));
      btn(quick, t("Start quick round", "Hızlı turu başlat", "Schnellrunde starten"), quickStart, "primary");
    }
    if (due.length) btn(main, t("Review cards", "Kartları tekrarla", "Karten wiederholen") + " (" + due.length + ")", () => card(due[0], true), "primary");
    const box = el(main, "section");
    el(box, "h2", t("Detailed comparisons", "Ayrıntılı karşılaştırmalar", "Ausführliche Vergleiche"));
    const list = el(box, "ul", null, "vg-list");
    for (const s of stations) {
      const e = state.progress[s.id], item = el(list, "li");
      const text = el(item, "div");
      el(text, "strong", say(s.a) + " · " + say(s.b));
      el(text, "small", !e ? t("Not tried yet", "Henüz çalışılmadı", "Noch nicht geübt") : e.due <= now ? t("Due again", "Tekrar zamanı", "Wieder fällig")
        : t("Next on ", "Sonraki: ", "Wieder am ") + date(e.due));
      const actions = el(item, "div", null, "row");
      btn(actions, t("Practise", "Çalış", "Üben"), () => begin(engine.single(stations, s.id))).ariaLabel = t("Practise", "Çalış", "Üben") + ": " + say(s.title);
      btn(actions, t("Read", "Oku", "Nachlesen"), () => reference(s.id)).ariaLabel = t("Read", "Oku", "Nachlesen") + ": " + say(s.title);
    }
    el(box, "small", t("Progress stays on this device.", "İlerleme bu cihazda kalır.", "Der Fortschritt bleibt auf diesem Gerät."));
    if (done.length || seenPairs().size || Object.keys(cards).length) btn(box, t("Delete progress", "İlerlemeyi sil", "Fortschritt löschen"), e => {
      if (!e.target.dataset.sure) { e.target.dataset.sure = "1"; e.target.textContent = t("Delete all progress now?", "Tüm ilerleme silinsin mi?", "Wirklich alles löschen?"); return; }
      state = engine.clean(null, stations);
      save(seenKey, "[]");
      save(cardKey, "{}");
      persist();
      home();
    }, "vg-quiet");
  }
  const date = at => new Intl.DateTimeFormat(lang, { day: "numeric", month: "long" }).format(at);

  function bar(run) {
    const top = el(main, "div", null, "vg-bar");
    el(top, "p", t("Comparison ", "Karşılaştırma ", "Vergleich ") + (run.at + 1) + " / " + run.items.length);
    btn(top, t("Overview", "Genel bakış", "Übersicht"), home, "vg-quiet");
    const progress = el(main, "progress");
    progress.max = run.items.length;
    progress.value = run.at + (run.items[run.at].outcome ? 1 : 0);
    progress.ariaLabel = t("Progress", "İlerleme", "Fortschritt");
  }
  function round() {
    const run = state.run, item = run.items[run.at], s = station(item.s), trial = s.trials[item.t];
    const ids = item.flip ? [...trial.photos].reverse() : trial.photos;
    if (item.outcome) return reveal(item, s, trial, ids);
    clear("#vg-question");
    bar(run);
    const question = el(main, "h1", null, "vg-question");
    question.id = "vg-question";
    question.tabIndex = -1;
    question.append(t("Which photo fits ", "Hangi fotoğraf şu tanıya uyuyor: ", "Welches Foto passt zu "));
    el(question, "strong", say(s[trial.ask]));
    question.append("?");
    const pair = el(main, "div", null, "vg-pair");
    const picks = [];
    const choice = (parent, value, text) => picks.push([value, btn(parent, text, () => {
      item.pick = value;
      persist();
      paint();
      steps.scrollIntoView({ block: "nearest", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    }, "vg-choice")]);
    ids.forEach((id, i) => {
      const figure = photo(pair, ids, i, false);
      choice(figure, id, t("Photo ", "Fotoğraf ", "Foto ") + "AB"[i]);
    });
    const others = el(main, "div", null, "vg-others");
    choice(others, "both", t("Both photos", "İkisi de", "Beide Fotos"));
    choice(others, "open", OPEN);

    const steps = el(main, "section", null, "vg-steps");
    el(steps, "h2", t("What separates the two best?", "İkisini en iyi ne ayırır?", "Was trennt die beiden am besten?"));
    el(steps, "p", say(s.a) + " · " + say(s.b), "vg-sub");
    const cues = item.cues.map(i => [i, btn(steps, say(s.cues[i].text), () => { item.cue = i; persist(); paint(); }, "vg-choice")]);
    const commit = el(steps, "div", null, "vg-commit");
    const finish = sure => { item.sure = sure; item.outcome = engine.judge(trial, item.pick, data.photos); persist(); round(); };
    btn(commit, t("I am sure", "Eminim", "Ich bin sicher"), () => finish(true), "primary");
    btn(commit, t("I am not sure", "Emin değilim", "Ich bin unsicher"), () => finish(false));
    const credits = el(main, "div", null, "vg-credits");
    ids.forEach(id => credit(credits, id, true));
    function paint() {
      for (const [value, node] of picks) node.setAttribute("aria-pressed", String(item.pick === value));
      for (const [value, node] of cues) node.setAttribute("aria-pressed", String(item.cue === value));
      steps.hidden = item.pick === null;
      commit.hidden = item.cue === null;
    }
    paint();
  }

  const VERDICT = {
    right: ["Correct.", "Doğru.", "Richtig."],
    cautious: ["The images favour one response, without establishing the diagnosis.", "Görüntüler bir yanıtı destekliyor, kesin tanı koydurmuyor.", "Die Bilder sprechen für eine Antwort, ohne die Diagnose zu sichern."],
    bold: ["True, but the photo does not prove it.", "Doğru çıktı, ama fotoğraf bunu kanıtlamıyor.", "Das stimmt, aber das Foto beweist es nicht."],
    wrong: ["Not quite.", "Tam değil.", "Das passt nicht."]
  };
  const words = list => t(...list);
  function answerLine(trial, s, ids) {
    const dx = say(s[trial.ask]);
    if (trial.kind === "open") return t("The photos cannot settle it.", "Fotoğraflar karar için yetmiyor.", "Die Fotos entscheiden es nicht.");
    if (trial.kind === "twins") return t(`Both photos show ${dx}.`, `İki fotoğrafta da tanı: ${dx}.`, `Beide Fotos zeigen: ${dx}.`);
    return dx + ": " + t("photo ", "fotoğraf ", "Foto ") + "AB"[ids.indexOf(trial.photos[0])] + ".";
  }
  function reveal(item, s, trial, ids) {
    const run = state.run;
    ids.forEach(expose);
    clear("#vg-result");
    bar(run);
    const head = el(main, "section", null, "vg-result vg-" + item.outcome);
    const title = el(head, "h1", words(VERDICT[item.outcome]) + " " + answerLine(trial, s, ids));
    title.id = "vg-result";
    title.tabIndex = -1;
    if (trial.note) el(head, "p", say(trial.note));
    if (item.outcome === "wrong" && item.sure) el(head, "p", t("You were sure. This pair will come back early.", "Emindin. Bu çift erken geri gelecek.", "Du warst dir sicher. Dieses Paar kommt früh wieder."));
    if (item.outcome === "right" && s.cues[item.cue].role !== "key") el(head, "p", t("Right choice, but revisit the distinguishing feature.", "Seçim doğru. Ayırt edici özelliği tekrar gözden geçir.", "Richtig gewählt. Prüfe das entscheidende Merkmal erneut."));
    else if (item.outcome === "right" && !item.sure) el(head, "p", t("Right but unsure: the pair stays in short repetition.", "Doğru ama emin değildin: çift kısa aralıkla tekrarlanır.", "Richtig, aber unsicher: Das Paar bleibt in kurzer Wiederholung."));

    const pair = el(main, "div", null, "vg-pair");
    ids.forEach((id, i) => caption(photo(pair, ids, i, true), s, id, "AB"[i]));

    const key = s.cues.find(c => c.role === "key"), chosen = s.cues[item.cue];
    const cue = el(main, "section", null, "card vg-cue");
    el(cue, "p", t("What separates them", "Onları ayıran", "Was sie trennt"), "tag");
    el(cue, "h2", say(key.text));
    el(cue, "p", say(key.why));
    if (chosen !== key) {
      const own = el(cue, "p", null, "vg-own");
      el(own, "strong", t("Your choice: ", "Senin seçimin: ", "Deine Wahl: ") + say(chosen.text) + ". ");
      own.append(say(chosen.why));
    }
    const fold = el(main, "details", null, "vg-more");
    fold.open = item.t === 0;
    el(fold, "summary", t("Comparison, trap and next step", "Karşılaştırma, tuzak ve sonraki adım", "Vergleich, Falle und nächster Schritt"));
    teaching(fold, s);
    const next = el(main, "div", null, "vg-next");
    const last = run.at === run.items.length - 1;
    btn(next, last ? t("Show result", "Sonucu göster", "Auswertung zeigen") : t("Next comparison", "Sonraki karşılaştırma", "Nächster Vergleich"), () => {
      if (last) return results();
      run.at++;
      persist();
      round();
    }, "primary");
  }
  function caption(figure, s, id, letter) {
    const cap = el(figure, "figcaption");
    el(cap, "strong", (letter ? letter + " · " : "") + diagnosis(s, id));
    el(cap, "span", say(data.photos[id].note));
    el(cap, "small", t("Established by: ", "Tanı dayanağı: ", "Gesichert durch: ") + words(BASIS[data.photos[id].basis]));
    if (galleries.some(g => g.ids.includes(id))) btn(cap, t("Study card", "Bilgi kartı", "Karteikarte"), () => card(id), "vg-study");
    credit(figure, id, false);
  }
  function teaching(parent, s) {
    const table = el(parent, "table", null, "vg-table");
    const top = el(el(table, "thead"), "tr");
    el(top, "td");
    for (const side of ["a", "b"]) el(top, "th", say(s[side])).scope = "col";
    const body = el(table, "tbody");
    for (const row of s.rows) {
      const line = el(body, "tr", null, row.same ? "vg-same" : "");
      el(line, "th", say(row.name)).scope = "row";
      for (const side of ["a", "b"]) el(line, "td", say(row[side])).dataset.side = say(s[side]);
      if (row.same) el(line.firstChild, "small", t("no help", "ayırt ettirmez", "trennt nicht"));
    }
    el(parent, "h3", t("Trap", "Tuzak", "Falle"));
    el(parent, "p", say(s.trap));
    el(parent, "h3", t("Next step", "Sonraki adım", "Nächster Schritt"));
    el(parent, "p", say(s.next));
    const sources = el(parent, "details");
    el(sources, "summary", t("Sources", "Kaynaklar", "Quellen"));
    for (const ref of s.refs) {
      const [label, doi] = data.refs[ref], a = el(el(sources, "p"), "a", label);
      a.href = "https://doi.org/" + doi;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
    }
  }

  const SHORT = {
    right: [["Right and sure", "Doğru ve emin", "Richtig und sicher"], ["Right, unsure", "Doğru, emin değil", "Richtig, unsicher"]],
    cautious: [["Too careful", "Fazla temkinli", "Zu vorsichtig"], ["Too careful", "Fazla temkinli", "Zu vorsichtig"]],
    bold: [["Decided too early", "Erken karar", "Zu früh festgelegt"], ["Decided too early", "Erken karar", "Zu früh festgelegt"]],
    wrong: [["Wrong but sure", "Yanlış ama emin", "Falsch, aber sicher"], ["Wrong, unsure", "Yanlış, emin değil", "Falsch, unsicher"]]
  };
  function results() {
    const run = state.run, rows = engine.summary(run);
    state.progress = engine.finish(run, state.progress, Date.now(), stations);
    state.run = null;
    persist();
    clear("#vg-end");
    const title = el(main, "h1", t("What to take away", "Aklında kalsın", "Das nimmst du mit"));
    title.id = "vg-end";
    title.tabIndex = -1;
    if (rows.some(r => r.slip)) el(main, "p", t("Pairs where you were sure and wrong come first. They teach the most.", "Emin olup yanıldığın çiftler başta. En çok onlar öğretir.", "Paare, bei denen du sicher und falsch lagst, stehen oben. Sie lehren am meisten."), "vg-lead");
    const list = el(main, "ol", null, "vg-results");
    for (const { id, items } of rows) {
      const s = station(id), item = el(list, "li", null, "card");
      el(item, "h2", say(s.a) + " · " + say(s.b));
      const steps = el(item, "p", null, "vg-path");
      items.forEach((i, n) => {
        if (n) steps.append(" → ");
        el(steps, "span", (n === 0 ? t("First: ", "İlk: ", "Zuerst: ") : t("New photos: ", "Yeni fotoğraflar: ", "Neue Fotos: ")) + words(SHORT[i.outcome][i.sure ? 0 : 1]), "vg-mark vg-" + i.outcome);
      });
      if (items.some(i => i.outcome !== "right" || !i.sure)) el(item, "p", say(s.cues.find(c => c.role === "key").why));
      const foot = el(item, "div", null, "row");
      el(foot, "small", t("Next on ", "Sonraki: ", "Wieder am ") + date(state.progress[id].due), "push");
      btn(foot, t("Read", "Oku", "Nachlesen"), () => reference(id)).ariaLabel = t("Read", "Oku", "Nachlesen") + ": " + say(s.title);
    }
    const row = el(main, "div", null, "row");
    btn(row, t("New round", "Yeni tur", "Neue Runde"), () => begin(engine.mixed(stations, state.progress, Date.now(), Math.min(5, stations.length))), "primary");
    btn(row, t("Overview", "Genel bakış", "Übersicht"), home);
  }

  function reference(id) {
    const s = station(id);
    clear("#vg-read");
    const top = el(main, "div", null, "vg-bar");
    el(top, "p", say(s.title));
    btn(top, t("Overview", "Genel bakış", "Übersicht"), home, "vg-quiet");
    const title = el(main, "h1", say(s.a) + " · " + say(s.b), "vg-question");
    title.id = "vg-read";
    title.tabIndex = -1;
    const key = s.cues.find(c => c.role === "key"), cue = el(main, "section", null, "card vg-cue");
    el(cue, "p", t("What separates them", "Onları ayıran", "Was sie trennt"), "tag");
    el(cue, "h2", say(key.text));
    el(cue, "p", say(key.why));
    const all = [...new Set(s.trials.flatMap(x => x.photos))];
    for (const [heading, ids] of [[say(s.a), all.filter(x => data.photos[x].dx === "a")], [say(s.b), all.filter(x => data.photos[x].dx === "b")],
      [t("Looks similar, is something else", "Benzer görünür, başka bir hastalıktır", "Sieht ähnlich aus, ist etwas anderes"), all.filter(x => !["a", "b"].includes(data.photos[x].dx))]]) {
      if (!ids.length) continue;
      el(main, "h2", heading);
      const grid = el(main, "div", null, "vg-pair vg-grid");
      ids.forEach(x => { caption(photo(grid, [x], 0, true, () => diagnosis(s, x)), s, x, ""); expose(x); });
    }
    teaching(el(main, "section"), s);
    const next = el(main, "div", null, "row");
    btn(next, t("Practise this pair", "Bu çifti çalış", "Dieses Paar üben"), () => begin(engine.single(stations, id)), "primary");
    btn(next, t("Overview", "Genel bakış", "Übersicht"), home);
  }
  if (!stations.length) { clear(); el(main, "h1", name); el(main, "p", t("No photos are available at the moment.", "Şu anda kullanılabilir fotoğraf yok.", "Zurzeit sind keine Fotos verfügbar.")); }
  else home();
})();
