/* Renders diagnosis.html: the list of image-led pages, or one of them (?d=diagnosis-id).
   Content comes from diagnosis-pages/ (built by scripts/diagnosis-pages.js), follow-up intervals from followup-data.js. */
(function () {
  "use strict";
  const held = window.DOCUTIS_QUARANTINE, W = window.DOCUTIS_DIAGNOSIS_WORDS, PAGES = window.DOCUTIS_DIAGNOSIS_PAGES, main = document.getElementById("diagnosisMain");
  const LANGS = ["en", "tr", "de"], store = {
    get(key) { try { return localStorage.getItem(key); } catch (e) { return null; } },
    set(key, value) { try { localStorage.setItem(key, value); } catch (e) { /* private mode */ } }
  };
  let lang = Math.max(0, LANGS.indexOf(store.get("docutis-language")));
  let D = null, unknown = false, gallery = [], quiz = [], protocol = null;
  let shown = 0, mimic = 0, group = "", question = 0, picked = null;

  const usable = key => { const i = key && D.images[key]; return !!i && held.playable([{ src: i.clinical }, { src: i.dermoscopy }]); };
  // The page names these diagnoses, so the cases must not count as blind anywhere else.
  function exposed(caseId) {
    window.DOCUTIS_CONTINUITY?.markAtlasRevealed(caseId);
    window.DOCUTIS_HISTORY?.prior(caseId);
  }

  const esc = value => String(value).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const pick = list => list[lang];
  const u = (key, values = {}) => Object.entries(values).reduce((text, [k, v]) => text.replace(`{${k}}`, v), W[key][lang]);
  const cites = list => list.length ? `<sup>${[...new Set(list)].map(n => `<a href="#source-${n}">${n === "r" ? esc(u("recordCite")) : n}</a>`).join(", ")}</sup>` : "";
  const T = entry => esc(entry.text[lang]) + cites(entry.cite);
  // Long German names break where a reader would break them.
  const wrap = text => esc(text).replace(/([a-zäöü]{4})(karzinom|keratose|fibrom)/g, "$1&shy;$2");
  const num = n => lang === 1 ? `%${n}` : lang === 2 ? `${n} %` : `${n}%`;
  const figure = (src, alt, tag, lazy = true) => `<figure><img src="${held.isHidden(src) ? "" : esc(src)}" alt="${esc(alt)}"${lazy ? ' loading="lazy"' : ""} decoding="async"><figcaption>${esc(tag)}</figcaption></figure>`;
  const creditLine = (key, type) => {
    const c = D.images[key].credits[type];
    return `${esc(u(type))}: <a href="${esc(c.url)}" target="_blank" rel="noopener noreferrer">${esc(c.credit)}</a>. <a href="${esc(c.licenseUrl)}" target="_blank" rel="noopener noreferrer">${esc(c.license)}</a>. ${esc(u(c.change || "adapted"))}`;
  };
  const credit = (key, types = ["clinical", "dermoscopy"]) => {
    const i = D.images[key];
    return `${types.map(type => creditLine(key, type)).join("<br>")}${i.unconfirmed ? `<br>${esc(u("noHistology"))}` : ""}`;
  };
  const el = id => document.getElementById(id);
  const link = id => `diagnosis.html?d=${encodeURIComponent(id)}`;
  const bullets = list => `<ul class="facts">${list.map(item => `<li>${esc(item)}</li>`).join("")}</ul>`;

  function viewer() {
    const row = gallery[shown]; if (!row) return "";
    const i = D.images[row.image];
    return `<div class="pair">${figure(i.clinical, `${pick(row.title)}. ${u("clinical")}`, u("clinical"), false)}${figure(i.dermoscopy, `${u("dermoscopy")}. ${pick(row.look)}`, u("dermoscopy"), false)}</div>
      <div class="caption" aria-live="polite"><strong>${esc(pick(row.title))}</strong><p>${esc(pick(row.look))}</p></div><p class="credit">${credit(row.image)}</p>`;
  }
  const chart = c => `<div class="panel"><h3>${esc(pick(c.title))}</h3><p>${esc(pick(c.hint))}</p><div class="bars${c.dark ? " dark" : ""}">${c.rows.map(([n, name]) => `<div><span>${esc(pick(name))}</span><b>${c.unit === "x" ? `${n}×` : num(n)}</b><i style="--v:${Math.round(n / (c.max || 100) * 100)}%"></i></div>`).join("")}</div></div>`;
  const pressed = (items, value, name) => items.map(([id, label]) => `<button type="button" data-${name}="${esc(id)}" aria-pressed="${String(id) === String(value)}">${esc(label)}</button>`).join("");

  function mimicBody() {
    const m = D.mimics[mimic];
    const sides = [[m.left, m.leftName], [m.right, m.rightName]].filter(([key]) => usable(key));
    sides.forEach(([key]) => exposed(key));
    const list = (name, items, cls) => `<section class="${cls}"><h3>${esc(u("favours", { x: pick(name) }))}</h3><ul>${items.map(item => `<li>${T(item)}</li>`).join("")}</ul></section>`;
    const other = m.right && PAGES.find(page => page.id === D.images[m.right].diseaseId && page.id !== D.id);
    return `<div class="duo${sides.length === 1 ? " one" : ""}">${sides.map(([key, name]) => figure(D.images[key].dermoscopy, `${pick(name)}, ${u("dermoscopy")}`, pick(name))).join("")}</div>
      <div class="clues">${list(m.leftName, m.forLeft, "for-melanoma")}${list(m.rightName, m.forRight, "")}<section class="unsure"><h3>${esc(u("unsure"))}</h3><p>${T(m.unsure)}</p></section></div>
      ${other ? `<p class="onward"><a href="${link(other.id)}">${esc(u("openPage", { x: pick(other.names) }))}</a></p>` : ""}`;
  }

  function quizBody() {
    const q = quiz[question], i = D.images[q.image], done = picked !== null, last = question === quiz.length - 1;
    // Neutral alternative text and no credit before the answer, so nothing gives the diagnosis away.
    const row = i.look && pick(i.look);
    return `<p class="intro">${esc(u("quizCount", { n: question + 1, m: quiz.length }))} ${esc(pick(q.stem))} ${esc(u("quizNote"))}</p>
      <div class="pair">${figure(i.clinical, u("clinical"), u("clinical"))}${figure(i.dermoscopy, u("dermoscopy"), u("dermoscopy"))}</div>
      <div class="options">${q.options.map((o, n) => `<button type="button" data-option="${n}"${done ? " disabled" : ""} class="${done && n === q.answer ? "ok" : done && n === picked ? "bad" : ""}">${esc(pick(o))}</button>`).join("")}</div>
      <div class="feedback" id="quizFeedback" role="status" tabindex="-1">${done ? `<div><strong>${esc(u(picked === q.answer ? "right" : "wrong"))}</strong>${q.why[picked] ? `<p><b>${esc(pick(q.options[picked]))}:</b> ${T(q.why[picked])}</p>` : ""}<p>${esc(q.reveal ? pick(q.reveal) : `${u(i.unconfirmed ? "quizRevealClinical" : "quizReveal", { x: pick(i.label) })} ${row}`)}</p><p class="credit">${credit(q.image)}</p><button type="button" id="quizNext">${esc(u(last ? "again" : "next"))}</button></div>` : ""}</div>`;
  }

  function interval(item) {
    const f = item.frequency, star = item.status === "conditional" ? "*" : "";
    if (!f || !["scheduled", "conditional"].includes(item.status)) return u("notRoutine");
    if (f.kind === "single_timepoint_month") return u("once") + star;
    const x = f.min === f.max ? f.min : `${f.min}–${f.max}`;
    if (f.kind === "interval_months") return u("months", { x }) + star;
    if (f.kind === "occurrences_per_year") return u("perYear", { x }) + star;
    return u("notRoutine");
  }
  const span = p => W[p.id] ? u(p.id) : p.range.fromYear === p.range.toYear ? u("year", { a: p.range.fromYear }) : u("years", { a: p.range.fromYear, b: p.range.toYear });
  function followBody() {
    const g = protocol.groups.find(row => row.id === group);
    if (group === "melanoma-in-situ") return `<p class="notice">${esc(u("stage0"))}</p>`;
    const heads = g.periods[0].recommendations.map(r => u(r.modality));
    const starred = g.periods.some(p => p.recommendations.some(r => r.status === "conditional"));
    return `<table><thead><tr><th scope="col">${esc(u("period"))}</th>${heads.map(h => `<th scope="col">${esc(h)}</th>`).join("")}</tr></thead><tbody>${g.periods.map(p =>
      `<tr><th scope="row">${esc(span(p))}</th>${p.recommendations.map((r, n) => `<td data-label="${esc(heads[n])}">${esc(interval(r))}</td>`).join("")}</tr>`).join("")}</tbody></table>
      ${starred ? `<p class="intro">${esc(u("followFull"))}</p>` : W[group] ? `<p class="intro">${esc(u(group))}</p>` : ""}`;
  }

  const section = (id, title, intro, body, cls = "") => `<section id="${id}" class="${cls}"><h2>${wrap(title)}</h2>${intro ? `<p class="intro">${intro}</p>` : ""}${body}</section>`;

  function renderList() {
    document.title = `${u("listTitle")} · Docutis Academy`;
    main.innerHTML = `<div class="shell list"><h1>${esc(u("listTitle"))}</h1><p class="lead">${esc(u("listLead"))}</p><p class="status">${esc(u("pending"))}</p>${unknown ? `<p class="notice">${esc(u("unknown"))}</p>` : ""}
      <div class="cards">${PAGES.map(page => `<a href="${link(page.id)}"><img src="${held.isHidden(page.cover) ? "" : esc(page.cover)}" alt="" loading="lazy" decoding="async"><strong>${wrap(pick(page.names))}</strong><span>${esc(u("pairs", { n: page.pairs }))}</span></a>`).join("")}</div>
      <p class="notice">${esc(u("listNote"))}</p><p class="cta"><a class="button quiet" href="index.html#searchPanel">${esc(u("searchAll"))}</a></p><p class="intro">${esc(u("disclaimer"))}</p></div>`;
  }

  function renderPage() {
    const name = pick(D.names);
    document.title = `${name} · Docutis Academy`;
    const unconfirmed = Object.values(D.images).filter(i => i.unconfirmed).map(i => pick(i.label));
    const shownCredits = [];
    const addCredit = (key, type) => {
      if (!shownCredits.some(([k, t]) => k === key && t === type)) shownCredits.push([key, type]);
    };
    gallery.forEach(row => { addCredit(row.image, "clinical"); addCredit(row.image, "dermoscopy"); });
    D.mimics.forEach(m => [m.left, m.right].filter(usable).forEach(key => addCredit(key, "dermoscopy")));
    const clinic = D.abcde
      ? section("clinic", u("clinicTitle"), T(D.clinicIntro), `<div class="abcde">${D.abcde.map(([letter, title, note]) => `<div><b>${letter}</b><h3>${esc(pick(title))}</h3><p>${esc(pick(note))}</p></div>`).join("")}</div><p class="notice"><b>${esc(pick(D.clinicMiss[0]))}</b> ${esc(pick(D.clinicMiss[1]))}</p>`)
      : section("clinic", u("clinicTitle"), "", bullets(pick(D.clinic)));
    const care = D.steps
      ? section("care", u("stepsTitle"), T(D.stepsIntro), `<ol class="steps">${D.steps.map(([title, text]) => `<li><b>${esc(pick(title))}</b><span>${T(text)}</span></li>`).join("")}</ol>`)
      : section("care", u("careTitle"), esc(u("careIntro")) + cites(["r"]), bullets(pick(D.care)));
    const follow = protocol
      ? section("follow", u("followTitle"), `${esc(u("followIntro", { x: pick(D.guideline) }))} <a href="${esc(D.guidelineUrl)}" target="_blank" rel="noopener noreferrer">${esc(D.guidelineUrl.replace(/^https:\/\/(www\.)?([^/]+).*$/, "$2"))}</a>`, `<div class="choices" id="groupTabs">${pressed(D.groups.map(([id, title]) => [id, pick(title)]), group, "group")}</div><div id="followBody">${followBody()}</div>`)
      : section("follow", u("followTitle"), "", bullets(pick(D.followText)));
    const toc = [["clinic", u("clinicShort")], ["dermoscopy", u("dermoscopy")], ["mimics", u("mimicShort")], quiz.length && ["quiz", u("quizTitle")], ["care", u(D.steps ? "stepsShort" : "careShort")], ["follow", u("followShort")], ["sources", u("sourcesTitle")]].filter(Boolean);
    const more = [[`index.html?condition=${D.id}#details`, u("moreRecord")], ["index.html#learn", u("moreCases")], protocol && [`index.html?nachsorge=${D.id}#nachsorgeModule`, u("moreFollow")], ["index.html#biopsyExcisionModule", u("moreBiopsy")], ["diagnosis.html", u("moreList")]].filter(Boolean);
    const reference = (s, id) => `<li id="${id}" tabindex="-1" data-no-translate>${esc(s.title)}. <a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${esc(s.url.startsWith("https://doi.org/") ? s.url.slice(16) : new URL(s.url).hostname)}</a></li>`;
    main.innerHTML = `<div class="shell hero"><div>
        <p class="crumb"><a href="diagnosis.html">${esc(u("listTitle"))}</a></p><h1>${wrap(name)}</h1>${pick(D.aka) ? `<p class="aka">${esc(pick(D.aka))}</p>` : ""}
        <p class="lead">${esc(pick(D.lead))}</p><p class="status">${esc(u("pending"))}</p>
        <p class="cta">${quiz.length ? `<a class="button" href="#quiz">${esc(u("quizTitle"))}</a>` : ""}<a class="button quiet" href="#mimics">${esc(u("compareCta"))}</a></p></div>
      <div class="stage"><div id="viewer">${viewer()}</div><div class="thumbs" id="thumbs">${gallery.map((row, n) => `<button type="button" data-image="${n}" aria-pressed="${n === shown}" aria-label="${n + 1}. ${esc(pick(row.title))}"><img src="${esc(D.images[row.image].dermoscopy)}" alt="" loading="lazy" decoding="async"></button>`).join("")}</div></div></div>
      <div class="shell layout"><nav class="toc" aria-label="${esc(name)}">${toc.map(([id, title]) => `<a href="#${id}">${esc(title)}</a>`).join("")}</nav><div class="content">
      ${clinic}
      ${section("dermoscopy", u("dermTitle"), T(D.chartIntro), `<div class="panels${D.charts.length === 1 ? " single" : ""}">${D.charts.map(chart).join("")}</div>${D.chartUse ? `<p class="notice">${T(D.chartUse)}</p>` : ""}${D.dermoscopyText ? bullets(pick(D.dermoscopyText)) : ""}`)}
      ${section("mimics", u("mimicTitle", { x: name }), esc(u("mimicIntro")), `<div class="choices" id="mimicTabs">${pressed(D.mimics.map((m, n) => [n, pick(m.tab)]), mimic, "mimic")}</div><div id="mimicBody">${mimicBody()}</div>${D.differential ? `<h3 class="also">${esc(u("alsoConsider"))}</h3>${bullets(pick(D.differential))}` : ""}`)}
      ${quiz.length ? section("quiz", u("quizTitle"), "", `<div id="quizBody">${quizBody()}</div>`, "quiz") : ""}
      ${care}
      ${follow}
      ${section("more", u("moreTitle"), "", `<div class="more">${more.map(([href, title]) => `<a href="${href}">${esc(title)}</a>`).join("")}</div>`)}
      ${section("trust", u("trustTitle"), "", `<dl>${[["reviewLabel", u("reviewValue")], ["draftLabel", u("draftValue")], ["imagesLabel", unconfirmed.length ? u("imagesPartly", { x: unconfirmed.join("; ") }) : u("imagesValue")], ["updatedLabel", D.updated]].map(([k, v]) => `<dt>${esc(u(k))}</dt><dd>${esc(v)}</dd>`).join("")}</dl>`, "trust")}
      ${section("sources", u("sourcesTitle"), esc(u("sourcesIntro")), `<ol class="source-list">${D.sources.map((s, n) => reference(s, `source-${n + 1}`)).join("")}</ol>
        <h3 id="source-r" class="also" tabindex="-1">${esc(u("recordSources"))}</h3><ul class="source-list">${D.recordSources.map((s, n) => reference(s, `record-${n + 1}`)).join("")}</ul>
        <details><summary>${esc(u("codingTitle"))}</summary><p>${esc(pick(D.coding))}</p></details><details><summary>${esc(u("creditsTitle"))}</summary><ul>${shownCredits.map(([key, type]) => `<li>${creditLine(key, type)}${D.images[key].unconfirmed ? ` ${esc(u("noHistology"))}` : ""}</li>`).join("")}</ul></details><p class="intro">${esc(u("disclaimer"))}</p>`)}
      </div></div>`;
  }

  function render() {
    document.documentElement.lang = LANGS[lang];
    el("diagnosisSkip").textContent = u("skip");
    el("diagnosisNav").setAttribute("aria-label", u("nav"));
    el("diagnosisLanguage").setAttribute("aria-label", u("language"));
    el("diagnosisLanguage").value = LANGS[lang];
    el("diagnosisTheme").setAttribute("aria-label", u("theme"));
    if (D) renderPage(); else renderList();
  }

  const press = (box, value, name) => box.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset[name] === String(value))));
  main.addEventListener("click", event => {
    const button = event.target.closest("button"); if (!button || button.disabled) return;
    if (button.dataset.image) { shown = Number(button.dataset.image); el("viewer").innerHTML = viewer(); press(el("thumbs"), shown, "image"); }
    else if (button.dataset.mimic) { mimic = Number(button.dataset.mimic); el("mimicBody").innerHTML = mimicBody(); press(el("mimicTabs"), mimic, "mimic"); }
    else if (button.dataset.group) { group = button.dataset.group; el("followBody").innerHTML = followBody(); press(el("groupTabs"), group, "group"); }
    else if (button.dataset.option) { picked = Number(button.dataset.option); exposed(quiz[question].image); el("quizBody").innerHTML = quizBody(); el("quizFeedback").focus({ preventScroll: true }); }
    else if (button.id === "quizNext") { question = (question + 1) % quiz.length; picked = null; el("quizBody").innerHTML = quizBody(); el("quizBody").querySelector("[data-option]").focus({ preventScroll: true }); el("quiz").scrollIntoView(); }
  });
  el("diagnosisLanguage").addEventListener("change", event => { lang = LANGS.indexOf(event.target.value); store.set("docutis-language", LANGS[lang]); render(); });
  el("diagnosisTheme").addEventListener("click", () => store.set("docutis-ac-mode", document.documentElement.classList.toggle("ac-dark") ? "dark" : "light"));

  // Options in a new order on every visit, so the position of the answer teaches nothing.
  function mixed(q) {
    const order = q.options.map((option, n) => [Math.random(), n]).sort((a, b) => a[0] - b[0]).map(row => row[1]);
    return { ...q, options: order.map(n => q.options[n]), why: order.map(n => q.why[n]), answer: order.indexOf(q.answer) };
  }

  function start() {
    D = window.DOCUTIS_DIAGNOSIS_PAGE || null;
    if (D) {
      gallery = D.gallery.filter(row => usable(row.image)); quiz = D.quiz.filter(row => usable(row.image)).map(mixed);
      protocol = D.protocol ? window.DOCUTIS_FOLLOW_UP_DATA.protocols.find(row => row.id === D.protocol) : null;
      group = protocol ? (D.groups[2] || D.groups[0])[0] : "";
      gallery.forEach(row => exposed(row.image));
    }
    render();
    // The sections do not exist while the browser first looks for the address's #section.
    if (/^#[a-z0-9-]+$/.test(location.hash)) document.querySelector(location.hash)?.scrollIntoView();
  }

  const wanted = new URLSearchParams(location.search).get("d");
  const entry = PAGES.find(page => page.id === wanted);
  unknown = Boolean(wanted && !entry);
  if (!entry) start();
  else {
    const script = document.createElement("script");
    script.src = `diagnosis-pages/${entry.id}.js?v=${main.dataset.version}`;
    script.onload = start;
    script.onerror = () => { unknown = true; start(); };
    document.head.append(script);
  }
}());
