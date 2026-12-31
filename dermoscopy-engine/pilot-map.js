/* Supplementary teaching map for the ten pilot cases of guided-data.js.
   It stores ids and teaching limits only. Findings, teaching points and differentials stay in the case records
   and are read at run time. SOURCE_EVIDENCE closes gaps with explicit statements only. No diagnosis is written here. Educational draft. Clinician review required. */
(function (root) {
  "use strict";
  const KB = root.DOCUTIS_DERMO_KB;
  const t = (en, tr, de) => Object.freeze({ en, tr, de });

  const NOT_ASSESSABLE = Object.freeze({
    light_mode: t("The record does not state whether polarized light was used.", "Kayıtta polarize ışık kullanılıp kullanılmadığı belirtilmemiştir.", "Der Fall gibt nicht an, ob polarisiertes Licht verwendet wurde."),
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
    source_supplement: t("Part of the evidence comes from the publication or the record text and has no pattern link in the case file.", "Kanıtın bir bölümü yayından veya kayıt metninden gelir ve vaka dosyasında patern bağlantısı yoktur.", "Ein Teil der Belege stammt aus Publikation oder Falltext und hat in der Falldatei keine Musterverknüpfung.")
  });
  const REVIEW = Object.freeze({
    findings: t("Confirm each linked structure on the exact dermoscopic image.", "Bağlı her yapıyı ilgili dermatoskopik görüntü üzerinde doğrula.", "Jede verknüpfte Struktur auf genau diesem Bild bestätigen."),
    probable: t("Decide whether the structure recorded as probable can be used for scoring.", "Olası olarak kaydedilen yapının puanlamada kullanılıp kullanılamayacağına karar ver.", "Entscheiden, ob die als wahrscheinlich geführte Struktur gewertet werden darf."),
    source_strength: t("Judge whether the source confirms the diagnosis strongly enough for teaching.", "Kaynağın tanıyı eğitim için yeterince güçlü doğrulayıp doğrulamadığını değerlendir.", "Beurteilen, ob die Quelle die Diagnose für die Lehre ausreichend belegt."),
    age_context: t("Check that the age context is shown before nail criteria are applied.", "Tırnak ölçütleri uygulanmadan önce yaş bilgisinin gösterildiğini denetle.", "Prüfen, ob der Altersbezug vor der Anwendung der Nagelkriterien gezeigt wird."),
    pair_overlap: t("Two pilot cases share a similar network. Confirm that both are shown as an honest limit of dermoscopy.", "İki pilot vakada benzer ağ vardır. İkisinin de dermatoskopinin sınırı olarak sunulduğunu doğrula.", "Zwei Pilotfälle zeigen ein ähnliches Netz. Bestätigen, dass beide als ehrliche Grenze der Dermatoskopie gezeigt werden."),
    source_conflict: t("Source and case record differ. Decide which reading should be taught.", "Kaynak ile vaka kaydı farklıdır. Hangi yorumun öğretileceğine karar ver.", "Quelle und Fall weichen voneinander ab. Entscheiden, welche Einordnung gelehrt wird."),
    source_supplement: t("Confirm the findings that were taken from the publication or the record text.", "Yayından veya kayıt metninden alınan bulguları doğrula.", "Die aus Publikation oder Falltext übernommenen Befunde bestätigen."),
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
      points: ["tp-g25-01a", "tp-g25-01b"], blind: ["light_mode", "change", "palpation"], missing: ["spatial", "unlinked_dots", "source_supplement"], review: ["pair_overlap", "probable", "source_conflict", "source_supplement"],
      limit: t("Another pilot case shows a very similar network with a different histological result. The network alone does not decide.", "Başka bir pilot vakada çok benzer ağ, farklı histolojik sonuçla görülür. Ağ tek başına belirleyici değildir.", "Ein anderer Pilotfall zeigt ein sehr ähnliches Netz mit anderem histologischem Ergebnis. Das Netz allein entscheidet nicht.")
    }),
    M("case-g26-04", "acral", {
      questions: ["pigment", "acral-pores", "acral-lines", "acral-areas"], compare: [["milky-red-areas", "hemorrhagic-structureless-area"], ["parallel-ridge-pattern", "parallel-furrow-pattern"]],
      points: ["tp-g26-04a", "tp-g26-04b"], blind: ["change", "under_blood"], missing: ["spatial", "histology", "source_supplement"], review: ["source_strength", "source_supplement"],
      limit: t("The source relies on follow-up, not on tissue. A color that fits blood does not clear the skin below.", "Kaynak dokuya değil izleme dayanır. Kana uyan renk, altındaki deriyi aklamaz.", "Die Quelle stützt sich auf Verlauf statt Gewebe. Eine Blutfarbe entlastet die Haut darunter nicht.")
    }),
    M("case-g27-05", "nail", {
      questions: ["nail-lines", "nail-blood", "nail-regularity", "nail-surroundings"], compare: [["regular-nail-lines", "irregular-nail-lines"]],
      points: ["tp-g27-05a", "tp-g27-05b"], blind: ["light_mode", "change", "other_nails", "beyond_frame"], missing: ["spatial", "source_supplement"], review: ["age_context", "source_supplement"],
      limit: t("Regular lines are no guarantee, and part of the field is out of focus.", "Düzenli çizgiler güvence değildir ve alanın bir bölümü net değildir.", "Regelmäßige Linien sind keine Garantie, und ein Teil des Feldes ist unscharf.")
    }),
    M("case-g25-05", "facial_pigmented", {
      questions: ["symmetry-colour", "colours", "facial-follicles", "facial-other"], compare: [["asymmetric-follicular-openings", "perifollicular-gray-dots"], ["facial-pseudonetwork", "typical-pigment-network"]],
      points: ["tp-g25-05a", "tp-g25-05b"], blind: ["change"], missing: ["spatial", "unlinked_asymmetry", "source_supplement"], review: ["probable", "source_strength", "source_conflict", "source_supplement"],
      limit: t("The most informative structure is recorded as probable only. The clearly visible one is a normal feature of facial skin.", "En bilgi verici yapı yalnızca olası olarak kayıtlıdır. Belirgin olan ise yüz derisinin olağan özelliğidir.", "Die aussagekräftigste Struktur ist nur als wahrscheinlich vermerkt. Die klar sichtbare ist ein normales Merkmal der Gesichtshaut.")
    }),
    M("case-m20261224-06", "general_pigmented", {
      questions: ["pigment", "colours", "elements", "vessels-general"], compare: [["arborizing-vessels", "linear-irregular-vessels"], ["shiny-white-streaks", "shiny-white-blotches-strands"]],
      points: ["tp-m20261224-06-a", "tp-m20261224-06-b", "tp-m20261224-06-c"], blind: ["light_mode", "change", "palpation", "beyond_frame"], missing: ["spatial", "clinical_photo", "unlinked_white", "source_supplement"], review: ["source_supplement"],
      limit: t("The lesion fills the frame, so symmetry and border cannot be judged fully.", "Lezyon çerçeveyi doldurduğu için simetri ve sınır tam değerlendirilemez.", "Die Läsion füllt das Bild, Symmetrie und Rand sind daher nicht vollständig beurteilbar.")
    }),
    M("case-g27-04", "acral", {
      questions: ["symmetry-structure", "acral-pores", "acral-lines", "acral-areas"], compare: [["parallel-ridge-pattern", "parallel-furrow-pattern"]],
      points: ["tp-g27-04a", "tp-g27-04b"], blind: ["change", "beyond_frame"], missing: ["spatial", "source_supplement"], review: ["source_supplement"],
      limit: t("The case shows why one familiar line pattern does not end the assessment. Printed arrows also draw the eye.", "Vaka, tanıdık tek bir çizgi paterninin değerlendirmeyi neden bitirmediğini gösterir. Basılı oklar da dikkati yönlendirir.", "Der Fall zeigt, warum ein vertrautes Linienmuster die Beurteilung nicht beendet. Aufgedruckte Pfeile lenken zusätzlich den Blick.")
    }),
    M("case-g26-06", "nail", {
      questions: ["nail-lines", "nail-regularity", "nail-surroundings"], compare: [["regular-nail-lines", "irregular-nail-lines"], ["hemorrhagic-structureless-area", "longitudinal-nail-plate-lines"]],
      points: ["tp-g26-06a", "tp-g26-06b"], blind: ["light_mode", "other_nails"], missing: ["spatial", "source_supplement"], review: ["age_context", "source_strength", "source_supplement"],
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
      points: ["tp-g26-07a", "tp-g26-07b"], blind: ["light_mode", "change", "other_nails"], missing: ["spatial", "histology", "source_supplement"], review: ["source_strength", "source_conflict", "source_supplement"],
      limit: t("Color below the free edge is recorded as uncertain and must not be taught as skin pigment.", "Serbest kenar altındaki renk belirsiz olarak kayıtlıdır ve deri pigmenti olarak öğretilmemelidir.", "Die Farbe unter dem freien Rand ist als unsicher vermerkt und darf nicht als Hautpigment gelehrt werden.")
    })
  ]);
  /* Statements about one exact image that the original publication or the record text makes, but that have no pattern
     link in the case file. Read on 2026-12-28. Publications are paraphrased; record text is checked at run time.
     Rules: same lesion, same frame, explicit wording. Silence is never entered as absence. Where source and record
     disagree, the more cautious status is used and "conflict" is set. This is no clinician review.
     context: why a structure cannot be judged in this frame. It is no finding. */
  const pub = (doi, pmcid, locator, states) => Object.freeze({ doi, pmcid, locator, states });
  const text = (path, quote) => Object.freeze({ path, quote });
  const F = (id, structureId, status, d) => Object.freeze({ id, structureId, status, ...d });
  const G = (structureId, relation, d) => Object.freeze({ structureId, relation, ...d });
  const set = (imageId, imageSrc, reconciledWith, statements, context = []) => Object.freeze({
    imageId, imageSrc, reconciledWith: Object.freeze(reconciledWith), statements: Object.freeze(statements), context: Object.freeze(context)
  });
  const IMG = "assets/media/cases/";
  const noNetVessel = text("differentials.0.contradictingFeatures.1", "No blue-white or vessel structure is visible.");
  const noLines = text("patterns.pat-g26-04-ridge.specificityNote", "No bands or lines of any kind are visible.");
  const noBlotch = text("differentials.1.contradictingFeatures.0", "No brown lines, blotch, or irregular pigmentation is visible.");
  const SOURCE_EVIDENCE = Object.freeze({
    "case-g25-01": set("img-g25-01b", IMG + "case-33-dermoscopy.jpg", ["pat-g25-01-network", "pat-g25-01-dots"], [
      // The caption is explicit, but the record saw only a few small dots. Hence probable.
      F("src-g25-01-1", "irregular-globules", "probable", { conflict: true, publication: pub("10.3390/cancers18142183", "PMC13406897", "Figure 2 caption, Case 1, panel B", "Names irregular globules together with the network.") }),
      F("src-g25-01-2", "blue-white-veil", "absent_in_frame", { recordText: noNetVessel }),
      ...["dotted-vessels", "glomerular-vessels", "comma-vessels", "hairpin-vessels", "arborizing-vessels", "telangiectasia", "linear-irregular-vessels", "corkscrew-vessels", "crown-vessels", "polymorphous-vessels"].map((id, i) => F("src-g25-01-v" + (i + 1), id, "absent_in_frame", { recordText: noNetVessel })),
      F("src-g25-01-3", "moth-eaten-border", "absent_in_frame", { recordText: text("differentials.2.contradictingFeatures.0", "not an even brown area with a moth-eaten edge") })
    ]),
    "case-g26-04": set("img-g26-04b", IMG + "case-42-dermoscopy.jpg", ["pat-g26-04-blood", "pat-g26-04-ridge"], [
      F("src-g26-04-1", "fibrillar-pattern", "absent_in_frame", { recordText: noLines, publication: pub("10.7759/cureus.109272", "PMC13282028", "Case presentation, dermoscopy paragraph; Figure 1B", "Lists the fibrillar pattern among the features that were absent.") }),
      F("src-g26-04-2", "parallel-furrow-pattern", "absent_in_frame", { recordText: noLines }),
      F("src-g26-04-3", "lattice-like-pattern", "absent_in_frame", { recordText: noLines }),
      F("src-g26-04-4", "irregular-acral-pigmentation", "absent_in_frame", { recordText: noBlotch }),
      F("src-g26-04-5", "irregular-blotch", "absent_in_frame", { recordText: noBlotch })
    ]),
    "case-g27-05": set("img-g27-05b", IMG + "case-50-dermoscopy.jpg", ["pat-g27-05-lines", "pat-g27-05-plate"], [
      F("src-g27-05-1", "regular-nail-lines", "present", { recordText: text("patterns.pat-g27-05-lines.specificityNote", "similar colour and thickness, evenly spaced and parallel"), publication: pub("10.3390/dermatopathology9030035", "PMC9397077", "Figure 2 caption, panel B", "Describes a regular line on dermoscopy.") }),
      F("src-g27-05-2", "hemorrhagic-structureless-area", "absent_in_frame", { recordText: text("differentials.3.contradictingFeatures.0", "not red-black spots or a rounded blot") })
    ], [
      G("micro-hutchinson-sign", "frame_limited", { recordText: text("observations.obs-g27-05b.text", "The periphery of the field is out of focus.") })
    ]),
    "case-g25-05": set("img-g25-05b", IMG + "case-37-dermoscopy.jpg", ["pat-g25-05-gray", "pat-g25-05-pseudo"], [
      F("src-g25-05-1", "rhomboidal-structures", "uncertain", { conflict: true, recordText: text("interpretations.int-g25-05b.text", "Rhomboidal structures are not clear and were not named."), publication: pub("10.3390/diagnostics14222571", "PMC11593280", "Figure 1 caption, panel f", "Describes polygonal structures that involve the follicular openings, without the term rhomboidal.") }),
      F("src-g25-05-2", "surface-scale", "uncertain", { recordText: text("differentials.2.contradictingFeatures.0", "No scale is clear on the dermoscopic frame.") })
    ]),
    "case-m20261224-06": set("img-m20261224-06-dermoscopy", IMG + "batch-20261224-early/06-dermoscopy.jpg", ["pat-m20261224-06-vessels"], [
      // Shiny white areas are described, but the term needs polarised light and the light mode is unknown.
      F("src-m20261224-06-1", "shiny-white-blotches-strands", "uncertain", { recordText: text("observations.obs-m20261224-06-2.text", "shiny white areas") })
    ]),
    "case-g27-04": set("img-g27-04b", IMG + "case-49-dermoscopy.jpg", ["pat-g27-04-furrow", "pat-g27-04-ridge", "pat-g27-04-blotch"], [
      F("src-g27-04-1", "lattice-like-pattern", "present", { publication: pub("10.1016/j.jdcr.2024.09.025", "PMC11626072", "Dermoscopic appearance; Figure 2 caption, panel A, red arrow", "Locates a focal lattice-like pattern in the upper part of panel A.") })
    ], [
      G("fibrillar-pattern", "other_frame", { publication: pub("10.1016/j.jdcr.2024.09.025", "PMC11626072", "Figure 2 caption, panel B, yellow arrow", "Locates the focal fibrillar pattern in panel B, which Docutis does not store.") })
    ]),
    "case-g26-06": set("img-g26-06b", IMG + "case-44-dermoscopy.jpg", ["pat-g26-06-lines", "pat-g26-06-plate"], [
      F("src-g26-06-1", "irregular-nail-lines", "present", { recordText: text("patterns.pat-g26-06-lines.specificityNote", "differ clearly in darkness and thickness"), publication: pub("10.1016/j.abd.2021.02.012", "PMC9263629", "Case 3; Figure 3 caption, panel B", "Reports lines irregular in color and thickness that are no longer parallel.") }),
      F("src-g26-06-2", "hemorrhagic-structureless-area", "absent_in_frame", { recordText: text("differentials.2.contradictingFeatures.0", "not red to black spots") }),
      F("src-g26-06-3", "micro-hutchinson-sign", "uncertain", { recordText: text("interpretations.int-g26-06b.text", "Grey shading at the cuticle is not claimed as a Hutchinson sign."), publication: pub("10.1016/j.abd.2021.02.012", "PMC9263629", "Case 3", "Reports a pseudo-Hutchinson sign, that is matrix pigment seen through the cuticle.") })
    ]),
    "case-g27-06": set("img-g27-06b", IMG + "case-51-dermoscopy.jpg", ["pat-g27-06-blood", "pat-g27-06-lines", "pat-g27-06-edge"], [], [
      G("nail-plate-destruction", "clinical_only", { recordText: text("patterns.pat-g27-06-edge.specificityNote", "on the clinical frame only") })
    ]),
    "case-g26-07": set("img-g26-07b", IMG + "case-45-dermoscopy.jpg", ["pat-g26-07-lines", "pat-g26-07-plate", "pat-g26-07-hypo"], [
      F("src-g26-07-1", "irregular-nail-lines", "present", { recordText: text("patterns.pat-g26-07-lines.specificityNote", "differ clearly in width and colour"), publication: pub("10.3390/jcm10030478", "PMC7866093", "Figure 1 caption, panel b", "Describes heterogeneous, irregular longitudinal bands on onychoscopy.") }),
      F("src-g26-07-2", "micro-hutchinson-sign", "uncertain", { conflict: true, recordText: text("patterns.pat-g26-07-hypo.specificityNote", "not clear enough to call periungual pigment"), publication: pub("10.3390/jcm10030478", "PMC7866093", "Figure 1 caption, panel b", "States that pigment reaches the hyponychium and calls this a Hutchinson sign.") }),
      // "Most of the colour" leaves room for a small part, so this is no explicit absence.
      F("src-g26-07-3", "hemorrhagic-structureless-area", "uncertain", { recordText: text("differentials.1.contradictingFeatures.0", "Most of the colour is brown and banded lengthwise, not red to black spots.") })
    ])
  });
  const byId = new Map(cases.map(row => [row.caseId, row]));
  function localise(caseId, language) {
    const row = byId.get(caseId), l = KB.languages.includes(language) ? language : "en";
    if (!row) return null;
    const label = (table, ids) => ids.map(id => ({ id, text: table[id][l] }));
    return { ...row, language: l, limitation: row.limitation[l], notAssessable: label(NOT_ASSESSABLE, row.notAssessable), missingEvidence: label(MISSING, row.missingEvidence), clinicianReview: label(REVIEW, row.clinicianReview) };
  }
  root.DOCUTIS_DERMO_PILOT = Object.freeze({ schemaVersion: 1, reviewStatus: KB.reviewStatus, cases, SOURCE_EVIDENCE, ids: Object.freeze(cases.map(row => row.caseId)), get: id => byId.get(id) || null, localise, NOT_ASSESSABLE, MISSING, REVIEW });
})(typeof window !== "undefined" ? window : globalThis);
