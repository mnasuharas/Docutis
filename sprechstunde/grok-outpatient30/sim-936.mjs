import { a, adj, d, ddx, e, i, q, scene, st, t, visit } from './format.mjs'

const sources = "akn: Features, cultures, treatment | mo: 4.1–4.4"
const explain = ({ de, tr, en }) => st('interpretation', sources, de, tr, en)
const combine = (...rows) => Object.fromEntries(['de', 'tr', 'en'].map(lang => [lang, rows.map(row => row[lang]).join(' · ')]))

// First matching condition governs both the return scene and its decision.
const complication = { picked: ['d02.a03'] }
const omission = { any: [{"not": {"asked": ["q02"]}}, { picked: ['d03.a02'] }] }
const nextCare = [
    explain(t("Stabile Narbe ist kein Entzündungsversagen.", "Sabit skar tedavi başarısızlığı değildir.", "Stable scarring does not mean persistent inflammation.")),
    explain(t("Die wiederholte hautnahe Rasur provoziert neue Papeln.", "Tekrarlanan dipten tıraş yeni papülleri tetikler.", "Repeated close shaving provokes new papules.")),
    explain(t("Abszess vor weiterer Entzündungshemmung versorgen.", "Antiinflamatuvar öncesi apseyi tedavi edin.", "Address abscess before anti-inflammatory therapy."))
  ]

