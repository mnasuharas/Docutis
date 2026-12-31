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
  const diagnosis = (s, id) => { const dx = data.photos[id].dx; return say(dx === "a" || dx === "b" ? s[dx] : data.other[dx]); };
  const BASIS = {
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
      modificationStatus: m.changes === "none" ? "unmodified" : "cropped" }, { blind }));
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

    const box = el(main, "section");
    el(box, "h2", t("All pairs", "Tüm çiftler", "Alle Paare"));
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
    if (done.length) btn(box, t("Delete progress", "İlerlemeyi sil", "Fortschritt löschen"), e => {
      if (!e.target.dataset.sure) { e.target.dataset.sure = "1"; e.target.textContent = t("Delete all progress now?", "Tüm ilerleme silinsin mi?", "Wirklich alles löschen?"); return; }
      state = engine.clean(null, stations);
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
