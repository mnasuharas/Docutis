import { a, adj, d, ddx, e, i, q, scene, st, t, visit } from './format.mjs'

const sources = "aa: E1, E3–E5, pp. 8, 74–77"
const explain = ({ de, tr, en }) => st('interpretation', sources, de, tr, en)
const combine = (...rows) => Object.fromEntries(['de', 'tr', 'en'].map(lang => [lang, rows.map(row => row[lang]).join(' · ')]))

// First matching condition governs both the return scene and its decision.
const complication = { picked: ['d02.a03'] }
const omission = {"not": {"examined": ["e02"]}}
const nextCare = [
    explain(t("Bei Nachwuchs keine automatische Nachinjektion.", "Büyümede otomatik enjeksiyon tekrarı yok.", "No automatic reinjection with regrowth.")),
    explain(t("Infektion vor weiterer Injektion klären.", "Yeni enjeksiyon öncesi enfeksiyonu araştırın.", "Exclude infection before reinjection.")),
    explain(t("Lokale Atrophie dokumentieren und beobachten.", "Lokal atrofiyi belgeleyip izleyin.", "Document and monitor local atrophy."))
  ]

export default visit({
  id: "sim-935", skill: "followup", level: "resident",
  patient: { who: t("Busfahrer, 34", "Otobüs şoförü, erkek, 34", "Male driver, 34"), visit: t("Kahle Stelle", "Saçsız alan", "Bald patch") },
  opening: t("Ein Fahrgast hat mich darauf angesprochen. Ich hätte gern eine Spritze, wenn die hilft.", "Yolcu söyledi. Fayda edecekse iğne isterim.", "A passenger pointed it out. I'd try an injection if it helps."),
  history: [
    q("q01", "onset", "useful", t("Wann entdeckt?", "Ne zaman fark ettiniz?", "First noticed?"),
      t("Vor 5 Wochen am Hinterkopf.", "5 hafta önce ensemde.", "Back of head 5 weeks ago."), "positive", t("Okzipitaler Beginn vor 5 Wochen", "5 hafta önce ensemde.", "Back of head 5 weeks ago.")),
    q("q02", "complaint", "key", t("Veränderung?", "Değişim?", "Change?"),
      t("Erst erbsengroß, seit 2 Wochen stabil.", "Önce bezelye kadardı, 2 haftadır aynı.", "Pea-sized initially, stable for 2 weeks."), "positive", t("Initial erbsengroß, seit 2 Wochen stabil", "Önce bezelye kadardı, 2 haftadır aynı.", "Pea-sized initially, stable for 2 weeks."), { after: { asked: ["q01"] }, why: explain(t("Rascher Progress würde engere Kontrollen erfordern.", "Hızlı ilerlemede sık kontrol gerekir.", "Rapid spread warrants closer review.")) }),
    q("q03", "symptoms", "useful", t("Schuppen oder Juckreiz?", "Kepek veya kaşıntı?", "Scale or itch?"),
      t("Völlig beschwerdefrei.", "Hiç yakınmam yok.", "No symptoms at all."), "negative", t("Lokal asymptomatisch", "Hiç yakınmam yok.", "No symptoms at all.")),
    q("q04", "contacts", "useful", t("Ähnliches im Haushalt?", "Evde benzeri?", "Household cases?"),
      t("Niemand, keine Haustiere.", "Kimsede yok, evcil hayvan yok.", "Nobody, no pets."), "negative", t("Keine betroffenen Kontakte oder Haustiere", "Kimsede yok, evcil hayvan yok.", "Nobody, no pets.")),
    q("q05", "previous", "key", t("Frühere Stellen?", "Eski odak?", "Previous patches?"),
      t("Vor Jahren am Bart spontan zugewachsen.", "Yıllar önce sakalımda kendiliğinden kapandı.", "A beard gap filled spontaneously years ago."), "positive", t("Früher spontane Remission im Bartbereich", "Yıllar önce sakalımda kendiliğinden kapandı.", "A beard gap filled spontaneously years ago."), { why: explain(t("Spontanverlauf bei Beratung berücksichtigen.", "Kendiliğinden düzelme olasılığını konuşun.", "Discuss spontaneous recovery.")) }),
    q("q06", "medication", "useful", t("Schon etwas aufgetragen?", "Bir şey sürdünüz mü?", "Applied anything?"),
      t("Nur abgedeckt mit Mütze.", "Sadece şapkayla örttüm.", "Just covered with a cap."), "negative", t("Bisher nur Mütze zur Abdeckung", "Sadece şapkayla örttüm.", "Just covered with a cap.")),
    q("q07", "family", "useful", t("Autoimmunerkrankungen?", "Otoimmün hastalık?", "Autoimmune history?"),
      t("Schwester mit Schilddrüsenentzündung.", "Kız kardeşimde tiroidit.", "Sister has thyroiditis."), "positive", t("Schwester mit Thyreoiditis", "Kız kardeşimde tiroidit.", "Sister has thyroiditis.")),
    q("q08", "comorbid", "useful", t("Gewichts- oder Pulsänderung?", "Kilo veya nabız değişikliği?", "Weight or pulse change?"),
      t("Beides stabil.", "İkisi de sabit.", "Both stable."), "negative", t("Gewicht und Puls stabil", "İkisi de sabit.", "Both stable.")),
    q("q09", "allergy", "useful", t("Reaktion auf Injektionen?", "İğne reaksiyonu?", "Injection reactions?"),
      t("Impfungen gut vertragen.", "Aşıları iyi tolere ettim.", "Vaccines tolerated."), "negative", t("Impfungen vertragen", "Aşıları iyi tolere ettim.", "Vaccines tolerated.")),
    q("q10", "psychosocial", "useful", t("Was belastet Sie?", "Sizi ne zorluyor?", "Main burden?"),
      t("Blicke im Rückspiegel.", "Dikiz aynasındaki bakışlar.", "Stares in the mirror."), "positive", t("Belastung durch Blicke von Fahrgästen", "Dikiz aynasındaki bakışlar.", "Stares in the mirror.")),
    q("q11", "expectations", "useful", t("Wie stehen Sie zum Abwarten?", "Beklemeye nasıl bakıyorsunuz?", "How do you feel about waiting?"),
      t("Mit einem festen Kontrolltermin wäre das auch in Ordnung.", "Kontrol tarihi belli olursa bekleyebilirim.", "I could wait if we set a review date."), "positive", t("Kontrolliertes Abwarten akzeptabel", "Kontrol tarihi belli olursa bekleyebilirim.", "I could wait if we set a review date."), { after: { asked: ["q10"] } })
  ],
  meds: [],
  exam: [
    e("e01", "useful", t("Kopfhaut ausmessen", "Saçlı deriyi ölç", "Map scalp"), [
      ["extent", "positive", t("Okzipital 3 cm glatt, oval, reizlos, SALT 1.", "Oksipital 3 cm düz oval sakin alan, SALT 1.", "Smooth quiet oval 3 cm occipital patch, SALT 1.")]
    ]),
    e("e02", "key", t("Rand trichoskopieren", "Kenar trikoskopisi", "Scope margin"), [
      ["dermoscopy", "positive", t("Ostien sichtbar, gelbe Punkte, basal verjüngte kurze Haare.", "Ostiumlar açık, sarı noktalar, dipte incelen kısa saçlar.", "Visible ostia, yellow dots, short proximally tapered hairs.")]
    ], { why: explain(t("Ostienverlust wäre atypisch.", "Ostium kaybı atipiktir.", "Ostial loss would be atypical.")) }),
    e("e03", "useful", t("Nägel und Brauen", "Tırnak ve kaşlar", "Nails and brows"), [
      ["nails", "negative", t("Nägel glatt, Brauen und Wimpern dicht.", "Tırnak düzgün, kaş ve kirpik sık.", "Smooth nails, dense brows and lashes.")]
    ])
  ],
  tests: [
    i("i01", "now", t("Randzugtest", "Kenar çekme testi", "Edge pull test"), "negative", t("Keine vermehrte Lösbarkeit.", "Artmış ayrılma yok.", "No increased release."),
      "alternative", explain(t("Heute kein starker Aktivitätshinweis.", "Bugün belirgin aktivite işareti yok.", "No strong activity signal today."))),
    i("i02", "none", t("Mykologie", "Mikoloji", "Mycology"), "unavailable", t("Kein Schuppenmaterial.", "Skuam örneği yok.", "No scale available."),
      "conditional", explain(t("Bei Schuppung und Haarbruch nachholen.", "Skuam ve kırılmada yapın.", "Obtain for scale and breakage.")))
  ],
  steps: [
    d("d01", "differential", 1, [1, 1], t("Einordnung?", "Tanı?", "Assessment?"), [
      a("a01", "supported", t("Alopecia areata", "Alopesi areata", "Alopecia areata"),
        explain(t("Glatte Lichtung mit Ausrufezeichenhaaren.", "Düz açıklık ve ünlem kılları.", "Smooth patch with exclamation hairs."))),
      a("a02", "incomplete", t("Tinea capitis", "Tinea kapitis", "Tinea capitis"),
        explain(t("Keine Schuppen oder Entzündung.", "Skuam ve inflamasyon yok.", "No scaling or inflammation."))),
      a("a03", "incomplete", t("Trichotillomanie", "Trikotillomani", "Trichotillomania"),
        explain(t("Kein unregelmäßiges Bruchfeld.", "Düzensiz kırık saç alanı yok.", "No irregular field of breakage.")))
    ]),
    d("d02", "management", 1, [1, 1], t("Kleine belastende Stelle?", "Küçük ama rahatsız edici alanda?", "Bothersome small patch?"), [
      a("a01", "supported", t("Intrakutanes Triamcinolon anbieten", "İntrakutan triamsinolon öner", "Offer intradermal triamcinolone"),
        explain(t("Lokale Option nach Off-label-Aufklärung und Einwilligung.", "Endikasyon dışı bilgilendirme ve onamla lokal seçenek.", "Local option after off-label discussion and consent."))),
      a("a02", "alternative", t("Kontrolliert abwarten oder topisch behandeln", "İzlem veya topikal tedavi", "Observation or topical treatment"),
        explain(t("Spontanwachstum möglich, alternativ topisches Steroid Klasse III bis IV.", "Spontan büyüme olabilir, alternatif sınıf III ila IV topikal steroid.", "Regrowth possible, topical class III to IV steroid an alternative."))),
      a("a03", "unsafe", t("Tief subkutan infiltrieren", "Derin subkutan uygula", "Deep subcutaneous infiltration"),
        explain(t("Falsche Ebene erhöht Dellenrisiko.", "Yanlış kat çökme riskini artırır.", "Wrong plane risks depressions."))),
      a("a04", "incomplete", t("Primär systemischen JAK-Hemmer wählen", "İlk olarak sistemik JAK inhibitörü seç", "Start a systemic JAK inhibitor"),
        explain(t("Bei kleinem stabilem Einzelherd ohne Sonderkonstellation unverhältnismäßig.", "Küçük stabil tek odakta özel durum yoksa orantısız.", "Disproportionate for this stable limited patch.")))
    ]),
    d("d03", "counselling", 1, [1, 1], t("Vorher besprechen?", "Öncesinde ne konuşulur?", "Counselling?"), [
      a("a01", "supported", t("Rezidiv und lokale Hautatrophie", "Nüks ve atrofi", "Relapse and skin atrophy"),
        explain(t("Auch bei Nachwuchs sind neue Herde möglich.", "Saç çıksa da yeni odak olabilir.", "New patches may appear despite regrowth."))),
      a("a02", "incomplete", t("Dauerhafte Heilung zusagen", "Kalıcı iyileşme sözü ver", "Promise permanent cure"),
        explain(t("Lokale Behandlung verhindert Rezidive nicht zuverlässig.", "Lokal tedavi nüksü güvenle önlemez.", "Local treatment cannot ensure prevention.")))
    ]),
    d("d04", "followup", 1, [1, 1], t("Ohne Nachwuchs nach 3 Monaten?", "3 ayda büyüme yoksa?", "No regrowth at 3 months?"), [
      a("a01", "supported", t("Versuch beenden und neu bewerten", "Denemeyi bitir ve değerlendir", "Stop trial and reassess"),
        explain(t("E4 begrenzt erfolglose Steroidtherapie auf 3 Monate.", "E4 yanıtsız steroid tedavisini 3 ayla sınırlar.", "E4 limits unsuccessful steroid treatment to 3 months."))),
      a("a02", "incomplete", t("Unverändert ein Jahr weiterbehandeln", "Bir yıl aynı tedaviyi sürdür", "Continue unchanged for a year"),
        explain(t("Verlängerung setzt Ansprechen voraus.", "Uzatmak için yanıt gerekir.", "Extension requires response.")))
    ]),
    d("d05", "followup", 2, [1, 1], t("Wie reagieren Sie auf diesen Verlauf?", "Bu seyirde ne yaparsınız?", "How would you act on this course?"), [
      a("a01", "supported", t("Fotokontrolle genügt", "Fotoğrafla izle", "Monitor by photo"),
        nextCare[0], { adjust: [adj(complication, "incomplete", nextCare[2]), adj(omission, "incomplete", nextCare[1])] }),
      a("a02", "incomplete", t("Trichoskopie und Mykologie", "Trikoskopi ve mikoloji", "Trichoscopy and mycology"),
        nextCare[0], { adjust: [adj(complication, "incomplete", nextCare[2]), adj(omission, "supported", nextCare[1])] }),
      a("a03", "incomplete", t("Injektionen aussetzen", "Enjeksiyona ara ver", "Suspend injections"),
        nextCare[0], { adjust: [adj(complication, "supported", nextCare[2]), adj(omission, "incomplete", nextCare[1])] })
    ])
  ],
  followup: { delayDays: 90, when: t("Kontrolle nach 90 Tagen", "90 gün sonra kontrol", "Review after 90 days"), scenes: [
    scene("s01", complication, t("Nach tiefer Injektion Einsenkung.", "Derin iğne sonrası çökme.", "Depression after deep injection."), [
      ["neutral", t("6 mm weiche Delle.", "6 mm yumuşak çöküntü.", "Soft 6 mm depression.")]
    ]),
    scene("s02", omission, t("Rand anfangs nicht vergrößert untersucht.", "Başta büyütmeli bakı yapılmadı.", "Initial margin not magnified."), [
      ["neutral", t("Neue Schuppen und Stoppeln.", "Yeni skuam ve kırık saç.", "New scale and stubble.")]
    ]),
    scene("s03", null, t("Wieder dunkle Haare.", "Tekrar koyu saç var.", "Dark hairs returning."), [
      ["neutral", t("Restlücke 1 cm, Haut glatt.", "Kalan alan 1 cm, deri düz.", "Residual 1 cm gap, smooth skin.")]
    ])
  ] },
  report: {
    objective: t("Begrenzten Befall behandeln", "Sınırlı tutulumu tedavi et", "Manage limited disease"),
    second: t("Auch bei Nachwuchs sind neue Herde möglich.", "Saç çıksa da yeni odak olabilir.", "New patches may appear despite regrowth."),
    takeaway: explain(t("Bei kleiner Fläche zählt der individuelle Leidensdruck.", "Küçük alanda kişisel yük önemlidir.", "Distress matters even with low extent.")),
    summary: explain(combine(t("Busfahrer, 34", "Otobüs şoförü, erkek, 34", "Male driver, 34"), t("Kahle Stelle", "Saçsız alan", "Bald patch"), t("Alopecia areata", "Alopesi areata", "Alopecia areata"))),
    diagnosis: explain(combine(t("Alopecia areata", "Alopesi areata", "Alopecia areata"), t("Glatte Lichtung mit Ausrufezeichenhaaren.", "Düz açıklık ve ünlem kılları.", "Smooth patch with exclamation hairs."))),
    exam: explain(t("Glatte Lichtung mit Ausrufezeichenhaaren.", "Düz açıklık ve ünlem kılları.", "Smooth patch with exclamation hairs.")),
    medication: explain(t("S3 E3, off-label hier Triamcinolonacetonid 5 mg/ml, 0,1 ml/cm² streng intrakutan am Kopf, maximal 100 cm².", "S3 E3, burada endikasyon dışı triamsinolon asetonid 5 mg/ml, saçlı deriye intrakutan 0,1 ml/cm², en çok 100 cm².", "S3 E3, off-label triamcinolone acetonide 5 mg/ml here, strictly intradermal scalp 0.1 ml/cm², maximum 100 cm².")),
    differentials: [
      ddx(t("Tinea capitis", "Tinea kapitis", "Tinea capitis"), explain(t("Keine Schuppen oder Entzündung.", "Skuam ve inflamasyon yok.", "No scaling or inflammation."))),
      ddx(t("Trichotillomanie", "Trikotillomani", "Trichotillomania"), explain(t("Kein unregelmäßiges Bruchfeld.", "Düzensiz kırık saç alanı yok.", "No irregular field of breakage.")))
    ],
    safety: [explain(t("Vor Wiederholung Hautdicke und Ansprechen prüfen.", "Tekrardan önce deri kalınlığı ve yanıtı inceleyin.", "Check thickness and response before repeating."))],
    detail: [explain(t("Lokale Option nach Off-label-Aufklärung und Einwilligung.", "Endikasyon dışı bilgilendirme ve onamla lokal seçenek.", "Local option after off-label discussion and consent."))],
    followup: explain(t("E4 begrenzt erfolglose Steroidtherapie auf 3 Monate.", "E4 yanıtsız steroid tedavisini 3 ayla sınırlar.", "E4 limits unsuccessful steroid treatment to 3 months.")),
    changes: nextCare[2],
    reconsider: nextCare[1]
  },
  gaps: [t("Injektionsintervall und Präparat lokal prüfen.", "Enjeksiyon aralığı ve ürünü doğrulayın.", "Verify interval and local preparation.")]
})
