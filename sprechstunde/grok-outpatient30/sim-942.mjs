import { a, adj, d, ddx, e, i, med, q, scene, st, t, visit } from './format.mjs'

const sources = "psl: pp. 22–23, 174–176 | cal: 4.1–4.4 | sec: 4.1–4.5"
const explain = ({ de, tr, en }) => st('interpretation', sources, de, tr, en)
const combine = (...rows) => Object.fromEntries(['de', 'tr', 'en'].map(lang => [lang, rows.map(row => row[lang]).join(' · ')]))

// First matching condition governs both the return scene and its decision.
const complication = { picked: ['d02.a03', 'd03.a02'] }
const omission = {"any": [{"not": {"tested": ["i01"]}}, {"not": {"tested": ["i02"]}}]}
const nextCare = [
    explain(t("Gutes Ansprechen in beiden Dimensionen.", "İki ölçütte de iyi yanıt.", "Good response on both measures.")),
    explain(t("Fehlende Sicherheitsbefunde vor jeder Freigabe nachfordern. Der PASI erfasst Scham nicht.", "Onay öncesi eksik güvenlik sonuçlarını tamamlayın. PASI utancı ölçmez.", "Resolve missing safety records before clearance. PASI misses embarrassment.")),
    explain(t("Exposition klären, schwere Infektion ausschließen.", "Maruziyeti belirleyip ağır enfeksiyonu dışlayın.", "Clarify exposure, exclude serious infection."))
  ]

