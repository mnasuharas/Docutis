/* Pairing prompts are educational drafts; original case evidence and media are unchanged. */
(function () {
  "use strict";
  const t = (en, tr) => ({ en, tr });
  const cases = new Map((window.DOCUTIS_PINK_CASES || []).map(item => [item.id, item]));
  const docutisCases = new Map(((window.DOCUTIS_CASES && window.DOCUTIS_CASES.cases) || []).map(item => [item.id, item]));
  const specs = [
    ["contrast-pink-scalp", ["pink-06", "pink-11"], [[.22,.14,.56,.56],[.25,.28,.56,.56]], t(
      "Compare the fine dots and short irregular lines on a pink scalp nodule with the central crust, pale scale and fine peripheral vessels of a non-pigmented Bowen plaque. Hair and crust obscure parts of both images; do not score hidden vessels as absent.",
      "Pembe skalp nodülündeki ince noktalar ve kısa düzensiz çizgileri, pigmentsiz Bowen plağındaki santral krut, soluk skuam ve ince periferik damarlarla karşılaştırın. Kıllar ve krut her iki görüntünün bir kısmını örtüyor; seçilemeyen damarları yok saymayın.")],
    ["contrast-pink-papule", ["pink-04", "pink-12"], [[.22,.22,.50,.54],[.22,.30,.65,.56]], t(
      "Compare vessel shapes and their background rather than relying on pink color alone. The thick hypomelanotic melanoma shows polymorphous serpentine and hairpin vessels on milky-red areas with focal dark blotches; the invasive SCC shows a pale structureless zone, red center and indistinct curved vessels. Both require tissue diagnosis.",
      "Yalnızca pembe renge güvenmek yerine damar biçimlerini ve zemini karşılaştırın. Kalın hipomelanotik melanomda sütlü-kırmızı zeminde polimorf serpentin ve firkete damarlar ile fokal koyu lekeler; invaziv SCC'de soluk yapısız alan, kırmızı merkez ve belirsiz kıvrımlı damarlar görülür. Her ikisi de doku tanısı gerektirir.")],
    ["contrast-pink-plaque", ["pink-03", "pink-10"], [[.18,.14,.64,.66],[.12,.18,.72,.64]], t(
      "Compare the recorded vessel shapes, peripheral pigment and surface. The melanoma report describes dots, irregular linear vessels and peripheral brown pigment; the benign plaque shows scale and shiny white structures. Surface scale or a white structure alone does not settle the comparison.",
      "Kayıtlı damar biçimlerini, periferik pigmenti ve yüzeyi karşılaştırın. Melanom raporunda noktalar, düzensiz çizgisel damarlar ve periferik kahverengi pigment; benign plakta skuam ve parlak beyaz yapılar tanımlanıyor. Skuam veya beyaz bir yapı tek başına ayrımı belirlemez.")],
    ["contrast-pink-nodule", ["pink-01", "pink-09"], [[.35,.25,.52,.54],[.34,.32,.30,.32]], t(
      "In the lesion published as amelanotic melanoma (Figure 3), look for central dotted and polymorphous vessels on a pink, milky-red background. Compare them with the sharply focused arborizing vessels and central excoriation described for the micronodular BCC. The melanoma figure caption does not report Breslow thickness. The images do not replace histopathology.",
      "Amelanotik melanom olarak yayımlanan lezyonda (Şekil 3), pembe ve sütlü kırmızı zemin üzerindeki santral noktasal ve polimorf damarları inceleyin. Bunları mikronodüler bazal hücreli karsinom için tarif edilen net, ağaçsı dallanan damarlar ve santral ekskoriasyonla karşılaştırın. Melanomun şekil açıklamasında Breslow kalınlığı belirtilmiyor. Görüntüler histopatolojinin yerini tutmaz.")],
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
