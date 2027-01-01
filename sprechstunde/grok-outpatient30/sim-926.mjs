import { a, adj, d, ddx, e, i, med, q, scene, st, t, visit } from './format.mjs'

const sources = "metro: 4.1–4.4 | ro: pp. 24, 29, 35 (expired) | iv: 4.1–4.6 | mo: 4.1–4.4"
const explain = ({ de, tr, en }) => st('interpretation', sources, de, tr, en)
const combine = (...rows) => Object.fromEntries(['de', 'tr', 'en'].map(lang => [lang, rows.map(row => row[lang]).join(' · ')]))

// First matching condition governs both the return scene and its decision.
const complication = { picked: ['d02.a03'] }
const omission = {"not": {"asked": ["q04"]}}
const switched = { picked: ['d02.a02'] }
const refractory = explain(t("Metronidazol wegen fehlender Besserung beenden. Nach dokumentierter Unverträglichkeit und ausreichendem Zweitversuch Diagnose prüfen und systemische Therapie besprechen.", "Yanıt yokluğunda metronidazolü kesin. Belgeli intolerans ve yeterli ikinci deneme sonrası tanıyı gözden geçirip sistemik tedaviyi konuşun.", "Stop ineffective metronidazole. After documented intolerance and an adequate second trial, reassess diagnosis and discuss systemic therapy."))
const nextCare = [
    explain(t("Die Entzündung spricht an.", "İnflamasyon geriliyor.", "Inflammation is responding.")),
    explain(t("Fehlanwendung vor Neubeginn oder Wechsel klären.", "Yeni kür veya değişim öncesi hatayı düzeltin.", "Correct technique before a new course or switch.")),
    explain(t("Steroidprovokation verändert den Schweregrad.", "Steroid alevlenmesi şiddeti değiştirir.", "Steroid flare changes severity."))
  ]

