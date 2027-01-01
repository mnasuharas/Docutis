import { a, adj, d, ddx, e, i, med, q, scene, st, t, visit } from './format.mjs'

const sources = "mel: Clinical features, photoprotection and treatment"
const explain = ({ de, tr, en }) => st('interpretation', sources, de, tr, en)
const combine = (...rows) => Object.fromEntries(['de', 'tr', 'en'].map(lang => [lang, rows.map(row => row[lang]).join(' · ')]))

// First matching condition governs both the return scene and its decision.
const complication = { picked: ['d02.a03'] }
const omission = {"not": {"asked": ["q04"]}}
const nextCare = [
    explain(t("Teilantwort bei guter Verträglichkeit.", "İyi tolerans ve kısmi yanıt.", "Tolerated partial response.")),
    explain(t("Schutzlücken vor Wechsel schließen.", "Değişimden önce korumayı düzeltin.", "Address protection gaps before switching.")),
    explain(t("Zusätzliche postinflammatorische Pigmentierung prüfen.", "Ek inflamasyon sonrası pigmenti inceleyin.", "Assess added inflammatory pigmentation."))
  ]

export default visit({
  id: "sim-946", skill: "communication", level: "resident",
  patient: { who: t("Flugbegleiterin, 38", "Kabin görevlisi, kadın, 38", "Female cabin crew, 38"), visit: t("Braune Wangenflecken", "Yanaklarda kahverengi lekeler", "Brown cheek patches") },
  opening: t("Ich habe einen Lasertermin vor meiner Hochzeit. Sind dann die Schatten weg?", "Düğün öncesi lazer randevum var. Gölgeler geçer mi?", "I've booked laser before my wedding. Will the shadows disappear?"),
  history: [
    q("q01", "onset", "useful", t("Wann zum ersten Mal?", "İlk ne zaman?", "First appearance?"),
      t("In der letzten Schwangerschaft vor 4 Jahren.", "4 yıl önce son gebelikte.", "Last pregnancy 4 years ago."), "positive", t("Beginn in Schwangerschaft vor 4 Jahren", "4 yıl önce son gebelikte.", "Last pregnancy 4 years ago.")),
    q("q02", "environment", "useful", t("Jahreszeiten?", "Mevsim etkisi?", "Seasonal change?"),
      t("Nach Strandurlaub dunkler, im Winter blasser.", "Deniz tatili sonrası koyulaşıyor, kışın açılıyor.", "Darker after beach trips, paler in winter."), "positive", t("Sommerliche Verstärkung nach Urlaub", "Deniz tatili sonrası koyulaşıyor, kışın açılıyor.", "Darker after beach trips, paler in winter.")),
    q("q03", "medication", "useful", t("Welcher Lichtschutz?", "Hangi koruyucu?", "Current sunscreen?"),
      t("Die Tagescreme mit Lichtschutz.", "Güneş korumalı gündüz kremi.", "Day cream with sunscreen."), "positive", t("Tagespflege mit Lichtschutz", "Güneş korumalı gündüz kremi.", "Day cream with sunscreen."), { med: "m01" }),
    q("q04", "application", "key", t("Wie oft aufgetragen?", "Ne sıklıkta?", "How often applied?"),
      t("Ein Klecks morgens an Flugtagen, am Strand selten.", "Uçuş günleri sabah az, plajda nadir.", "A dab on flight mornings, rarely at beach."), "positive", t("Sporadischer sparsamer Auftrag an Flugtagen", "Uçuş günleri sabah az, plajda nadir.", "A dab on flight mornings, rarely at beach."), { after: { asked: ["q03"] }, why: explain(t("Sporadischer Schutz erklärt einen Teil der Schwankung.", "Düzensiz korunma dalgalanmaya katkıda bulunur.", "Inconsistent protection contributes to fluctuation.")) }),
    q("q05", "previous", "key", t("Peelings versucht?", "Peeling denediniz mi?", "Peels tried?"),
      t("Ein Fruchtsäurepeeling brannte, danach dunklere Ränder.", "Bir meyve asidi peelingi yaktı, kenarlar koyulaştı.", "One fruit acid peel burned, edges darkened."), "positive", t("Brennen und Randverdunkelung nach Fruchtsäurepeeling", "Bir meyve asidi peelingi yaktı, kenarlar koyulaştı.", "One fruit acid peel burned, edges darkened."), { why: explain(t("Irritation kann Pigmentierung verstärken.", "Tahriş pigmenti artırabilir.", "Irritation may deepen pigmentation.")) }),
    q("q06", "symptoms", "useful", t("Jucken oder Schuppen zuvor?", "Öncesinde kaşıntı veya skuam?", "Itch or scale before onset?"),
      t("Nein, nur Farbwechsel.", "Hayır sadece renk.", "No, only colour change."), "negative", t("Keine vorausgehende Entzündung", "Hayır sadece renk.", "No, only colour change.")),
    q("q07", "reproductive", "useful", t("Schwangerschaft oder Planung?", "Gebelik veya plan?", "Pregnancy or plans?"),
      t("Noch nicht schwanger, wir versuchen es.", "Henüz gebe değilim, deniyoruz.", "Not pregnant yet, trying."), "positive", t("Aktiver Kinderwunsch, aktuell nicht schwanger", "Henüz gebe değilim, deniyoruz.", "Not pregnant yet, trying.")),
    q("q08", "medication", "useful", t("Hormone oder Bleichmittel?", "Hormon veya açıcı?", "Hormones or bleaching creams?"),
      t("Keine Hormone, keine Aufheller.", "Hormon ve açıcı kullanmıyorum.", "Neither hormones nor lighteners."), "negative", t("Keine Hormone oder Aufheller", "Hormon ve açıcı kullanmıyorum.", "Neither hormones nor lighteners.")),
    q("q09", "family", "useful", t("Ähnliche Flecken?", "Benzer leke?", "Family pattern?"),
      t("Mama trägt deswegen immer Hut.", "Annem bunun için hep şapka takar.", "Mum always wears a hat for this."), "positive", t("Mutter ähnlich betroffen", "Annem bunun için hep şapka takar.", "Mum always wears a hat for this.")),
    q("q10", "expectations", "useful", t("Wann ist die Hochzeit?", "Düğün ne zaman?", "Wedding date?"),
      t("In 6 Wochen.", "6 hafta sonra.", "In 6 weeks."), "positive", t("Hochzeit in 6 Wochen", "6 hafta sonra.", "In 6 weeks."))
  ],
  meds: [
    med("m01", t("UV-Tagespflege", "UV gündüz bakımı", "UV day care"), "interpretation", "", [["ingredient", t("UV-Tagespflege", "UV gündüz bakımı", "UV day care")], ["form", t("Ungetönte Creme LSF 15", "Renksiz SPF 15 krem", "Untinted SPF 15 cream")], ["use", t("Ein Klecks morgens an Flugtagen, am Strand selten.", "Uçuş günleri sabah az, plajda nadir.", "A dab on flight mornings, rarely at beach."), "q04"]])
  ],
  exam: [
    e("e01", "useful", t("Gesicht bei Tageslicht", "Gün ışığında yüz", "Daylight facial inspection"), [
      ["distribution", "positive", t("Symmetrische gezackte hellbraune Makulae beider Wangen und Oberlippe, nicht infiltriert.", "İki yanak ve üst dudakta simetrik girintili açık kahverengi maküller, infiltrasyon yok.", "Symmetric jagged light brown macules on cheeks and upper lip without induration.")]
    ]),
    e("e02", "useful", t("Auflichtvergleich", "Dermoskopik karşılaştırma", "Compare by dermoscopy"), [
      ["dermoscopy", "positive", t("Feines braunes Pseudonetz mit Aussparung der Follikelöffnungen.", "Folikül açıklıklarını koruyan ince kahverengi psödoağ.", "Fine brown pseudonetwork sparing follicular openings.")]
    ]),
    e("e03", "useful", t("Oberfläche", "Yüzey", "Surface"), [
      ["surface", "negative", t("Keine Schuppung, Erosion oder Einzelknoten.", "Skuam, erozyon veya tek nodül yok.", "No scale, erosion or solitary nodule.")]
    ])
  ],
  tests: [
    i("i01", "now", t("Wood-Licht", "Wood ışığı", "Wood lamp"), "positive", t("Wangen kontrastreicher, Oberlippe kaum verändert.", "Yanak kontrastı artıyor, üst dudak benzer.", "Increased cheek contrast, little lip change."),
      "alternative", explain(t("Nur grober Hinweis zur Pigmenttiefe.", "Pigment derinliği için kaba ipucu.", "Only an approximate depth clue."))),
    i("i02", "none", t("Sexualhormonprofil", "Cinsiyet hormonu paneli", "Sex hormone panel"), "unavailable", t("Keine Blutentnahme geplant.", "Kan alımı planlanmadı.", "No blood draw planned."),
      "unnecessary", explain(t("Ohne weitere Symptome kein unmittelbarer Nutzen.", "Ek belirti yoksa doğrudan yarar beklenmez.", "Little immediate value without other symptoms.")))
  ],
  steps: [
    d("d01", "differential", 1, [1, 1], t("Pigmentmuster?", "Pigment örüntüsü?", "Pigment pattern?"), [
      a("a01", "supported", t("Zentrofaziales Melasma", "Santral yüz melazması", "Centrofacial melasma"),
        explain(t("Schwangerschaftsbeginn, Symmetrie und Lichtabhängigkeit.", "Gebelikte başlangıç, simetri ve ışık ilişkisi.", "Pregnancy onset, symmetry and light dependence."))),
      a("a02", "conditional", t("Postinflammatorische Pigmentierung", "İnflamasyon sonrası pigmentasyon", "Postinflammatory pigment"),
        explain(t("Erklärt Verschlechterung nach Peeling, nicht Erstbeginn.", "Peeling sonrasını açıklar, başlangıcı değil.", "Explains post-peel worsening but not onset."))),
      a("a03", "incomplete", t("Solare Lentigines", "Solar lentigolar", "Solar lentigines"),
        explain(t("Eher diskrete Einzelflecken.", "Daha ayrık lekeler beklenir.", "Usually more discrete spots.")))
    ]),
    d("d02", "management", 1, [1, 1], t("Vor der Hochzeit?", "Düğün öncesi?", "Before wedding?"), [
      a("a01", "supported", t("Getönter Lichtschutz und Camouflage", "Renkli koruyucu ve kamuflaj", "Tinted sunscreen and camouflage"),
        explain(t("Sichtbares Licht mit Eisenoxiden berücksichtigen.", "Görünür ışık için demir oksitleri kullanın.", "Include iron oxides for visible light protection."))),
      a("a02", "alternative", t("Lichtschutz mit reizfreier Pflege", "Koruyucu ve sade bakım", "Photoprotection and bland care"),
        explain(t("Abdeckung bleibt persönliche Entscheidung.", "Kapatma kişisel tercihtir.", "Concealment is optional."))),
      a("a03", "unsafe", t("Aggressives Peeling und Laser kombinieren", "Yoğun peeling ile lazeri birleştir", "Combine aggressive peel and laser"),
        explain(t("Reizung kann vor dem Termin nachdunkeln.", "Tahriş düğünden önce koyulaştırabilir.", "Irritation may darken skin before wedding."))),
      a("a04", "incomplete", t("Einmalige Laserbehandlung zur Clearance", "Tek lazerle temizleme", "Single laser session for clearance"),
        explain(t("Variable Wirkung und Rezidivrisiko, bei früherer Reizung zurückhaltend.", "Yanıt değişken, nüks olası. Önceki tahrişte temkinli olun.", "Variable response and relapse risk, especially cautious after irritation.")))
    ]),
    d("d03", "counselling", 1, [1, 1], t("Bei Kinderwunsch?", "Gebelik planında?", "Trying to conceive?"), [
      a("a01", "supported", t("Aufheller vorab einzeln prüfen", "Açıcıları tek tek değerlendir", "Review each lightener first"),
        explain(t("Keine empirische Kombinationscreme in dieser Situation.", "Bu durumda ampirik kombinasyon kremi yok.", "Avoid empiric combination creams here."))),
      a("a02", "incomplete", t("Online-Rezeptur direkt übernehmen", "İnternet formülünü doğrudan uygula", "Adopt online formula directly"),
        explain(t("Zusammensetzung und Sicherheit ungeklärt.", "İçerik ve güvenlik belirsiz.", "Contents and safety unresolved.")))
    ]),
    d("d04", "followup", 1, [1, 1], t("Therapieerfolg?", "Başarı ölçütü?", "Success criteria?"), [
      a("a01", "supported", t("Langsame Aufhellung vergleichen", "Yavaş açılmayı karşılaştır", "Compare gradual fading"),
        explain(t("Gleiche Belichtung nach 12 Wochen, Rezidive häufig.", "12 haftada aynı ışık, nüks sık.", "Matched lighting at 12 weeks, relapse common."))),
      a("a02", "incomplete", t("Vollständige Clearance zum Fest", "Düğüne kadar tam kaybolma", "Complete clearance by wedding"),
        explain(t("Zeitpunkt nicht planbar.", "Süre öngörülemez.", "Timing unpredictable.")))
    ]),
    d("d05", "followup", 2, [1, 1], t("Wie reagieren Sie auf diesen Verlauf?", "Bu seyirde ne yaparsınız?", "How would you act on this course?"), [
      a("a01", "supported", t("Schutz fortsetzen", "Korumaya devam", "Maintain protection"),
        nextCare[0], { adjust: [adj(complication, "incomplete", nextCare[2]), adj(omission, "incomplete", nextCare[1])] }),
      a("a02", "incomplete", t("Auftrag demonstrieren", "Uygulamayı göster", "Demonstrate coverage"),
        nextCare[0], { adjust: [adj(complication, "incomplete", nextCare[2]), adj(omission, "supported", nextCare[1])] }),
      a("a03", "incomplete", t("Eingriffe pausieren", "İşlemlere ara ver", "Pause procedures"),
        nextCare[0], { adjust: [adj(complication, "supported", nextCare[2]), adj(omission, "incomplete", nextCare[1])] })
    ])
  ],
  followup: { delayDays: 84, when: t("Kontrolle nach 84 Tagen", "84 gün sonra kontrol", "Review after 84 days"), scenes: [
    scene("s01", complication, t("Nach Eingriff erst rot, dann braun.", "İşlem sonrası önce kızardı sonra koyulaştı.", "Red then brown after procedure."), [
      ["neutral", t("Dunkle rechteckige Areale.", "Koyu dikdörtgen alanlar.", "Dark rectangular patches.")]
    ]),
    scene("s02", omission, t("Noch dieselbe kleine Menge.", "Hâlâ az sürüyor.", "Still using a dab."), [
      ["neutral", t("Nach Urlaub 2 neue Makulae.", "Tatilden sonra 2 yeni makül.", "2 new spots after holiday.")]
    ]),
    scene("s03", null, t("Täglich getönte Pflege.", "Her gün renkli koruyucu.", "Tinted protection daily."), [
      ["neutral", t("Wangen blasser, Oberlippe stabil.", "Yanaklar açıldı, üst dudak sabit.", "Cheeks paler, upper lip stable.")]
    ])
  ] },
  report: {
    objective: t("Realistische Pigmentziele", "Gerçekçi pigment hedefleri", "Set pigment goals"),
    second: t("Keine empirische Kombinationscreme in dieser Situation.", "Bu durumda ampirik kombinasyon kremi yok.", "Avoid empiric combination creams here."),
    takeaway: explain(t("Früherer Peelingschaden verändert die Laserberatung.", "Eski peeling hasarı lazer kararını değiştirir.", "Prior peel injury changes laser counselling.")),
    summary: explain(combine(t("Flugbegleiterin, 38", "Kabin görevlisi, kadın, 38", "Female cabin crew, 38"), t("Braune Wangenflecken", "Yanaklarda kahverengi lekeler", "Brown cheek patches"), t("Zentrofaziales Melasma", "Santral yüz melazması", "Centrofacial melasma"))),
    diagnosis: explain(combine(t("Zentrofaziales Melasma", "Santral yüz melazması", "Centrofacial melasma"), t("Schwangerschaftsbeginn, Symmetrie und Lichtabhängigkeit.", "Gebelikte başlangıç, simetri ve ışık ilişkisi.", "Pregnancy onset, symmetry and light dependence."))),
    exam: explain(t("Schwangerschaftsbeginn, Symmetrie und Lichtabhängigkeit.", "Gebelikte başlangıç, simetri ve ışık ilişkisi.", "Pregnancy onset, symmetry and light dependence.")),
    medication: explain(t("Ganzjährig täglich getönter Breitbandschutz LSF 50+ mit Eisenoxiden flächig, draußen nachlegen, breiter Hut.", "Yıl boyu her gün demir oksitli renkli geniş spektrum SPF 50+ tüm alana, dışarıda yenileyin, geniş şapka.", "Daily year-round tinted broad-spectrum SPF 50+ with iron oxides over entire area, reapply outdoors and wear wide hat.")),
    differentials: [
      ddx(t("Postinflammatorische Pigmentierung", "İnflamasyon sonrası pigmentasyon", "Postinflammatory pigment"), explain(t("Erklärt Verschlechterung nach Peeling, nicht Erstbeginn.", "Peeling sonrasını açıklar, başlangıcı değil.", "Explains post-peel worsening but not onset."))),
      ddx(t("Solare Lentigines", "Solar lentigolar", "Solar lentigines"), explain(t("Eher diskrete Einzelflecken.", "Daha ayrık lekeler beklenir.", "Usually more discrete spots.")))
    ],
    safety: [explain(t("Asymmetrischen Einzelherd vor kosmetischer Behandlung separat prüfen.", "Asimetrik tek odağı kozmetik işlem öncesi ayrıca inceleyin.", "Assess any asymmetric outlier separately before cosmetic treatment."))],
    detail: [explain(t("Sichtbares Licht mit Eisenoxiden berücksichtigen.", "Görünür ışık için demir oksitleri kullanın.", "Include iron oxides for visible light protection."))],
    followup: explain(t("Gleiche Belichtung nach 12 Wochen, Rezidive häufig.", "12 haftada aynı ışık, nüks sık.", "Matched lighting at 12 weeks, relapse common.")),
    changes: nextCare[2],
    reconsider: nextCare[1]
  },
  gaps: [t("Zulässige Alternativen bei Kinderwunsch?", "Gebelik planında uygun seçenekler?", "Suitable options during conception attempts?")]
})