export default visit({
  id: "sim-942", skill: "followup", level: "resident",
  patient: { who: t("Lagerist, 45", "Depocu, erkek, 45", "Male warehouse worker, 45"), visit: t("Ausgedehnte Schuppenherde", "Yaygın skuamlı alanlar", "Widespread scaly patches") },
  opening: t("Im Spind liegt ein zweites schwarzes Hemd. Bis mittags sind beide weiß.", "Dolapta ikinci siyah gömleğim var. Öğlene ikisi de beyaz oluyor.", "I keep a spare black shirt in my locker. Both are white by lunch."),
  history: [
    q("q01", "onset", "useful", t("Ausbreitung wann?", "Ne zaman yayıldı?", "When did it spread?"),
      t("Seit 12 Jahren Ellenbogen, jetzt ganzer Rücken.", "12 yıldır dirsek, şimdi tüm sırt.", "Elbows for 12 years, now whole back."), "positive", t("Ellenbogen seit 12 Jahren, Ausbreitung auf Rücken", "12 yıldır dirsek, şimdi tüm sırt.", "Elbows for 12 years, now whole back.")),
    q("q02", "medication", "useful", t("Letzte Verordnung?", "Son reçete?", "Last prescription?"),
      t("Kombisalbe laut Plan.", "Plandaki kombine pomad.", "Combination ointment on chart."), "positive", t("Kombinationssalbe laut Plan", "Plandaki kombine pomad.", "Combination ointment on chart."), { med: "m01" }),
    q("q03", "application", "key", t("Rücken erreicht?", "Sırta ulaşabildiniz mi?", "Could you reach your back?"),
      t("Partner half täglich dünn für 4 Wochen, dann planmäßig beendet.", "Eşim 4 hafta her gün ince sürdü, planlı bitirdik.", "Partner applied thinly daily for 4 weeks then stopped per plan."), "positive", t("Täglich dünn mit Partnerhilfe für 4 Wochen, planmäßig beendet", "Eşim 4 hafta her gün ince sürdü, planlı bitirdik.", "Partner applied thinly daily for 4 weeks then stopped per plan."), { after: { asked: ["q02"] }, why: explain(t("Rücken als Anwendungslücke prüfen.", "Sırtta eksik uygulamayı araştırın.", "Check inaccessible sites before escalation.")) }),
    q("q04", "adherence", "useful", t("Effekt?", "Etkisi?", "Benefit?"),
      t("Schuppen dünner, Fläche nahm zu.", "Skuam inceldi, alan genişledi.", "Less scale, larger area."), "positive", t("Weniger Schuppung, zunehmende Fläche", "Skuam inceldi, alan genişledi.", "Less scale, larger area."), { after: { asked: ["q03"] } }),
    q("q05", "previous", "useful", t("Licht oder Tabletten?", "Işık veya tablet?", "Phototherapy or tablets?"),
      t("UVB erfolglos, Methotrexat wegen Übelkeit ärztlich beendet.", "UVB etkisiz, metotreksatı hekim bulantıdan kesti.", "UVB failed, physician stopped methotrexate for nausea."), "positive", t("UVB erfolglos, Methotrexat wegen Übelkeit ärztlich beendet", "UVB etkisiz, metotreksatı hekim bulantıdan kesti.", "UVB failed, physician stopped methotrexate for nausea.")),
    q("q06", "symptoms", "useful", t("Morgensteife, Fersenschmerz?", "Sabah tutukluğu, topuk ağrısı?", "Morning stiffness or heel pain?"),
      t("Weder noch, keine dicken Finger.", "İkisi de yok, parmak şişliği yok.", "Neither, no swollen fingers."), "negative", t("Keine Morgensteife, Fersenschmerzen oder Fingerschwellung", "İkisi de yok, parmak şişliği yok.", "Neither, no swollen fingers.")),
    q("q07", "comorbid", "safety", t("Darmentzündung oder wiederholter Soor?", "Bağırsak iltihabı veya tekrarlayan pamukçuk?", "Bowel inflammation or recurrent thrush?"),
      t("Beides nie.", "İkisi de olmadı.", "Neither ever."), "negative", t("Keine Darmentzündung oder rezidivierender Soor", "İkisi de olmadı.", "Neither ever."), { why: explain(t("Relevant für IL-17-Hemmung.", "IL-17 inhibisyonu için önemli.", "Matters for IL-17 blockade.")) }),
    q("q08", "contacts", "useful", t("Tuberkulosekontakt oder Infekte?", "Tüberküloz teması veya enfeksiyon?", "TB exposure or infection?"),
      t("Kein Kontakt, kein Husten oder Fieber.", "Temas, öksürük ve ateş yok.", "No exposure, cough or fever."), "negative", t("Kein TB-Kontakt, Husten oder Fieber", "Temas, öksürük ve ateş yok.", "No exposure, cough or fever.")),
    q("q09", "psychosocial", "useful", t("Freizeit?", "Boş zaman?", "Leisure?"),
      t("Seit einem Jahr nicht schwimmen gewesen.", "Bir yıldır yüzmeye gitmedim.", "Stopped swimming a year ago."), "positive", t("Seit einem Jahr Schwimmbadvermeidung", "Bir yıldır yüzmeye gitmedim.", "Stopped swimming a year ago.")),
    q("q10", "expectations", "useful", t("Therapiepräferenz?", "Tedavi tercihi?", "Treatment preference?"),
      t("Nach Schulung spritze ich lieber selbst.", "Eğitimden sonra kendim enjeksiyon isterim.", "I'd prefer self-injection after training."), "positive", t("Selbstinjektion nach Schulung bevorzugt", "Eğitimden sonra kendim enjeksiyon isterim.", "I'd prefer self-injection after training.")),
    q("q11", "previous", "useful", t("Wie lief die Tablettentherapie genau?", "Tablet tedavisi nasıldı?", "Previous tablet schedule?"),
      t("Laut Brief Methotrexat 15 mg einmal wöchentlich für 8 Wochen, auch mit Folsäure blieb mir übel.", "Rapora göre metotreksat 8 hafta haftada bir 15 mg, folik aside rağmen bulantı sürdü.", "Letter says methotrexate 15 mg once weekly for 8 weeks, nausea despite folate."), "positive", t("Methotrexat 15 mg einmal wöchentlich über 8 Wochen, Übelkeit trotz Folsäure", "Rapora göre metotreksat 8 hafta haftada bir 15 mg, folik aside rağmen bulantı sürdü.", "Letter says methotrexate 15 mg once weekly for 8 weeks, nausea despite folate."), { after: { asked: ["q05"] } })
  ],
  meds: [
    med("m01", t("Calcipotriol und Betamethason", "Kalsipotriol ve betametazon", "Calcipotriol and betamethasone"), "interpretation", "", [["ingredient", t("Calcipotriol und Betamethason", "Kalsipotriol ve betametazon", "Calcipotriol and betamethasone")], ["form", t("50 µg/g plus 0,5 mg/g Salbe", "50 µg/g ve 0,5 mg/g pomad", "50 µg/g plus 0.5 mg/g ointment")], ["use", t("Partner half täglich dünn für 4 Wochen, dann planmäßig beendet.", "Eşim 4 hafta her gün ince sürdü, planlı bitirdik.", "Partner applied thinly daily for 4 weeks then stopped per plan."), "q03"], ["response", t("Schuppen dünner, Fläche nahm zu.", "Skuam inceldi, alan genişledi.", "Less scale, larger area."), "q04"]])
  ],
  exam: [
    e("e01", "useful", t("Streckseiten und Rücken", "Ekstansörler ve sırt", "Extensors and back"), [
      ["primary", "positive", t("Scharf rote infiltrierte Plaques mit silberweißen Lamellen, symmetrisch. BSA 18 %, PASI 16.", "Keskin kırmızı infiltre simetrik plaklar, gümüşi beyaz lameller. BSA %18, PASI 16.", "Sharply red indurated symmetric plaques with silvery white scales. BSA 18%, PASI 16.")]
    ]),
    e("e02", "useful", t("Nägel und Gelenke", "Tırnaklar ve eklemler", "Nails and joints"), [
      ["nails", "positive", t("2 Tüpfelnägel, keine Synovitis.", "2 tırnakta çukurcuk, sinovit yok.", "2 pitted nails, no synovitis.")]
    ]),
    e("e03", "useful", t("Mund und Falten", "Ağız ve kıvrımlar", "Mouth and folds"), [
      ["mucosa", "negative", t("Keine Beläge oder nässenden Herde.", "Plak veya sulantı yok.", "No oral coating or moist lesions.")]
    ])
  ],
  tests: [
    i("i01", "now", t("DLQI", "DLQI", "DLQI"), "positive", t("DLQI 21/30.", "DLQI 21/30.", "DLQI 21/30."),
      "supported", explain(t("Hohe soziale Belastung im Verlauf mitmessen.", "Sosyal yükü izlemde de ölçün.", "Track substantial social burden alongside extent."))),
    i("i02", "now", t("Freigabebefunde einsehen", "Başlangıç sonuçlarını incele", "Review pretreatment record"), "negative", t("Aktuell IGRA, HBsAg, anti-HBc, HCV und HIV negativ, Blutbild und Organwerte normal, Impfpass vollständig.", "Güncel IGRA, HBsAg, anti-HBc, HCV ve HIV negatif, hemogram ve organ değerleri normal, aşılar tam.", "Recent IGRA, HBsAg, anti-HBc, HCV and HIV negative, normal counts and organ tests, vaccines up to date."),
      "supported", explain(t("Bei fehlenden Befunden vor Beginn ergänzen.", "Eksikleri başlamadan tamamlayın.", "Complete any missing screening before initiation."))),
    i("i03", "none", t("Plaquebiopsie", "Plak biyopsisi", "Plaque biopsy"), "unavailable", t("Keine Gewebeprobe.", "Doku alınmadı.", "No tissue sampled."),
      "unnecessary", explain(t("Bei atypischer Morphologie erwägen.", "Atipik görünümde düşünün.", "Consider for atypical morphology.")))
  ],
  steps: [
    d("d01", "differential", 1, [1, 1], t("Hautbild?", "Deri tablosu?", "Skin pattern?"), [
      a("a01", "supported", t("Plaque-Psoriasis", "Plak psoriasis", "Plaque psoriasis"),
        explain(t("Streckseiten, Lamellen und Tüpfel passen zusammen.", "Ekstansör, lameller ve çukurlar uyumlu.", "Extensors, scale and pits align."))),
      a("a02", "incomplete", t("Chronisches Ekzem", "Kronik egzama", "Chronic eczema"),
        explain(t("Scharfe Infiltration statt diffuser Lichenifikation.", "Yaygın likenifikasyon yerine keskin infiltrasyon.", "Sharp infiltration rather than diffuse lichenification."))),
      a("a03", "incomplete", t("Tinea corporis", "Tinea korporis", "Tinea corporis"),
        explain(t("Keine aktive Ringkante.", "Aktif halkasal kenar yok.", "No advancing annular edge.")))
    ]),
    d("d02", "management", 1, [1, 1], t("Nach vollständigem Screening?", "Tam tarama sonrası?", "After complete screening?"), [
      a("a01", "supported", t("Systemtherapie mit Secukinumab anbieten", "Sekukinumab öner", "Offer systemic therapy with secukinumab"),
        explain(t("Ausdehnung, Vorversagen und Belastung tragen die Systemindikation.", "Yaygınlık, yanıtsızlık ve yük sistemik tedaviyi destekler.", "Extent, prior failure and impact support systemic therapy."))),
      a("a02", "alternative", t("Andere Systemklasse gemeinsam wählen", "Birlikte başka sistemik sınıf seç", "Jointly select another systemic class"),
        explain(t("Andere geeignete Wirkmechanismen nach Risikoprofil möglich.", "Risk profiline göre başka mekanizmalar uygun olabilir.", "Other mechanisms may suit individual risks."))),
      a("a03", "unsafe", t("Zweites Biologikum als Überbrückung kombinieren", "Geçiş döneminde ikinci biyolojik ajan ekle", "Add a second biologic as bridging therapy"),
        explain(t("Zusätzliche Immunsuppression hier nicht begründet.", "Burada ek immün baskının gerekçesi yok.", "Additional immunosuppression unjustified here.")))
    ]),
    d("d03", "counselling", 1, [1, 1], t("Bei schwerem Infekt?", "Ağır enfeksiyonda?", "Serious infection?"), [
      a("a01", "supported", t("Biologikum pausieren, akut abklären", "Ara ver ve acil değerlendir", "Hold biologic and assess urgently"),
        explain(t("Bis zum Abklingen unterbrechen.", "İyileşene dek ara verin.", "Interrupt until resolution."))),
      a("a02", "unsafe", t("Dosis unter Antibiotika weitergeben", "Antibiyotik altında doza devam", "Continue dosing on antibiotics"),
        explain(t("Antibiotikum ersetzt Infektkontrolle nicht.", "Antibiyotik kontrolün yerini tutmaz.", "Antibiotics do not establish resolution.")))
    ]),
    d("d04", "followup", 1, [1, 1], t("Induktionsziel?", "İndüksiyon hedefi?", "Induction goal?"), [
      a("a01", "supported", t("PASI um mindestens 75 % senken", "En az PASI 75", "PASI reduction of at least 75%"),
        explain(t("PASI von 16 auf höchstens 4 als Mindestziel, zusätzlich DLQI verfolgen.", "Asgari hedef PASI 16’dan en çok 4’e, DLQI da izlenir.", "Minimum reduction from PASI 16 to 4 or lower, also track DLQI."))),
      a("a02", "incomplete", t("Nur dünnere Schuppen", "Yalnız skuam incelmesi", "Thinner scales alone"),
        explain(t("Auch Ausdehnung und Infiltration zählen.", "Yaygınlık ve infiltrasyon da önemlidir.", "Extent and thickness matter too."))),
      a("a03", "alternative", t("PASI 90 als höheres Ziel vereinbaren", "Daha yüksek hedef olarak PASI 90 seç", "Agree on PASI 90 as a higher goal"),
        explain(t("Ambitionierteres gemeinsames Ziel bei moderner Systemtherapie sinnvoll.", "Modern sistemik tedavide daha yüksek ortak hedef makul.", "A higher shared goal is reasonable with modern systemic treatment.")))
    ]),
    d("d05", "followup", 2, [1, 1], t("Wie reagieren Sie auf diesen Verlauf?", "Bu seyirde ne yaparsınız?", "How would you act on this course?"), [
      a("a01", "supported", t("Erhaltung fortführen", "İdameyi sürdür", "Continue maintenance"),
        nextCare[0], { adjust: [adj(complication, "incomplete", nextCare[2]), adj(omission, "incomplete", nextCare[1])] }),
      a("a02", "incomplete", t("Screening und Belastung prüfen", "Tarama ve yükü sorgula", "Review screening and burden"),
        nextCare[0], { adjust: [adj(complication, "incomplete", nextCare[2]), adj(omission, "supported", nextCare[1])] }),
      a("a03", "incomplete", t("Gabe aussetzen, akut abklären", "Dozu durdur, acil değerlendir", "Hold and assess acutely"),
        nextCare[0], { adjust: [adj(complication, "supported", nextCare[2]), adj(omission, "incomplete", nextCare[1])] })
    ])
  ],
  followup: { delayDays: 112, when: t("Kontrolle nach 112 Tagen", "112 gün sonra kontrol", "Review after 112 days"), scenes: [
    scene("s01", complication, t("Vor der nächsten Dosis meldet er Fieber.", "Sonraki dozdan önce ateş bildiriyor.", "He reports fever before the next dose."), [
      ["neutral", t("39 °C und produktiver Husten.", "39 °C ve balgamlı öksürük.", "39 °C and productive cough.")]
    ]),
    scene("s02", omission, t("Vorbefunde mussten nachgefordert werden, er meidet weiterhin die Umkleide.", "Eksik başlangıç belgeleri sonradan istendi, soyunma odasından kaçınıyor.", "Baseline records had to be retrieved, still avoids changing rooms."), [
      ["neutral", t("PASI 3, jetzt DLQI 14.", "PASI 3, şimdi DLQI 14.", "PASI 3, current DLQI 14.")]
    ]),
    scene("s03", null, t("Wieder im Schwimmbad.", "Yeniden yüzüyor.", "Swimming again."), [
      ["neutral", t("PASI 1,6 und DLQI 1.", "PASI 1,6 ve DLQI 1.", "PASI 1.6 and DLQI 1.")]
    ])
  ] },
  report: {
    objective: t("Systemtherapie gemeinsam wählen", "Sistemik tedaviyi birlikte seç", "Share systemic choice"),
    second: t("Bis zum Abklingen unterbrechen.", "İyileşene dek ara verin.", "Interrupt until resolution."),
    takeaway: explain(t("Fläche und Lebensqualität können auseinanderlaufen.", "Alan ve yaşam kalitesi ayrışabilir.", "Extent and quality of life may diverge.")),
    summary: explain(combine(t("Lagerist, 45", "Depocu, erkek, 45", "Male warehouse worker, 45"), t("Ausgedehnte Schuppenherde", "Yaygın skuamlı alanlar", "Widespread scaly patches"), t("Plaque-Psoriasis", "Plak psoriasis", "Plaque psoriasis"))),
    diagnosis: explain(combine(t("Plaque-Psoriasis", "Plak psoriasis", "Plaque psoriasis"), t("Streckseiten, Lamellen und Tüpfel passen zusammen.", "Ekstansör, lameller ve çukurlar uyumlu.", "Extensors, scale and pits align."))),
    exam: explain(t("Streckseiten, Lamellen und Tüpfel passen zusammen.", "Ekstansör, lameller ve çukurlar uyumlu.", "Extensors, scale and pits align.")),
    medication: explain(t("Secukinumab 300 mg s.c. in Woche 0, 1, 2, 3 und 4, dann monatlich. Ohne Ansprechen nach 16 Wochen Absetzen erwägen.", "Sekukinumab 300 mg s.c. hafta 0, 1, 2, 3 ve 4, sonra aylık. 16 haftada yanıtsızsa kesmeyi düşünün.", "Secukinumab 300 mg SC weeks 0, 1, 2, 3 and 4 then monthly. Consider stopping if no response at 16 weeks.")),
    differentials: [
      ddx(t("Chronisches Ekzem", "Kronik egzama", "Chronic eczema"), explain(t("Scharfe Infiltration statt diffuser Lichenifikation.", "Yaygın likenifikasyon yerine keskin infiltrasyon.", "Sharp infiltration rather than diffuse lichenification."))),
      ddx(t("Tinea corporis", "Tinea korporis", "Tinea corporis"), explain(t("Keine aktive Ringkante.", "Aktif halkasal kenar yok.", "No advancing annular edge.")))
    ],
    safety: [explain(t("Nicht bei relevanter aktiver Infektion oder schwerer Überempfindlichkeit. Keine Lebendimpfstoffe, auf Darmsymptome und Candida achten.", "Önemli aktif enfeksiyon veya ağır aşırı duyarlılıkta vermeyin. Canlı aşı yok, bağırsak belirtileri ve kandidaları izleyin.", "Avoid clinically important active infection or serious hypersensitivity. No live vaccines, monitor bowel symptoms and Candida."))],
    detail: [explain(t("Ausdehnung, Vorversagen und Belastung tragen die Systemindikation.", "Yaygınlık, yanıtsızlık ve yük sistemik tedaviyi destekler.", "Extent, prior failure and impact support systemic therapy."))],
    followup: explain(t("PASI von 16 auf höchstens 4 als Mindestziel, zusätzlich DLQI verfolgen.", "Asgari hedef PASI 16’dan en çok 4’e, DLQI da izlenir.", "Minimum reduction from PASI 16 to 4 or lower, also track DLQI.")),
    changes: nextCare[2],
    reconsider: nextCare[1]
  },
  gaps: [t("Wirkstoffwahl nach MTX-Unverträglichkeit?", "MTX intoleransı sonrası seçim?", "Agent choice after MTX intolerance?")]
})
