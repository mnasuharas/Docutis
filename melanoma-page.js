/* Renders melanoma-page.html from melanoma-page-data.js. Follow-up intervals come from followup-data.js. */
(function () {
  "use strict";
  const D = window.DOCUTIS_MELANOMA_PAGE, held = window.DOCUTIS_QUARANTINE, main = document.getElementById("melanomaMain");
  const LANGS = ["en", "tr", "de"], store = {
    get(key) { try { return localStorage.getItem(key); } catch (e) { return null; } },
    set(key, value) { try { localStorage.setItem(key, value); } catch (e) { /* private mode */ } }
  };
  let lang = Math.max(0, LANGS.indexOf(store.get("docutis-language")));
  const usable = key => { const i = D.IMAGES[key]; return !!i && held.playable([{ src: i.clinical }, { src: i.dermoscopy }]); };
  const gallery = D.GALLERY.filter(row => usable(row.image)), quiz = D.QUIZ.filter(row => usable(row.image));
  let shown = 0, mimic = D.MIMICS[0].id, stage = "stage-ib-iib", question = 0, picked = null;

  // The page names these diagnoses, so the cases must not count as blind anywhere else.
  function exposed(key) {
    const id = D.IMAGES[key].caseId;
    window.DOCUTIS_CONTINUITY?.markAtlasRevealed(id);
    window.DOCUTIS_HISTORY?.prior(id);
  }

  const esc = value => String(value).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const plain = entry => entry.text[lang];
  const cites = entry => entry.cite.length ? `<sup>${entry.cite.map(n => `<a href="#source-${n}">${n}</a>`).join(",")}</sup>` : "";
  const T = entry => esc(plain(entry)) + cites(entry);
  const u = (key, values = {}) => Object.entries(values).reduce((text, [k, v]) => text.replace(`{${k}}`, v), plain(D.UI[key]));
  const pct = n => lang === 1 ? `%${n}` : lang === 2 ? `${n} %` : `${n}%`;
  const figure = (src, alt, tag, lazy = true) => `<figure><img src="${held.isHidden(src) ? "" : esc(src)}" alt="${esc(alt)}"${lazy ? ' loading="lazy"' : ""} decoding="async"><figcaption>${esc(tag)}</figcaption></figure>`;
  const credit = key => { const i = D.IMAGES[key]; return `<a href="${esc(i.creditUrl)}" target="_blank" rel="noopener noreferrer">${esc(i.credit)}</a>. CC BY 4.0. ${esc(u("adapted"))}`; };
  const el = id => document.getElementById(id);

  function viewer() {
    const row = gallery[shown]; if (!row) return "";
    const i = D.IMAGES[row.image];
    return `<div class="pair">${figure(i.clinical, `${plain(row.title)}. ${u("clinical")}`, u("clinical"), false)}${figure(i.dermoscopy, `${u("dermoscopy")}. ${plain(row.look)}`, u("dermoscopy"), false)}</div>
      <div class="caption" aria-live="polite"><strong>${T(row.title)}</strong><p>${T(row.look)}</p></div><p class="credit">${credit(row.image)}</p>`;
  }
  const bars = (rows, cls) => `<div class="bars ${cls}">${rows.map(([n, name]) => `<div><span>${T(name)}</span><b>${pct(n)}</b><i style="--v:${n}%"></i></div>`).join("")}</div>`;
  const pressed = (items, value, name) => items.map(([id, label]) => `<button type="button" data-${name}="${esc(id)}" aria-pressed="${id === value}">${T(label)}</button>`).join("");

  function mimicBody() {
    const m = D.MIMICS.find(row => row.id === mimic);
    const sides = [[m.left, m.leftName], [m.right, m.rightName]].filter(([key]) => key && usable(key));
    sides.forEach(([key]) => exposed(key));
    const list = (name, items, cls) => `<section class="${cls}"><h3>${esc(u("favours", { x: plain(name) }))}</h3><ul>${items.map(item => `<li>${T(item)}</li>`).join("")}</ul></section>`;
    return `<div class="duo${sides.length === 1 ? " one" : ""}">${sides.map(([key, name]) => figure(D.IMAGES[key].dermoscopy, `${plain(name)}, ${u("dermoscopy")}`, plain(name))).join("")}</div>
      <div class="clues">${list(m.leftName, m.forLeft, "for-melanoma")}${list(m.rightName, m.forRight, "")}<section class="unsure"><h3>${esc(u("unsure"))}</h3><p>${T(m.unsure)}</p></section></div>`;
  }

  function quizBody() {
    const q = quiz[question], i = D.IMAGES[q.image], done = picked !== null, last = question === quiz.length - 1;
    // Neutral alternative text and no credit before the answer, so nothing gives the diagnosis away.
    return `<p class="intro">${esc(u("quizCount", { n: question + 1, m: quiz.length }))} ${T(q.stem)} ${esc(u("quizNote"))}</p>
      <div class="pair">${figure(i.clinical, u("clinical"), u("clinical"))}${figure(i.dermoscopy, u("dermoscopy"), u("dermoscopy"))}</div>
      <div class="options">${q.options.map((o, n) => `<button type="button" data-option="${n}"${done ? " disabled" : ""} class="${done && n === q.answer ? "ok" : done && n === picked ? "bad" : ""}">${T(o)}</button>`).join("")}</div>
      <div class="feedback" id="quizFeedback" role="status" tabindex="-1">${done ? `<div><strong>${esc(u(picked === q.answer ? "right" : "wrong"))}</strong>${q.why[picked] ? `<p><b>${T(q.options[picked])}:</b> ${T(q.why[picked])}</p>` : ""}<p>${T(q.reveal)}</p><p class="credit">${credit(q.image)}</p><button type="button" id="quizNext">${esc(u(last ? "again" : "next"))}</button></div>` : ""}</div>`;
  }

  function interval(item) {
    if (item.status !== "scheduled" || !item.frequency || item.frequency.kind !== "interval_months") return u("notRoutine");
    const { min, max } = item.frequency;
    return u("months", { x: min === max ? min : `${min}–${max}` });
  }
  const protocol = window.DOCUTIS_FOLLOW_UP_DATA.protocols.find(row => row.id === "cutaneous-melanoma-de");
  function followBody() {
    const group = protocol.groups.find(row => row.id === stage);
    if (stage === "melanoma-in-situ") return `<p class="notice">${T(D.UI.stage0)}</p>`;
    const heads = group.periods[0].recommendations.map(r => D.MODALITIES[r.modality]);
    return `<table><thead><tr><th scope="col">${esc(u("period"))}</th>${heads.map(h => `<th scope="col">${T(h)}</th>`).join("")}</tr></thead><tbody>${group.periods.map(p =>
      `<tr><th scope="row">${esc(u("years", { a: p.range.fromYear, b: p.range.toYear }))}</th>${p.recommendations.map((r, n) => `<td data-label="${esc(plain(heads[n]))}">${esc(interval(r))}</td>`).join("")}</tr>`).join("")}</tbody></table>
      ${stage === "stage-ib-iib" ? `<p class="intro">${T(D.UI.ultrasoundNote)}</p>` : stage === "stage-iic-iv-r0" ? `<p class="intro">${T(D.UI.r0Note)}</p>` : ""}`;
  }

  function render() {
    document.documentElement.lang = LANGS[lang];
    document.title = `${u("pageTitle")} · Docutis Academy`;
    el("melanomaSkip").textContent = u("skip");
    el("melanomaNav").setAttribute("aria-label", u("nav"));
    el("melanomaLanguage").setAttribute("aria-label", u("language"));
    el("melanomaLanguage").value = LANGS[lang];
    el("melanomaTheme").setAttribute("aria-label", u("theme"));
    const section = (id, title, intro, body, cls = "") => `<section id="${id}" class="${cls}"><h2>${esc(u(title))}</h2>${intro ? `<p class="intro">${T(D.UI[intro])}</p>` : ""}${body}</section>`;
    const shownCredits = [...new Set([...gallery.map(row => row.image), ...D.MIMICS.flatMap(m => [m.left, m.right]).filter(key => key && usable(key))])];
    main.innerHTML = `<div class="shell hero"><div>
        <p class="crumb"><a href="index.html#searchPanel">${esc(u("crumb"))}</a> › ${esc(u("group"))}</p><h1>${esc(u("pageTitle"))}</h1><p class="aka">${esc(u("aka"))}</p>
        <p class="lead">${esc(u("lead"))}</p><p class="status">${esc(u("pending"))}</p>
        <p class="cta">${quiz.length ? `<a class="button" href="#quiz">${esc(u("quizTitle"))}</a>` : ""}<a class="button quiet" href="#mimics">${esc(u("compareCta"))}</a></p></div>
      <div class="stage"><div id="viewer">${viewer()}</div><div class="thumbs" id="thumbs">${gallery.map((row, n) => `<button type="button" data-image="${n}" aria-pressed="${n === shown}" aria-label="${esc(plain(row.title))}"><img src="${esc(D.IMAGES[row.image].dermoscopy)}" alt="" loading="lazy" decoding="async"></button>`).join("")}</div></div></div>
      <div class="shell layout"><nav class="toc" aria-label="${esc(u("pageTitle"))}">${D.SECTIONS.filter(([id]) => id !== "quiz" || quiz.length).map(([id, name]) => `<a href="#${id}">${T(name)}</a>`).join("")}</nav><div class="content">
      ${section("clinic", "clinicTitle", "clinicIntro", `<div class="abcde">${D.ABCDE.map(([letter, name, note]) => `<div><b>${letter}</b><h3>${T(name)}</h3><p>${T(note)}</p></div>`).join("")}</div><p class="notice"><b>${esc(u("missTitle"))}</b> ${T(D.UI.miss)}</p>`)}
      ${section("dermoscopy", "dermTitle", "dermIntro", `<div class="panels"><div class="panel"><h3>${esc(u("specTitle"))}</h3><p>${esc(u("specHint"))}</p>${bars(D.SPECIFIC, "")}</div><div class="panel"><h3>${esc(u("sensTitle"))}</h3><p>${esc(u("sensHint"))}</p>${bars(D.SENSITIVE, "dark")}</div></div><p class="notice">${T(D.UI.dermUse)}</p>`)}
      ${section("mimics", "mimicTitle", "mimicIntro", `<div class="choices" id="mimicTabs">${pressed(D.MIMICS.map(m => [m.id, m.tab]), mimic, "mimic")}</div><div id="mimicBody">${mimicBody()}</div>`)}
      ${quiz.length ? section("quiz", "quizTitle", "", `<div id="quizBody">${quizBody()}</div>`, "quiz") : ""}
      ${section("steps", "stepsTitle", "stepsIntro", `<ol class="steps">${D.STEPS.map(([name, text]) => `<li><b>${T(name)}</b><span>${T(text)}</span></li>`).join("")}</ol>`)}
      ${section("follow", "followTitle", "followIntro", `<div class="choices" id="stageTabs">${pressed(Object.entries(D.STAGES), stage, "stage")}</div><div id="followBody">${followBody()}</div>`)}
      ${section("more", "moreTitle", "", `<div class="more">${D.MORE.map(([href, name]) => `<a href="${href}">${T(name)}</a>`).join("")}</div>`)}
      ${section("trust", "trustTitle", "", `<dl>${[["reviewLabel", u("reviewValue")], ["draftLabel", u("draftValue")], ["imagesLabel", u("imagesValue")], ["updatedLabel", D.updated]].map(([k, v]) => `<dt>${esc(u(k))}</dt><dd>${esc(v)}</dd>`).join("")}</dl>`, "trust")}
      ${section("sources", "sourcesTitle", "sourcesIntro", `<ol class="source-list">${D.SOURCES.map((s, n) => `<li id="source-${n + 1}" tabindex="-1" data-no-translate>${esc(s.title)}. <a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${esc(s.url.startsWith("https://doi.org/") ? s.url.slice(16) : new URL(s.url).hostname)}</a></li>`).join("")}</ol>
        <details><summary>${esc(u("codingTitle"))}</summary><p>${T(D.UI.coding)}</p></details><details><summary>${esc(u("creditsTitle"))}</summary><ul>${shownCredits.map(key => `<li>${credit(key)}</li>`).join("")}</ul></details><p class="intro">${esc(u("disclaimer"))}</p>`)}
      </div></div>`;
  }

  const press = (box, value, name) => box.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset[name] === String(value))));
  main.addEventListener("click", event => {
    const button = event.target.closest("button"); if (!button || button.disabled) return;
    if (button.dataset.image) { shown = Number(button.dataset.image); el("viewer").innerHTML = viewer(); press(el("thumbs"), shown, "image"); }
    else if (button.dataset.mimic) { mimic = button.dataset.mimic; el("mimicBody").innerHTML = mimicBody(); press(el("mimicTabs"), mimic, "mimic"); }
    else if (button.dataset.stage) { stage = button.dataset.stage; el("followBody").innerHTML = followBody(); press(el("stageTabs"), stage, "stage"); }
    else if (button.dataset.option) { picked = Number(button.dataset.option); exposed(quiz[question].image); el("quizBody").innerHTML = quizBody(); el("quizFeedback").focus({ preventScroll: true }); }
    else if (button.id === "quizNext") { question = (question + 1) % quiz.length; picked = null; el("quizBody").innerHTML = quizBody(); el("quizBody").querySelector("[data-option]").focus({ preventScroll: true }); el("quiz").scrollIntoView(); }
  });
  el("melanomaLanguage").addEventListener("change", event => { lang = LANGS.indexOf(event.target.value); store.set("docutis-language", LANGS[lang]); render(); });
  el("melanomaTheme").addEventListener("click", () => store.set("docutis-ac-mode", document.documentElement.classList.toggle("ac-dark") ? "dark" : "light"));

  gallery.forEach(row => exposed(row.image));
  render();
  // The sections do not exist while the browser first looks for the address's #section.
  if (/^#[a-z0-9-]+$/.test(location.hash)) document.querySelector(location.hash)?.scrollIntoView();
}());
