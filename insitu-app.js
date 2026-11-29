/* In Situ Hunter: clue cards, facial lentigo maligna clues, a spaced-repetition quiz and a bedside decision card.
   Data and the quiz engine load the first time the screen opens, so the home page stays light.
   The module shows only text from insitu-data.js and never describes the structures of an individual image. */
(function () {
  "use strict";
  const root = document.getElementById("inSituApp");
  if (!root) return;
  const STAMP = "is-1";
  const SCRIPTS = ["insitu-data.js", "insitu-images.js", "insitu-engine.js"];
  const PARTS = ["clues", "face", "quiz", "card"];
  const lang = () => document.documentElement.lang === "tr" ? "tr" : "en";
  const pick = pair => pair[lang()];
  const say = (en, tr) => lang() === "tr" ? tr : en;

  let data, images, engine, byId;
  let state;
  const view = { part: "clues", quizView: "practice", current: null, answered: null, session: null, forced: null, loading: false, failed: false };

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

  function loadScripts() {
    if (window.DOCUTIS_INSITU && window.DOCUTIS_INSITU_IMAGES && window.DOCUTIS_INSITU_ENGINE) return Promise.resolve();
    return SCRIPTS.reduce((chain, name) => chain.then(() => new Promise((resolve, reject) => {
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
    if (source.note) add(li, "span", " " + source.note, "insitu-muted");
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
  }
  function usedSources(blocks) {
    const keys = [];
    blocks.forEach(block => (block.sources || []).forEach(key => { if (!keys.includes(key)) keys.push(key); }));
    return keys;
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
      chips(card, mimic.sources);
    });
    sourceList(panel, usedSources([].concat(data.faceClues, data.inverse.mimics, [data.inverse])));
  }

  function renderCard(panel) {
    const card = data.decisionCard;
    add(panel, "p", pick(card.intro), "insitu-lead");
    const steps = add(panel, "ol", null, "insitu-steps");
    card.steps.forEach(step => {
      const li = add(steps, "li", null, "insitu-step");
      add(li, "h4", pick(step.title));
      const list = add(li, "ul", null, "insitu-checklist");
      step.items.forEach((item, index) => {
        const row = add(list, "li");
        const label = add(row, "label");
        const box = add(label, "input", null, null, { type: "checkbox" });
        box.id = "insitu-check-" + step.id + "-" + index;
        add(label, "span", pick(item));
      });
      chips(li, step.sources);
    });
    add(panel, "h3", pick(data.ui.headings.checklistLeads), "insitu-subtitle");
    const outcomes = add(panel, "div", null, "insitu-grid insitu-outcomes");
    card.outcomes.forEach(outcome => {
      const box = add(outcomes, "article", null, "insitu-card insitu-outcome insitu-outcome-" + outcome.id);
      add(box, "h4", pick(outcome.title), "insitu-card-title");
      add(box, "p", pick(outcome.summary), "insitu-lead");
      const list = add(box, "ul");
      outcome.items.forEach(item => add(list, "li", pick(item)));
      if (outcome.cautions) {
        add(box, "h5", pick(data.ui.headings.cautions));
        const cautions = add(box, "ul", null, "insitu-cautions");
        outcome.cautions.forEach(item => add(cautions, "li", pick(item)));
      }
      chips(box, outcome.sources);
    });
    add(panel, "p", pick(card.caution), "insitu-callout");
    sourceList(panel, usedSources([].concat(card.steps, card.outcomes)));
  }

  // ---- Quiz -------------------------------------------------------------
  const percent = value => new Intl.NumberFormat(lang() === "tr" ? "tr-TR" : "en-GB", { style: "percent", maximumFractionDigits: 0 }).format(value);
  function interval(box) {
    const minutes = engine.BOX_MINUTES[box - 1];
    if (minutes < 60) return say("about " + minutes + " minutes", "yaklaşık " + minutes + " dakika");
    const days = Math.round(minutes / 1440);
    return say(days + (days === 1 ? " day" : " days"), days + " gün");
  }
  function context(image) {
    const parts = [pick(image.site)];
    if (image.ageApprox != null) parts.push(say("about " + image.ageApprox + " years", "yaklaşık " + image.ageApprox + " yaş"));
    if (image.sex) parts.push(image.sex === "female" ? say("female", "kadın") : say("male", "erkek"));
    return parts.join(" · ");
  }
  function persist() {
    const store = storage();
    return store ? engine.save(store, state) : false;
  }
  function nextCard() {
    if (view.forced) { view.current = { image: view.forced, reason: "retry" }; view.forced = null; }
    else view.current = engine.pickNext(state, images, Date.now(), view.session);
    view.answered = null;
  }
  function answer(choice) {
    const { image, reason } = view.current;
    const ok = engine.isCorrect(image, choice);
    state = engine.record(state, image, choice, Date.now(), { retry: reason === "retry" });
    view.session = engine.afterAnswer(view.session, image, ok, reason);
    view.saved = persist();
    view.answered = { choice, ok };
    render("feedback");
  }

  function provenance(parent, image) {
    const note = add(parent, "p", null, "insitu-provenance");
    link(note, image.id, image.sourceUrl);
    add(note, "span", " · " + say("Histopathology-confirmed", "Histopatolojiyle doğrulanmış") + " · ");
    link(note, image.license.name + (image.license.verified ? "" : "*"), image.license.url);
    add(note, "span", " · " + say("Contributor: ", "Katkı sağlayan: ") + image.attribution + " · ISIC Archive · " + say("Downscaled by Docutis, no other change.", "Docutis tarafından küçültüldü, başka değişiklik yok."));
  }
  function figure(parent, image, hideId) {
    const fig = add(parent, "figure", null, "insitu-figure");
    const img = add(fig, "img", null, null, { src: image.file, width: image.width, height: image.height, loading: "eager", decoding: "async",
      alt: hideId ? say("Dermoscopy image to classify", "Sınıflandırılacak dermoskopi görüntüsü") : say("Dermoscopy image ", "Dermoskopi görüntüsü ") + image.id });
    return fig;
  }

  function renderQuestion(panel) {
    const { image, reason } = view.current;
    const counts = engine.counts(state, images, Date.now());
    const meta = add(panel, "p", null, "insitu-quiz-meta");
    add(meta, "span", say("Due ", "Zamanı gelen ") + counts.due + " · " + say("New ", "Yeni ") + counts.new + " · " + say("Card ", "Kart ") + (view.session.asked + 1));
    if (reason === "retry") add(meta, "span", say("Returning: you missed this one", "Geri geldi: bunu kaçırmıştın"), "insitu-chip");
    const stage = add(panel, "div", null, "insitu-stage");
    figure(stage, image, true);
    const side = add(stage, "div", null, "insitu-question");
    const prompt = add(side, "h3", pick(data.quiz.questionPrompt), null, { tabindex: "-1", id: "insitu-question" });
    add(side, "p", say("Context: ", "Bağlam: ") + context(image), "insitu-context");
    const row = add(side, "div", null, "insitu-answers");
    button(row, pick(data.quiz.answers.in_situ), () => answer("in_situ"), "insitu-button insitu-answer");
    button(row, pick(data.quiz.answers.benign), () => answer("benign"), "insitu-button insitu-answer");
    return prompt;
  }

  function renderFeedback(panel) {
    const { image } = view.current;
    const { ok, choice } = view.answered;
    const item = state.items[image.id];
    const box = add(panel, "div", null, "insitu-stage");
    figure(box, image, false);
    const side = add(box, "div", null, "insitu-question");
    const headline = ok ? say("Correct", "Doğru")
      : image.cls === "in_situ" ? say("Missed: this was a melanoma in situ", "Kaçırıldı: bu bir melanoma in situ idi")
      : say("Not in situ: this lesion was benign", "In situ değil: bu lezyon benigndi");
    const result = add(side, "h3", headline, "insitu-result insitu-result-" + (ok ? "ok" : "miss"), { tabindex: "-1", id: "insitu-result" });
    add(side, "p", say("Your answer: ", "Cevabın: ") + pick(data.quiz.answers[choice]), "insitu-context");
    add(side, "p", say("Histopathology diagnosis (ISIC): ", "Histopatoloji tanısı (ISIC): ") + pick(image.diagnosis) + " · " + context(image), "insitu-diagnosis");
    const guidance = data.feedback[image.cls][image.siteGroup];
    add(side, "h4", pick(data.ui.headings.lookFor));
    add(side, "p", pick(guidance.lookFor));
    chips(side, guidance.sources);
    add(side, "p", pick(data.feedback.classLevelNote), "insitu-muted");
    add(side, "p", (ok ? say("Moved up to box ", "Kutuya yükseldi: ") : say("Back to box ", "Kutuya döndü: ")) + item.box + " · " + say("returns in ", "geri gelir: ") + interval(item.box)
      + (view.saved === false ? " · " + say("Progress could not be saved in this browser.", "İlerleme bu tarayıcıda kaydedilemedi.") : ""), "insitu-box");
    provenance(side, image);
    const next = button(side, say("Next Image", "Sonraki Görüntü"), () => { nextCard(); render("question"); }, "insitu-button insitu-primary");
    return result;
  }

  function statsBlock(parent, label, hits, total, rate, ci, hitWord) {
    const box = add(parent, "div", null, "insitu-stat");
    add(box, "p", label, "insitu-stat-label");
    add(box, "p", total ? percent(rate) : "–", "insitu-stat-value");
    add(box, "p", total
      ? hits + say(" of ", " / ") + total + " " + hitWord + (ci ? " · " + say("95% CI ", "%95 GA ") + percent(ci.low) + "–" + percent(ci.high) : "")
      : say("No answers yet", "Henüz cevap yok"), "insitu-muted");
  }
  function renderStats(panel) {
    const s = engine.stats(state);
    add(panel, "h3", pick(data.ui.headings.yourStats), null, { tabindex: "-1", id: "insitu-stats-title" });
    const grid = add(panel, "div", null, "insitu-stats");
    statsBlock(grid, say("Sensitivity for in situ", "In situ için duyarlılık"), s.tp, s.tp + s.fn, s.sensitivity, s.sensitivityCI, say("in situ images called in situ", "in situ görüntü in situ olarak işaretlendi"));
    statsBlock(grid, say("Specificity", "Özgüllük"), s.tn, s.tn + s.fp, s.specificity, s.specificityCI, say("benign images called benign", "benign görüntü benign olarak işaretlendi"));
    add(panel, "p", say(
      "Figures use every first answer to an image, plus later spaced reviews. Immediate repeats after a miss are left out. With few answers the intervals are wide.",
      "Rakamlar bir görüntüye verilen tüm ilk cevapları ve sonraki aralıklı tekrarları kullanır. Kaçırmadan hemen sonraki tekrarlar dışarıda bırakılır. Az cevapla aralıklar geniştir."), "insitu-muted");
    const facts = add(panel, "ul", null, "insitu-facts");
    add(facts, "li", say("Answers counted: ", "Sayılan cevap: ") + s.answered);
    add(facts, "li", say("Images seen: ", "Görülen görüntü: ") + s.seenImages + " / " + images.length);
    add(facts, "li", say("Secure (box 4 or 5): ", "Pekişmiş (4. veya 5. kutu): ") + s.mastered);
    add(facts, "li", say("Images per box (1 to 5): ", "Kutulara göre görüntü (1–5): ") + s.boxes.join(" · "));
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
      button(text, say("Practise This Image", "Bu Görüntüyü Çalış"), () => { view.forced = image; view.quizView = "practice"; view.session = view.session || engine.newSession(); nextCard(); render("question"); });
    });
    const reset = add(panel, "p");
    button(reset, say("Reset Progress", "İlerlemeyi Sıfırla"), () => {
      if (!window.confirm(say("Delete all quiz progress stored in this browser?", "Bu tarayıcıda saklanan tüm sınav ilerlemesi silinsin mi?"))) return;
      const store = storage(); if (store) engine.clear(store);
      state = engine.emptyState(); view.session = engine.newSession(); view.current = null; view.answered = null; view.quizView = "practice"; render();
    }, "insitu-button insitu-danger");
  }

  function renderQuiz(panel, focus) {
    if (view.quizView === "practice" && (!view.session || view.session.asked === 0) && !view.answered) add(panel, "p", pick(data.quiz.intro), "insitu-lead");
    const bar = add(panel, "div", null, "insitu-subnav", { role: "group", "aria-label": say("Quiz views", "Sınav görünümleri") });
    [["practice", say("Practice", "Çalışma")], ["stats", say("Statistics", "İstatistik")]].forEach(([id, label]) => {
      const b = button(bar, label, () => { view.quizView = id; render(id === "stats" ? "stats" : undefined); }, "insitu-button" + (view.quizView === id ? " insitu-active" : ""));
      b.setAttribute("aria-pressed", String(view.quizView === id));
    });
    if (view.quizView === "stats") { renderStats(panel); return; }
    if (!view.session) view.session = engine.newSession();
    if (!view.current) nextCard();
    if (!view.current) { add(panel, "p", say("No images available.", "Görüntü yok.")); return; }
    if (view.answered) renderFeedback(panel); else renderQuestion(panel);
    add(panel, "p", pick(data.quiz.boxNote), "insitu-muted");
    const sources = add(panel, "p", null, "insitu-sources");
    add(sources, "span", say("Images: ", "Görüntüler: "), "insitu-muted");
    link(sources, "ISIC Archive", data.sources.isic.url, data.sources.isic.title);
    add(sources, "span", say(" · CC-0 and CC-BY only · ", " · yalnızca CC-0 ve CC-BY · "), "insitu-muted");
    link(sources, say("Attribution table", "Atıf tablosu"), "assets/media/insitu/ATTRIBUTION.md");
    add(sources, "span", " · " + images.length + say(" images", " görüntü"), "insitu-muted");
    add(panel, "p", say("* ISIC lists these images as CC-BY without a version number. Docutis reads this as CC BY 4.0, following ISIC's dataset documentation. This still needs a human check.", "* ISIC bu görüntüleri sürüm numarası olmadan CC-BY olarak listeler. Docutis bunu ISIC'in veri seti belgelerine dayanarak CC BY 4.0 olarak okur. Bunun bir kişi tarafından doğrulanması gerekir."), "insitu-muted");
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
      return PARTS.includes(value) ? value : null;
    } catch (error) { return null; }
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
    const header = add(root, "header", null, "insitu-header");
    add(header, "p", "DOCUTIS / " + say("IN SITU HUNTER", "IN SITU AVCISI"), "eyebrow");
    const title = add(header, "h2", pick(data.ui.moduleTitle), null, { tabindex: "-1", id: "insitu-title" });
    add(header, "p", pick(data.ui.moduleSubtitle), "insitu-lead");
    const banner = add(header, "div", null, "insitu-banner");
    add(banner, "p", pick(data.ui.disclaimer), "insitu-disclaimer");
    const draft = add(banner, "p", null, "insitu-draft");
    add(draft, "strong", pick(data.ui.draft));
    add(draft, "span", " " + pick(data.ui.draftDetail));

    const tabs = add(root, "div", null, "insitu-tabs", { role: "tablist", "aria-label": say("In Situ Hunter parts", "In Situ Avcısı bölümleri") });
    const buttons = data.ui.parts.map((part, index) => {
      const tab = add(tabs, "button", null, "insitu-tab", { type: "button", role: "tab", id: "insitu-tab-" + part.id, "aria-controls": "insitu-panel", "aria-selected": String(view.part === part.id), tabindex: view.part === part.id ? "0" : "-1" });
      add(tab, "span", String(index + 1), "insitu-tab-number", { "aria-hidden": "true" });
      add(tab, "span", pick(part.title));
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
    add(root, "p", pick(data.ui.disclaimer), "insitu-disclaimer insitu-disclaimer-foot");
    if (focusTarget) {
      focusNode = focusTarget === "question" ? document.getElementById("insitu-question") : focusTarget === "feedback" ? document.getElementById("insitu-result")
        : focusTarget === "stats" ? document.getElementById("insitu-stats-title") : null;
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
    data = window.DOCUTIS_INSITU; images = window.DOCUTIS_INSITU_IMAGES; engine = window.DOCUTIS_INSITU_ENGINE;
    byId = new Map(images.map(image => [image.id, image]));
    const store = storage();
    state = store ? engine.load(store, images) : engine.emptyState();
    const requested = partFromUrl();
    if (requested) view.part = requested;
    render();
  }
  function start() {
    if (data) { render(); return; }
    if (view.loading) return;
    view.loading = true;
    render();
    loadScripts().then(ready, () => { view.failed = true; view.loading = false; render(); });
  }
  function onView() {
    if (document.body.dataset.studioView !== "inSituModule") return;
    const requested = partFromUrl();
    if (data && requested && requested !== view.part) { view.part = requested; render(); }
    start();
  }

  function initialize() {
    new MutationObserver(onView).observe(document.body, { attributes: true, attributeFilter: ["data-studio-view"] });
    document.getElementById("docutisLanguage")?.addEventListener("change", () => { if (data) render(); else if (view.loading) render(); });
    onView();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", initialize); else initialize();
})();
