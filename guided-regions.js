/* Guided practice. A learner's pin never enters the annotation registry. */
(function (root) {
  "use strict";
  const words = {
    unavailable: ["Image unavailable", "Görüntü kullanılamıyor", "Bild nicht verfügbar"],
    pin: ["Tap a detail, then name it. Drag when zoomed in.", "Bir ayrıntıya dokunup adını seç. Yakınlaştırınca sürükleyebilirsin.", "Tippe ein Detail an und benenne es. Zum Verschieben erst vergrößern."],
    locateHint: ["Mark your choice, then compare it with the reviewed example.", "Bir nokta seçip doğrulanmış örnekle karşılaştır.", "Setze einen Punkt und vergleiche ihn mit dem geprüften Beispiel."],
    unscored: ["Personal note only. No clinician-verified region is available for comparison.", "Bu işaret sana ait. Karşılaştırmak için hekimce doğrulanmış bir bölge yok. Puanlanmaz.", "Eigene Notiz ohne Wertung. Für den Vergleich liegt keine ärztlich geprüfte Markierung vor."],
    select: ["Choose a structure", "Yapı seç", "Struktur wählen"],
    unsure: ["Unsure", "Emin değilim", "Unsicher"],
    remove: ["Clear pin", "İşareti sil", "Punkt löschen"],
    coords: ["Place a pin by coordinates", "Koordinatla işaretle", "Punkt per Koordinaten setzen"],
    set: ["Place pin", "İşaretle", "Punkt setzen"],
    mine: ["My pin", "İşaretim", "Mein Punkt"],
    identify: ["Name the marked structure", "İşaretli yapıyı tanı", "Markierte Struktur benennen"],
    locate: ["Find the structure", "Yapıyı bul", "Struktur finden"],
    compare: ["Show reference", "Referansı göster", "Referenz anzeigen"],
    reference: ["Reviewed example", "Doğrulanmış örnek", "Geprüftes Beispiel"],
    next: ["Next region", "Sonraki bölge", "Nächste Region"]
  };

  function toPoint(rect, dimensions, clientX, clientY) {
    const x = (clientX - rect.left) / rect.width;
    const y = (clientY - rect.top) / rect.height;
    if (!(x >= 0 && x <= 1 && y >= 0 && y <= 1)) return null;
    return [Math.round(x * dimensions.width), Math.round(y * dimensions.height)];
  }

  // Only clinician-approved workbench records bound to this exact resource can be an answer.
  function references(image, fingerprint, ids) {
    if (!image.id || image.type !== "dermoscopy" || !fingerprint || !image.dimensions) return [];
    return root.DOCUTIS_VIEWER.filterVerifiedAnnotations(image.id, image.annotations, {
      sourceFingerprint: fingerprint
    }).filter(r => r.decision === "approved" && r.source === image.src &&
      r.imageDimensions?.width === image.dimensions.width &&
      r.imageDimensions?.height === image.dimensions.height && ids.includes(r.patternId));
  }

  async function verified(image, ids) {
    const candidates = root.DOCUTIS_VIEWER.filterVerifiedAnnotations(image.id, image.annotations);
    if (!candidates.length || !root.crypto?.subtle) return [];
    try {
      const response = await fetch(image.src, {mode:"same-origin"});
      if (!response.ok) return [];
      const bytes = await root.crypto.subtle.digest("SHA-256", await response.arrayBuffer());
      const digest = Array.from(new Uint8Array(bytes), b => b.toString(16).padStart(2, "0")).join("");
      return references(image, "sha256:" + digest, ids);
    } catch { return []; }
  }

  function create(image, lang, state = {}) {
    const index = lang === "tr" ? 1 : lang === "de" ? 2 : 0;
    const t = key => words[key][index];
    const patterns = root.GUIDED_PATTERNS;
    const viewer = root.DOCUTIS_VIEWER;
    function el(tag, text) {
      const node = document.createElement(tag);
      if (text) node.textContent = text;
      return node;
    }
    function button(text, action) {
      const node = el("button", text);
      node.type = "button";
      node.onclick = action;
      return node;
    }
    const box = el("div");
    box.className = "gd-regions";
    box.dispose = () => {};
    if (!image?.id || !image.src || image.type !== "dermoscopy" || root.DOCUTIS_QUARANTINE?.isHidden(image.src)) {
      box.append(el("p", t("unavailable")));
      return box;
    }
    const key = image.id + "|" + image.src;
    if (state.imageKey !== key) Object.assign(state, { imageKey:key, point:null, choice:"", locate:false, cursor:0 });
    // Blind viewer, including in fullscreen. No captions, case-derived labels or draft overlays.
    const view = viewer.create({ id:image.id, type:image.type, src:image.src }, {lang, disclosed:false, eager:true});
    const stage = view.querySelector(".dv-stage");
    const plane = stage.querySelector(".dv-plane");
    const photo = plane.querySelector("img");
    const title = el("strong");
    const note = el("p");
    const status = el("output");
    status.setAttribute("aria-live", "polite");
    const select = el("select");
    select.setAttribute("aria-label", t("select"));
    for (const id of ["", ...patterns.ids, "?"]) {
      const option = el("option", !id ? t("select") : id === "?" ? t("unsure") : patterns.label(id, lang));
      option.value = id;
      select.append(option);
    }
    select.value = state.choice;
    let items = [], revealed = false, disposed = false, timer, press;
    function reset() {
      clearTimeout(timer); timer = null;
      state.point = null;
      state.choice = select.value = "";
      revealed = false;
      paint();
    }
    const remove = button(t("remove"), reset);
    const toggle = button("", () => { state.locate = !state.locate; reset(); });
    const compare = button(t("compare"), () => { revealed = true; paint(); });
    const next = button(t("next"), () => { state.cursor = (state.cursor + 1) % items.length; reset(); });
    const controls = el("div");
    controls.className = "gd-region-controls";
    controls.append(select, remove, compare, toggle, next);
    const coords = el("details");
    coords.append(el("summary", t("coords")));
    const form = el("form");
    const axes = ["X", "Y"].map(axis => {
      const label = el("label", axis);
      const field = el("input");
      Object.assign(field, {type:"number", required:true, min:"0", step:"1"});
      label.append(field);
      form.append(label);
      return field;
    });
    form.append(el("button", t("set")));
    coords.append(form);
    box.append(title, view, controls, status, coords, note);

    function paint() {
      const ref = items[state.cursor];
      const marking = !ref || state.locate;
      const w = photo.naturalWidth, h = photo.naturalHeight;
      plane.querySelectorAll(".gd-pin,.gd-reference").forEach(n => n.remove());
      title.textContent = !ref ? t("pin") : !state.locate ? t("identify")
        : t("locate") + " · " + patterns.label(ref.patternId, lang);
      note.textContent = !ref ? t("unscored") : state.locate ? t("locateHint") : "";
      note.hidden = !note.textContent;
      toggle.hidden = !ref;
      toggle.textContent = t(state.locate ? "identify" : "locate");
      next.hidden = items.length < 2;
      compare.hidden = !ref || revealed;
      compare.disabled = marking ? !state.point : !state.choice;
      remove.hidden = !state.point;
      select.hidden = !!ref && state.locate;
      select.disabled = revealed;
      coords.hidden = !marking || !w;
      axes[0].max = w;
      axes[1].max = h;
      axes.forEach((field, i) => { field.value = state.point?.[i] ?? ""; });
      const messages = [];
      if (ref && (!state.locate || revealed)) {
        const outline = viewer.buildAnnotationSvg([{...ref,id:"",label:""}], w, h, {lang,showLabels:false});
        outline.classList.remove("dv-roi-svg");
        outline.classList.add("gd-reference");
        plane.append(outline);
        if (revealed) messages.push(t("reference") + " · " + patterns.label(ref.patternId, lang));
      }
      if (state.point && marking && w && h) {
        const pin = el("span");
        pin.className = "gd-pin";
        pin.style.left = state.point[0] / w * 100 + "%";
        pin.style.top = state.point[1] / h * 100 + "%";
        plane.append(pin);
        messages.push(t("mine") + " · " + state.point.join(", ") + " px");
      }
      status.textContent = messages.join(" · ");
    }
    function place(point) {
      if (!point || (items.length && !state.locate)) return;
      state.point = point;
      revealed = false;
      paint();
    }
    form.onsubmit = event => {
      event.preventDefault();
      place(axes.map(field => field.valueAsNumber));
    };
    select.onchange = () => { state.choice = select.value; paint(); };
    stage.addEventListener("pointerdown", e => {
      if (timer) { clearTimeout(timer); timer = null; press = null; return; }
      press = !press && e.isPrimary && e.button === 0 ? e : null;
    });
    stage.addEventListener("pointercancel", () => { press = null; });
    function moved(e) {
      if (press && (e.pointerId !== press.pointerId ||
        Math.hypot(e.clientX - press.clientX, e.clientY - press.clientY) > 5)) press = null;
    }
    stage.addEventListener("pointermove", moved);
    stage.addEventListener("pointerup", e => {
      moved(e);
      if (!press) return;
      press = null;
      if (!photo.naturalWidth || view.getState().lens) return;
      const point = toPoint(photo.getBoundingClientRect(), {width:photo.naturalWidth,height:photo.naturalHeight}, e.clientX,e.clientY);
      // Wait out the shared viewer's double-tap gesture before committing a pin.
      timer = setTimeout(() => { timer = null; place(point); }, 345);
    });
    async function ready() {
      if (disposed) return;
      paint();
      if (photo.naturalWidth !== image.dimensions?.width || photo.naturalHeight !== image.dimensions?.height) return;
      const results = await verified(image, patterns.ids);
      if (!disposed && results.length) {
        items = results;
        if (!items[state.cursor]) state.cursor = 0;
        paint();
      }
    }
    paint();
    if (photo.complete && photo.naturalWidth) ready();
    else photo.addEventListener("load", ready, {once:true});
    box.dispose = () => { disposed = true; clearTimeout(timer); view.dispose(); };
    return box;
  }
  const api = Object.freeze({create, toPoint, references});
  root.GUIDED_REGIONS = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof window !== "undefined" ? window : globalThis);
