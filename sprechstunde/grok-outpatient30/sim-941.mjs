import { a, adj, d, ddx, e, i, med, q, scene, st, t, visit } from './format.mjs'

const sources = "inv: Clinical features and topical treatment | psl: pp. 22–23, 174–176 | hc: 4.1–4.4 | cl: 4.1–4.5"
const explain = ({ de, tr, en }) => st('interpretation', sources, de, tr, en)
const combine = (...rows) => Object.fromEntries(['de', 'tr', 'en'].map(lang => [lang, rows.map(row => row[lang]).join(' · ')]))

// First matching condition governs both the return scene and its decision.
const complication = { picked: ['d02.a03'] }
const omission = {"not": {"tested": ["i01"]}}
const nextCare = [
    explain(t("Keine Dauersteroide in Falten.", "Kıvrımda sürekli steroid yok.", "Avoid maintenance fold steroids.")),
    explain(t("Hefen vor weiterer Hemmung prüfen.", "Steroid öncesi maya araştırın.", "Check yeast before further suppression.")),
    explain(t("Mazeration und Infektion abgrenzen.", "Maserasyon ve enfeksiyonu ayırın.", "Distinguish maceration from infection."))
  ]

export default visit({
  id: "sim-941", skill: "differential", level: "resident",
  patient: { who: t("Pflegehelferin, 48", "Bakım yardımcısı, kadın, 48", "Female care aide, 48"), visit: t("Rote Brustfalten", "Meme altı kızarıklığı", "Red breast folds") },
  opening: t("Das Puder klumpt beim Dienst. Ist das ansteckend für die Bewohner?", "Nöbette pudra topaklanıyor. Bakım evindekilere bulaşır mı?", "Powder cakes on shift. Could the residents catch this?"),
  history: [
    q("q01", "onset", "useful", t("Erster Ort?", "İlk yer?", "First site?"),
      t("Vor 5 Monaten unter beiden Brüsten.", "5 ay önce iki meme altında.", "Under both breasts 5 months ago."), "positive", t("Beginn vor 5 Monaten beidseits inframammär", "5 ay önce iki meme altında.", "Under both breasts 5 months ago.")),
    q("q02", "environment", "useful", t("Wann schlimmer?", "Ne zaman artıyor?", "When worse?"),
      t("Nach verschwitzten Doppelschichten.", "Terlediğim çift nöbet sonrası.", "After sweaty double shifts."), "positive", t("Verschlechterung nach Schwitzen im Dienst", "Terlediğim çift nöbet sonrası.", "After sweaty double shifts.")),
    q("q03", "symptoms", "key", t("Weitere Falten?", "Başka kıvrım?", "Other folds?"),
      t("Auch am Gesäßspalt eingerissen.", "Kalça arası da çatladı.", "A split in the natal cleft too."), "positive", t("Zusätzliche intergluteale Rhagade", "Kalça arası da çatladı.", "A split in the natal cleft too."), { why: explain(t("Mehrere Falten lenken über lokale Reibung hinaus.", "Çoklu kıvrım yalnız sürtünmeden fazlasını düşündürür.", "Multiple folds suggest more than local friction.")) }),
    q("q04", "medication", "useful", t("Letzte Creme?", "Son krem?", "Last cream?"),
      t("Die Tube aus der Hausarztpraxis.", "Aile hekiminin verdiği tüp.", "Tube from my GP."), "positive", t("Hausärztliche Vorverordnung", "Aile hekiminin verdiği tüp.", "Tube from my GP."), { med: "m01" }),
    q("q05", "adherence", "key", t("Wie lange konsequent?", "Düzenli süre?", "Consistent use?"),
      t("4 Wochen dünn zweimal täglich beidseits, dann wegen fehlender Wirkung gestoppt.", "4 hafta iki tarafa günde iki kez ince, faydasız diye kestim.", "Thinly twice daily both sides for 4 weeks, stopped for no effect."), "positive", t("4 Wochen zweimal täglich dünn beidseits, wegen Wirkungslosigkeit beendet", "4 hafta iki tarafa günde iki kez ince, faydasız diye kestim.", "Thinly twice daily both sides for 4 weeks, stopped for no effect."), { after: { asked: ["q04"] }, why: explain(t("Fehlende Wirkung schwächt reine Hefehypothese.", "Yanıtsızlık yalnız maya olasılığını azaltır.", "Failure weakens yeast-only explanation.")) }),
    q("q06", "previous", "useful", t("Was danach?", "Sonrasında?", "Then?"),
      t("Babypuder jeden Morgen.", "Her sabah bebek pudrası.", "Baby powder every morning."), "positive", t("Babypuder morgens", "Her sabah bebek pudrası.", "Baby powder every morning."), { after: { asked: ["q05"] } }),
    q("q07", "family", "useful", t("Hautprobleme zu Hause?", "Ailede cilt sorunu?", "Family skin issues?"),
      t("Mutter hatte schuppige Kopfhaut.", "Annemin saçı kepekliydi.", "Mum had scaly scalp."), "positive", t("Mütterlich Kopfhautschuppung", "Annemin saçı kepekliydi.", "Mum had scaly scalp.")),
    q("q08", "comorbid", "useful", t("Diabetes oder Antibiotika?", "Diyabet veya antibiyotik?", "Diabetes or antibiotics?"),
      t("Kein Zucker, keine Antibiotika.", "Şeker yok, antibiyotik yok.", "No diabetes or antibiotics."), "negative", t("Kein Diabetes, keine Antibiose", "Şeker yok, antibiyotik yok.", "No diabetes or antibiotics.")),
    q("q09", "symptoms", "useful", t("Geruch, Pusteln?", "Koku, püstül?", "Odour, pustules?"),
      t("Nur Brennen, kein Geruch oder Eiter.", "Sadece yanma, koku ve irin yok.", "Only burning, no smell or pus."), "negative", t("Brennen ohne Geruch oder Eiter", "Sadece yanma, koku ve irin yok.", "Only burning, no smell or pus.")),
    q("q10", "reproductive", "useful", t("Stillzeit oder Schwangerschaft?", "Emzirme veya gebelik?", "Nursing or pregnant?"),
      t("Weder noch.", "İkisi de yok.", "Neither applies."), "negative", t("Keine Stillzeit oder Schwangerschaft", "İkisi de yok.", "Neither applies."))
  ],
  meds: [
    med("m01", t("Clotrimazol", "Klotrimazol", "Clotrimazole"), "interpretation", "", [["ingredient", t("Clotrimazol", "Klotrimazol", "Clotrimazole")], ["form", t("1 % Creme", "%1 krem", "1% cream")], ["use", t("4 Wochen dünn zweimal täglich beidseits, dann wegen fehlender Wirkung gestoppt.", "4 hafta iki tarafa günde iki kez ince, faydasız diye kestim.", "Thinly twice daily both sides for 4 weeks, stopped for no effect."), "q05"]])
  ],
  exam: [
    e("e01", "useful", t("Inframammär", "Meme altı", "Inframammary"), [
      ["primary", "positive", t("Spiegelbildlich scharf begrenzte glänzend rote glatte Plaques, kaum Schuppen, keine Satelliten.", "Simetrik keskin sınırlı parlak kırmızı düz plaklar, skuam az, uydu yok.", "Mirrored sharply bounded shiny smooth red plaques, scant scale, no satellites.")]
    ]),
    e("e02", "useful", t("Rima ani", "İntergluteal oluk", "Natal cleft"), [
      ["secondary", "positive", t("Lineare oberflächliche Rhagade im roten Grund.", "Kırmızı zeminde yüzeyel çizgisel çatlak.", "Shallow linear fissure on red base.")]
    ]),
    e("e03", "useful", t("Kopfhaut und Nägel", "Saçlı deri ve tırnak", "Scalp and nails"), [
      ["distribution", "positive", t("Retroaurikulär weiß schuppende Plaque, einzelne Tüpfel.", "Kulak arkasında beyaz skuamlı plak, birkaç tırnak çukuru.", "White scaly retroauricular plaque, scattered nail pits.")]
    ])
  ],
  tests: [
    i("i01", "now", t("KOH vom feuchten Rand", "Nemli kenardan KOH", "Moist edge KOH"), "negative", t("Keine Pseudohyphen oder Sprosszellen.", "Psödohif ve tomurcuklanan hücre yok.", "No pseudohyphae or budding cells."),
      "supported", explain(t("Bei neuen Satelliten erneut beproben.", "Yeni uyduda tekrar örnekleyin.", "Resample if satellites appear."))),
    i("i02", "now", t("Wood-Licht", "Wood ışığı", "Wood lamp"), "negative", t("Keine korallenrote Fluoreszenz.", "Mercan kırmızısı floresans yok.", "No coral fluorescence."),
      "alternative", explain(t("Erythrasma weniger gestützt.", "Eritrazma daha az olası.", "Less support for erythrasma.")))
  ],
  steps: [
    d("d01", "differential", 1, [1, 1], t("Plaquetyp?", "Plak tipi?", "Plaque type?"), [
      a("a01", "supported", t("Inverse Psoriasis", "İnvers psoriasis", "Inverse psoriasis"),
        explain(t("Glanz, Symmetrie und Fernherd trotz wenig Schuppen.", "Az skuama rağmen parlaklık, simetri ve uzak odak.", "Shine, symmetry and distant plaque despite scant scale."))),
      a("a02", "incomplete", t("Candida-Intertrigo", "Kandidal intertrigo", "Candidal intertrigo"),
        explain(t("Satelliten fehlen, Azol blieb wirkungslos.", "Uydu yok, azol etkisiz.", "No satellites, azole ineffective."))),
      a("a03", "conditional", t("Irritative Intertrigo", "İrritan intertrigo", "Irritant intertrigo"),
        explain(t("Reibung verstärkt, Ohrbefund bleibt offen.", "Sürtünme artırır, kulağı açıklamaz.", "Friction contributes but cannot explain ear."))),
      a("a04", "conditional", t("Erythrasma", "Eritrazma", "Erythrasma"),
        explain(t("Eher bräunlich, korallenrote Fluoreszenz würde stützen.", "Daha kahverengi olur, mercan kırmızısı floresans destekler.", "Usually browner, coral fluorescence would support it.")))
    ]),
    d("d02", "management", 1, [1, 1], t("Intakte Brustfalte?", "Sağlam meme altı?", "Intact breast fold?"), [
      a("a01", "supported", t("Schwaches Lokalsteroid kurz einsetzen", "Kısa süreli hafif steroid", "Brief low-potency steroid"),
        explain(t("Falten erhöhen lokale Nebenwirkungsgefahr.", "Kıvrımda lokal yan etki riski yüksek.", "Folds increase local adverse effects."))),
      a("a02", "alternative", t("Steroidfreie Option besprechen", "Steroidsiz seçenek tartış", "Discuss nonsteroidal option"),
        explain(t("Calcineurinhemmer bei Rezidiven off-label erwägen.", "Nükste endikasyon dışı kalsinörin inhibitörü düşünülebilir.", "Consider off-label calcineurin inhibitor for relapse."))),
      a("a03", "unsafe", t("Clobetasol unter Folie", "Film altında klobetazol", "Clobetasol under film"),
        explain(t("Hohes Risiko für Striae.", "Stria riski yüksek.", "High striae risk.")))
    ]),
    d("d03", "counselling", 1, [1, 1], t("Im Dienst?", "Nöbette?", "During shifts?"), [
      a("a01", "supported", t("Trocken tupfen, Einlage wechseln", "Tamponla kurut, pedi değiştir", "Pat dry and change liner"),
        explain(t("Reibung und Feuchte reduzieren.", "Sürtünme ve nemi azaltın.", "Reduce friction and moisture."))),
      a("a02", "incomplete", t("Puder in dicker Schicht erneuern", "Kalın tabaka pudra tekrarla", "Reapply thick layers of powder"),
        explain(t("Klumpen können scheuern.", "Topaklar sürtebilir.", "Clumps can chafe.")))
    ]),
    d("d04", "followup", 1, [1, 1], t("Wann erneut testen?", "Ne zaman tekrar test?", "When to resample?"), [
      a("a01", "supported", t("Neue Randpusteln", "Yeni kenar püstülleri", "Fresh edge pustules"),
        explain(t("Superinfektion kann hinzukommen.", "Ek enfeksiyon gelişebilir.", "Secondary infection may develop."))),
      a("a02", "incomplete", t("Nur bei mehr Schuppen", "Yalnız skuam artarsa", "Only for extra scale"),
        explain(t("Pusteln verändern die Differenzialdiagnose.", "Püstül ayırıcı tanıyı değiştirir.", "Pustules change the differential.")))
    ]),
    d("d05", "followup", 2, [1, 1], t("Wie reagieren Sie auf diesen Verlauf?", "Bu seyirde ne yaparsınız?", "How would you act on this course?"), [
      a("a01", "supported", t("Creme beenden", "Kremi kes", "Stop cream"),
        nextCare[0], { adjust: [adj(complication, "incomplete", nextCare[2]), adj(omission, "incomplete", nextCare[1])] }),
      a("a02", "incomplete", t("KOH und Kultur", "KOH ve kültür", "KOH and culture"),
        nextCare[0], { adjust: [adj(complication, "incomplete", nextCare[2]), adj(omission, "supported", nextCare[1])] }),
      a("a03", "incomplete", t("Okklusion stoppen, Wunde prüfen", "Örtüyü kaldır, yarayı incele", "Stop occlusion, inspect wound"),
        nextCare[0], { adjust: [adj(complication, "supported", nextCare[2]), adj(omission, "incomplete", nextCare[1])] })
    ])
  ],
  followup: { delayDays: 10, when: t("Kontrolle nach 10 Tagen", "10 gün sonra kontrol", "Review after 10 days"), scenes: [
    scene("s01", complication, t("Unter Folie wund geworden.", "Film altında yara açıldı.", "Sore beneath film."), [
      ["neutral", t("1 cm Erosion links.", "Solda 1 cm erozyon.", "Left 1 cm erosion.")]
    ]),
    scene("s02", omission, t("Keine Mikroskopie, jetzt Satelliten.", "Mikroskopi yok, yeni uydular.", "No microscopy, new satellites."), [
      ["neutral", t("6 kleine Pusteln am Rand.", "Kenarda 6 küçük püstül.", "6 tiny edge pustules.")]
    ]),
    scene("s03", null, t("Kein Brennen im Dienst.", "Nöbette yanma yok.", "No burning at work."), [
      ["neutral", t("Nur blassrosa Restfläche.", "Hafif pembe alan kaldı.", "Faint pink residue only.")]
    ])
  ] },
  report: {
    objective: t("Faltenbefall erkennen", "Kıvrım tutulumunu tanı", "Recognise fold disease"),
    second: t("Reibung und Feuchte reduzieren.", "Sürtünme ve nemi azaltın.", "Reduce friction and moisture."),
    takeaway: explain(t("Feuchte verdeckt die typische Schuppung.", "Nem tipik skuamı gizler.", "Moisture masks typical scale.")),
    summary: explain(combine(t("Pflegehelferin, 48", "Bakım yardımcısı, kadın, 48", "Female care aide, 48"), t("Rote Brustfalten", "Meme altı kızarıklığı", "Red breast folds"), t("Inverse Psoriasis", "İnvers psoriasis", "Inverse psoriasis"))),
    diagnosis: explain(combine(t("Inverse Psoriasis", "İnvers psoriasis", "Inverse psoriasis"), t("Glanz, Symmetrie und Fernherd trotz wenig Schuppen.", "Az skuama rağmen parlaklık, simetri ve uzak odak.", "Shine, symmetry and distant plaque despite scant scale."))),
    exam: explain(t("Glanz, Symmetrie und Fernherd trotz wenig Schuppen.", "Az skuama rağmen parlaklık, simetri ve uzak odak.", "Shine, symmetry and distant plaque despite scant scale.")),
    medication: explain(t("Bei fehlenden Infektzeichen hier Hydrocortison 0,5 % Creme einmal täglich dünn inframammär für 5 Tage, nicht auf Rhagaden.", "Enfeksiyon bulgusu yoksa burada %0,5 hidrokortizon krem meme altına günde bir ince 5 gün, çatlağa değil.", "If no infection here, hydrocortisone 0.5% cream thinly once daily under breasts for 5 days, avoid fissures.")),
    differentials: [
      ddx(t("Candida-Intertrigo", "Kandidal intertrigo", "Candidal intertrigo"), explain(t("Satelliten fehlen, Azol blieb wirkungslos.", "Uydu yok, azol etkisiz.", "No satellites, azole ineffective."))),
      ddx(t("Irritative Intertrigo", "İrritan intertrigo", "Irritant intertrigo"), explain(t("Reibung verstärkt, Ohrbefund bleibt offen.", "Sürtünme artırır, kulağı açıklamaz.", "Friction contributes but cannot explain ear."))),
      ddx(t("Erythrasma", "Eritrazma", "Erythrasma"), explain(t("Eher bräunlich, korallenrote Fluoreszenz würde stützen.", "Daha kahverengi olur, mercan kırmızısı floresans destekler.", "Usually browner, coral fluorescence would support it.")))
    ],
    safety: [explain(t("Nicht bei Mykose oder Überempfindlichkeit, bei Verschlechterung sofort kontrollieren.", "Mikoz ve aşırı duyarlılıkta kullanmayın, kötüleşirse hemen kontrol.", "Avoid in mycosis or hypersensitivity, prompt review if worse."))],
    detail: [explain(t("Falten erhöhen lokale Nebenwirkungsgefahr.", "Kıvrımda lokal yan etki riski yüksek.", "Folds increase local adverse effects."))],
    followup: explain(t("Superinfektion kann hinzukommen.", "Ek enfeksiyon gelişebilir.", "Secondary infection may develop.")),
    changes: nextCare[2],
    reconsider: nextCare[1]
  },
  gaps: [t("Off-label-Erhaltung bei Rückfall?", "Nükste endikasyon dışı idame?", "Off-label maintenance for relapse?")]
})
