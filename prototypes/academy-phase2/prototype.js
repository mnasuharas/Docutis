"use strict";
const $ = (q, scope = document) => scope.querySelector(q);
const { cases, diseases, patterns } = window.phaseData,
  images = cases.flatMap((c) => c.images);
const asset = (path) => window.embedded?.[path] || "../../" + path;
const esc = (x) => String(x).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll('"', "&quot;");
function read(key, fallback, tab = false) {
  try {
    return (tab ? sessionStorage : localStorage).getItem(key) ?? fallback;
  } catch {
    return fallback;
  }
}
function store(key, value, tab = false) {
  try {
    (tab ? sessionStorage : localStorage).setItem(key, value);
  } catch {}
}
const languages = ["tr", "de", "en"],
  prefix = "docutis-p2-";
let lang = read(prefix + "lang", read("docutis-language", "tr"));
if (!languages.includes(lang)) lang = "tr";
let dark = read(prefix + "mode", read("docutis-ac-mode", "light")) === "dark";
const t = (k) => words[k]?.[languages.indexOf(lang)] || "",
  loc = (o) => o?.[lang] || "";
const dialog = $("dialog"),
  main = $("main");
const icons = {
  focus: "M3 9V4H8M16 4H21V9M21 15V20H16M8 20H3V15M16 12A4 4 0 1 1 8 12A4 4 0 1 1 16 12",
  book: "M12 6Q8 3 2 5V20Q8 18 12 21Q16 18 22 20V5Q16 3 12 6V21",
  moon: "M21 13A9 9 0 0 1 11 3A9.3 9.3 0 1 0 21 13Z",
  sun: "M12 2V4M12 20V22M2 12H4M20 12H22M5 5L6 6M18 18L19 19M5 19L6 18M18 6L19 5M17 12A5 5 0 1 1 7 12A5 5 0 1 1 17 12Z",
  mark: "M5 3H19V21L12 16 5 21Z",
  plus: "M5 12H19M12 5V19",
  minus: "M5 12H19",
  x: "M5 5L19 19M19 5L5 19",
  arrow: "M3 12H21M14 5L21 12L14 19",
  left: "M21 12H3M10 5L3 12L10 19",
  full: "M3 9V3H9M15 3H21V9M21 15V21H15M9 21H3V15",
  target: "M3 8V3H8M16 3H21V8M21 16V21H16M8 21H3V16M12 8V16M8 12H16",
  search: "M21 21L16 16M18 10A8 8 0 1 1 2 10A8 8 0 1 1 18 10ZM7 10H13M10 7V13",
  contrast: "M12 3A9 9 0 1 0 12 21A9 9 0 1 0 12 3M12 3V21M15 6V18M18 8V16",
  pin: "M12 22Q4 14 4 9A8 8 0 1 1 20 9Q20 14 12 22ZM15 9A3 3 0 1 1 9 9A3 3 0 1 1 15 9",
  key: "M2 5H22V19H2ZM6 9H6.2M10 9H10.2M14 9H14.2M18 9H18.2M6 12H6.2M10 12H10.2M14 12H14.2M18 12H18.2M8 15H16",
  check: "M4 12L10 18L20 6",
  pair: "M2 4H22V20H2ZM12 4V20",
  down: "M6 9L12 15L18 9",
  list: "M8 6H21M8 12H21M8 18H21M3 6H3.2M3 12H3.2M3 18H3.2",
};
const icon = (k) => `<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${icons[k]}"/></svg>`;
const iconButton = (a, i, p) =>
  `<button type="button" class="icon" data-tool="${a}" title="${t(a)}" aria-label="${t(a)}" ${p === undefined ? "" : 'aria-pressed="' + p + '"'}>${icon(i)}</button>`;
const button = (a, label, cls = "", attrs = "") =>
  `<button type="button" data-action="${a}" class="${cls}" ${attrs}>${label}</button>`;
const two = (n) => String(n + 1).padStart(2, "0");
const caseName = (n) => t("case") + " " + two(n);
let session = { current: 0, answers: {}, gallery: {}, origin: null },
  saved = [];
