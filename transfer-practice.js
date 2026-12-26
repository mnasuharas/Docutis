/* Blind transfer uses distinct, source-linked cases from the existing registry. */
(function () {
  "use strict";
  const root = document.getElementById("transferPracticeApp");
  const registry = window.DOCUTIS_CASES;
  if (!root || !registry) return;

  // Each option describes a visible feature or a limit, not a diagnosis.
  const specs = [
    { id: "case-g25-01", diagnosis: ["Melanoma in situ", "Melanoma in situ"],
      structure: [["Brown network with a few central dark dots", "Az sayıda merkezî koyu noktayla kahverengi ağ"], ["Only uniform pink vessels", "Yalnız düzenli pembe damarlar"]],
      distribution: [["Darker, thicker network centrally; fainter near the edge", "Ağ merkezde daha koyu ve kalın; kenarda silik"], ["Same line thickness everywhere", "Çizgiler her yerde aynı kalınlıkta"]],
      context: [["Small macule with a darker center and a separate lobe", "Merkezi koyu, bir yanında ayrı lob bulunan küçük makül"], ["A uniformly pink nodule", "Tekdüze pembe nodül"]],
      note: ["The source caption reports lesion-specific histopathology; the image does not establish stage or thickness.", "Kaynak açıklaması bu lezyona ait histopatoloji bildirir; görüntü evre veya kalınlığı göstermez."] },
    { id: "case-g25-03", diagnosis: ["Amelanotic nodular melanoma", "Amelanotik nodüler melanom"],
      structure: [["Irregular short red-purple lines and scattered red dots", "Düzensiz kısa kırmızı-mor çizgiler ve dağınık kırmızı noktalar"], ["A uniform brown pigment network", "Düzenli kahverengi pigment ağı"]],
      distribution: [["Curved lines centrally, dots around them", "Merkezde kıvrımlı çizgiler, çevresinde noktalar"], ["All vessels form even parallel rows", "Tüm damarlar düzenli paralel sıralar oluşturuyor"]],
      context: [["Pink scalp papule with crust; hairs cross the field", "Saçlı deride krutlu pembe papül; kıllar görüntüyü kesiyor"], ["Flat pigmented macule of the sole", "Ayakta düz pigmente makül"]],
      note: ["Subtype and thickness are reported by the source pathology, not read from the vascular image.", "Alt tip ve kalınlık, damar görüntüsünden değil kaynak patolojiden gelir."] },
    { id: "case-g25-04", diagnosis: ["Acral melanoma in situ", "Akral melanoma in situ"],
      structure: [["Broad brown parallel bands separated by thin pale lines", "İnce açık çizgilerle ayrılan geniş kahverengi paralel bantlar"], ["Fine evenly spaced oblique strokes", "Eşit aralıklı ince oblik çizgiler"]],
      distribution: [["A darker central focus and an uneven outer edge", "Koyu merkezî odak ve düzensiz dış sınır"], ["The entire area is evenly pale", "Alan bütünüyle eşit soluklukta"]],
      context: [["Macule on the heel of the sole", "Ayak tabanı topuğunda makül"], ["Perifollicular pigment on the face", "Yüzde folikül çevresinde pigment"]],
      note: ["The source reports pathology-confirmed melanoma in situ. Printed marks and scale are not skin structures.", "Kaynak patolojiyle doğrulanmış melanoma in situ bildirir. Basılı işaretler ve ölçek deri yapısı değildir."] },
    { id: "case-g26-01", diagnosis: ["Acral melanoma", "Akral melanom"],
      structure: [["Irregular brown-violet blotch with several brown shades", "Farklı kahverengi tonlarıyla düzensiz kahverengi-mor leke"], ["Only a regular parallel-line pattern", "Yalnız düzenli paralel çizgi paterni"]],
      distribution: [["Dark near the center, lighter toward one side; no regular rows", "Merkeze yakın koyu, bir yanda açık; düzenli sıralar yok"], ["Symmetric fine strokes throughout", "Her yanda simetrik ince çizgiler"]],
      context: [["Small pigmented heel macule", "Topukta küçük pigmente makül"], ["Pink scalp papule", "Saçlı deride pembe papül"]],
      note: ["This source case lacks a visible parallel ridge pattern; that absence does not reverse its pathology result.", "Bu kaynak vakada görünür paralel sırt paterni yoktur; yokluğu patoloji sonucunu değiştirmez."] },
    { id: "case-g26-03", diagnosis: ["Acral lentiginous melanoma in situ", "Akral lentijinöz melanoma in situ"],
      structure: [["Short brown strokes and small dots", "Kısa kahverengi çizgiler ve küçük noktalar"], ["Only white surface scale", "Yalnız beyaz yüzey skuamı"]],
      distribution: [["Uneven density and darkness of oblique strokes", "Oblik çizgilerin yoğunluğu ve koyuluğu düzensiz"], ["Uniform spacing and shade throughout", "Her yerde eşit aralık ve ton"]],
      context: [["Irregular macule on the sole; printed scale is outside the lesion", "Tabanda düzensiz makül; basılı ölçek lezyonun dışında"], ["Brown band within a child's nail", "Çocuk tırnağında kahverengi bant"]],
      note: ["The article reports histopathologic criteria; the printed scale does not classify the skin markings.", "Makale histopatolojik ölçütleri bildirir; basılı ölçek deri çizgilerini sınıflandırmaz."] },
    { id: "case-g27-01", diagnosis: ["Agminated melanocytic nevi of the sole", "Ayak tabanında kümelenmiş melanositik nevüsler"],
      structure: [["Thin brown lines with broad pale bands between them", "Aralarında geniş açık bantlar bulunan ince kahverengi çizgiler"], ["One broad dark blotch across the whole field", "Tüm alanı kaplayan tek geniş koyu leke"]],
      distribution: [["Several separate spots, each with fine lines", "Her birinde ince çizgiler olan ayrı ayrı lekeler"], ["One uniformly black patch", "Tekdüze siyah tek bir plak"]],
      context: [["Cluster of macules on one part of the sole", "Tabanın bir bölümünde makül kümesi"], ["Single facial follicular lesion", "Yüzde tek foliküler lezyon"]],
      note: ["Histopathology came from one spot years after the photographed frames; it does not verify each spot on that day.", "Histopatoloji görüntülerden yıllar sonra tek bir lekeden alındı; o gün tüm lekeleri doğrulamaz."] },
    { id: "case-g30-01", diagnosis: ["Pigmented actinic keratosis", "Pigmente aktinik keratoz"],
      structure: [["Brown reticular pigment interrupted by pale follicular openings", "Açık foliküler açıklıklarla kesilen kahverengi ağsı pigment"], ["Broad parallel acral bands", "Geniş paralel akral bantlar"]],
      distribution: [["Gray perifollicular dots are not identified in this frame", "Bu görüntüde gri perifoliküler noktalar tanımlanmıyor"], ["Dense gray dots ring every follicle", "Her folikülü yoğun gri noktalar çevreliyor"]],
      context: [["Flat macule on sun-damaged cheek skin", "Güneş hasarlı yanakta düz makül"], ["Clustered spots on the sole", "Tabanda kümelenmiş lekeler"]],
      note: ["The source reports study-level histology. This example does not settle another facial macule.", "Kaynak çalışma düzeyinde histoloji bildirir. Bu örnek başka bir yüz makülünü çözümlemez."] },
    { id: "case-g31-01", diagnosis: ["Melanoacanthoma", "Melanoakantom"],
      structure: [["Ridges and fissures with scattered dark dots", "Dağınık koyu noktalarla sırt ve yarık yapıları"], ["Only a regular pigment network", "Yalnız düzenli pigment ağı"]],
      distribution: [["Dark plaque with mixed structures and source-printed arrows", "Karışık yapılı koyu plak ve kaynakta basılı oklar"], ["Uniform color without other structures", "Başka yapı içermeyen tekdüze renk"]],
      context: [["Sharply bordered scalp plaque among hairs", "Kıllar arasında keskin sınırlı saçlı deri plağı"], ["Broad band on the sole", "Tabanda geniş bant"]],
      note: ["The ridges suggest a keratinocytic appearance, while irregular dots kept a melanoma mimic in the source differential until pathology.", "Sırtlar keratinositik görünümü düşündürür; düzensiz noktalar patolojiye dek melanom taklitçisini ayırıcıda tutar."] },
    { id: "case-b20261130-01", diagnosis: ["Atrophic dermatofibroma", "Atrofik dermatofibrom"],
      structure: [["Pink center with pale intersecting lines and peripheral brown mesh", "Pembe merkezde kesişen açık çizgiler ve çevrede kahverengi ağ"], ["Uniformly dark parallel bands", "Tekdüze koyu paralel bantlar"]],
      distribution: [["Pale center contrasts with the pigmented edge", "Açık merkez pigmente kenardan farklı"], ["The same solid brown color fills the lesion", "Lezyonu aynı düz kahverengi renk dolduruyor"]],
      context: [["Small lesion; flakes and hairs interrupt the dermoscopic view", "Küçük lezyon; skuam ve kıllar dermoskopik görüntüyü kesiyor"], ["Pigment around facial follicles", "Yüz folikülleri çevresinde pigment"]],
      note: ["The article reports histology after excision; a scar-like center alone is not histological proof.", "Makale eksizyon sonrası histoloji bildirir; skar benzeri merkez tek başına histolojik kanıt değildir."] },
    { id: "case-g26-05", diagnosis: ["Junctional nevus of the nail unit", "Tırnak ünitesinde junctional nevüs"],
      structure: [["Brown longitudinal lines of varying shade and thickness", "Ton ve kalınlığı değişen uzunlamasına kahverengi çizgiler"], ["Red-black spots without longitudinal lines", "Uzunlamasına çizgisiz kırmızı-siyah noktalar"]],
      distribution: [["Band on one side of the nail with a blurred inner edge", "Tırnağın bir yanında iç sınırı bulanık bant"], ["Uniform pigment across all nails", "Tüm tırnaklarda tekdüze pigment"]],
      context: [["A child's toe; air bubbles and fluid edge cross the frame", "Çocuk ayak parmağı; hava kabarcıkları ve sıvı sınırı görüntüyü kesiyor"], ["Adult heel macule", "Erişkin topuğunda makül"]],
      note: ["The article reports a lesion-specific biopsy. Age changes interpretation; irregular lines do not by themselves establish melanoma.", "Makale lezyona ait biyopsi bildirir. Yaş yorumu değiştirir; düzensiz çizgiler tek başına melanomu kanıtlamaz."] }
  ];
  const excluded = new Set(["early-micro-1", "early-micro-2", "case-g25-02", "case-g30-02", "case-g25-05", "case-g25-06", "case-g27-03", "case-g26-02"]);
  const playable = window.DOCUTIS_QUARANTINE?.playable || (() => true);
  const cases = specs.flatMap(spec => {
    const record = registry.cases.find(item => item.id === spec.id);
    if (!record || excluded.has(spec.id) || record.reviewStatus !== "clinician review required" || record.diagnosticGroundTruth?.confirmationMethod !== "histopathology") return [];
    const clinical = record.images.find(image => image.type === "clinical");
    const dermoscopy = record.images.find(image => image.type === "dermoscopy");
    return clinical && dermoscopy && playable([clinical, dermoscopy]) && record.differentials?.length >= 3 ? [{ ...spec, record, clinical, dermoscopy }] : [];
  });
  const tr = () => document.documentElement.lang === "tr";
  const de = () => document.documentElement.lang === "de";
  const german = en => window.DOCUTIS_LOCALE?.translate(en) || en;
  const t = (en, turkish) => tr() ? turkish : de() ? german(en) : en;
  const label = pair => tr() ? pair[1] : de() ? german(pair[0]) : pair[0];
  const alternativeNames = {
    "Melanocytic nevus with cytologic atypia": "Sitolojik atipili melanositik nevüs", "Solar lentigo": "Solar lentigo",
    "Nodular basal cell carcinoma": "Nodüler bazal hücreli karsinom", "Inflamed or traumatized benign papule": "İnflame veya travmatize benign papül",
    "Acral melanocytic nevus": "Akral melanositik nevüs", "Subcorneal haemorrhage": "Subkorneal kanama",
    "Subcorneal haematoma": "Subkorneal hematom", "Acral melanoma": "Akral melanom", "Speckled lentiginous nevus": "Benekli lentijinöz nevüs",
    "Lentigo maligna": "Lentigo maligna", "Melanoma": "Melanom", "Seborrheic keratosis": "Seboreik keratoz",
    "Melanocytic lesion, including melanoma": "Melanom dahil melanositik lezyon", "Morpheaform basal cell carcinoma": "Morfeaform bazal hücreli karsinom",
    "Nail-unit melanoma": "Tırnak ünitesi melanomu", "Subungual haemorrhage": "Subungual kanama"
  };
  const alternativeLabel = name => tr() ? (alternativeNames[name] || name) : de() ? german(name) : name;
  const storageKey = "docutis-transfer-missed-v1";
  let missed = [];
  try { missed = JSON.parse(window.localStorage?.getItem(storageKey) || "[]").filter(id => cases.some(item => item.id === id)); } catch (_) { missed = []; }
  let queue = [], current = null, revealed = false, choices = { structure: "", distribution: "", context: "", alternative: "" }, round = "", total = 0, position = 0;
  function add(parent, tag, content, className) {
    const el = document.createElement(tag);
    if (content) el.textContent = content;
    if (className) el.className = className;
    parent.appendChild(el);
    return el;
  }
  function button(parent, name, action) { const el = add(parent, "button", name, "subtle-button"); el.type = "button"; el.addEventListener("click", action); return el; }
  function shuffled(items) { return items.map(item => ({ item, order: Math.random() })).sort((a, b) => a.order - b.order).map(entry => entry.item); }
  function save() { try { window.localStorage?.setItem(storageKey, JSON.stringify(missed)); } catch (_) { /* Optional local progress. */ } }
  function begin(repeat) {
    round = repeat ? "repeat" : "new";
    queue = shuffled(repeat ? cases.filter(item => missed.includes(item.id)) : cases);
    total = queue.length; position = 0;
    next();
  }
  function next() { current = queue.shift() || null; if (current) position += 1; choices = { structure: "", distribution: "", context: "", alternative: "" }; revealed = false; render(); }
  function field(form, title, options, key) {
    const wrap = add(form, "label", title, "subtle-field");
    const select = add(wrap, "select");
    add(select, "option", t("Choose", "Seçin")).value = "";
    options.forEach(([value, name]) => { add(select, "option", name).value = value; });
    select.required = true;
    select.value = choices[key];
    select.addEventListener("change", () => { choices[key] = select.value; });
    return select;
  }
  function image(parent, item, name) {
    const figure = add(parent, "figure", null, "transfer-image");
    const img = add(figure, "img");
    img.src = item.src;
    img.alt = name;
    img.width = item.dimensions.width;
    img.height = item.dimensions.height;
    img.loading = "lazy";
    img.addEventListener("error", () => { img.hidden = true; add(figure, "p", t("Image unavailable", "Görsel yüklenemedi")); }, { once: true });
    const credit = add(figure, "figcaption", item.creator + " · ");
    const license = add(credit, "a", item.license);
    license.href = item.licenseUrl; license.target = "_blank"; license.rel = "noopener noreferrer";
  }
  function render() {
    root.replaceChildren();
    const heading = add(root, "h3", t("Blind Transfer Round", "Kör Transfer Turu"));
    heading.tabIndex = -1;
    add(root, "p", t("Source-linked cases · melanoma and mimics · clinician review required. Educational practice, not a diagnostic score.", "Kaynaklı vakalar · melanom ve taklitçiler · hekim incelemesi gerekli. Tanısal puan değil, eğitim çalışması."), "mimic-note");
    if (!current) {
      add(root, "p", round ? t("Round complete. Review any missed observations without a score.", "Tur tamamlandı. Kaçırılan gözlemleri puan olmadan tekrar çalış.") : t("After the guided lessons, test what transfers to images you have not seen there. Source diagnoses stay hidden until you commit to all four selections.", "Rehberli derslerden sonra, orada görmediğin görüntülerde öğrendiklerini dene. Dört seçimi tamamlayana kadar kaynak tanıları gizli kalır."));
      button(root, t("Start the round", "Tura başla"), () => begin(false));
      if (missed.length) button(root, t("Repeat missed cases (" + missed.length + ")", "Kaçırılan vakaları tekrarla (" + missed.length + ")"), () => begin(true));
      return;
    }
    add(root, "p", t("Case " + position + " of " + total + " · Describe visible features first", "Vaka " + position + " / " + total + " · Önce görünür bulguları tarif et"));
    const panels = add(root, "div", null, "transfer-panels");
    image(panels, current.clinical, t("Clinical image", "Klinik görüntü"));
    image(panels, current.dermoscopy, t("Dermoscopic image", "Dermoskopik görüntü"));
    if (!revealed) {
      const form = add(root, "form");
      const values = [
        field(form, t("1. Which structures are visible?", "1. Hangi yapılar görülüyor?"), shuffled([["0", label(current.structure[0])], ["1", label(current.structure[1])]]), "structure"),
        field(form, t("2. How are they distributed?", "2. Nasıl dağılıyorlar?"), shuffled([["0", label(current.distribution[0])], ["1", label(current.distribution[1])]]), "distribution"),
        field(form, t("3. Which clinical context fits the images?", "3. Hangi klinik bağlam görüntülere uyuyor?"), shuffled([["0", label(current.context[0])], ["1", label(current.context[1])]]), "context"),
        field(form, t("4. Which alternative would you keep in mind?", "4. Hangi alternatif tanıyı aklında tutarsın?"), current.record.differentials.slice(1, 3).map((item, index) => [String(index), alternativeLabel(item.diagnosis)]), "alternative")
      ];
      const submit = add(form, "button", t("Reveal source and comparison", "Kaynağı ve karşılaştırmayı aç"), "subtle-button"); submit.type = "submit";
      form.addEventListener("submit", event => {
        event.preventDefault();
        if (values.some(select => !select.value)) return;
        Object.keys(choices).forEach((key, index) => { choices[key] = values[index].value; });
        const needsReview = ["structure", "distribution", "context"].filter(key => choices[key] !== "0");
        missed = needsReview.length ? [...new Set([...missed, current.id])] : missed.filter(id => id !== current.id);
        save(); revealed = true; render(); root.firstElementChild?.focus();
      });
      return;
    }
    const review = add(root, "div", null, "transfer-review");
    add(review, "h4", t("Source diagnosis and evidence", "Kaynak Tanısı ve Kanıt"));
    add(review, "p", label(current.diagnosis), "mimic-result");
    add(review, "p", label(current.note));
    for (const [key, title] of [["structure", t("Structure", "Yapı")], ["distribution", t("Distribution", "Dağılım")], ["context", t("Context", "Bağlam")]]) {
      add(review, "p", title + " · " + (choices[key] === "0" ? t("Matched the source observation", "Kaynak gözlemle uyumlu") : t("Revisit this observation", "Bu gözlemi tekrar çalış")) + " · " + label(current[key][0]));
    }
    add(review, "p", t("Alternative you considered: ", "Düşündüğün alternatif: ") + alternativeLabel(current.record.differentials[1 + Number(choices.alternative)].diagnosis));
    add(review, "p", t("An image pattern alone does not establish histopathology. The alternative is recorded as reasoning, not scored.", "Görüntü paterni tek başına histopatolojiyi göstermez. Alternatif seçimi akıl yürütme olarak kaydedilir, puanlanmaz."));
    const source = add(review, "a", t("Open source publication", "Kaynak yayını aç"));
    source.href = current.dermoscopy.sourceUrl; source.rel = "noopener noreferrer"; source.target = "_blank";
    button(root, queue.length ? t("Next unseen case", "Sonraki görülmemiş vaka") : t("Finish round", "Turu bitir"), next);
  }
  document.getElementById("docutisLanguage")?.addEventListener("change", render);
  window.addEventListener?.("docutis:locale-ready", render);
  render();
}());
