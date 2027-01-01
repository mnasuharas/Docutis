import { a, adj, d, ddx, e, i, q, scene, st, t, visit } from './format.mjs'

const sources = "ucv: pp. 30, 34, 37–38, 70 | komp: p. 29, multicomponent systems"
const explain = ({ de, tr, en }) => st('interpretation', sources, de, tr, en)
const combine = (...rows) => Object.fromEntries(['de', 'tr', 'en'].map(lang => [lang, rows.map(row => row[lang]).join(' · ')]))

// First matching condition governs both the return scene and its decision.
const complication = { picked: ['d02.a03'] }
const omission = {"not": {"tested": ["i01"]}}
const nextCare = [
    explain(t("Flächenrückgang spricht für Wirksamkeit.", "Alan küçülmesi etkiyi destekler.", "Area reduction supports response.")),
    explain(t("Sichere Kompression nicht weiter verzögern.", "Güvenli kompresyonu daha fazla geciktirmeyin.", "Avoid further delay to safe compression.")),
    explain(t("Akute Ischämie unabhängig vom alten ABI ausschließen.", "Eski ABI’dan bağımsız akut iskemiyi dışlayın.", "Exclude acute ischaemia regardless of prior ABI."))
  ]

export default visit({
  id: "sim-950", skill: "safety", level: "resident",
  patient: { who: t("Rentnerin, 74", "Emekli, kadın, 74", "Retired woman, 74"), visit: t("Offenes Bein", "Bacak yarası", "Open leg wound") },
  opening: t("Die Kompresse ist morgens gelb. Meine Nachbarin sagt, jetzt muss ein Antibiotikum her.", "Sabah gazlı bez sarı. Komşum artık antibiyotik gerek diyor.", "The pad is yellow in the morning. My neighbour says it's antibiotic time."),
  history: [
    q("q01", "onset", "useful", t("Wie entstand die Wunde?", "Yara nasıl başladı?", "How did it start?"),
      t("Vor 10 Wochen links am Knöchel angestoßen.", "10 hafta önce sol bileğimi çarptım.", "Bumped my left ankle 10 weeks ago."), "positive", t("Trauma linker Knöchel vor 10 Wochen", "10 hafta önce sol bileğimi çarptım.", "Bumped my left ankle 10 weeks ago.")),
    q("q02", "symptoms", "key", t("Schwellung im Tagesverlauf?", "Şişlik gün içinde nasıl?", "Swelling pattern?"),
      t("Abends passen die Schuhe nicht, morgens besser.", "Akşam ayakkabım olmuyor, sabah daha iyi.", "Shoes tight by evening, better mornings."), "positive", t("Abendliche Schwellung mit morgendlicher Besserung", "Akşam ayakkabım olmuyor, sabah daha iyi.", "Shoes tight by evening, better mornings."), { why: explain(t("Lageabhängiges Ödem stützt Stauung.", "Pozisyona bağlı ödem göllenmeyi destekler.", "Dependent swelling supports congestion.")) }),
    q("q03", "symptoms", "safety", t("Ruheschmerz, kalte Zehen oder Gehpausen?", "İstirahat ağrısı, soğuk parmak, yürürken durma?", "Rest pain, cold toes or walking stops?"),
      t("Keine, ich gehe täglich einkaufen.", "Hiçbiri yok, her gün alışverişe yürürüm.", "None, I walk to shops daily."), "negative", t("Keine Ruheschmerzen, kalten Zehen oder Gehpausen", "Hiçbiri yok, her gün alışverişe yürürüm.", "None, I walk to shops daily."), { why: explain(t("Beschwerdefreiheit ersetzt Druckmessung nicht.", "Belirtisizlik basınç ölçümünün yerini tutmaz.", "No symptoms cannot substitute for pressure measurement.")) }),
    q("q04", "symptoms", "useful", t("Fieber oder mehr Wundschmerz?", "Ateş veya artan yara ağrısı?", "Fever or more wound pain?"),
      t("Kein Fieber, seit Wochen 2/10.", "Ateş yok, haftalardır 2/10.", "No fever, 2/10 for weeks."), "negative", t("Afebril, Schmerz stabil 2/10", "Ateş yok, haftalardır 2/10.", "No fever, 2/10 for weeks.")),
    q("q05", "comorbid", "useful", t("Luftnot im Liegen oder Herzschwäche?", "Yatınca nefes darlığı veya kalp yetmezliği?", "Orthopnoea or heart failure?"),
      t("Nein, flach schlafen geht.", "Hayır düz yatabiliyorum.", "No, comfortable lying flat."), "negative", t("Keine Orthopnoe oder bekannte Herzschwäche", "Hayır düz yatabiliyorum.", "No, comfortable lying flat.")),
    q("q06", "previous", "useful", t("Frühere Gefäßprobleme?", "Eski damar sorunları?", "Previous vascular disease?"),
      t("Seit Jahrzehnten Krampfadern.", "On yıllardır varis.", "Varicose veins for decades."), "positive", t("Langjährige Varikosis", "On yıllardır varis.", "Varicose veins for decades.")),
    q("q07", "application", "useful", t("Wundversorgung bisher?", "Şimdiye kadar yara bakımı?", "Dressings so far?"),
      t("Tochter spült täglich mit Kochsalz und legt Mull auf.", "Kızım her gün serum fizyolojikle yıkayıp gazlı bez koyuyor.", "Daughter rinses daily with saline and applies gauze."), "positive", t("Täglich Kochsalzspülung und Mull durch Tochter", "Kızım her gün serum fizyolojikle yıkayıp gazlı bez koyuyor.", "Daughter rinses daily with saline and applies gauze.")),
    q("q08", "adherence", "useful", t("Kompression versucht?", "Kompresyon denediniz mi?", "Compression tried?"),
      t("Alte Strümpfe seit 2 Jahren nicht mehr angezogen, Hände zu steif.", "Ellerim sert, eski çorapları 2 yıldır giyemedim.", "Hands too stiff for old stockings for 2 years."), "positive", t("Seit 2 Jahren keine Strümpfe wegen eingeschränkter Handbeweglichkeit", "Ellerim sert, eski çorapları 2 yıldır giyemedim.", "Hands too stiff for old stockings for 2 years."), { after: { asked: ["q07"] } }),
    q("q09", "allergy", "useful", t("Reaktionen auf Auflagen?", "Örtü reaksiyonu?", "Dressing reactions?"),
      t("Bisher keine Hautreaktion.", "Henüz cilt reaksiyonu yok.", "No skin reaction so far."), "negative", t("Keine Auflagenreaktion", "Henüz cilt reaksiyonu yok.", "No skin reaction so far.")),
    q("q10", "medication", "useful", t("Antibiotika zuletzt?", "Son antibiyotik?", "Recent antibiotics?"),
      t("Dieses Jahr keine.", "Bu yıl hiç yok.", "None this year."), "negative", t("Dieses Jahr keine Antibiose", "Bu yıl hiç yok.", "None this year.")),
    q("q11", "contacts", "useful", t("Wer kann beim Anlegen helfen?", "Sarmaya kim yardım edebilir?", "Who could help apply the wrap?"),
      t("Meine Tochter würde es sich zeigen lassen.", "Kızım öğrenmek istiyor.", "My daughter would like to learn."), "positive", t("Tochter zur Anleitung bereit", "Kızım öğrenmek istiyor.", "My daughter would like to learn."), { after: { asked: ["q08"] } }),
    q("q12", "previous", "useful", t("Frühere offene Stellen?", "Eski yara var mı?", "Any earlier wounds?"),
      t("Am selben Bein vor 3 Jahren, nach Wickeln abgeheilt.", "Aynı bacakta 3 yıl önce, bandajla kapandı.", "Same leg 3 years ago, healed with bandaging."), "positive", t("Ipsilateraler Vorbefund vor 3 Jahren, Heilung unter Wickelung", "Aynı bacakta 3 yıl önce, bandajla kapandı.", "Same leg 3 years ago, healed with bandaging."), { after: { asked: ["q06"] } })
  ],
  meds: [],
  exam: [
    e("e01", "useful", t("Wunde ausmessen", "Yarayı ölç", "Measure wound"), [
      ["extent", "positive", t("Links über Innenknöchel flacher unregelmäßiger Defekt 4 × 3 cm, 70 % Granulation, dünner Fibrinfilm, klares gelbes Exsudat.", "Sol iç malleol üstünde yüzeyel düzensiz 4 × 3 cm defekt, %70 granülasyon, ince fibrin, berrak sarı eksüda.", "Shallow irregular 4 × 3 cm defect above left medial malleolus, 70% granulation, thin fibrin, clear yellow exudate.")]
    ]),
    e("e02", "useful", t("Umgebung", "Çevre", "Surrounding skin"), [
      ["colour", "positive", t("Braune Pigmentierung, eindrückbares Ödem und Varizen, keine fortschreitende Rötung oder Überwärmung.", "Kahverengi pigment, gode bırakan ödem ve varis, yayılan eritem veya ısı artışı yok.", "Brown pigmentation, pitting oedema and varices, no spreading redness or heat.")]
    ]),
    e("e03", "useful", t("Fußperfusion", "Ayak perfüzyonu", "Foot perfusion"), [
      ["palpation", "positive", t("Fuß warm, Pulse durch Ödem schwer tastbar.", "Ayak sıcak, ödemden nabızlar zor alınıyor.", "Warm foot, pulses difficult through oedema.")]
    ])
  ],
  tests: [
    i("i01", "now", t("Dopplerdrücke links", "Solda Doppler basınçları", "Left Doppler pressures"), "positive", t("Arm 130 mmHg, Knöchel 130 mmHg, ABI 1,0, Zehe 82 mmHg.", "Kol 130 mmHg, bilek 130 mmHg, ABI 1,0, parmak 82 mmHg.", "Arm 130 mmHg, ankle 130 mmHg, ABI 1.0, toe 82 mmHg."),
      "supported", explain(t("Hier kein Druckhinweis auf relevante arterielle Einschränkung.", "Basınçlar belirgin arter sorunu düşündürmüyor.", "No pressure evidence of significant arterial impairment here."))),
    i("i02", "later", t("Farbduplex der Beinvenen", "Bacak toplardamar renkli Doppleri", "Leg vein duplex"), "positive", t("Reflux der V. saphena magna links, tiefe Venen durchgängig.", "Sol büyük safende reflü, derin venler açık.", "Left great saphenous reflux, patent deep veins."),
      "supported", explain(t("Kausale Refluxbehandlung früh mitplanen.", "Reflü tedavisini erkenden planlayın.", "Plan early evaluation for reflux intervention."))),
    i("i03", "none", t("Routinemäßiger Wundabstrich", "Rutin yara sürüntüsü", "Routine wound swab"), "unavailable", t("Keine mikrobiologische Probe.", "Mikrobiyolojik örnek yok.", "No microbiology sample."),
      "unnecessary", explain(t("Kolonisation allein steuert keine Antibiotikagabe.", "Kolonizasyon tek başına antibiyotik gerekçesi değildir.", "Colonisation alone does not direct antibiotics.")))
  ],
  steps: [
    d("d01", "differential", 1, [1, 1], t("Wahrscheinliche Ursache?", "Olası neden?", "Likely cause?"), [
      a("a01", "supported", t("Venöses Ulcus cruris", "Venöz bacak ülseri", "Venous leg ulcer"),
        explain(t("Mediale Lage, Stauungspigment und Tagesödem.", "Medial konum, staz pigmenti ve gün sonu ödemi.", "Medial site, stasis pigment and dependent oedema."))),
      a("a02", "conditional", t("Gemischtes Gefäßulkus", "Karma damar ülseri", "Mixed vascular ulcer"),
        explain(t("Bei verminderten Drücken neu gewichten.", "Düşük basınçta tekrar değerlendirin.", "Reconsider if pressures reduced."))),
      a("a03", "incomplete", t("Bakteriell infizierte Wunde", "Bakteriyel enfekte yara", "Bacterially infected wound"),
        explain(t("Seröses Exsudat ohne zunehmende Entzündung.", "Artan inflamasyon olmadan seröz eksüda.", "Serous fluid without progressive inflammation.")))
    ]),
    d("d02", "management", 1, [1, 1], t("Versorgung?", "Bakım?", "Care plan?"), [
      a("a01", "supported", t("Kompression nach Druckmessung mit Wundauflage", "Basınca göre kompresyon ve yara örtüsü", "Pressure-guided compression with dressing"),
        explain(t("Mehrkomponentenverband nach arterieller Prüfung, nicht haftende saugende Auflage.", "Arter değerlendirmesi sonrası çok bileşenli bandaj ve yapışmayan emici örtü.", "Multicomponent wrap after arterial assessment with nonadherent absorbent dressing."))),
      a("a02", "alternative", t("Adaptives System nach Perfusionsprüfung", "Perfüzyon kontrolüyle ayarlanabilir sistem", "Adjustable system after perfusion check"),
        explain(t("Bei steifen Händen Hilfsperson einweisen.", "Eller sertse yardımcıyı eğitin.", "Train a helper for limited dexterity."))),
      a("a03", "unsafe", t("Fest wickeln auch bei kalten schmerzhaften Zehen", "Soğuk ağrılı parmaklarda da sıkı sar", "Tight wrap despite painful cold toes"),
        explain(t("Ischämiezeichen erfordern sofortige Entlastung.", "İskemi bulgusunda basıyı hemen kaldırın.", "Ischaemic signs require immediate release."))),
      a("a04", "conditional", t("Reduzierte Kompression nach Gefäßbefund", "Damar bulgusuna göre düşük kompresyon", "Reduced compression by vascular findings"),
        explain(t("Bei mäßiger arterieller Mitbeteiligung individuell prüfen. Hier sprechen die Werte für Standarddruck.", "Orta arter tutulumunda bireysel değerlendirin. Burada değerler standart basıncı destekliyor.", "Consider individually with moderate arterial disease. These readings support standard pressure.")))
    ]),
    d("d03", "counselling", 1, [1, 1], t("Gelbe Auflage?", "Sarı örtü?", "Yellow pad?"), [
      a("a01", "supported", t("Exsudat steuern, kein Antibiotikum", "Eksüdayı yönet, antibiyotik verme", "Manage exudate, no antibiotic"),
        explain(t("Keine klinischen Infektzeichen, Wechsel nach Sättigung.", "Klinik enfeksiyon yok, doygunluğa göre değişim.", "No clinical infection, change according to saturation."))),
      a("a02", "incomplete", t("Oral bis Auflage trocken bleibt", "Örtü kuruyana kadar oral antibiyotik", "Oral antibiotic until dressing dry"),
        explain(t("Antibiotika senken keinen Stauungsdruck.", "Antibiyotik staz basıncını düşürmez.", "Antibiotics cannot lower stasis pressure."))),
      a("a03", "alternative", t("Saugende Auflage und engmaschige Inspektion", "Emici örtü ve yakın gözlem", "Absorbent pad and close inspection"),
        explain(t("Umgebende Haut vor Mazeration schützen.", "Çevre deriyi maserasyondan koruyun.", "Protect surrounding skin from maceration.")))
    ]),
    d("d04", "followup", 1, [1, 1], t("Bei ausbleibender Heilung?", "İyileşmezse?", "Failure to heal?"), [
      a("a01", "supported", t("Ursache und Biopsiebedarf prüfen", "Nedeni ve biyopsiyi değerlendir", "Review cause and biopsy need"),
        explain(t("Nach 6 Wochen adäquater Therapie ohne Heilungstendenz bei unklarer Genese biopsieren, bei Tumorverdacht sofort.", "Uygun tedaviyle 6 haftada düzelme yok ve neden belirsizse biyopsi, tümör şüphesinde hemen.", "Biopsy if cause uncertain without progress after 6 weeks of adequate therapy, immediately if tumour suspected."))),
      a("a02", "incomplete", t("Nur Saugstärke der Auflage erhöhen", "Yalnız örtü emiciliğini artır", "Increase dressing absorbency alone"),
        explain(t("Übersieht alternative Ursachen.", "Alternatif nedenleri atlar.", "Misses alternative aetiologies.")))
    ]),
    d("d05", "followup", 2, [1, 1], t("Wie reagieren Sie auf diesen Verlauf?", "Bu seyirde ne yaparsınız?", "How would you act on this course?"), [
      a("a01", "supported", t("Kompression und Refluxabklärung", "Kompresyon ve reflü incelemesi", "Compression and reflux review"),
        nextCare[0], { adjust: [adj(complication, "incomplete", nextCare[2]), adj(omission, "incomplete", nextCare[1])] }),
      a("a02", "incomplete", t("Heute Durchblutung messen", "Bugün perfüzyonu ölç", "Measure perfusion today"),
        nextCare[0], { adjust: [adj(complication, "incomplete", nextCare[2]), adj(omission, "supported", nextCare[1])] }),
      a("a03", "incomplete", t("Sofort abnehmen, akut Gefäße prüfen", "Hemen çıkar, acil damar incelemesi", "Remove now, urgent vascular exam"),
        nextCare[0], { adjust: [adj(complication, "supported", nextCare[2]), adj(omission, "incomplete", nextCare[1])] })
    ])
  ],
  followup: { delayDays: 14, when: t("Kontrolle nach 14 Tagen", "14 gün sonra kontrol", "Review after 14 days"), scenes: [
    scene("s01", complication, t("Beim heutigen Neuverband plötzlich Schmerz.", "Bugünkü yeni bandajda ani ağrı.", "Sudden pain during today's rewrap."), [
      ["neutral", t("Zehen kalt und blass, Schmerz 8/10.", "Parmaklar soğuk soluk, ağrı 8/10.", "Cold pale toes, pain 8/10.")]
    ]),
    scene("s02", omission, t("Ohne Druckwerte bislang nur Auflage.", "Basınç ölçülmedi, yalnız örtü kullanıldı.", "Dressings only pending pressures."), [
      ["neutral", t("4 × 3 cm, abends weiter Ödem.", "4 × 3 cm, akşam ödemi sürüyor.", "4 × 3 cm, persistent evening oedema.")]
    ]),
    scene("s03", null, t("Tochter hilft beim Verband.", "Kızı pansumana yardım ediyor.", "Daughter helps with wraps."), [
      ["neutral", t("3 × 2 cm, Ödem rückläufig.", "3 × 2 cm, ödem geriliyor.", "3 × 2 cm, less oedema.")]
    ])
  ] },
  report: {
    objective: t("Perfusion vor Kompression prüfen", "Kompresyon öncesi perfüzyon", "Assess perfusion before compression"),
    second: t("Keine klinischen Infektzeichen, Wechsel nach Sättigung.", "Klinik enfeksiyon yok, doygunluğa göre değişim.", "No clinical infection, change according to saturation."),
    takeaway: explain(t("Gelbliches Sekret allein ist kein Infektionsnachweis.", "Sarı sıvı tek başına enfeksiyon göstermez.", "Yellow exudate alone cannot diagnose infection.")),
    summary: explain(combine(t("Rentnerin, 74", "Emekli, kadın, 74", "Retired woman, 74"), t("Offenes Bein", "Bacak yarası", "Open leg wound"), t("Venöses Ulcus cruris", "Venöz bacak ülseri", "Venous leg ulcer"))),
    diagnosis: explain(combine(t("Venöses Ulcus cruris", "Venöz bacak ülseri", "Venous leg ulcer"), t("Mediale Lage, Stauungspigment und Tagesödem.", "Medial konum, staz pigmenti ve gün sonu ödemi.", "Medial site, stasis pigment and dependent oedema."))),
    exam: explain(t("Mediale Lage, Stauungspigment und Tagesödem.", "Medial konum, staz pigmenti ve gün sonu ödemi.", "Medial site, stasis pigment and dependent oedema.")),
    medication: explain(t("Hier nach unauffälligen Drücken gepolstertes Mehrkomponentensystem mit etwa 40 mmHg am Knöchel durch geschulte Kraft. Zehen sofort prüfen, Verband früh kontrollieren, Gehtraining.", "Burada normal basınçlarla eğitimli personel bilekte yaklaşık 40 mmHg sağlayan pedli çok bileşenli sistem uygular. Parmakları hemen, bandajı erken kontrol edin, yürüyüş önerin.", "Here after normal pressures, trained application of a padded multicomponent system at about 40 mmHg at ankle. Check toes immediately, review wrap early and encourage walking.")),
    differentials: [
      ddx(t("Gemischtes Gefäßulkus", "Karma damar ülseri", "Mixed vascular ulcer"), explain(t("Bei verminderten Drücken neu gewichten.", "Düşük basınçta tekrar değerlendirin.", "Reconsider if pressures reduced."))),
      ddx(t("Bakteriell infizierte Wunde", "Bakteriyel enfekte yara", "Bacterially infected wound"), explain(t("Seröses Exsudat ohne zunehmende Entzündung.", "Artan inflamasyon olmadan seröz eksüda.", "Serous fluid without progressive inflammation.")))
    ],
    safety: [explain(t("Keine Standardkompression bei kritischer Ischämie oder dekompensierter Herzinsuffizienz. Fieber oder rasche Rötung sofort prüfen.", "Kritik iskemi veya dekompanse kalp yetmezliğinde standart kompresyon yok. Ateş ve hızla yayılan eritemi hemen inceleyin.", "Avoid standard compression with critical ischaemia or decompensated heart failure. Review fever or spreading redness immediately."))],
    detail: [explain(t("Mehrkomponentenverband nach arterieller Prüfung, nicht haftende saugende Auflage.", "Arter değerlendirmesi sonrası çok bileşenli bandaj ve yapışmayan emici örtü.", "Multicomponent wrap after arterial assessment with nonadherent absorbent dressing."))],
    followup: explain(t("Nach 6 Wochen adäquater Therapie ohne Heilungstendenz bei unklarer Genese biopsieren, bei Tumorverdacht sofort.", "Uygun tedaviyle 6 haftada düzelme yok ve neden belirsizse biyopsi, tümör şüphesinde hemen.", "Biopsy if cause uncertain without progress after 6 weeks of adequate therapy, immediately if tumour suspected.")),
    changes: nextCare[2],
    reconsider: nextCare[1]
  },
  gaps: [t("Lokales System und Zeitpunkt der Refluxintervention?", "Yerel sistem ve reflü girişimi zamanı?", "Local device and timing of reflux intervention?")]
})
