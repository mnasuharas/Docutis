/* Supplementary teaching map for the ten pilot cases of guided-data.js.
   It stores ids and teaching limits only. Findings, teaching points and differentials stay in the case records
   and are read at run time. No diagnosis is written here. Educational draft. Clinician review required. */
(function (root) {
  "use strict";
  const KB = root.DOCUTIS_DERMO_KB;
  const t = (en, tr, de) => Object.freeze({ en, tr, de });

  const NOT_ASSESSABLE = Object.freeze({
    light_mode: t("The record does not state whether polarised light was used.", "Kayıtta polarize ışık kullanılıp kullanılmadığı belirtilmemiştir.", "Der Fall gibt nicht an, ob polarisiertes Licht verwendet wurde."),
    change: t("Change over time cannot be read from one frame.", "Zaman içindeki değişim tek görüntüden okunamaz.", "Veränderungen im Verlauf sind aus einem Bild nicht ablesbar."),
    palpation: t("Firmness and elevation cannot be felt in an image.", "Sertlik ve kabarıklık görüntüde elle değerlendirilemez.", "Konsistenz und Erhabenheit lassen sich im Bild nicht tasten."),
    other_nails: t("The other nails are not shown.", "Diğer tırnaklar gösterilmemiştir.", "Die übrigen Nägel sind nicht abgebildet."),
    under_blood: t("Structures beneath blood cannot be seen.", "Kanın altındaki yapılar görülemez.", "Strukturen unter dem Blut sind nicht sichtbar."),
    beyond_frame: t("Parts of the lesion outside the frame cannot be judged.", "Çerçeve dışında kalan bölümler değerlendirilemez.", "Anteile außerhalb des Bildes sind nicht beurteilbar.")
  });
  const MISSING = Object.freeze({
    spatial: t("No clinician-reviewed region exists for this image.", "Bu görüntü için hekimce onaylanmış bölge yoktur.", "Für dieses Bild gibt es keine ärztlich geprüfte Region."),
    histology: t("The source gives no histopathology for this lesion.", "Kaynak bu lezyon için histopatoloji bildirmemiştir.", "Die Quelle nennt für diese Läsion keine Histopathologie."),
    clinical_photo: t("The case has no clinical photograph.", "Vakada klinik fotoğraf yoktur.", "Zum Fall gehört kein klinisches Foto."),
    unlinked_dots: t("A few dots are described but not linked to a pattern, so they are not scored.", "Birkaç nokta tanımlanmış ama paterne bağlanmamıştır; bu nedenle puanlanmaz.", "Einige Punkte sind beschrieben, aber keinem Muster zugeordnet und werden daher nicht gewertet."),
    unlinked_globules: t("Red border globules are described but have no pattern link.", "Kenardaki kırmızı globüller tanımlanmış ama patern bağlantısı yoktur.", "Rote Randglobuli sind beschrieben, aber ohne Musterverknüpfung."),
    unlinked_asymmetry: t("One-sided pigment is described but not linked to a pattern.", "Tek taraflı pigment tanımlanmış ama paterne bağlanmamıştır.", "Einseitiges Pigment ist beschrieben, aber keinem Muster zugeordnet."),
    unlinked_white: t("White areas are mentioned in the note but are not linked as separate findings.", "Beyaz alanlar notta geçer ama ayrı bulgu olarak bağlanmamıştır.", "Weiße Areale stehen in der Notiz, sind aber nicht als eigene Befunde verknüpft."),
    regularity: t("The line pattern is linked in general form. Its regularity stands only in the case note.", "Çizgi paterni genel biçimiyle bağlıdır. Düzenliliği yalnızca vaka notunda yazar.", "Das Linienmuster ist allgemein verknüpft. Seine Regelmäßigkeit steht nur in der Fallnotiz.")
  });
  const REVIEW = Object.freeze({
    findings: t("Confirm each linked structure on the exact dermoscopic image.", "Bağlı her yapıyı ilgili dermatoskopik görüntü üzerinde doğrula.", "Jede verknüpfte Struktur auf genau diesem Bild bestätigen."),
    probable: t("Decide whether the structure recorded as probable can be used for scoring.", "Olası olarak kaydedilen yapının puanlamada kullanılıp kullanılamayacağına karar ver.", "Entscheiden, ob die als wahrscheinlich geführte Struktur gewertet werden darf."),
    source_strength: t("Judge whether the source confirms the diagnosis strongly enough for teaching.", "Kaynağın tanıyı eğitim için yeterince güçlü doğrulayıp doğrulamadığını değerlendir.", "Beurteilen, ob die Quelle die Diagnose für die Lehre ausreichend belegt."),
    age_context: t("Check that the age context is shown before nail criteria are applied.", "Tırnak ölçütleri uygulanmadan önce yaş bilgisinin gösterildiğini denetle.", "Prüfen, ob der Altersbezug vor der Anwendung der Nagelkriterien gezeigt wird."),
    pair_overlap: t("Two pilot cases share a similar network. Confirm that both are shown as an honest limit of dermoscopy.", "İki pilot vakada benzer ağ vardır. İkisinin de dermatoskopinin sınırı olarak sunulduğunu doğrula.", "Zwei Pilotfälle zeigen ein ähnliches Netz. Bestätigen, dass beide als ehrliche Grenze der Dermatoskopie gezeigt werden."),
    translation: t("Review the Turkish and German wording.", "Türkçe ve Almanca metinleri incele.", "Türkische und deutsche Formulierungen prüfen.")
  });

  const M = (caseId, pathway, d) => Object.freeze({
    caseId, pathway, mainQuestions: Object.freeze(d.questions),
    comparisons: Object.freeze(d.compare.map(Object.freeze)), teachingPointIds: Object.freeze(d.points),
    notAssessable: Object.freeze(d.blind), missingEvidence: Object.freeze(d.missing), clinicianReview: Object.freeze(["findings", ...d.review, "translation"]),
    limitation: d.limit, reviewStatus: KB.reviewStatus
  });
  const cases = Object.freeze([
    M("case-g25-01", "general_pigmented", {
      questions: ["symmetry-structure", "elements", "lines-kind", "distribution"], compare: [["typical-pigment-network", "atypical-pigment-network"]],
      points: ["tp-g25-01a", "tp-g25-01b"], blind: ["light_mode", "change", "palpation"], missing: ["spatial", "unlinked_dots"], review: ["pair_overlap"],
      limit: t("Another pilot case shows a very similar network with a different histological result. The network alone does not decide.", "Başka bir pilot vakada çok benzer ağ, farklı histolojik sonuçla görülür. Ağ tek başına belirleyici değildir.", "Ein anderer Pilotfall zeigt ein sehr ähnliches Netz mit anderem histologischem Ergebnis. Das Netz allein entscheidet nicht.")
    }),
    M("case-g26-04", "acral", {
      questions: ["pigment", "acral-pores", "acral-lines", "acral-areas"], compare: [["milky-red-areas", "hemorrhagic-structureless-area"], ["parallel-ridge-pattern", "parallel-furrow-pattern"]],
      points: ["tp-g26-04a", "tp-g26-04b"], blind: ["light_mode", "change", "under_blood"], missing: ["spatial", "histology"], review: ["source_strength"],
      limit: t("The source relies on follow-up, not on tissue. A colour that fits blood does not clear the skin below.", "Kaynak dokuya değil izleme dayanır. Kana uyan renk, altındaki deriyi aklamaz.", "Die Quelle stützt sich auf Verlauf statt Gewebe. Eine Blutfarbe entlastet die Haut darunter nicht.")
    }),
    M("case-g27-05", "nail", {
      questions: ["nail-lines", "nail-blood", "nail-regularity", "nail-surroundings"], compare: [["regular-nail-lines", "irregular-nail-lines"]],
      points: ["tp-g27-05a", "tp-g27-05b"], blind: ["light_mode", "change", "other_nails", "beyond_frame"], missing: ["spatial", "regularity"], review: ["age_context"],
      limit: t("Regular lines are no guarantee, and part of the field is out of focus.", "Düzenli çizgiler güvence değildir ve alanın bir bölümü net değildir.", "Regelmäßige Linien sind keine Garantie, und ein Teil des Feldes ist unscharf.")
    }),
    M("case-g25-05", "facial_pigmented", {
      questions: ["symmetry-colour", "colours", "facial-follicles", "facial-other"], compare: [["asymmetric-follicular-openings", "perifollicular-gray-dots"], ["facial-pseudonetwork", "typical-pigment-network"]],
      points: ["tp-g25-05a", "tp-g25-05b"], blind: ["light_mode", "change"], missing: ["spatial", "unlinked_asymmetry"], review: ["probable", "source_strength"],
      limit: t("The most informative structure is recorded as probable only. The clearly visible one is a normal feature of facial skin.", "En bilgi verici yapı yalnızca olası olarak kayıtlıdır. Belirgin olan ise yüz derisinin olağan özelliğidir.", "Die aussagekräftigste Struktur ist nur als wahrscheinlich vermerkt. Die klar sichtbare ist ein normales Merkmal der Gesichtshaut.")
    }),
    M("case-m20261224-06", "general_pigmented", {
      questions: ["pigment", "colours", "elements", "vessels-general"], compare: [["arborizing-vessels", "linear-irregular-vessels"], ["shiny-white-streaks", "shiny-white-blotches-strands"]],
      points: ["tp-m20261224-06-a", "tp-m20261224-06-b", "tp-m20261224-06-c"], blind: ["light_mode", "change", "palpation", "beyond_frame"], missing: ["spatial", "clinical_photo", "unlinked_white"], review: [],
      limit: t("The lesion fills the frame, so symmetry and border cannot be judged fully.", "Lezyon çerçeveyi doldurduğu için simetri ve sınır tam değerlendirilemez.", "Die Läsion füllt das Bild, Symmetrie und Rand sind daher nicht vollständig beurteilbar.")
    }),
    M("case-g27-04", "acral", {
      questions: ["symmetry-structure", "acral-pores", "acral-lines", "acral-areas"], compare: [["parallel-ridge-pattern", "parallel-furrow-pattern"]],
      points: ["tp-g27-04a", "tp-g27-04b"], blind: ["light_mode", "change"], missing: ["spatial"], review: [],
      limit: t("The case shows why one familiar line pattern does not end the assessment. Printed arrows also draw the eye.", "Vaka, tanıdık tek bir çizgi paterninin değerlendirmeyi neden bitirmediğini gösterir. Basılı oklar da dikkati yönlendirir.", "Der Fall zeigt, warum ein vertrautes Linienmuster die Beurteilung nicht beendet. Aufgedruckte Pfeile lenken zusätzlich den Blick.")
    }),
    M("case-g26-06", "nail", {
      questions: ["nail-lines", "nail-regularity", "nail-surroundings"], compare: [["regular-nail-lines", "irregular-nail-lines"], ["hemorrhagic-structureless-area", "longitudinal-nail-plate-lines"]],
      points: ["tp-g26-06a", "tp-g26-06b"], blind: ["light_mode", "other_nails"], missing: ["spatial", "regularity"], review: ["age_context", "source_strength"],
      limit: t("This is a child's nail, and the biopsy predates the photographs. Adult criteria must not be transferred.", "Bu bir çocuk tırnağıdır ve biyopsi fotoğraflardan öncedir. Yetişkin ölçütleri aktarılmamalıdır.", "Es handelt sich um den Nagel eines Kindes, und die Biopsie liegt vor den Fotos. Kriterien für Erwachsene sind nicht übertragbar.")
    }),
    M("case-g25-02", "general_pigmented", {
      questions: ["artefacts", "symmetry-structure", "elements", "lines-kind"], compare: [["typical-pigment-network", "atypical-pigment-network"]],
      points: ["tp-g25-02a", "tp-g25-02b"], blind: ["light_mode", "change", "palpation"], missing: ["spatial"], review: ["pair_overlap"],
      limit: t("Air bubbles and hairs hide parts of the network. The same look occurs with a different histological result.", "Hava kabarcıkları ve kıllar ağın bir bölümünü örter. Aynı görünüm farklı histolojik sonuçla da görülür.", "Luftblasen und Haare verdecken Teile des Netzes. Dasselbe Bild kommt mit anderem histologischem Ergebnis vor.")
    }),
    M("case-g27-06", "nail", {
      questions: ["nail-lines", "nail-blood", "nail-surroundings"], compare: [["hemorrhagic-structureless-area", "longitudinal-nail-plate-lines"]],
      points: ["tp-g27-06a", "tp-g27-06b"], blind: ["light_mode", "change", "other_nails", "under_blood"], missing: ["spatial", "histology", "unlinked_globules"], review: ["source_strength"],
      limit: t("One frame cannot show whether the dark area moves outwards with nail growth.", "Tek görüntü, koyu alanın tırnak uzamasıyla dışa ilerleyip ilerlemediğini gösteremez.", "Ein einzelnes Bild zeigt nicht, ob das dunkle Areal mit dem Nagelwachstum nach außen wandert.")
    }),
    M("case-g26-07", "nail", {
      questions: ["nail-lines", "nail-blood", "nail-regularity", "nail-surroundings"], compare: [["regular-nail-lines", "irregular-nail-lines"], ["hemorrhagic-structureless-area", "longitudinal-nail-plate-lines"]],
      points: ["tp-g26-07a", "tp-g26-07b"], blind: ["light_mode", "change", "other_nails"], missing: ["spatial", "histology", "regularity"], review: ["source_strength"],
      limit: t("Colour below the free edge is recorded as uncertain and must not be taught as skin pigment.", "Serbest kenar altındaki renk belirsiz olarak kayıtlıdır ve deri pigmenti olarak öğretilmemelidir.", "Die Farbe unter dem freien Rand ist als unsicher vermerkt und darf nicht als Hautpigment gelehrt werden.")
    })
  ]);
  const byId = new Map(cases.map(row => [row.caseId, row]));
  function localise(caseId, language) {
    const row = byId.get(caseId), l = KB.languages.includes(language) ? language : "en";
    if (!row) return null;
    const label = (table, ids) => ids.map(id => ({ id, text: table[id][l] }));
    return { ...row, language: l, limitation: row.limitation[l], notAssessable: label(NOT_ASSESSABLE, row.notAssessable), missingEvidence: label(MISSING, row.missingEvidence), clinicianReview: label(REVIEW, row.clinicianReview) };
  }
  root.DOCUTIS_DERMO_PILOT = Object.freeze({ schemaVersion: 1, reviewStatus: KB.reviewStatus, cases, ids: Object.freeze(cases.map(row => row.caseId)), get: id => byId.get(id) || null, localise, NOT_ASSESSABLE, MISSING, REVIEW });
})(typeof window !== "undefined" ? window : globalThis);
