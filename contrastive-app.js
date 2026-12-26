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
        en: "Both can present as small brown macules or papules with a brown pigment network and central darkening.",
        tr: "Her ikisi de kahverengi pigment ağı ve santral koyulaşma gösteren küçük kahverengi makül veya papül şeklinde görülebilir.",
        de: "Beide können als kleine braune Makulae oder Papeln mit braunem Pigmentnetz und zentraler Verdunklung auftreten."
      },
      discriminating: {
        en: "Assess overall architectural symmetry, abrupt versus gradual network variation, outlier ('ugly duckling') status, and documented evolution over time.",
        tr: "Genel yapısal simetri, ağ yapısında ani veya kademeli değişim, diğer benlerden farklı görünüm ve zaman içinde değişim öyküsü birlikte değerlendirilir.",
        de: "Beurteilt werden architektonische Symmetrie, abrupte versus gleichmäßige Netzvariation, Ausreißer-Charakter und dokumentierte Veränderung im Verlauf."
      },
      nonSpecific: {
        en: "An uneven pigment network or small diameter can occur in both atypical melanocytic naevi and early melanoma in situ; neither finding settles the diagnosis alone.",
        tr: "Düzensiz pigment ağı veya küçük çap hem atipik melanositik nevüste hem de erken melanom in situda görülebilir; tek başına tanı koydurmaz.",
        de: "Ein unregelmäßiges Pigmentnetz oder geringer Durchmesser kann sowohl bei atypischen Nävi als auch beim frühen Melanoma in situ vorkommen und ist allein nicht beweisend."
      },
      limitations: {
        en: "In the published paired figure (case-g25-01 & case-g25-02), dermoscopy justified excision of both lesions and histopathology separated them. Static images cannot replace excision and histopathology when atypia overlaps.",
        tr: "Yayımlanan eşleşmiş olgularda (case-g25-01 ve case-g25-02) dermoskopi her iki lezyonun eksizyonunu gerekçelendirmiş, ayrımı histopatoloji yapmıştır. Örtüşen atipide tek kare görüntü histopatolojinin yerini tutmaz.",
        de: "In den publizierten Vergleichsfällen (case-g25-01 & case-g25-02) begründete die Dermatoskopie die Exzision beider Läsionen; erst die Histopathologie trennte sie."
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
        en: "Both may show dark brown-to-black pigmentation, asymmetric shape, multiple shades, or raised verrucous surfaces that trigger clinical concern.",
        tr: "Her ikisi de koyu kahverengi-siyah pigmentasyon, asimetrik şekil, çoklu renk tonları veya kabarık yüzey nedeniyle klinik şüphe uyandırabilir.",
        de: "Beide können dunkelbraune bis schwarze Pigmentierung, Asymmetrie, mehrere Farbtöne oder erhabene Oberflächen zeigen."
      },
      discriminating: {
        en: "Seborrhoeic keratosis typically exhibits sharply demarcated borders, keratin-filled comedo-like openings, milia-like cysts, and fissures/ridges; melanoma lacks pure keratinocytic architecture and may show atypical network, irregular dots/globules, or polymorphous vessels.",
        tr: "Seboreik keratozda keskin sınırlar, komedon benzeri açıklıklar, milia benzeri kistler ve fissür/sırtlar görülür; melanomda atipik ağ, düzensiz nokta/globüller veya polimorf damarlar aranır.",
        de: "Seborrhoische Keratosen zeigen oft scharfe Begrenzung, komedonenartige Öffnungen, milienähnliche Zysten und Fissuren/Kämme; Melanome weisen eher atypisches Netz, unregelmäßige Punkte/Globuli oder polymorphe Gefäße auf."
      },
      nonSpecific: {
        en: "Dark pigmentation, scale, crust, or a 'stuck-on' clinical impression are non-specific — melanomas can mimic seborrhoeic keratosis ('seborrhoeic keratosis-like melanoma').",
        tr: "Koyu pigmentasyon, kabuklanma veya 'yapışık' klinik görünüm özgül değildir; melanomlar seboreik keratozu taklit edebilir.",
        de: "Dunkle Pigmentierung, Krusten oder ein aufgeklebt wirkender Eindruck sind unspezifisch — Melanome können seborrhoische Keratosen imitieren."
      },
      limitations: {
        en: "When dermoscopic features are discordant, irritated, or partially obscured by crust/keratin, a benign label must not be assumed without histopathologic confirmation.",
        tr: "Dermoskopik bulgular uyumsuzsa, lezyon irriteyse veya kabuk/keratin yapıları örtüyorsa histopatolojik doğrulama olmadan benign kabul edilmemelidir.",
        de: "Bei diskordanten, irritierten oder durch Krusten verdeckten Befunden darf keine benigne Diagnose ohne histopathologische Klärung unterstellt werden."
      }
    },
    {
      id: "lm-vs-pak",
      leftDiseaseId: "lentigo-maligna",
      rightDiseaseId: "actinic-keratosis",
      leftCaseId: "case-b20261202-01",
      rightCaseId: "case-g30-01",
      comparisonId: "cmp-g30-pak-lm",
      title: {
        en: "Lentigo Maligna vs. Pigmented Actinic Keratosis",
        tr: "Lentigo Maligna ve Pigmente Aktinik Keratoz",
        de: "Lentigo maligna vs. Pigmentierte Aktinische Keratose"
      },
      shared: {
        en: "Both occur on chronically sun-damaged facial skin as flat, irregular brown-to-gray macules displaying a facial pseudonetwork around follicular openings.",
        tr: "Her ikisi de kronik güneş hasarlı yüz derisinde, folikül açıklıkları çevresinde fasiyal psödoağ oluşturan düz, düzensiz kahverengi-gri maküller olarak ortaya çıkar.",
        de: "Beide treten auf chronisch lichtgeschädigter Gesichtshaut als flache, unregelmäßige braun-graue Makulae mit fazialem Pseudonetz um Follikelöffnungen auf."
      },
      discriminating: {
        en: "Lentigo maligna favours asymmetric pigmented follicular openings, rhomboidal structures, annular-granular grey dots, and obliteration of follicles; pigmented actinic keratosis often displays rough palpable scale, white follicular rosettes, or strawberry-like erythema.",
        tr: "Lentigo malignada asimetrik pigmente folikül açıklıkları, romboidal yapılar, anüler-granüler gri noktalar ve folikül silinmesi ön plandadır; pigmente aktinik keratozda palpe edilebilir pürüzlü skuam ve beyaz foliküler rozetler eşlik edebilir.",
        de: "Lentigo maligna zeigt häufig asymmetrisch pigmentierte Follikelöffnungen, rhomboide Strukturen und anulär-granuläre graue Punkte; pigmentierte aktinische Keratosen zeigen oft tastbare Schuppung und weiße Follikelrosetten."
      },
      nonSpecific: {
        en: "A facial pseudonetwork, grey-brown dots around follicles, and subtle erythema overlap substantially between lentigo maligna and pigmented actinic keratosis.",
        tr: "Fasiyal psödoağ, folikül çevresi gri-kahverengi noktalar ve hafif eritem iki antite arasında yüksek oranda örtüşür.",
        de: "Faziales Pseudonetz, grau-braune perifolikuläre Punkte und leichtes Erythem überschneiden sich zwischen beiden Entitäten stark."
      },
      limitations: {
        en: "Clinical and dermoscopic overlap on sun-damaged facial skin is a classic diagnostic trap; biopsy of the most suspicious area (and histopathology with melanocytic stains when indicated) is frequently required.",
        tr: "Güneş hasarlı yüz derisinde klinik ve dermoskopik örtüşme klasik bir tanısal tuzaktır; en şüpheli alandan biyopsi ve histopatoloji sıklıkla gereklidir.",
        de: "Die Überlappung auf lichtgeschädigter Gesichtshaut ist ein klassischer Fallstrick; häufig ist eine Biopsie mit Histopathologie erforderlich."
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
        en: "Both can appear as asymmetric dark brown, blue-grey, or black plaques/nodules with ulceration or vascular structures on sun-exposed skin.",
        tr: "Her ikisi de güneş gören deride ülserasyon veya damar yapıları eşlik edebilen asimetrik koyu kahverengi, mavi-gri veya siyah plak/nodül olarak görülebilir.",
        de: "Beide können als asymmetrische dunkelbraune, blaugraue oder schwarze Plaques/Knoten mit Ulzeration oder Gefäßstrukturen auftreten."
      },
      discriminating: {
        en: "Pigmented BCC typically lacks a true pigment network and shows large blue-grey ovoid nests, maple-leaf-like areas, spoke-wheel structures, and sharp in-focus arborizing vessels; melanoma more commonly demonstrates atypical pigment network, irregular streaks, or polymorphous vessels.",
        tr: "Pigmente BCC'de gerçek pigment ağı genellikle yoktur; büyük mavi-gri ovoid yuvalar, akçaağaç yaprağı benzeri alanlar, tekerlek teli yapıları ve keskin dallanan damarlar görülür; melanomda atipik pigment ağı, düzensiz çizgiler veya polimorf damarlar ön plandadır.",
        de: "Pigmentierte Basalzellkarzinome weisen meist kein echtes Pigmentnetz auf, sondern blaugraue ovoide Nester, ahornblattartige Strukturen und scharf fokussierte baumartige Gefäße; Melanome zeigen eher atypisches Netz, unregelmäßige Streifen oder polymorphe Gefäße."
      },
      nonSpecific: {
        en: "Blue-grey colour, ulceration, and shiny white structures can appear in both malignancies and do not exclude melanoma.",
        tr: "Mavi-gri renk, ülserasyon ve parlak beyaz yapılar her iki malignitede de bulunabilir ve melanomu dışlamaz.",
        de: "Blaugraue Farbe, Ulzeration und glänzend weiße Strukturen kommen bei beiden Malignomen vor und schließen ein Melanom nicht aus."
      },
      limitations: {
        en: "Both diagnoses require histopathologic confirmation and appropriate surgical planning; never treat an equivocal pigmented lesion destructively without tissue diagnosis.",
        tr: "Her iki tanı da histopatolojik doğrulama ve uygun cerrahi planlama gerektirir; şüpheli pigmente bir lezyona doku tanısı olmadan destrüktif tedavi uygulanmamalıdır.",
        de: "Beide Diagnosen erfordern eine histopathologische Sicherung; unklare pigmentierte Läsionen dürfen nicht ohne Gewebediagnostik destruktiv behandelt werden."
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
        en: "Both are common scaly or hyperkeratotic lesions on sun-exposed adult skin and may present with tan-brown surface crusts or rough texture.",
        tr: "Her ikisi de erişkinlerin güneş gören derisinde sık görülen skuamlı veya hiperkeratotik lezyonlardır ve kahverengimsi kabuk veya pürüzlü yüzey gösterebilir.",
        de: "Beide sind häufige schuppende oder hyperkeratotische Läsionen auf lichtexponierter Haut mit bräunlichen Krusten oder rauer Oberfläche."
      },
      discriminating: {
        en: "Seborrhoeic keratosis tends to be sharply demarcated with waxy stuck-on scale, comedo-like openings, milia-like cysts, and cerebriform ridges; actinic keratosis arises on field-cancerized skin with ill-defined gritty scale, erythematous background, and follicular keratin plugs (strawberry pattern).",
        tr: "Seboreik keratoz keskin sınırlı, mumsu yapışık skuamlı, komedon benzeri açıklıklı ve serebriform sırtlıdır; aktinik keratoz alan kanserizasyonu zemininde belirsiz sınırlı zımpara benzeri skuam, eritem ve foliküler keratin tıkaçları (çilek paterni) gösterir.",
        de: "Seborrhoische Keratosen sind meist scharf begrenzt mit wachsartiger Schuppung, komedonenartigen Öffnungen und zerebriformen Furchen; aktinische Keratosen zeigen auf lichtgeschädigter Haut unscharf begrenzte raue Schuppung, Erythem und follikuläre Keratinpfropfen."
      },
      nonSpecific: {
        en: "Surface hyperkeratosis, crusting, and focal erythema are non-specific and can obscure underlying features of squamous cell carcinoma in situ or invasive SCC.",
        tr: "Yüzeyel hiperkeratoz, kabuklanma ve fokal eritem özgül değildir; altta yatan skuamöz hücreli karsinom in situ veya invaziv SCC bulgularını örtebilir.",
        de: "Oberflächliche Hyperkeratose, Krusten und fokales Erythem sind unspezifisch und können ein Plattenepithelkarzinom verdecken."
      },
      limitations: {
        en: "Induration, tenderness, rapid thickening, bleeding, or failure to respond to expected care warrants biopsy to exclude invasive squamous cell carcinoma.",
        tr: "Endürasyon, hassasiyet, hızlı kalınlaşma, kanama veya beklenen yanıtsızlık durumunda invaziv skuamöz hücreli karsinomu dışlamak için biyopsi gerekir.",
        de: "Induration, Druckschmerz, rasches Wachstum, Blutung oder fehlendes Ansprechen erfordern eine Biopsie zum Ausschluss eines invasiven Plattenepithelkarzinoms."
      }
    }
  ]);

  const WORDS = {
    eyebrow: ["Docutis Academy · Contrastive Learning", "Docutis Academy · Karşılaştırmalı Öğrenme", "Docutis Academy · Kontrastives Lernen"],
    title: ["Contrastive Diagnostic Comparisons", "Karşılaştırmalı Tanısal Analiz", "Kontrastive Differenzialvergleiche"],
    intro: [
      "Examine two distinct verified lesions side by side. Separate clinical from dermoscopic observations, compare shared and discriminating features, and note where images alone cannot settle the diagnosis.",
      "Doğrulanmış iki ayrı lezyonu yan yana inceleyin. Klinik ve dermoskopik bulguları ayırın, ortak ve ayırt edici özellikleri karşılaştırın ve görüntünün tek başına yetersiz kaldığı sınırları görün.",
      "Untersuchen Sie zwei geprüfte Läsionen im Direktvergleich. Trennen Sie klinische und dermatoskopische Befunde, vergleichen Sie Gemeinsamkeiten und Unterscheidungsmerkmale und beachten Sie die Grenzen der Bildgebung."
    ],
    caution: [
      "Separate lesions from distinct cases are compared for educational contrast — never read them as one lesion. No single clinical or dermoscopic finding is pathognomonic.",
      "Eğitsel karşılaştırma amacıyla iki farklı vakaya ait ayrı lezyonlar yan yana gösterilir; tek bir lezyon olarak değerlendirilmemelidir. Hiçbir bulgu tek başına patognomonik değildir.",
      "Hier werden zwei getrennte Läsionen aus verschiedenen Fällen zu Lehrzwecken gegenübergestellt. Kein einzelner Befund ist pathognomonisch."
    ],
    clinical: ["Clinical view", "Klinik görünüm", "Klinische Ansicht"],
    dermoscopy: ["Dermoscopy view", "Dermoskopik görünüm", "Dermatoskopische Ansicht"],
    shared: ["Shared features", "Ortak bulgular", "Gemeinsame Merkmale"],
    discriminating: ["Discriminating features", "Ayırt edici özellikler", "Unterscheidungsmerkmale"],
    nonSpecific: ["Non-specific findings", "Özgül olmayan bulgular", "Unspezifische Befunde"],
    limitations: ["Diagnostic limitations", "Tanısal sınırlar", "Diagnostische Grenzen"],
    caseObsClinical: ["Documented clinical observations", "Kayıtlı klinik gözlemler", "Dokumentierte klinische Beobachtungen"],
    caseObsDerm: ["Documented dermoscopic observations", "Kayıtlı dermoskopik gözlemler", "Dokumentierte dermatoskopische Beobachtungen"],
    openAtlas: ["Open in Atlas", "Atlas’ta aç", "Im Atlas öffnen"],
    practiseCase: ["Practise this case in Focus", "Bu vakayı Focus’ta çalış", "Diesen Fall in Focus üben"],
    openLegacyLab: ["Open Contrast Lab exercises", "Contrast Lab alıştırmalarını aç", "Contrast-Lab-Übungen öffnen"],
    loading: ["Loading verified case records…", "Doğrulanmış vaka kayıtları yükleniyor…", "Geprüfte Fallakten werden geladen…"],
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
    const chosenImg = imgs.find(i => i.type === modality) || imgs[0];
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
    }

    const obs = Array.isArray(caseRecord.observations) ? caseRecord.observations : [];
    const clinObs = obs.filter(o => (o.modality || o.type) === "clinical").map(o => o.text).filter(Boolean);
    const dermObs = obs.filter(o => (o.modality || o.type) === "dermoscopy").map(o => o.text).filter(Boolean);

    if (clinObs.length) {
      card.appendChild(el("h4", "", t("caseObsClinical")));
      const ul = el("ul");
      clinObs.forEach(line => ul.appendChild(el("li", "", locText(line))));
      card.appendChild(ul);
    }
    if (dermObs.length) {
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
      host.replaceChildren(el("p", "", "Could not load comparison cases."));
      return;
    }
    if (token !== renderToken) return;

    const continuity = win.DOCUTIS_CONTINUITY;
    const lang = langCode();
    // Viewing both diagnosed cases in contrastive mode exposes their diagnoses; isolate from blind stats!
    continuity?.markAtlasRevealed?.(leftCase.id);
    continuity?.markAtlasRevealed?.(rightCase.id);

    document.title = `Docutis Academy · ${pair.title[lang] || pair.title.en}`;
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
