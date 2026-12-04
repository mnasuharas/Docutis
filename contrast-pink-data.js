/* Pairing prompts are educational drafts; original case evidence and media are unchanged. */
(function () {
  "use strict";
  const t = (en, tr) => ({ en, tr });
  const cases = new Map((window.DOCUTIS_PINK_CASES || []).map(item => [item.id, item]));
  const docutisCases = new Map(((window.DOCUTIS_CASES && window.DOCUTIS_CASES.cases) || []).map(item => [item.id, item]));
  const specs = [
    ["contrast-pink-scalp", ["pink-06", "pink-07"], [[.22,.14,.56,.56],[.25,.28,.56,.56]], t(
      "Both source lesions are pink and on the scalp. Compare the fine dots and short irregular lines recorded in one with the red field, white rail lines and collarette described in the other. Hair obscures parts of the melanoma image; do not score hidden vessels as absent.",
      "Kaynaklardaki iki lezyon da pembe ve skalpte. Birinde kaydedilen ince noktaları ve kısa düzensiz çizgileri, diğerinde tanımlanan kırmızı zemin, beyaz ray çizgileri ve kolaretle karşılaştırın. Kıllar melanom görüntüsünün bir kısmını örtüyor; seçilemeyen damarları yok saymayın.")],
    ["contrast-pink-papule", ["pink-02", "pink-08"], [[.22,.22,.50,.54],[.22,.30,.65,.56]], t(
      "Compare vessel shapes and their background rather than relying on pink color alone. The melanoma source reports irregular vessels and residual blue pigment; the nevus source describes branching vessels on a pink-white and yellow background. Contact pressure and different sites limit the comparison.",
      "Yalnızca pembe renge güvenmek yerine damar biçimlerini ve zemini karşılaştırın. Melanom kaynağı düzensiz damarlar ve kalan mavi pigmenti, nevüs kaynağı ise pembe-beyaz ve sarı zeminde dallanan damarları tanımlıyor. Temas basısı ve farklı anatomik bölgeler karşılaştırmayı sınırlar.")],
    ["contrast-pink-plaque", ["pink-03", "pink-10"], [[.18,.14,.64,.66],[.12,.18,.72,.64]], t(
      "Compare the recorded vessel shapes, peripheral pigment and surface. The melanoma report describes dots, irregular linear vessels and peripheral brown pigment; the benign plaque shows scale and shiny white structures. Surface scale or a white structure alone does not settle the comparison.",
      "Kayıtlı damar biçimlerini, periferik pigmenti ve yüzeyi karşılaştırın. Melanom raporunda noktalar, düzensiz çizgisel damarlar ve periferik kahverengi pigment; benign plakta skuam ve parlak beyaz yapılar tanımlanıyor. Skuam veya beyaz bir yapı tek başına ayrımı belirlemez.")],
    ["contrast-pink-nodule", ["pink-01", "pink-09"], [[.35,.25,.52,.54],[.34,.32,.30,.32]], t(
      "Compare milky-red areas and irregular linear vessels in the advanced nodular melanoma with focused arborizing vessels and central excoriation in micronodular BCC. Both require tissue diagnosis.",
      "İleri nodüler melanomdaki süt-kırmızı alanları ve düzensiz çizgisel damarları, mikronodüler BCC'deki odaklı ağaçsı damarlar ve santral ekskoryasyonla karşılaştırın. Her ikisi de doku tanısı gerektirir.")],
    ["contrast-pink-limb", ["case-s20261204-03", "case-s20261204-04"], [[.22,.12,.72,.58],[.12,.34,.68,.36]], t(
      "Both lower-extremity lesions are pink-dominant with minimal pigment. Compare the broad erythematous nodule with surface scale against the small pale pink-tan papule and faint peripheral tan macule.",
      "İki alt ekstremite lezyonu da minimal pigmentli pembe ağırlıklı görünümdedir. Yüzey skuamlı geniş eritemli nodülü, küçük soluk pembe-açık kahverengi papül ve periferik soluk makülle karşılaştırın.")]
  ];
  const extraMeta = {
    "case-s20261204-03": {
      label: t("Cutaneous melanoma (pink-dominant)", "Kutanöz melanom (pembe ağırlıklı)"),
      evidence: t("ISIC public metadata links this lower-extremity lesion to histopathology-confirmed cutaneous melanoma.", "ISIC açık üstverisi bu alt ekstremite lezyonunu histopatolojiyle doğrulanmış kutanöz melanomla eşleştirir."),
      findings: t("Erythematous nodule with surface scale and a subtle darker peripheral rim.", "Yüzey skuamı ve kenarda hafif koyu rim içeren eritemli nodül.")
    },
    "case-s20261204-04": {
      label: t("Melanocytic nevus (pale pink-tan)", "Melanositik nevüs (soluk pembe-açık kahve)"),
      evidence: t("ISIC public metadata links this lower-extremity lesion to histopathology-confirmed melanocytic nevus.", "ISIC açık üstverisi bu alt ekstremite lezyonunu histopatolojiyle doğrulanmış melanositik nevüsle eşleştirir."),
      findings: t("Small pale pink-tan papule with fine vessels and faint light-tan structureless pigment.", "İnce damarlar ve soluk açık kahverengi yapısız pigment içeren küçük soluk pembe-açık kahve papül.")
    }
  };
  window.DOCUTIS_PINK_CONTRASTS = specs.flatMap(([id, ids, regions, lesson]) => {
    const sides = ids.map((caseId, i) => {
      const item = cases.get(caseId);
      if (item) {
        const asset = item.images.find(image => image.type === "dermoscopy");
        if (!asset) return null;
        return {
          id: caseId, label: item.label, evidence: item.evidence, observation: item.findings, limit: item.limit, region: regions[i],
          source: item.source, confirmationMethod: item.confirmationMethod,
          image: { ...asset, creator: asset.credit, dimensions: { width: asset.width, height: asset.height } },
          reviewStatus: "clinician review required", clinicalReview: null
        };
      }
      const dCase = docutisCases.get(caseId);
      const asset = dCase?.images.find(image => image.type === "dermoscopy");
      const meta = extraMeta[caseId];
      if (!asset || !meta) return null;
      return {
        id: caseId, label: meta.label, evidence: meta.evidence, observation: meta.findings, region: regions[i],
        source: asset.sourceUrl, confirmationMethod: "histopathology",
        image: asset, reviewStatus: "clinician review required", clinicalReview: null
      };
    });
    return sides.every(Boolean) ? [{ id, set: "pink", cases: ids, lesson, sides, reviewStatus: "clinician review required", clinicalReview: null }] : [];
  });
})();
