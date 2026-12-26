// One transform per image. Coordinates stay in CSS pixels, including on high-DPI screens.
const transforms = new Map();
const imageState = (img) => {
  if (!transforms.has(img.id))
    transforms.set(img.id, { z: 1, x: 0, y: 0, lens: false, dim: false, marks: false });
  return transforms.get(img.id);
};
// No reviewed regions in this edition. Only accept entries curated for the exact asset.
const verifiedRegions = Object.freeze({});
function viewer(img, disclosed = false, full = false) {
  const v = imageState(img);
  const label = t(img.type === "clinical" ? "photo" : "dermoscopy");
  const description = loc(img.alt) || t("alt");
  return `<div class="viewer ${full ? "expanded" : ""}" data-image="${img.id}" data-reveal="${+disclosed}" role="group" aria-label="${label}">
    <div class="stage" tabindex="0" role="group" aria-label="${label}. ${t("hint")}" aria-keyshortcuts="+ - ArrowLeft ArrowRight ArrowUp ArrowDown">
      <div class="plane"><img draggable="false" src="${asset(img.src)}" alt="${label}. ${esc(description)}"></div>
      <div class="glass" hidden aria-hidden="true"></div>
      <span class="missing" role="status" hidden>${t("missing")}</span>
      <div class="roi" role="status" hidden>${t("noROI")}</div>
    </div>
    <div class="bar" role="group" aria-label="${t("controls")}">
     ${iconButton("zoomOut", "minus")}<button class="scale" data-tool="reset" aria-label="${t("reset")}" title="${t("reset")}">100%</button>${iconButton("zoomIn", "plus")}
     <span class="sep"></span>${iconButton("lens", "search", v.lens)}
     ${disclosed ? iconButton("annotation", "target", v.marks) : ""}
     ${iconButton("canvas", "contrast", v.dim)}
     ${full ? iconButton("close", "x") : iconButton("fullscreen", "full")}
    </div></div>`;
}
function wireViewer(el) {
  const img = images.find((i) => i.id === el.dataset.image);
  const v = imageState(img),
    stage = $(".stage", el),
    plane = $(".plane", el),
    photo = $("img", el),
    glass = $(".glass", el);
  let lx,
    ly,
    lastTap = 0,
    dragged = false,
    origin;
  const pointers = new Map(),
    regions = (verifiedRegions[img.id] || []).filter((r) => r.source && r.reviewId && r.imageId === img.id);
  const clamp = (x, a, b) => Math.max(a, Math.min(x, b));
  function paint() {
    const w = stage.clientWidth,
      h = stage.clientHeight;
    if (!w || !h) return;
    const ratio = photo.naturalWidth / (photo.naturalHeight || 1) || w / h;
    const iw = Math.min(w, h * ratio),
      ih = iw / ratio;
    const dx = Math.max(0, (iw * v.z - w) / 2),
      dy = Math.max(0, (ih * v.z - h) / 2);
    v.x = clamp(v.x, -dx, dx);
    v.y = clamp(v.y, -dy, dy);
    plane.style.width = iw + "px";
    plane.style.height = ih + "px";
    plane.style.transform = `translate(${v.x}px,${v.y}px) scale(${v.z})`;
    stage.classList.toggle("dim", v.dim);
    stage.classList.toggle("active", v.z > 1 || v.lens);
    $(".scale", el).textContent = Math.round(v.z * 100) + "%";
    for (const [name, key] of [
      ["lens", "lens"],
      ["canvas", "dim"],
      ["annotation", "marks"],
    ])
      $('[data-tool="' + name + '"]', el)?.setAttribute("aria-pressed", v[key]);
    $(".roi", el).hidden = !v.marks || !!regions.length;
    plane.querySelectorAll("svg").forEach((n) => n.remove());
    if (v.marks)
      for (const r of regions) {
        const s = document.createElementNS("http://www.w3.org/2000/svg", "svg");
        s.setAttribute("viewBox", "0 0 " + photo.naturalWidth + " " + photo.naturalHeight);
        const path = document.createElementNS(s.namespaceURI, "path");
        path.setAttribute("d", r.path);
        s.setAttribute("aria-label", loc(r.label));
        s.setAttribute("role", "img");
        s.append(path);
        plane.append(s);
      }
    glass.hidden = !v.lens || !photo.naturalWidth;
    if (!glass.hidden) {
      const x = clamp(lx ?? w / 2, 0, w),
        y = clamp(ly ?? h / 2, 0, h);
      const k = 2.2,
        radius = glass.clientWidth / 2;
      Object.assign(glass.style, {
        left: x + "px",
        top: y + "px",
        backgroundImage: 'url("' + photo.src + '")',
        backgroundSize: iw * v.z * k + "px " + ih * v.z * k + "px",
        backgroundPosition:
          radius -
          (x - w / 2 - v.x + (iw * v.z) / 2) * k +
          "px " +
          (radius - (y - h / 2 - v.y + (ih * v.z) / 2) * k) +
          "px",
      });
    }
  }
  function zoom(value, x = 0, y = 0) {
    const z = clamp(value, 1, 6),
      k = z / v.z;
    v.x = x + (v.x - x) * k;
    v.y = y + (v.y - y) * k;
    v.z = z;
    paint();
  }
  const observer = new ResizeObserver(paint);
  observer.observe(stage);
  el.dispose = () => observer.disconnect();
  el.repaint = paint;
  photo.onload = paint;
  photo.onerror = () => {
    photo.hidden = true;
    $(".missing", el).hidden = false;
    glass.hidden = true;
  };
  if (photo.complete && !photo.naturalWidth) photo.onerror();
  paint();
  el.addEventListener("click", (e) => {
    const action = e.target.closest("[data-tool]")?.dataset.tool;
    if (!action) return;
    if (action === "zoomIn" || action === "zoomOut") zoom(v.z + (action === "zoomIn" ? 0.5 : -0.5));
    if (action === "reset") {
      v.lens = false;
      lx = ly = undefined;
      zoom(1);
    }
    if (action === "lens") {
      v.lens = !v.lens;
      paint();
    }
    if (action === "canvas") {
      v.dim = !v.dim;
      paint();
    }
    if (action === "annotation") {
      v.marks = !v.marks;
      paint();
    }
    if (action === "close") dialog.close();
    if (action === "fullscreen") examine(img, !!Number(el.dataset.reveal));
  });
  stage.onkeydown = (e) => {
    const delta = { ArrowLeft: [-28, 0], ArrowRight: [28, 0], ArrowUp: [0, -28], ArrowDown: [0, 28] }[e.key];
    if (delta) {
      e.preventDefault();
      if (v.lens) {
        lx = clamp((lx ?? stage.clientWidth / 2) + delta[0], 0, stage.clientWidth);
        ly = clamp((ly ?? stage.clientHeight / 2) + delta[1], 0, stage.clientHeight);
      } else {
        v.x += delta[0];
        v.y += delta[1];
      }
      paint();
    }
    if (["+", "=", "-", "0"].includes(e.key)) {
      e.preventDefault();
      zoom(e.key === "0" ? 1 : v.z + (e.key === "-" ? -0.5 : 0.5));
    }
  };
  const pos = (e) => {
    const r = stage.getBoundingClientRect();
    return [e.clientX - r.left, e.clientY - r.top];
  };
  const distance = () => {
    const [a, b] = pointers.values();
    return Math.hypot(a[0] - b[0], a[1] - b[1]) || 1;
  };
  stage.onpointerdown = (e) => {
    if (e.button !== 0) return;
    stage.setPointerCapture(e.pointerId);
    origin = pos(e);
    pointers.set(e.pointerId, origin);
    dragged = pointers.size > 1;
    if (v.lens) {
      [lx, ly] = origin;
      paint();
    }
  };
  stage.onpointermove = (e) => {
    const [x, y] = pos(e),
      prev = pointers.get(e.pointerId);
    if (!prev) {
      if (v.lens && e.pointerType === "mouse") {
        lx = x;
        ly = y;
        paint();
      }
      return;
    }
    if (Math.hypot(x - origin[0], y - origin[1]) > 5) dragged = true;
    const before = pointers.size === 2 ? distance() : 1;
    pointers.set(e.pointerId, [x, y]);
    if (pointers.size === 2) {
      const [a, b] = pointers.values();
      zoom(
        (v.z * distance()) / before,
        (a[0] + b[0] - stage.clientWidth) / 2,
        (a[1] + b[1] - stage.clientHeight) / 2,
      );
    } else if (v.lens) {
      lx = x;
      ly = y;
      paint();
    } else {
      v.x += x - prev[0];
      v.y += y - prev[1];
      paint();
    }
  };
  stage.onpointercancel = (e) => {
    pointers.delete(e.pointerId);
    lastTap = 0;
  };
  stage.onpointerup = (e) => {
    pointers.delete(e.pointerId);
    if (dragged || v.lens || pointers.size) return;
    const now = Date.now();
    if (now - lastTap < 340) {
      const [x, y] = pos(e);
      zoom(v.z > 1 ? 1 : 2, x - stage.clientWidth / 2, y - stage.clientHeight / 2);
      lastTap = 0;
    } else lastTap = now;
  };
}
function examine(img, disclosed) {
  modal(t(img.type === "clinical" ? "photo" : "dermoscopy"), viewer(img, disclosed, true), true);
  $(".stage", dialog).focus();
}
