import { a, adj, d, ddx, e, i, q, scene, st, t, visit } from './format.mjs'

const sources = "post: pp 604–616, diagnosis and treatment | hc: 4.1–4.4 | id: II–III, recommendations 3–4, recurrent abscess 1–4"
const explain = ({ de, tr, en }) => st('interpretation', sources, de, tr, en)
const combine = (...rows) => Object.fromEntries(['de', 'tr', 'en'].map(lang => [lang, rows.map(row => row[lang]).join(' · ')]))

// First matching condition governs both the return scene and its decision.
const complication = { picked: ['d02.a03'] }
const omission = { any: [{ not: { asked: ['q03'] } }, { picked: ['d04.a02'] }] }
const nextCare = [
    explain(t("Material sichern, nach Abheilung abklären.", "Malzemeyi saklayıp iyileşince inceleyin.", "Retain product details for testing after recovery.")),
    explain(t("Konkretes Produkt benennen und ersetzen.", "Ürünü tanımlayıp değiştirin.", "Identify and replace specific product.")),
    explain(t("Tiefe und Verschlussoptionen prüfen.", "Derinlik ve kapama seçeneğini inceleyin.", "Assess depth and closure options."))
  ]

export default visit({
  id: "sim-948", skill: "safety", level: "resident",
  patient: { who: t("Rentner, 69", "Emekli, erkek, 69", "Retired man, 69"), visit: t("Rötung um Naht", "Dikiş çevresi kırmızı", "Redness around sutures") },
  opening: t("Meine Tochter hat den roten Rand fotografiert. Brauche ich jetzt Antibiotika?", "Kızım kırmızı kenarı çekti. Şimdi antibiyotik mi gerek?", "My daughter photographed the red border. Do I need antibiotics now?"),
  history: [
    q("q01", "previous", "useful", t("Welche Operation?", "Hangi ameliyat?", "What operation?"),
      t("Vor 6 Tagen Zyste am Rücken entfernt, Einzelknopfnähte.", "6 gün önce sırttan kist alındı, tek tek dikiş.", "Back cyst excised 6 days ago, interrupted stitches."), "positive", t("Zystenexzision Rücken vor 6 Tagen mit Einzelknopfnähten", "6 gün önce sırttan kist alındı, tek tek dikiş.", "Back cyst excised 6 days ago, interrupted stitches.")),
    q("q02", "onset", "useful", t("Wann wurde es rot?", "Ne zaman kızardı?", "When did it turn red?"),
      t("Am zweiten Tag nach Verbandwechsel.", "Pansuman değişiminden sonraki ikinci gün.", "Second day after dressing change."), "positive", t("Rötung am zweiten Tag nach Wechsel", "Pansuman değişiminden sonraki ikinci gün.", "Second day after dressing change.")),
    q("q03", "environment", "key", t("Was klebt dort?", "Oraya ne yapıştırıldı?", "Which adhesive?"),
      t("Seit Samstag neues wasserfestes Pflaster.", "Cumartesiden beri yeni su geçirmez bant.", "New waterproof dressing since Saturday."), "positive", t("Neues wasserfestes Pflaster seit Samstag", "Cumartesiden beri yeni su geçirmez bant.", "New waterproof dressing since Saturday."), { why: explain(t("Form und Zeitpunkt mit Kleberand vergleichen.", "Şekil ve zamanı bantla karşılaştırın.", "Match shape and onset to adhesive border.")) }),
    q("q04", "allergy", "useful", t("Früher Pflasterprobleme?", "Eskiden bant sorunu?", "Previous dressing problems?"),
      t("Nach dem Langzeit-EKG rote Quadrate.", "Holter sonrası kırmızı kareler.", "Red squares after Holter monitoring."), "positive", t("Früher quadratische Rötung nach Langzeit-EKG", "Holter sonrası kırmızı kareler.", "Red squares after Holter monitoring."), { after: { asked: ["q03"] } }),
    q("q05", "symptoms", "useful", t("Was dominiert?", "Baskın belirti?", "Dominant symptom?"),
      t("Jucken 8/10, Schmerz nur 1/10.", "Kaşıntı 8/10, ağrı sadece 1/10.", "Itch 8/10, pain only 1/10."), "positive", t("Juckreiz 8/10, Schmerz 1/10", "Kaşıntı 8/10, ağrı sadece 1/10.", "Itch 8/10, pain only 1/10.")),
    q("q06", "symptoms", "safety", t("Fieber oder zunehmender Wundschmerz?", "Ateş veya artan yara ağrısı?", "Fever or increasing wound pain?"),
      t("Nein, fühle mich fit.", "Hayır, iyiyim.", "No, feeling well."), "negative", t("Afebril, kein zunehmender Wundschmerz", "Hayır, iyiyim.", "No, feeling well."), { why: explain(t("Zunehmender Schmerz wäre ein Warnsignal.", "Artan ağrı alarmdır.", "Increasing pain would be a red flag.")) }),
    q("q07", "complaint", "useful", t("Flüssigkeit?", "Sıvı?", "Fluid?"),
      t("Am Rand klar, Mitte trocken.", "Kenarda berrak, orta kuru.", "Clear at edge, dry centre."), "positive", t("Klares Randsekret, Mitte trocken", "Kenarda berrak, orta kuru.", "Clear at edge, dry centre.")),
    q("q08", "medication", "useful", t("Wundsalben oder Antiseptika zu Hause?", "Evde merhem veya antiseptik?", "Home ointments or antiseptics?"),
      t("Nur das Pflaster gewechselt.", "Yalnız bandı değiştirdik.", "Only changed dressing."), "negative", t("Keine weiteren Lokalprodukte", "Yalnız bandı değiştirdik.", "Only changed dressing.")),
    q("q09", "comorbid", "useful", t("Zucker oder Immundämpfung?", "Diyabet veya immün baskı?", "Diabetes or immunosuppression?"),
      t("Beides nicht bekannt.", "Bilinen ikisi de yok.", "Neither known."), "negative", t("Kein Diabetes oder Immunsuppression bekannt", "Bilinen ikisi de yok.", "Neither known.")),
    q("q10", "contacts", "useful", t("Wer sieht die Wunde?", "Yaraya kim bakıyor?", "Who checks the wound?"),
      t("Meine Tochter kommt täglich.", "Kızım her gün gelir.", "Daughter visits daily."), "positive", t("Tägliche Unterstützung durch Tochter", "Kızım her gün gelir.", "Daughter visits daily."))
  ],
  meds: [],
  exam: [
    e("e01", "useful", t("Verband abnehmen", "Örtüyü kaldır", "Remove dressing"), [
      ["shape", "positive", t("Exakt rechteckiger roter Rahmen 8 × 6 cm mit Mikrovesikeln und klarem Nässen, Zentrum ausgespart.", "Tam dikdörtgen 8 × 6 cm kırmızı çerçeve, mikrovezikül ve berrak sulanma, orta korunmuş.", "Exact 8 × 6 cm red rectangular frame with microvesicles and clear ooze, centre spared.")]
    ]),
    e("e02", "useful", t("Naht kontrollieren", "Dikişi kontrol et", "Inspect sutures"), [
      ["palpation", "negative", t("3 cm Naht adaptiert, trocken, keine Wärme, Fluktuation oder Druckdolenz.", "3 cm dikiş kapalı kuru, sıcaklık, fluktuasyon ve hassasiyet yok.", "Closed dry 3 cm incision, no warmth, fluctuation or tenderness.")]
    ]),
    e("e03", "useful", t("Ausbreitung und Temperatur", "Yayılım ve sıcaklık", "Spread and temperature"), [
      ["vitals", "positive", t("36,5 °C, kein Lymphstrang, Rötung endet an Klebegrenze.", "36,5 °C, lenfanjit yok, kızarıklık bantta bitiyor.", "36.5 °C, no streaking, erythema ends at adhesive line.")]
    ])
  ],
  tests: [
    i("i01", "now", t("Fotoabgleich", "Fotoğraf karşılaştır", "Compare photographs"), "positive", t("Vorgestern gleiche Außenkontur, heute mehr Bläschen.", "İki gün önce aynı dış hat, bugün daha fazla vezikül.", "Same outline two days ago, more vesicles now."),
      "supported", explain(t("Geometrie spricht für äußere Einwirkung.", "Geometri dış etkeni düşündürür.", "Geometry suggests external exposure."))),
    i("i02", "none", t("Abstrich trockener Naht", "Kuru dikişten sürüntü", "Swab dry incision"), "unavailable", t("Kein Wundsekret verfügbar.", "Yara salgısı yok.", "No wound exudate available."),
      "unnecessary", explain(t("Bei Eiter gezielt Material gewinnen.", "İrin varsa hedefli örnek alın.", "Sample actual pus if present.")))
  ],
  steps: [
    d("d01", "differential", 1, [1, 1], t("Wahrscheinlichste Ursache?", "En olası neden?", "Likely cause?"), [
      a("a01", "supported", t("Pflasterkontaktekzem", "Bant kontakt egzaması", "Adhesive contact dermatitis"),
        explain(t("Starker Juckreiz und Bläschen exakt im Klebefeld.", "Şiddetli kaşıntı ve veziküller tam bant alanında.", "Intense itch and vesicles precisely under adhesive."))),
      a("a02", "conditional", t("Irritative Mazeration", "İrritan maserasyon", "Irritant maceration"),
        explain(t("Okklusion kann beitragen, Allergie noch unbewiesen.", "Oklüzyon katkılı olabilir, alerji kanıtlı değil.", "Occlusion may contribute, allergy unverified."))),
      a("a03", "incomplete", t("Postoperative Wundinfektion", "Ameliyat sonrası yara enfeksiyonu", "Surgical site infection"),
        explain(t("Trockene schmerzlose Naht und ausgesparte Mitte sprechen dagegen.", "Kuru ağrısız dikiş ve sağlam orta aleyhte.", "Dry painless wound and spared centre argue against it.")))
    ]),
    d("d02", "management", 1, [1, 1], t("Verband heute?", "Bugünkü pansuman?", "Dressing today?"), [
      a("a01", "supported", t("Kleber meiden, steril locker abdecken", "Yapışkanı bırak, steril gevşek ört", "Avoid adhesive, sterile loose cover"),
        explain(t("Nicht haftende sterile Auflage mit Netz fixieren, Naht erhalten.", "Yapışmayan steril örtüyü fileyle tutun, dikişi koruyun.", "Secure sterile nonadherent pad with netting, retain sutures."))),
      a("a02", "alternative", t("Klebefreier Wechsel durch OP-Team", "Cerrahi ekiple bantsız değişim", "Adhesive-free change by surgical team"),
        explain(t("Bei schwieriger Rückenlage sinnvoll.", "Sırtta erişim zorluğunda uygun.", "Helpful for difficult back access."))),
      a("a03", "unsafe", t("Fäden zur Entlastung vorzeitig ziehen", "Drenaj için dikişleri erken al", "Remove sutures early to allow drainage"),
        explain(t("Ohne Eiterherd droht vermeidbare Dehiszenz.", "İrin yokken gereksiz ayrışma riski.", "Unnecessary dehiscence risk without collection.")))
    ]),
    d("d03", "counselling", 1, [1, 1], t("Antibiotikafrage?", "Antibiyotik kararı?", "Antibiotics?"), [
      a("a01", "supported", t("Derzeit klinische Überwachung", "Şimdilik klinik izlem", "Clinical surveillance now"),
        explain(t("Kein klinischer Hinweis auf bakterielle Ausbreitung.", "Bakteriyel yayılım bulgusu yok.", "No clinical evidence of bacterial spread."))),
      a("a02", "incomplete", t("Oral wegen Rötung beginnen", "Kızarıklık için oral başla", "Oral course for redness"),
        explain(t("Erythem allein ist unspezifisch.", "Eritem tek başına özgül değil.", "Erythema alone is nonspecific."))),
      a("a03", "conditional", t("Bei neuer Cellulitis empirisch behandeln", "Yeni selülitte ampirik tedavi", "Empirical therapy if cellulitis develops"),
        explain(t("Bei ausbreitender schmerzhafter Rötung Wunde akut untersuchen und Therapie anpassen.", "Yayılan ağrılı eritemde yarayı hızla değerlendirip tedaviyi düzenleyin.", "Promptly inspect and adapt therapy for painful spreading erythema.")))
    ]),
    d("d04", "followup", 1, [1, 1], t("Kontrolle organisieren?", "Kontrol planı?", "Review plan?"), [
      a("a01", "supported", t("Morgen Foto, spätestens übermorgen Praxis", "Yarın fotoğraf, ertesi gün muayene", "Photo tomorrow, review within two days"),
        explain(t("Bei Fieber, Schmerzanstieg oder Eiter noch am selben Tag untersuchen.", "Ateş, artan ağrı veya irinde aynı gün inceleyin.", "Same-day examination for fever, increasing pain or pus."))),
      a("a02", "incomplete", t("Erst zum geplanten Fadenzug in einer Woche", "Bir hafta sonra dikiş alımında kontrol", "Review at planned suture removal next week"),
        explain(t("Ein wechselndes Wundbild braucht frühere Kontrolle.", "Değişen yara erken kontrol ister.", "Evolving wounds need earlier review.")))
    ]),
    d("d05", "followup", 2, [1, 1], t("Wie reagieren Sie auf diesen Verlauf?", "Bu seyirde ne yaparsınız?", "How would you act on this course?"), [
      a("a01", "supported", t("Später epikutan testen", "Sonra yama testi", "Patch test later"),
        nextCare[0], { adjust: [adj(complication, "incomplete", nextCare[2]), adj(omission, "incomplete", nextCare[1])] }),
      a("a02", "incomplete", t("Verbandwechsel zeigen", "Pansumanı göster", "Demonstrate dressing change"),
        nextCare[0], { adjust: [adj(complication, "incomplete", nextCare[2]), adj(omission, "supported", nextCare[1])] }),
      a("a03", "incomplete", t("Heute chirurgisch beurteilen", "Bugün cerrahiye gönder", "Surgical review today"),
        nextCare[0], { adjust: [adj(complication, "supported", nextCare[2]), adj(omission, "incomplete", nextCare[1])] })
    ])
  ],
  followup: { delayDays: 2, when: t("Kontrolle nach 2 Tagen", "2 gün sonra kontrol", "Review after 2 days"), scenes: [
    scene("s01", complication, t("Nach Öffnung klafft die Wunde.", "Açıldıktan sonra yara ayrık.", "Wound gapes after opening."), [
      ["neutral", t("Spalt 9 mm, seröses Sekret.", "9 mm açıklık, seröz akıntı.", "9 mm gap, serous drainage.")]
    ]),
    scene("s02", omission, t("Tochter nutzte wieder dasselbe Pflaster.", "Kızı aynı bandı tekrar kullanmış.", "Daughter reused same adhesive."), [
      ["neutral", t("Neuer Bläschenrand, Naht trocken.", "Yeni vezikül sınırı, dikiş kuru.", "Fresh vesicular rim, wound dry.")]
    ]),
    scene("s03", null, t("Netzverband sitzt.", "File sabit.", "Net dressing secure."), [
      ["neutral", t("Jucken 2/10, Naht reizlos.", "Kaşıntı 2/10, dikiş sakin.", "Itch 2/10, quiet incision.")]
    ])
  ] },
  report: {
    objective: t("Kleberand von Naht unterscheiden", "Bant sınırını dikişten ayır", "Distinguish border from incision"),
    second: t("Kein klinischer Hinweis auf bakterielle Ausbreitung.", "Bakteriyel yayılım bulgusu yok.", "No clinical evidence of bacterial spread."),
    takeaway: explain(t("Die Form des Verbandes ist eine diagnostische Spur.", "Pansuman şekli tanısal ipucudur.", "Dressing shape is a diagnostic clue.")),
    summary: explain(combine(t("Rentner, 69", "Emekli, erkek, 69", "Retired man, 69"), t("Rötung um Naht", "Dikiş çevresi kırmızı", "Redness around sutures"), t("Pflasterkontaktekzem", "Bant kontakt egzaması", "Adhesive contact dermatitis"))),
    diagnosis: explain(combine(t("Pflasterkontaktekzem", "Bant kontakt egzaması", "Adhesive contact dermatitis"), t("Starker Juckreiz und Bläschen exakt im Klebefeld.", "Şiddetli kaşıntı ve veziküller tam bant alanında.", "Intense itch and vesicles precisely under adhesive."))),
    exam: explain(t("Starker Juckreiz und Bläschen exakt im Klebefeld.", "Şiddetli kaşıntı ve veziküller tam bant alanında.", "Intense itch and vesicles precisely under adhesive.")),
    medication: explain(t("Bei Bedarf Hydrocortison 0,5 % Creme einmal täglich dünn für 3 Tage nur auf intakte entzündete Umgebungshaut. Naht aussparen.", "Gerekirse %0,5 hidrokortizon krem 3 gün günde bir ince yalnız sağlam iltihaplı çevre derisine. Dikişten uzak tutun.", "If needed hydrocortisone 0.5% cream thinly daily for 3 days on intact inflamed surrounding skin only. Spare incision.")),
    differentials: [
      ddx(t("Irritative Mazeration", "İrritan maserasyon", "Irritant maceration"), explain(t("Okklusion kann beitragen, Allergie noch unbewiesen.", "Oklüzyon katkılı olabilir, alerji kanıtlı değil.", "Occlusion may contribute, allergy unverified."))),
      ddx(t("Postoperative Wundinfektion", "Ameliyat sonrası yara enfeksiyonu", "Surgical site infection"), explain(t("Trockene schmerzlose Naht und ausgesparte Mitte sprechen dagegen.", "Kuru ağrısız dikiş ve sağlam orta aleyhte.", "Dry painless wound and spared centre argue against it.")))
    ],
    safety: [explain(t("Bei Infektverdacht kein Steroid und sofortige Wundkontrolle.", "Enfeksiyon şüphesinde steroid yok, hemen yara kontrolü.", "Withhold steroid and review immediately if infection suspected."))],
    detail: [explain(t("Nicht haftende sterile Auflage mit Netz fixieren, Naht erhalten.", "Yapışmayan steril örtüyü fileyle tutun, dikişi koruyun.", "Secure sterile nonadherent pad with netting, retain sutures."))],
    followup: explain(t("Bei Fieber, Schmerzanstieg oder Eiter noch am selben Tag untersuchen.", "Ateş, artan ağrı veya irinde aynı gün inceleyin.", "Same-day examination for fever, increasing pain or pus.")),
    changes: nextCare[2],
    reconsider: nextCare[1]
  },
  gaps: [t("Testreihe nach Kleberzusammensetzung?", "Yapışkan içeriğine göre test serisi?", "Patch series based on adhesive composition?")]
})
