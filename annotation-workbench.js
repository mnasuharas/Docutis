(() => {
  "use strict";
  const viewer = window.DOCUTIS_VIEWER;
  const $ = id => document.getElementById("wb" + id);
  const { storage: key, space } = document.querySelector(".wb-shell").dataset;
  const query = new URLSearchParams(location.search);
  const words = {
    title: ["Annotation workbench", "Görsel işaretleme alanı", "Bildmarkierungen bearbeiten"],
    language: ["Language", "Dil", "Sprache"],
    review: ["Clinical review", "Klinik inceleme", "Fachliche Prüfung"],
    privacy: [
      "For education only. Drafts stay in this browser. Export does not confer clinical approval or publish any marks. Do not enter patient identifiers.",
      "Yalnızca eğitim amaçlıdır. Taslaklar bu tarayıcıda kalır. Dışa aktarma işlemi klinik onay sağlamaz ve işaretlemeleri yayımlamaz. Hasta kimlik bilgilerini girmeyin.",
      "Nur für Lehrzwecke. Entwürfe bleiben in diesem Browser. Der Export bewirkt weder eine fachliche Freigabe noch eine Veröffentlichung. Keine identifizierenden Patientendaten eingeben."
    ],
    case: ["Case", "Vaka", "Fall"],
    image: ["Image", "Görüntü", "Bild"],
    draw: ["Place a mark", "İşaretleme ekle", "Markierung anlegen"],
    tool: ["Tool", "Araç", "Werkzeug"],
    label: ["Label (optional)", "Etiket (isteğe bağlı)", "Beschriftung (optional)"],
    labels: ["Show labels", "Etiketleri göster", "Beschriftungen anzeigen"],
    point: ["Point", "Nokta", "Punkt"],
    arrow: ["Arrow", "Ok", "Pfeil"],
    circle: ["Circle", "Daire", "Kreis"],
    marker: ["Numbered marker", "Numaralı işaret", "Nummerierter Marker"],
    polyline: ["Polyline", "Kırık çizgi", "Linienzug"],
    polygon: ["Polygon", "Çokgen", "Polygon"],
    path: ["Path", "Çizim yolu", "Pfad"],
    instructions: [
      "Tap the image or enter original pixel coordinates. Points and numbered markers save after one tap, arrows after two. For a circle tap the centre, then the edge. For other shapes choose Finish. Drag to pan when zoomed in.",
      "Görüntüye dokunun veya özgün piksel koordinatlarını girin. Nokta ve numaralı işaret tek dokunuşla, ok iki dokunuşla kaydedilir. Daire için önce merkeze, sonra kenara dokunun. Diğer şekiller için Bitir’i seçin. Yakınlaştırdıktan sonra kaydırmak için sürükleyin.",
      "Bild antippen oder Originalkoordinaten in Pixeln eingeben. Punkte und nummerierte Marker werden nach einem Tippen gespeichert, Pfeile nach zweimaligem Tippen. Für einen Kreis zuerst die Mitte, dann den Rand antippen. Bei anderen Formen „Fertig“ wählen. Zum Verschieben das vergrößerte Bild ziehen."
    ],
    add: ["Add vertex", "Nokta ekle", "Punkt setzen"],
    finish: ["Finish", "Bitir", "Fertig"],
    cancel: ["Cancel", "Vazgeç", "Abbrechen"],
    progress: ["Vertices", "Nokta sayısı", "Gesetzte Punkte"],
    drafts: ["Local drafts", "Yerel taslaklar", "Lokale Entwürfe"],
    undo: ["Undo", "Geri al", "Rückgängig"],
    redo: ["Redo", "Yinele", "Wiederholen"],
    clear: ["Clear image drafts", "Görüntünün taslaklarını sil", "Bildentwürfe löschen"],
    edit: ["Edit", "Düzenle", "Bearbeiten"],
    editing: ["Edit the label or redraw, then choose Finish.", "Etiketi düzenleyin veya yeniden çizin ve Bitir’i seçin.", "Beschriftung ändern oder neu zeichnen, dann „Fertig“ wählen."],
    remove: ["Delete", "Sil", "Löschen"],
    export: ["Export this image’s drafts", "Bu görüntünün taslaklarını dışa aktar", "Entwürfe dieses Bildes exportieren"],
    metadata: ["Optional review details for this export. Complete all three fields or leave them blank.", "İnceleme bilgileri bu dışa aktarım için isteğe bağlıdır. Üç alanı da doldurun veya boş bırakın.", "Optionale Prüfangaben für diesen Export. Alle drei Felder ausfüllen oder leer lassen."],
    reviewer: ["Reviewer ID", "İnceleyen kişinin kimliği", "Kennung der prüfenden Person"],
    role: ["Clinical role", "Klinik görev", "Klinische Funktion"],
    date: ["Review date", "İnceleme tarihi", "Prüfdatum"],
    generate: ["Generate JSON", "JSON oluştur", "JSON erstellen"],
    output: ["Draft JSON", "Taslak JSON", "JSON-Entwurf"],
    loading: ["Verifying image…", "Görüntü doğrulanıyor…", "Bild wird geprüft…"],
    failed: ["Cannot verify image ID, dimensions or file. Use HTTPS or localhost.", "Görüntü kimliği, boyutları veya dosya doğrulanamadı. HTTPS veya localhost kullanın.", "Bildkennung, Maße oder Datei konnten nicht geprüft werden. HTTPS oder localhost verwenden."],
    storage: ["Draft storage unavailable or invalid. No changes saved.", "Taslaklar okunamadı veya kaydedilemedi. Değişiklikler kaydedilmedi.", "Entwurfsspeicher nicht verfügbar oder ungültig. Änderungen wurden nicht gespeichert."],
    conflict: ["Drafts changed in another tab. Reload before editing.", "Taslaklar başka bir sekmede değişti. Düzenlemeden önce yeniden yükleyin.", "Entwürfe in einem anderen Tab geändert. Vor dem Bearbeiten neu laden."],
    empty: ["No drafts for this image.", "Bu görüntü için taslak yok.", "Keine Entwürfe für dieses Bild."],
    legacy: ["Older or mismatched drafts preserved locally and excluded.", "Eski veya eşleşmeyen taslaklar yerel olarak korundu ve kapsam dışında bırakıldı.", "Ältere oder abweichende Entwürfe bleiben lokal erhalten und werden ausgeschlossen."],
    invalid: ["Choose distinct points for this shape.", "Bu şekil için farklı noktalar seçin.", "Für diese Form verschiedene Punkte wählen."],
    noCase: ["No case available.", "Vaka bulunamadı.", "Kein Fall verfügbar."],
    source: ["Source", "Kaynak", "Quelle"]
  };

  let lang = query.get("lang");
  try {
    lang ||= localStorage.getItem("docutis-language");
    document.documentElement.classList.toggle("ac-dark", localStorage.getItem("docutis-ac-mode") === "dark");
  } catch { /* Storage errors are reported when opening a draft. */ }
  const languages = ["en", "tr", "de"];
  if (!languages.includes(lang)) lang = "en";
  const t = word => words[word][languages.indexOf(lang)];
  const cases = window.DOCUTIS_CASE_INDEX?.cases || [];
  let record, image, instance, objectURL, epoch = 0;
  let drafts = [], undo = [], redo = [], points = [], editing = null;
  function notice(word) {
    $("Notice").dataset.message = word || "";
    $("Notice").textContent = word ? t(word) : "";
  }
  const draftStatus = "draft — clinician review required";

  function read() {
    const all = JSON.parse(localStorage.getItem(key) ?? "[]");
    if (!Array.isArray(all) || all.some(item => !item || typeof item !== "object")) throw new Error("Invalid drafts");
    return all;
  }

  function matches(item) {
    return item.caseId === record.id && item.imageId === image.id &&
      item.source === image.src && item.sourceFingerprint === image.sourceFingerprint &&
      item.imageDimensions?.width === image.dimensions.width && item.imageDimensions?.height === image.dimensions.height &&
      item.reviewStatus === draftStatus && item.decision === "draft" && typeof item.id === "string" && item.id.trim() &&
      typeof item.label === "string" && (item.type !== "path" || Array.isArray(item.points)) &&
      Number.isSafeInteger(item.version) && item.version > 0 && Object.hasOwn(words, item.type) &&
      viewer.validateAnnotationRecord(item, image.id, { allowDraft: true });
  }

  function current() {
    const all = read();
    if (JSON.stringify(all.filter(matches)) !== JSON.stringify(drafts)) {
      notice("conflict");
      return null;
    }
    return all;
  }

  function save(next, history = undo, fromHistory = null) {
    try {
      const all = current();
      if (!all) return;
      localStorage.setItem(key, JSON.stringify([...all.filter(item => !matches(item)), ...next]));
    } catch { notice("storage"); return; }
    if (fromHistory) fromHistory.pop();
    else redo = [];
    history.push(drafts);
    if (history.length > 100) history.shift();
    drafts = next;
    reset();
    render();
  }

  function reset() {
    editing = null;
    points = [];
    $("LabelInput").value = "";
    $("Coordinates").reset();
    notice();
  }

  const taps = { point: 1, marker: 1, arrow: 2, circle: 2 };
  function geometry() {
    const type = $("Tool").value;
    if (type === "marker") return { type, x: points[0]?.[0], y: points[0]?.[1],
      number: editing?.number || 1 + Math.max(0, ...drafts.map(item => item.type === "marker" ? item.number : 0)) };
    if (type === "circle") return { type, x: points[0]?.[0], y: points[0]?.[1],
      r: points[1] ? Math.round(Math.hypot(points[1][0] - points[0][0], points[1][1] - points[0][1])) : 0 };
    if (type === "point") return { type, x: points[0]?.[0], y: points[0]?.[1] };
    if (type === "arrow") return { type, x1: points[0]?.[0], y1: points[0]?.[1], x2: points[1]?.[0], y2: points[1]?.[1] };
    if (type === "path") return { type, points, path: viewer.pathFromPoints(points) };
    return { type, points };
  }

  function commit() {
    if (!instance) return;
    const next = editing && !points.length ? { ...editing } : {
      ...geometry(), id: editing?.id || "draft-" + crypto.randomUUID(),
      imageId: image.id, caseId: record.id, coordinateSpace: space,
      imageDimensions: image.dimensions, source: image.src, sourceFingerprint: image.sourceFingerprint,
      reviewStatus: draftStatus, decision: "draft", reviewerId: null, reviewerRole: null, reviewedAt: null
    };
    next.version = (editing?.version || 0) + 1;
    next.label = $("LabelInput").value.trim();
    if (!matches(next)) { notice("invalid"); return; }
    save(editing ? drafts.map(item => item === editing ? next : item) : [...drafts, next]);
  }

  function addPoint(pair) {
    if (!instance) return;
    if (points.length === 1 && points[0][0] === pair[0] && points[0][1] === pair[1] && taps[$("Tool").value] === 2) {
      notice("invalid");
      return;
    }
    if (!instance.getState().marks) instance.querySelector('[data-tool="annotation"]').click();
    const type = $("Tool").value;
    if (points.length >= taps[type]) points = [];
    points.push(pair);
    notice();
    render();
    if (!editing && points.length === taps[type]) commit();
  }

  function render() {
    $("ExportOut").value = "";
    $("DraftList").replaceChildren();
    const pending = points.length || editing;
    const ready = (editing && editing.type === $("Tool").value && !points.length) || viewer.validateAnnotationGeometry(geometry());
    $("FinishShape").disabled = !instance || !ready;
    $("CancelShape").disabled = !pending;
    $("Redo").disabled = !!pending || !redo.length;
    $("Undo").disabled = !!pending || !undo.length;
    $("AddPoint").disabled = !instance;
    $("ExportBtn").disabled = $("ClearDraftsBtn").disabled = !!pending || !drafts.length;
    $("Progress").textContent = [editing && t("editing"), points.length && t("progress") + " · " + points.length].filter(Boolean).join(" ");
    if (!instance) return;
    if (!drafts.length) $("DraftList").textContent = t("empty");
    for (const item of drafts) {
      const row = document.createElement("div");
      row.className = "wb-row";
      const info = document.createElement("span");
      info.textContent = [t(item.type) + (item.number ? " " + item.number : ""), item.label, "v" + item.version].filter(Boolean).join(" · ");
      row.append(info);
      for (const action of ["edit", "remove"]) {
        const button = document.createElement("button");
        button.textContent = t(action);
        button.disabled = !!pending;
        button.setAttribute("aria-label", t(action) + " · " + info.textContent);
        button.onclick = () => {
          if (action === "remove") return save(drafts.filter(d => d !== item));
          editing = item;
          $("Tool").value = item.type;
          $("LabelInput").value = item.label || "";
          $("LabelInput").focus();
          render();
        };
        row.append(button);
      }
      $("DraftList").append(row);
    }
    const preview = points.map(([x,y]) => ({
      imageId: image.id, coordinateSpace: space, sourceFingerprint: image.sourceFingerprint, type: "point", x, y
    }));
    instance.setDraftAnnotations([...drafts.filter(d => d !== editing || !points.length), ...preview], $("ToggleLabels").checked);
  }

  function showViewer() {
    const { id, type, dimensions, attribution, sourceUrl, license, sourceFingerprint } = image;
    const label = viewer.modalityLabel(type, lang);
    $("ImgMeta").textContent = [id, dimensions.width + " × " + dimensions.height + " px", image.src, sourceFingerprint].join(" · ");
    const credit = document.createElement("a");
    credit.href = sourceUrl;
    credit.textContent = t("source");
    $("Credit").replaceChildren(attribution || image.source || "", " · ", license || "", " · ", credit);
    $("X").max = dimensions.width;
    $("Y").max = dimensions.height;
    instance?.dispose();
    viewer.stateFor(id).marks = instance?.getState().marks ?? true;
    instance = viewer.create({ id, type, src: objectURL, alt: label, sourceFingerprint }, {
      disclosed: true, allowDraftAnnotations: true, lang, eager: true, onImagePoint: addPoint
    });
    instance.querySelector("img").id = "wbImg";
    instance.querySelector('[data-tool="annotation"]').id = "wbToggleOverlay";
    $("Stage").replaceChildren(instance);
    render();
  }

  function imageOptions() {
    $("ImageSelect").replaceChildren(...record.images.map((im, i) =>
      new Option(viewer.modalityLabel(im.type, lang) + " · " + im.id, String(i))));
  }

  async function load(imageIndex = 0) {
    const token = ++epoch;
    const caseId = $("CaseSelect").value;
    instance?.dispose();
    if (objectURL) URL.revokeObjectURL(objectURL);
    instance = objectURL = image = null;
    drafts = [];
    undo = [];
    redo = [];
    reset();
    render();
    $("Export").reset();
    $("Stage").replaceChildren();
    $("Legacy").textContent = $("Credit").textContent = "";
    $("ImgMeta").textContent = t("loading");
    $("ReviewLink").href = "clinician-review-workbench.html?case=" + encodeURIComponent(caseId) + "&lang=" + lang;
    $("ImageSelect").disabled = true;
    $("ImageSelect").replaceChildren();
    record = null;
    try {
      const detail = await window.DOCUTIS_LOAD_CASE_RECORD(caseId);
      if (token !== epoch) return;
      record = detail;
      imageOptions();
      $("ImageSelect").value = String(imageIndex);
      $("ImageSelect").disabled = false;
      const raw = detail.images[imageIndex];
      // An image on hold is neither fetched nor shown here.
      if (!raw?.id || window.DOCUTIS_QUARANTINE?.isHidden(raw.src) || !crypto.subtle) throw new Error("Image unavailable");
      // Hash the exact bytes used in the preview. Concurrent case changes must not attach stale results.
      const response = await fetch(raw.src, { cache: "no-store", mode: "same-origin" });
      if (!response.ok) throw new Error("Image unavailable");
      const blob = await response.blob();
      const digest = await crypto.subtle.digest("SHA-256", await blob.arrayBuffer());
      if (token !== epoch) return;
      const sourceFingerprint = "sha256:" + Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, "0")).join("");
      const photo = new Image();
      objectURL = URL.createObjectURL(blob);
      photo.src = objectURL;
      await photo.decode();
      if (token !== epoch) return;
      if (photo.naturalWidth !== raw.dimensions.width || photo.naturalHeight !== raw.dimensions.height) {
        throw new Error("Unexpected dimensions");
      }
      image = { ...raw, sourceFingerprint };
      try {
        const all = read();
        drafts = all.filter(matches);
        if (all.some(d => (d.imageId === image.id || d.source === raw.src) && !matches(d))) $("Legacy").textContent = t("legacy");
      } catch {
        $("ImgMeta").textContent = "";
        notice("storage");
        return;
      }
      showViewer();
    } catch {
      if (token !== epoch) return;
      $("ImgMeta").textContent = "";
      notice("failed");
    }
  }

  function localize() {
    document.documentElement.lang = $("Language").value = lang;
    document.title = "Docutis · " + t("title");
    document.querySelectorAll("[data-word]").forEach(el => { el.textContent = t(el.dataset.word); });
    notice($("Notice").dataset.message);
    if (!cases.length) return notice("noCase");
    if (record) {
      const index = $("ImageSelect").value;
      imageOptions();
      $("ImageSelect").value = index;
      $("ReviewLink").href = "clinician-review-workbench.html?case=" + encodeURIComponent(record.id) + "&lang=" + lang;
    }
    if ($("Legacy").textContent) $("Legacy").textContent = t("legacy");
    if (instance) showViewer();
    else if ($("ImgMeta").textContent) $("ImgMeta").textContent = t("loading");
  }

  $("Language").onchange = () => {
    lang = $("Language").value;
    try { localStorage.setItem("docutis-language", lang); } catch { /* Session only. */ }
    const url = new URL(location.href);
    url.searchParams.set("lang", lang);
    history.replaceState(null, "", url);
    localize();
  };
  $("CaseSelect").onchange = () => load();
  $("ImageSelect").onchange = () => load(Number($("ImageSelect").value));
  $("Tool").onchange = () => { points = []; notice(); render(); };
  $("Coordinates").onsubmit = event => {
    event.preventDefault();
    addPoint([$("X").valueAsNumber, $("Y").valueAsNumber]);
    $("Coordinates").reset();
    $("X").focus();
  };
  $("FinishShape").onclick = commit;
  $("CancelShape").onclick = () => { reset(); render(); };
  $("ToggleLabels").onchange = render;
  $("Undo").onclick = () => save(undo.at(-1), redo, undo);
  $("Redo").onclick = () => save(redo.at(-1), undo, redo);
  $("ClearDraftsBtn").onclick = () => save([]);

  const today = new Date();
  $("ReviewDate").max = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  $("Export").oninput = () => { $("ExportOut").value = ""; };
  $("Export").onsubmit = event => {
    event.preventDefault();
    $("ExportOut").value = "";
    if (!instance || !drafts.length) return;
    try { if (!current()) return; } catch { notice("storage"); return; }
    const reviewerId = $("ReviewerId").value.trim() || null;
    const reviewerRole = $("ReviewerRole").value.trim() || null;
    const reviewedAt = $("ReviewDate").value || null;
    if ((reviewerId || reviewerRole || reviewedAt) && !(reviewerId && reviewerRole && reviewedAt)) {
      notice("metadata");
      return;
    }
    notice();
    const review = { reviewerId, reviewerRole, reviewedAt };
    $("ExportOut").value = JSON.stringify({
      schemaVersion: 2, exportedAt: new Date().toISOString(), ...review,
      annotations: drafts.map(d => ({ ...d, ...review, reviewStatus: draftStatus, decision: "draft" }))
    }, null, 2);
  };
  window.addEventListener("storage", event => {
    if (event.key === key || event.key === null) {
      $("ExportOut").value = "";
      notice("conflict");
    }
  });
  localize();
  for (const c of cases) $("CaseSelect").add(new Option(c.id, c.id));
  if (cases.length) {
    if (cases.some(c => c.id === query.get("case"))) $("CaseSelect").value = query.get("case");
    load();
  }
})();
