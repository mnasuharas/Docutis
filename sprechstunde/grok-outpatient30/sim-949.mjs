import { a, adj, d, ddx, e, i, q, scene, st, t, visit } from './format.mjs'

const sources = "ak: rec. 6.2 pp. 166–167"
const explain = ({ de, tr, en }) => st('interpretation', sources, de, tr, en)
const combine = (...rows) => Object.fromEntries(['de', 'tr', 'en'].map(lang => [lang, rows.map(row => row[lang]).join(' · ')]))

// First matching condition governs both the return scene and its decision.
const complication = { picked: ["d02.a03", "d02.a04"] }
const omission = { not: { tested: ["i01"] } }
const nextCare = [
    explain(t("Histologische Randkontrolle und risikoadaptierte Ausbreitungsdiagnostik veranlassen.", "Histolojik sınır kontrolü ve riske göre evreleme düzenleyin.", "Arrange histological margin assessment and risk-based staging.")),
    explain(t("Termin allein ersetzt keine Probe.", "Randevu örnek yerine geçmez.", "Booking alone is not sampling.")),
    explain(t("Vorliegenden invasiven Befund sofort weiterleiten, sonst dringlich beproben.", "İnvaziv sonuç varsa hemen iletin, yoksa acilen örnekleyin.", "Forward any invasive report immediately, otherwise sample urgently."))
  ]

