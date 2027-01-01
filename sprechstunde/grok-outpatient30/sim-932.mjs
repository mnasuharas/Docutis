import { a, adj, d, ddx, e, i, med, q, scene, st, t, visit } from './format.mjs'

const sources = "eye: Allergens, patch testing, avoidance | ha: pp. 7–8, 15–17, 42 | mo: 4.1–4.4"
const explain = ({ de, tr, en }) => st('interpretation', sources, de, tr, en)
const combine = (...rows) => Object.fromEntries(['de', 'tr', 'en'].map(lang => [lang, rows.map(row => row[lang]).join(' · ')]))

// First matching condition governs both the return scene and its decision.
const complication = { picked: ['d02.a03'] }
const omission = {"not": {"tested": ["i01"]}}
const nextCare = [
    explain(t("Test und Karenz stützen Relevanz.", "Test ve kaçınma ilişkiyi destekler.", "Testing and avoidance support relevance.")),
    explain(t("Auch ätherische Öle enthalten Duftstoffe.", "Uçucu yağlar da koku maddesi içerir.", "Essential oils also contain fragrances.")),
    explain(t("Ursache am Auge offen, Untersuchung dringend.", "Göz nedeni belirsiz, acil muayene.", "Ocular cause unknown, urgent examination."))
  ]

