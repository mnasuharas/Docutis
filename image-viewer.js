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
    syncZoom: ["Zoom both together", "Birlikte yakınlaştır", "Gemeinsam zoomen"],
    syncNote: [
      "Same zoom level; real sizes may differ.",
      "Yakınlaştırma düzeyi aynı; gerçek boyutlar farklı olabilir.",
      "Gleiche Zoomstufe; reale Größen können abweichen."
    ],
    kinds: {
      point: ["Point", "Nokta", "Punkt"], arrow: ["Arrow", "Ok", "Pfeil"], circle: ["Circle", "Daire", "Kreis"],
      marker: ["Marker", "İşaret", "Marker"], polyline: ["Line", "Çizgi", "Linie"], polygon: ["Area", "Alan", "Fläche"],
      path: ["Outline", "Kontur", "Kontur"]
    },
    zones: [
      ["upper left", "sol üst", "oben links"], ["upper centre", "üst orta", "oben Mitte"], ["upper right", "sağ üst", "oben rechts"],
      ["middle left", "sol orta", "Mitte links"], ["centre", "merkez", "Zentrum"], ["middle right", "sağ orta", "Mitte rechts"],
      ["lower left", "sol alt", "unten links"], ["lower centre", "alt orta", "unten Mitte"], ["lower right", "sağ alt", "unten rechts"]
    ],
    controls: ["Image controls", "Görsel araçları", "Bildwerkzeuge"],
    zoomIn: ["Zoom in", "Yakınlaştır", "Vergrößern"],
    zoomOut: ["Zoom out", "Uzaklaştır", "Verkleinern"],
    reset: ["Reset zoom", "Yakınlaştırmayı sıfırla", "Zurücksetzen"],
    lens: ["Magnifier", "Büyüteç", "Lupe"],
    annotation: ["Verified annotations", "Doğrulanmış işaretlemeler", "Geprüfte Markierungen"],
    draft: ["Draft annotations", "Taslak işaretlemeler", "Markierungen im Entwurf"],
    noDraft: ["No annotations in this draft.", "Bu taslakta işaretleme yok.", "Dieser Entwurf enthält keine Markierungen."],
    draw: ["Select a point or enter its coordinates below.", "Bir nokta seçin veya aşağıya koordinatlarını girin.", "Wählen Sie einen Punkt oder geben Sie unten seine Koordinaten ein."],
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

  function pickWord(entry, lang) {
    const code = langCode(lang);
    return code === "tr" ? entry[1] : code === "de" ? entry[2] : entry[0];
  }

  function t(key, lang) {
    const entry = WORDS[key];
    return entry ? pickWord(entry, lang) : key;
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

  // Workbench paths are absolute vertex lists. Legacy reviewed SVG paths can also contain curves.
  function validateAnnotationGeometry(item) {
    if (!item || typeof item !== "object") return false;
    const d = item.imageDimensions;
    if (d && (!Number.isSafeInteger(d.width) || d.width <= 0 || !Number.isSafeInteger(d.height) || d.height <= 0)) return false;
    const inside = (x, y) => Number.isFinite(x) && Number.isFinite(y) && x >= 0 && y >= 0 &&
      (!d || (x <= d.width && y <= d.height));
    const kind = item.type || (typeof item.path === "string" ? "path" : "");
    if (kind === "point") return inside(item.x, item.y);
    if (kind === "circle") return inside(item.x, item.y) && Number.isFinite(item.r) && item.r > 0 &&
      (!d || item.r * 2 <= Math.max(d.width, d.height));
    if (kind === "marker") return inside(item.x, item.y) && Number.isSafeInteger(item.number) && item.number >= 1 && item.number <= 99;
    if (kind === "arrow") return inside(item.x1, item.y1) && inside(item.x2, item.y2) && (item.x1 !== item.x2 || item.y1 !== item.y2);
    if (kind === "path") {
      if (typeof item.path !== "string" || !/^\s*[Mm][\s,0-9.eE+\-]+[LlHhVvQqTtSsCcAa][MmLlHhVvQqTtSsCcAaZz\s,0-9.eE+\-]+$/.test(item.path)) return false;
      if (!item.points) {
        // Bound workbench paths must carry inspectable vertices. Older SVG records predate that field.
        if (item.sourceFingerprint) return false;
        const tokens = item.path.match(/[MmLlHhVvQqTtSsCcAaZz]|[+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?/g) || [];
        const counts = { M: 2, L: 2, H: 1, V: 1, Q: 4, T: 2, S: 4, C: 6, A: 7, Z: 0 };
        let current;
        for (let i = 0; i < tokens.length;) {
          if (Object.hasOwn(counts, tokens[i].toUpperCase())) current = tokens[i++].toUpperCase();
          if (!current) return false;
          const size = counts[current];
          if (!size) { current = null; continue; }
          const args = tokens.slice(i, i + size).map(Number);
          if (args.length !== size || !args.every(Number.isFinite)) return false;
          i += size;
        }
        return true;
      }
      if (!Array.isArray(item.points) || item.points.some(pt => !Array.isArray(pt)) || item.path !== pathFromPoints(item.points)) return false;
    } else if (kind !== "polyline" && kind !== "polygon") return false;
    return Array.isArray(item.points) && item.points.length >= (kind === "polygon" ? 3 : 2) &&
      item.points.every(pt => Array.isArray(pt) && pt.length === 2 && inside(...pt)) &&
      new Set(item.points.map(pt => pt.join(","))).size >= (kind === "polygon" ? 3 : 2);
  }

  function pathFromPoints(points) {
    return "M" + points.map(pt => pt.join(" ")).join(" L");
  }

  function validateAnnotationRecord(item, expectedImageId, options = {}) {
    if (!item || typeof item !== "object") return false;
    if (!item.imageId || (expectedImageId && item.imageId !== expectedImageId)) return false;
    if (item.sourceFingerprint && !/^sha256:[a-f0-9]{64}$/.test(item.sourceFingerprint)) return false;
    if (options.sourceFingerprint && item.sourceFingerprint !== options.sourceFingerprint) return false;
    if (item.coordinateSpace !== "natural-pixels") return false;
    if (!validateAnnotationGeometry(item)) return false;
    if (!options.allowDraft) {
      // Production mode: strictly requires verified clinician review + provenance metadata. Never auto-approve drafts.
      if (item.reviewStatus !== "clinician reviewed") return false;
      const present = value => typeof value === "string" && value.trim();
      if (!present(item.source) || !present(item.reviewId)) return false;
      // A bare circle or number means nothing without its text, so these need a label a screen reader can speak.
      if ((item.type === "circle" || item.type === "marker") && !annotationLabel(item, "en").trim()) return false;
      if (item.decision && item.decision !== "approved") return false;
      // Legacy source + reviewId records are still accepted. Versioned exports need explicit provenance.
      if (item.sourceFingerprint && (!present(item.reviewerId) || !present(item.reviewerRole) || !item.reviewedAt ||
          !item.imageDimensions || !Number.isSafeInteger(item.version) || item.version < 1)) return false;
      if (item.reviewedAt && (!/^\d{4}-\d{2}-\d{2}$/.test(item.reviewedAt) ||
          !Number.isFinite(Date.parse(item.reviewedAt)) || new Date(item.reviewedAt).toISOString().slice(0, 10) !== item.reviewedAt)) return false;
    }
    return true;
  }

  function filterVerifiedAnnotations(imageId, extraList, options = {}) {
    const source = [
      ...(Object.hasOwn(verifiedAnnotations, imageId) ? verifiedAnnotations[imageId] : []),
      ...(Array.isArray(extraList) ? extraList : [])
    ];
    return source.filter(item => validateAnnotationRecord(item, imageId, options));
  }

  function localText(value, lang) {
    const text = typeof value === "string" ? value : (value?.[langCode(lang)] || value?.en);
    return typeof text === "string" ? text : "";
  }

  function annotationLabel(item, lang) {
    return localText(item.label, lang);
  }

  // The place an annotation points at, in natural pixels.
  function annotationAnchor(item) {
    if (item.type === "arrow") return [item.x2, item.y2];
    if (Number.isFinite(item.x)) return [item.x, item.y];
    const points = item.points || [(item.path.match(/[+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?/g) || [0, 0]).slice(0, 2).map(Number)];
    return [0, 1].map(axis => points.reduce((sum, pt) => sum + pt[axis], 0) / points.length);
  }

  // Text equivalent of a mark: number or shape, label, optional description, and where it sits in the full image.
  function describeAnnotation(item, naturalWidth, naturalHeight, lang) {
    const kind = item.type || "path";
    const [x, y] = annotationAnchor(item);
    const third = (value, size) => clamp(Math.floor(value / size * 3), 0, 2);
    const zone = pickWord(WORDS.zones[third(y, naturalHeight) * 3 + third(x, naturalWidth)], lang);
    const name = pickWord(WORDS.kinds[kind], lang) + (kind === "marker" ? " " + item.number : "");
    const text = [annotationLabel(item, lang), localText(item.description, lang)].filter(Boolean).join(". ");
    return `${name} (${zone})${text ? ": " + text : ""}`;
  }

  function buildAnnotationSvg(regions, naturalWidth, naturalHeight, options = {}) {
    const ns = "http://www.w3.org/2000/svg";
    const lang = langCode(options.lang);
    const showLabels = options.showLabels !== false;
    const svg = document.createElementNS(ns, "svg");
    svg.classList.add("dv-roi-svg");
    svg.setAttribute("viewBox", `0 0 ${naturalWidth} ${naturalHeight}`);
    svg.setAttribute("preserveAspectRatio", "xMidYMid meet");
    svg.setAttribute("role", "img");
    svg.setAttribute("aria-label", t(options.allowDraft ? "draft" : "annotation", lang));
    const unit = Math.max(2, Math.round(Math.min(naturalWidth, naturalHeight) * 0.008));
    // Natural pixels per CSS pixel on screen. Circles and numbers keep a readable size at every width and zoom.
    const px = options.pixelScale > 0 ? options.pixelScale : unit / 2.5;

    for (const r of regions) {
      const g = document.createElementNS(ns, "g");
      g.classList.add("dv-roi-item");
      if (r.id) g.dataset.annotationId = r.id;
      const labelText = annotationLabel(r, lang);
      const kind = r.type || (typeof r.path === "string" ? "path" : "");
      let lx = 0;
      let ly = 0;

      if (kind === "point") {
        const outer = document.createElementNS(ns, "circle");
        outer.setAttribute("cx", String(r.x));
        outer.setAttribute("cy", String(r.y));
        outer.setAttribute("r", String(r.r || unit * 3));
        outer.setAttribute("stroke-width", String(unit));
        const dot = document.createElementNS(ns, "circle");
        dot.setAttribute("cx", String(r.x));
        dot.setAttribute("cy", String(r.y));
        dot.setAttribute("r", String(Math.max(2, unit)));
        dot.setAttribute("fill", "currentColor");
        g.append(outer, dot);
        lx = r.x + unit * 4;
        ly = r.y - unit * 2;
      } else if (kind === "circle") {
        // Dark casing under a light ring stays visible on pale and dark skin without covering the structure.
        for (const [width, colour] of [[5, "#101215"], [2.5, "#ffffff"]]) {
          const ring = document.createElementNS(ns, "circle");
          ring.setAttribute("cx", String(r.x));
          ring.setAttribute("cy", String(r.y));
          ring.setAttribute("r", String(r.r));
          ring.setAttribute("stroke", colour);
          ring.setAttribute("stroke-width", String(width * px));
          g.appendChild(ring);
        }
        lx = r.x;
        ly = r.y - r.r - unit * 2;
      } else if (kind === "marker") {
        const disc = document.createElementNS(ns, "circle");
        disc.setAttribute("cx", String(r.x));
        disc.setAttribute("cy", String(r.y));
        disc.setAttribute("r", String(11 * px));
        disc.setAttribute("fill", "#101215");
        disc.setAttribute("stroke", "#ffffff");
        disc.setAttribute("stroke-width", String(2 * px));
        const digit = document.createElementNS(ns, "text");
        digit.setAttribute("x", String(r.x));
        digit.setAttribute("y", String(r.y));
        digit.setAttribute("dy", "0.35em");
        digit.setAttribute("text-anchor", "middle");
        digit.setAttribute("font-size", String(13 * px));
        digit.setAttribute("font-weight", "700");
        digit.setAttribute("fill", "#ffffff");
        digit.setAttribute("stroke", "none");
        digit.textContent = String(r.number);
        g.append(disc, digit);
      } else if (kind === "arrow") {
        const line = document.createElementNS(ns, "line");
        line.setAttribute("x1", String(r.x1));
        line.setAttribute("y1", String(r.y1));
        line.setAttribute("x2", String(r.x2));
        line.setAttribute("y2", String(r.y2));
        line.setAttribute("stroke-width", String(unit));
        const angle = Math.atan2(r.y2 - r.y1, r.x2 - r.x1);
        const head = unit * 4.5;
        const p1x = r.x2 - head * Math.cos(angle - Math.PI / 6);
        const p1y = r.y2 - head * Math.sin(angle - Math.PI / 6);
        const p2x = r.x2 - head * Math.cos(angle + Math.PI / 6);
        const p2y = r.y2 - head * Math.sin(angle + Math.PI / 6);
        const tip = document.createElementNS(ns, "polygon");
        tip.setAttribute("points", `${r.x2},${r.y2} ${p1x.toFixed(1)},${p1y.toFixed(1)} ${p2x.toFixed(1)},${p2y.toFixed(1)}`);
        tip.setAttribute("fill", "currentColor");
        g.append(line, tip);
        lx = r.x1;
        ly = r.y1 - unit * 2;
      } else if (kind === "polyline" || kind === "polygon") {
        const poly = document.createElementNS(ns, kind);
        poly.setAttribute("points", r.points.map(pt => `${pt[0]},${pt[1]}`).join(" "));
        poly.setAttribute("stroke-width", String(unit));
        if (kind === "polygon") poly.setAttribute("fill", "rgba(200,16,26,0.16)");
        g.appendChild(poly);
        lx = r.points[0][0];
        ly = r.points[0][1] - unit * 2;
      } else if (kind === "path") {
        const p = document.createElementNS(ns, "path");
        p.setAttribute("d", r.path);
        p.setAttribute("stroke-width", String(unit));
        g.appendChild(p);
        const start = r.points?.[0] || r.path.match(/[+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?/g);
        if (start) [lx, ly] = start.slice(0, 2).map(Number);
      }

      // A numbered marker's text belongs to the list below the image.
      if (showLabels && labelText && kind !== "marker") {
        const txt = document.createElementNS(ns, "text");
        txt.setAttribute("x", String(Math.max(unit * 2, Math.min(naturalWidth - unit * 4, lx))));
        txt.setAttribute("y", String(Math.max(unit * 5, Math.min(naturalHeight - unit * 2, ly))));
        if (lx > naturalWidth / 2) txt.setAttribute("text-anchor", "end");
        txt.setAttribute("font-size", String(Math.max(12, unit * 4.5)));
        txt.setAttribute("fill", "#ffffff");
        txt.setAttribute("stroke", "#101215");
        txt.setAttribute("stroke-width", String(Math.max(1, unit * 0.5)));
        txt.setAttribute("paint-order", "stroke");
        txt.textContent = labelText;
        g.appendChild(txt);
      }
      svg.appendChild(g);
    }
    return svg;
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
    const allowDraft = disclosed && options.allowDraftAnnotations === true;
    const draw = allowDraft && typeof options.onImagePoint === "function" ? options.onImagePoint : null;
    let showLabels = options.showAnnotationLabels !== false;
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
    stage.setAttribute("aria-label", `${label}. ${t(draw ? "draw" : "hint", lang)}`);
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
    roiStatus.textContent = t(allowDraft ? "noDraft" : "noROI", lang);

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
      annotationBtn = makeToolButton("annotation", "target", t(allowDraft ? "draft" : "annotation", lang), v.marks);
      bar.appendChild(annotationBtn);
    }
    bar.appendChild(canvasBtn);

    if (full) {
      if (onClose) bar.appendChild(makeToolButton("close", "close", t("close", lang)));
    } else if (options.allowFullscreen !== false) {
      bar.appendChild(makeToolButton("fullscreen", "full", t("fullscreen", lang)));
    }

    const marksText = document.createElement("ul");
    marksText.className = "dv-marks";
    marksText.setAttribute("aria-label", t("annotation", lang));
    marksText.hidden = true;
    rootEl.append(stage, bar, marksText);

    const check = { allowDraft, sourceFingerprint: image.sourceFingerprint };
    let regions = disclosed ? filterVerifiedAnnotations(imgId, image.annotations, check) : [];
    if (allowDraft) {
      rootEl.setDraftAnnotations = (items, labels = true) => {
        regions = filterVerifiedAnnotations(imgId, items, check);
        showLabels = labels;
        paint();
      };
    }
    let lx;
    let ly;
    let lastTap = 0;
    let dragged = false;
    let onZoom = null;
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
      const visible = v.marks && photo.naturalWidth ? regions.filter(r =>
        (!r.sourceFingerprint || r.sourceFingerprint === image.sourceFingerprint) &&
        (!r.imageDimensions || (r.imageDimensions.width === photo.naturalWidth &&
          r.imageDimensions.height === photo.naturalHeight))) : [];
      roiStatus.hidden = !!draw || !disclosed || !v.marks || visible.length > 0 || !photo.naturalWidth;
      plane.querySelectorAll("svg.dv-roi-svg").forEach(node => node.remove());
      if (visible.length) {
        plane.appendChild(buildAnnotationSvg(visible, photo.naturalWidth, photo.naturalHeight, {
          lang, showLabels, allowDraft, pixelScale: photo.naturalWidth / (iw * v.z)
        }));
      }
      // The draft workbench keeps its own list, so the text list is for reviewed marks only.
      const lines = allowDraft ? [] : visible.map(r => describeAnnotation(r, photo.naturalWidth, photo.naturalHeight, lang));
      if (marksText.childElementCount !== lines.length) {
        marksText.replaceChildren(...lines.map(line => {
          const li = document.createElement("li");
          li.textContent = line;
          return li;
        }));
      }
      marksText.hidden = !lines.length;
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
      const changed = z !== v.z;
      v.x = cx + (v.x - cx) * k;
      v.y = cy + (v.y - cy) * k;
      v.z = z;
      paint();
      if (changed) onZoom?.(z);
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
        openModal([{ ...image, annotations: regions }], {
          disclosed, lang, title: label, allowDraftAnnotations: allowDraft, showAnnotationLabels: showLabels
        });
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
      if (!pointers.delete(event.pointerId) || dragged || v.lens || pointers.size) return;
      if (draw) {
        // The photo and SVG share one transformed plane. Coordinates are CSS pixels even at high DPR.
        const rect = photo.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width;
        const y = (event.clientY - rect.top) / rect.height;
        if (x >= 0 && x <= 1 && y >= 0 && y <= 1 && photo.naturalWidth) {
          draw([Math.round(x * photo.naturalWidth), Math.round(y * photo.naturalHeight)]);
        }
        return;
      }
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
    // Used by linkZoom. The follower keeps its own centre and does not report back.
    rootEl.setZoom = z => {
      const report = onZoom;
      onZoom = null;
      zoom(z);
      onZoom = report;
    };
    rootEl.setZoomListener = fn => { onZoom = fn; };
    return rootEl;
  }

  /* Optional shared zoom level for viewers shown side by side. Off by default. Panning always stays independent,
     because two photographs of different lesions have no common coordinates. */
  function linkZoom(viewers, options = {}) {
    const lang = langCode(options.lang);
    let on = Boolean(options.on);
    const box = document.createElement("div");
    box.className = "dv-sync";
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "dv-btn dv-sync-btn";
    btn.textContent = t("syncZoom", lang);
    const note = document.createElement("span");
    note.className = "dv-sync-note";
    note.setAttribute("role", "status");
    box.append(btn, note);
    const align = source => viewers.forEach(v => { if (v !== source) v.setZoom(source.getState().z); });
    function show() {
      btn.setAttribute("aria-pressed", String(on));
      note.textContent = on ? t("syncNote", lang) : "";
    }
    viewers.forEach(v => v.setZoomListener(() => { if (on) align(v); }));
    btn.addEventListener("click", () => {
      on = !on;
      show();
      if (on) align(viewers.reduce((a, b) => (b.getState().z > a.getState().z ? b : a)));
      options.onChange?.(on);
    });
    show();
    return box;
  }

  function creditLine(image) {
    return [image.creator || image.author || image.credit, image.license].filter(Boolean).join(" · ");
  }

  /* Two images side by side (stacked on phones). Each image carries its own `disclosed` flag, so an unrevealed image
     keeps a neutral description, shows no annotations and names no source. */
  function createPair(images, options = {}) {
    const lang = langCode(options.lang);
    const pair = document.createElement("div");
    pair.className = "dv-pair";
    pair.dataset.noTranslate = "";
    const grid = document.createElement("div");
    grid.className = "dv-pair-grid";
    let sync = Boolean(options.syncZoom);
    const viewers = images.map((image, index) => {
      const cell = document.createElement("div");
      cell.className = "dv-pair-cell";
      const caption = document.createElement("p");
      caption.className = "dv-pair-caption";
      caption.textContent = image.label || modalityLabel(image.type, lang);
      const viewer = create(image, {
        lang,
        disclosed: Boolean(image.disclosed),
        label: caption.textContent,
        eager: true,
        onFullscreen: () => openModal(images, { lang, initialIndex: index, title: options.title || t("compare", lang), credits: true, syncZoom: sync })
      });
      cell.append(caption, viewer, imageCredit(image, { blind: !image.disclosed }));
      grid.appendChild(cell);
      return viewer;
    });
    pair.append(linkZoom(viewers, { lang, on: sync, onChange: on => { sync = on; options.onSync?.(on); } }), grid);
    pair.viewers = viewers;
    pair.dispose = () => viewers.forEach(v => v.dispose());
    return pair;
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
    let sync = Boolean(options.syncZoom);
    const isPair = list.length === 2;

    const head = document.createElement("div");
    head.className = "dv-dialog-head";
    const heading = document.createElement("strong");
    heading.className = "dv-dialog-title";
    dialog.setAttribute("aria-labelledby", "dv-dialog-title");
    heading.id = "dv-dialog-title";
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
      tabs.querySelector(".dv-sync")?.remove();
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
          disclosed: item.disclosed ?? disclosed,
          label: item.label,
          full: true,
          allowDraftAnnotations: options.allowDraftAnnotations,
          showAnnotationLabels: options.showAnnotationLabels,
          eager: true,
          onClose: targets.length === 1 ? () => dialog.close() : null
        });
        activeViewers.push(instance);
        cell.appendChild(instance);
        if (options.credits && creditLine(item)) {
          const credit = document.createElement("span");
          credit.className = "dv-dialog-credit";
          credit.textContent = creditLine(item);
          cell.appendChild(credit);
        }
        body.appendChild(cell);
      }
      if (targets.length === 2) tabs.appendChild(linkZoom(activeViewers, { lang, on: sync, onChange: on => { sync = on; } }));
      tabs.querySelectorAll(".dv-tab").forEach(btn => {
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

  /* One complete image credit: author, source, licence link, change note, ShareAlike notice.
     blind: hides the source name and link, because an article title can give away the diagnosis. */
  const CREDIT_TEXT = {
    summary: { en: "Image credit and licence", tr: "Görsel kaynağı ve lisansı", de: "Bildnachweis und Lizenz" },
    source: { en: "Source", tr: "Kaynak", de: "Quelle" },
    changed: { en: "Changed by Docutis (cropped or re-encoded)", tr: "Docutis tarafından değiştirildi (kırpıldı veya yeniden kodlandı)", de: "Von Docutis bearbeitet (zugeschnitten oder neu kodiert)" },
    shareAlike: { en: "This adapted image is licensed under", tr: "Bu uyarlanmış görselin lisansı:", de: "Diese bearbeitete Aufnahme steht unter" },
    later: { en: "The source opens after your answer.", tr: "Kaynak, yanıtından sonra açılır.", de: "Die Quelle erscheint nach Ihrer Antwort." }
  };
  // The file name on Wikimedia Commons is the title of the work; CC licences before 4.0 ask for the title.
  function workTitle(url) {
    const name = /commons\.wikimedia\.org\/wiki\/File:([^?#]+)/.exec(url || "");
    try { return name ? `“${decodeURIComponent(name[1]).replace(/_/g, " ").replace(/\.\w{3,4}$/, "")}”` : ""; } catch { return ""; }
  }
  function imageCredit(image, options = {}) {
    const lang = ["tr", "de"].includes(document.documentElement?.lang) ? document.documentElement.lang : "en";
    const say = key => CREDIT_TEXT[key][lang];
    const box = document.createElement("details");
    box.className = "acf-fold dv-credit";
    box.setAttribute("data-no-translate", "");
    const summary = document.createElement("summary");
    summary.textContent = say("summary");
    const line = document.createElement("p");
    const link = (label, href) => {
      if (!/^https?:\/\//.test(href || "")) return document.createTextNode(label);
      const a = document.createElement("a");
      a.textContent = label; a.href = href; a.target = "_blank"; a.rel = "noopener noreferrer";
      return a;
    };
    const parts = [document.createTextNode(image.creator || image.author || image.credit || image.attribution || "")];
    if (!options.blind && image.sourceUrl) parts.push(link(image.source || workTitle(image.sourceUrl) || say("source"), image.sourceUrl));
    if (image.license) parts.push(link(image.license, image.licenseUrl));
    if (image.modificationStatus && image.modificationStatus !== "unmodified") {
      parts.push(document.createTextNode(say("changed")));
      if (/BY-SA/i.test(image.license || "")) parts.push(document.createTextNode(`${say("shareAlike")} ${image.license}`));
    }
    if (options.blind) parts.push(document.createTextNode(say("later")));
    parts.forEach((part, index) => { if (index) line.append(" · "); line.append(part); });
    box.append(summary, line);
    return box;
  }

  return Object.freeze({
    imageCredit,
    create,
    createPair,
    linkZoom,
    describeAnnotation,
    openModal,
    stateFor,
    resetAll,
    verifiedAnnotations,
    pathFromPoints,
    validateAnnotationGeometry,
    validateAnnotationRecord,
    filterVerifiedAnnotations,
    buildAnnotationSvg,
    modalityLabel
  });
});
