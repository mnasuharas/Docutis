(function () {
  "use strict";
  const root = document.getElementById("contrastLabApp"), earlyLessons = window.DOCUTIS_CONTRAST_LAB;
  const pinkLessons = window.DOCUTIS_PINK_CONTRASTS || [];
  const playable = window.DOCUTIS_QUARANTINE?.playable || (() => true);
  const lessons = [...(earlyLessons || []), ...pinkLessons].filter(lesson => playable(lesson.sides.map(side => side.image)));
  if (!root || !lessons || !lessons.length) return;
  const key = "docutis-contrast-lab-revisit-v1";
  let queue = [], index = 0, sides = [], answers = [{}, {}], decision = "", reflection = "", revealed = false, detailedOpen = false, completed = [], saved = [], remember = false, storageFailed = false, currentSet = [];
  try {
    const value = JSON.parse(window.localStorage.getItem(key) || "null");
    if (value && value.version === 1 && Array.isArray(value.ids)) { remember = true; saved = [...new Set(value.ids.filter(id => lessons.some(lesson => lesson.id === id)))]; }
  } catch (error) { /* Bad or blocked storage must not prevent practice. */ }
  const tr = () => document.documentElement.lang === "tr";
  const de = () => document.documentElement.lang === "de";
  const german = en => en === "Clear" ? "Deutlich sichtbar" : en === "Inspect both side by side" ? "Beide nebeneinander betrachten" : (window.DOCUTIS_LOCALE?.translate(en) || en);
  const say = (en, turkish) => tr() ? turkish : de() ? german(en) : en;
  const text = value => tr() ? value.tr : de() ? (value.de || german(value.en)) : value.en;
  const findingOptions = [["white", "White lines / white areas", "Beyaz çizgiler / beyaz alanlar"], ["network", "Network architecture / darker focus", "Ağ mimarisi / koyu odak"], ["follicles", "Pigment around follicular openings", "Foliküler açıklık çevresinde pigment"], ["acral", "Pigment across acral skin markings", "Akral deri çizgilerine göre pigment"], ["vessels", "Vessels / pink areas", "Damarlar / pembe alanlar"], ["surface", "Scale / crust / artifacts", "Skuam / krut / artefaktlar"], ["uncertain", "Cannot assess", "Değerlendirilemiyor"]];
  const visibilityOptions = [["clear", "Clear", "Net"], ["possible", "Possible", "Olası"], ["uncertain", "Cannot assess", "Değerlendirilemiyor"]];
  const regions = [["1", "Top left", "Sol üst"], ["2", "Top center", "Üst orta"], ["3", "Top right", "Sağ üst"], ["4", "Middle left", "Sol orta"], ["5", "Center", "Merkez"], ["6", "Middle right", "Sağ orta"], ["7", "Bottom left", "Sol alt"], ["8", "Bottom center", "Alt orta"], ["9", "Bottom right", "Sağ alt"]];
  function node(tag, content, parent, className) {
    const el = document.createElement(tag); if (content) el.textContent = content;
    if (className) el.className = className; if (parent) parent.appendChild(el); return el;
  }
  function button(en, turkish, parent, action) {
    const el = node("button", say(en, turkish), parent, "subtle-button"); el.type = "button"; el.addEventListener("click", action); return el;
  }
  function pick(en, turkish, options, value, parent, action, lock = true) {
    const label = node("label", "", parent, "subtle-field");
    const caption = node("span", say(en, turkish), label);
    const select = node("select", "", label); select.setAttribute("aria-label", caption.textContent);
    const prompt = node("option", say("Choose", "Seçin"), select); prompt.value = "";
    options.forEach(([id, english, translated]) => { const option = node("option", say(english, translated), select); option.value = id; });
    select.value = value || ""; select.disabled = revealed && lock;
    select.addEventListener("change", () => action(select.value)); return select;
  }
  function save() {
    if (!remember) return;
    try { window.localStorage.setItem(key, JSON.stringify({ version: 1, ids: saved })); }
    catch (error) { storageFailed = true; }
  }
  function shuffle(items) {
    const copy = [...items]; for (let i = copy.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [copy[i], copy[j]] = [copy[j], copy[i]]; } return copy;
  }
  function focus() { root.querySelector("h3").focus(); }
  function prepare() { sides = shuffle(queue[index].sides); answers = [{}, {}]; decision = ""; reflection = ""; revealed = false; }
  function start(items) { if (!items.length) return; currentSet = items; queue = shuffle(items); index = 0; completed = []; prepare(); render(); focus(); }
  function next() {
    const lesson = queue[index];
    // "Both" can be reasonable: this revisit flag is reflection, never a clinical error score.
    const detailedUncertain = answers.some(answer => answer.visibility && answer.visibility !== "clear") || answers.some(answer => answer.finding === "uncertain") || (reflection && reflection !== "understood");
    const revisit = decision === "both" || decision === "uncertain" || sides[Number(decision)]?.id !== lesson.cases[0] || detailedUncertain;
    completed.push({ lesson, revisit });
    saved = saved.filter(id => id !== lesson.id); if (revisit) saved.push(lesson.id); save();
    index++; if (index < queue.length) prepare(); render(); focus();
  }
  function regionBox(value) { const n = Number(value) - 1; return [(n % 3) / 3, Math.floor(n / 3) / 3, 1 / 3, 1 / 3]; }
  function appendOutline(frame, box, className) {
    const [x, y, w, h] = box;
    const mark = node("span", "", frame, className);
    mark.style.left = (x * 100) + "%"; mark.style.top = (y * 100) + "%";
    mark.style.width = (w * 100) + "%"; mark.style.height = (h * 100) + "%";
    mark.setAttribute("aria-hidden", "true");
    return mark;
  }
  function photo(asset, parent, suggestedRegion, userRegion) {
    const figure = node("figure", "", parent, "contrast-photo");
    const frame = node("div", "", figure, "contrast-image");
    const img = node("img", "", frame); img.src = asset.src; img.width = asset.dimensions.width; img.height = asset.dimensions.height;
    img.alt = say("Unknown lesion for independent comparison", "Bağımsız karşılaştırma için tanısı gizli lezyon");
    if (suggestedRegion) appendOutline(frame, suggestedRegion, "contrast-marker contrast-suggested-marker");
    if (userRegion) appendOutline(frame, userRegion, "contrast-marker contrast-user-marker");
    img.addEventListener("error", () => { img.hidden = true; node("p", say("Image unavailable; keep assessment uncertain or skip.", "Görsel yüklenemedi; belirsiz bırakın veya geçin."), figure); });
    const credit = node("figcaption", asset.creator + " · ", figure);
    const license = node("a", asset.license, credit); license.href = asset.licenseUrl; license.target = "_blank"; license.rel = "noopener noreferrer";
    if (asset.crop || asset.modifications || (asset.modificationStatus && asset.modificationStatus !== "unmodified")) node("span", say(" · cropped/re-encoded", " · kırpıldı/yeniden kodlandı"), credit);
    if (suggestedRegion) node("span", " · " + say("Suggested region · unreviewed", "Önerilen bölge · inceleme bekliyor"), credit, "contrast-region-note");
    return frame;
  }
  function melanomaFeedback(lesson) {
    const melanomaSide = sides.findIndex(side => side.id === lesson.cases[0]);
    const letter = melanomaSide === 0 ? "A" : "B";
    if (decision === "both") {
      return say(
        `You chose both lesions — Lesion ${letter} was the melanoma. Choosing both is a reasonable safety-first option.`,
        `İki lezyonu da seçtin — melanom Lezyon ${letter} idi. İkisini birden seçmek güvenli bir yaklaşımdır.`
      );
    }
    if (decision === "uncertain") {
      return say(
        `You marked this pair as uncertain — Lesion ${letter} was the melanoma.`,
        `Bu çifti belirsiz olarak işaretledin — melanom Lezyon ${letter} idi.`
      );
    }
    if (Number(decision) === melanomaSide) {
      return say(
        `Lesion ${letter} was the melanoma — included in your biopsy choice.`,
        `Melanom Lezyon ${letter} idi — biyopsi seçiminde yer aldı.`
      );
    }
    const pickedLetter = decision === "0" ? "A" : "B";
    return say(
      `Lesion ${letter} was the melanoma (you chose Lesion ${pickedLetter}). Compare the clues above.`,
      `Melanom Lezyon ${letter} idi (sen Lezyon ${pickedLetter} seçtin). Yukarıdaki ipuçlarını karşılaştır.`
    );
  }
  function render() {
    root.replaceChildren();
    const shortcut = document.getElementById("contrastLabLink"); if (shortcut) shortcut.textContent = say("Compare early melanomas", "Erken melanomları karşılaştır");
    const heading = node("h3", say("Which one is melanoma? Compare two look-alike lesions", "Hangisi melanom? İki benzer lezyonu karşılaştır"), root); heading.tabIndex = -1; heading.setAttribute("aria-level", "2");
    node("p", say("Look at both images and pick which lesion you would biopsy. Details open as soon as you tap.", "İki görüntüye bak ve hangisinden biyopsi alacağını seç. Ayrıntılar seçiminle hemen açılır."), root, "contrast-subtitle");
    node("p", say("Educational use only. Not a substitute for diagnosis.", "Eğitim amaçlıdır. Tanı yerine geçmez."), root, "contrast-disclaimer");
    const about = node("details", "", root, "contrast-about");
    node("summary", say("About these comparisons", "Bu karşılaştırmalar hakkında"), about);
    node("p", say("Teaching draft · clinician review required. Curated comparisons pair histopathology-confirmed melanomas with source-confirmed non-melanoma look-alikes across face, acral, trunk/limb and pink/amelanotic sets. Some controls repeat; this is not an independent test set, screening prevalence or a diagnostic score.", "Eğitim taslağı · hekim incelemesi gerekir. Seçilmiş karşılaştırmalar yüz, akral, gövde/ekstremite ve pembe/amelanotik serilerinde histopatolojiyle doğrulanmış melanomları kaynakla doğrulanmış melanom dışı benzerleriyle eşleştirir. Bazı karşı örnekler tekrarlanır; bu bağımsız test seti, tarama sıklığı veya tanısal puanlama değildir."), about);
    node("p", say("Full images remain above. Zoom enlarges source pixels; it adds no detail. Suggested regions are editorial teaching drafts, not validated physician annotations, lesion boundaries or a grading target. Sources and devices differ; an image cannot prove Breslow or in-situ status. Source histopathology is separate from Docutis clinical review.", "Tam görseller yukarıda kalır. Büyütme kaynak piksellerini büyütür; ayrıntı eklemez. Önerilen bölgeler eğitsel taslaktır; doğrulanmış hekim anotasyonu, lezyon sınırı veya puanlama hedefi değildir. Kaynaklar ve cihazlar farklıdır; görüntü Breslow veya in situ durumunu kanıtlayamaz. Kaynak histopatolojisi Docutis klinik incelemesinden ayrıdır."), about);
    if (!queue.length) {
      const sets = [
        ["face", "Face / lentigo maligna", "Yüz / lentigo maligna", (earlyLessons || []).filter(item => item.set === "face")],
        ["acral", "Acral (palm & sole)", "Akral (el ve ayak tabanı)", (earlyLessons || []).filter(item => item.set === "acral")],
        ["trunk", "Trunk & limb", "Gövde ve ekstremite", (earlyLessons || []).filter(item => item.set === "trunk")],
        ["pink", "Pink / amelanotic", "Pembe / amelanotik", pinkLessons]
      ].filter(([, , , items]) => items.length >= 3);
      node("h4", say("Choose a comparison set", "Bir karşılaştırma serisi seçin"), root, "contrast-set-heading");
      const setGrid = node("div", "", root, "contrast-set-picker");
      sets.forEach(([setId, enName, trName, items]) => {
        const labelText = say(enName, trName) + " · " + items.length + " " + say("pairs", "çift");
        const setBtn = node("button", labelText, setGrid, "subtle-button contrast-set-btn");
        setBtn.type = "button";
        setBtn.setAttribute("data-set", setId);
        setBtn.addEventListener("click", () => start(items));
      });
      const allBtn = node("button", say("All comparisons", "Tüm karşılaştırmalar") + " · " + lessons.length + " " + say("pairs", "çift"), setGrid, "subtle-button contrast-primary-btn contrast-set-btn");
      allBtn.type = "button";
      allBtn.setAttribute("data-set", "all");
      allBtn.addEventListener("click", () => start(lessons));
      if (pinkLessons.length) {
        node("p", say("Pink / amelanotic set: some source melanomas are thick and none in this set is an in-situ example.", "Pembe / amelanotik seri: kaynaktaki bazı melanomlar kalındır ve bu seride in situ örneği yoktur."), root, "contrast-muted");
      }
      const revisitBox = node("details", "", root, "contrast-revisit-box");
      node("summary", say("Revisit list (optional)", "Tekrar listesi (isteğe bağlı)") + (saved.length ? ` (${saved.length})` : ""), revisitBox);
      const label = node("label", "", revisitBox, "contrast-storage");
      const checkbox = node("input", "", label); checkbox.type = "checkbox"; checkbox.checked = remember;
      node("span", say("Keep only my revisit list in this browser (optional)", "Yalnızca tekrar listemi bu tarayıcıda sakla (isteğe bağlı)"), label);
      checkbox.addEventListener("change", () => {
        remember = checkbox.checked;
        if (remember) save(); else { try { window.localStorage.removeItem(key); } catch (error) { storageFailed = true; } }
        render();
      });
      node("p", say("Without this option the list lasts only in this tab. No images, answers or personal data are uploaded. Clearing browser storage removes the list.", "Bu seçenek kapalıysa liste yalnızca bu sekmede kalır. Görseller, yanıtlar veya kişisel veriler yüklenmez. Tarayıcı verilerini temizlemek listeyi siler."), revisitBox, "contrast-muted");
      if (saved.length) button("Practise my revisit list", "Tekrar listemi çalış", revisitBox, () => start(lessons.filter(lesson => saved.includes(lesson.id))));
    } else if (index >= queue.length) {
      node("h4", say("Session reflection", "Oturum Değerlendirmesi"), root);
      node("p", say("No accuracy or competence score is calculated. Choosing Both may be appropriate; it is recorded for reflection, not graded wrong.", "Doğruluk veya yetkinlik puanı hesaplanmaz. İkisi de seçimi uygun olabilir; yanlış sayılmaz, değerlendirme için kaydedilir."), root);
      completed.forEach((result, i) => node("p", say("Comparison ", "Karşılaştırma ") + (i + 1) + " · " + (result.revisit ? say("Revisit", "Yeniden çalış") : say("Reviewed", "Çalışıldı")), root));
      const revisit = lessons.filter(lesson => saved.includes(lesson.id));
      const endRow = node("div", "", root, "contrast-start-actions");
      button("Restart this set", "Bu seriyi yeniden başlat", endRow, () => start(currentSet)).classList.add("contrast-primary-btn");
      button("Choose another set", "Başka seri seç", endRow, () => { queue = []; render(); focus(); });
      if (revisit.length) button("Repeat my revisit list", "Tekrar listemi yeniden çalış", endRow, () => start(revisit));
    } else {
      const lesson = queue[index];
      node("p", say("Comparison ", "Karşılaştırma ") + (index + 1) + " / " + queue.length, root, "contrast-progress");
      const panels = node("div", "", root, "contrast-panels");
      const frames = [];
      if (window.DOCUTIS_LOAD_VIEWER) {
        const inspect = button("Inspect both side by side", "İkisini yan yana incele", null, () => {
          const images = sides.map((side, i) => ({ ...side.image, type: "dermoscopy", alt: "", label: say("Lesion ", "Lezyon ") + (i === 0 ? "A" : "B"), disclosed: revealed }));
          window.DOCUTIS_LOAD_VIEWER().then(() => window.DOCUTIS_VIEWER.openModal(images, { initialIndex: "compare", title: inspect.textContent, credits: true })).catch(() => {});
        });
        root.insertBefore(inspect, panels);
      }
      sides.forEach((side, i) => {
        const panel = node("section", "", panels, "contrast-side");
        node("h4", say("Lesion ", "Lezyon ") + (i === 0 ? "A" : "B"), panel);
        const userRegion = answers[i].region && answers[i].visibility !== "uncertain" ? regionBox(answers[i].region) : null;
        const frame = photo(side.image, panel, revealed ? side.region : null, userRegion);
        frames.push(frame);
        if (revealed) {
          node("h4", text(side.label), panel, "contrast-diagnosis");
          node("p", text(side.observation), panel, "contrast-clue");
          node("p", text(side.evidence), panel, "contrast-evidence");
          if (side.limit) node("p", text(side.limit), panel, "contrast-limit");
          const source = node("a", say("Original source and evidence", "Özgün kaynak ve kanıt"), panel, "contrast-source-link"); source.href = side.source; source.target = "_blank"; source.rel = "noopener noreferrer";
        }
      });

      const decisionBox = node("section", "", root, "contrast-decision");
      node("h4", say("Which lesion would you biopsy?", "Hangisinden biyopsi alırsın?"), decisionBox);
      const optionsRow = node("div", "", decisionBox, "contrast-biopsy-options");
      optionsRow.setAttribute("role", "group");
      optionsRow.setAttribute("aria-label", say("Which lesion would you biopsy?", "Hangisinden biyopsi alırsın?"));
      const choices = [
        ["0", "Lesion A", "Lezyon A"],
        ["1", "Lesion B", "Lezyon B"],
        ["both", "Both", "İkisi de"],
        ["uncertain", "Can't decide from these images", "Bu görüntülerle karar veremem"]
      ];
      choices.forEach(([value, en, turkish]) => {
        const btn = button(en, turkish, optionsRow, () => {
          if (revealed) return;
          decision = value;
          revealed = true;
          render();
          root.querySelector(".contrast-feedback")?.focus();
        });
        btn.classList.add("contrast-biopsy-btn");
        if (decision === value) btn.classList.add("is-selected");
        btn.setAttribute("aria-pressed", String(decision === value));
        btn.disabled = revealed;
      });

      if (revealed) {
        const feedback = node("section", "", root, "contrast-feedback subtle-comparison"); feedback.tabIndex = -1;
        node("p", melanomaFeedback(lesson), feedback, "contrast-feedback-line");
        node("p", text(lesson.lesson), feedback, "contrast-takeaway");
        const nextButton = button("Next comparison", "Sonraki karşılaştırma", feedback, next);
        nextButton.classList.add("contrast-primary-btn", "contrast-next-btn");
      }

      const detailed = node("details", "", root, "contrast-detailed");
      detailed.open = detailedOpen;
      detailed.addEventListener("toggle", () => { detailedOpen = Boolean(detailed.open); });
      node("summary", say("Detailed mode", "Detaylı mod"), detailed);
      node("p", say("Optional: record structures, visibility, region, or a reflection note.", "İsteğe bağlı: yapıları, görülebilirliği, bölgeyi veya bir değerlendirme notunu kaydet."), detailed, "contrast-muted");
      const detailedGrid = node("div", "", detailed, "contrast-detailed-grid");
      sides.forEach((side, i) => {
        const col = node("div", "", detailedGrid, "contrast-detailed-col");
        function marker() {
          const frame = frames[i]; if (!frame) return;
          const old = frame.querySelector(".contrast-user-marker"); if (old) old.remove();
          if (answers[i].region && answers[i].visibility !== "uncertain") {
            appendOutline(frame, regionBox(answers[i].region), "contrast-marker contrast-user-marker");
          }
        }
        pick("Finding " + (i === 0 ? "A" : "B"), "Bulgu " + (i === 0 ? "A" : "B"), findingOptions, answers[i].finding, col, value => { answers[i].finding = value; });
        pick("Visibility " + (i === 0 ? "A" : "B"), "Görülebilirlik " + (i === 0 ? "A" : "B"), visibilityOptions, answers[i].visibility, col, value => { answers[i].visibility = value; marker(); });
        pick("Region " + (i === 0 ? "A" : "B"), "Bölge " + (i === 0 ? "A" : "B"), regions, answers[i].region, col, value => { answers[i].region = value; marker(); });
        if (revealed && answers[i].finding) {
          const chosen = findingOptions.find(option => option[0] === answers[i].finding);
          if (chosen) node("p", say("Your finding: ", "Seçtiğiniz bulgu: ") + say(chosen[1], chosen[2]), col, "contrast-muted");
          if (answers[i].visibility === "uncertain") node("p", say("Your uncertainty remains recorded; no region is inferred.", "Belirsizliğiniz kayıtlı kalır; bölge varsayılmaz."), col, "contrast-muted");
        }
      });
      if (revealed) {
        // Reflection remains optional inside Detailed mode; observation selectors stay locked.
        pick("What will you revisit?", "Neyi yeniden çalışacaksınız?", [["finding", "Recognizing the structure", "Yapıyı tanıma"], ["weight", "How much weight I gave one clue", "Tek ipucuna verdiğim ağırlık"], ["quality", "Image quality / uncertainty", "Görüntü kalitesi / belirsizlik"], ["understood", "Comparison understood for now", "Karşılaştırmayı şimdilik anladım"]], reflection, detailed, value => { reflection = value; }, false);
      }

      if (!revealed) {
        const skipBtn = button("Skip without revealing", "Tanıları açmadan geç", root, () => { index++; if (index < queue.length) prepare(); render(); focus(); });
        skipBtn.classList.add("contrast-skip-btn");
      }
    }
    if (storageFailed) node("p", say("Browser storage unavailable; the revisit list remains in this tab only.", "Tarayıcı depolaması kullanılamıyor; tekrar listesi yalnızca bu sekmede kalır."), root, "contrast-muted");
  }
  function initialize() { render(); const language = document.getElementById("docutisLanguage"); if (language) language.addEventListener("change", render); window.addEventListener?.("docutis:locale-ready", render); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", initialize); else initialize();
})();