export default visit({
  id: "sim-932", skill: "history", level: "resident",
  patient: { who: t("Bürokauffrau, 44", "Ofis çalışanı, kadın, 44", "Female clerk, 44"), visit: t("Schuppende Lider", "Kepekli kapaklar", "Scaly lids") },
  opening: t("Schon wieder dicke Augen am Montag. Ich schminke mich gar nicht mehr.", "Pazartesi yine şiş gözler. Makyajı bile bıraktım.", "Puffy eyes again on Monday. I even gave up makeup."),
  history: [
    q("q01", "onset", "useful", t("Seit wann montags?", "Ne zamandır pazartesileri?", "Since when on Mondays?"),
      t("Seit 2 Monaten nach dem Wochenende.", "2 aydır hafta sonu sonrası.", "After weekends for 2 months."), "positive", t("Seit 2 Monaten nach Wochenenden", "2 aydır hafta sonu sonrası.", "After weekends for 2 months.")),
    q("q02", "environment", "key", t("Sonntagsritual?", "Pazar rutini?", "Sunday routine?"),
      t("Haarmaske mit Parfüm, dann Haare ausspülen.", "Parfümlü saç maskesi ardından durulama.", "Fragranced hair mask then rinsing."), "positive", t("Parfümierte Haarmaske sonntags", "Parfümlü saç maskesi ardından durulama.", "Fragranced hair mask then rinsing."), { why: explain(t("Auch ablaufende Produkte erreichen die Lider.", "Akan ürün de kapağa ulaşır.", "Runoff can reach lids.")) }),
    q("q03", "environment", "useful", t("Wie spülen Sie?", "Nasıl duruluyorsunuz?", "How do you rinse?"),
      t("Kopf nach vorn, Schaum im Gesicht.", "Baş önde, köpük yüzümde.", "Head forward, foam on my face."), "positive", t("Schaum im Gesicht beim Spülen", "Baş önde, köpük yüzümde.", "Head forward, foam on my face."), { after: { asked: ["q02"] } }),
    q("q04", "previous", "useful", t("Kosmetikpause?", "Kozmetiğe ara?", "Cosmetic break?"),
      t("4 Wochen ohne Mascara, unverändert.", "4 hafta maskarasız değişmedi.", "4 weeks off mascara, unchanged."), "positive", t("4 Wochen Mascarakarenz erfolglos", "4 hafta maskarasız değişmedi.", "4 weeks off mascara, unchanged.")),
    q("q05", "medication", "useful", t("Welche Augentropfen?", "Hangi damla?", "Eye drops?"),
      t("Konservierungsmittelfreie Einzeldosen.", "Koruyucusuz tek doz.", "Preservative-free units."), "positive", t("Konservierungsmittelfreie Einzeldosen", "Koruyucusuz tek doz.", "Preservative-free units."), { med: "m01" }),
    q("q06", "application", "useful", t("Anwendung?", "Kullanım?", "Use?"),
      t("Seit einem Jahr morgens je ein Tropfen, hilft bei Trockenheit.", "Bir yıldır sabah birer damla, kuruluğa iyi geliyor.", "One drop each morning per eye for a year, helps dryness."), "positive", t("Seit einem Jahr morgens je ein Tropfen mit gutem Effekt", "Bir yıldır sabah birer damla, kuruluğa iyi geliyor.", "One drop each morning per eye for a year, helps dryness."), { after: { asked: ["q05"] } }),
    q("q07", "symptoms", "safety", t("Schmerz, Lichtscheu, Sehänderung?", "Ağrı, fotofobi, görme değişimi?", "Pain, photophobia or visual change?"),
      t("Nichts davon, nur Jucken.", "Hiçbiri yok, sadece kaşıntı.", "None, only itch."), "negative", t("Juckreiz ohne Schmerz, Lichtscheu oder Visusstörung", "Hiçbiri yok, sadece kaşıntı.", "None, only itch."), { why: explain(t("Warnsymptome erfordern Augenuntersuchung.", "Alarm belirtileri göz muayenesi gerektirir.", "Red flags require eye examination.")) }),
    q("q08", "occupation", "useful", t("Bildschirmzeiten?", "Ekran süresi?", "Screen time?"),
      t("Unter der Woche 7 Stunden täglich.", "Hafta içi günde 7 saat.", "7 hours each weekday."), "positive", t("Werktags 7 Stunden Bildschirmarbeit", "Hafta içi günde 7 saat.", "7 hours each weekday.")),
    q("q09", "family", "useful", t("Beugenprobleme?", "Kıvrım döküntüsü?", "Flexural disease?"),
      t("Auch als Kind nie.", "Çocukken bile yoktu.", "Never even as a child."), "negative", t("Keine Beugenanamnese", "Çocukken bile yoktu.", "Never even as a child.")),
    q("q10", "contacts", "useful", t("Neue Nagelprodukte?", "Yeni tırnak ürünü?", "New nail products?"),
      t("Keine, ich trage Naturnägel.", "Yok, tırnaklarım doğal.", "None, natural nails."), "negative", t("Keine Nagelkosmetik", "Yok, tırnaklarım doğal.", "None, natural nails.")),
    q("q11", "environment", "useful", t("Steht ein Duftstoff auf dem Etikett?", "Etikette koku maddesi var mı?", "Fragrance on the label?"),
      t("Auf dem Handyfoto lese ich Geraniol.", "Telefon fotoğrafında geraniol yazıyor.", "I can read geraniol on the phone photo."), "positive", t("Geraniol auf Etikettfoto", "Telefon fotoğrafında geraniol yazıyor.", "I can read geraniol on the phone photo."), { after: { asked: ["q02"] } })
  ],
  meds: [
    med("m01", t("Natriumhyaluronat", "Sodyum hiyalüronat", "Sodium hyaluronate"), "interpretation", "", [["ingredient", t("Natriumhyaluronat", "Sodyum hiyalüronat", "Sodium hyaluronate")], ["form", t("0,1 % Augentropfen", "%0,1 göz damlası", "0.1% eye drops")], ["use", t("Seit einem Jahr morgens je ein Tropfen, hilft bei Trockenheit.", "Bir yıldır sabah birer damla, kuruluğa iyi geliyor.", "One drop each morning per eye for a year, helps dryness."), "q06"]])
  ],
  exam: [
    e("e01", "useful", t("Lider und Bulbi", "Kapak ve göz", "Lids and globes"), [
      ["eyes", "positive", t("Beide Oberlider rosa geschwollen mit feinen Schuppen, Bindehaut reizfrei.", "İki üst kapak pembe şiş ve ince skuamlı, konjonktiva sakin.", "Pink swollen upper lids bilaterally with fine scale, quiet conjunctiva.")]
    ]),
    e("e02", "useful", t("Wimpernränder", "Kirpik dipleri", "Lash lines"), [
      ["surface", "negative", t("Keine Krusten oder Manschetten.", "Krut ve manşet yok.", "No crusts or collarettes.")]
    ]),
    e("e03", "useful", t("Ohren und Haaransatz", "Kulak ve saç çizgisi", "Ears and hairline"), [
      ["distribution", "positive", t("Kleine rote Schuppenherde hinter beiden Ohren.", "İki kulak arkasında küçük kırmızı skuamlı odaklar.", "Small red scaly patches behind both ears.")]
    ])
  ],
  tests: [
    i("i01", "later", t("Epikutantest mit Duftreihe", "Koku serili yama testi", "Patch test including fragrances"), "positive", t("Duftstoffmix I ++ an Tag 3, Geraniol +. Geraniol auf Maskenetikett.", "Gün 3 koku karışımı I ++, geraniol +. Maske etiketinde geraniol var.", "Day 3 fragrance mix I ++, geraniol +. Geraniol listed on mask."),
      "supported", explain(t("Klinische Relevanz über Karenz prüfen.", "Kaçınmayla klinik ilişkiyi sınayın.", "Assess relevance through avoidance."))),
    i("i02", "none", t("Pollen-Pricktest", "Polen prik testi", "Pollen prick test"), "unavailable", t("Kein Pricktest.", "Prik yapılmadı.", "No prick testing."),
      "unnecessary", explain(t("Kein saisonales Sofortmuster.", "Mevsimsel ani yanıt yok.", "No immediate seasonal pattern.")))
  ],
  steps: [
    d("d01", "differential", 1, [1, 1], t("Wahrscheinlicher Mechanismus?", "Olası mekanizma?", "Likely mechanism?"), [
      a("a01", "supported", t("Allergisches Lidekzem", "Alerjik kapak egzaması", "Allergic lid eczema"),
        explain(t("Verzögertes Jucken entlang der Spülbahn.", "Durulama hattında gecikmiş kaşıntı.", "Delayed itch along rinse path."))),
      a("a02", "conditional", t("Irritative Tensidwirkung", "İrritan deterjan etkisi", "Irritant surfactant effect"),
        explain(t("Schaum reizt auch ohne Sensibilisierung.", "Köpük duyarlanma olmadan tahriş edebilir.", "Foam can irritate without sensitisation."))),
      a("a03", "incomplete", t("Seborrhoische Blepharitis", "Seboreik blefarit", "Seborrhoeic blepharitis"),
        explain(t("Lidkanten frei trotz flächiger Schuppen.", "Yaygın skuama rağmen kenarlar temiz.", "Lash margins spared despite scaling.")))
    ]),
    d("d02", "management", 1, [1, 1], t("Erstmaßnahme?", "İlk adım?", "First intervention?"), [
      a("a01", "supported", t("Maske pausieren, milde Pflege", "Maskeyi bırak, sade bakım", "Stop mask, bland care"),
        explain(t("Expositionspause mit Sonntagsprotokoll.", "Ara verirken pazar günlüğü tutun.", "Track Sundays during avoidance."))),
      a("a02", "alternative", t("Duftfreie Minimalroutine erproben", "Kokusuz sade rutini dene", "Trial fragrance-free routine"),
        explain(t("Bei mehreren Verdachtsprodukten vertretbar.", "Birden çok şüpheli üründe uygun.", "Reasonable for multiple suspects."))),
      a("a03", "unsafe", t("Mometason an beiden Lidern", "İki kapağa mometazon", "Mometasone on both lids"),
        explain(t("Lidanwendung laut Fachinformation meiden.", "Ürün bilgisine göre kapakta kaçının.", "Product information advises avoiding lids.")))
    ]),
    d("d03", "counselling", 1, [1, 1], t("Tropfen ändern?", "Damlayı değiştir?", "Change drops?"), [
      a("a01", "supported", t("Verlauf unter Maskenkarenz prüfen", "Maskesiz seyri izle", "Review off hair mask"),
        explain(t("Tägliche Tropfen erklären Wochenrhythmus schlecht.", "Günlük damla haftalık döngüyü açıklamaz.", "Daily drops poorly explain weekly flares."))),
      a("a02", "incomplete", t("Alle Augenmittel direkt ersetzen", "Tüm göz ürünlerini hemen değiştir", "Replace all eye products now"),
        explain(t("Gleichzeitige Wechsel verwischen die Zuordnung.", "Eşzamanlı değişimler nedeni gizler.", "Multiple changes obscure attribution."))),
      a("a03", "conditional", t("Bei zeitlichem Bezug Tropfen austauschen", "Zamansal bağ varsa damlayı değiştir", "Switch drops if temporally linked"),
        explain(t("Auch ophthalmische Präparate können auslösen. Hier ist der Sonntagsbezug stärker.", "Göz ilaçları da tetikleyebilir. Burada pazar ilişkisi daha güçlü.", "Ocular products can contribute. Sunday timing is stronger here.")))
    ]),
    d("d04", "followup", 1, [1, 1], t("Bei Visusabfall?", "Görme azalırsa?", "Reduced vision?"), [
      a("a01", "supported", t("Heute noch in die Augenklinik", "Bugün göz kliniği", "Same-day eye clinic review"),
        explain(t("Visusverlust passt nicht zum isolierten Hautbefund.", "Görme kaybı yalnız deri tutulumuna uymaz.", "Vision loss is unexplained by isolated skin disease."))),
      a("a02", "unsafe", t("Nächsten Testtermin abwarten", "Sonraki testi bekle", "Await next test visit"),
        explain(t("Verzögert Augendiagnostik.", "Göz tanısını geciktirir.", "Delays ocular workup.")))
    ]),
    d("d05", "followup", 2, [1, 1], t("Wie reagieren Sie auf diesen Verlauf?", "Bu seyirde ne yaparsınız?", "How would you act on this course?"), [
      a("a01", "supported", t("Allergiepass und INCI-Beratung", "Alerji kartı ve INCI eğitimi", "Allergy card and INCI advice"),
        nextCare[0], { adjust: [adj(complication, "incomplete", nextCare[2]), adj(omission, "incomplete", nextCare[1])] }),
      a("a02", "incomplete", t("Inhaltsstoffe und Testung klären", "İçerik ve testi değerlendir", "Review ingredients and patch test"),
        nextCare[0], { adjust: [adj(complication, "incomplete", nextCare[2]), adj(omission, "supported", nextCare[1])] }),
      a("a03", "incomplete", t("Salbe stoppen, heute Augenarzt", "Pomadı kes, bugün göz hekimi", "Stop ointment, eye review today"),
        nextCare[0], { adjust: [adj(complication, "supported", nextCare[2]), adj(omission, "incomplete", nextCare[1])] })
    ])
  ],
  followup: { delayDays: 21, when: t("Kontrolle nach 21 Tagen", "21 gün sonra kontrol", "Review after 21 days"), scenes: [
    scene("s01", complication, t("Unter Lidsalbe verschwommenes Sehen.", "Pomadla bulanık görme.", "Blurred vision on ointment."), [
      ["neutral", t("Rechts rotes Auge.", "Sağ göz kırmızı.", "Right red eye.")]
    ]),
    scene("s02", omission, t("Ungetestet auf Naturöl gewechselt.", "Test olmadan doğal yağa geçmiş.", "Switched to natural oil without testing."), [
      ["neutral", t("Montags erneut Lidödem.", "Pazartesi yine kapak ödemi.", "Monday lid swelling again.")]
    ]),
    scene("s03", null, t("Drei Sonntage ohne Duftmaske.", "Üç pazar kokulu maske yok.", "Three Sundays off mask."), [
      ["neutral", t("Lider glatt, Ohren reizlos.", "Kapaklar düzgün, kulaklar sakin.", "Smooth lids, ears clear.")]
    ])
  ] },
  report: {
    objective: t("Indirekte Exposition erfassen", "Dolaylı maruziyeti belirle", "Identify indirect exposure"),
    second: t("Tägliche Tropfen erklären Wochenrhythmus schlecht.", "Günlük damla haftalık döngüyü açıklamaz.", "Daily drops poorly explain weekly flares."),
    takeaway: explain(t("Der Wochenrhythmus lenkt zur Haarpflege.", "Haftalık döngü saç bakımını düşündürür.", "Weekly timing points to hair care.")),
    summary: explain(combine(t("Bürokauffrau, 44", "Ofis çalışanı, kadın, 44", "Female clerk, 44"), t("Schuppende Lider", "Kepekli kapaklar", "Scaly lids"), t("Allergisches Lidekzem", "Alerjik kapak egzaması", "Allergic lid eczema"))),
    diagnosis: explain(combine(t("Allergisches Lidekzem", "Alerjik kapak egzaması", "Allergic lid eczema"), t("Verzögertes Jucken entlang der Spülbahn.", "Durulama hattında gecikmiş kaşıntı.", "Delayed itch along rinse path."))),
    exam: explain(t("Verzögertes Jucken entlang der Spülbahn.", "Durulama hattında gecikmiş kaşıntı.", "Delayed itch along rinse path.")),
    medication: explain(t("Bei milder Ausprägung hier zunächst lauwarmes Wasser, reizfreie duftfreie Lidpflege, keine eigenständige Steroidtherapie.", "Hafif tabloda önce ılık su, tahriş etmeyen kokusuz kapak bakımı, kendi kendine steroid yok.", "For mild disease here use lukewarm water and bland fragrance-free lid care, no self-directed steroid.")),
    differentials: [
      ddx(t("Irritative Tensidwirkung", "İrritan deterjan etkisi", "Irritant surfactant effect"), explain(t("Schaum reizt auch ohne Sensibilisierung.", "Köpük duyarlanma olmadan tahriş edebilir.", "Foam can irritate without sensitisation."))),
      ddx(t("Seborrhoische Blepharitis", "Seboreik blefarit", "Seborrhoeic blepharitis"), explain(t("Lidkanten frei trotz flächiger Schuppen.", "Yaygın skuama rağmen kenarlar temiz.", "Lash margins spared despite scaling.")))
    ],
    safety: [explain(t("Eigenprodukte nur fachgerecht verdünnt testen.", "Kişisel ürünleri uygun uzman seyreltmesiyle test edin.", "Test personal products only at specialist-selected dilutions."))],
    detail: [explain(t("Expositionspause mit Sonntagsprotokoll.", "Ara verirken pazar günlüğü tutun.", "Track Sundays during avoidance."))],
    followup: explain(t("Visusverlust passt nicht zum isolierten Hautbefund.", "Görme kaybı yalnız deri tutulumuna uymaz.", "Vision loss is unexplained by isolated skin disease.")),
    changes: nextCare[2],
    reconsider: nextCare[1]
  },
  gaps: [t("Lokale Alternative bei Persistenz?", "Dirençte lokal alternatif?", "Local alternative if persistent?")]
})