try {
  const tmp = JSON.parse(read(prefix + "v1", "null", true));
  if (tmp && cases[tmp.current] && tmp.answers) session = tmp;
  saved = JSON.parse(read(prefix + "saved", "[]")).filter((i) => cases[i]);
} catch {}
let n = session.current,
  article = "cutaneous-melanoma",
  section = "overview",
  page = "focus";
const state = () => (session.answers[n] ??= { view: cases[n].images[0].type });
const persist = () => store(prefix + "v1", JSON.stringify(session), true);
const completed = () => cases.filter((_, j) => session.answers[j]?.shown).length;
const path = () => (page === "focus" ? "#focus/" + n : "#atlas/" + article + "/" + section);
const entry = document.body.dataset.start;
function route() {
  const [target, key, part] = location.hash.slice(1).split("/");
  page = (target || entry) === "atlas" ? "atlas" : "focus";
  if (page === "focus") {
    n = cases[Number(key)] ? Number(key) : session.current;
    session.current = n;
  } else {
    article = Object.hasOwn(diseases, key) ? key : "cutaneous-melanoma";
    section = sectionsFor(article).includes(part) ? part : "overview";
  }
  persist();
}
function go(url) {
  if (dialog.open) dialog.close();
  history.replaceState({ y: scrollY }, "", location.href);
  history.pushState({}, "", url);
  route();
  render(true);
}
function openCase(j) {
  if (session.origin === null && j !== n) session.origin = n;
  go("#focus/" + j);
}
function returnCase() {
  const j = session.origin ?? n;
  session.origin = null;
  go("#focus/" + j);
}
history.scrollRestoration = "manual";
window.onpopstate = () => {
  if (dialog.open) dialog.close();
  route();
  render(true);
  if (history.state?.y != null) scrollTo(0, history.state.y);
};
function release(root) {
  root.querySelectorAll(".viewer").forEach((el) => el.dispose?.());
}
function modal(title, body, full = false) {
  release(dialog);
  dialog.className = full ? "cinema" : "";
  dialog.innerHTML = `<div class="row"><h2 id="dialogTitle">${title}</h2>${full ? "" : iconButton("close", "x")}</div>${body}`;
  if (!dialog.open) dialog.showModal();
  bindMedia(dialog);
  dialog.querySelectorAll(".viewer").forEach(wireViewer);
}
dialog.onclose = () => {
  release(dialog);
  dialog.innerHTML = "";
  main.querySelectorAll(".viewer").forEach((el) => el.repaint?.());
};
function stamp(j = n) {
  const on = saved.includes(j);
  return button(
    "save",
    icon("mark") + "<span>" + t(on ? "savedOne" : state().shown ? "revise" : "save") + "</span>",
    "bookmark",
    'aria-label="' + t(on ? "savedOne" : state().shown ? "revise" : "save") + '" aria-pressed="' + on + '"',
  );
}
function caseList(items) {
  return items
    .map((j) =>
      button(
        "jump",
        `${caseName(j)} · ${t(cases[j].images[0].type)} ${icon(session.answers[j]?.shown ? "check" : "arrow")}`,
        "jump",
        'data-j="' + j + '"',
      ),
    )
    .join("");
}
function credit(i) {
  return `<p><a rel="noopener" target="_blank" href="${esc(i.sourceUrl)}">${esc(i.source)}</a> · <a rel="noopener" target="_blank" href="${i.licenseUrl}">${i.license}</a><br>${esc(i.attribution)}</p>
 <details><summary>${t("changes")}</summary><small>${esc(i.modificationsNotes)}</small></details>`;
}
function fold(label, content, open = false) {
  return `<details ${open ? "open" : ""}><summary>${label}</summary>${content}</details>`;
}
function question(c, s) {
  const order = [
    [1, 2, 0, 3],
    [0, 3, 2, 1],
    [1, 2, 3, 0],
    [3, 0, 1, 2],
    [0, 2, 1, 3],
    [2, 0, 3, 1],
  ][n];
  return `<form class="answer"><fieldset><legend>${t("question")}</legend>
 ${order.map((j, k) => `<label class="choice"><input type="radio" name="answer" value="${j}" ${s.answer === j ? "checked" : ""}><kbd>${k + 1}</kbd><span>${loc(cases[j].diagnosis)}</span><i></i></label>`).join("")}</fieldset>
 <div class="confidence"><div>${t("confidence")} <small>· ${t("optional")}</small></div>
 <div class="options">${["low", "mid", "high"].map((k) => button("confidence", t(k), "", `data-value="${k}" aria-pressed="${s.confidence === k}"`)).join("")}</div></div>
 <button class="primary wide" ${s.answer == null ? "disabled" : ""}>${t("check")}${icon("arrow")}</button></form>`;
}
function linkPattern(p) {
  return button("pattern", `<span>${loc(p.name)}</span>${icon("arrow")}`, "jump", 'data-p="' + p.id + '"');
}
function feedback(c, s) {
  const ok = cases[s.answer].disease === c.disease;
  const related = cases
    .map((_, j) => j)
    .filter(
      (j) =>
        j !== n &&
        (cases[j].disease === c.disease ||
          cases[j].diagnosis.en === c.differential.en ||
          cases[j].differential.en === c.diagnosis.en),
    );
  const more = related;
  const ref = diseases[c.disease];
  const options = patterns.filter((p) => c.patterns.includes(p.id));
  return `<section class="answer feedback"><div class="verdict ${ok ? "good" : ""}" role="status">${icon(ok ? "check" : "x")}${t(ok ? "correct" : "wrong")}</div>
 <small>${t("diagnosis")}</small><h2 tabindex="-1" id="result">${loc(c.diagnosis)}</h2>
 <p class="muted">${t("yours")} · ${loc(cases[s.answer].diagnosis)}</p>
 <div class="clue"><b>${t("clue")}</b><p>${loc(c.clue)}</p></div>
 ${ref ? button("read", icon("book") + t("atlas") + icon("arrow"), "jump red", 'data-d="' + c.disease + '"') : ""}
 ${button("next", t(completed() === cases.length ? "done" : "next") + icon("arrow"), "primary wide")}
 </section>
 <section class="discussion">
 <div><h2>${t("thought")}</h2><p>${loc(c.thought)}</p>
 ${["clinical", "dermoscopy"]
   .map((k) => {
     const obs = c.observations.filter((o) => o.type === k);
     return obs.length
       ? fold(
           t(k === "clinical" ? "morphology" : "findings"),
           obs.map((o) => "<p>" + loc(o.text) + "</p>").join(""),
           true,
         )
       : "";
   })
   .join("")}
 ${fold(t("differential"), "<strong>" + loc(c.differential) + "</strong>" + c.contrast.map((v) => "<p>" + loc(v) + "</p>").join(""))}
 </div><div><h3>${t("patterns")}</h3>${options.map(linkPattern).join("")}
 ${more.length ? "<h3>" + t("related") + "</h3>" + caseList(more) : ""}
 ${fold(t("support"), "<p>" + loc(c.method) + "</p><b>" + t("review") + "</b>")}
 ${fold(t("sources"), c.images.map(credit).join(""))}</div></section>`;
}
function focus() {
  const c = cases[n],
    s = state(),
    pair = c.images.length === 2 && c.pair === "same_lesion_confirmed";
  const modes = pair ? ["clinical", "dermoscopy", "compare"] : [c.images[0].type];
  if (!modes.includes(s.view)) s.view = modes[0];
  const compare = s.view === "compare";
  return `<div class="casehead row">
 <div class="identity"><h1>${caseName(n)} <span>/ ${two(cases.length - 1)}</span></h1>
 <div class="steps" role="group" aria-label="${t("session")}">${cases.map((_, j) => button("jump", "", j === n ? "here" : session.answers[j]?.shown ? "finished" : "", `aria-label="${caseName(j)}" data-j="${j}" ${n === j ? 'aria-current="step"' : ""}`)).join("")}</div></div>
 <div class="tools">${iconButton("help", "key")}${stamp()}</div></div>
 ${session.origin !== null && session.origin !== n ? button("return", icon("left") + t("returnSession") + " · " + caseName(session.origin), "red") : ""}
 <div class="workspace">
 <section class="exam"><div class="modes">${modes.map((k) => button("mode", (k === "compare" ? icon("pair") : "") + t(k), "", `data-mode="${k}" aria-pressed="${s.view === k}"`)).join("")}</div>
 <div class="frames ${compare ? "duo" : ""}">${c.images
   .filter((i) => compare || s.view === i.type)
   .map(
     (i) =>
       "<div>" + (compare ? '<b class="caption">' + t(i.type) + "</b>" : "") + viewer(i, s.shown) + "</div>",
   )
   .join("")}</div>
 <div class="meta">${t(c.site) ? "<span>" + icon("pin") + t(c.site) + "</span>" : ""}${c.context ? "<span>" + loc(c.context) + "</span>" : ""}${compare ? "<span>" + icon("pair") + t("pair") + "</span>" : ""}</div>
 </section>${s.shown ? feedback(c, s) : question(c, s)}</div>
 <div class="note">${t("review")} · ${completed()}/${cases.length} ${t("answered")}</div>`;
}

