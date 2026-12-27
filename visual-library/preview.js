"use strict";
const el = id => document.getElementById(id);
const {items, comparisons} = visualLibrary;
const lookup = new Map(items.map(item => [item.id, item]));
const fold = s => s.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "").replaceAll("ı","i").replaceAll("ß","ss");
for (const family of new Set(items.map(item => item.family))) {
  el("family").add(new Option(family, family));
}
function matches(item) {
  const term = fold(el("search").value.trim());
  return (!el("family").value || item.family === el("family").value)
    && Object.values(item.name).some(name => fold(name).includes(term));
}
// Only bundled, test-validated schematic records enter the renderer.
function panel(item, compare) {
  const {name, thumbnail, detailed, family, cue, limitations, sources} = item;
  const size = Number(el("size").value);
  const title = `<h2>${name.en}</h2><small lang="tr">${name.tr}</small><br><small lang="de">${name.de}</small>`;
  const full = `<a href="${detailed}"><img class="large" src="${detailed}" alt="${name.en} schematic"></a>`;
  const info = `<details><summary>Review &amp; sources</summary><p>Clinical review pending · ${item.licence}</p>
    <p>${limitations}</p>${sources.map(url => `<p><a href="${url}">${new URL(url).hostname} ↗</a></p>`).join("")}</details>`;
  if (compare && !el("cues").checked) return full;
  return `<div>${compare ? full + title : `<p class="label">${family} · ${size} px</p>
    <div class="row"><img src="${thumbnail}" width="${size}" height="${size}" alt=""><div>${title}</div></div>
    <details><summary>Detail · 1024 px</summary>${full}</details>`}
    ${el("cues").checked ? `<p>${cue}</p>` : ""}${info}</div>`;
}
function render() {
  const compare = el("pairs").getAttribute("aria-pressed") === "true";
  el("size").hidden = compare;
  const groups = compare ? comparisons.map(p => [lookup.get(p.left),lookup.get(p.right)]) : items.map(i => [i]);
  const visible = groups.filter(group => group.some(matches));
  el("count").textContent = visible.length + (compare ? " comparisons" : " illustrations");
  el("grid").classList.toggle("compare", compare);
  el("grid").innerHTML = visible.map(group =>
    `<article class="${compare ? "duo" : ""}">${group.map(i => panel(i,compare)).join("")}</article>`).join("");
}
for (const id of ["search","size","family","cues"]) el(id).oninput = render;
for (const id of ["all","pairs"]) el(id).onclick = () => {
  for (const key of ["all","pairs"]) el(key).setAttribute("aria-pressed", key === id);
  render();
};
el("theme").onclick = () => el("theme").setAttribute("aria-pressed", document.documentElement.classList.toggle("dark"));
render();
