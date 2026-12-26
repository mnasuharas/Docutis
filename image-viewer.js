/* Shared clinical & dermoscopic image viewer for Docutis Academy (Focus, Atlas, Pro, Patterns).
   One transform state per image ID. No colour filters on medical photographs. No invented annotation coordinates. */
(function (root, factory) {
  "use strict";
  const api = factory();
  if (typeof module === "object" && module && module.exports) module.exports = api;
  if (root) root.DOCUTIS_VIEWER = api;
})(typeof window !== "undefined" ? window : (typeof globalThis !== "undefined" ? globalThis : null), function () {
  "use strict";

  const transforms = new Map();
  // Curated verified annotations registry: strictly requires clinician review + exact imageId + coordinateSpace.
  // Empty until clinician-verified ROIs exist. Never invent coordinates.
  const verifiedAnnotations = Object.freeze({});

  const ICONS = {
    minus: "M5 12H19",
    plus: "M12 5V19M5 12H19",
    lens: "M16 16L21 21M17 10A7 7 0 1 1 3 10A7 7 0 1 1 17 10Z",
    target: "M12 3V6M12 18V21M3 12H6M18 12H21M12 8A4 4 0 1 0 12 16A4 4 0 1 0 12 8Z",
    contrast: "M12 3A9 9 0 1 0 12 21A9 9 0 1 0 12 3ZM12 3V21",
    full: "M4 9V4H9M15 4H20V9M20 15V20H15M9 20H4V15",
    close: "M6 6L18 18M18 6L6 18",
    pair: "M3 5H10V19H3ZM14 5H21V19H14Z"
  };

  const WORDS = {
    photo: ["Clinical photograph", "Klinik fotoğraf", "Klinisches Foto"],
    dermoscopy: ["Dermoscopy", "Dermoskopi", "Dermatoskopie"],
    histopathology: ["Histopathology", "Histopatoloji", "Histopathologie"],
    compare: ["Compare", "Karşılaştır", "Vergleichen"],
    controls: ["Image controls", "Görsel araçları", "Bildwerkzeuge"],
    zoomIn: ["Zoom in", "Yakınlaştır", "Vergrößern"],
    zoomOut: ["Zoom out", "Uzaklaştır", "Verkleinern"],
    reset: ["Reset zoom", "Yakınlaştırmayı sıfırla", "Zurücksetzen"],
    lens: ["Magnifier", "Büyüteç", "Lupe"],
    annotation: ["Verified annotations", "Doğrulanmış işaretlemeler", "Geprüfte Markierungen"],
    noROI: [
      "No verified annotations for this image.",
      "Bu görsel için doğrulanmış işaretleme yok.",
      "Für dieses Bild liegen keine geprüften Markierungen vor."
    ],
    canvas: ["Dark examination background", "Koyu inceleme zemini", "Dunkler Bildhintergrund"],
    fullscreen: ["Fullscreen", "Tam ekran", "Vollbild"],
    close: ["Close", "Kapat", "Schließen"],
    missing: ["Image unavailable.", "Görsel yüklenemedi.", "Bild konnte nicht geladen werden."],
    hint: [
      "Double-tap to zoom, drag to pan, arrows to move.",
      "Yakınlaştırmak için çift dokun, kaydırmak için sürükle, ok tuşlarıyla hareket ettir.",
      "Doppeltippen zum Vergrößern, ziehen zum Verschieben, Pfeiltasten zum Bewegen."
    ],
    neutralAlt: [
      "Educational photograph of a skin lesion",
      "Deri lezyonunun eğitim amaçlı görüntüsü",
      "Lehrbild einer Hautläsion"
    ]
  };

  function langCode(override) {
    if (override) return override;
    const raw = typeof document !== "undefined" ? document.documentElement?.lang : "en";
    return raw === "tr" || raw === "de" ? raw : "en";
  }

  function t(key, lang) {
    const entry = WORDS[key];
    if (!entry) return key;
    const code = langCode(lang);
    return code === "tr" ? entry[1] : code === "de" ? entry[2] : entry[0];
  }

  function glyph(name) {
    const ns = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(ns, "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("focusable", "false");
    svg.classList.add("dv-icon");
    const path = document.createElementNS(ns, "path");
    path.setAttribute("d", ICONS[name] || ICONS.full);
    svg.appendChild(path);
    return svg;
  }

  function stateFor(id) {
    const key = String(id || "default");
    if (!transforms.has(key)) {
      transforms.set(key, { z: 1, x: 0, y: 0, lens: false, dim: false, marks: false });
    }
    return transforms.get(key);
  }

  function resetAll() {
    transforms.clear();
  }

  function filterVerifiedAnnotations(imageId, extraList) {
    const source = [
      ...(verifiedAnnotations[imageId] || []),
      ...(Array.isArray(extraList) ? extraList : [])
    ];
    return source.filter(item =>
      item &&
      item.imageId === imageId &&
      item.source &&
      item.reviewId &&
      item.reviewStatus === "clinician reviewed" &&
      item.coordinateSpace === "natural-pixels" &&
      typeof item.path === "string" &&
      item.path.trim().length > 0
    );
  }

  function modalityLabel(type, lang) {
    if (type === "dermoscopy") return t("dermoscopy", lang);
    if (type === "histopathology") return t("histopathology", lang);
    return t("photo", lang);
  }

  function makeToolButton(tool, iconName, label, pressed) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "dv-btn dv-icon-btn";
    btn.dataset.tool = tool;
    btn.title = label;
    btn.setAttribute("aria-label", label);
    if (typeof pressed === "boolean") btn.setAttribute("aria-pressed", String(pressed));
    btn.appendChild(glyph(iconName));
    return btn;
  }

  function clamp(value, min, max) {
    return Math.max(min, Math.min(max, value));
  }

  function create(image, options = {}) {
    const lang = langCode(options.lang);
    const disclosed = Boolean(options.disclosed);
    const full = Boolean(options.full);
    const onFullscreen = typeof options.onFullscreen === "function" ? options.onFullscreen : null;
    const onClose = typeof options.onClose === "function" ? options.onClose : null;
    const imgId = image.id || image.src || "image";
    const v = stateFor(imgId);
    const label = options.label || modalityLabel(image.type, lang);
    const altText = disclosed
      ? (image.alt || `${label}. ${t("neutralAlt", lang)}`)
      : `${label}. ${image.blindAlt || t("neutralAlt", lang)}`;

    const rootEl = document.createElement("div");
    rootEl.className = "dv-viewer" + (full ? " is-expanded" : "");
    rootEl.dataset.image = imgId;
    rootEl.dataset.reveal = disclosed ? "1" : "0";
    rootEl.dataset.noTranslate = "";
    rootEl.setAttribute("role", "group");
    rootEl.setAttribute("aria-label", label);

    const stage = document.createElement("div");
    stage.className = "dv-stage";
    stage.tabIndex = 0;
    stage.setAttribute("role", "group");
    stage.setAttribute("aria-label", `${label}. ${t("hint", lang)}`);
    stage.setAttribute("aria-keyshortcuts", "+ - 0 ArrowLeft ArrowRight ArrowUp ArrowDown L F");

    const plane = document.createElement("div");
    plane.className = "dv-plane";
    const photo = document.createElement("img");
    photo.draggable = false;
    photo.src = image.src;
    photo.alt = altText;
    photo.decoding = "async";
    if (options.eager) photo.loading = "eager";
    plane.appendChild(photo);

    const glass = document.createElement("div");
    glass.className = "dv-glass";
    glass.hidden = true;
    glass.setAttribute("aria-hidden", "true");

    const missing = document.createElement("span");
    missing.className = "dv-missing";
    missing.setAttribute("role", "status");
    missing.hidden = true;
    missing.textContent = t("missing", lang);

    const roiStatus = document.createElement("div");
    roiStatus.className = "dv-roi";
    roiStatus.setAttribute("role", "status");
    roiStatus.hidden = true;
    roiStatus.textContent = t("noROI", lang);

    stage.append(plane, glass, missing, roiStatus);

    const bar = document.createElement("div");
    bar.className = "dv-bar";
    bar.setAttribute("role", "group");
    bar.setAttribute("aria-label", t("controls", lang));

    const zoomOutBtn = makeToolButton("zoomOut", "minus", t("zoomOut", lang));
    const scaleBtn = document.createElement("button");
    scaleBtn.type = "button";
    scaleBtn.className = "dv-btn dv-scale";
    scaleBtn.dataset.tool = "reset";
    scaleBtn.title = t("reset", lang);
    scaleBtn.setAttribute("aria-label", t("reset", lang));
    scaleBtn.textContent = "100%";
    const zoomInBtn = makeToolButton("zoomIn", "plus", t("zoomIn", lang));

    const sep = document.createElement("span");
    sep.className = "dv-sep";
    sep.setAttribute("aria-hidden", "true");

    const lensBtn = makeToolButton("lens", "lens", t("lens", lang), v.lens);
    const canvasBtn = makeToolButton("canvas", "contrast", t("canvas", lang), v.dim);

    bar.append(zoomOutBtn, scaleBtn, zoomInBtn, sep, lensBtn);
    let annotationBtn = null;
    if (disclosed) {
      annotationBtn = makeToolButton("annotation", "target", t("annotation", lang), v.marks);
      bar.appendChild(annotationBtn);
    }
    bar.appendChild(canvasBtn);

    if (full) {
      if (onClose) bar.appendChild(makeToolButton("close", "close", t("close", lang)));
    } else if (options.allowFullscreen !== false) {
      bar.appendChild(makeToolButton("fullscreen", "full", t("fullscreen", lang)));
    }

    rootEl.append(stage, bar);

    const regions = disclosed ? filterVerifiedAnnotations(imgId, image.annotations) : [];
    let lx;
    let ly;
    let lastTap = 0;
    let dragged = false;
    let origin = [0, 0];
    const pointers = new Map();

    function paint() {
      const w = stage.clientWidth;
      const h = stage.clientHeight;
      if (!w || !h) return;
      const ratio = (photo.naturalWidth && photo.naturalHeight) ? (photo.naturalWidth / photo.naturalHeight) : (w / h);
      const iw = Math.min(w, h * ratio);
      const ih = iw / ratio;
      const dx = Math.max(0, (iw * v.z - w) / 2);
      const dy = Math.max(0, (ih * v.z - h) / 2);
      v.x = clamp(v.x, -dx, dx);
      v.y = clamp(v.y, -dy, dy);
      plane.style.width = iw + "px";
      plane.style.height = ih + "px";
      plane.style.transform = `translate(${v.x}px, ${v.y}px) scale(${v.z})`;
      stage.classList.toggle("is-dim", v.dim);
      stage.classList.toggle("is-active", v.z > 1 || v.lens);
      scaleBtn.textContent = Math.round(v.z * 100) + "%";
      lensBtn.setAttribute("aria-pressed", String(v.lens));
      canvasBtn.setAttribute("aria-pressed", String(v.dim));
      if (annotationBtn) annotationBtn.setAttribute("aria-pressed", String(v.marks));
      roiStatus.hidden = !disclosed || !v.marks || regions.length > 0;
      plane.querySelectorAll("svg.dv-roi-svg").forEach(node => node.remove());
      if (disclosed && v.marks && regions.length && photo.naturalWidth) {
        for (const r of regions) {
          const ns = "http://www.w3.org/2000/svg";
          const svg = document.createElementNS(ns, "svg");
          svg.classList.add("dv-roi-svg");
          svg.setAttribute("viewBox", `0 0 ${photo.naturalWidth} ${photo.naturalHeight}`);
          svg.setAttribute("role", "img");
          svg.setAttribute("aria-label", typeof r.label === "string" ? r.label : (r.label?.[lang] || r.label?.en || t("annotation", lang)));
          const p = document.createElementNS(ns, "path");
          p.setAttribute("d", r.path);
          svg.appendChild(p);
          plane.appendChild(svg);
        }
      }
      glass.hidden = !v.lens || !photo.naturalWidth || photo.hidden;
      if (!glass.hidden) {
        const x = clamp(lx ?? w / 2, 0, w);
        const y = clamp(ly ?? h / 2, 0, h);
        const k = 2.2;
        const radius = (glass.clientWidth || 140) / 2;
        glass.style.left = x + "px";
        glass.style.top = y + "px";
        glass.style.backgroundImage = `url("${photo.currentSrc || photo.src}")`;
        glass.style.backgroundSize = `${iw * v.z * k}px ${ih * v.z * k}px`;
        glass.style.backgroundPosition =
          `${radius - (x - w / 2 - v.x + (iw * v.z) / 2) * k}px ` +
          `${radius - (y - h / 2 - v.y + (ih * v.z) / 2) * k}px`;
      }
    }

    function zoom(nextZoom, cx = 0, cy = 0) {
      const z = clamp(nextZoom, 1, 6);
      const k = z / v.z;
      v.x = cx + (v.x - cx) * k;
      v.y = cy + (v.y - cy) * k;
      v.z = z;
      paint();
    }

    let observer = null;
    if (typeof ResizeObserver === "function") {
      observer = new ResizeObserver(paint);
      observer.observe(stage);
    }

    photo.addEventListener("load", paint);
    photo.addEventListener("error", () => {
      photo.hidden = true;
      missing.hidden = false;
      glass.hidden = true;
    });
    if (photo.complete) {
      if (!photo.naturalWidth) {
        photo.hidden = true;
        missing.hidden = false;
      } else {
        requestAnimationFrame(paint);
      }
    }

    function triggerFullscreen() {
      if (onFullscreen) {
        onFullscreen(image, disclosed);
      } else {
        openModal([image], { disclosed, lang, title: label });
      }
    }

    rootEl.addEventListener("click", event => {
      const btn = event.target.closest?.("[data-tool]");
      if (!btn || !rootEl.contains(btn)) return;
      const action = btn.dataset.tool;
      if (action === "zoomIn") zoom(v.z + 0.5);
      else if (action === "zoomOut") zoom(v.z - 0.5);
      else if (action === "reset") {
        v.lens = false;
        lx = undefined;
        ly = undefined;
        zoom(1);
      } else if (action === "lens") {
        v.lens = !v.lens;
        paint();
      } else if (action === "canvas") {
        v.dim = !v.dim;
        paint();
      } else if (action === "annotation" && disclosed) {
        v.marks = !v.marks;
        paint();
      } else if (action === "fullscreen") {
        triggerFullscreen();
      } else if (action === "close" && onClose) {
        onClose();
      }
    });

    stage.addEventListener("keydown", event => {
      const delta = {
        ArrowLeft: [-28, 0],
        ArrowRight: [28, 0],
        ArrowUp: [0, -28],
        ArrowDown: [0, 28]
      }[event.key];
      if (delta) {
        event.preventDefault();
        if (v.lens) {
          lx = clamp((lx ?? stage.clientWidth / 2) + delta[0], 0, stage.clientWidth);
          ly = clamp((ly ?? stage.clientHeight / 2) + delta[1], 0, stage.clientHeight);
        } else {
          v.x += delta[0];
          v.y += delta[1];
        }
        paint();
        return;
      }
      if (["+", "=", "-", "0"].includes(event.key)) {
        event.preventDefault();
        zoom(event.key === "0" ? 1 : v.z + (event.key === "-" ? -0.5 : 0.5));
        return;
      }
      if (event.key.toLowerCase() === "l") {
        event.preventDefault();
        v.lens = !v.lens;
        paint();
        return;
      }
      if (event.key.toLowerCase() === "f" && !full && options.allowFullscreen !== false) {
        event.preventDefault();
        triggerFullscreen();
      }
    });

    function pos(event) {
      const r = stage.getBoundingClientRect();
      return [event.clientX - r.left, event.clientY - r.top];
    }

    function distance() {
      const [a, b] = pointers.values();
      return Math.hypot(a[0] - b[0], a[1] - b[1]) || 1;
    }

    stage.addEventListener("pointerdown", event => {
      if (event.button !== 0) return;
      if (typeof stage.setPointerCapture === "function") {
        try { stage.setPointerCapture(event.pointerId); } catch (_) { /* synthetic events may lack pointerId */ }
      }
      origin = pos(event);
      pointers.set(event.pointerId, origin);
      dragged = pointers.size > 1;
      if (v.lens) {
        [lx, ly] = origin;
        paint();
      }
    });

    stage.addEventListener("pointermove", event => {
      const [x, y] = pos(event);
      const prev = pointers.get(event.pointerId);
      if (!prev) {
        if (v.lens && event.pointerType === "mouse") {
          lx = x;
          ly = y;
          paint();
        }
        return;
      }
      if (Math.hypot(x - origin[0], y - origin[1]) > 5) dragged = true;
      const before = pointers.size === 2 ? distance() : 1;
      pointers.set(event.pointerId, [x, y]);
      if (pointers.size === 2) {
        const [a, b] = pointers.values();
        zoom(
          (v.z * distance()) / before,
          (a[0] + b[0] - stage.clientWidth) / 2,
          (a[1] + b[1] - stage.clientHeight) / 2
        );
      } else if (v.lens) {
        lx = x;
        ly = y;
        paint();
      } else if (v.z > 1) {
        v.x += x - prev[0];
        v.y += y - prev[1];
        paint();
      }
    });

    stage.addEventListener("pointercancel", event => {
      pointers.delete(event.pointerId);
      lastTap = 0;
    });

    stage.addEventListener("pointerup", event => {
      pointers.delete(event.pointerId);
      if (dragged || v.lens || pointers.size) return;
      const now = Date.now();
      if (now - lastTap < 340) {
        const [x, y] = pos(event);
        zoom(v.z > 1 ? 1 : 2, x - stage.clientWidth / 2, y - stage.clientHeight / 2);
        lastTap = 0;
      } else {
        lastTap = now;
      }
    });

    stage.addEventListener("wheel", event => {
      if (!full && !event.ctrlKey && v.z === 1) return;
      event.preventDefault();
      const [x, y] = pos(event);
      const step = event.deltaY < 0 ? 0.35 : -0.35;
      zoom(v.z + step, x - stage.clientWidth / 2, y - stage.clientHeight / 2);
    }, { passive: false });

    rootEl.repaint = paint;
    rootEl.dispose = () => {
      if (observer) observer.disconnect();
    };
    rootEl.getState = () => ({ ...v });
    return rootEl;
  }

  let modalDialog = null;
  let openerElement = null;
  let activeViewers = [];

  function ensureDialog() {
    if (modalDialog && modalDialog.isConnected) return modalDialog;
    modalDialog = document.createElement("dialog");
    modalDialog.className = "dv-dialog";
    modalDialog.dataset.noTranslate = "";
    modalDialog.addEventListener("close", () => {
      activeViewers.forEach(v => v.dispose?.());
      activeViewers = [];
      modalDialog.replaceChildren();
      document.querySelectorAll(".dv-viewer").forEach(v => v.repaint?.());
      if (openerElement && openerElement.isConnected) {
        try { openerElement.focus({ preventScroll: true }); } catch (_) { openerElement.focus?.(); }
      }
      openerElement = null;
    });
    document.body.appendChild(modalDialog);
    return modalDialog;
  }

  function openModal(imagesInput, options = {}) {
    if (typeof document === "undefined") return null;
    const list = Array.isArray(imagesInput) ? imagesInput.filter(Boolean) : [imagesInput].filter(Boolean);
    if (!list.length) return null;
    const lang = langCode(options.lang);
    const disclosed = Boolean(options.disclosed);
    const dialog = ensureDialog();
    if (typeof dialog.showModal !== "function") return null;

    openerElement = document.activeElement;
    activeViewers.forEach(v => v.dispose?.());
    activeViewers = [];

    let mode = options.initialIndex != null ? options.initialIndex : 0;
    const isPair = list.length === 2;

    const head = document.createElement("div");
    head.className = "dv-dialog-head";
    const heading = document.createElement("strong");
    heading.className = "dv-dialog-title";
    heading.textContent = options.title || (isPair ? "Docutis Pro" : modalityLabel(list[0].type, lang));
    const closeBtn = makeToolButton("close", "close", t("close", lang));
    closeBtn.addEventListener("click", () => dialog.close());
    head.append(heading, closeBtn);

    const tabs = document.createElement("div");
    tabs.className = "dv-dialog-tabs";
    tabs.setAttribute("role", "group");
    tabs.setAttribute("aria-label", t("controls", lang));

    const body = document.createElement("div");
    body.className = "dv-dialog-body";

    function mountMode(nextMode) {
      mode = nextMode;
      activeViewers.forEach(v => v.dispose?.());
      activeViewers = [];
      body.replaceChildren();
      const targets = nextMode === "compare" ? list : [list[nextMode] || list[0]];
      body.classList.toggle("is-duo", targets.length === 2);
      for (const item of targets) {
        const cell = document.createElement("div");
        cell.className = "dv-dialog-cell";
        if (targets.length === 2) {
          const cap = document.createElement("span");
          cap.className = "dv-dialog-caption";
          cap.textContent = item.label || modalityLabel(item.type, lang);
          cell.appendChild(cap);
        }
        const instance = create(item, {
          lang,
          disclosed,
          full: true,
          eager: true,
          onClose: targets.length === 1 ? () => dialog.close() : null
        });
        activeViewers.push(instance);
        cell.appendChild(instance);
        body.appendChild(cell);
      }
      tabs.querySelectorAll("button").forEach(btn => {
        btn.setAttribute("aria-pressed", String(btn.dataset.mode === String(nextMode)));
      });
      requestAnimationFrame(() => {
        activeViewers.forEach(v => v.repaint?.());
        const firstStage = body.querySelector(".dv-stage");
        if (firstStage) firstStage.focus({ preventScroll: true });
      });
    }

    if (isPair) {
      const tabDefs = [
        [0, list[0].label || modalityLabel(list[0].type, lang)],
        [1, list[1].label || modalityLabel(list[1].type, lang)],
        ["compare", t("compare", lang)]
      ];
      for (const [m, lbl] of tabDefs) {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "dv-tab";
        b.dataset.mode = String(m);
        b.textContent = lbl;
        b.addEventListener("click", () => mountMode(m));
        tabs.appendChild(b);
      }
      dialog.replaceChildren(head, tabs, body);
    } else {
      dialog.replaceChildren(head, body);
    }

    if (!dialog.open) dialog.showModal();
    mountMode(mode);
    return dialog;
  }

  return Object.freeze({
    create,
    openModal,
    stateFor,
    resetAll,
    verifiedAnnotations,
    filterVerifiedAnnotations,
    modalityLabel
  });
});