export default visit({
  id: "sim-936", skill: "morphology", level: "resident",
  patient: { who: t("Friseur, 28", "Berber, erkek, 28", "Male barber, 28"), visit: t("Knötchen am Nacken", "Ense kabarıklıkları", "Nape bumps") },
  opening: t("Der Kunde sieht meinen Nacken im Spiegel. Ich rasiere immer gründlicher, aber die Knubbel bleiben.", "Müşteri aynada ensemi görüyor. Daha dipten alsam da kabarıklıklar geçmiyor.", "Clients see my neck in the mirror. I shave closer but the bumps stay."),
  history: [
    q("q01", "onset", "useful", t("Dauer?", "Süresi?", "Duration?"),
      t("Seit 10 Monaten am Haaransatz.", "10 aydır saç sınırında.", "Hairline for 10 months."), "positive", t("Nuchaler Beginn vor 10 Monaten", "10 aydır saç sınırında.", "Hairline for 10 months.")),
    q("q02", "occupation", "key", t("Schnitttechnik?", "Kesim şekli?", "Clipping technique?"),
      t("Alle 3 Tage auf null gegen den Strich.", "3 günde bir ters yönde sıfır.", "Zero guard against growth every 3 days."), "positive", t("Nullschnitt gegen Wuchsrichtung alle 3 Tage", "3 günde bir ters yönde sıfır.", "Zero guard against growth every 3 days."), { why: explain(t("Wiederholte Mikrotraumen unterhalten Entzündung.", "Tekrarlanan mikrotravma inflamasyonu sürdürür.", "Repeated trauma sustains inflammation.")) }),
    q("q03", "environment", "useful", t("Weitere Reibung?", "Başka sürtünme?", "Other rubbing?"),
      t("Steifer Hemdkragen bei der Arbeit.", "İşte sert gömlek yakası.", "Stiff work collar."), "positive", t("Reibung durch Hemdkragen", "İşte sert gömlek yakası.", "Stiff work collar."), { after: { asked: ["q02"] } }),
    q("q04", "symptoms", "useful", t("Was spüren Sie zuerst?", "Önce ne hissediyorsunuz?", "First symptom?"),
      t("Jucken vor der Verhärtung.", "Sertleşmeden önce kaşıntı.", "Itch before hardening."), "positive", t("Pruritus vor Induration", "Sertleşmeden önce kaşıntı.", "Itch before hardening.")),
    q("q05", "adverse", "useful", t("Eiter oder Fieber?", "İrin veya ateş?", "Pus or fever?"),
      t("Kein Fieber, selten ein Eitertropfen.", "Ateş yok, nadiren bir damla irin.", "No fever, occasional drop of pus."), "positive", t("Afebril, selten Eiter", "Ateş yok, nadiren bir damla irin.", "No fever, occasional drop of pus.")),
    q("q06", "previous", "useful", t("Was versucht?", "Ne denediniz?", "Attempts?"),
      t("Alkoholisches Rasierwasser täglich 2 Wochen, brannte nur, abgesetzt.", "2 hafta günlük alkollü losyon, yaktı bıraktım.", "Alcohol splash daily for 2 weeks, burned so stopped."), "positive", t("Alkoholisches Rasierwasser täglich 2 Wochen, Abbruch wegen Brennen", "2 hafta günlük alkollü losyon, yaktı bıraktım.", "Alcohol splash daily for 2 weeks, burned so stopped.")),
    q("q07", "complaint", "key", t("Haarverlust?", "Saç kaybı?", "Hair loss?"),
      t("Auf der harten Linie wächst nichts mehr.", "Sert çizgide artık çıkmıyor.", "Nothing grows on the hard ridge."), "positive", t("Fehlender Nachwuchs im verhärteten Areal", "Sert çizgide artık çıkmıyor.", "Nothing grows on the hard ridge."), { why: explain(t("Narbenbildung droht dauerhaft zu bleiben.", "Skar kalıcı olabilir.", "Scarring may persist.")) }),
    q("q08", "family", "useful", t("Wulstige Narben sonst?", "Başka kabarık iz?", "Other raised scars?"),
      t("Ohrpiercing glatt verheilt.", "Kulak deliği düz iyileşti.", "Ear piercing healed flat."), "negative", t("Ohrpiercing ohne Narbenwulst", "Kulak deliği düz iyileşti.", "Ear piercing healed flat.")),
    q("q09", "comorbid", "useful", t("Knoten axillär?", "Koltuk altında nodül?", "Axillary lumps?"),
      t("Achseln und Leisten frei.", "Koltuk altı ve kasık temiz.", "Axillae and groin clear."), "negative", t("Axillär und inguinal beschwerdefrei", "Koltuk altı ve kasık temiz.", "Axillae and groin clear.")),
    q("q10", "medication", "useful", t("Haarmedikamente?", "Saç ilacı?", "Hair drugs?"),
      t("Keine, auch kein Aufbaupräparat.", "Yok, kas ilacı da yok.", "None, no bodybuilding drugs either."), "negative", t("Keine Haarmittel oder Aufbaupräparate", "Yok, kas ilacı da yok.", "None, no bodybuilding drugs either."))
  ],
  meds: [],
  exam: [
    e("e01", "useful", t("Hinterkopf", "Oksiput", "Occiput"), [
      ["primary", "positive", t("12 derbe rotbraune haarzentrierte Papeln, 2 mm groß, zentral 3 cm quer verlaufender Narbenwulst.", "12 sert kırmızı kahverengi kıl merkezli 2 mm papül, ortada 3 cm yatay kabarık skar.", "12 firm red-brown 2 mm hair-centred papules, central 3 cm transverse raised scar.")]
    ]),
    e("e02", "useful", t("Auflicht", "Dermoskopi", "Dermoscopy"), [
      ["dermoscopy", "positive", t("Haarbüschel am Rand, zentral fehlende Ostien.", "Kenarda demet kıllar, merkezde açıklıklar kayıp.", "Peripheral hair tufts, central loss of openings.")]
    ]),
    e("e03", "useful", t("Tiefe prüfen", "Derinliği değerlendir", "Assess depth"), [
      ["palpation", "negative", t("Keine Fluktuation, Gänge oder aktuelle Pusteln.", "Fluktuasyon, tünel veya aktif püstül yok.", "No fluctuation, tunnels or active pustules.")]
    ])
  ],
  tests: [
    i("i01", "now", t("Aktivität kartieren", "Aktiviteyi haritala", "Map activity"), "positive", t("Neue Papeln nur am unteren Saum.", "Yeni papüller sadece alt kenarda.", "New papules confined to lower border."),
      "supported", explain(t("Narbenfläche getrennt verfolgen.", "Skar alanını ayrıca izleyin.", "Follow scar area separately."))),
    i("i02", "none", t("Bakterienkultur", "Bakteri kültürü", "Bacterial culture"), "unavailable", t("Zurzeit kein Sekret.", "Şu an akıntı yok.", "No discharge now."),
      "conditional", explain(t("Bei frischer Pustel vor Antibiotika gewinnen.", "Yeni püstülden antibiyotik öncesi alın.", "Sample fresh pustule before antibiotics.")))
  ],
  steps: [
    d("d01", "differential", 1, [1, 1], t("Prozess?", "Süreç?", "Process?"), [
      a("a01", "supported", t("Acne keloidalis nuchae", "Akne keloidalis nuchae", "Folliculitis keloidalis"),
        explain(t("Nuchale Papeln gehen in vernarbendes Band über.", "Ense papülleri skar bandına birleşiyor.", "Nuchal papules merge into a scar band."))),
      a("a02", "incomplete", t("Einfache bakterielle Follikulitis", "Basit bakteriyel folikülit", "Simple bacterial folliculitis"),
        explain(t("Erklärt den chronischen Narbenwall schlecht.", "Kronik skarı açıklamaz.", "Poor explanation for chronic scar ridge."))),
      a("a03", "incomplete", t("Dissezierende Kopfhautentzündung", "Disekan selülit", "Dissecting cellulitis"),
        explain(t("Tiefe kommunizierende Knoten fehlen.", "Derin bağlantılı nodüller yok.", "No communicating deep nodules."))),
      a("a04", "conditional", t("Folliculitis decalvans", "Folikülitis dekalvans", "Folliculitis decalvans"),
        explain(t("Büschelhaare passen auch hierzu. Die nuchale Papelreihe mit Reibung spricht eher für Keloidalis.", "Demet kıllar buna da uyar. Sürtünme hattındaki ense papülleri keloidalisi destekler.", "Tufting overlaps, but nuchal papules along friction sites favour keloidalis.")))
    ]),
    d("d02", "management", 1, [1, 1], t("Aktiver Saum?", "Aktif kenar?", "Active edge?"), [
      a("a01", "supported", t("Reibung stoppen, lokal antientzündlich", "Sürtünmeyi azalt, lokal tedavi", "Stop friction, topical anti-inflammatory"),
        explain(t("Aktive Papeln sind besser beeinflussbar als Fibrose.", "Aktif papül fibrozdan iyi yanıt verir.", "Active papules more amenable than fibrosis."))),
      a("a02", "alternative", t("Bei derber Plaque Spezialambulanz", "Sert plak için uzman merkez", "Refer firm plaque for procedural review"),
        explain(t("Bei Persistenz Laser oder Exzision diskutieren.", "Kalıcılıkta lazer veya eksizyon tartışın.", "Consider laser or excision if persistent."))),
      a("a03", "unsafe", t("Bei Eiter direkt Steroid infiltrieren", "İrin varken steroid enjekte et", "Inject steroid into suppurating areas"),
        explain(t("Erst aktive bakterielle Infektion behandeln.", "Önce aktif bakteriyel enfeksiyonu tedavi edin.", "Treat active bacterial infection first.")))
    ]),
    d("d03", "counselling", 1, [1, 1], t("Rasurberatung?", "Tıraş önerisi?", "Grooming advice?"), [
      a("a01", "supported", t("Abstandskamm und lockerer Kragen", "Taraklı kesim ve gevşek yaka", "Use guard and loose collar"),
        explain(t("Hautnahe Schnitte vermeiden.", "Dipten kesmeyin.", "Avoid close clipping."))),
      a("a02", "incomplete", t("Nassrasur gegen Wuchsrichtung", "Kıl yönüne ters ıslak tıraş", "Wet shave against growth"),
        explain(t("Erneute mechanische Verletzung.", "Tekrar mekanik hasar.", "Renews mechanical injury.")))
    ]),
    d("d04", "followup", 1, [1, 1], t("Erfolg messen?", "Yanıt ölçümü?", "Response measure?"), [
      a("a01", "supported", t("Neue Nackenpapeln zählen", "Yeni papülleri say", "Count new neck papules"),
        explain(t("Nach 5 Wochen Aktivität und Atrophie prüfen.", "5 haftada aktivite ve atrofiye bakın.", "Review activity and atrophy at 5 weeks."))),
      a("a02", "incomplete", t("Nur Haarfülle prüfen", "Yalnız saç sıklığı", "Hair density alone"),
        explain(t("Narben bleiben haarlos möglich.", "Skarda saç çıkmayabilir.", "Scars may remain hairless.")))
    ]),
    d("d05", "followup", 2, [1, 1], t("Wie reagieren Sie auf diesen Verlauf?", "Bu seyirde ne yaparsınız?", "How would you act on this course?"), [
      a("a01", "supported", t("Reizschutz beibehalten", "Korumayı sürdür", "Maintain protection"),
        nextCare[0], { adjust: [adj(complication, "incomplete", nextCare[2]), adj(omission, "incomplete", nextCare[1])] }),
      a("a02", "incomplete", t("Schnitttechnik korrigieren", "Kesimi düzelt", "Change clipping technique"),
        nextCare[0], { adjust: [adj(complication, "incomplete", nextCare[2]), adj(omission, "supported", nextCare[1])] }),
      a("a03", "incomplete", t("Heute entlasten und kultivieren", "Bugün boşalt ve kültür al", "Drain and culture today"),
        nextCare[0], { adjust: [adj(complication, "supported", nextCare[2]), adj(omission, "incomplete", nextCare[1])] })
    ])
  ],
  followup: { delayDays: 35, when: t("Kontrolle nach 35 Tagen", "35 gün sonra kontrol", "Review after 35 days"), scenes: [
    scene("s01", complication, t("Injektion bei Eiter erwogen, jetzt Schmerzen.", "İrinde enjeksiyon düşünülmüş, şimdi ağrı var.", "Injection considered despite pus, now painful."), [
      ["neutral", t("Warmer fluktuierender Knoten.", "Sıcak fluktuan nodül.", "Warm fluctuant nodule.")]
    ]),
    scene("s02", omission, t("Weiter Nullschnitt.", "Hâlâ sıfır kesim.", "Still shaving close."), [
      ["neutral", t("16 Papeln am Schnittrand.", "Kesim hattında 16 papül.", "16 papules at clip line.")]
    ]),
    scene("s03", null, t("Maschinenschnitt mit Aufsatz.", "Taraklı makine kullanıyor.", "Guard now used."), [
      ["neutral", t("3 Papeln, Wulst unverändert.", "3 papül, skar aynı.", "3 papules, ridge stable.")]
    ])
  ] },
  report: {
    objective: t("Vernarbung von Aktivität trennen", "Skarı aktiviteden ayır", "Separate scarring from activity"),
    second: t("Hautnahe Schnitte vermeiden.", "Dipten kesmeyin.", "Avoid close clipping."),
    takeaway: explain(t("Der Haarschnitt ist Teil der Behandlung.", "Saç kesimi tedavinin parçasıdır.", "Haircut technique is part of treatment.")),
    summary: explain(combine(t("Friseur, 28", "Berber, erkek, 28", "Male barber, 28"), t("Knötchen am Nacken", "Ense kabarıklıkları", "Nape bumps"), t("Acne keloidalis nuchae", "Akne keloidalis nuchae", "Folliculitis keloidalis"))),
    diagnosis: explain(combine(t("Acne keloidalis nuchae", "Akne keloidalis nuchae", "Folliculitis keloidalis"), t("Nuchale Papeln gehen in vernarbendes Band über.", "Ense papülleri skar bandına birleşiyor.", "Nuchal papules merge into a scar band."))),
    exam: explain(t("Nuchale Papeln gehen in vernarbendes Band über.", "Ense papülleri skar bandına birleşiyor.", "Nuchal papules merge into a scar band.")),
    medication: explain(t("Nur infektfrei hier Mometasonfuroat 1 mg/g Salbe dünn täglich 10 Tage auf aktive Nackenpapeln. Individueller Versuch, spezifische Zulassung offen.", "Enfeksiyon yoksa aktif ense papüllerine mometazon furoat 1 mg/g pomad günde bir ince 10 gün. Bireysel deneme, özgül ruhsat belirsiz.", "Only if uninfected, trial mometasone furoate 1 mg/g ointment thinly daily for 10 days on active nape papules. Specific indication unverified.")),
    differentials: [
      ddx(t("Einfache bakterielle Follikulitis", "Basit bakteriyel folikülit", "Simple bacterial folliculitis"), explain(t("Erklärt den chronischen Narbenwall schlecht.", "Kronik skarı açıklamaz.", "Poor explanation for chronic scar ridge."))),
      ddx(t("Dissezierende Kopfhautentzündung", "Disekan selülit", "Dissecting cellulitis"), explain(t("Tiefe kommunizierende Knoten fehlen.", "Derin bağlantılı nodüller yok.", "No communicating deep nodules."))),
      ddx(t("Folliculitis decalvans", "Folikülitis dekalvans", "Folliculitis decalvans"), explain(t("Büschelhaare passen auch hierzu. Die nuchale Papelreihe mit Reibung spricht eher für Keloidalis.", "Demet kıllar buna da uyar. Sürtünme hattındaki ense papülleri keloidalisi destekler.", "Tufting overlaps, but nuchal papules along friction sites favour keloidalis.")))
    ],
    safety: [explain(t("Keine Okklusion oder Anwendung bei Atrophie.", "Oklüzyon yok, atrofide kullanmayın.", "Avoid occlusion and atrophic skin."))],
    detail: [explain(t("Aktive Papeln sind besser beeinflussbar als Fibrose.", "Aktif papül fibrozdan iyi yanıt verir.", "Active papules more amenable than fibrosis."))],
    followup: explain(t("Nach 5 Wochen Aktivität und Atrophie prüfen.", "5 haftada aktivite ve atrofiye bakın.", "Review activity and atrophy at 5 weeks.")),
    changes: nextCare[2],
    reconsider: nextCare[1]
  },
  gaps: [t("Lokale Therapie und Eingriffsschwelle prüfen.", "Lokal tedavi ve girişim eşiğini doğrulayın.", "Review topical choice and procedural threshold.")]
})