export default visit({
  id: "sim-926", skill: "followup", level: "resident",
  patient: { who: t("Apothekerin, 52", "Eczacı, kadın, 52", "Female pharmacist, 52"), visit: t("Pusteln trotz Creme", "Kreme rağmen püstüller", "Pustules despite cream") },
  opening: t("Ich erkläre täglich Salben und meine eigene hilft nicht. Brauche ich Tabletten?", "Herkese krem anlatıyorum, kendiminki işe yaramıyor. Hap mı gerek?", "I counsel people on creams all day and mine fails. Do I need tablets?"),
  history: [
    q("q01", "onset", "useful", t("Seit wann rote Wangen?", "Yanaklar ne zamandır kırmızı?", "When did redness start?"),
      t("Seit 2 Jahren, anfangs nur kurz.", "2 yıldır, önce geçiciydi.", "2 years ago, initially transient."), "positive", t("Seit 2 Jahren initial flüchtige Rötung", "2 yıldır, önce geçiciydi.", "2 years ago, initially transient.")),
    q("q02", "environment", "useful", t("Auslöser?", "Neler tetikliyor?", "Triggers?"),
      t("Sauna und heißer Tee.", "Sauna ve sıcak çay.", "Sauna and hot tea."), "positive", t("Sauna und heißer Tee als Trigger", "Sauna ve sıcak çay.", "Sauna and hot tea.")),
    q("q03", "medication", "key", t("Was steht im Rezept?", "Reçetede ne var?", "Prescription details?"),
      t("Ivermectin abends seit 10 Tagen.", "10 gündür akşam ivermektin.", "Evening ivermectin for 10 days."), "positive", t("Ivermectin vor 10 Tagen begonnen", "10 gündür akşam ivermektin.", "Evening ivermectin for 10 days."), { med: "m01", why: explain(t("Zehn Tage reichen zur Erfolgsbewertung nicht.", "On gün etkinlik için kısa.", "Ten days cannot establish failure.")) }),
    q("q04", "application", "key", t("Wie verteilen Sie es?", "Nasıl yayıyorsunuz?", "Show me your technique?"),
      t("Mit Wattestäbchen nur auf Eiterpunkte.", "Pamuklu çubukla sadece irinli uçlara.", "Cotton bud on pus tips only."), "positive", t("Punktuell per Wattestäbchen", "Pamuklu çubukla sadece irinli uçlara.", "Cotton bud on pus tips only."), { after: { asked: ["q03"] }, why: explain(t("Punkttherapie lässt Entzündungsfelder aus.", "Noktasal uygulama iltihaplı alanı atlar.", "Spot dosing misses affected fields.")) }),
    q("q05", "adherence", "useful", t("Wie viele Anwendungen?", "Kaç uygulama?", "How many doses?"),
      t("6, dann Pause wegen Brennen.", "6, sonra yanma yüzünden ara.", "6 then stopped for burning."), "positive", t("Pause nach 6 Anwendungen wegen Brennen", "6, sonra yanma yüzünden ara.", "6 then stopped for burning."), { after: { asked: ["q04"] } }),
    q("q06", "adverse", "useful", t("Wann brennt es?", "Ne zaman yanıyor?", "When does it sting?"),
      t("Schon nach Alkoholtoner, auch ohne Creme.", "Kremsiz de alkollü tonikten sonra.", "Even after alcohol toner alone."), "positive", t("Brennen bereits nach alkoholischem Toner", "Kremsiz de alkollü tonikten sonra.", "Even after alcohol toner alone."), { after: { asked: ["q05"] } }),
    q("q07", "symptoms", "safety", t("Augenbeschwerden oder Sehstörung?", "Göz şikâyeti veya görme sorunu?", "Eye or vision symptoms?"),
      t("Kein Sandgefühl, Schmerz oder Lichtscheu. Sehe gut.", "Batma, ağrı, fotofobi yok. İyi görüyorum.", "No grit, pain or photophobia. Vision fine."), "negative", t("Kein Fremdkörpergefühl, Schmerz, Visusverlust oder Lichtscheu", "Batma, ağrı, fotofobi yok. İyi görüyorum.", "No grit, pain or photophobia. Vision fine."), { why: explain(t("Augenschmerz verlangt rasche Abklärung.", "Göz ağrısı hızlı değerlendirme gerektirir.", "Eye pain needs prompt assessment.")) }),
    q("q08", "previous", "useful", t("Weitere Gesichtspräparate?", "Başka yüz ürünü?", "Other facial products?"),
      t("Nur Sonnenschutz, kein Kortison.", "Sadece güneş koruyucu, kortizon yok.", "Sunscreen only, no steroids."), "negative", t("Sonnenschutz, kein Kortison", "Sadece güneş koruyucu, kortizon yok.", "Sunscreen only, no steroids.")),
    q("q09", "reproductive", "useful", t("Schwangerschaft oder Stillzeit?", "Gebelik veya emzirme?", "Pregnant or nursing?"),
      t("Postmenopausal, stille nicht.", "Menopozdayım, emzirmiyorum.", "Postmenopausal, not nursing."), "negative", t("Postmenopausal, nicht stillend", "Menopozdayım, emzirmiyorum.", "Postmenopausal, not nursing.")),
    q("q10", "comorbid", "useful", t("Medikamente, Unverträglichkeiten?", "İlaç, intolerans?", "Medicines or intolerance?"),
      t("Keine Dauermittel oder bekannten Reaktionen.", "Sürekli ilaç veya bilinen reaksiyon yok.", "No ongoing medicines or known reactions."), "negative", t("Keine Dauermedikation oder bekannten Reaktionen", "Sürekli ilaç veya bilinen reaksiyon yok.", "No ongoing medicines or known reactions.")),
    q("q11", "symptoms", "useful", t("Bleibt die Farbe zwischen Hitzeschüben?", "Basmalardan sonra kızarıklık kalıyor mu?", "Any redness between flushes?"),
      t("Seit dem Sommer ist die Nase auch morgens rot.", "Yazdan beri sabah da burnum kırmızı.", "Since summer my nose is red even in the morning."), "positive", t("Seit Sommer persistierende nasale Rötung", "Yazdan beri sabah da burnum kırmızı.", "Since summer my nose is red even in the morning."), { after: { asked: ["q01"] } })
  ],
  meds: [
    med("m01", t("Ivermectin", "İvermektin", "Ivermectin"), "interpretation", "", [["ingredient", t("Ivermectin", "İvermektin", "Ivermectin")], ["form", t("10 mg/g Creme", "10 mg/g krem", "10 mg/g cream")], ["use", t("Mit Wattestäbchen nur auf Eiterpunkte.", "Pamuklu çubukla sadece irinli uçlara.", "Cotton bud on pus tips only."), "q04"], ["response", t("6, dann Pause wegen Brennen.", "6, sonra yanma yüzünden ara.", "6 then stopped for burning."), "q05"]])
  ],
  exam: [
    e("e01", "key", t("Gesicht auszählen", "Yüzde sayım", "Facial count"), [
      ["primary", "positive", t("Beide Wangen und Nase dauerhaft rot mit feinen Gefäßen, 18 Papeln, 6 Pusteln.", "İki yanak ve burunda kalıcı eritem, ince damarlar, 18 papül, 6 püstül.", "Persistent red cheeks and nose with fine vessels, 18 papules, 6 pustules.")]
    ], { why: explain(t("Zahl und Rötung getrennt verfolgen.", "Sayıyla eritemi ayrı izleyin.", "Track count separately from redness.")) }),
    e("e02", "useful", t("Stirn und Kinn", "Alın ve çene", "Forehead and chin"), [
      ["surface", "negative", t("Keine Komedonen oder perioralen Gruppen.", "Komedon veya perioral kümelenme yok.", "No comedones or perioral clusters.")]
    ]),
    e("e03", "useful", t("Lider", "Kapaklar", "Lids"), [
      ["eyes", "negative", t("Lidränder reizlos, Bindehaut blass.", "Kapak kenarı sakin, konjonktiva soluk.", "Quiet margins, pale conjunctiva.")]
    ])
  ],
  tests: [
    i("i01", "now", t("DLQI", "DLQI", "DLQI"), "positive", t("DLQI 9/30", "DLQI 9/30", "DLQI 9/30"),
      "supported", explain(t("Gesichtsbefall belastet im Kundenkontakt.", "Yüz tutulumu müşteri ilişkisini etkiliyor.", "Facial lesions affect customer interactions."))),
    i("i02", "none", t("Pustelkultur", "Püstül kültürü", "Pustule culture"), "unavailable", t("Kein Abstrich versandt.", "Sürüntü gönderilmedi.", "No swab sent."),
      "unnecessary", explain(t("Bei atypisch monomorphen Pusteln neu prüfen.", "Atipik tek tip püstüllerde düşünün.", "Revisit for atypical monomorphic pustules.")))
  ],
  steps: [
    d("d01", "differential", 1, [1, 1], t("Führendes Bild?", "Ön tanı?", "Leading pattern?"), [
      a("a01", "supported", t("Papulopustulöse Rosazea", "Papülopüstüler rozase", "Papulopustular rosacea"),
        explain(t("Flush und zentrale Papulopusteln ohne Komedonen.", "Komedonsuz santral papülopüstüller ve flushing.", "Flushing and central papulopustules without comedones."))),
      a("a02", "incomplete", t("Entzündliche Erwachsenenakne", "İnflamatuvar erişkin aknesi", "Inflammatory adult acne"),
        explain(t("Komedonen würden Akne stützen.", "Komedon akneyi desteklerdi.", "Comedones would favour acne."))),
      a("a03", "incomplete", t("Periorifizielle Dermatitis", "Periorifisyal dermatit", "Periorificial dermatitis"),
        explain(t("Mundumgebung ausgespart.", "Ağız çevresi korunmuş.", "Perioral area spared."))),
      a("a04", "conditional", t("Steroidinduzierte Rosazea", "Steroide bağlı rozase", "Steroid-induced rosacea"),
        explain(t("Ohne entsprechende Vorbehandlung fehlt der Auslöser.", "Steroid öyküsü yoksa tetikleyici eksik.", "No supporting topical steroid exposure.")))
    ]),
    d("d02", "management", 1, [1, 1], t("Nach Beruhigung der Haut?", "Cilt yatışınca?", "Once irritation settles?"), [
      a("a01", "supported", t("Ivermectin flächig neu beginnen", "İvermektini alana yeniden başla", "Restart field ivermectin"),
        explain(t("Toner weglassen. Bei erneuter starker Reaktion absetzen und untersuchen.", "Toniği bırakın. Şiddetli reaksiyon tekrarlarsa kesip inceleyin.", "Remove toner. Stop and examine if marked irritation recurs."))),
      a("a02", "alternative", t("Bei Unverträglichkeit lokal wechseln", "İntoleransta başka topikal seç", "Switch topical if intolerant"),
        explain(t("Metronidazol ist eine Option bei reproduzierbarer Reizung.", "Tekrarlayan tahrişte metronidazol düşünülebilir.", "Metronidazole is an option for reproducible irritation."))),
      a("a03", "unsafe", t("Mometason gegen Gesichtsrötung", "Yüz eritemine mometazon", "Facial mometasone for redness"),
        explain(t("Bei fazialer Rosazea kontraindiziert.", "Yüz rozasesinde kontrendike.", "Contraindicated in facial rosacea.")))
    ]),
    d("d03", "counselling", 1, [1, 1], t("Wann oral eskalieren?", "Ne zaman oral tedavi?", "Oral escalation?"), [
      a("a01", "supported", t("Bei schwerem oder refraktärem Verlauf", "Ağır veya dirençli seyirde", "Severe or refractory disease"),
        explain(t("Dann Doxycyclin nach eigener Sicherheitsprüfung diskutieren. Leitlinie abgelaufen.", "O zaman güvenlik kontrolüyle doksisiklini tartışın. Kılavuzun süresi doldu.", "Then discuss doxycycline after safety checks. Guideline expired."))),
      a("a02", "incomplete", t("Nach erster Woche mit Restpusteln", "İlk hafta sonunda püstül kalırsa", "Residual pustules after week one"),
        explain(t("Zu früh für Therapieresistenz.", "Direnç demek için erken.", "Premature to infer resistance."))),
      a("a03", "incomplete", t("Bei isoliertem Flush trotz Rückgang der Pusteln", "Püstüller geçerken yalnız flushing kalırsa", "Persistent flushing after pustules resolve"),
        explain(t("Die orale Entzündungstherapie zielt primär auf Papeln und Pusteln.", "Oral antiinflamatuvarlar öncelikle papül ve püstülü hedefler.", "Oral anti-inflammatory therapy primarily targets papules and pustules.")))
    ]),
    d("d04", "followup", 1, [1, 1], t("Bei neuem schmerzhaftem roten Auge?", "Yeni ağrılı kırmızı gözde?", "New painful red eye?"), [
      a("a01", "supported", t("Heute augenärztlich vorstellen", "Bugün göz hekimine yönlendir", "Same-day eye assessment"),
        explain(t("Hornhautbeteiligung vor der Hautkontrolle ausschließen.", "Cilt kontrolünü beklemeden kornea tutulumunu dışlayın.", "Exclude corneal disease before skin review."))),
      a("a02", "unsafe", t("Tränenersatz bis zum Hauttermin", "Cilt kontrolüne dek suni gözyaşı", "Lubricants until skin review"),
        explain(t("Schmerz passt nicht zu bloßer Trockenheit als sicherer Annahme.", "Ağrıyı kuruluğa bağlamak riskli.", "Assuming simple dryness risks delay.")))
    ]),
    d("d05", "followup", 2, [1, 1], t("Wie reagieren Sie auf diesen Verlauf?", "Bu seyirde ne yaparsınız?", "How would you act on this course?"), [
      a("a01", "supported", t("Zyklus beenden, Flush separat beraten", "Kürü tamamla, flushing için danışmanlık", "Finish course, address flushing"),
        nextCare[0], { adjust: [adj(complication, "incomplete", nextCare[2]), adj(omission, "incomplete", nextCare[1]), adj(switched, "incomplete", refractory)] }),
      a("a02", "incomplete", t("Technik zeigen, erfolglosen Kurs stoppen", "Tekniği göster, yanıtsız kürü kes", "Demonstrate use, stop failed course"),
        nextCare[0], { adjust: [adj(complication, "incomplete", nextCare[2]), adj(omission, "supported", nextCare[1]), adj(switched, "incomplete", refractory)] }),
      a("a03", "incomplete", t("Steroid beenden, Eskalation prüfen", "Steroidi sonlandır, basamak artırmayı değerlendir", "Withdraw steroid, assess escalation"),
        nextCare[0], { adjust: [adj(complication, "supported", nextCare[2]), adj(omission, "incomplete", nextCare[1]), adj(switched, "incomplete", refractory)] }),
      a("a04", "conditional", t("Orale Therapie nach Zweitversuch prüfen", "İkinci deneme sonrası oral tedaviyi değerlendir", "Assess oral therapy after second trial"),
        explain(t("Zuvor tatsächliche Anwendungsdauer und Verträglichkeit klären.", "Önce gerçek süre ve toleransı netleştirin.", "Check actual exposure and tolerance first.")),
        { adjust: [adj(omission, "incomplete", nextCare[1]), adj(switched, "supported", refractory)] })
    ])
  ],
  followup: { delayDays: 90, when: t("Kontrolle nach 90 Tagen", "90 gün sonra kontrol", "Review after 90 days"), scenes: [
    scene("s01", complication, t("Nach Mometason zunächst blasser, dann Schub.", "Mometazonla önce solma sonra alevlenme.", "Initial fading then flare after mometasone."), [
      ["neutral", t("36 Papulopusteln und Brennen.", "36 papülopüstül ve yanma.", "36 papulopustules and burning.")]
    ]),
    scene("s02", omission, t("Sie behandelt weiterhin nur einzelne Pusteln.", "Hâlâ noktasal sürüyor.", "Still spot treating."), [
      ["neutral", t("20 entzündliche Läsionen.", "20 inflamatuvar lezyon.", "20 inflammatory lesions.")]
    ]),
    scene("s04", switched, t("Auch ohne Toner erneut starkes Brennen unter Ivermectin. Nach Wechsel laut Tagebuch 12 Wochen Metronidazol 0,75 % Creme morgens und abends dünn flächig angewandt.", "Toniksiz de ivermektinle tekrar şiddetli yanma. Günlüğe göre değişim sonrası 12 hafta %0,75 metronidazol krem sabah akşam ince tabaka halinde alana uygulanmış.", "Marked burning recurred with ivermectin even off toner. Diary documents consistent field treatment with metronidazole 0.75% cream thinly morning and evening for 12 weeks after switching."), [
      ["positive", t("Noch 17 Papeln und 7 Pusteln, keine Augenbeschwerden.", "Hâlâ 17 papül ve 7 püstül, göz belirtisi yok.", "Still 17 papules and 7 pustules, no eye symptoms.")]
    ]),
    scene("s03", null, t("Flächige Anwendung vertragen.", "Alan tedavisini tolere etti.", "Field therapy tolerated."), [
      ["neutral", t("4 Papeln, keine Pusteln, Flush bleibt.", "4 papül, püstül yok, flushing sürüyor.", "4 papules, no pustules, flush persists.")]
    ])
  ] },
  report: {
    objective: t("Exposition vor Versagen prüfen", "Başarısızlıktan önce kullanımı sorgula", "Check exposure before failure"),
    second: t("Dann Doxycyclin nach eigener Sicherheitsprüfung diskutieren. Leitlinie abgelaufen.", "O zaman güvenlik kontrolüyle doksisiklini tartışın. Kılavuzun süresi doldu.", "Then discuss doxycycline after safety checks. Guideline expired."),
    takeaway: explain(t("Sechs Punktanwendungen sind kein adäquater Therapieversuch.", "Altı noktasal uygulama yeterli deneme sayılmaz.", "Six spot applications are inadequate exposure.")),
    summary: explain(combine(t("Apothekerin, 52", "Eczacı, kadın, 52", "Female pharmacist, 52"), t("Pusteln trotz Creme", "Kreme rağmen püstüller", "Pustules despite cream"), t("Papulopustulöse Rosazea", "Papülopüstüler rozase", "Papulopustular rosacea"))),
    diagnosis: explain(combine(t("Papulopustulöse Rosazea", "Papülopüstüler rozase", "Papulopustular rosacea"), t("Flush und zentrale Papulopusteln ohne Komedonen.", "Komedonsuz santral papülopüstüller ve flushing.", "Flushing and central papulopustules without comedones."))),
    exam: explain(t("Flush und zentrale Papulopusteln ohne Komedonen.", "Komedonsuz santral papülopüstüller ve flushing.", "Flushing and central papulopustules without comedones.")),
    medication: explain(t("Ivermectin 10 mg/g Creme täglich je eine Erbse für Stirn, Nase, Kinn und jede Wange dünn verteilen. Bis 4 Monate, bei fehlender Besserung nach 3 Monaten stoppen.", "İvermektin 10 mg/g kremi günlük alın, burun, çene ve her yanağa birer bezelye kadar ince yayın. En çok 4 ay, 3 ayda düzelme yoksa kesin.", "Ivermectin 10 mg/g cream daily, one pea each for forehead, nose, chin and each cheek, spread thinly. Up to 4 months, stop at 3 months if no improvement.")),
    differentials: [
      ddx(t("Entzündliche Erwachsenenakne", "İnflamatuvar erişkin aknesi", "Inflammatory adult acne"), explain(t("Komedonen würden Akne stützen.", "Komedon akneyi desteklerdi.", "Comedones would favour acne."))),
      ddx(t("Periorifizielle Dermatitis", "Periorifisyal dermatit", "Periorificial dermatitis"), explain(t("Mundumgebung ausgespart.", "Ağız çevresi korunmuş.", "Perioral area spared."))),
      ddx(t("Steroidinduzierte Rosazea", "Steroide bağlı rozase", "Steroid-induced rosacea"), explain(t("Ohne entsprechende Vorbehandlung fehlt der Auslöser.", "Steroid öyküsü yoksa tetikleyici eksik.", "No supporting topical steroid exposure.")))
    ],
    safety: [explain(t("Augen und Schleimhäute aussparen, nicht bei Überempfindlichkeit, Schwangerschaft meiden, starke CYP3A4-Hemmer prüfen.", "Göz ve mukozadan uzak tutun, aşırı duyarlılıkta kullanmayın, gebelikte kaçının, güçlü CYP3A4 inhibitörlerini kontrol edin.", "Avoid eyes and mucosa, exclude hypersensitivity, avoid in pregnancy and check strong CYP3A4 inhibitors."))],
    detail: [explain(t("Toner weglassen. Bei erneuter starker Reaktion absetzen und untersuchen.", "Toniği bırakın. Şiddetli reaksiyon tekrarlarsa kesip inceleyin.", "Remove toner. Stop and examine if marked irritation recurs."))],
    followup: explain(t("Hornhautbeteiligung vor der Hautkontrolle ausschließen.", "Cilt kontrolünü beklemeden kornea tutulumunu dışlayın.", "Exclude corneal disease before skin review.")),
    changes: nextCare[2],
    reconsider: nextCare[1]
  },
  gaps: [t("Aktueller Ersatz für 013-065?", "013-065 yerine güncel kaynak?", "Successor to 013-065?")]
})
