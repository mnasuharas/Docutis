/* Published-case reading exercises, separate from the scored image-case registry.
   Link-only sources never embed, download or cache their restricted figures. */
(function () {
  "use strict";
  const bi = (en, tr) => Object.freeze({ en, tr });
  window.DOCUTIS_SOURCE_STUDIES = Object.freeze([
    {
      id: "study-20261202-01", mode: "source_link", reviewStatus: "clinician review required", clinicalReview: null,
      title: bi("A growing pink nodule", "Büyüyen Pembe Nodül"),
      context: bi("Woman, 77; new growing nodule on the left arm.", "77 yaşında kadın; sol kolda yeni, büyüyen nodül."),
      question: bi("Compare the white structures and vessels under both light modes. What remains uncertain?", "İki ışık modundaki beyaz yapıları ve damarları karşılaştırın. Neler belirsiz kalıyor?"),
      source: "https://dpcj.org/index.php/dpc/article/view/4354", doi: "10.5826/dpc.1403a208",
      figure: bi("Figure 1, clinical A–B and dermoscopy C–D", "Şekil 1, klinik A–B ve dermoskopi C–D"),
      citation: "Tancredi et al. Dermatol Pract Concept. 2024;14(3):e2024208.",
      license: "CC BY-NC 4.0", licenseUrl: "https://creativecommons.org/licenses/by-nc/4.0/",
      accessNote: bi("Source images open externally; the article or PDF may reveal the diagnosis. Internet required.", "Kaynak görselleri dışarıda açılır; makale veya PDF tanıyı gösterebilir. İnternet gerekir."),
      observations: bi("The report describes shiny white structures with polarized light and irregular linear vessels with non-polarized light.", "Rapor, polarize ışıkta parlak beyaz yapılar; polarize olmayan ışıkta düzensiz çizgisel damarlar tanımlıyor."),
      diagnosis: bi("Invasive amelanotic melanoma", "İnvaziv Amelanotik Melanom"),
      evidence: bi("Excision histology: nonulcerated melanoma, reported Breslow 2.8 mm. This value comes from tissue, not the photograph.", "Eksizyon histolojisi: ülserasyonsuz melanom, bildirilen Breslow 2,8 mm. Bu değer fotoğraftan değil dokudan geliyor."),
      lesson: bi("White structures alone do not distinguish BCC from melanoma; light modes offer complementary views.", "Beyaz yapılar tek başına BCC ile melanomu ayırmaz; ışık modları birbirini tamamlar."),
      images: []
    },
    {
      id: "study-20261202-02", mode: "source_link", reviewStatus: "clinician review required", clinicalReview: null,
      title: bi("One different lesion among many", "Çok Sayıda Lezyon Arasında Farklı Olan"),
      context: bi("Man, 47; many pigmented lesions, with a different-looking scalp lesion.", "47 yaşında erkek; çok sayıda pigmente lezyon arasında farklı görünen saçlı deri lezyonu."),
      question: bi("Compare Figures 1 and 2: which colors and structures differ from the other lesions?", "Şekil 1 ve 2’yi karşılaştırın: hangi renkler ve yapılar diğer lezyonlardan farklı?"),
      source: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12707905/", doi: "10.1159/000548115",
      figure: bi("Figures 1–2, comparator lesions and index lesion; Figure 3, histology", "Şekil 1–2, karşılaştırma lezyonları ve hedef lezyon; Şekil 3, histoloji"),
      citation: "Mansour Billah et al. Case Rep Dermatol. 2025;17:595–599.",
      license: "CC BY-NC 4.0", licenseUrl: "https://creativecommons.org/licenses/by-nc/4.0/",
      accessNote: bi("Source images open externally; captions may reveal the diagnosis. Internet required.", "Kaynak görselleri dışarıda açılır; açıklamalar tanıyı gösterebilir. İnternet gerekir."),
      observations: bi("The report describes a blue center, irregular brown dots/globules and keratin-associated structures.", "Rapor, mavi merkez, düzensiz kahverengi noktalar/globüller ve keratinle ilişkili yapılar tanımlıyor."),
      diagnosis: bi("Melanoma in situ resembling seborrheic keratosis", "Seboreik Keratoza Benzeyen Melanoma In Situ"),
      evidence: bi("Complete excision showed melanoma in situ without a histological seborrheic keratosis component.", "Tam eksizyonda, histolojik seboreik keratoz bileşeni olmaksızın melanoma in situ saptanmış."),
      lesson: bi("Benign-looking surface structures do not settle the diagnosis; compare the lesion with its neighbors.", "Benign görünen yüzey yapıları tanıyı kesinleştirmez; lezyonu komşularıyla karşılaştırın."),
      images: []
    },
    {
      id: "study-20261202-03", mode: "source_link", reviewStatus: "clinician review required", clinicalReview: null,
      title: bi("A thickened pigmented heel lesion", "Topukta Kalınlaşmış Pigmente Lezyon"),
      context: bi("Woman, 81; longstanding 10 mm hyperkeratotic lesion on the left heel.", "81 yaşında kadın; sol topukta uzun süredir bulunan 10 mm hiperkeratotik lezyon."),
      question: bi("Compare the center with the surrounding macules. Is pigment on the ridges or in the furrows?", "Merkez ile çevredeki makülleri karşılaştırın. Pigment sırtlarda mı, oluklarda mı?"),
      source: "https://pmc.ncbi.nlm.nih.gov/articles/PMC3663382/", doi: "10.5826/dpc.0301a10",
      figure: bi("Figures 1–2; surrounding views were obtained after the initial biopsy", "Şekil 1–2; çevre görüntüleri ilk biyopsiden sonra elde edilmiş"),
      citation: "Ise et al. Dermatol Pract Concept. 2013;3(1):37–39.",
      license: "Unversioned CC BY in PMC; publisher currently links CC BY-NC 4.0", licenseUrl: "https://dpcj.org/index.php/dpc/article/view/dermatol-pract-concept-articleid-dp0301a10",
      accessNote: bi("License version is unresolved; figures stay at the source. Captions may reveal the diagnosis. Internet required.", "Lisans sürümü net değil; görseller kaynakta kalır. Açıklamalar tanıyı gösterebilir. İnternet gerekir."),
      observations: bi("Regular dots/globules dominated the thickened center; surrounding macules showed a parallel ridge pattern.", "Kalınlaşmış merkezde düzenli noktalar/globüller baskınken çevre maküllerde paralel sırt paterni bildirilmiş."),
      diagnosis: bi("Acral lentiginous melanoma in situ", "Akral Lentijinöz Melanoma In Situ"),
      evidence: bi("Biopsy and re-excision with melanocytic stains established an intraepidermal lesion.", "Biyopsi, yeniden eksizyon ve melanositik boyamalar intraepidermal lezyonu doğrulamış."),
      lesson: bi("A wart-like center can distract from the periphery. Do not treat the post-biopsy views as baseline images.", "Siğil benzeri merkez çevreden dikkati uzaklaştırabilir. Biyopsi sonrası görüntüleri başlangıç görüntüsü saymayın."),
      images: []
    },
    {
      id: "study-20261202-04", mode: "source_link", reviewStatus: "clinician review required", clinicalReview: null,
      title: bi("A small dark macule on the leg", "Bacakta Küçük Koyu Makül"),
      context: bi("Man, 64; 5 × 4 mm asymmetric macule on the right leg, present for two years.", "64 yaşında erkek; sağ bacakta iki yıldır bulunan 5 × 4 mm asimetrik makül."),
      question: bi("Assess network, dots/globules, streaks and their distribution. Does small size resolve uncertainty?", "Ağı, noktaları/globülleri, çizgileri ve dağılımlarını değerlendirin. Küçük boyut belirsizliği gideriyor mu?"),
      source: "https://doi.org/10.5021/ad.2021.33.5.477", doi: "10.5021/ad.2021.33.5.477",
      figure: bi("Figure 1 A–B, clinical and dermoscopic views; C–F, histology", "Şekil 1 A–B, klinik ve dermoskopik görüntüler; C–F, histoloji"),
      citation: "Kiyohara & Tanimura. Ann Dermatol. 2021;33(5):477–478.",
      license: "CC BY-NC 4.0", licenseUrl: "https://creativecommons.org/licenses/by-nc/4.0/",
      accessNote: bi("Source images open externally; captions may reveal the diagnosis. Internet required.", "Kaynak görselleri dışarıda açılır; açıklamalar tanıyı gösterebilir. İnternet gerekir."),
      observations: bi("The source describes an atypical network, irregular dots/globules, streaks and homogeneous areas.", "Kaynak; atipik ağ, düzensiz noktalar/globüller, çizgiler ve homojen alanlar tanımlıyor."),
      diagnosis: bi("Early melanoma in situ", "Erken Melanoma In Situ"),
      evidence: bi("Excision histology and melanocytic immunostains established melanoma in situ.", "Eksizyon histolojisi ve melanositik immünboyalar melanoma in situ tanısını doğrulamış."),
      lesson: bi("Small size does not establish benignity. Assess the arrangement of structures rather than diameter alone.", "Küçük boyut benignliği kanıtlamaz. Yalnız çapa değil yapıların düzenine bakın."),
      images: []
    },
    {
      id: "study-20261202-05", mode: "local_images", reviewStatus: "clinician review required", clinicalReview: null,
      title: bi("A persistent scaly pink plaque", "Kalıcı Skuamlı Pembe Plak"),
      context: bi("Man, 70; slowly enlarging, asymptomatic pretibial plaque for nine months.", "70 yaşında erkek; dokuz aydır yavaş büyüyen, asemptomatik pretibial plak."),
      question: bi("Describe colors, surface material and organization before interpreting the lesion. What cannot be assessed at this resolution?", "Yorumlamadan önce renkleri, yüzey materyalini ve düzeni tarif edin. Bu çözünürlükte neler değerlendirilemiyor?"),
      source: "https://pmc.ncbi.nlm.nih.gov/articles/PMC6166163/", doi: "10.23750/abm.v88i4.5699",
      figure: bi("Figures 1–3, clinical, dermoscopy and histology of the same reported lesion", "Şekil 1–3, bildirilen aynı lezyonun kliniği, dermoskopisi ve histolojisi"),
      citation: "Sisti et al. Acta Biomed. 2017;88(4):496–498.",
      license: "CC BY 4.0", licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
      accessNote: bi("Original source resolution is limited; fine vessels cannot be assessed reliably.", "Özgün kaynak çözünürlüğü sınırlı; ince damarlar güvenilir değerlendirilemiyor."),
      observations: bi("Pink areas and uneven white/brown surface material form a disorganized pattern.", "Pembe alanlar ve düzensiz beyaz/kahverengi yüzey materyali dağınık bir patern oluşturuyor."),
      diagnosis: bi("Amelanotic melanoma in situ with a lichenoid reaction", "Likenoid Reaksiyonlu Amelanotik Melanoma In Situ"),
      evidence: bi("Excision histology with melanocytic immunostains established melanoma in situ beneath a lichenoid reaction.", "Eksizyon histolojisi ve melanositik immünboyalar likenoid reaksiyon altında melanoma in situ tanısını doğrulamış."),
      lesson: bi("Inflammatory appearance can mask a tumor. The source diagnosis depends on tissue, not on specific dermoscopic clues here.", "İnflamatuvar görünüm tümörü maskeleyebilir. Burada kaynak tanısı özgül dermoskopik ipuçlarına değil dokuya dayanıyor."),
      images: [
        { type: "clinical", src: "assets/media/cases/batch-20261202/05-clinical.jpg", width: 475, height: 264, sha256: "3ba7860de494c2622d8bf5715989310fea113f878ae9aca08accf13ce8ed0064", originalUrl: "https://cdn.ncbi.nlm.nih.gov/pmc/blobs/b7c9/6166163/bf613231ed94/ACTA-88-496-g001.jpg", alt: bi("A localized pink-brown scaly area on the lower leg", "Alt bacakta sınırlı pembe-kahverengi skuamlı alan") },
        { type: "dermoscopy", src: "assets/media/cases/batch-20261202/05-dermoscopy.jpg", width: 472, height: 262, sha256: "c96b5c700a061c69be6bc73a05d239e5cb61f2a271c80183588c821bc9faee30", originalUrl: "https://cdn.ncbi.nlm.nih.gov/pmc/blobs/b7c9/6166163/55cb30e74fc8/ACTA-88-496-g002.jpg", alt: bi("Pink regions with irregular pale and brown adherent surface material", "Düzensiz açık renkli ve kahverengi yapışık yüzey materyali içeren pembe bölgeler") },
        { type: "histopathology", src: "assets/media/cases/batch-20261202/05-histopathology.jpg", width: 467, height: 468, sha256: "cf29326aa63a0137a0319b466a9e90f0e0e9810208816e9563d63a2c122f4b3e", originalUrl: "https://cdn.ncbi.nlm.nih.gov/pmc/blobs/b7c9/6166163/368ef76fe257/ACTA-88-496-g003.jpg", alt: bi("Four published tissue panels with H&E and immunostains", "H&E ve immünboyaları içeren dört yayımlanmış doku paneli") }
      ],
      creator: "Andrea Sisti, Amgiad Fallaha, Juri Tassinari, Giuseppe Nisi, Luca Grimaldi, Klaus Eisendle",
      modificationStatus: "unmodified",
      accessDate: "2026-12-02", metadataCheckedAt: "2026-12-02",
      sourceVerificationStatus: "verified",
      verificationMethod: "AI source re-check delegated by project owner; not human verification or clinical review",
      verificationEvidence: "PMC article explicitly states CC BY 4.0. Figures 1–3 link the clinical, dermoscopic and tissue views to the same case; downloaded JPEG bytes preserved and pixels inspected. No third-party credit exception found.",
      patientIdentifiable: false,
      consentBasis: "Published anonymized, lesion-focused lower-leg and tissue figures in the CC BY 4.0 case report. No separate explicit written-consent statement was located; do not claim one was checked."
    }
  ]);
})();
