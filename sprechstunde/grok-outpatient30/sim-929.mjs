import { a, adj, d, ddx, e, i, med, q, scene, st, t, visit } from './format.mjs'

const sources = "ha: wet work, patch test after 3 months or treatment failure | dg: §§2.1–2.3 F6050 | del: Anhang I §§4.1–4.6 | mo: 4.1–4.4"
const explain = ({ de, tr, en }) => st('interpretation', sources, de, tr, en)
const combine = (...rows) => Object.fromEntries(['de', 'tr', 'en'].map(lang => [lang, rows.map(row => row[lang]).join(' · ')]))

export default visit({
  id: "sim-929", skill: "followup", level: "resident",
  patient: { who: t("Koch, 39", "Aşçı, erkek, 39", "Male chef, 39"), visit: t("Brennende Hände", "Ellerde yanma", "Burning hands") },
  opening: t("Nach der Spätschicht kriege ich die Finger kaum gerade. Schon wieder dieselbe Salbe?", "Akşam vardiyası sonrası parmaklarımı açamıyorum. Yine aynı merhem mi?", "I can barely straighten my fingers after late shifts. That ointment again?"),
  history: [
    q("q01", "onset", "useful", t("Dauer und Pausen?", "Süre ve aralar?", "Duration and breaks?"),
      t("9 Monate, im Urlaub etwas besser.", "9 ay, tatilde biraz iyi.", "9 months, better on leave."), "positive", t("9 Monate, im Urlaub etwas besser.", "9 ay, tatilde biraz iyi.", "9 months, better on leave."), {  }),
    q("q02", "occupation", "key", t("Spüldienst?", "Bulaşık işi?", "Dish duty?"),
      t("Täglich 4 Stunden mit Fettlöser.", "Günde 4 saat yağ çözücüyle.", "4 hours daily with degreaser."), "positive", t("Täglich 4 Stunden mit Fettlöser.", "Günde 4 saat yağ çözücüyle.", "4 hours daily with degreaser."), { why: explain(t("Kumulative Reizung kann Therapieeffekte überdecken.", "Birikimli tahriş yanıtı maskeleyebilir.", "Cumulative irritation can mask response.")) }),
    q("q03", "environment", "key", t("Handschuhwechsel?", "Eldiven değişimi?", "Glove changes?"),
      t("Ein Paar pro Schicht, innen nass.", "Vardiyada bir çift, içi ıslak.", "One pair all shift, wet inside."), "positive", t("Ein Paar pro Schicht, innen nass.", "Vardiyada bir çift, içi ıslak.", "One pair all shift, wet inside."), { after: { asked: ["q02"] }, why: explain(t("Schweiß und Laugenreste verlängern Belastung.", "Ter ve deterjan kalıntısı maruziyeti uzatır.", "Sweat and detergent prolong exposure.")) }),
    q("q04", "previous", "useful", t("Schutzversuche?", "Korunma denemeleri?", "Protection tried?"),
      t("Spülmaschine neu, Handwäsche noch 20 Mal täglich.", "Makine yeni, hâlâ günde 20 kez el yıkıyorum.", "New dishwasher, still 20 hand washes daily."), "positive", t("Spülmaschine neu, Handwäsche noch 20 Mal täglich.", "Makine yeni, hâlâ günde 20 kez el yıkıyorum.", "New dishwasher, still 20 hand washes daily."), {  }),
    q("q05", "medication", "useful", t("Letzte Verordnung?", "Son reçete?", "Last prescription?"),
      t("Salbe abends für 3 Wochen.", "3 hafta akşamları pomad.", "Ointment nightly for 3 weeks."), "positive", t("Salbe abends für 3 Wochen.", "3 hafta akşamları pomad.", "Ointment nightly for 3 weeks."), { med: "m01" }),
    q("q06", "adherence", "key", t("Dosis tatsächlich?", "Gerçek kullanım?", "Actual use?"),
      t("21 Abende dünn auf alle roten Stellen, danach planmäßig gestoppt.", "21 akşam tüm kızarık alanlara ince sürdüm, planlandığı gibi kestim.", "Thinly to all red patches for 21 evenings, stopped as planned."), "positive", t("21 Abende dünn auf alle roten Stellen, danach planmäßig gestoppt.", "21 akşam tüm kızarık alanlara ince sürdüm, planlandığı gibi kestim.", "Thinly to all red patches for 21 evenings, stopped as planned."), { after: { asked: ["q05"] }, why: explain(t("Adäquater lokaler Versuch vor Eskalation.", "Basamak öncesi yeterli lokal deneme.", "Adequate topical trial before escalation.")) }),
    q("q07", "symptoms", "useful", t("Was blieb?", "Ne kaldı?", "Residual symptoms?"),
      t("Brennen 7/10, Risse nie zu.", "Yanma 7/10, çatlaklar hiç kapanmadı.", "Burning 7/10, splits never healed."), "positive", t("Brennen 7/10, Risse nie zu.", "Yanma 7/10, çatlaklar hiç kapanmadı.", "Burning 7/10, splits never healed."), { after: { asked: ["q06"] } }),
    q("q08", "family", "useful", t("Beugenprobleme als Kind?", "Çocukken kıvrım döküntüsü?", "Childhood flexural rash?"),
      t("Nie, auch kein Heuschnupfen.", "Hiç olmadı, saman nezlem de yok.", "Never, no hay fever either."), "negative", t("Nie, auch kein Heuschnupfen.", "Hiç olmadı, saman nezlem de yok.", "Never, no hay fever either."), {  }),
    q("q09", "allergy", "useful", t("Sofortreaktion beim Schneiden?", "Doğrarken ani reaksiyon?", "Immediate reaction chopping food?"),
      t("Keine Quaddeln bei Fisch oder Gemüse.", "Balık veya sebzeyle ürtiker yok.", "No wheals with fish or vegetables."), "negative", t("Keine Quaddeln bei Fisch oder Gemüse.", "Balık veya sebzeyle ürtiker yok.", "No wheals with fish or vegetables."), {  }),
    q("q10", "comorbid", "useful", t("Hauttumoren oder Arzneireaktionen?", "Deri tümörü veya ilaç reaksiyonu?", "Skin cancers or drug reactions?"),
      t("Bisher beides nicht.", "Şimdiye kadar hiçbiri.", "Neither so far."), "negative", t("Bisher beides nicht.", "Şimdiye kadar hiçbiri.", "Neither so far."), {  })
  ],
  meds: [
    med("m01", t("Mometasonfuroat", "Mometazon furoat", "Mometasone furoate"), "interpretation", "", [["ingredient", t("Mometasonfuroat", "Mometazon furoat", "Mometasone furoate")], ["form", t("1 mg/g Salbe", "1 mg/g pomad", "1 mg/g ointment")]])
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
        explain(t("Atrophierisiko bei Dauergebrauch.", "Sürekli kullanımda atrofi riski.", "Chronic use risks atrophy.")))
    ]),
    d("d03", "counselling", 1, [1, 1], t("Spülplatz ändern?", "Bulaşık alanı düzeni?", "Dish station?"), [
      a("a01", "supported", t("Nasszeiten kürzen, feuchte Handschuhe wechseln", "Islak işi kısalt, nemli eldiveni değiştir", "Cut wet time, change damp gloves"),
        explain(t("Geeignete Schutzhandschuhe mit trockenen Unterziehern, rückfettende Pflege nach Arbeit.", "Uygun koruyucu eldiven ve kuru içlik, iş sonrası yağlı bakım.", "Suitable chemical protection with dry liners, emollient after work."))),
      a("a02", "incomplete", t("Dickere Handschuhe durchgehend tragen", "Vardiya boyunca daha kalın eldiven kullan", "Wear thicker gloves throughout shift"),
        explain(t("Feuchtigkeit staut sich weiter.", "Nem birikimi sürer.", "Moisture remains trapped.")))
    ]),
    d("d04", "followup", 1, [1, 1], t("Beruflicher Weg?", "Mesleki süreç?", "Occupational route?"), [
      a("a01", "supported", t("F6050 mit Einwilligung", "Onamla F6050", "F6050 with consent"),
        explain(t("Unverzüglich an UV-Träger. Bei begründetem BK-5101-Verdacht Meldepflicht auch bei verweigertem Bericht beachten.", "Hemen kaza sigortasına. BK-5101 için gerekçeli şüphede rapor reddedilse de bildirim yükümlülüğünü gözetin.", "Promptly notify accident insurer. For reasonable suspicion of BK-5101 consider mandatory notification even if report refused."))),
      a("a02", "incomplete", t("Auf positiven Epikutantest warten", "Pozitif yama testi bekle", "Wait for positive patch test"),
        explain(t("Auch irritative Schäden sind beruflich relevant.", "İrritan hasar da mesleki olabilir.", "Irritant damage can be occupational.")))
    ]),
    d("d05", "followup", 2, [1, 1], t("Wie reagieren Sie auf diesen Verlauf?", "Bu seyirde ne yaparsınız?", "How would you act on this course?"), [
      a("a01", "supported", t("Ansprechen sichern, Schutz fortführen", "Yanıtı izle, korumayı sürdür", "Maintain protection"),
        explain(t("Schutz auch nach Abheilung beibehalten.", "İyileşince de koruyun.", "Maintain prevention after clearance.")), { adjust: [adj({"not": {"not": {"any": [{"picked": ["d02.a03"]}, {"not": {"asked": ["q03"]}}]}}}, "incomplete", explain(t("Schutz auch nach Abheilung beibehalten.", "İyileşince de koruyun.", "Maintain prevention after clearance.")))] }),
      a("a02", "incomplete", t("Wechselplan praktisch erproben", "Değişim planını dene", "Trial scheduled changes"),
        explain(t("Vor Systemtherapie Okklusion reduzieren.", "Sistemik tedaviden önce oklüzyonu azaltın.", "Reduce occlusion before systemic therapy.")), { adjust: [adj({"all": [{"not": {"asked": ["q03"]}}, {"not": {"picked": ["d02.a03"]}}]}, "supported", explain(t("Vor Systemtherapie Okklusion reduzieren.", "Sistemik tedaviden önce oklüzyonu azaltın.", "Reduce occlusion before systemic therapy.")))] }),
      a("a03", "incomplete", t("Steroidplan revidieren", "Steroid planını değiştir", "Revise steroid plan"),
        explain(t("Atrophie prüfen und steroidfrei umstellen.", "Atrofiyi değerlendirip steroidsiz seçeneğe geçin.", "Assess atrophy and switch to steroid-free care.")), { adjust: [adj({"picked": ["d02.a03"]}, "supported", explain(t("Atrophie prüfen und steroidfrei umstellen.", "Atrofiyi değerlendirip steroidsiz seçeneğe geçin.", "Assess atrophy and switch to steroid-free care.")))] })
    ])
  ],
  followup: { delayDays: 42, when: t("Kontrolle nach 42 Tagen", "42 gün sonra kontrol", "Review after 42 days"), scenes: [
    scene("s01", {"picked": ["d02.a03"]}, t("Salbe ununterbrochen verwendet.", "Pomada aralıksız devam etmiş.", "Uninterrupted ointment use."), [
      ["neutral", t("Glänzend dünne Handrücken, neue Purpura.", "El sırtı parlak ince, yeni purpura.", "Shiny thin dorsal skin, new purpura.")]
    ]),
    scene("s02", {"not": {"asked": ["q03"]}}, t("Innen weiter nasse Handschuhe.", "Eldiven içi hâlâ ıslak.", "Gloves still wet inside."), [
      ["neutral", t("5 Rhagaden nach Schicht.", "Vardiya sonrası 5 ragad.", "5 post-shift fissures.")]
    ]),
    scene("s03", null, t("Spüldienst rotiert, neue Lokaltherapie.", "Dönüşümlü bulaşık, yeni lokal tedavi.", "Rotating duties and new local treatment."), [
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
    changes: explain(t("Atrophie prüfen und steroidfrei umstellen.", "Atrofiyi değerlendirip steroidsiz seçeneğe geçin.", "Assess atrophy and switch to steroid-free care.")),
    reconsider: explain(t("Vor Systemtherapie Okklusion reduzieren.", "Sistemik tedaviden önce oklüzyonu azaltın.", "Reduce occlusion before systemic therapy."))
  },
  gaps: [t("Phototherapie oder Alitretinoin bei Versagen?", "Yanıtsızlıkta fototerapi mi alitretinoin mi?", "Phototherapy or alitretinoin if refractory?")]
})
