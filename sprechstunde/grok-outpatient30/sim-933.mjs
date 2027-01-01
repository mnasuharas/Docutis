import { a, adj, d, ddx, e, i, q, scene, st, t, visit } from './format.mjs'

const sources = "hair: trigger timing and expected recovery"
const explain = ({ de, tr, en }) => st('interpretation', sources, de, tr, en)
const combine = (...rows) => Object.fromEntries(['de', 'tr', 'en'].map(lang => [lang, rows.map(row => row[lang]).join(' · ')]))

// First matching condition governs both the return scene and its decision.
const complication = { picked: ['d02.a03'] }
const omission = {"not": {"asked": ["q02"]}}
const nextCare = [
    explain(t("Neuwuchs erklärt kurze abstehende Haare.", "Kısa dik saçlar yeni büyümedir.", "Short flyaways reflect regrowth.")),
    explain(t("Fieber und Beginn auf Kalender markieren.", "Ateş ve başlangıcı takvimde işaretleyin.", "Map fever and onset on a calendar.")),
    explain(t("Einnahmemenge und Toxizität zeitnah klären.", "Alınan miktar ve toksisiteyi hızla inceleyin.", "Assess dose and toxicity promptly."))
  ]

export default visit({
  id: "sim-933", skill: "history", level: "resident",
  patient: { who: t("Erzieherin, 29", "Anaokulu öğretmeni, kadın, 29", "Nursery teacher, 29, female"), visit: t("Haare im Abfluss", "Giderde saçlar", "Hair in drain") },
  opening: t("Ich habe den Beutel mitgebracht. Das ist von einer einzigen Wäsche!", "Poşeti getirdim. Bu tek yıkamada döküldü!", "I brought this bag. That's from one wash!"),
  history: [
    q("q01", "onset", "useful", t("Wann begann der Verlust?", "Dökülme ne zaman başladı?", "When did shedding start?"),
      t("Schlagartig vor 4 Wochen.", "4 hafta önce aniden.", "Suddenly 4 weeks ago."), "positive", t("Abrupter Beginn vor 4 Wochen", "4 hafta önce aniden.", "Suddenly 4 weeks ago.")),
    q("q02", "comorbid", "key", t("Erkrankungen davor?", "Öncesinde hastalık?", "Preceding illness?"),
      t("Vor 4 Monaten Lungenentzündung mit hohem Fieber.", "4 ay önce yüksek ateşli zatürre.", "Pneumonia with high fever 4 months ago."), "positive", t("Hochfieberhafte Pneumonie vor 4 Monaten", "4 ay önce yüksek ateşli zatürre.", "Pneumonia with high fever 4 months ago."), { why: explain(t("Latenz von rund drei Monaten ist typisch.", "Yaklaşık üç aylık gecikme tipik.", "About three months of latency is typical.")) }),
    q("q03", "medication", "useful", t("Neue Dauermittel danach?", "Sonra yeni sürekli ilaç?", "New long-term drugs afterwards?"),
      t("Nur kurz Antibiotikum im Krankenhaus, seither nichts.", "Yalnız hastanede kısa süre antibiyotik, sonra yok.", "Brief inpatient antibiotics only, nothing since."), "positive", t("Kurze stationäre Antibiose, keine Folgemedikation", "Yalnız hastanede kısa süre antibiyotik, sonra yok.", "Brief inpatient antibiotics only, nothing since."), { after: { asked: ["q02"] } }),
    q("q04", "symptoms", "useful", t("Jucken oder Schmerzen?", "Kaşıntı veya ağrı?", "Scalp symptoms?"),
      t("Weder Brennen noch Schmerzen.", "Yanma ve ağrı yok.", "No burning or pain."), "negative", t("Keine Schmerzen oder Brennen", "Yanma ve ağrı yok.", "No burning or pain.")),
    q("q05", "complaint", "useful", t("Verteilung?", "Dağılım?", "Distribution?"),
      t("Überall, der Zopf ist dünner.", "Her yerde, örgüm inceldi.", "All over, thinner ponytail."), "positive", t("Diffuse Ausdünnung", "Her yerde, örgüm inceldi.", "All over, thinner ponytail.")),
    q("q06", "reproductive", "key", t("Blutungen, Geburt?", "Kanama, doğum?", "Bleeding or delivery?"),
      t("Regel leicht, nie schwanger.", "Adet hafif, hiç gebe kalmadım.", "Light periods, never pregnant."), "positive", t("Schwache Menstruation, nulligravida", "Adet hafif, hiç gebe kalmadım.", "Light periods, never pregnant."), { why: explain(t("Blutverlust und Wochenbett ändern die Gewichtung.", "Kan kaybı ve lohusalık yorumu değiştirir.", "Blood loss or recent delivery changes attribution.")) }),
    q("q07", "environment", "useful", t("Diät oder Gewichtsverlust?", "Diyet veya kilo kaybı?", "Diet or weight loss?"),
      t("Gewicht stabil, Mischkost.", "Kilom sabit, karışık besleniyorum.", "Stable weight, varied diet."), "negative", t("Gewicht stabil unter Mischkost", "Kilom sabit, karışık besleniyorum.", "Stable weight, varied diet.")),
    q("q08", "family", "useful", t("Scheitel in der Familie?", "Ailede ayrım genişlemesi?", "Family pattern?"),
      t("Mama hat seit Jahren einen breiten Scheitel.", "Annemin saç ayrımı yıllardır geniş.", "Mum has a wide parting."), "positive", t("Mutter mit verbreitertem Scheitel", "Annemin saç ayrımı yıllardır geniş.", "Mum has a wide parting.")),
    q("q09", "previous", "useful", t("Schon behandelt?", "Tedavi denediniz mi?", "Any treatment?"),
      t("Noch nichts gekauft.", "Henüz bir şey almadım.", "Nothing bought yet."), "negative", t("Keine Vorbehandlung", "Henüz bir şey almadım.", "Nothing bought yet.")),
    q("q10", "expectations", "useful", t("Größte Sorge?", "En büyük endişe?", "Biggest fear?"),
      t("Dass ich bald eine Perücke brauche.", "Yakında peruk gerekecek diye korkuyorum.", "Needing a wig soon."), "positive", t("Sorge vor Perückenbedarf", "Yakında peruk gerekecek diye korkuyorum.", "Needing a wig soon.")),
    q("q11", "symptoms", "useful", t("Fällt es beim Waschen oder auch trocken aus?", "Sadece yıkarken mi kuru saçta da mı?", "Only during washing or also dry?"),
      t("Auch auf dem Kissen liegen lange Haare.", "Yastıkta da uzun saç var.", "Long hairs on my pillow too."), "positive", t("Auch spontan lange Haare auf dem Kopfkissen", "Yastıkta da uzun saç var.", "Long hairs on my pillow too."), { after: { asked: ["q05"] } })
  ],
  meds: [],
  exam: [
    e("e01", "useful", t("Zugtest an mehreren Arealen", "Çeşitli bölgelerde çekme testi", "Multisite pull test"), [
      ["hair", "positive", t("Frontal und okzipital leicht lösbare Kolbenhaare, kein Bruch.", "Ön ve oksipitalde kolay ayrılan topuz saçlar, kırılma yok.", "Easily extracted frontal and occipital club hairs, no breakage.")]
    ]),
    e("e02", "useful", t("Trichoskopie", "Trikoskopi", "Trichoscopy"), [
      ["dermoscopy", "positive", t("Ostien erhalten, recht einheitliche Schaftdicke, kurze nachwachsende Haare.", "Açıklıklar korunmuş, kalınlık benzer, kısa yeni saçlar.", "Preserved openings, fairly uniform diameter, short regrowth.")]
    ]),
    e("e03", "useful", t("Scheitel und Brauen", "Ayrım ve kaşlar", "Part and brows"), [
      ["distribution", "negative", t("Kein umschriebener Ausfall, Brauen dicht.", "Sınırlı açıklık yok, kaşlar sık.", "No focal loss, full brows.")]
    ])
  ],
  tests: [
    i("i01", "later", t("Blutbild, Ferritin, TSH", "Hemogram, ferritin, TSH", "CBC, ferritin, TSH"), "negative", t("Hb 13 g/dl, Ferritin 65 µg/l, TSH 1,8 mIU/l, im Referenzbereich.", "Hb 13 g/dl, ferritin 65 µg/l, TSH 1,8 mIU/l, referans içinde.", "Hb 13 g/dl, ferritin 65 µg/l, TSH 1.8 mIU/l, within reference."),
      "alternative", explain(t("Bei diffuser Ausdünnung behandelbare Mitursachen suchen.", "Yaygın seyrelmede düzeltilebilir nedenleri araştırın.", "Look for treatable contributors to diffuse thinning."))),
    i("i02", "none", t("Kopfhautbiopsie", "Saçlı deri biyopsisi", "Scalp biopsy"), "unavailable", t("Keine Stanze entnommen.", "Punch alınmadı.", "No punch taken."),
      "unnecessary", explain(t("Bei Vernarbungszeichen früher indiziert.", "Skar bulgusunda erkene alın.", "Earlier indication if scarring appears.")))
  ],
  steps: [
    d("d01", "differential", 1, [1, 1], t("Was passt zeitlich?", "Zamanlama neye uyar?", "Temporal fit?"), [
      a("a01", "supported", t("Akutes Telogeneffluvium", "Akut telojen efluviyum", "Acute telogen effluvium"),
        explain(t("Diffuser Kolbenhaarverlust zeitversetzt nach Fieber.", "Ateşten sonra gecikmiş yaygın topuz saç kaybı.", "Delayed diffuse club hair loss after fever."))),
      a("a02", "conditional", t("Androgenetische Alopezie", "Androgenetik alopesi", "Female pattern hair loss"),
        explain(t("Familiär möglich, Scheitel bisher unauffällig.", "Ailesel olabilir, ayrım şimdilik normal.", "Possible predisposition, currently normal part."))),
      a("a03", "incomplete", t("Diffuse Alopecia areata", "Diffüz alopesi areata", "Diffuse alopecia areata"),
        explain(t("Keine typischen dystrophen Haare.", "Tipik distrofik saç yok.", "No characteristic dystrophic hairs.")))
    ]),
    d("d02", "management", 1, [1, 1], t("Was hilft jetzt?", "Şimdi ne faydalı?", "What helps now?"), [
      a("a01", "supported", t("Verlauf erklären, Ausgangsfoto", "Seyri anlat, başlangıç fotoğrafı", "Explain course and photograph"),
        explain(t("Nach Triggerende oft spontane Erholung, Dichte folgt verzögert.", "Tetikleyici bitince sıklıkla kendiliğinden düzelir, yoğunluk geç döner.", "Recovery often spontaneous after trigger resolution, density lags."))),
      a("a02", "alternative", t("Kontrollierter Verlauf mit Labor", "Laboratuvarla kontrollü izlem", "Observation with targeted labs"),
        explain(t("Bei Sorge um Eisenmangel nachvollziehbar.", "Demir eksikliği kaygısında makul.", "Reasonable if iron deficiency suspected."))),
      a("a03", "unsafe", t("Hochdosiert Eisen auf Verdacht", "Ampirik yüksek doz demir", "Empirical high-dose iron"),
        explain(t("Ohne Mangel unnötiges Toxizitätsrisiko.", "Eksiklik yoksa gereksiz toksisite riski.", "Unnecessary toxicity without deficiency."))),
      a("a04", "incomplete", t("Unbefristet Minoxidil beginnen", "Süresiz minoksidil başla", "Start indefinite minoxidil"),
        explain(t("Zunächst Verlauf nach einmaligem Auslöser prüfen. Musterverlust wäre eine andere Indikation.", "Önce tek tetikleyici sonrası seyri izleyin. Patern kayıp ayrı değerlendirilir.", "Observe recovery from a discrete trigger first. Pattern loss is a different question.")))
    ]),
    d("d03", "counselling", 1, [1, 1], t("Erwartbare Dauer?", "Beklenen süre?", "Likely duration?"), [
      a("a01", "supported", t("Meist 3 bis 6 Monate Ausfall", "Genelde 3 ila 6 ay dökülme", "Usually 3 to 6 months shedding"),
        explain(t("Neue Haare brauchen länger bis zur alten Länge.", "Yeni saçın uzaması daha uzun sürer.", "Length returns later."))),
      a("a02", "incomplete", t("Volle Dichte nach einem Monat", "Bir ayda tam yoğunluk", "Full density in one month"),
        explain(t("Unrealistische Zusage verstärkt Angst.", "Gerçekçi olmayan söz kaygıyı artırır.", "Unrealistic promises increase anxiety.")))
    ]),
    d("d04", "followup", 1, [1, 1], t("Bei verbreitertem Scheitel?", "Ayrım genişlerse?", "Widening part?"), [
      a("a01", "supported", t("Frontal und okzipital vergleichen", "Ön ve oksipitali karşılaştır", "Compare frontal and occipital sites"),
        explain(t("Bei Miniaturisierung zusätzliche Musteralopezie prüfen.", "Minyatürleşmede ek patern alopesiyi değerlendirin.", "Miniaturisation warrants assessment for concurrent pattern loss."))),
      a("a02", "incomplete", t("Erneut nur Infektzeitpunkt prüfen", "Sadece enfeksiyon tarihini sorgula", "Recheck only infection timing"),
        explain(t("Ein Trigger schließt Koexistenz nicht aus.", "Tetikleyici birlikteliği dışlamaz.", "A trigger does not exclude coexistence.")))
    ]),
    d("d05", "followup", 2, [1, 1], t("Wie reagieren Sie auf diesen Verlauf?", "Bu seyirde ne yaparsınız?", "How would you act on this course?"), [
      a("a01", "supported", t("Verlauf beobachten", "Seyri izle", "Observe recovery"),
        nextCare[0], { adjust: [adj(complication, "incomplete", nextCare[2]), adj(omission, "incomplete", nextCare[1])] }),
      a("a02", "incomplete", t("Trigger rekonstruieren", "Tetikleyiciyi sorgula", "Reconstruct triggers"),
        nextCare[0], { adjust: [adj(complication, "incomplete", nextCare[2]), adj(omission, "supported", nextCare[1])] }),
      a("a03", "incomplete", t("Eisen pausieren, Dosis prüfen", "Demire ara ver, dozu incele", "Hold iron, review dose"),
        nextCare[0], { adjust: [adj(complication, "supported", nextCare[2]), adj(omission, "incomplete", nextCare[1])] })
    ])
  ],
  followup: { delayDays: 84, when: t("Kontrolle nach 84 Tagen", "84 gün sonra kontrol", "Review after 84 days"), scenes: [
    scene("s01", complication, t("Seit Eisentabletten Verstopfung.", "Demirden beri kabızlık.", "Constipation since iron."), [
      ["neutral", t("Ausfall unverändert, Bauchdruck.", "Dökülme aynı, karında baskı.", "Unchanged loss, abdominal pressure.")]
    ]),
    scene("s02", omission, t("Zeitachse blieb offen, sie zählt täglich.", "Zamanlama belirsiz kaldı, günlük sayıyor.", "Still counting daily without a timeline."), [
      ["neutral", t("Diffuser Zugtest noch positiv.", "Yaygın çekme hâlâ pozitif.", "Pull still diffusely positive.")]
    ]),
    scene("s03", null, t("Weniger Haare im Sieb.", "Süzgeçte saç azaldı.", "Less hair in strainer."), [
      ["neutral", t("Zugtest negativ, 3 cm Nachwuchs.", "Çekme negatif, 3 cm yeni saç.", "Negative pull, 3 cm regrowth.")]
    ])
  ] },
  report: {
    objective: t("Verzögerung erklären", "Gecikmeyi açıkla", "Explain latency"),
    second: t("Neue Haare brauchen länger bis zur alten Länge.", "Yeni saçın uzaması daha uzun sürer.", "Length returns later."),
    takeaway: explain(t("Vom ersten Ausfall rückwärts fragen.", "İlk dökülmeden geriye giderek sorgulayın.", "Work backwards from first shedding.")),
    summary: explain(combine(t("Erzieherin, 29", "Anaokulu öğretmeni, kadın, 29", "Nursery teacher, 29, female"), t("Haare im Abfluss", "Giderde saçlar", "Hair in drain"), t("Akutes Telogeneffluvium", "Akut telojen efluviyum", "Acute telogen effluvium"))),
    diagnosis: explain(combine(t("Akutes Telogeneffluvium", "Akut telojen efluviyum", "Acute telogen effluvium"), t("Diffuser Kolbenhaarverlust zeitversetzt nach Fieber.", "Ateşten sonra gecikmiş yaygın topuz saç kaybı.", "Delayed diffuse club hair loss after fever."))),
    exam: explain(t("Diffuser Kolbenhaarverlust zeitversetzt nach Fieber.", "Ateşten sonra gecikmiş yaygın topuz saç kaybı.", "Delayed diffuse club hair loss after fever.")),
    medication: explain(t("Bei normaler Versorgung keine routinemäßige Substitution. Schonend kämmen.", "Eksiklik yoksa rutin takviye yok. Nazikçe tarayın.", "No routine supplements if replete. Comb gently.")),
    differentials: [
      ddx(t("Androgenetische Alopezie", "Androgenetik alopesi", "Female pattern hair loss"), explain(t("Familiär möglich, Scheitel bisher unauffällig.", "Ailesel olabilir, ayrım şimdilik normal.", "Possible predisposition, currently normal part."))),
      ddx(t("Diffuse Alopecia areata", "Diffüz alopesi areata", "Diffuse alopecia areata"), explain(t("Keine typischen dystrophen Haare.", "Tipik distrofik saç yok.", "No characteristic dystrophic hairs.")))
    ],
    safety: [explain(t("Entzündung oder Ostienverlust zeitnah erneut untersuchen.", "İnflamasyon veya açıklık kaybında erken kontrol.", "Review inflammation or ostial loss promptly."))],
    detail: [explain(t("Nach Triggerende oft spontane Erholung, Dichte folgt verzögert.", "Tetikleyici bitince sıklıkla kendiliğinden düzelir, yoğunluk geç döner.", "Recovery often spontaneous after trigger resolution, density lags."))],
    followup: explain(t("Bei Miniaturisierung zusätzliche Musteralopezie prüfen.", "Minyatürleşmede ek patern alopesiyi değerlendirin.", "Miniaturisation warrants assessment for concurrent pattern loss.")),
    changes: nextCare[2],
    reconsider: nextCare[1]
  },
  gaps: [t("Laborumfang bei klarem Auslöser?", "Açık tetikleyicide tetkik kapsamı?", "Lab scope with clear trigger?")]
})