function group(id) {
  return cases.filter((c) => c.disease === id);
}
function lead() {
  return group(article)[0];
}
function sectionsFor(id) {
  const d = diseases[id];
  return [
    "overview",
    "presentation",
    "findings",
    "histology",
    "differential",
    "diagnostics",
    "treatment",
    "followup",
    "patterns",
    "related",
    "reading",
  ].filter(
    (k) =>
      ["overview", "patterns", "related", "reading"].includes(k) ||
      d[{ presentation: "clinical", findings: "dermoscopy" }[k] || k],
  );
}
function gallery(type) {
  const frames = group(article).flatMap((c) =>
    c.images.filter((i) => i.type === type).map((i) => ({ i, c })),
  );
  if (!frames.length) return "";
  const key = article + type,
    index = session.gallery[key] || 0,
    { i, c } = frames[index];
  const controls =
    frames.length > 1
      ? `<div class="pager">${button("prev", icon("left"), "icon", `aria-label="${t("previous")}"`)}<span>${index + 1} / ${frames.length}</span>${button("forward", icon("arrow"), "icon", `aria-label="${t("forward")}"`)}</div>`
      : "";
  return `<figure class="gallery" data-gallery="${type}" aria-label="${t("gallery")}">
 ${button("picture", `<img src="${asset(i.src)}" alt="${esc(loc(i.alt))}"><span>${icon("full")}</span>`, "picture", `data-image="${i.id}" aria-label="${t("fullscreen")} · ${esc(loc(i.alt))}"`)}
 <figcaption><span aria-live="polite">${t(type === "clinical" ? "photo" : "dermoscopy")} · ${caseName(cases.indexOf(c))}</span>${controls}</figcaption>
 ${fold(t("sources"), credit(i))}</figure>`;
}
function referenceList(refs) {
  return (
    '<ol class="refs">' +
    refs
      .map(
        (r) =>
          `<li><a href="${esc(r.url)}" target="_blank" rel="noopener">${esc(r.title)}</a><br><small>${esc(r.organization || "")} ${r.year || ""}${r.metadataCheckedAt ? " · " + t("reviewedAt") + " " + r.metadataCheckedAt : ""}</small></li>`,
      )
      .join("") +
    "</ol>"
  );
}
function atlas() {
  const d = diseases[article],
    indices = group(article).map((c) => cases.indexOf(c)),
    mel = article === "cutaneous-melanoma";
  const contents = sectionsFor(article),
    name = loc(lead().diagnosis);
  const links = patterns.filter(
    (p) =>
      group(article).some((c) => c.patterns.includes(p.id)) || (mel && p.id === "atypical-pigment-network"),
  );
  const status = t(d.status === "clinician reviewed" ? "reviewed" : "review");
  const blocks = {
    presentation:
      `<p>${loc(d.clinical)}</p>` +
      (d.recognition ? `<div class="clue"><b>${t("recognition")}</b><p>${loc(d.recognition)}</p></div>` : ""),
    findings:
      `<p>${loc(d.dermoscopy)}</p>` +
      gallery("dermoscopy") +
      links
        .filter((p) => p.mode === "dermoscopic")
        .map(linkPattern)
        .join(""),
    diagnostics: "<ul>" + d.diagnostics?.map((x) => "<li>" + loc(x) + "</li>").join("") + "</ul>",
    patterns: links.map(linkPattern).join("") + '<p class="muted">' + t("patternNote") + "</p>",
    related:
      '<div class="related">' +
      indices
        .map((j) =>
          button(
            "jump",
            `<img loading="lazy" alt="" src="${asset(cases[j].images[0].src)}"><span>${caseName(j)}<small>${t(cases[j].site)}</small></span>${icon("arrow")}`,
            "tile",
            'data-j="' + j + '"',
          ),
        )
        .join("") +
      "</div>",
    reading: referenceList(d.refs) + `<p>${status} · ${t("draft")}</p>`,
  };
  return `<div id="overview" class="row crumb">${button("return", icon("left") + t("back") + " · " + two(session.origin ?? n), "red")}<span>Docutis Atlas</span></div>
 <article><div class="hero"><div class="intro">
 <div class="eyebrow">${mel ? t("category") : "Docutis Atlas"}</div><h1>${name}</h1>
 <p>${loc(d.description)}</p>
 ${button("section", icon("focus") + t("practice") + icon("arrow"), "primary", 'data-section="related"')}
 <div class="note">${status} · ${button("section", t("reading"), "text", 'data-section="reading"')}</div></div>
 ${gallery("clinical")}</div>
 <div class="read"><aside><div class="toc"><strong>${t("content")}</strong>
 <select id="toc" aria-label="${t("content")}">${contents.map((k) => `<option value="${k}" ${k === section ? "selected" : ""}>${t(k)}</option>`).join("")}</select>
 ${contents.map((k) => button("section", t(k), "", `data-section="${k}"`)).join("")}
 ${button("return", icon("left") + t("back"), "red")}</div></aside>
 <div class="prose">${contents
   .slice(1)
   .map(
     (k) =>
       `<section id="${k}" tabindex="-1"><h2>${t(k)}</h2>${blocks[k] || "<p>" + loc(d[k]) + "</p>"}</section>`,
   )
   .join("")}
 ${button("return", icon("left") + t("back"), "primary")}</div></div></article>`;
}
function patternView(id) {
  const p = patterns.find((x) => x.id === id);
  const j = cases[n].patterns.includes(id) ? n : cases.findIndex((c) => c.patterns.includes(id));
  const c = cases[j],
    mode = p.mode === "dermoscopic" ? "dermoscopy" : "clinical",
    i = c.images.find((x) => x.type === mode);
  const obs = c.observations.filter((x) => x.type === mode);
  modal(
    loc(p.name),
    `<p class="muted">${t(mode)} · ${t("review")}</p>
 ${p.definition ? "<p>" + loc(p.definition) + "</p>" : ""}
 <b>${t("example")} · ${caseName(j)}</b><img class="example" alt="${esc(loc(i.alt))}" src="${asset(i.src)}">
 <p>${obs.map((x) => loc(x.text)).join(" ")}</p><p>${t("patternNote")}</p>
 ${button("jump", t("open") + " · " + two(j) + icon("arrow"), "primary", 'data-j="' + j + '"')}
 ${button("return", t("back"), "red")}
 ${fold(t("sources"), credit(i))}${fold(t("reading"), referenceList(p.refs))}`,
  );
}
function bindMedia(root) {
  root.querySelectorAll("img").forEach((img) => {
    if (img.closest(".viewer")) return;
    img.onerror = () => {
      img.alt = t("missing");
      img.classList.add("failed");
    };
    if (img.complete && !img.naturalWidth) img.onerror();
  });
  root.querySelectorAll(".gallery").forEach((fig) => {
    let start;
    fig.ontouchstart = (e) => (start = e.touches[0].clientX);
    fig.ontouchend = (e) => {
      const d = e.changedTouches[0].clientX - start;
      if (Math.abs(d) > 50) $('[data-action="' + (d > 0 ? "prev" : "forward") + '"]', fig)?.click();
    };
  });
}
function paintToc() {
  if (page !== "atlas") return;
  const blocks = [...$(".prose").querySelectorAll("section")];
  const key =
    (scrollY + innerHeight >= document.documentElement.scrollHeight - 3
      ? blocks.at(-1)
      : blocks.filter((el) => el.getBoundingClientRect().top < 155).at(-1)
    )?.id || "overview";
  $(".toc")
    .querySelectorAll("[data-section]")
    .forEach((b) => b.setAttribute("aria-current", b.dataset.section === key ? "location" : "false"));
  $("#toc").value = key;
}
window.addEventListener("scroll", paintToc, { passive: true });
function render(move = false) {
  const pos = scrollY;
  release(main);
  header();
  main.className = "wrap " + page;
  main.innerHTML = page === "focus" ? focus() : atlas();
  main.querySelectorAll(".viewer").forEach(wireViewer);
  bindMedia(main);
  if ($("#toc")) $("#toc").onchange = (e) => go("#atlas/" + article + "/" + e.target.value);
  if (move) {
    const target = page === "atlas" && section !== "overview" ? document.getElementById(section) : main;
    target.focus({ preventScroll: true });
    if (target === main) scrollTo(0, 0);
    else target.scrollIntoView();
  } else scrollTo(0, pos);
  paintToc();
  persist();
}
main.onchange = (e) => {
  if (e.target.name === "answer") {
    state().answer = Number(e.target.value);
    $(".answer .primary").disabled = false;
    persist();
  }
};
main.onsubmit = (e) => {
  e.preventDefault();
  if (state().answer == null) return;
  state().shown = true;
  render();
  $("#result").focus({ preventScroll: true });
  if (innerWidth < 900) $("#result").closest(".feedback").scrollIntoView({ block: "start" });
};
function shortcuts() {
  modal(
    t("help"),
    [
      ["1 – 4", "pick"],
      ["Enter", "check"],
      ["F", "fullscreen"],
      ["+ / −", "zoomIn"],
      ["← ↑ ↓ →", "pan"],
      ["0", "reset"],
      ["Esc", "close"],
    ]
      .map(([keys, label]) => `<div class="row line"><kbd>${keys}</kbd>${t(label)}</div>`)
      .join("") +
      "<p>" +
      t("hint") +
      "</p>",
  );
}
document.addEventListener("keydown", (e) => {
  if (e.ctrlKey || e.metaKey || e.altKey || dialog.open || page !== "focus" || e.target.matches("select"))
    return;
  if (/^[1-4]$/.test(e.key) && !state().shown) {
    const input = document.querySelectorAll(".choice input")[Number(e.key) - 1];
    input.click();
    input.focus();
  } else if (e.key === "Enter" && e.target.matches("input[type=radio],body,main") && !state().shown) {
    e.preventDefault();
    $("form").requestSubmit();
  } else if (e.key.toLowerCase() === "f")
    ($(".stage:focus")?.closest(".viewer") || $(".viewer")).querySelector('[data-tool="fullscreen"]').click();
  else if (e.key === "?") shortcuts();
});
document.addEventListener("click", (e) => {
  if (e.target.closest(".skip")) {
    e.preventDefault();
    main.focus();
    return;
  }
  if (e.target === dialog && !dialog.classList.contains("cinema") && !dialog.matches(":hover")) {
    dialog.close();
    return;
  }
  const b = e.target.closest("button");
  if (!b) return;
  const { tool, action, mode, value, d, p, j } = b.dataset;
  if (tool === "close" && !b.closest(".viewer")) dialog.close();
  if (tool === "dark" || tool === "light") {
    dark = !dark;
    store(prefix + "mode", dark ? "dark" : "light");
    header();
    $('[data-tool="' + (dark ? "light" : "dark") + '"]').focus();
  }
  if (tool === "help") shortcuts();
  if (tool === "saved") modal(t("saved"), saved.length ? caseList(saved) : "<p>" + t("none") + "</p>");
  switch (action) {
    case "focus":
      go("#focus/" + n);
      break;
    case "return":
      returnCase();
      break;
    case "atlas":
      go("#atlas/cutaneous-melanoma/overview");
      break;
    case "read":
      go("#atlas/" + d + "/overview");
      break;
    case "section":
      go("#atlas/" + article + "/" + b.dataset.section);
      break;
    case "pattern":
      patternView(p);
      break;
    case "jump":
      if (b.closest(".steps")) {
        session.origin = null;
        go("#focus/" + j);
      } else openCase(+j);
      break;
    case "mode":
      state().view = mode;
      render();
      $('[data-mode="' + mode + '"]').focus({ preventScroll: true });
      break;
    case "confidence":
      state().confidence = state().confidence === value ? null : value;
      document
        .querySelectorAll(".options button")
        .forEach((el) => el.setAttribute("aria-pressed", state().confidence === el.dataset.value));
      persist();
      break;
    case "save":
      saved = saved.includes(n) ? saved.filter((x) => x !== n) : saved.concat(n);
      store(prefix + "saved", JSON.stringify(saved));
      b.outerHTML = stamp();
      $(".bookmark").focus({ preventScroll: true });
      break;
    case "next": {
      if (completed() === cases.length) {
        modal(t("done"), caseList(cases.map((_, j) => j)) + button("restart", t("restart"), "primary wide"));
        break;
      }
      let k = n;
      do {
        k = (k + 1) % cases.length;
      } while (session.answers[k]?.shown);
      go("#focus/" + k);
      break;
    }
    case "restart":
      session.answers = {};
      session.origin = null;
      transforms.clear();
      go("#focus/0");
      break;
    case "picture":
      examine(
        images.find((i) => i.id === b.dataset.image),
        true,
      );
      break;
    case "prev":
    case "forward": {
      const fig = b.closest("figure"),
        type = fig.dataset.gallery,
        key = article + type,
        count = group(article).length;
      session.gallery[key] = ((session.gallery[key] || 0) + (action === "prev" ? -1 : 1) + count) % count;
      fig.outerHTML = gallery(type);
      bindMedia(main);
      persist();
      $('[data-gallery="' + type + '"] [data-action="' + action + '"]').focus({ preventScroll: true });
      break;
    }
  }
});
route();
history.replaceState(history.state || {}, "", path());
render(true);

