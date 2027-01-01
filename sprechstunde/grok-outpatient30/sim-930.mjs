import { a, adj, d, ddx, e, i, med, q, scene, st, t, visit } from './format.mjs'

const sources = "ad: §4.1 p. 56 | dup: 4.1–4.5, AD adults | mo: 4.1–4.4"
const explain = ({ de, tr, en }) => st('interpretation', sources, de, tr, en)
const combine = (...rows) => Object.fromEntries(['de', 'tr', 'en'].map(lang => [lang, rows.map(row => row[lang]).join(' · ')]))

// First matching condition governs both the return scene and its decision.
const complication = { picked: ['d02.a03'] }
const omission = {"not": {"asked": ["q04"]}}
const nextCare = [
    explain(t("Objektiver und subjektiver Gewinn.", "Nesnel ve öznel düzelme.", "Objective and subjective benefit.")),
    explain(t("Teilansprechen rechtfertigt Optimierung.", "Kısmi yanıtta tedaviyi düzenleyin.", "Partial response warrants optimisation.")),
    explain(t("Nach Dauersteroid nicht abrupt absetzen.", "Uzun kullanım sonrası aniden kesmeyin.", "Avoid abrupt withdrawal after prolonged steroids."))
  ]

export default visit({
  id: "sim-930", skill: "followup", level: "resident",
  patient: { who: t("Lehrerin, 36", "Öğretmen, kadın, 36", "Female teacher, 36"), visit: t("Nächtliche Kratzattacken", "Gece kaşıma nöbetleri", "Night scratching") },
  opening: t("Ich schlafe im Lehrerzimmer ein. Gibt es etwas, das länger hilft?", "Öğretmenler odasında uyuyakalıyorum. Daha kalıcı bir çare var mı?", "I fall asleep in the staff room. Can anything help for longer?"),
  history: [
    q("q01", "onset", "useful", t("Erste Schübe?", "İlk ataklar?", "First flares?"),
      t("Seit dem Kindergarten in den Beugen.", "Anaokulundan beri kıvrımlarda.", "Flexures since preschool."), "positive", t("Beugenschübe seit Kindergartenalter", "Anaokulundan beri kıvrımlarda.", "Flexures since preschool.")),
    q("q02", "symptoms", "key", t("Schlafverlust?", "Uyku kaybı?", "Sleep loss?"),
      t("5 Nächte pro Woche wach, Jucken 9/10.", "Haftada 5 gece uyanıyorum, kaşıntı 9/10.", "Awake 5 nights weekly, itch 9/10."), "positive", t("Schlafunterbrechung 5 Nächte pro Woche, Pruritus 9/10", "Haftada 5 gece uyanıyorum, kaşıntı 9/10.", "Awake 5 nights weekly, itch 9/10."), { why: explain(t("Schlafverlust begründet hohen Leidensdruck.", "Uyku kaybı ağır yük göstergesidir.", "Sleep loss marks substantial burden.")) }),
    q("q03", "medication", "useful", t("Letzter Plan?", "Son plan?", "Last plan?"),
      t("Hier ist der Schulungsbogen mit Rezept.", "Eğitim formum ve reçetem burada.", "Here are my education sheet and prescription."), "positive", t("Schulungsplan und Rezept vorgelegt", "Eğitim formum ve reçetem burada.", "Here are my education sheet and prescription."), { med: "m01" }),
    q("q04", "application", "key", t("Wie umgesetzt?", "Nasıl uyguladınız?", "What did you do?"),
      t("14 Tage täglich dünn auf Rumpfherde, dann wie vereinbart Pause.", "14 gün gövdedeki alanlara her gün ince, sonra planlı ara.", "Thinly daily on trunk patches for 14 days then planned break."), "positive", t("Rumpfherde 14 Tage täglich dünn behandelt, danach planmäßige Pause", "14 gün gövdedeki alanlara her gün ince, sonra planlı ara.", "Thinly daily on trunk patches for 14 days then planned break."), { after: { asked: ["q03"] }, why: explain(t("Dosis und Ort vor Eskalation prüfen.", "Basamak öncesi doz ve yeri doğrulayın.", "Verify dose and site before escalation.")) }),
    q("q05", "adherence", "useful", t("Wirkung und Pflege?", "Yanıt ve bakım?", "Effect and care?"),
      t("Rückfall nach 3 Tagen trotz täglicher Basispflege.", "Günlük bakıma rağmen 3 günde nüks.", "Relapse in 3 days despite daily emollients."), "positive", t("Rezidiv nach 3 Tagen trotz täglicher Pflege", "Günlük bakıma rağmen 3 günde nüks.", "Relapse in 3 days despite daily emollients."), { after: { asked: ["q04"] } }),
    q("q06", "previous", "useful", t("Lichttherapie?", "Fototerapi?", "Light therapy?"),
      t("Nach 24 Sitzungen weiter Schübe.", "24 seans sonrası hâlâ atak var.", "Still flaring after 24 sessions."), "positive", t("Schübe trotz 24 UV-Sitzungen", "24 seans sonrası hâlâ atak var.", "Still flaring after 24 sessions.")),
    q("q07", "comorbid", "useful", t("Augen und Atemwege?", "Göz ve solunum?", "Eyes and airways?"),
      t("Heuschnupfen, trockene Augen.", "Polen alerjisi, göz kuruluğu.", "Hay fever, dry eyes."), "positive", t("Pollinose und trockene Augen", "Polen alerjisi, göz kuruluğu.", "Hay fever, dry eyes.")),
    q("q08", "symptoms", "useful", t("Fieber oder Bläschen?", "Ateş veya kabarcık?", "Fever or blisters?"),
      t("Kein Fieber, keine Blasen.", "Ateş ve kabarcık yok.", "Neither fever nor blisters."), "negative", t("Afebril, keine Blasen", "Ateş ve kabarcık yok.", "Neither fever nor blisters.")),
    q("q09", "reproductive", "useful", t("Kinderwunsch, Schwangerschaft, Stillen?", "Çocuk planı, gebelik, emzirme?", "Planning, pregnant or nursing?"),
      t("Alles verneint.", "Hiçbiri yok.", "None of these."), "negative", t("Kinderwunsch, Schwangerschaft und Stillzeit verneint", "Hiçbiri yok.", "None of these.")),
    q("q10", "expectations", "useful", t("Spritzen denkbar?", "İğne olur mu?", "Would injections work for you?"),
      t("Mit Anleitung ja, Impfpass dabei.", "Öğretirseniz olur, aşı kartım yanımda.", "With training yes, I brought vaccination records."), "positive", t("Selbstinjektion nach Schulung gewünscht, Impfpass vorhanden", "Öğretirseniz olur, aşı kartım yanımda.", "With training yes, I brought vaccination records.")),
    q("q11", "symptoms", "useful", t("Haben Sie aktuell Schmerzen am Auge?", "Şu an göz ağrınız var mı?", "Any eye pain now?"),
      t("Nur Trockenheit abends, kein Schmerz und normale Sicht.", "Sadece akşamları kuruluk, ağrı yok ve görmem normal.", "Only evening dryness, no pain and vision normal."), "negative", t("Abendliche Augentrockenheit, kein Schmerz oder Visusverlust", "Sadece akşamları kuruluk, ağrı yok ve görmem normal.", "Only evening dryness, no pain and vision normal."), { after: { asked: ["q07"] } })
  ],
  meds: [
    med("m01", t("Mometasonfuroat", "Mometazon furoat", "Mometasone furoate"), "interpretation", "", [["ingredient", t("Mometasonfuroat", "Mometazon furoat", "Mometasone furoate")], ["form", t("1 mg/g Salbe", "1 mg/g pomad", "1 mg/g ointment")], ["use", t("14 Tage täglich dünn auf Rumpfherde, dann wie vereinbart Pause.", "14 gün gövdedeki alanlara her gün ince, sonra planlı ara.", "Thinly daily on trunk patches for 14 days then planned break."), "q04"], ["response", t("Rückfall nach 3 Tagen trotz täglicher Basispflege.", "Günlük bakıma rağmen 3 günde nüks.", "Relapse in 3 days despite daily emollients."), "q05"]])
  ],
  exam: [
    e("e01", "useful", t("Beugen und Stamm", "Kıvrımlar ve gövde", "Flexures and trunk"), [
      ["primary", "positive", t("Symmetrische lichenifizierte rote Plaques mit Exkoriationen, BSA 24 %, EASI 23.", "Simetrik likenifiye kırmızı plaklar ve ekskoriasyon, BSA %24, EASI 23.", "Symmetric lichenified red plaques and excoriations, BSA 24%, EASI 23.")]
    ]),
    e("e02", "useful", t("Krusten prüfen", "Krut ara", "Check crusts"), [
      ["secondary", "negative", t("Keine honiggelben Krusten oder ausgestanzten Erosionen.", "Bal rengi krut veya zımba deliği erozyon yok.", "No honey crust or punched-out erosions.")]
    ]),
    e("e03", "useful", t("Augenstatus", "Göz muayenesi", "Eye check"), [
      ["eyes", "negative", t("Konjunktiven nicht gerötet.", "Konjonktival kızarıklık yok.", "No conjunctival redness.")]
    ])
  ],
  tests: [
    i("i01", "now", t("DLQI erheben", "DLQI ölç", "Measure DLQI"), "positive", t("DLQI 19/30, Unterricht beeinträchtigt.", "DLQI 19/30, dersler aksıyor.", "DLQI 19/30, teaching affected."),
      "supported", explain(t("Verlauf neben EASI messen.", "EASI ile birlikte izleyin.", "Follow alongside EASI."))),
    i("i02", "none", t("Gesamt-IgE", "Total IgE", "Total IgE"), "unavailable", t("Keine Serumprobe.", "Serum alınmadı.", "No serum sample."),
      "unnecessary", explain(t("Keine Dosissteuerung hier.", "Burada dozu belirlemez.", "Does not guide this dose.")))
  ],
  steps: [
    d("d01", "differential", 1, [1, 1], t("Muster?", "Örüntü?", "Pattern?"), [
      a("a01", "supported", t("Atopische Dermatitis", "Atopik dermatit", "Atopic dermatitis"),
        explain(t("Früher Beginn und chronische Beugenlichenifikation.", "Erken başlangıç ve kronik fleksural likenifikasyon.", "Early onset and chronic flexural lichenification."))),
      a("a02", "conditional", t("Kontaktallergie als Zusatz", "Ek temas alerjisi", "Additional contact allergy"),
        explain(t("Bei lokaler Produktreaktion testen.", "Ürünle lokal reaksiyonda test edin.", "Test if product-specific flares occur."))),
      a("a03", "incomplete", t("Plaque-Psoriasis", "Plak psoriasis", "Plaque psoriasis"),
        explain(t("Unscharfe Beugenherde dominieren.", "Belirsiz sınırlı fleksural odaklar baskın.", "Poorly defined flexural lesions dominate.")))
    ]),
    d("d02", "management", 1, [1, 1], t("Langzeitstrategie?", "Uzun dönem strateji?", "Long-term plan?"), [
      a("a01", "supported", t("Dupilumab plus Lokaltherapie", "Dupilumab ve lokal tedavi", "Dupilumab plus topical therapy"),
        explain(t("Trotz Lokaltherapie und UV unkontrolliert. Systemindikation dokumentieren.", "Lokal ve UV ile kontrolsüz. Sistemik endikasyonu belgeleyin.", "Uncontrolled despite topicals and UV. Document systemic indication."))),
      a("a02", "alternative", t("Andere zugelassene Systemoption abwägen", "Ruhsatlı başka sistemik seçeneği tart", "Discuss another licensed systemic"),
        explain(t("Komorbidität und Präferenz entscheiden mit.", "Eşlik eden hastalık ve tercih önemlidir.", "Comorbidity and preferences matter."))),
      a("a03", "unsafe", t("Dauertherapie mit Prednisolon", "Sürekli prednizolon", "Maintenance oral prednisolone"),
        explain(t("Kumulative Schäden bei chronischem Einsatz.", "Kronik kullanımda birikimli zarar.", "Chronic exposure causes cumulative harms."))),
      a("a04", "incomplete", t("Einen weiteren identischen Lokalzyklus abwarten", "Aynı lokal kürü tekrar bekle", "Wait for another identical topical cycle"),
        explain(t("Kurze Rezidivintervalle und Schlafverlust sprechen gegen weiteres Zuwarten.", "Sık nüks ve uyku kaybı beklemeye karşıdır.", "Rapid relapse and sleep loss weigh against delay.")))
    ]),
    d("d03", "counselling", 1, [1, 1], t("Vor erster Injektion?", "İlk enjeksiyon öncesi?", "Before first injection?"), [
      a("a01", "supported", t("Impfstatus vor Therapiebeginn prüfen", "Aşı kartını incele", "Review vaccines before start"),
        explain(t("Lebendimpfungen vorher aktualisieren, unter Dupilumab vermeiden.", "Canlı aşıları önce tamamlayın, dupilumab altında kaçının.", "Update live vaccines first, avoid during dupilumab."))),
      a("a02", "incomplete", t("Impfungen generell pausieren", "Tüm aşıları ertele", "Suspend all vaccination"),
        explain(t("Totimpfstoffe sind möglich.", "İnaktif aşılar yapılabilir.", "Inactivated vaccines are possible."))),
      a("a03", "unsafe", t("Lebendimpfung parallel beginnen", "Canlı aşıya eşzamanlı başla", "Give concurrent live vaccine"),
        explain(t("Sicherheit der gleichzeitigen Anwendung nicht belegt.", "Eşzamanlı güvenlilik gösterilmemiştir.", "Safety of concurrent administration is unestablished.")))
    ]),
    d("d04", "followup", 1, [1, 1], t("Bei Lichtscheu und Augenschmerz?", "Fotofobi ve göz ağrısında?", "Photophobia and ocular pain?"), [
      a("a01", "supported", t("Dringend augenärztlich untersuchen", "Acil göz muayenesi iste", "Arrange urgent ophthalmology review"),
        explain(t("Bei Keratitisverdacht nicht bis Woche 16 warten.", "Keratit şüphesinde hafta 16 beklenmez.", "Do not wait until week 16 if keratitis suspected."))),
      a("a02", "unsafe", t("Pflege bis zur Verlaufskontrolle", "Kontrole kadar yalnız bakım", "Lubrication until scheduled review"),
        explain(t("Schmerz kann Hornhautbefall anzeigen.", "Ağrı kornea tutulumunu gösterebilir.", "Pain may indicate corneal disease.")))
    ]),
    d("d05", "followup", 2, [1, 1], t("Wie reagieren Sie auf diesen Verlauf?", "Bu seyirde ne yaparsınız?", "How would you act on this course?"), [
      a("a01", "supported", t("Wirksame Therapie fortsetzen", "Etkili tedaviyi sürdür", "Continue effective therapy"),
        nextCare[0], { adjust: [adj(complication, "incomplete", nextCare[2]), adj(omission, "incomplete", nextCare[1])] }),
      a("a02", "incomplete", t("Lokalplan schulen und nachmessen", "Lokal eğitimi verip yeniden ölç", "Teach topical plan and reassess"),
        nextCare[0], { adjust: [adj(complication, "incomplete", nextCare[2]), adj(omission, "supported", nextCare[1])] }),
      a("a03", "incomplete", t("Kontrolliert ausschleichen und wechseln", "Gözetimle azalt ve değiştir", "Supervised taper and switch"),
        nextCare[0], { adjust: [adj(complication, "supported", nextCare[2]), adj(omission, "incomplete", nextCare[1])] })
    ])
  ],
  followup: { delayDays: 112, when: t("Kontrolle nach 112 Tagen", "112 gün sonra kontrol", "Review after 112 days"), scenes: [
    scene("s01", complication, t("Schübe bei jeder Tablettenreduktion.", "Her tablet azaltımında atak.", "Flares with every tablet reduction."), [
      ["neutral", t("EASI 21, neue Striae.", "EASI 21, yeni strialar.", "EASI 21, new striae.")]
    ]),
    scene("s02", omission, t("Lokalplan blieb unklar, sie ließ ihn weg.", "Lokal plan anlaşılmadı, uygulamadı.", "Unclear topical plan, omitted it."), [
      ["neutral", t("EASI 14, entzündete Beugen.", "EASI 14, aktif fleksural alanlar.", "EASI 14, active flexures.")]
    ]),
    scene("s03", null, t("Schläft wieder durch.", "Artık deliksiz uyuyor.", "Sleeping through again."), [
      ["neutral", t("EASI 5, DLQI 3.", "EASI 5, DLQI 3.", "EASI 5, DLQI 3.")]
    ])
  ] },
  report: {
    objective: t("Systemindikation dokumentieren", "Sistemik endikasyonu belgele", "Document systemic eligibility"),
    second: t("Lebendimpfungen vorher aktualisieren, unter Dupilumab vermeiden.", "Canlı aşıları önce tamamlayın, dupilumab altında kaçının.", "Update live vaccines first, avoid during dupilumab."),
    takeaway: explain(t("Schlaf und Schubabstand ergänzen die Fläche.", "Uyku ve atak aralığı alan ölçümünü tamamlar.", "Sleep and relapse interval complement area.")),
    summary: explain(combine(t("Lehrerin, 36", "Öğretmen, kadın, 36", "Female teacher, 36"), t("Nächtliche Kratzattacken", "Gece kaşıma nöbetleri", "Night scratching"), t("Atopische Dermatitis", "Atopik dermatit", "Atopic dermatitis"))),
    diagnosis: explain(combine(t("Atopische Dermatitis", "Atopik dermatit", "Atopic dermatitis"), t("Früher Beginn und chronische Beugenlichenifikation.", "Erken başlangıç ve kronik fleksural likenifikasyon.", "Early onset and chronic flexural lichenification."))),
    exam: explain(t("Früher Beginn und chronische Beugenlichenifikation.", "Erken başlangıç ve kronik fleksural likenifikasyon.", "Early onset and chronic flexural lichenification.")),
    medication: explain(t("Dupilumab initial 600 mg s.c. an 2 Stellen zu 300 mg, dann 300 mg alle 2 Wochen. Ohne Ansprechen nach 16 Wochen Abbruch erwägen.", "Dupilumab başlangıçta 2 yere 300 mg s.c., toplam 600 mg, sonra 2 haftada bir 300 mg. 16 haftada yanıtsızsa kesmeyi düşünün.", "Dupilumab 600 mg SC initially as 2 separate 300 mg injections, then 300 mg every 2 weeks. Consider stopping for nonresponse at 16 weeks.")),
    differentials: [
      ddx(t("Kontaktallergie als Zusatz", "Ek temas alerjisi", "Additional contact allergy"), explain(t("Bei lokaler Produktreaktion testen.", "Ürünle lokal reaksiyonda test edin.", "Test if product-specific flares occur."))),
      ddx(t("Plaque-Psoriasis", "Plak psoriasis", "Plaque psoriasis"), explain(t("Unscharfe Beugenherde dominieren.", "Belirsiz sınırlı fleksural odaklar baskın.", "Poorly defined flexural lesions dominate.")))
    ],
    safety: [explain(t("Überempfindlichkeit ausschließen, Augenbeschwerden melden.", "Aşırı duyarlılığı dışlayın, göz belirtilerini bildirin.", "Exclude hypersensitivity, report ocular symptoms."))],
    detail: [explain(t("Trotz Lokaltherapie und UV unkontrolliert. Systemindikation dokumentieren.", "Lokal ve UV ile kontrolsüz. Sistemik endikasyonu belgeleyin.", "Uncontrolled despite topicals and UV. Document systemic indication."))],
    followup: explain(t("Bei Keratitisverdacht nicht bis Woche 16 warten.", "Keratit şüphesinde hafta 16 beklenmez.", "Do not wait until week 16 if keratitis suspected.")),
    changes: nextCare[2],
    reconsider: nextCare[1]
  },
  gaps: [t("Alternative bei chronischer Augenreizung?", "Kronik göz tahrişinde alternatif?", "Alternative for chronic eye irritation?")]
})
