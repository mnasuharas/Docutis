import { a, adj, d, ddx, e, i, med, q, scene, st, t, visit } from './format.mjs'

const sources = "onych: p. 7, sampling and susceptibility | ter: 4.1–4.5"
const explain = ({ de, tr, en }) => st('interpretation', sources, de, tr, en)
const combine = (...rows) => Object.fromEntries(['de', 'tr', 'en'].map(lang => [lang, rows.map(row => row[lang]).join(' · ')]))

// First matching condition governs both the return scene and its decision.
const complication = { picked: ['d02.a03'] }
const omission = {"not": {"tested": ["i01"]}}
const nextCare = [
    explain(t("Klarer Anteil wächst.", "Temiz alan artıyor.", "Clear segment is widening.")),
    explain(t("Aktive Kante statt freie Spitze untersuchen.", "Serbest uç yerine aktif sınırı inceleyin.", "Sample active border rather than tip.")),
    explain(t("Unverzüglich Leberdiagnostik bei Verdacht auf Toxizität.", "Toksisite şüphesinde hemen karaciğer incelemesi.", "Immediate hepatic evaluation for suspected toxicity."))
  ]

export default visit({
  id: "sim-937", skill: "followup", level: "resident",
  patient: { who: t("Busfahrer, 61", "Şoför, erkek, 61", "Male driver, 61"), visit: t("Dicker Großzehennagel", "Kalın başparmak tırnağı", "Thick great toenail") },
  opening: t("Drei Packungen und vorne ist alles gelb. Soll ich gleich das nächste Rezept holen?", "Üç kutu bitti, ucu hâlâ sarı. Yenisini alayım mı?", "Three packs and the tip is still yellow. Should I get a refill?"),
  history: [
    q("q01", "previous", "key", t("Ausgangsbefund?", "İlk bulgu?", "Original result?"),
      t("Im Laborbrief stand Trichophyton rubrum rechts.", "Raporda sağda Trichophyton rubrum yazıyordu.", "Letter reported Trichophyton rubrum on right."), "positive", t("Vorbefund rechts Trichophyton rubrum", "Raporda sağda Trichophyton rubrum yazıyordu.", "Letter reported Trichophyton rubrum on right."), { why: explain(t("Früherer Nachweis sagt nichts über heutige Vitalität.", "Eski sonuç bugünkü canlılığı göstermez.", "Past detection cannot establish current viability.")) }),
    q("q02", "medication", "useful", t("Welches Rezept?", "Hangi reçete?", "Which prescription?"),
      t("Apothekenausdruck dabei.", "Eczane dökümü yanımda.", "I have the pharmacy record."), "positive", t("Apothekenliste vorgelegt", "Eczane dökümü yanımda.", "I have the pharmacy record."), { med: "m01" }),
    q("q03", "adherence", "key", t("Einnahmeschema?", "Kullanım düzeni?", "Course taken?"),
      t("Eine täglich 12 Wochen ohne Lücken, Ende vor 4 Monaten.", "12 hafta her gün bir tane aksatmadan, 4 ay önce bitti.", "One daily for 12 weeks without gaps, ended 4 months ago."), "positive", t("Täglich eine Tablette für 12 Wochen, lückenlos, Ende vor 4 Monaten", "12 hafta her gün bir tane aksatmadan, 4 ay önce bitti.", "One daily for 12 weeks without gaps, ended 4 months ago."), { after: { asked: ["q02"] }, why: explain(t("Adhärenz vor Resistenzannahme klären.", "Direnç demeden uyumu sorgulayın.", "Establish adherence before suspecting resistance.")) }),
    q("q04", "adverse", "useful", t("Verträglichkeit?", "Tolerans?", "Tolerance?"),
      t("Gut, Leberwerte vorher und in Woche 5 normal.", "İyi, önce ve hafta 5 karaciğer değerleri normal.", "Fine, liver tests normal at baseline and week 5."), "positive", t("Gut vertragen, Leberwerte initial und in Woche 5 normal", "İyi, önce ve hafta 5 karaciğer değerleri normal.", "Fine, liver tests normal at baseline and week 5."), { after: { asked: ["q03"] } }),
    q("q05", "application", "useful", t("Seitdem Lack?", "Sonra oje?", "Lacquer since?"),
      t("Nein, nur gekürzt.", "Hayır sadece kestim.", "No, trimming only."), "negative", t("Kein Lack, nur gekürzt", "Hayır sadece kestim.", "No, trimming only.")),
    q("q06", "complaint", "useful", t("Nachwuchs?", "Yeni uzama?", "New growth?"),
      t("Hinten rosa, vorne bröselt es.", "Arkası pembe, ucu ufalanıyor.", "Pink at base, crumbling tip."), "positive", t("Proximal rosa, distal bröckelig", "Arkası pembe, ucu ufalanıyor.", "Pink at base, crumbling tip.")),
    q("q07", "occupation", "useful", t("Schuhdruck?", "Ayakkabı baskısı?", "Shoe pressure?"),
      t("Rechts stößt der Zeh beim Bremsen an.", "Frende sağ parmak öne çarpıyor.", "Right toe hits shoe when braking."), "positive", t("Druck am rechten Zeh beim Bremsen", "Frende sağ parmak öne çarpıyor.", "Right toe hits shoe when braking.")),
    q("q08", "symptoms", "useful", t("Zehenzwischenräume?", "Parmak araları?", "Toe webs?"),
      t("Kein Jucken oder Nässen.", "Kaşıntı ve sulanma yok.", "No itch or ooze."), "negative", t("Interdigital weder Jucken noch Nässen", "Kaşıntı ve sulanma yok.", "No itch or ooze.")),
    q("q09", "comorbid", "useful", t("Lebererkrankung?", "Karaciğer hastalığı?", "Liver disease?"),
      t("Keine bekannt.", "Bildiğim yok.", "None known."), "negative", t("Keine Lebererkrankung bekannt", "Bildiğim yok.", "None known.")),
    q("q10", "medication", "useful", t("Weitere Tabletten?", "Başka haplar?", "Other pills?"),
      t("Metoprolol morgens.", "Sabah metoprolol.", "Morning metoprolol."), "positive", t("Metoprolol morgens", "Sabah metoprolol.", "Morning metoprolol.")),
    q("q11", "medication", "useful", t("Schwindel während der Tablettenkur?", "Kür sırasında baş dönmesi?", "Dizzy during the course?"),
      t("Nein, Puls war wie gewohnt.", "Hayır, nabız da normaldi.", "No, pulse as usual."), "negative", t("Keine Kreislaufbeschwerden unter Vorbehandlung", "Hayır, nabız da normaldi.", "No, pulse as usual."), { after: { asked: ["q10"] } })
  ],
  meds: [
    med("m01", t("Terbinafin", "Terbinafin", "Terbinafine"), "interpretation", "", [["ingredient", t("Terbinafin", "Terbinafin", "Terbinafine")], ["form", t("250 mg Tabletten", "250 mg tablet", "250 mg tablets")], ["use", t("Eine täglich 12 Wochen ohne Lücken, Ende vor 4 Monaten.", "12 hafta her gün bir tane aksatmadan, 4 ay önce bitti.", "One daily for 12 weeks without gaps, ended 4 months ago."), "q03"], ["response", t("Gut, Leberwerte vorher und in Woche 5 normal.", "İyi, önce ve hafta 5 karaciğer değerleri normal.", "Fine, liver tests normal at baseline and week 5."), "q04"]])
  ],
  exam: [
    e("e01", "useful", t("Platte messen", "Plağı ölç", "Measure plate"), [
      ["extent", "positive", t("Rechts Großzehe distal 40 % gelb verdickt, subungual bröckelig. Proximal 5 mm glatt rosa.", "Sağ ayak başparmağı distal %40 sarı kalın, altta kırıntı. Proksimal 5 mm düz pembe.", "Right great nail distal 40% thick yellow with debris, proximal 5 mm smooth pink.")]
    ]),
    e("e02", "useful", t("Übergang", "Geçiş", "Transition"), [
      ["dermoscopy", "positive", t("Glatte Quergrenze, keine proximalen Zacken.", "Düz enine sınır, proksimal sivri uzantı yok.", "Smooth transverse margin, no proximal spikes.")]
    ]),
    e("e03", "useful", t("Restliche Nägel und Füße", "Diğer tırnak ve ayaklar", "Other nails and feet"), [
      ["distribution", "negative", t("9 weitere Nägel klar, Zehenzwischenräume intakt.", "Diğer 9 tırnak temiz, aralar sağlam.", "Other 9 nails clear, intact webs.")]
    ])
  ],
  tests: [
    i("i01", "later", t("Späne von proximaler Befallsgrenze", "Tutulumun proksimalinden kırıntı", "Shavings at proximal disease edge"), "negative", t("Mikroskopie negativ, Kultur nach 4 Wochen steril.", "Mikroskopi negatif, 4 haftada üreme yok.", "Negative microscopy, no growth at 4 weeks."),
      "supported", explain(t("Negative Probe mit Wachstum beurteilen, kein alleiniger Heilbeweis.", "Negatifliği uzamayla yorumlayın, tek başına şifa göstermez.", "Interpret negative sample with growth, not proof of cure."))),
    i("i02", "none", t("Resistenztest", "Direnç testi", "Susceptibility testing"), "unavailable", t("Kein Isolat verfügbar.", "İzolat yok.", "No isolate available."),
      "conditional", explain(t("Bei erneutem Nachweis trotz adäquater Therapie erwägen.", "Yeterli tedaviye rağmen üreme varsa düşünün.", "Consider for persistent growth despite adequate therapy.")))
  ],
  steps: [
    d("d01", "differential", 1, [1, 1], t("Aktuelle Erklärung?", "Bugünkü açıklama?", "Current explanation?"), [
      a("a01", "supported", t("Auswachsende Restdystrophie", "Kalıntı distrofi", "Growing out residual damage"),
        explain(t("Gesunder proximaler Streifen trotz alter distaler Trübung.", "Distal eski bulanıklığa rağmen sağlıklı proksimal şerit.", "Healthy proximal strip despite old distal opacity."))),
      a("a02", "conditional", t("Persistierende Onychomykose", "Süren onikomikoz", "Persistent onychomycosis"),
        explain(t("Erneute proximale Ausbreitung wäre verdächtig.", "Proksimale yeni yayılım şüpheli olur.", "Renewed proximal spread would raise suspicion."))),
      a("a03", "conditional", t("Traumatische Onycholyse", "Travmatik onikoliz", "Traumatic onycholysis"),
        explain(t("Schuhdruck kann distal mitwirken.", "Ayakkabı baskısı uçta etkili olabilir.", "Shoe impact may contribute distally.")))
    ]),
    d("d02", "management", 1, [1, 1], t("Zweiter Kurs?", "İkinci kür?", "Second course?"), [
      a("a01", "supported", t("Erneut beproben und Nagelwachstum messen", "Örnek al, uzamayı izle", "Resample and measure nail growth"),
        explain(t("Distale Farbe allein rechtfertigt keine Wiederholung.", "Uçtaki renk tek başına tekrar nedeni değil.", "Distal colour alone cannot justify retreatment."))),
      a("a02", "alternative", t("Druck entlasten und eng kontrollieren", "Basıyı azalt, yakın izle", "Relieve pressure and follow closely"),
        explain(t("Bei klarem proximalem Nachwuchs vertretbar.", "Proksimal sağlıklı uzamada uygun.", "Reasonable when healthy growth is apparent."))),
      a("a03", "unsafe", t("Resttabletten selbstständig fortsetzen", "Kalan tabletlere kendi başına devam", "Self-restart leftover tablets"),
        explain(t("Leberrisiko und Wechselwirkungen vor neuer Gabe prüfen.", "Yeni kür öncesi karaciğer riski ve etkileşimleri inceleyin.", "Review hepatic risk and interactions before retreating.")))
    ]),
    d("d03", "counselling", 1, [1, 1], t("Verlaufsmarker?", "İzlem göstergesi?", "Follow-up marker?"), [
      a("a01", "supported", t("Klaren Streifen fotografieren", "Temiz şeridi fotoğrafla", "Photograph clear band"),
        explain(t("Proximalen Abstand mit Maßstab erfassen.", "Proksimal mesafeyi cetvelle ölçün.", "Measure clear proximal distance with ruler."))),
      a("a02", "incomplete", t("Nur Nagelspitze vergleichen", "Yalnız tırnak ucunu karşılaştır", "Compare nail tip alone"),
        explain(t("Schneiden verändert die Spitze.", "Kesim ucu değiştirir.", "Clipping alters the tip."))),
      a("a03", "alternative", t("Grenze in Millimetern protokollieren", "Sınırı milimetreyle kaydet", "Chart border in millimetres"),
        explain(t("Auch ohne Foto ist der Abstand zum proximalen Falz reproduzierbar.", "Fotoğraf olmadan da proksimal kıvrım mesafesi izlenebilir.", "Distance from proximal fold is measurable without photography.")))
    ]),
    d("d04", "followup", 1, [1, 1], t("Bei erneutem Erregernachweis?", "Yeniden üreme olursa?", "If organism recovered again?"), [
      a("a01", "supported", t("Spezies und Empfindlichkeit prüfen", "Tür ve duyarlılığı incele", "Review species and susceptibility"),
        explain(t("Bei echtem Versagen gezielte Resistenzabklärung erwägen.", "Gerçek başarısızlıkta direnç incelemesi düşünün.", "Consider targeted resistance testing for true failure."))),
      a("a02", "incomplete", t("Automatisch auf Itraconazol umstellen", "Doğrudan itrakonazole geç", "Automatically switch to itraconazole"),
        explain(t("Erst Erreger und Interaktionen klären.", "Önce etken ve etkileşimleri araştırın.", "Check pathogen and interactions first.")))
    ]),
    d("d05", "followup", 2, [1, 1], t("Wie reagieren Sie auf diesen Verlauf?", "Bu seyirde ne yaparsınız?", "How would you act on this course?"), [
      a("a01", "supported", t("Weiter auswachsen lassen", "Uzamasını izle", "Allow growth"),
        nextCare[0], { adjust: [adj(complication, "incomplete", nextCare[2]), adj(omission, "incomplete", nextCare[1])] }),
      a("a02", "incomplete", t("Keil proximal beproben", "Kamadan proksimal örnek", "Sample proximal wedge"),
        nextCare[0], { adjust: [adj(complication, "incomplete", nextCare[2]), adj(omission, "supported", nextCare[1])] }),
      a("a03", "incomplete", t("Sofort stoppen und akut abklären", "Hemen kes, acil incele", "Stop now, urgent assessment"),
        nextCare[0], { adjust: [adj(complication, "supported", nextCare[2]), adj(omission, "incomplete", nextCare[1])] })
    ])
  ],
  followup: { delayDays: 84, when: t("Kontrolle nach 84 Tagen", "84 gün sonra kontrol", "Review after 84 days"), scenes: [
    scene("s01", complication, t("Nach eigenem Neustart heute dunkler Urin.", "Kendi başına yeniden başladı, bugün idrar koyu.", "Dark urine today after self-restart."), [
      ["neutral", t("Übelkeit und gelbe Skleren.", "Bulantı ve sarı sklera.", "Nausea and scleral icterus.")]
    ]),
    scene("s02", omission, t("Ohne Nachprobe jetzt seitliche Trübung.", "Kontrol örneği yok, yanda bulanıklık başladı.", "No repeat sample, new lateral opacity."), [
      ["neutral", t("Gelber Keil bis 2 mm vor Falz.", "Kıvrıma 2 mm kalan sarı kama.", "Yellow wedge within 2 mm of fold.")]
    ]),
    scene("s03", null, t("Nur noch gelbe Spitze.", "Sadece uç sarı.", "Yellow tip only."), [
      ["neutral", t("Proximal 8 mm klar.", "Proksimal 8 mm temiz.", "Clear proximal 8 mm.")]
    ])
  ] },
  report: {
    objective: t("Therapieversagen objektivieren", "Başarısızlığı nesnelleştir", "Verify treatment failure"),
    second: t("Proximalen Abstand mit Maßstab erfassen.", "Proksimal mesafeyi cetvelle ölçün.", "Measure clear proximal distance with ruler."),
    takeaway: explain(t("Der proximale Verlauf zählt mehr als alte distale Farbe.", "Proksimal seyir eski uç renginden önemlidir.", "Proximal change outweighs old distal colour.")),
    summary: explain(combine(t("Busfahrer, 61", "Şoför, erkek, 61", "Male driver, 61"), t("Dicker Großzehennagel", "Kalın başparmak tırnağı", "Thick great toenail"), t("Auswachsende Restdystrophie", "Kalıntı distrofi", "Growing out residual damage"))),
    diagnosis: explain(combine(t("Auswachsende Restdystrophie", "Kalıntı distrofi", "Growing out residual damage"), t("Gesunder proximaler Streifen trotz alter distaler Trübung.", "Distal eski bulanıklığa rağmen sağlıklı proksimal şerit.", "Healthy proximal strip despite old distal opacity."))),
    exam: explain(t("Gesunder proximaler Streifen trotz alter distaler Trübung.", "Distal eski bulanıklığa rağmen sağlıklı proksimal şerit.", "Healthy proximal strip despite old distal opacity.")),
    medication: explain(t("Kein neues Rezept. Vor oralem Terbinafin Leberstatus und CYP2D6-Interaktionen prüfen, Leberwerte nach 4 bis 6 Wochen.", "Yeni reçete yok. Oral terbinafin öncesi karaciğer ve CYP2D6 etkileşimlerini, 4 ila 6 haftada karaciğer testlerini kontrol edin.", "No refill. Check hepatic status and CYP2D6 interactions before oral terbinafine, liver tests at 4 to 6 weeks.")),
    differentials: [
      ddx(t("Persistierende Onychomykose", "Süren onikomikoz", "Persistent onychomycosis"), explain(t("Erneute proximale Ausbreitung wäre verdächtig.", "Proksimale yeni yayılım şüpheli olur.", "Renewed proximal spread would raise suspicion."))),
      ddx(t("Traumatische Onycholyse", "Travmatik onikoliz", "Traumatic onycholysis"), explain(t("Schuhdruck kann distal mitwirken.", "Ayakkabı baskısı uçta etkili olabilir.", "Shoe impact may contribute distally.")))
    ],
    safety: [explain(t("Bei aktiver oder chronischer Lebererkrankung vermeiden.", "Aktif veya kronik karaciğer hastalığında kaçının.", "Avoid with active or chronic liver disease."))],
    detail: [explain(t("Distale Farbe allein rechtfertigt keine Wiederholung.", "Uçtaki renk tek başına tekrar nedeni değil.", "Distal colour alone cannot justify retreatment."))],
    followup: explain(t("Bei echtem Versagen gezielte Resistenzabklärung erwägen.", "Gerçek başarısızlıkta direnç incelemesi düşünün.", "Consider targeted resistance testing for true failure.")),
    changes: nextCare[2],
    reconsider: nextCare[1]
  },
  gaps: [t("Wann zusätzliche PCR nach Vorbehandlung?", "Tedavi sonrası ne zaman ek PCR?", "When to add PCR after treatment?")]
})
