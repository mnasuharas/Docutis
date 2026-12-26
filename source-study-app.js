(function () {
  "use strict";
  const root = document.getElementById("sourceStudyApp");
  if (!root || !Array.isArray(window.DOCUTIS_SOURCE_STUDIES)) return;
  const playable = window.DOCUTIS_QUARANTINE?.playable || (() => true);
  const studies = window.DOCUTIS_SOURCE_STUDIES.filter(item => playable(item.images));
  const tr = () => document.documentElement.lang === "tr";
  const de = () => document.documentElement.lang === "de";
  const german = en => window.DOCUTIS_LOCALE?.translate(en) || en;
  const say = (en, turkish) => tr() ? turkish : de() ? german(en) : en;
  const text = value => tr() ? value.tr : de() ? (value.de || german(value.en)) : value.en;
  let active = null, phase = 0, answers = {}, dermoscopy = false;
  const completed = new Set();
  const externalCount = studies.filter(item => item.mode === "source_link").length;
  const localCount = studies.length - externalCount;
  const options = [
    ["melanoma", "Melanoma spectrum", "Melanom Spektrumu"],
    ["bcc", "Basal cell carcinoma", "Bazal Hücreli Karsinom"],
    ["keratinocytic", "Keratinocytic lesion", "Keratinositik Lezyon"],
    ["nevus", "Melanocytic nevus", "Melanositik Nevüs"],
    ["sk", "Seborrheic / lichenoid keratosis", "Seboreik / Likenoid Keratoz"],
    ["wart", "Wart / callus", "Siğil / Nasır"],
    ["inflammatory", "Inflammatory lesion", "İnflamatuvar Lezyon"],
    ["uncertain", "Other / uncertain", "Diğer / Belirsiz"]
  ];
  const observations = [
    ["color", "Color distribution", "Renk Dağılımı", [["even", "Even", "Düzenli"], ["uneven", "Uneven", "Düzensiz"], ["uncertain", "Cannot assess", "Değerlendirilemiyor"]]],
    ["structure", "Most noticeable structure", "En Belirgin Yapı", [["network", "Network / lines", "Ağ / Çizgiler"], ["dots", "Dots / globules", "Noktalar / Globüller"], ["white", "White structures", "Beyaz Yapılar"], ["vessels", "Vessels", "Damarlar"], ["surface", "Scale / surface material", "Skuam / Yüzey Materyali"], ["other", "Other / multiple", "Diğer / Birden Fazla"], ["uncertain", "Cannot assess", "Değerlendirilemiyor"]]]
  ];
  function node(tag, value, parent) {
    const el = document.createElement(tag);
    if (value) el.textContent = value;
    if (parent) parent.appendChild(el);
    return el;
  }
  function button(label, parent, action) {
    const el = node("button", label, parent); el.type = "button"; el.className = "subtle-button";
    el.addEventListener("click", action); return el;
  }
  function link(label, url, parent) {
    const el = node("a", label, parent); el.href = url; el.target = "_blank"; el.rel = "noopener noreferrer";
    return el;
  }
  function pick(key, label, values, parent, update) {
    const field = node("div", "", parent); field.className = "study-field";
    const caption = node("label", label, field); caption.setAttribute("for", "source-study-" + key);
    const select = node("select", "", field); select.dataset.answer = key;
    select.id = "source-study-" + key;
    const empty = node("option", say("Choose", "Seçin"), select); empty.value = "";
    values.forEach(([id, en, turkish]) => { const option = node("option", say(en, turkish), select); option.value = id; });
    select.value = answers[key] || "";
    select.addEventListener("change", () => { answers[key] = select.value; update(); });
    return select;
  }
  function imagesOf(item, type) { return item.images.filter(asset => asset.type === type); }
  function image(asset, item, parent) {
    if (!asset) return;
    const figure = node("figure", "", parent);
    const img = node("img", "", figure); img.src = asset.src; img.width = asset.width; img.height = asset.height;
    img.alt = text(asset.alt); img.loading = "lazy";
    img.addEventListener("error", () => { img.hidden = true; node("p", say("Image unavailable. Keep uncertainty or use the source link after reveal.", "Görsel yüklenemedi. Belirsizliği koruyun veya tanı açıldıktan sonra kaynak bağlantısını kullanın."), figure); });
    const label = asset.type === "clinical" ? say("Clinical", "Klinik") : asset.type === "dermoscopy" ? say("Dermoscopy", "Dermoskopi") : say("Histopathology", "Histopatoloji");
    const credit = asset.attribution ? text(asset.attribution) : (item.creator || item.citation);
    const caption = node("figcaption", label + " · " + credit + " · ", figure);
    link(item.license, item.licenseUrl, caption);
  }
  function open(item) { active = item; phase = 0; answers = {}; dermoscopy = false; render(true); }
  function advance() { phase++; if (phase === 2) completed.add(active.id); render(true); }
  function render(focus = false) {
    root.replaceChildren();
    const heading = node("h3", say("Published Case Studies", "Kaynaklı Vaka Çalışmaları"), root); heading.tabIndex = -1;
    node("p", studies.length + say(" supplemental published-case studies, alongside 105 cases in the main case collection · describe, compare, then reveal. Educational drafts; physician review required.", " ek kaynaklı vaka çalışması; ana vaka arşivinde ayrıca 105 vaka var · tarif et, karşılaştır, sonra tanıyı aç. Eğitsel taslaklar; hekim incelemesi gerekli."), root);
    if (!active) {
      const localPhrase = localCount === 1
        ? say(" study includes licensed local images. ", " çalışmada lisanslı görseller burada bulunur. ")
        : say(" studies include licensed local images. ", " çalışmada lisanslı görseller burada bulunur. ");
      node("p", externalCount + say(" studies use external source images; ", " çalışmada görseller özgün kaynakta açılır; ") + localCount + localPhrase + say("These reading exercises are separate from mixed-case scores. Progress lasts only in this tab.", "Bu kaynak çalışmaları karma vaka puanlamasından ayrıdır. İlerleme yalnızca bu sekmede tutulur."), root);
      const progress = node("p", say("Reviewed: ", "İncelenen: ") + completed.size + " / " + studies.length, root); progress.setAttribute("role", "status");
      const grid = node("div", "", root); grid.className = "study-grid";
      studies.forEach(item => {
        const card = node("article", "", grid); card.className = "study-card";
        node("h4", text(item.title), card);
        node("p", item.mode === "local_images" ? say("Images in Docutis", "Görseller Docutis’te") : say("Source images · online", "Kaynak Görselleri · Çevrimiçi"), card);
        button(completed.has(item.id) ? say("Study again", "Yeniden Çalış") : say("Open study", "Vakayı Aç"), card, () => open(item));
      });
    } else {
      const item = active;
      node("h4", text(item.title), root);
      const steps = [say("1 / 3 · Observe", "1 / 3 · Gözlemle"), say("2 / 3 · Compare", "2 / 3 · Karşılaştır"), say("3 / 3 · Source Diagnosis", "3 / 3 · Kaynak Tanısı")];
      const step = node("p", steps[phase], root); step.setAttribute("role", "status");
      node("p", text(item.context), root);
      if (item.mode === "source_link") {
        node("p", text(item.accessNote), root);
        link(say("Open original images (may reveal diagnosis)", "Özgün Görselleri Aç (tanıyı gösterebilir)"), item.source, root);
        node("p", text(item.figure), root);
      } else {
        imagesOf(item, "clinical").forEach(asset => image(asset, item, root));
        const dermoscopic = imagesOf(item, "dermoscopy");
        if (dermoscopic.length && (dermoscopy || phase > 0)) dermoscopic.forEach(asset => image(asset, item, root));
        else if (dermoscopic.length) button(say("Show dermoscopy", "Dermoskopiyi Göster"), root, () => { dermoscopy = true; render(true); });
        node("p", text(item.accessNote), root);
      }
      if (phase === 0) {
        node("p", text(item.question), root);
        const fields = node("div", "", root); fields.className = "study-fields";
        let next;
        const update = () => { next.disabled = !answers.color || !answers.structure; };
        observations.forEach(([key, en, turkish, values]) => pick(key, say(en, turkish), values, fields, update));
        next = button(say("Save observations and compare", "Gözlemleri Kaydet ve Karşılaştır"), root, advance); update();
      } else if (phase === 1) {
        node("p", say("Choose a leading possibility and a different alternative, or keep uncertainty. This is reflection, not an image-based diagnosis score.", "Öncelikli olasılığı ve farklı bir ayırıcı tanıyı seçin veya belirsizliği koruyun. Bu bir değerlendirme egzersizidir; görüntüye dayalı tanı puanı değildir."), root);
        const fields = node("div", "", root); fields.className = "study-fields";
        let reveal;
        const update = () => { reveal.disabled = !answers.leading || !answers.alternative || (answers.leading === answers.alternative && answers.leading !== "uncertain"); };
        pick("leading", say("Leading possibility", "Öncelikli Olasılık"), options, fields, update);
        pick("alternative", say("Closest alternative", "En Yakın Ayırıcı Tanı"), options, fields, update);
        reveal = button(say("Reveal source diagnosis", "Kaynak Tanısını Aç"), root, advance); update();
      } else {
        const panel = node("section", "", root); panel.className = "study-reveal";
        node("h4", text(item.diagnosis), panel);
        for (const [en, turkish, value] of [
          ["Recorded Source Findings", "Kaynakta Bildirilen Bulgular", item.observations],
          ["Confirmation", "Doğrulama", item.evidence],
          ["Teaching Point", "Öğrenme Noktası", item.lesson]
        ]) { node("h5", say(en, turkish), panel); node("p", text(value), panel); }
        node("h5", say("Your Selections", "Seçimleriniz"), panel);
        for (const [key, en, turkish, values] of [...observations, ["leading", "Leading possibility", "Öncelikli Olasılık", options], ["alternative", "Alternative", "Ayırıcı Tanı", options]]) {
          const chosen = values.find(option => option[0] === answers[key]);
          if (chosen) node("p", say(en, turkish) + ": " + say(chosen[1], chosen[2]), panel);
        }
        imagesOf(item, "histopathology").forEach(asset => image(asset, item, panel));
        node("p", item.citation + " doi:" + item.doi, panel);
        link(say("Original article and evidence", "Özgün Makale ve Kanıt"), item.source, panel);
        if (item.mode === "local_images") {
          node("p", item.creator + " · ", panel);
          link(item.license, item.licenseUrl, panel);
        }
        node("p", say("Source-reported evidence is not independent Docutis physician review. Single reports teach possible traps, not their frequency or diagnostic accuracy.", "Kaynakta bildirilen kanıt bağımsız Docutis hekim incelemesi değildir. Tekil olgular olası tuzakları öğretir; sıklık veya tanısal doğruluk göstermez."), panel);
        const next = studies[studies.indexOf(item) + 1];
        if (next) button(say("Next study", "Sonraki Vaka"), root, () => open(next));
      }
      const actions = node("div", "", root); actions.className = "study-actions";
      if (phase > 0) button(say("Previous step", "Önceki Adım"), actions, () => { phase--; render(true); });
      button(say("Back to studies", "Vakalara Dön"), actions, () => { active = null; render(true); });
    }
    if (focus) heading.focus();
  }
  function initialize() {
    render();
    const control = document.getElementById("docutisLanguage");
    if (control) control.addEventListener("change", () => render());
    if (typeof window.addEventListener === "function") window.addEventListener("docutis:locale-ready", () => { if (de()) render(); });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", initialize);
  else initialize();
})();
