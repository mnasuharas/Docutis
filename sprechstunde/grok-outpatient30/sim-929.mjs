import { a, adj, d, ddx, e, i, med, q, scene, st, t, visit } from './format.mjs'

const sources = "ha: pp. 7–8, 15–17, 42 | dg: §2.1–2.3 and §202 SGB VII | del: Anhang I §§4.1–4.6 | mo: 4.1–4.4"
const explain = ({ de, tr, en }) => st('interpretation', sources, de, tr, en)
const combine = (...rows) => Object.fromEntries(['de', 'tr', 'en'].map(lang => [lang, rows.map(row => row[lang]).join(' · ')]))

// First matching condition governs both the return scene and its decision.
const complication = { picked: ['d02.a03'] }
const omission = { any: [{ not: { asked: ['q03'] } }, { picked: ['d03.a02'] }] }
const nextCare = [
    explain(t("Schutz auch nach Abheilung beibehalten.", "İyileşince de koruyun.", "Maintain prevention after clearance.")),
    explain(t("Vor Systemtherapie Okklusion reduzieren.", "Sistemik tedaviden önce oklüzyonu azaltın.", "Reduce occlusion before systemic therapy.")),
    explain(t("Atrophie prüfen und steroidfrei umstellen.", "Atrofiyi değerlendirip steroidsiz seçeneğe geçin.", "Assess atrophy and switch to steroid-free care."))
  ]