export default visit({
  id: "sim-949", skill: "safety", level: "resident",
  patient: { who: t("Segler, 72", "Yelkenci, erkek, 72", "Male sailor, 72"), visit: t("Raue Unterlippe", "Pürtüklü alt dudak", "Rough lower lip") },
  opening: t("Ein Stückchen Kruste reißt jeden Morgen auf. Können Sie das vor dem Törn vereisen?", "Küçük kabuk her sabah açılıyor. Seyahatten önce dondursanız?", "The same crust splits each morning. Could you freeze it before I sail?"),
  history: [
    q("q01", "onset", "useful", t("Dauer der Rauigkeit?", "Pürüz ne zamandır?", "How long rough?"),
      t("Ganze Unterlippe seit 3 Jahren.", "3 yıldır tüm alt dudak.", "Whole lower lip for 3 years."), "positive", t("Unterlippe diffus rau seit 3 Jahren", "3 yıldır tüm alt dudak.", "Whole lower lip for 3 years.")),
    q("q02", "complaint", "key", t("Was ist neu?", "Yeni olan ne?", "What's new?"),
      t("Seit 6 Wochen links eine harte Stelle.", "6 haftadır solda sertlik.", "Hard area on left for 6 weeks."), "positive", t("Seit 6 Wochen fokale Induration links", "6 haftadır solda sertlik.", "Hard area on left for 6 weeks."), { after: { asked: ["q01"] }, why: explain(t("Neue fokale Induration verlangt Gewebe.", "Yeni bölgesel sertlik doku incelemesi gerektirir.", "New focal induration requires tissue.")) }),
    q("q03", "symptoms", "key", t("Blutung oder Schmerz?", "Kanama veya ağrı?", "Bleeding or pain?"),
      t("Blutet auch spontan, sticht beim Essen.", "Kendiliğinden kanıyor, yemekte batıyor.", "Bleeds spontaneously, stings eating."), "positive", t("Spontanblutung und stechender Schmerz beim Essen", "Kendiliğinden kanıyor, yemekte batıyor.", "Bleeds spontaneously, stings eating."), { after: { asked: ["q02"] }, why: explain(t("Spontanblutung erhöht Invasionsverdacht.", "Spontan kanama invazyon kuşkusunu artırır.", "Spontaneous bleeding raises concern for invasion.")) }),
    q("q04", "environment", "useful", t("Sonne auf See?", "Denizde güneş?", "Sun at sea?"),
      t("Seit 40 Jahren jeden Sommer, Lippen nie geschützt.", "40 yıldır her yaz, dudağa koruyucu sürmedim.", "Every summer for 40 years, never protected lips."), "positive", t("40 Jahre sommerliche UV-Exposition ohne Lippenschutz", "40 yıldır her yaz, dudağa koruyucu sürmedim.", "Every summer for 40 years, never protected lips.")),
    q("q05", "previous", "useful", t("Was versucht?", "Ne denediniz?", "What's been tried?"),
      t("Vaseline nachts 5 Wochen, Kruste blieb, dann aufgehört.", "5 hafta gece vazelin, kabuk kalınca bıraktım.", "Petrolatum nightly for 5 weeks, stopped as crust persisted."), "positive", t("Vaseline nachts 5 Wochen erfolglos, beendet", "5 hafta gece vazelin, kabuk kalınca bıraktım.", "Petrolatum nightly for 5 weeks, stopped as crust persisted.")),
    q("q06", "comorbid", "useful", t("Frühere Hauttumoren?", "Eski deri tümörü?", "Past skin tumours?"),
      t("Vor 2 Jahren weißer Hautkrebs am Ohr.", "2 yıl önce kulakta melanom dışı kanser.", "Nonmelanoma skin cancer on ear 2 years ago."), "positive", t("Weißer Hautkrebs am Ohr vor 2 Jahren", "2 yıl önce kulakta melanom dışı kanser.", "Nonmelanoma skin cancer on ear 2 years ago.")),
    q("q07", "medication", "useful", t("Immunsuppression oder Blutverdünner?", "İmmün baskı veya kan sulandırıcı?", "Immunosuppressants or anticoagulants?"),
      t("Beides nehme ich nicht.", "İkisini de almıyorum.", "I take neither."), "negative", t("Keine Immunsuppression oder Blutverdünnung", "İkisini de almıyorum.", "I take neither.")),
    q("q08", "environment", "useful", t("Tabak?", "Tütün?", "Tobacco?"),
      t("Seit 15 Jahren rauchfrei.", "15 yıldır içmiyorum.", "Smoke-free for 15 years."), "negative", t("Rauchfrei seit 15 Jahren", "15 yıldır içmiyorum.", "Smoke-free for 15 years.")),
    q("q09", "symptoms", "useful", t("Halsknoten oder Taubheit?", "Boyunda kitle veya uyuşma?", "Neck lump or numbness?"),
      t("Nichts bemerkt.", "Fark etmedim.", "Haven't noticed either."), "negative", t("Keine Halsknoten oder Hypästhesie bemerkt", "Fark etmedim.", "Haven't noticed either.")),
    q("q10", "expectations", "useful", t("Wann legen Sie ab?", "Ne zaman açılıyorsunuz?", "When do you sail?"),
      t("In 9 Tagen, könnte umbuchen.", "9 gün sonra, değiştirebilirim.", "In 9 days, could reschedule."), "positive", t("Abreise in 9 Tagen verschiebbar", "9 gün sonra, değiştirebilirim.", "In 9 days, could reschedule.")),
    q("q11", "previous", "useful", t("Haben Sie die Kruste entfernt?", "Kabuğu kaldırdınız mı?", "Did you pick at the crust?"),
      t("Nein, manchmal ist schon morgens Blut auf dem Kissen.", "Hayır, bazen sabah yastıkta kan var.", "No, sometimes blood on the pillow by morning."), "positive", t("Nächtliche Blutspuren ohne Manipulation", "Hayır, bazen sabah yastıkta kan var.", "No, sometimes blood on the pillow by morning."), { after: { asked: ["q03"] } })
  ],
  meds: [],
  exam: [
    e("e01", "useful", t("Lippenrot", "Dudak vermilyonu", "Vermilion"), [
      ["surface", "positive", t("Diffus trockene weißlich rote Unterlippe mit verwaschener Grenze. Links 7 mm Erosion mit Blutkruste.", "Alt dudak yaygın kuru beyaz kırmızı, sınır silik. Solda 7 mm kanlı krutlu erozyon.", "Diffusely dry mottled red-white lower lip with blurred margin. Left 7 mm blood-crusted erosion.")]
    ]),
    e("e02", "useful", t("Fokus palpieren", "Odağı palpe et", "Palpate focus"), [
      ["palpation", "positive", t("Fester tastbarer Grund bis über sichtbaren Rand.", "Görünür kenarı aşan sert taban.", "Firm base beyond visible edge.")]
    ]),
    e("e03", "useful", t("Mund und Hals", "Ağız ve boyun", "Mouth and neck"), [
      ["nodes", "negative", t("Mundschleimhaut frei, submental und zervikal keine tastbaren Knoten.", "Ağız mukozası temiz, submental ve servikal nod yok.", "Clear oral mucosa, no palpable submental or cervical nodes.")]
    ])
  ],
  tests: [
    i("i01", "later", t("Tiefe Inzisionsprobe am harten Rand", "Sert kenardan derin insizyonel örnek", "Deep incisional sample at firm edge"), "positive", t("Atypische Plattenepithelverbände durchbrechen Basalmembran, Invasion ins Stroma, Basis angeschnitten. Befund sofort telefonisch mitgeteilt.", "Atipik skuamöz adalar bazal membranı aşarak stromaya ilerliyor, taban kesik. Sonuç hemen telefonla bildirildi.", "Atypical squamous nests breach basement membrane into stroma, deep edge transected. Result phoned immediately."),
      "supported", explain(t("Invasives PEK, tatsächliche Tiefe offen. Definitive Therapie jetzt organisieren.", "İnvaziv SHK, gerçek derinlik belirsiz. Kesin tedaviyi hemen düzenleyin.", "Invasive SCC, true depth unresolved. Arrange definitive care now."))),
    i("i02", "none", t("Oberflächenabstrich", "Yüzey sürüntüsü", "Surface swab"), "unavailable", t("Kein Sekret gewonnen.", "Salgı elde edilmedi.", "No exudate collected."),
      "unnecessary", explain(t("Zeigt keine Invasionstiefe.", "İnvazyon derinliğini göstermez.", "Cannot measure invasion.")))
  ],
  steps: [
    d("d01", "differential", 1, [1, 1], t("Klinischer Verdacht?", "Klinik şüphe?", "Clinical concern?"), [
      a("a01", "supported", t("Cheilitis actinica mit PEK-Verdacht", "Aktinik keilit ve SHK şüphesi", "Actinic cheilitis, suspect SCC"),
        explain(t("Chronischer UV-Feldschaden mit fokaler Härte und Blutung.", "Kronik UV alan hasarı içinde sertlik ve kanama.", "Chronic UV field damage with focal firmness and bleeding."))),
      a("a02", "incomplete", t("Cheilitis actinica ohne Invasionsverdacht", "İnvazyon şüphesiz aktinik keilit", "Actinic cheilitis without invasion concern"),
        explain(t("Der tastbare Grund widerspricht reiner Feldveränderung.", "Sert taban basit alan değişimine uymaz.", "Palpable base argues against field change alone."))),
      a("a03", "incomplete", t("Rezidivierender Lippenherpes", "Yineleyen dudak uçuğu", "Recurrent labial herpes"),
        explain(t("Keine abheilenden Bläschenschübe.", "İyileşen vezikül atakları yok.", "No resolving vesicular crops.")))
    ]),
    d("d02", "management", 1, [1, 1], t("Vor Feldtherapie?", "Alan tedavisinden önce?", "Before field therapy?"), [
      a("a01", "supported", t("Histologie priorisieren", "Histolojiye öncelik ver", "Prioritise histology"),
        explain(t("Die S3-Leitlinie empfiehlt in 6.2 eine Invasionsabklärung vor Therapiewahl.", "S3 öneri 6.2 tedavi seçiminden önce invazyon değerlendirmesini destekler.", "S3 recommendation 6.2 favours sampling before treatment choice."))),
      a("a02", "alternative", t("Dringliche operative Abklärung", "Acil cerrahi değerlendirme", "Expedited surgical assessment"),
        explain(t("Direkte fachchirurgische Gewebesicherung ist vertretbar.", "Uzman cerrahiyle doğrudan örnekleme uygundur.", "Direct specialist tissue diagnosis is reasonable."))),
      a("a03", "unsafe", t("Empirisch vereisen", "Ampirik dondur", "Empirical freezing"),
        explain(t("Zerstörung erschwert Beurteilung einer Invasion.", "Yıkım invazyon yorumunu zorlaştırır.", "Destruction impairs invasion assessment."))),
      a("a04", "incomplete", t("Erst Feldtherapie, bei Persistenz biopsieren", "Önce alan tedavisi, sürerse biyopsi", "Field therapy first, biopsy persistence"),
        explain(t("Die fokale Härte verbietet hier einen längeren Therapieversuch vor Histologie.", "Sert odakta histolojiyi uzun tedaviyle geciktirmeyin.", "Focal induration argues against a trial delaying histology.")))
    ]),
    d("d03", "counselling", 1, [1, 1], t("Reiseplanung?", "Seyahat?", "Travel?"), [
      a("a01", "supported", t("Rückmeldung vor Abreise sichern", "Gidişten önce sonucu güvenceye al", "Ensure contact before sailing"),
        explain(t("Befund aktiv verfolgen und Reise nötigenfalls verschieben.", "Sonucu aktif izleyip gerekirse seyahati erteleyin.", "Track result and defer travel if needed."))),
      a("a02", "incomplete", t("Befundbesprechung nach Saisonende", "Sezon sonunda sonucu değerlendir", "Discuss findings after sailing season"),
        explain(t("Unvertretbare Verzögerung bei Verdacht.", "Şüphede kabul edilemez gecikme.", "Unacceptable delay with suspected invasion.")))
    ]),
    d("d04", "followup", 1, [1, 1], t("Bei oberflächlicher negativer Probe?", "Yüzeyel negatif örnekte?", "Negative superficial sample?"), [
      a("a01", "supported", t("Bei Diskrepanz tiefer nachbiopsieren", "Uyumsuzsa derin örnek al", "Resample deeper if discordant"),
        explain(t("Persistierende Induration erfordert repräsentative Tiefe.", "Kalıcı sertlik temsil edici derinlik gerektirir.", "Persistent induration requires adequate depth."))),
      a("a02", "incomplete", t("Invasion als ausgeschlossen werten", "İnvazyonu dışlanmış kabul et", "Treat invasion as excluded"),
        explain(t("Oberfläche erfasst tiefe Anteile nicht.", "Yüzey derini göstermez.", "Surface sampling misses depth.")))
    ]),
    d("d05", "followup", 2, [1, 1], t("Wie reagieren Sie auf diesen Verlauf?", "Bu seyirde ne yaparsınız?", "How would you act on this course?"), [
      a("a01", "supported", t("Dringlich definitive Exzision planen", "Hızla kesin eksizyon planla", "Expedite definitive excision"),
        nextCare[0], { adjust: [adj(complication, "incomplete", nextCare[2]), adj(omission, "incomplete", nextCare[1])] }),
      a("a02", "incomplete", t("Heute Gewebesicherung veranlassen", "Bugün doku tanısı düzenle", "Secure tissue diagnosis today"),
        nextCare[0], { adjust: [adj(complication, "incomplete", nextCare[2]), adj(omission, "supported", nextCare[1])] }),
      a("a03", "incomplete", t("Lokaltherapie stoppen, Histologie klären", "Lokal tedaviyi durdur, histolojiyi netleştir", "Stop local treatment and resolve pathology"),
        nextCare[0], { adjust: [adj(complication, "supported", nextCare[2]), adj(omission, "incomplete", nextCare[1])] })
    ])
  ],
  followup: { delayDays: 7, when: t("Kontrolle nach 7 Tagen", "7 gün sonra kontrol", "Review after 7 days"), scenes: [
    scene("s01", complication, t("Lokaltherapie bei Zweitprüfung zurückgestellt.", "İkinci değerlendirmede lokal tedavi ertelendi.", "Local treatment deferred at second review."), [
      ["neutral", t("Verhärtung weiter tastbar.", "Sertlik hâlâ ele geliyor.", "Induration still palpable.")]
    ]),
    scene("s02", omission, t("Der histologische Befund steht noch aus.", "Henüz histoloji sonucu yok.", "Histology is not yet available."), [
      ["neutral", t("Fokus nun 8 mm und blutend.", "Odak şimdi 8 mm ve kanıyor.", "Focus now 8 mm and bleeding.")]
    ]),
    scene("s03", null, t("Befund telefonisch besprochen.", "Sonuç telefonla konuşuldu.", "Results discussed by phone."), [
      ["neutral", t("Biopsiestelle reizlos, Restinduration.", "Biyopsi yeri sakin, sertlik sürüyor.", "Quiet biopsy site, residual induration.")]
    ])
  ] },
  report: {
    objective: t("Invasion im Feld erkennen", "Alanda invazyonu tanı", "Detect invasion within field damage"),
    second: t("Befund aktiv verfolgen und Reise nötigenfalls verschieben.", "Sonucu aktif izleyip gerekirse seyahati erteleyin.", "Track result and defer travel if needed."),
    takeaway: explain(t("Die härteste Stelle bestimmt die Probenwahl.", "En sert alan örnek yerini belirler.", "The firmest area guides sampling.")),
    summary: explain(combine(t("Segler, 72", "Yelkenci, erkek, 72", "Male sailor, 72"), t("Raue Unterlippe", "Pürtüklü alt dudak", "Rough lower lip"), t("Cheilitis actinica mit PEK-Verdacht", "Aktinik keilit ve SHK şüphesi", "Actinic cheilitis, suspect SCC"))),
    diagnosis: explain(combine(t("Cheilitis actinica mit PEK-Verdacht", "Aktinik keilit ve SHK şüphesi", "Actinic cheilitis, suspect SCC"), t("Chronischer UV-Feldschaden mit fokaler Härte und Blutung.", "Kronik UV alan hasarı içinde sertlik ve kanama.", "Chronic UV field damage with focal firmness and bleeding."))),
    exam: explain(t("Chronischer UV-Feldschaden mit fokaler Härte und Blutung.", "Kronik UV alan hasarı içinde sertlik ve kanama.", "Chronic UV field damage with focal firmness and bleeding.")),
    medication: explain(t("Keine empirische Feldcreme am suspekten Fokus. Nach Tumorversorgung Restfeld separat behandeln, konsequenter UV-Lippenschutz.", "Şüpheli odağa ampirik alan kremi yok. Tümör sonrası kalan alanı ayrıca tedavi edin, dudak UV koruması sağlayın.", "No empirical field cream on suspicious focus. Treat remaining field separately after tumour care and protect lips from UV.")),
    differentials: [
      ddx(t("Cheilitis actinica ohne Invasionsverdacht", "İnvazyon şüphesiz aktinik keilit", "Actinic cheilitis without invasion concern"), explain(t("Der tastbare Grund widerspricht reiner Feldveränderung.", "Sert taban basit alan değişimine uymaz.", "Palpable base argues against field change alone."))),
      ddx(t("Rezidivierender Lippenherpes", "Yineleyen dudak uçuğu", "Recurrent labial herpes"), explain(t("Keine abheilenden Bläschenschübe.", "İyileşen vezikül atakları yok.", "No resolving vesicular crops.")))
    ],
    safety: [explain(t("Angeschnittene Basis erlaubt keine endgültige Tiefenangabe.", "Kesilmiş tabanda kesin derinlik verilemez.", "Transected base precludes final depth measurement."))],
    detail: [explain(t("Die S3-Leitlinie empfiehlt in 6.2 eine Invasionsabklärung vor Therapiewahl.", "S3 öneri 6.2 tedavi seçiminden önce invazyon değerlendirmesini destekler.", "S3 recommendation 6.2 favours sampling before treatment choice."))],
    followup: explain(t("Persistierende Induration erfordert repräsentative Tiefe.", "Kalıcı sertlik temsil edici derinlik gerektirir.", "Persistent induration requires adequate depth.")),
    changes: nextCare[2],
    reconsider: nextCare[1]
  },
  gaps: [t("Operativer Zugangsweg und Lymphknotensonographie?", "Cerrahi yaklaşım ve lenf nodu ultrasonu?", "Operative route and nodal ultrasound?")]
})
