import { a, adj, d, ddx, e, i, med, q, scene, st, t, visit } from './format.mjs'

const sources = "psl: pp. 22–23, 174–176 | sec: 4.1–4.5"
const explain = ({ de, tr, en }) => st('interpretation', sources, de, tr, en)
const combine = (...rows) => Object.fromEntries(['de', 'tr', 'en'].map(lang => [lang, rows.map(row => row[lang]).join(' · ')]))

// First matching condition governs both the return scene and its decision.
const complication = { picked: ['d02.a03'] }
const omission = {"not": {"tested": ["i01"]}}
const nextCare = [
    explain(t("Freigabe und Kontrollweg dokumentieren.", "Onay ve izlemi belgeleyin.", "Record clearance and surveillance.")),
    explain(t("Fehlender Befund ist nicht negativ.", "Eksik sonuç negatif değildir.", "Missing results are not negative.")),
    explain(t("Ansteckungsfähigkeit bis zur Klärung berücksichtigen.", "Netleşene kadar bulaş riskini gözetin.", "Consider transmission until resolved."))
  ]

export default visit({
  id: "sim-943", skill: "safety", level: "resident",
  patient: { who: t("Köchin, 50", "Aşçı, kadın, 50", "Female cook, 50"), visit: t("Termin vor erster Spritze", "İlk iğne öncesi", "Before first injection") },
  opening: t("Der Pen liegt noch in der Apotheke. Kann ich heute anfangen? Ich habe extra freigenommen.", "Kalem hâlâ eczanede. Bugün başlasam? Özellikle izin aldım.", "The pen is still at the pharmacy. Can I start today? I took leave."),
  history: [
    q("q01", "previous", "useful", t("Warum Umstellung?", "Neden değişim?", "Why switch?"),
      t("Trotz Licht und Cremes neue Herde.", "Işık ve kreme rağmen yeni odaklar.", "New lesions despite light and creams."), "positive", t("Neue Herde trotz UV und Lokaltherapie", "Işık ve kreme rağmen yeni odaklar.", "New lesions despite light and creams.")),
    q("q02", "medication", "useful", t("Welcher Pen?", "Hangi kalem?", "Which pen?"),
      t("Im Brief steht Secukinumab, noch nie gespritzt.", "Raporda sekukinumab, hiç başlamadım.", "Letter says secukinumab, never injected."), "positive", t("Secukinumab geplant, noch keine Injektion", "Raporda sekukinumab, hiç başlamadım.", "Letter says secukinumab, never injected."), { med: "m01" }),
    q("q03", "contacts", "safety", t("Tuberkulose im Umfeld?", "Çevrede tüberküloz?", "TB exposure?"),
      t("Mein Vater wurde vor Jahren wegen Lungentuberkulose isoliert.", "Babam yıllar önce akciğer tüberkülozuyla izole edildi.", "Father was isolated for pulmonary TB years ago."), "positive", t("Vater wegen Lungentuberkulose isoliert", "Babam yıllar önce akciğer tüberkülozuyla izole edildi.", "Father was isolated for pulmonary TB years ago."), { why: explain(t("Haushaltsnähe verändert das Expositionsrisiko.", "Ev içi yakınlık riski değiştirir.", "Household proximity changes exposure risk.")) }),
    q("q04", "environment", "useful", t("Damals zusammen gewohnt?", "O zaman birlikte miydiniz?", "Living together then?"),
      t("Ja, ich wurde nie nachuntersucht.", "Evet, hiç taranmadım.", "Yes, I never had follow-up."), "positive", t("Damals gemeinsamer Haushalt ohne Nachuntersuchung", "Evet, hiç taranmadım.", "Yes, I never had follow-up."), { after: { asked: ["q03"] } }),
    q("q05", "symptoms", "safety", t("Husten, Bluthusten oder Fieber?", "Öksürük, kanlı balgam veya ateş?", "Cough, haemoptysis or fever?"),
      t("Keines davon.", "Hiçbiri yok.", "None of those."), "negative", t("Kein Husten, Bluthusten oder Fieber", "Hiçbiri yok.", "None of those."), { why: explain(t("Symptomfreiheit schließt aktive TB nicht allein aus.", "Belirtisizlik aktif TB’yi tek başına dışlamaz.", "Absence of symptoms alone cannot exclude active TB.")) }),
    q("q06", "symptoms", "useful", t("Gewichtsverlust oder Nachtschweiß?", "Kilo kaybı veya gece terlemesi?", "Weight loss or night sweats?"),
      t("Gewicht stabil, Bett trocken.", "Kilo sabit, gece terlemem yok.", "Stable weight, dry nights."), "negative", t("Kein Gewichtsverlust oder Nachtschweiß", "Kilo sabit, gece terlemem yok.", "Stable weight, dry nights.")),
    q("q07", "comorbid", "useful", t("Hepatitis oder chronische Infekte?", "Hepatit veya kronik enfeksiyon?", "Hepatitis or chronic infections?"),
      t("Mir nicht bekannt.", "Bildiğim kadarıyla yok.", "None I know of."), "negative", t("Keine Hepatitis oder chronische Infektion bekannt", "Bildiğim kadarıyla yok.", "None I know of.")),
    q("q08", "previous", "useful", t("Impfunterlagen?", "Aşı belgeleri?", "Vaccination record?"),
      t("Impfbuch von gestern dabei.", "Dün aldığım kart yanımda.", "Brought the record from yesterday."), "positive", t("Impfbuch vorhanden", "Dün aldığım kart yanımda.", "Brought the record from yesterday.")),
    q("q09", "medication", "useful", t("Weitere Immunsuppression?", "Başka immün baskı?", "Other immunosuppression?"),
      t("Keine Tabletten oder Spritzen.", "Hap ve iğne yok.", "No tablets or injections."), "negative", t("Keine weitere Immunsuppression", "Hap ve iğne yok.", "No tablets or injections.")),
    q("q10", "reproductive", "useful", t("Schwangerschaft geplant oder möglich?", "Gebelik planı veya ihtimali?", "Pregnant or planning?"),
      t("Nein, postmenopausal.", "Hayır, menopozdayım.", "No, postmenopausal."), "negative", t("Postmenopausal", "Hayır, menopozdayım.", "No, postmenopausal.")),
    q("q11", "contacts", "useful", t("Vorbeugende Medikamente erhalten?", "Koruyucu ilaç aldınız mı?", "Any preventive course?"),
      t("Nein, auch keine Unterlagen vom Gesundheitsamt.", "Hayır, sağlık dairesinden belge de yok.", "No, no public health records either."), "negative", t("Keine frühere Prävention oder Unterlagen", "Hayır, sağlık dairesinden belge de yok.", "No, no public health records either."), { after: { asked: ["q04"] } })
  ],
  meds: [
    med("m01", t("Secukinumab", "Sekukinumab", "Secukinumab"), "interpretation", "", [["ingredient", t("Secukinumab", "Sekukinumab", "Secukinumab")], ["form", t("300 mg Fertigpen", "300 mg hazır kalem", "300 mg prefilled pen")]])
  ],
  exam: [
    e("e01", "useful", t("Ausdehnung", "Yaygınlık", "Extent"), [
      ["primary", "positive", t("Infiltrierte silbrig schuppende Streckseitenplaques, PASI 14, BSA 15 %.", "İnfiltre gümüş skuamlı ekstansör plaklar, PASI 14, BSA %15.", "Indurated silvery extensor plaques, PASI 14, BSA 15%.")]
    ]),
    e("e02", "useful", t("Lymphstationen", "Lenf alanları", "Node stations"), [
      ["nodes", "negative", t("Keine tastbare zervikale oder supraklavikuläre Vergrößerung.", "Servikal ve supraklaviküler büyüme yok.", "No enlarged cervical or supraclavicular nodes.")]
    ]),
    e("e03", "useful", t("Allgemeinzustand", "Genel durum", "General state"), [
      ["general", "positive", t("Wach, 36,7 °C, ruhige Atmung.", "Uyanık, 36,7 °C, rahat solunum.", "Alert, 36.7 °C, breathing comfortably.")]
    ])
  ],
  tests: [
    i("i01", "now", t("IGRA im Vorlabor abrufen", "Önceki IGRA sonucunu getir", "Retrieve prior IGRA"), "positive", t("IGRA positiv bei gültigen Kontrollen.", "Kontroller geçerli, IGRA pozitif.", "Positive IGRA with valid controls."),
      "supported", explain(t("Unterscheidet latent nicht von aktiv.", "Latent ve aktifi ayırmaz.", "Does not separate latent from active disease."))),
    i("i02", "now", t("Virusserologien prüfen", "Viral serolojileri incele", "Review viral screen"), "negative", t("HBsAg, anti-HBc, HCV-AK und HIV negativ.", "HBsAg, anti-HBc, HCV antikoru ve HIV negatif.", "HBsAg, anti-HBc, HCV antibody and HIV negative."),
      "supported", explain(t("Ersetzt TB-Screening nicht.", "TB taramasının yerini tutmaz.", "Does not replace TB screening."))),
    i("i03", "none", t("IGRA zur Aktivitätsmessung", "Aktivite için IGRA", "IGRA for activity"), "unavailable", t("Kein Zweittest.", "İkinci test yok.", "No second assay."),
      "unnecessary", explain(t("Klinik und Bildgebung statt Aktivitätsmessung mit IGRA.", "IGRA ile aktivite yerine klinik ve görüntüleme.", "Use clinical review and imaging for activity.")))
  ],
  steps: [
    d("d01", "differential", 1, [1, 1], t("Bei positivem IGRA?", "Pozitif IGRA’da?", "Positive IGRA interpretation?"), [
      a("a01", "supported", t("TB-Infektion, Aktivität offen", "TB enfeksiyonu, aktivite belirsiz", "TB infection, activity unresolved"),
        explain(t("Kontakt und Immunantwort stützen Infektion, keine Aussage zur Ansteckungsfähigkeit.", "Temas ve bağışıklık yanıtı enfeksiyonu destekler, bulaştırıcılığı göstermez.", "Exposure and response support infection but cannot establish infectiousness."))),
      a("a02", "incomplete", t("Latente TB allein wegen Symptomfreiheit", "Belirtisizlikten latent TB kararı", "Latent TB solely from absent symptoms"),
        explain(t("Aktive Erkrankung erst abklären.", "Önce aktif hastalığı araştırın.", "Assess for active disease first."))),
      a("a03", "incomplete", t("Offene Lungentuberkulose", "Bulaşıcı akciğer tüberkülozu", "Contagious pulmonary TB"),
        explain(t("Dafür fehlt mikrobiologischer Nachweis.", "Mikrobiyolojik kanıt yok.", "Microbiological evidence lacking.")))
    ]),
    d("d02", "management", 1, [1, 1], t("Freigabe bei Expositionsrisiko?", "Maruziyet riskinde onay?", "Clearance with exposure risk?"), [
      a("a01", "supported", t("Beginn verschieben, Lunge abklären", "Ertele, akciğeri değerlendir", "Defer treatment and assess lungs"),
        explain(t("Bei positivem IGRA Anamnese, Untersuchung, Röntgen-Thorax und bei Auffälligkeit Pneumologie.", "Pozitif IGRA’da öykü, muayene, akciğer grafisi, anormallikte göğüs hastalıkları.", "Positive IGRA warrants history, exam, chest radiograph and respiratory review if abnormal."))),
      a("a02", "alternative", t("Abklärung direkt über TB-Ambulanz", "Doğrudan TB birimine yönlendir", "Defer to specialist TB service"),
        explain(t("Mit gesicherter Rückmeldung gleichwertiger Weg.", "Sonuç dönüşü sağlanırsa uygundur.", "Equivalent with reliable handover."))),
      a("a03", "unsafe", t("Heute trotz offener Abklärung spritzen", "İnceleme bitmeden bugün uygula", "Inject today before workup complete"),
        explain(t("Aktive TB ist eine Gegenanzeige.", "Aktif TB kontrendikedir.", "Active TB is a contraindication.")))
    ]),
    d("d03", "counselling", 1, [1, 1], t("Bei neuen Bluthustenepisoden?", "Yeni kanlı balgamda?", "New haemoptysis?"), [
      a("a01", "supported", t("Sofort getrennt akut abklären", "Hemen ayrı alanda değerlendir", "Urgent separate assessment"),
        explain(t("Bei TB-Verdacht Infektionsschutz und vorangekündigte Zuweisung.", "TB şüphesinde izolasyon önlemleri ve haberli sevk.", "Use infection precautions and pre-alert receiving team."))),
      a("a02", "unsafe", t("Reguläre Injektionssprechstunde", "Rutin enjeksiyon randevusu", "Routine injection clinic"),
        explain(t("Exposition anderer vermeiden.", "Başkalarını koruyun.", "Avoid exposing others.")))
    ]),
    d("d04", "followup", 1, [1, 1], t("Bei latenter Infektion?", "Latent enfeksiyonda?", "If latent infection?"), [
      a("a01", "supported", t("Prävention individuell abstimmen", "Koruyucu tedaviyi değerlendir", "Individualise preventive therapy"),
        explain(t("Vor Secukinumab TB-Prävention fachärztlich abwägen und Symptome überwachen.", "Sekukinumab öncesi uzmanla TB profilaksisini tartıp belirtileri izleyin.", "Consider TB prevention with specialist before secukinumab and monitor symptoms."))),
      a("a02", "incomplete", t("Alle Wirkstoffklassen dauerhaft sperren", "Tüm ilaç sınıflarını kalıcı yasakla", "Permanently exclude every drug class"),
        explain(t("Risiko ist wirkstoffabhängig.", "Risk ilaca göre değişir.", "Risk varies by agent."))),
      a("a03", "incomplete", t("Einen negativen Kontroll-IGRA abwarten", "Negatif kontrol IGRA bekle", "Wait for a negative repeat IGRA"),
        explain(t("Testkonversion ist kein geeignetes Freigabekriterium.", "Testin negatifleşmesi uygun başlama ölçütü değil.", "Test reversion is not a suitable clearance criterion.")))
    ]),
    d("d05", "followup", 2, [1, 1], t("Wie reagieren Sie auf diesen Verlauf?", "Bu seyirde ne yaparsınız?", "How would you act on this course?"), [
      a("a01", "supported", t("Präventionsplan vor Start fixieren", "Başlamadan korunma planını belirle", "Agree prevention before start"),
        nextCare[0], { adjust: [adj(complication, "incomplete", nextCare[2]), adj(omission, "incomplete", nextCare[1])] }),
      a("a02", "incomplete", t("IGRA beschaffen, Start verschieben", "IGRA’yı edin, başlangıcı ertele", "Obtain IGRA and defer"),
        nextCare[0], { adjust: [adj(complication, "incomplete", nextCare[2]), adj(omission, "supported", nextCare[1])] }),
      a("a03", "incomplete", t("Isolieren, pausieren, akut abklären", "İzole et, durdur, acil incele", "Isolate, hold and investigate urgently"),
        nextCare[0], { adjust: [adj(complication, "supported", nextCare[2]), adj(omission, "incomplete", nextCare[1])] })
    ])
  ],
  followup: { delayDays: 14, when: t("Kontrolle nach 14 Tagen", "14 gün sonra kontrol", "Review after 14 days"), scenes: [
    scene("s01", complication, t("Nach erster Gabe Husten und Nachtschweiß.", "İlk dozdan sonra öksürük ve gece terlemesi.", "Cough and sweats after first dose."), [
      ["neutral", t("38 °C, TB-Verdacht.", "38 °C, TB şüphesi.", "38 °C, suspected TB.")]
    ]),
    scene("s02", omission, t("Laborbericht fehlt weiter.", "Laboratuvar raporu hâlâ eksik.", "Lab report still missing."), [
      ["neutral", t("Keine Freigabe, PASI 15.", "Onay yok, PASI 15.", "No clearance, PASI 15.")]
    ]),
    scene("s03", null, t("TB-Ambulanz schließt aktive Erkrankung aus.", "TB birimi aktif hastalığı dışladı.", "TB service excluded active disease."), [
      ["neutral", t("Thorax unauffällig, latente Infektion.", "Toraks normal, latent enfeksiyon.", "Normal chest film, latent infection.")]
    ])
  ] },
  report: {
    objective: t("TB-Risiko vor Psoriasistherapie einordnen", "Psoriasis tedavisi öncesi TB riski", "Assess TB risk before psoriasis treatment"),
    second: t("Bei TB-Verdacht Infektionsschutz und vorangekündigte Zuweisung.", "TB şüphesinde izolasyon önlemleri ve haberli sevk.", "Use infection precautions and pre-alert receiving team."),
    takeaway: explain(t("Ein IGRA ist keine Aktivitätsmessung.", "IGRA aktiviteyi ölçmez.", "IGRA is not an activity assay.")),
    summary: explain(combine(t("Köchin, 50", "Aşçı, kadın, 50", "Female cook, 50"), t("Termin vor erster Spritze", "İlk iğne öncesi", "Before first injection"), t("TB-Infektion, Aktivität offen", "TB enfeksiyonu, aktivite belirsiz", "TB infection, activity unresolved"))),
    diagnosis: explain(combine(t("TB-Infektion, Aktivität offen", "TB enfeksiyonu, aktivite belirsiz", "TB infection, activity unresolved"), t("Kontakt und Immunantwort stützen Infektion, keine Aussage zur Ansteckungsfähigkeit.", "Temas ve bağışıklık yanıtı enfeksiyonu destekler, bulaştırıcılığı göstermez.", "Exposure and response support infection but cannot establish infectiousness."))),
    exam: explain(t("Kontakt und Immunantwort stützen Infektion, keine Aussage zur Ansteckungsfähigkeit.", "Temas ve bağışıklık yanıtı enfeksiyonu destekler, bulaştırıcılığı göstermez.", "Exposure and response support infection but cannot establish infectiousness.")),
    medication: explain(t("Heute keine Injektion. Bei Freigabe für Plaque-Psoriasis regulär Secukinumab 300 mg s.c. Wochen 0, 1, 2, 3, 4, dann monatlich.", "Bugün enjeksiyon yok. Onay sonrası plak psoriasiste sekukinumab 300 mg s.c. hafta 0, 1, 2, 3, 4 sonra aylık.", "No injection today. After clearance for plaque psoriasis, standard secukinumab 300 mg SC weeks 0, 1, 2, 3, 4 then monthly.")),
    differentials: [
      ddx(t("Latente TB allein wegen Symptomfreiheit", "Belirtisizlikten latent TB kararı", "Latent TB solely from absent symptoms"), explain(t("Aktive Erkrankung erst abklären.", "Önce aktif hastalığı araştırın.", "Assess for active disease first."))),
      ddx(t("Offene Lungentuberkulose", "Bulaşıcı akciğer tüberkülozu", "Contagious pulmonary TB"), explain(t("Dafür fehlt mikrobiologischer Nachweis.", "Mikrobiyolojik kanıt yok.", "Microbiological evidence lacking.")))
    ],
    safety: [explain(t("Vor Beginn Impfstatus und weitere Infekte klären, keine gleichzeitigen Lebendimpfungen.", "Başlamadan aşı ve enfeksiyonları inceleyin, eşzamanlı canlı aşı yok.", "Review vaccines and other infections before initiation, no concurrent live vaccines."))],
    detail: [explain(t("Bei positivem IGRA Anamnese, Untersuchung, Röntgen-Thorax und bei Auffälligkeit Pneumologie.", "Pozitif IGRA’da öykü, muayene, akciğer grafisi, anormallikte göğüs hastalıkları.", "Positive IGRA warrants history, exam, chest radiograph and respiratory review if abnormal."))],
    followup: explain(t("Vor Secukinumab TB-Prävention fachärztlich abwägen und Symptome überwachen.", "Sekukinumab öncesi uzmanla TB profilaksisini tartıp belirtileri izleyin.", "Consider TB prevention with specialist before secukinumab and monitor symptoms.")),
    changes: nextCare[2],
    reconsider: nextCare[1]
  },
  gaps: [t("Prävention und Startzeitpunkt mit TB-Ambulanz?", "TB birimiyle profilaksi ve başlangıç zamanı?", "Prevention and starting date with TB service?")]
})
