import { a, adj, d, ddx, e, i, q, scene, st, t, visit } from './format.mjs'

const sources = "tr: Features, management"
const explain = ({ de, tr, en }) => st('interpretation', sources, de, tr, en)
const combine = (...rows) => Object.fromEntries(['de', 'tr', 'en'].map(lang => [lang, rows.map(row => row[lang]).join(' · ')]))

// First matching condition governs both the return scene and its decision.
const complication = { picked: ['d02.a03'] }
const omission = { any: [{ not: { asked: ['q03'] } }, { not: { asked: ['q02'] } }] }
const nextCare = [
    explain(t("Kurze intakte Haare zeigen Erholung.", "Kısa sağlam saç iyileşme işaretidir.", "Short intact shafts suggest recovery.")),
    explain(t("Versteckte Spannung am Seitenclip suchen.", "Yan klipsteki gerilmeyi arayın.", "Check hidden tension at lateral clip.")),
    explain(t("Vernarbung jetzt gezielt abklären.", "Şimdi skarı araştırın.", "Investigate possible scarring now."))
  ]

export default visit({
  id: "sim-934", skill: "morphology", level: "resident",
  patient: { who: t("Tänzerin, 22", "Dansçı, kadın, 22", "Female dancer, 22"), visit: t("Lücken an Schläfen", "Şakaklarda açıklık", "Temple gaps") },
  opening: t("Im Bühnenlicht sieht man seitlich die Kopfhaut. Darf ich Extensions einsetzen lassen?", "Sahne ışığında yanlar görünüyor. Saç ekletebilir miyim?", "Stage lights show my scalp at the sides. Can I get extensions?"),
  history: [
    q("q01", "onset", "useful", t("Wann aufgefallen?", "Ne zaman fark ettiniz?", "First noticed?"),
      t("Auf Tourfotos vor 6 Monaten.", "6 ay önce turne fotoğraflarında.", "Tour photos 6 months ago."), "positive", t("Auf Tourfotos vor 6 Monaten aufgefallen", "6 ay önce turne fotoğraflarında.", "Tour photos 6 months ago.")),
    q("q02", "occupation", "key", t("Bühnenfrisur?", "Sahne saçınız?", "Stage style?"),
      t("Hoher Dutt an 6 Tagen pro Woche.", "Haftada 6 gün yüksek topuz.", "High bun 6 days a week."), "positive", t("Hoher Dutt an 6 Tagen pro Woche", "Haftada 6 gün yüksek topuz.", "High bun 6 days a week."), { why: explain(t("Belastungsvektor mit Ausfall vergleichen.", "Çekiş yönünü kayıpla karşılaştırın.", "Match direction of force to loss.")) }),
    q("q03", "symptoms", "key", t("Gefühl nach der Probe?", "Prova sonrası nasıl?", "After rehearsal?"),
      t("Schläfen schmerzen, bis ich das Band löse.", "Bandı çözene kadar şakaklarım ağrıyor.", "Temple pain until I release the tie."), "positive", t("Temporaler Schmerz bis Öffnen des Bandes", "Bandı çözene kadar şakaklarım ağrıyor.", "Temple pain until I release the tie."), { after: { asked: ["q02"] }, why: explain(t("Schmerz beim Binden ist ein Warnsignal.", "Toplarken ağrı uyarıdır.", "Pain on styling warns of excess tension.")) }),
    q("q04", "environment", "useful", t("Wie befestigt?", "Nasıl sabitliyorsunuz?", "Fasteners?"),
      t("Metallclips über beiden Ohren.", "İki kulağın üstünde metal klips.", "Metal clips above both ears."), "positive", t("Metallclips supraaurikulär beidseits", "İki kulağın üstünde metal klips.", "Metal clips above both ears."), { after: { asked: ["q02"] } }),
    q("q05", "previous", "useful", t("Glättung oder Färbung?", "Düzleştirme veya boya?", "Relaxers or dye?"),
      t("Keine Chemie, selten Föhn.", "Kimyasal yok, nadiren fön.", "No chemicals, rarely blow dry."), "negative", t("Keine chemische Behandlung, selten Föhn", "Kimyasal yok, nadiren fön.", "No chemicals, rarely blow dry.")),
    q("q06", "adherence", "useful", t("Probenpause versucht?", "Provaya ara verdiniz mi?", "Any break from rehearsal?"),
      t("In den Ferien offen, dann kein Schmerz.", "Tatilde açık bıraktım, ağrı geçti.", "Loose on holiday, pain resolved."), "positive", t("Schmerzfrei mit offenem Haar", "Tatilde açık bıraktım, ağrı geçti.", "Loose on holiday, pain resolved.")),
    q("q07", "symptoms", "useful", t("Andere kahle Stellen?", "Başka açıklık?", "Bald spots elsewhere?"),
      t("Keine, auch Brauen normal.", "Yok, kaşlar da normal.", "None, brows normal too."), "negative", t("Keine weiteren Herde, Brauen normal", "Yok, kaşlar da normal.", "None, brows normal too.")),
    q("q08", "comorbid", "useful", t("Gewichtsänderung oder Infekt?", "Kilo değişimi veya enfeksiyon?", "Weight change or illness?"),
      t("Gewicht stabil, gesund.", "Kilom sabit, sağlıklıyım.", "Stable weight, well."), "negative", t("Gewicht stabil, kein Infekt", "Kilom sabit, sağlıklıyım.", "Stable weight, well.")),
    q("q09", "medication", "useful", t("Haarmittel?", "Saç ilacı?", "Hair medicines?"),
      t("Nur normales Shampoo.", "Sadece normal şampuan.", "Ordinary shampoo only."), "negative", t("Nur Shampoo", "Sadece normal şampuan.", "Ordinary shampoo only.")),
    q("q10", "psychosocial", "useful", t("Vorgaben der Leitung?", "Yönetim şartı?", "Company rules?"),
      t("Nacken frei, sonst flexibel.", "Ense açık olsun yeter.", "Neck visible, otherwise flexible."), "positive", t("Beruflich freier Nacken erforderlich", "Ense açık olsun yeter.", "Neck visible, otherwise flexible."))
  ],
  meds: [],
  exam: [
    e("e01", "useful", t("Haargrenze", "Saç çizgisi", "Hairline"), [
      ["distribution", "positive", t("Beidseits temporal 2 cm breite Ausdünnung mit erhaltenem vorderem Haarsaum.", "İki şakakta 2 cm genişliğinde seyrelme, ön saç şeridi korunmuş.", "Bilateral 2 cm temporal thinning with retained marginal fringe.")]
    ]),
    e("e02", "useful", t("Trichoskopie der Ränder", "Kenar trikoskopisi", "Margin trichoscopy"), [
      ["dermoscopy", "positive", t("Offene Ostien, unterschiedlich kurze Bruchhaare, einzelne Haarmanschetten.", "Açık ostiumlar, farklı boyda kırık saçlar, birkaç saç kılıfı.", "Visible ostia, variable broken lengths, scattered hair casts.")]
    ]),
    e("e03", "useful", t("Scheitel und Brauen", "Ayrım ve kaşlar", "Part and brows"), [
      ["scars", "negative", t("Keine weißen Narbenfelder, Brauen vollständig.", "Beyaz skar alanı yok, kaşlar tam.", "No white scar patches, intact brows.")]
    ])
  ],
  tests: [
    i("i01", "now", t("Vergleich mit Bühnenfoto", "Sahne fotoğrafıyla karşılaştır", "Compare stage photo"), "positive", t("Lücken genau an Clipansätzen.", "Açıklıklar klips yerlerinde.", "Gaps align with clips."),
      "supported", explain(t("Örtliche Übereinstimmung stützt mechanische Ursache.", "Yer uyumu mekanik nedeni destekler.", "Spatial match supports mechanical injury."))),
    i("i02", "none", t("Randbiopsie", "Kenar biyopsisi", "Margin biopsy"), "unavailable", t("Noch keine Histologie.", "Henüz histoloji yok.", "No histology yet."),
      "conditional", explain(t("Bei Ostienverlust oder Progress trotz Entlastung.", "Açıklık kaybında veya gevşetmeye rağmen ilerlemede.", "For ostial loss or progression despite release.")))
  ],
  steps: [
    d("d01", "differential", 1, [1, 1], t("Muster zuordnen", "Örüntüyü tanı", "Identify pattern"), [
      a("a01", "supported", t("Frühe Traktionsalopezie", "Erken traksiyon alopesisi", "Early traction alopecia"),
        explain(t("Erhaltener Saum und Bruch im Zuggebiet.", "Çekilen bölgede ön şerit korunmuş ve saç kırılmış.", "Retained fringe and breakage at tension sites."))),
      a("a02", "incomplete", t("Frontale fibrosierende Alopezie", "Frontal fibrozan alopesi", "Frontal fibrosing alopecia"),
        explain(t("Ostien und Brauen erhalten, keine bandförmige Narbe.", "Ostiumlar ve kaşlar korunmuş, bant skarı yok.", "Intact openings and brows, no scar band."))),
      a("a03", "incomplete", t("Alopecia areata", "Alopesi areata", "Alopecia areata"),
        explain(t("Kein glattes rundes Areal abseits der Clips.", "Klips dışında düzgün yuvarlak alan yok.", "No smooth round patch away from clips.")))
    ]),
    d("d02", "management", 1, [1, 1], t("Für die Tour?", "Turne için?", "On tour?"), [
      a("a01", "supported", t("Haare locker und zugfrei hochstecken", "Saçı çekmeden gevşek topla", "Tie hair up without traction"),
        explain(t("Spannungsfrei befestigen, Ansatzpunkte wechseln.", "Germeden tutturun, yer değiştirin.", "Secure without tension and rotate attachment sites."))),
      a("a02", "alternative", t("Kurzhaarfrisur nach Wunsch", "İsterse kısa kesim", "Short cut by preference"),
        explain(t("Entlastet ebenfalls bei Verzicht auf Clips.", "Klipssiz kullanılırsa yükü azaltır.", "Also unloads follicles if clips avoided."))),
      a("a03", "unsafe", t("Verdichtung mit schweren Extensions", "Ağır ek saçla yoğunlaştırma", "Heavy extensions for coverage"),
        explain(t("Zusatzgewicht verstärkt Zug.", "Ek ağırlık germeyi artırır.", "Extra weight increases tension.")))
    ]),
    d("d03", "counselling", 1, [1, 1], t("Prognose?", "Prognoz?", "Prognosis?"), [
      a("a01", "supported", t("Erholung möglich, Narbenrisiko", "Düzelebilir, skar riski var", "Recovery possible, scarring risk"),
        explain(t("Anhaltender Zug zerstört Follikel dauerhaft.", "Sürekli çekiş folikülü kalıcı yıkabilir.", "Persistent tension may permanently destroy follicles."))),
      a("a02", "incomplete", t("Sichere vollständige Erholung", "Tam düzelme garantisi ver", "Promise full hair restoration"),
        explain(t("Ostien erlauben Hoffnung, keine Garantie.", "Açıklıklar umut verir, garanti değil.", "Openings offer hope but no guarantee.")))
    ]),
    d("d04", "followup", 1, [1, 1], t("Verlauf messen?", "İzlem ölçütü?", "Track progress?"), [
      a("a01", "supported", t("Beide Schläfen im gleichen Winkel fotografieren", "Standart şakak fotoğrafları", "Matched photos of both temples"),
        explain(t("Gleicher Winkel und Licht nach 90 Tagen.", "90 gün sonra aynı açı ve ışık.", "Match angle and light at 90 days."))),
      a("a02", "incomplete", t("Täglich ausgekämmte Haare zählen", "Günlük tarakta saç sayımı", "Count shed hairs each day"),
        explain(t("Bruch lokal schlechter abgebildet.", "Bölgesel kırılmayı yansıtmaz.", "Misses focal breakage."))),
      a("a03", "alternative", t("Clipposition und Schmerzen protokollieren", "Klips yerini ve ağrıyı kaydet", "Record clip position and pain"),
        explain(t("Das Tagebuch ergänzt die objektive Verlaufskontrolle.", "Günlük nesnel izlemi tamamlar.", "A diary complements objective assessment.")))
    ]),
    d("d05", "followup", 2, [1, 1], t("Wie reagieren Sie auf diesen Verlauf?", "Bu seyirde ne yaparsınız?", "How would you act on this course?"), [
      a("a01", "supported", t("Entlastung fortführen", "Yükü azaltmayı sürdür", "Maintain release"),
        nextCare[0], { adjust: [adj(complication, "incomplete", nextCare[2]), adj(omission, "incomplete", nextCare[1])] }),
      a("a02", "incomplete", t("Frisieren demonstrieren lassen", "Toplamayı göstermesini iste", "Watch her style her hair"),
        nextCare[0], { adjust: [adj(complication, "incomplete", nextCare[2]), adj(omission, "supported", nextCare[1])] }),
      a("a03", "incomplete", t("Entfernen und Randbiopsie prüfen", "Ekleri çıkar, kenar biyopsisini değerlendir", "Remove extensions, assess biopsy"),
        nextCare[0], { adjust: [adj(complication, "supported", nextCare[2]), adj(omission, "incomplete", nextCare[1])] })
    ])
  ],
  followup: { delayDays: 90, when: t("Kontrolle nach 90 Tagen", "90 gün sonra kontrol", "Review after 90 days"), scenes: [
    scene("s01", complication, t("Nach Extensions glatte Lücke.", "Ek saç sonrası düz açıklık.", "Smooth gap after extensions."), [
      ["neutral", t("Rechts 8 mm ohne erkennbare Ostien.", "Sağda 8 mm ostium seçilmiyor.", "8 mm without visible ostia on right.")]
    ]),
    scene("s02", omission, t("Proben schmerzen weiter.", "Provalar hâlâ ağrılı.", "Rehearsals still hurt."), [
      ["neutral", t("Frische Bruchhaare links.", "Solda yeni kırıklar.", "New breakage on left.")]
    ]),
    scene("s03", null, t("Locker gebunden, schmerzfrei.", "Gevşek bağlı, ağrısız.", "Loose ties, painless."), [
      ["neutral", t("1 cm neue Randhaare.", "Kenarda 1 cm yeni saç.", "1 cm new marginal hairs.")]
    ])
  ] },
  report: {
    objective: t("Frühe mechanische Schäden erkennen", "Erken mekanik hasarı tanı", "Detect early mechanical damage"),
    second: t("Anhaltender Zug zerstört Follikel dauerhaft.", "Sürekli çekiş folikülü kalıcı yıkabilir.", "Persistent tension may permanently destroy follicles."),
    takeaway: explain(t("Schmerzhafte Frisuren ändern, solange die Ostien sichtbar sind.", "Ostiumlar görünürken ağrılı modeli değiştirin.", "Change painful styles while openings remain.")),
    summary: explain(combine(t("Tänzerin, 22", "Dansçı, kadın, 22", "Female dancer, 22"), t("Lücken an Schläfen", "Şakaklarda açıklık", "Temple gaps"), t("Frühe Traktionsalopezie", "Erken traksiyon alopesisi", "Early traction alopecia"))),
    diagnosis: explain(combine(t("Frühe Traktionsalopezie", "Erken traksiyon alopesisi", "Early traction alopecia"), t("Erhaltener Saum und Bruch im Zuggebiet.", "Çekilen bölgede ön şerit korunmuş ve saç kırılmış.", "Retained fringe and breakage at tension sites."))),
    exam: explain(t("Erhaltener Saum und Bruch im Zuggebiet.", "Çekilen bölgede ön şerit korunmuş ve saç kırılmış.", "Retained fringe and breakage at tension sites.")),
    medication: explain(t("Keine empirische Injektion bei fehlender aktiver Entzündung. Mechanische Entlastung ab heute.", "Aktif iltihap yokken ampirik enjeksiyon yok. Bugün çekişi kaldırın.", "No empirical injections without active inflammation. Release tension today.")),
    differentials: [
      ddx(t("Frontale fibrosierende Alopezie", "Frontal fibrozan alopesi", "Frontal fibrosing alopecia"), explain(t("Ostien und Brauen erhalten, keine bandförmige Narbe.", "Ostiumlar ve kaşlar korunmuş, bant skarı yok.", "Intact openings and brows, no scar band."))),
      ddx(t("Alopecia areata", "Alopesi areata", "Alopecia areata"), explain(t("Kein glattes rundes Areal abseits der Clips.", "Klips dışında düzgün yuvarlak alan yok.", "No smooth round patch away from clips.")))
    ],
    safety: [explain(t("Progress trotz Entlastung verlangt erneute Trichoskopie.", "Gevşetmeye rağmen ilerlemede trikoskopiyi tekrarlayın.", "Progression despite release requires repeat trichoscopy."))],
    detail: [explain(t("Spannungsfrei befestigen, Ansatzpunkte wechseln.", "Germeden tutturun, yer değiştirin.", "Secure without tension and rotate attachment sites."))],
    followup: explain(t("Gleicher Winkel und Licht nach 90 Tagen.", "90 gün sonra aynı açı ve ışık.", "Match angle and light at 90 days.")),
    changes: nextCare[2],
    reconsider: nextCare[1]
  },
  gaps: [t("Biopsieschwelle bei erhaltenem Saum?", "Ön şerit korunmuşsa biyopsi eşiği?", "Biopsy threshold with retained fringe?")]
})