export default visit({
  id: "sim-929", skill: "followup", level: "resident",
  patient: { who: t("Koch, 39", "Aşçı, erkek, 39", "Male chef, 39"), visit: t("Brennende Hände", "Ellerde yanma", "Burning hands") },
  opening: t("Nach der Spätschicht kriege ich die Finger kaum gerade. Schon wieder dieselbe Salbe?", "Akşam vardiyası sonrası parmaklarımı açamıyorum. Yine aynı merhem mi?", "I can barely straighten my fingers after late shifts. That ointment again?"),
  history: [
    q("q01", "onset", "useful", t("Dauer und Pausen?", "Süre ve aralar?", "Duration and breaks?"),
      t("9 Monate, im Urlaub etwas besser.", "9 ay, tatilde biraz iyi.", "9 months, better on leave."), "positive", t("Seit 9 Monaten, Urlaubsbesserung", "9 ay, tatilde biraz iyi.", "9 months, better on leave.")),
    q("q02", "occupation", "key", t("Spüldienst?", "Bulaşık işi?", "Dish duty?"),
      t("Täglich 4 Stunden mit Fettlöser.", "Günde 4 saat yağ çözücüyle.", "4 hours daily with degreaser."), "positive", t("4 Stunden täglich Fettlöserkontakt", "Günde 4 saat yağ çözücüyle.", "4 hours daily with degreaser."), { why: explain(t("Kumulative Reizung kann Therapieeffekte überdecken.", "Birikimli tahriş yanıtı maskeleyebilir.", "Cumulative irritation can mask response.")) }),
    q("q03", "environment", "key", t("Handschuhwechsel?", "Eldiven değişimi?", "Glove changes?"),
      t("Ein Paar pro Schicht, innen nass.", "Vardiyada bir çift, içi ıslak.", "One pair all shift, wet inside."), "positive", t("Ein Handschuhpaar pro Schicht, innen nass", "Vardiyada bir çift, içi ıslak.", "One pair all shift, wet inside."), { after: { asked: ["q02"] }, why: explain(t("Schweiß und Laugenreste verlängern Belastung.", "Ter ve deterjan kalıntısı maruziyeti uzatır.", "Sweat and detergent prolong exposure.")) }),
    q("q04", "previous", "useful", t("Schutzversuche?", "Korunma denemeleri?", "Protection tried?"),
      t("Neue Spülmaschine, ich wasche die Hände noch 20 Mal täglich.", "Makine yeni, hâlâ günde 20 kez el yıkıyorum.", "New dishwasher, still 20 hand washes daily."), "positive", t("Trotz Spülmaschine 20 Handwäschen täglich", "Makine yeni, hâlâ günde 20 kez el yıkıyorum.", "New dishwasher, still 20 hand washes daily.")),
    q("q05", "medication", "useful", t("Letzte Verordnung?", "Son reçete?", "Last prescription?"),
      t("Salbe abends für 3 Wochen.", "3 hafta akşamları pomad.", "Ointment nightly for 3 weeks."), "positive", t("Abends Salbe für 3 Wochen verordnet", "3 hafta akşamları pomad.", "Ointment nightly for 3 weeks."), { med: "m01" }),
    q("q06", "adherence", "key", t("Dosis tatsächlich?", "Gerçek kullanım?", "Actual use?"),
      t("21 Abende dünn auf alle roten Stellen, danach planmäßig gestoppt.", "21 akşam tüm kızarık alanlara ince sürdüm, planlandığı gibi kestim.", "Thinly to all red patches for 21 evenings, stopped as planned."), "positive", t("21 Abende dünn auf gesamte entzündete Haut, planmäßig beendet", "21 akşam tüm kızarık alanlara ince sürdüm, planlandığı gibi kestim.", "Thinly to all red patches for 21 evenings, stopped as planned."), { after: { asked: ["q05"] }, why: explain(t("Adäquater lokaler Versuch vor Eskalation.", "Basamak öncesi yeterli lokal deneme.", "Adequate topical trial before escalation.")) }),
    q("q07", "symptoms", "useful", t("Was blieb?", "Ne kaldı?", "Residual symptoms?"),
      t("Brennen 7/10, Risse nie zu.", "Yanma 7/10, çatlaklar hiç kapanmadı.", "Burning 7/10, splits never healed."), "positive", t("Brennen 7/10, persistierende Rhagaden", "Yanma 7/10, çatlaklar hiç kapanmadı.", "Burning 7/10, splits never healed."), { after: { asked: ["q06"] } }),
    q("q08", "family", "useful", t("Beugenprobleme als Kind?", "Çocukken kıvrım döküntüsü?", "Childhood flexural rash?"),
      t("Nie, auch kein Heuschnupfen.", "Hiç olmadı, saman nezlem de yok.", "Never, no hay fever either."), "negative", t("Keine Beugenanamnese oder Pollinose", "Hiç olmadı, saman nezlem de yok.", "Never, no hay fever either.")),
    q("q09", "allergy", "useful", t("Sofortreaktion beim Schneiden?", "Doğrarken ani reaksiyon?", "Immediate reaction chopping food?"),
      t("Keine Quaddeln bei Fisch oder Gemüse.", "Balık veya sebzeyle ürtiker yok.", "No wheals with fish or vegetables."), "negative", t("Keine Sofortquaddeln bei Lebensmittelkontakt", "Balık veya sebzeyle ürtiker yok.", "No wheals with fish or vegetables.")),
    q("q10", "comorbid", "useful", t("Hauttumoren oder Arzneireaktionen?", "Deri tümörü veya ilaç reaksiyonu?", "Skin cancers or drug reactions?"),
      t("Bisher beides nicht.", "Şimdiye kadar hiçbiri.", "Neither so far."), "negative", t("Keine Hauttumoren oder Arzneireaktionen bekannt", "Şimdiye kadar hiçbiri.", "Neither so far.")),
    q("q11", "occupation", "useful", t("Welches Material genau?", "Tam olarak hangi malzeme?", "Exact glove material?"),
      t("Grüne Nitrilhandschuhe, Verpackung liegt in der Küche.", "Yeşil nitril eldiven, kutusu mutfakta.", "Green nitrile gloves, box in the kitchen."), "positive", t("Nitrilhandschuhe, Packungsangaben verfügbar", "Yeşil nitril eldiven, kutusu mutfakta.", "Green nitrile gloves, box in the kitchen."), { after: { asked: ["q03"] } }),
    q("q12", "psychosocial", "useful", t("Arbeitsausfall?", "İş kaybı?", "Sick leave?"),
      t("Letzten Monat 6 Tage krankgeschrieben, ich fürchte um die Stelle.", "Geçen ay 6 gün raporluydum, işimi kaybetmekten korkuyorum.", "Off sick 6 days last month, worried about my job."), "positive", t("Vormonat 6 Tage Arbeitsunfähigkeit, Sorge um Arbeitsplatz", "Geçen ay 6 gün raporluydum, işimi kaybetmekten korkuyorum.", "Off sick 6 days last month, worried about my job."), { after: { asked: ["q07"] } })
  ],
  meds: [
    med("m01", t("Mometasonfuroat", "Mometazon furoat", "Mometasone furoate"), "interpretation", "", [["ingredient", t("Mometasonfuroat", "Mometazon furoat", "Mometasone furoate")], ["form", t("1 mg/g Salbe", "1 mg/g pomad", "1 mg/g ointment")], ["use", t("21 Abende dünn auf alle roten Stellen, danach planmäßig gestoppt.", "21 akşam tüm kızarık alanlara ince sürdüm, planlandığı gibi kestim.", "Thinly to all red patches for 21 evenings, stopped as planned."), "q06"], ["response", t("Brennen 7/10, Risse nie zu.", "Yanma 7/10, çatlaklar hiç kapanmadı.", "Burning 7/10, splits never healed."), "q07"]])
  ],
  exam: [
    e("e01", "useful", t("Hände spreizen", "Parmakları aç", "Spread fingers"), [
      ["primary", "positive", t("Beidseits interdigital und dorsal unscharfe rote schuppende Plaques mit 6 Rhagaden, keine Pusteln.", "İki elde aralarda ve sırtta belirsiz kırmızı skuamlı plaklar, 6 ragad, püstül yok.", "Bilateral ill-defined red scaly web and dorsal plaques, 6 fissures, no pustules.")]
    ]),
    e("e02", "useful", t("Griff prüfen", "Kavramayı sına", "Check grip"), [
      ["extent", "positive", t("Faustschluss schmerzhaft eingeschränkt, klinisch schwer.", "Ağrılı kısıtlı yumruk, klinik olarak ağır.", "Pain limits fist closure, clinically severe.")]
    ]),
    e("e03", "useful", t("Nägel und Füße", "Tırnaklar ve ayaklar", "Nails and feet"), [
      ["nails", "negative", t("Keine Grübchen, Sohlen reizlos.", "Çukurcuk yok, tabanlar sakin.", "No pits, soles clear.")]
    ])
  ],
  tests: [
    i("i01", "later", t("Standardreihe plus Gummizusätze", "Standart seri ve kauçuk katkıları", "Baseline plus rubber patch series"), "negative", t("Tag 2, 3 und 7 negativ.", "Gün 2, 3 ve 7 negatif.", "Negative days 2, 3 and 7."),
      "supported", explain(t("Erfasste Allergene weniger wahrscheinlich, Irritation bleibt plausibel.", "Test edilen alerjenler daha az olası, irritasyon mümkün.", "Tested allergens less likely, irritation plausible."))),
    i("i02", "none", t("Nahrungsmittel-IgE-Panel", "Gıda IgE paneli", "Food IgE panel"), "unavailable", t("Kein Blut abgenommen.", "Kan alınmadı.", "No blood drawn."),
      "unnecessary", explain(t("Bei Sofortreaktionen gezielt testen.", "Ani reaksiyonda hedefli test.", "Target testing to immediate reactions.")))
  ],
  steps: [
    d("d01", "differential", 1, [1, 1], t("Wahrscheinlichster Treiber?", "En olası etken?", "Main driver?"), [
      a("a01", "supported", t("Irritatives chronisches Handekzem", "Kronik irritan el egzaması", "Chronic irritant hand eczema"),
        explain(t("Feuchtarbeit, Brennen und Zwischenraumbefall.", "Islak iş, yanma ve parmak arası tutulumu.", "Wet work, burning and web involvement."))),
      a("a02", "conditional", t("Allergie auf Gummibeschleuniger", "Kauçuk hızlandırıcı alerjisi", "Rubber accelerator allergy"),
        explain(t("Koexistenz möglich, Materialliste nötig.", "Eşlik edebilir, içerik listesi gerekir.", "May coexist, check glove composition."))),
      a("a03", "incomplete", t("Protein-Kontaktdermatitis", "Protein kontakt dermatiti", "Protein contact dermatitis"),
        explain(t("Keine unmittelbaren Quaddeln beim Kochen.", "Pişirirken ani kabarıklık yok.", "No immediate wheals during food handling.")))
    ]),
    d("d02", "management", 1, [1, 1], t("Therapie mit Hautschutz?", "Korunmayla birlikte tedavi?", "Alongside protection?"), [
      a("a01", "supported", t("Delgocitinib lokal anbieten", "Topikal delgositinib öner", "Offer topical delgocitinib"),
        explain(t("Schwerer chronischer Verlauf trotz adäquatem Lokalsteroid entspricht EMA-Indikation.", "Yeterli topikal steroide rağmen ağır kronik seyir EMA endikasyonuna uyar.", "Severe chronic disease despite topical steroids fits EMA indication."))),
      a("a02", "alternative", t("Lokale Phototherapie prüfen", "Lokal fototerapiyi değerlendir", "Assess local phototherapy"),
        explain(t("Bei passenden Schichtzeiten praktikabel.", "Vardiyalar uygunsa uygulanabilir.", "Feasible if shifts permit."))),
      a("a03", "unsafe", t("Mometason täglich auf Dauer", "Sürekli günlük mometazon", "Indefinite daily mometasone"),
        explain(t("Atrophierisiko bei Dauergebrauch.", "Sürekli kullanımda atrofi riski.", "Chronic use risks atrophy."))),
      a("a04", "conditional", t("Alitretinoin nach Sicherheitsprüfung erwägen", "Güvenlik incelemesi sonrası alitretinoin düşün", "Consider alitretinoin after safety workup"),
        explain(t("Bei schwerem refraktärem Handekzem eine Option nach Prüfung der Fachinformation und Alternativen.", "Ağır dirençli el egzamasında ürün bilgisi ve seçenekler incelenerek düşünülebilir.", "An option for severe refractory hand eczema after reviewing labelling and alternatives.")))
    ]),
    d("d03", "counselling", 1, [1, 1], t("Spülplatz ändern?", "Bulaşık alanı düzeni?", "Dish station?"), [
      a("a01", "supported", t("Nasszeiten kürzen, feuchte Handschuhe wechseln", "Islak işi kısalt, nemli eldiveni değiştir", "Cut wet time, change damp gloves"),
        explain(t("Geeignete Schutzhandschuhe mit trockenen Unterziehern, rückfettende Pflege nach Arbeit.", "Uygun koruyucu eldiven ve kuru içlik, iş sonrası yağlı bakım.", "Suitable chemical protection with dry liners, emollient after work."))),
      a("a02", "incomplete", t("Dickere Handschuhe durchgehend tragen", "Vardiya boyunca daha kalın eldiven kullan", "Wear thicker gloves throughout shift"),
        explain(t("Feuchtigkeit staut sich weiter.", "Nem birikimi sürer.", "Moisture remains trapped."))),
      a("a03", "alternative", t("Nassarbeit technisch ersetzen", "Islak işi mekanize et", "Mechanise wet tasks"),
        explain(t("Expositionsreduktion an der Quelle hat Vorrang, verbleibende Belastung absichern.", "Önce kaynağı azaltın, kalan iş için koruyun.", "Reduce exposure at source and protect during remaining tasks.")))
    ]),
    d("d04", "followup", 1, [1, 1], t("Beruflicher Weg?", "Mesleki süreç?", "Occupational route?"), [
      a("a01", "supported", t("Mit Einwilligung F6050 einreichen", "Onamla F6050", "Submit F6050 with consent"),
        explain(t("Unverzüglich an UV-Träger. Bei begründetem BK-5101-Verdacht Meldepflicht auch bei verweigertem Bericht beachten.", "Hemen kaza sigortasına. BK-5101 için gerekçeli şüphede rapor reddedilse de bildirim yükümlülüğünü gözetin.", "Promptly notify accident insurer. For reasonable suspicion of BK-5101 consider mandatory notification even if report refused."))),
      a("a02", "incomplete", t("Auf positiven Epikutantest warten", "Pozitif yama testi bekle", "Wait for positive patch test"),
        explain(t("Auch irritative Schäden sind beruflich relevant.", "İrritan hasar da mesleki olabilir.", "Irritant damage can be occupational.")))
    ]),
    d("d05", "followup", 2, [1, 1], t("Wie reagieren Sie auf diesen Verlauf?", "Bu seyirde ne yaparsınız?", "How would you act on this course?"), [
      a("a01", "supported", t("Ansprechen sichern, Schutz fortführen", "Yanıtı izle, korumayı sürdür", "Maintain protection"),
        nextCare[0], { adjust: [adj(complication, "incomplete", nextCare[2]), adj(omission, "incomplete", nextCare[1])] }),
      a("a02", "incomplete", t("Wechselplan praktisch erproben", "Değişim planını dene", "Trial scheduled changes"),
        nextCare[0], { adjust: [adj(complication, "incomplete", nextCare[2]), adj(omission, "supported", nextCare[1])] }),
      a("a03", "incomplete", t("Steroidplan revidieren", "Steroid planını değiştir", "Revise steroid plan"),
        nextCare[0], { adjust: [adj(complication, "supported", nextCare[2]), adj(omission, "incomplete", nextCare[1])] })
    ])
  ],
  followup: { delayDays: 42, when: t("Kontrolle nach 42 Tagen", "42 gün sonra kontrol", "Review after 42 days"), scenes: [
    scene("s01", complication, t("Salbe ununterbrochen verwendet.", "Pomada aralıksız devam etmiş.", "Uninterrupted ointment use."), [
      ["neutral", t("Glänzend dünne Handrücken, neue Purpura.", "El sırtı parlak ince, yeni purpura.", "Shiny thin dorsal skin, new purpura.")]
    ]),
    scene("s02", omission, t("Innen weiter nasse Handschuhe.", "Eldiven içi hâlâ ıslak.", "Gloves still wet inside."), [
      ["neutral", t("5 Rhagaden nach Schicht.", "Vardiya sonrası 5 ragad.", "5 post-shift fissures.")]
    ]),
    scene("s03", null, t("Spüldienst rotiert, weniger Brennen.", "Dönüşümlü bulaşık, yanma azaldı.", "Rotating duties, less burning."), [
      ["neutral", t("Faustschluss frei, noch 2 Risse.", "Yumruk tam, 2 çatlak kaldı.", "Full fist, 2 splits remain.")]
    ])
  ] },
  report: {
    objective: t("Therapiegrenze von Exposition trennen", "Tedavi sınırı ile maruziyeti ayır", "Separate limited efficacy from exposure"),
    second: t("Geeignete Schutzhandschuhe mit trockenen Unterziehern, rückfettende Pflege nach Arbeit.", "Uygun koruyucu eldiven ve kuru içlik, iş sonrası yağlı bakım.", "Suitable chemical protection with dry liners, emollient after work."),
    takeaway: explain(t("Ein negativer Gummitest macht nasse Handschuhe nicht verträglich.", "Negatif kauçuk testi ıslak eldiveni zararsız kılmaz.", "Negative rubber tests do not make wet gloves harmless.")),
    summary: explain(combine(t("Koch, 39", "Aşçı, erkek, 39", "Male chef, 39"), t("Brennende Hände", "Ellerde yanma", "Burning hands"), t("Irritatives chronisches Handekzem", "Kronik irritan el egzaması", "Chronic irritant hand eczema"))),
    diagnosis: explain(combine(t("Irritatives chronisches Handekzem", "Kronik irritan el egzaması", "Chronic irritant hand eczema"), t("Feuchtarbeit, Brennen und Zwischenraumbefall.", "Islak iş, yanma ve parmak arası tutulumu.", "Wet work, burning and web involvement."))),
    exam: explain(t("Feuchtarbeit, Brennen und Zwischenraumbefall.", "Islak iş, yanma ve parmak arası tutulumu.", "Wet work, burning and web involvement.")),
    medication: explain(t("Delgocitinib 20 mg/g Creme dünn auf befallene Hände alle 12 Stunden bis fast oder ganz abgeheilt. Ohne Besserung nach 12 Wochen absetzen.", "Delgositinib 20 mg/g kremi hasta el derisine 12 saatte bir ince, tam veya tama yakın düzelmeye dek sürün. 12 haftada yanıt yoksa kesin.", "Delgocitinib 20 mg/g cream thinly on affected hands every 12 hours until clear or almost clear. Stop if no improvement after 12 weeks.")),
    differentials: [
      ddx(t("Allergie auf Gummibeschleuniger", "Kauçuk hızlandırıcı alerjisi", "Rubber accelerator allergy"), explain(t("Koexistenz möglich, Materialliste nötig.", "Eşlik edebilir, içerik listesi gerekir.", "May coexist, check glove composition."))),
      ddx(t("Protein-Kontaktdermatitis", "Protein kontakt dermatiti", "Protein contact dermatitis"), explain(t("Keine unmittelbaren Quaddeln beim Kochen.", "Pişirirken ani kabarıklık yok.", "No immediate wheals during food handling.")))
    ],
    safety: [explain(t("Überempfindlichkeit ausschließen, behandelte Haut regelmäßig auf Tumoren untersuchen.", "Aşırı duyarlılığı dışlayın, uygulama alanını düzenli tümör açısından kontrol edin.", "Exclude hypersensitivity, periodically examine treated skin for tumours."))],
    detail: [explain(t("Schwerer chronischer Verlauf trotz adäquatem Lokalsteroid entspricht EMA-Indikation.", "Yeterli topikal steroide rağmen ağır kronik seyir EMA endikasyonuna uyar.", "Severe chronic disease despite topical steroids fits EMA indication."))],
    followup: explain(t("Unverzüglich an UV-Träger. Bei begründetem BK-5101-Verdacht Meldepflicht auch bei verweigertem Bericht beachten.", "Hemen kaza sigortasına. BK-5101 için gerekçeli şüphede rapor reddedilse de bildirim yükümlülüğünü gözetin.", "Promptly notify accident insurer. For reasonable suspicion of BK-5101 consider mandatory notification even if report refused.")),
    changes: nextCare[2],
    reconsider: nextCare[1]
  },
  gaps: [t("Phototherapie oder Alitretinoin bei Versagen?", "Yanıtsızlıkta fototerapi mi alitretinoin mi?", "Phototherapy or alitretinoin if refractory?")]
})