function header() {
  document.documentElement.lang = lang;
  document.documentElement.classList.toggle("ac-dark", dark);
  document.title =
    "Docutis Academy · " + (page === "focus" ? "Focus · " + caseName(n) : "Atlas · " + loc(lead().diagnosis));
  $("header").innerHTML = `<a class="skip" href="#main">${t("skip")}</a><div class="wrap top">
 <img class="logo" alt="Docutis Academy" src="${asset("assets/brand/academy" + (dark ? "-pro" : "") + ".svg")}">
 <nav>${["focus", "atlas"].map((x, j) => button(x, icon(j ? "book" : "focus") + (j ? "Atlas" : "Focus"), "", x === page ? 'aria-current="page"' : "")).join("")}</nav>
 <div class="tools"><label class="language"><select id="lang" aria-label="${t("lang")}">${languages.map((l) => `<option ${l === lang ? "selected" : ""} value="${l}">${l.toUpperCase()}</option>`).join("")}</select>${icon("down")}</label>
 ${iconButton(dark ? "light" : "dark", dark ? "sun" : "moon")}${iconButton("saved", "mark")}</div></div>`;
  $("#lang").onchange = (e) => {
    lang = e.target.value;
    store(prefix + "lang", lang);
    render();
    $("#lang").focus();
  };
  $("footer").innerHTML =
    `<div class="wrap foot"><b>Docutis Academy</b> · ${t("disclaimer")} ${t("draft")}</div>`;
}
