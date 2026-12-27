/* Guided Dermoscopy 2.0 — Stage 2 interactive image markers & optional personal study pin.
   A learner's pin never enters the annotation registry.
   Verified clinician annotations unlock numbered markers and visual identification;
   absent annotations degrade gracefully without technical error messages. */
(function (root) {
  "use strict";
  const words = {
    unavailable: ["Image unavailable", "Görüntü kullanılamıyor", "Bild nicht verfügbar"],
    identifyPrompt: ["Tap a numbered marker and identify the structure.", "Numaralı işarete dokun ve yapıyı tanı.", "Tippe auf eine nummerierte Markierung und benenne die Struktur."],
    locateHint: ["Tap the image to place your pin, then compare with the reviewed example.", "Görüntüde bir nokta işaretle, ardından doğrulanmış örnekle karşılaştır.", "Tippe auf das Bild, um einen Punkt zu setzen, und vergleiche mit dem geprüften Beispiel."],
    pinToggle: ["Mark a detail on the image (optional)", "Görüntüde ayrıntı işaretle (isteğe bağlı)", "Detail im Bild markieren (optional)"],
    pinHint: ["Personal study note — tap the image to mark a detail. Drag when zoomed in.", "Kişisel çalışma notu — bir ayrıntıyı işaretlemek için görüntüye dokun. Yakınlaştırınca sürükleyebilirsin.", "Eigene Lernnotiz — tippe zum Markieren auf das Bild. Zum Verschieben erst vergrößern."],
    hideMarks: ["Hide markers", "İşaretleri gizle", "Markierungen ausblenden"],
    showMarks: ["Show markers", "İşaretleri göster", "Markierungen anzeigen"],
    remove: ["Clear pin", "İşareti sil", "Punkt löschen"],
    mine: ["My pin", "İşaretim", "Mein Punkt"],
    identify: ["Identify marked structure", "İşaretli yapıyı tanı", "Markierte Struktur benennen"],
    locate: ["Locate structure", "Yapıyı bul", "Struktur finden"],
    compare: ["Compare with example", "Örnekle karşılaştır", "Mit Beispiel vergleichen"],
    reference: ["Reviewed example", "Doğrulanmış örnek", "Geprüftes Beispiel"],
    correct: ["Matches reviewed example", "Doğrulanmış örnekle uyumlu", "Stimmt mit dem Beispiel überein"],
    whyOccurs: ["Why does this structure occur?", "Bu yapı neden oluşur?", "Wie entsteht diese Struktur?"],
    next: ["Next marker", "Sonraki işaret", "Nächste Markierung"]
  };

  function toPoint(rect, dimensions, clientX, clientY) {
    const x = (clientX - rect.left) / rect.width;
    const y = (clientY - rect.top) / rect.height;
    if (!(x >= 0 && x <= 1 && y >= 0 && y <= 1)) return null;
    return [Math.round(x * dimensions.width), Math.round(y * dimensions.height)];
  }

  function annotationAnchor(ref) {
    if (ref.type === "point" && Number.isFinite(ref.x) && Number.isFinite(ref.y)) return [ref.x, ref.y];
    if (ref.type === "arrow" && Number.isFinite(ref.x2) && Number.isFinite(ref.y2)) return [ref.x2, ref.y2];
    if (Array.isArray(ref.points) && ref.points.length) {
      const sx = ref.points.reduce((a, p) => a + p[0], 0) / ref.points.length;
      const sy = ref.points.reduce((a, p) => a + p[1], 0) / ref.points.length;
      return [sx, sy];
    }
    return null;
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
      const response = await fetch(image.src, { mode: "same-origin" });
      if (!response.ok) return [];
      const bytes = await root.crypto.subtle.digest("SHA-256", await response.arrayBuffer());
      const digest = Array.from(new Uint8Array(bytes), b => b.toString(16).padStart(2, "0")).join("");
      return references(image, "sha256:" + digest, ids);
    } catch { return []; }
  }

  function create(image, lang, state = {}, options = {}) {
    const idx = lang === "tr" ? 1 : lang === "de" ? 2 : 0;
    const t = key => words[key][idx];
    const patterns = root.GUIDED_PATTERNS;
    const viewer = root.DOCUTIS_VIEWER;
    const allIds = patterns.allIds || patterns.ids;
    const candidatePool = Array.isArray(options.candidates) && options.candidates.length ? options.candidates : patterns.ids;

    function el(tag, text, cls) {
      const node = document.createElement(tag);
      if (cls) node.className = cls;
      if (text) node.textContent = text;
      return node;
    }
    function button(text, action, cls) {
      const node = el("button", text, cls);
      node.type = "button";
      node.onclick = action;
      return node;
    }

    const box = el("div", "", "gd-regions");
    box.dispose = () => {};
    if (!image?.id || !image.src || image.type !== "dermoscopy" || root.DOCUTIS_QUARANTINE?.isHidden(image.src)) {
      box.append(el("p", t("unavailable")));
      return box;
    }

    const key = image.id + "|" + image.src;
    if (state.imageKey !== key) {
      Object.assign(state, { imageKey: key, point: null, choice: "", locate: false, cursor: 0, hideMarks: false, pinMode: false, answered: {} });
    }

    // Blind viewer, including in fullscreen. No captions, case-derived labels or draft overlays.
    const view = viewer.create({ id: image.id, type: image.type, src: image.src }, { lang, disclosed: false, eager: true });
    const stage = view.querySelector(".dv-stage");
    const plane = stage.querySelector(".dv-plane");
    const photo = plane.querySelector("img");

    const bar = el("div", "", "gd-region-bar");
    const status = el("output", "", "gd-region-status");
    status.setAttribute("aria-live", "polite");
    const quizBox = el("div", "", "gd-marker-quiz");

    let items = [], revealed = false, disposed = false, timer, press;

    function resetMarker() {
      clearTimeout(timer); timer = null;
      state.point = null;
      state.choice = "";
      revealed = false;
      paint();
    }

    const pinToggleBtn = button(t("pinToggle"), () => {
      state.pinMode = !state.pinMode;
      paint();
    }, "gd-pin-toggle");
    const clearPinBtn = button(t("remove"), () => {
      state.point = null;
      paint();
    }, "gd-pin-clear");
    const hideMarksBtn = button(t("hideMarks"), () => {
      state.hideMarks = !state.hideMarks;
      paint();
    }, "gd-hide-marks");
    const modeToggleBtn = button("", () => {
      state.locate = !state.locate;
      resetMarker();
    }, "gd-mode-toggle");
    const compareBtn = button(t("compare"), () => {
      revealed = true;
      paint();
    }, "gd-compare");
    const nextBtn = button(t("next"), () => {
      state.cursor = (state.cursor + 1) % items.length;
      resetMarker();
    }, "gd-next-marker");

    bar.append(pinToggleBtn, clearPinBtn, hideMarksBtn, modeToggleBtn, compareBtn, nextBtn);
    box.append(view, bar, status, quizBox);

    function buildMarkerQuiz(ref) {
      quizBox.replaceChildren();
      if (!ref || state.locate) return;
      const correctId = ref.patternId;
      const distractors = candidatePool.filter(id => id !== correctId && allIds.includes(id)).slice(0, 3);
      const opts = [correctId, ...distractors].sort();
      const prompt = el("p", t("identifyPrompt"), "gd-marker-prompt");
      const grid = el("div", "", "gd-marker-options");
      const answeredId = state.answered[state.cursor] || "";

      for (const id of opts) {
        const cardBtn = button("", () => {
          state.answered[state.cursor] = id;
          state.choice = id;
          revealed = true;
          options.onRecognise?.(correctId, id === correctId);
          paint();
        }, "gd-marker-opt");
        if (answeredId) {
          cardBtn.disabled = true;
          if (id === answeredId) cardBtn.classList.add("is-chosen");
          if (id === correctId) cardBtn.classList.add("is-correct");
        }
        const ic = patterns.icon(id);
        ic.setAttribute("width", 42);
        ic.setAttribute("height", 42);
        cardBtn.append(ic, el("span", patterns.label(id, lang)));
        grid.append(cardBtn);
      }
      quizBox.append(prompt, grid);

      if (answeredId) {
        const exp = el("div", "", "gd-marker-feedback");
        exp.append(el("strong", answeredId === correctId ? t("correct") : t("reference") + " · " + patterns.label(correctId, lang)));
        const row = el("div", "", "gd-marker-exp-row");
        const big = patterns.icon(correctId);
        big.setAttribute("width", 64);
        big.setAttribute("height", 64);
        const text = el("div");
        text.append(el("p", patterns.tip(correctId, lang)));
        const why = patterns.mechanism(correctId, lang);
        if (why) {
          const det = el("details");
          det.append(el("summary", t("whyOccurs")), el("p", why));
          text.append(det);
        }
        row.append(big, text);
        exp.append(row);
        quizBox.append(exp);
      }
    }

    function paint() {
      const ref = items[state.cursor];
      const hasRefs = items.length > 0;
      const marking = hasRefs ? state.locate : state.pinMode;
      const w = photo.naturalWidth, h = photo.naturalHeight;
      plane.querySelectorAll(".gd-pin,.gd-reference,.gd-marker-badge").forEach(n => n.remove());

      pinToggleBtn.hidden = hasRefs;
      pinToggleBtn.setAttribute("aria-pressed", String(state.pinMode));
      clearPinBtn.hidden = !state.point;
      hideMarksBtn.hidden = !hasRefs;
      hideMarksBtn.textContent = t(state.hideMarks ? "showMarks" : "hideMarks");
      modeToggleBtn.hidden = !hasRefs;
      modeToggleBtn.textContent = t(state.locate ? "identify" : "locate");
      compareBtn.hidden = !hasRefs || !state.locate || revealed;
      compareBtn.disabled = !state.point;
      nextBtn.hidden = items.length < 2;

      const messages = [];
      if (!hasRefs && state.pinMode && !state.point) messages.push(t("pinHint"));
      if (hasRefs && state.locate && !revealed) messages.push(t("locateHint"));

      if (hasRefs && !state.hideMarks && w && h) {
        items.forEach((itemRef, i) => {
          const showOutline = (!state.locate && i === state.cursor) || (state.locate && revealed && i === state.cursor);
          if (showOutline) {
            const outline = viewer.buildAnnotationSvg([{ ...itemRef, id: "", label: "" }], w, h, { lang, showLabels: false });
            outline.classList.remove("dv-roi-svg");
            outline.classList.add("gd-reference");
            plane.append(outline);
          }
          if (!state.locate) {
            const pt = annotationAnchor(itemRef);
            if (pt) {
              const badge = button(String(i + 1), e => {
                e.stopPropagation();
                state.cursor = i;
                paint();
              }, "gd-marker-badge" + (i === state.cursor ? " is-active" : ""));
              badge.style.left = (pt[0] / w * 100) + "%";
              badge.style.top = (pt[1] / h * 100) + "%";
              badge.setAttribute("aria-label", "#" + (i + 1));
              plane.append(badge);
            }
          }
        });
        if (state.locate && revealed && ref) {
          messages.push(t("reference") + " · " + patterns.label(ref.patternId, lang));
        }
      }

      if (state.point && marking && w && h) {
        const pin = el("span", "", "gd-pin");
        pin.style.left = (state.point[0] / w * 100) + "%";
        pin.style.top = (state.point[1] / h * 100) + "%";
        plane.append(pin);
        messages.push(t("mine") + " · " + state.point.join(", ") + " px");
      }

      status.textContent = messages.join(" · ");
      buildMarkerQuiz(ref);
    }

    function place(point) {
      if (!point) return;
      if (items.length && !state.locate) return;
      if (!items.length && !state.pinMode) return;
      state.point = point;
      revealed = false;
      paint();
    }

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
      const point = toPoint(photo.getBoundingClientRect(), { width: photo.naturalWidth, height: photo.naturalHeight }, e.clientX, e.clientY);
      timer = setTimeout(() => { timer = null; place(point); }, 345);
    });

    async function ready() {
      if (disposed) return;
      paint();
      if (photo.naturalWidth !== image.dimensions?.width || photo.naturalHeight !== image.dimensions?.height) return;
      const results = await verified(image, allIds);
      if (!disposed && results.length) {
        items = results;
        if (!items[state.cursor]) state.cursor = 0;
        paint();
      }
    }
    paint();
    if (photo.complete && photo.naturalWidth) ready();
    else photo.addEventListener("load", ready, { once: true });
    box.dispose = () => { disposed = true; clearTimeout(timer); view.dispose(); };
    return box;
  }

  const api = Object.freeze({ create, toPoint, references, annotationAnchor });
  root.GUIDED_REGIONS = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof window !== "undefined" ? window : globalThis);
