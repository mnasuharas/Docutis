/* Reusable Contrastive Diagnostic Learning component for Docutis Academy.
   Extends existing contrastive curriculum and case loaders (case-index.js, case-chunks/, data.js)
   using the shared image-viewer.js and academy-continuity.js.
   Never implies that individual findings are pathognomonic or invents image-specific observations. */
(function (root, factory) {
  "use strict";
  const api = factory(root);
  if (typeof module === "object" && module && module.exports) module.exports = api;
  if (root) root.DOCUTIS_CONTRASTIVE = api;
})(typeof window !== "undefined" ? window : (typeof globalThis !== "undefined" ? globalThis : null), function (win) {
  "use strict";

  const PAIRS = Object.freeze([
    {
      id: "melanoma-vs-nevus",
      leftDiseaseId: "cutaneous-melanoma",
      rightDiseaseId: "common-acquired-melanocytic-nevus",
      leftCaseId: "case-g25-01",
      rightCaseId: "case-g25-02",
      comparisonId: "cmp-g25-network",
      title: {
        en: "Melanoma vs. Melanocytic Naevus",
        tr: "Melanom ve Melanositik Nevüs",
        de: "Melanom vs. Melanozytärer Nävus"
      },
      shared: {
        en: "Both small brown macules have an uneven brown network on dermoscopy.",
        tr: "Her iki küçük kahverengi makülde dermoskopide düzensiz kahverengi bir ağ görülüyor.",
        de: "Beide kleinen braunen Makulae zeigen dermatoskopisch ein unregelmäßiges braunes Netz."
      },
      discriminating: {
        en: "The network darkens centrally in both. In the melanoma example, note a separate lateral lobe and possible small dark dots.",
        tr: "Her ikisinde de ağ merkezde koyulaşıyor. Melanom örneğinde yandaki ayrı loba ve olası küçük koyu noktalara dikkat edin.",
        de: "Bei beiden wird das Netz zur Mitte hin dunkler. Achten Sie beim Melanom auf einen seitlichen Lappen und mögliche kleine dunkle Punkte."
      },
      nonSpecific: {
        en: "The atypical network does not distinguish these lesions. The possible dots are not a diagnostic rule.",
        tr: "Atipik ağ bu iki lezyonu ayırt ettirmiyor. Olası noktalar bir tanı ölçütü olarak genellenemez.",
        de: "Das atypische Netz erlaubt hier keine Unterscheidung. Aus den möglichen Punkten lässt sich keine diagnostische Regel ableiten."
      },
      limitations: {
        en: "The figure caption reports histological diagnoses of melanoma in situ and lentiginous melanocytic nevus with cytological atypia. Slides are unavailable.",
        tr: "Şekil açıklamasında histopatolojik tanılar in situ melanom ve sitolojik atipili lentijinöz melanositik nevüs olarak bildiriliyor. Preparatlar mevcut değil.",
        de: "Die Abbildungslegende nennt als histologische Diagnosen ein Melanoma in situ und einen lentiginösen melanozytären Nävus mit zytologischer Atypie. Schnittpräparate fehlen."
      }
    },
    {
      id: "melanoma-vs-sk",
      leftDiseaseId: "cutaneous-melanoma",
      rightDiseaseId: "seborrheic-keratosis",
      leftCaseId: "case-s20261204-01",
      rightCaseId: "case-s20261204-02",
      comparisonId: "cmp-s20261204-01",
      title: {
        en: "Melanoma vs. Seborrhoeic Keratosis",
        tr: "Melanom ve Seboreik Keratoz",
        de: "Melanom vs. Seborrhoische Keratose"
      },
      shared: {
        en: "Both pigmented lesions on the trunk have a darker focus.",
        tr: "Gövde üzerindeki her iki pigmente lezyonda daha koyu bir odak bulunuyor.",
        de: "Beide pigmentierten Läsionen am Rumpf haben einen dunkleren Fokus."
      },
      discriminating: {
        en: "On dermoscopy, compare the central asymmetric grey-brown blotch in the melanoma with the eccentric dark cluster and tiny pale dots on the broader tan keratosis.",
        tr: "Dermoskopide melanomun merkezindeki asimetrik gri-kahverengi lekeyi, daha geniş ve açık kahverengi keratozdaki eksantrik koyu kümeyle ve küçük soluk noktalarla karşılaştırın.",
        de: "Vergleichen Sie dermatoskopisch den zentralen asymmetrischen graubraunen Fleck beim Melanom mit der exzentrischen dunklen Ansammlung und den kleinen hellen Punkten der breiteren hellbraunen Keratose."
      },
      nonSpecific: {
        en: "Dark pigment alone does not distinguish these lesions.",
        tr: "Koyu pigment tek başına bu lezyonları ayırt ettirmez.",
        de: "Dunkles Pigment allein trennt diese Läsionen nicht."
      },
      limitations: {
        en: "The ISIC metadata record histological confirmation for both lesions. No slides are provided. The differences describe these two examples only.",
        tr: "ISIC üst verilerine göre iki lezyonun tanısı da histopatolojik olarak doğrulanmış. Preparatlar paylaşılmamış. Farklar bu iki örneği betimliyor.",
        de: "Die ISIC-Metadaten nennen für beide Läsionen eine histologische Sicherung. Präparate fehlen. Die Unterschiede beziehen sich auf diese beiden Beispiele."
      }
    },
    {
      id: "lm-vs-pak",
      leftDiseaseId: "lentigo-maligna",
      rightDiseaseId: "actinic-keratosis",
      leftCaseId: "case-g25-05",
      rightCaseId: "case-g30-01",
      comparisonId: "cmp-g30-pak-lm",
      title: {
        en: "Lentigo Maligna vs. Pigmented Actinic Keratosis",
        tr: "Lentigo Maligna ve Pigmente Aktinik Keratoz",
        de: "Lentigo maligna vs. Pigmentierte Aktinische Keratose"
      },
      shared: {
        en: "Both facial macules show brown pigment interrupted by pale follicular openings on dermoscopy.",
        tr: "Yüzdeki iki makülde de dermoskopide kahverengi pigment açık renkli folikül açıklıklarıyla kesintiye uğruyor.",
        de: "Bei beiden Gesichtsmakulae unterbrechen helle Follikelöffnungen dermatoskopisch die braune Pigmentierung."
      },
      discriminating: {
        en: "In the lentigo maligna image, grey dots cluster around several openings and pigment is denser on one side. In the actinic keratosis image, the pigment is more uniform and no perifollicular grey dots are seen.",
        tr: "Lentigo maligna görüntüsünde bazı açıklıkların çevresinde gri noktalar kümeleniyor ve bir yanda pigment daha yoğun. Aktinik keratoz görüntüsünde pigment daha homojen, folikül çevresinde gri noktalar seçilmiyor.",
        de: "Bei der Lentigo maligna gruppieren sich graue Punkte um mehrere Öffnungen. Das Pigment ist einseitig dichter. Bei der aktinischen Keratose ist es gleichmäßiger, perifollikuläre graue Punkte sind hier nicht zu erkennen."
      },
      nonSpecific: {
        en: "The facial pseudonetwork is shared. A lack of visible grey dots in one frame cannot exclude lentigo maligna in another lesion.",
        tr: "Yüzdeki psödoağ iki örnekte de var. Tek bir karede gri noktaların seçilememesi başka bir lezyonda lentigo malignayı dışlama ölçütü olamaz.",
        de: "Beide zeigen ein faziales Pseudonetz. Fehlende sichtbare graue Punkte in dieser Aufnahme sind kein Ausschlusskriterium für eine Lentigo maligna bei einer anderen Läsion."
      },
      limitations: {
        en: "The figure caption names the lesions. The methods report histology at study level. Individual histology reports are unavailable.",
        tr: "Tanılar şekil açıklamasından alındı. Yöntem bölümünde histopatolojik doğrulama çalışma düzeyinde bildiriliyor. Bireysel raporlar mevcut değil.",
        de: "Die Diagnosen stammen aus der Bildlegende. Der Methodenteil beschreibt die histologische Sicherung auf Studienebene. Individuelle Befundberichte fehlen."
      }
    },
    {
      id: "pigmented-bcc-vs-melanoma",
      leftDiseaseId: "basal-cell-carcinoma",
      rightDiseaseId: "cutaneous-melanoma",
      leftCaseId: "case-p20261225-02",
      rightCaseId: "case-b20261203-09",
      comparisonId: null,
      title: {
        en: "Pigmented Basal Cell Carcinoma vs. Melanoma",
        tr: "Pigmente Bazal Hücreli Karsinom ve Melanom",
        de: "Pigmentiertes Basalzellkarzinom vs. Melanom"
      },
      shared: {
        en: "Brown and blue-grey areas are visible in both dermoscopic images.",
        tr: "Her iki dermoskopi görüntüsünde kahverengi ve mavi-gri alanlar seçiliyor.",
        de: "Beide dermatoskopischen Bilder zeigen braune und blaugraue Areale."
      },
      discriminating: {
        en: "The basal cell carcinoma shows dark plugged openings, a white line and curved red vessels. In the melanoma, uneven dark areas lie among blue-grey, brown and pink tones.",
        tr: "Bazal hücreli karsinomda koyu renkli tıkalı açıklıklar, beyaz bir çizgi ve kıvrımlı kırmızı damarlar görülüyor. Melanomda mavi-gri, kahverengi ve pembe tonlar arasında düzensiz koyu alanlar var.",
        de: "Beim Basalzellkarzinom fallen dunkle verstopfte Öffnungen, ein weißer Streifen und gebogene rote Gefäße auf. Beim Melanom liegen unregelmäßige dunkle Areale zwischen blaugrauen, braunen und rosafarbenen Anteilen."
      },
      nonSpecific: {
        en: "Blue-grey colour alone does not distinguish the diagnoses.",
        tr: "Mavi-gri renk tek başına iki tanıyı ayırt ettirmez.",
        de: "Die blaugraue Farbe allein erlaubt keine Unterscheidung."
      },
      limitations: {
        en: "Histology is described in the basal cell carcinoma case report. For the melanoma, ISIC records histological confirmation without the report or slides.",
        tr: "Bazal hücreli karsinomun histopatolojik bulguları olgu sunumunda açıklanıyor. Melanom için ISIC kaydı histopatolojik doğrulama bildiriyor ancak rapor ve preparat yok.",
        de: "Der Fallbericht zum Basalzellkarzinom beschreibt die Histologie. Beim Melanom nennen die ISIC-Daten eine histologische Sicherung ohne Befundbericht oder Schnittpräparate."
      }
    },
    {
      id: "sk-vs-ak",
      leftDiseaseId: "seborrheic-keratosis",
      rightDiseaseId: "actinic-keratosis",
      leftCaseId: "case-b20261203-20",
      rightCaseId: "case-b20261203-18",
      comparisonId: null,
      title: {
        en: "Seborrhoeic Keratosis vs. Actinic Keratosis",
        tr: "Seboreik Keratoz ve Aktinik Keratoz",
        de: "Seborrhoische Keratose vs. Aktinische Keratose"
      },
      shared: {
        en: "Both examples show brown tones and a pink background or rim on dermoscopy.",
        tr: "İki örnekte de dermoskopide kahverengi tonlar ve pembe bir zemin veya kenar görülüyor.",
        de: "Beide Beispiele zeigen dermatoskopisch Brauntöne und einen rosa Hintergrund oder Randsaum."
      },
      discriminating: {
        en: "Compare the brown recesses within a pink rim in the seborrhoeic keratosis with clustered red-brown points and pale flakes on pink skin in the actinic keratosis.",
        tr: "Seboreik keratozda pembe kenarın içindeki kahverengi çukurcukları, aktinik keratozda pembe zemin üzerindeki kümelenmiş kırmızı-kahverengi noktalar ve açık renkli skuamlarla karşılaştırın.",
        de: "Vergleichen Sie die braunen Vertiefungen innerhalb des rosa Saums der seborrhoischen Keratose mit gruppierten rotbraunen Punkten und hellen Schuppen auf rosa Grund bei der aktinischen Keratose."
      },
      nonSpecific: {
        en: "Pink colour and crust alone do not resolve the distinction.",
        tr: "Pembe renk ve krut tek başına ayrım sağlamıyor.",
        de: "Rosafärbung und Krustenbildung allein erlauben keine sichere Abgrenzung."
      },
      limitations: {
        en: "ISIC metadata list histological confirmation in both cases. The reports and slides are not provided.",
        tr: "ISIC üst verilerinde her iki vaka için histopatolojik doğrulama bildiriliyor. Raporlar ve preparatlar mevcut değil.",
        de: "Die ISIC-Metadaten geben für beide Fälle eine histologische Sicherung an. Befundberichte und Präparate fehlen."
      }
    }
  ]);

  const WORDS = {
    eyebrow: ["Docutis Academy · Contrastive Learning", "Docutis Academy · Karşılaştırmalı Öğrenme", "Docutis Academy · Kontrastives Lernen"],
    title: ["Contrastive Diagnostic Comparisons", "Karşılaştırmalı Tanısal Analiz", "Kontrastive Differenzialvergleiche"],
    intro: [
      "Examine two lesions from separate cases side by side. Separate clinical from dermoscopic observations, compare shared and discriminating features, and note where images alone cannot settle the diagnosis.",
      "Farklı vakalara ait iki lezyonu yan yana inceleyin. Klinik ve dermoskopik bulguları ayırın, ortak ve ayırt edici özellikleri karşılaştırın ve görüntünün tek başına yetersiz kaldığı sınırları görün.",
      "Untersuchen Sie zwei Läsionen aus unterschiedlichen Fällen im Direktvergleich. Trennen Sie klinische und dermatoskopische Befunde, vergleichen Sie Gemeinsamkeiten und Unterscheidungsmerkmale und beachten Sie die Grenzen der Bildgebung."
    ],
    caution: [
      "Separate lesions from distinct cases are compared for educational contrast — never read them as one lesion. No single clinical or dermoscopic finding is pathognomonic.",
      "Eğitsel karşılaştırma amacıyla iki farklı vakaya ait ayrı lezyonlar yan yana gösterilir; tek bir lezyon olarak değerlendirilmemelidir. Hiçbir bulgu tek başına patognomonik değildir.",
      "Hier werden zwei getrennte Läsionen aus verschiedenen Fällen zu Lehrzwecken gegenübergestellt. Kein einzelner Befund ist pathognomonisch."
    ],
    clinical: ["Clinical view", "Klinik görünüm", "Klinische Ansicht"],
    dermoscopy: ["Dermoscopy view", "Dermoskopik görünüm", "Dermatoskopische Ansicht"],
    shared: ["Shared features", "Ortak bulgular", "Gemeinsame Merkmale"],
    discriminating: ["Differences in these examples", "Bu örneklerdeki farklar", "Unterschiede in diesen Beispielen"],
    nonSpecific: ["Non-specific findings", "Özgül olmayan bulgular", "Unspezifische Befunde"],
    limitations: ["Diagnostic limitations", "Tanısal sınırlar", "Diagnostische Grenzen"],
    caseObsClinical: ["Documented clinical observations", "Kayıtlı klinik gözlemler", "Dokumentierte klinische Beobachtungen"],
    caseObsDerm: ["Documented dermoscopic observations", "Kayıtlı dermoskopik gözlemler", "Dokumentierte dermatoskopische Beobachtungen"],
    openAtlas: ["Open in Atlas", "Atlas’ta aç", "Im Atlas öffnen"],
    practiseCase: ["Practise this case in Focus", "Bu vakayı Focus’ta çalış", "Diesen Fall in Focus üben"],
    openLegacyLab: ["Open Contrast Lab exercises", "Contrast Lab alıştırmalarını aç", "Contrast-Lab-Übungen öffnen"],
    loading: ["Loading case records…", "Vaka kayıtları yükleniyor…", "Falldaten werden geladen…"],
    loadError: ["Could not load comparison cases.", "Karşılaştırma vakaları yüklenemedi.", "Die Vergleichsfälle konnten nicht geladen werden."],
    imageMissing: ["No image in this modality.", "Bu yöntemle çekilmiş görüntü yok.", "Keine Aufnahme für diese Modalität vorhanden."],
    reviewNotice: [
      "Educational comparison draft · clinician review required · does not replace histopathology or clinical judgment.",
      "Eğitsel karşılaştırma taslağı · hekim incelemesi gerekli · histopatolojinin veya klinik yargının yerini tutmaz.",
      "Lehrvergleich (Entwurf) · ärztliche Prüfung ausstehend · ersetzt keine Histopathologie oder klinische Beurteilung."
    ]
  };

  function langCode() {
    const raw = typeof document !== "undefined" ? document.documentElement?.lang : "en";
    return raw === "tr" || raw === "de" ? raw : "en";
  }

  function t(key) {
    const entry = WORDS[key];
    if (!entry) return key;
    const code = langCode();
    return code === "tr" ? entry[1] : code === "de" ? entry[2] : entry[0];
  }

  function locText(value) {
    if (!value) return "";
    const text = String(value);
    const code = langCode();
    if (code === "en") return text;
    if (code === "de" && win?.DOCUTIS_GERMAN_REFERENCE?.[text]) return win.DOCUTIS_GERMAN_REFERENCE[text];
    if (win?.DOCUTIS_LOCALE?.translate) {
      const trVal = win.DOCUTIS_LOCALE.translate(text);
      if (trVal) return trVal;
    }
    return text;
  }

  function el(tag, cls, text) {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text != null && text !== "") node.textContent = text;
    return node;
  }

  function ensureModuleStyles() {
    if (typeof document === "undefined") return;
    if (document.querySelector('link[href*="academy-modules.css"]')) return;
    const tpl = document.getElementById("academyModulesStyle");
    if (tpl?.content) document.head.appendChild(tpl.content.cloneNode(true));
    else {
      const link = document.createElement("link");
      link.rel = "stylesheet";
      link.href = "academy-modules.css?v=phase22-20261226";
      document.head.appendChild(link);
    }
  }

  let activePairId = PAIRS[0].id;
  let activeModality = "dermoscopy";
  let activeViewers = [];
  let syncZoom = false;
  let renderToken = 0;
  let mounted = false;

  function clearViewers() {
    activeViewers.forEach(v => v.dispose?.());
    activeViewers = [];
  }

  function openPair(pairId) {
    if (pairId && PAIRS.some(p => p.id === pairId)) {
      activePairId = pairId;
    }
    if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      url.searchParams.set("compare", activePairId);
      url.hash = "#contrastiveModule";
      if (window.history?.pushState) window.history.pushState(window.history.state, "", url.href);
      else window.location.hash = "#contrastiveModule";
      window.dispatchEvent(new HashChangeEvent("hashchange"));
      render(activePairId);
    }
  }

  function renderSideCard(caseRecord, diseaseId, modality, continuity) {
    const card = el("article", "acc-side-card");
    const dis = (win.DOCUTIS_DATA?.diseases || []).find(d => d.id === diseaseId);
    const heading = locText(dis?.name || caseRecord.diagnosisLabel);
    card.appendChild(el("h3", "acc-side-title", heading));
    card.appendChild(el("p", "acc-side-sub", `${locText(caseRecord.diagnosisLabel)} · ${caseRecord.id}`));

    const imgs = Array.isArray(caseRecord.images) ? caseRecord.images : [];
    const chosenImg = imgs.find(i => i.type === modality);
    if (!chosenImg) card.appendChild(el("p", "", t("imageMissing")));
    if (chosenImg && win.DOCUTIS_VIEWER?.create) {
      const v = win.DOCUTIS_VIEWER.create({
        id: chosenImg.id || chosenImg.src,
        src: chosenImg.src,
        type: chosenImg.type || "clinical",
        alt: chosenImg.alt,
        annotations: chosenImg.annotations || caseRecord.annotations
      }, { disclosed: true, eager: true });
      activeViewers.push(v);
      card.appendChild(v);
      if (win.DOCUTIS_VIEWER.imageCredit) card.appendChild(win.DOCUTIS_VIEWER.imageCredit(chosenImg));
      win.DOCUTIS_HISTORY?.observe(v.querySelector("img"),caseRecord.id,"contrast");
    }

    const obs = Array.isArray(caseRecord.observations) ? caseRecord.observations : [];
    const clinObs = obs.filter(o => (o.modality || o.type) === "clinical").map(o => o.text).filter(Boolean);
    const dermObs = obs.filter(o => (o.modality || o.type) === "dermoscopy").map(o => o.text).filter(Boolean);

    if (modality === "clinical" && clinObs.length) {
      card.appendChild(el("h4", "", t("caseObsClinical")));
      const ul = el("ul");
      clinObs.forEach(line => ul.appendChild(el("li", "", locText(line))));
      card.appendChild(ul);
    }
    if (modality === "dermoscopy" && dermObs.length) {
      card.appendChild(el("h4", "", t("caseObsDerm")));
      const ul = el("ul");
      dermObs.forEach(line => ul.appendChild(el("li", "", locText(line))));
      card.appendChild(ul);
    }

    const actions = el("div", "aca-hero-actions");
    if (dis) {
      const atlasBtn = el("button", "acf-btn", t("openAtlas"));
      atlasBtn.type = "button";
      atlasBtn.addEventListener("click", () => continuity?.openAtlas?.(dis.id, "overview"));
      actions.appendChild(atlasBtn);
    }
    const focusBtn = el("button", "acf-btn is-accent", t("practiseCase"));
    focusBtn.type = "button";
    focusBtn.addEventListener("click", () => {
      continuity?.openFocusCase?.(caseRecord.id, { fromAtlas: true });
    });
    actions.appendChild(focusBtn);
    card.appendChild(actions);

    return card;
  }

  async function render(explicitPairId) {
    const host = document.getElementById("contrastiveApp");
    if (!host) return;
    ensureModuleStyles();
    const token = ++renderToken;
    const urlPair = new URL(win.location.href).searchParams.get("compare");
    if (explicitPairId && PAIRS.some(p => p.id === explicitPairId)) activePairId = explicitPairId;
    else if (urlPair && PAIRS.some(p => p.id === urlPair)) activePairId = urlPair;

    const pair = PAIRS.find(p => p.id === activePairId) || PAIRS[0];
    host.replaceChildren(el("p", "insitu-status", t("loading")));

    let leftCase = null;
    let rightCase = null;
    try {
      [leftCase, rightCase] = await Promise.all([
        win.DOCUTIS_LOAD_CASE_RECORD(pair.leftCaseId),
        win.DOCUTIS_LOAD_CASE_RECORD(pair.rightCaseId)
      ]);
    } catch (_) {
      if (token !== renderToken) return;
      host.replaceChildren(el("p", "", t("loadError")));
      return;
    }
    if (token !== renderToken) return;

    const continuity = win.DOCUTIS_CONTINUITY;
    const lang = langCode();
    if (!document.getElementById("contrastiveModule")?.hidden) document.title = `Docutis Academy · ${pair.title[lang] || pair.title.en}`;
    clearViewers();

    const wrap = el("div", "ac-atlas acc-root");
    wrap.dataset.noTranslate = "";

    const header = el("header", "acc-header");
    header.appendChild(el("p", "aca-eyebrow", t("eyebrow")));
    header.appendChild(el("h2", "aca-title", t("title")));
    header.appendChild(el("p", "aca-lead", t("intro")));

    // 5 Priority Comparison Switcher
    const nav = el("nav", "aca-flagship-bar");
    nav.setAttribute("aria-label", t("title"));
    for (const item of PAIRS) {
      const btn = el("button", "aca-flagship-pill", item.title[lang] || item.title.en);
      btn.type = "button";
      btn.dataset.pairId = item.id;
      if (item.id === pair.id) btn.setAttribute("aria-current", "page");
      btn.addEventListener("click", () => {
        activePairId = item.id;
        render(item.id);
      });
      nav.appendChild(btn);
    }
    header.appendChild(nav);
    wrap.appendChild(header);

    wrap.appendChild(el("div", "aca-callout is-caution", t("caution")));

    // Modality switcher (Clinical vs Dermoscopy clearly separated)
    const modBar = el("div", "acf-modes");
    for (const m of ["clinical", "dermoscopy"]) {
      const b = el("button", "acf-mode-btn", t(m));
      b.type = "button";
      b.setAttribute("aria-pressed", String(activeModality === m));
      b.addEventListener("click", () => {
        activeModality = m;
        render(pair.id);
      });
      modBar.appendChild(b);
    }
    wrap.appendChild(modBar);

    // Side-by-side verified lesions
    const grid = el("div", "acc-grid");
    grid.append(
      renderSideCard(leftCase, pair.leftDiseaseId, activeModality, continuity),
      renderSideCard(rightCase, pair.rightDiseaseId, activeModality, continuity)
    );
    if (activeViewers.length === 2) {
      wrap.appendChild(win.DOCUTIS_VIEWER.linkZoom(activeViewers, { on: syncZoom, onChange: on => { syncZoom = on; } }));
    }
    wrap.appendChild(grid);

    // Structured comparative synthesis (Shared / Discriminating / Non-specific / Limitations)
    const matrix = el("div", "acc-matrix");
    const blocks = [
      [t("shared"), pair.shared[lang] || pair.shared.en],
      [t("discriminating"), pair.discriminating[lang] || pair.discriminating.en],
      [t("nonSpecific"), pair.nonSpecific[lang] || pair.nonSpecific.en],
      [t("limitations"), pair.limitations[lang] || pair.limitations.en]
    ];
    for (const [heading, body] of blocks) {
      const box = el("article", "acf-framework-card");
      box.append(el("h3", "", heading), el("p", "", body));
      matrix.appendChild(box);
    }
    wrap.appendChild(matrix);

    const footerRow = el("div", "acf-note-bar");
    const legacyLink = el("a", "acf-btn", t("openLegacyLab"));
    legacyLink.href = "#contrastLabModule";
    footerRow.append(el("span", "", t("reviewNotice")), legacyLink);
    wrap.appendChild(footerRow);

    host.replaceChildren(wrap);
  }

  function mount() {
    if (mounted) {
      render();
      return;
    }
    mounted = true;
    const langSelect = document.getElementById("docutisLanguage");
    if (langSelect) langSelect.addEventListener("change", () => {
      if (!document.getElementById("contrastiveModule")?.hidden) render();
    });
    win.addEventListener("docutis:locale-ready", () => {
      if (!document.getElementById("contrastiveModule")?.hidden) render();
    });
    render();
  }

  if (typeof document !== "undefined") {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount);
    else mount();
  }

  return Object.freeze({
    PAIRS,
    mount,
    render,
    openPair
  });
});
