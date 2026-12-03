/* Pairing prompts are educational drafts; original case evidence and media are unchanged. */
(function () {
  "use strict";
  const t = (en, tr) => ({ en, tr });
  const cases = new Map((window.DOCUTIS_PINK_CASES || []).map(item => [item.id, item]));
  const specs = [
    ["contrast-pink-scalp", ["pink-06", "pink-07"], t(
      "Both source lesions are pink and on the scalp. Compare the fine dots and short irregular lines recorded in one with the red field, white rail lines and collarette described in the other. Hair obscures parts of the melanoma image; do not score hidden vessels as absent.",
      "Kaynaklardaki iki lezyon da pembe ve skalpte. Birinde kaydedilen ince noktaları ve kısa düzensiz çizgileri, diğerinde tanımlanan kırmızı zemin, beyaz ray çizgileri ve kolaretle karşılaştırın. Kıllar melanom görüntüsünün bir kısmını örtüyor; seçilemeyen damarları yok saymayın.")],
    ["contrast-pink-papule", ["pink-02", "pink-08"], t(
      "Compare vessel shapes and their background rather than relying on pink color alone. The melanoma source reports irregular vessels and residual blue pigment; the nevus source describes branching vessels on a pink-white and yellow background. Contact pressure and different sites limit the comparison.",
      "Yalnızca pembe renge güvenmek yerine damar biçimlerini ve zemini karşılaştırın. Melanom kaynağı düzensiz damarlar ve kalan mavi pigmenti, nevüs kaynağı ise pembe-beyaz ve sarı zeminde dallanan damarları tanımlıyor. Temas basısı ve farklı anatomik bölgeler karşılaştırmayı sınırlar.")],
    ["contrast-pink-plaque", ["pink-03", "pink-10"], t(
      "Compare the recorded vessel shapes, peripheral pigment and surface. The melanoma report describes dots, irregular linear vessels and peripheral brown pigment; the benign plaque shows scale and shiny white structures. Surface scale or a white structure alone does not settle the comparison.",
      "Kayıtlı damar biçimlerini, periferik pigmenti ve yüzeyi karşılaştırın. Melanom raporunda noktalar, düzensiz çizgisel damarlar ve periferik kahverengi pigment; benign plakta skuam ve parlak beyaz yapılar tanımlanıyor. Skuam veya beyaz bir yapı tek başına ayrımı belirlemez.")]
  ];
  window.DOCUTIS_PINK_CONTRASTS = specs.flatMap(([id, ids, lesson]) => {
    const sides = ids.map(caseId => {
      const item = cases.get(caseId);
      const asset = item?.images.find(image => image.type === "dermoscopy");
      if (!asset) return null;
      return {
        id: caseId, label: item.label, evidence: item.evidence, observation: item.findings, limit: item.limit,
        source: item.source, confirmationMethod: item.confirmationMethod,
        image: { ...asset, creator: asset.credit, dimensions: { width: asset.width, height: asset.height } },
        reviewStatus: "clinician review required", clinicalReview: null
      };
    });
    return sides.every(Boolean) ? [{ id, cases: ids, lesson, sides, reviewStatus: "clinician review required", clinicalReview: null }] : [];
  });
})();
