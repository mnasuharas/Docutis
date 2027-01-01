import { a, adj, d, ddx, e, i, q, scene, st, t, visit } from './format.mjs'

const sources = "nail: Features, diagnosis, management | onych: p. 7, sampling and susceptibility | psl: pp. 22–23, 174–176"
const explain = ({ de, tr, en }) => st('interpretation', sources, de, tr, en)
const combine = (...rows) => Object.fromEntries(['de', 'tr', 'en'].map(lang => [lang, rows.map(row => row[lang]).join(' · ')]))

// First matching condition governs both the return scene and its decision.
const complication = { picked: ['d02.a03', 'd04.a02'] }
const omission = {"not": {"tested": ["i01"]}}
const nextCare = [
    explain(t("Distale Besserung bei weiterer Matrixaktivität.", "Matriks aktifken uç düzeliyor.", "Distal improvement despite matrix activity.")),
    explain(t("Koexistenz vor Lokalsteroid prüfen.", "Steroid öncesi birlikteliği araştırın.", "Check coinfection before steroids.")),
    explain(t("Tumor vor destruktiver Therapie ausschließen.", "Yıkıcı işlem öncesi tümörü dışlayın.", "Exclude tumour before destructive treatment."))
  ]

export default visit({
  id: "sim-938", skill: "differential", level: "resident",
  patient: { who: t("Floristin, 39", "Çiçekçi, kadın, 39", "Female florist, 39"), visit: t("Ein Nagel löst sich", "Tek tırnak ayrılıyor", "One lifting nail") },
  opening: t("An jedem Band bleibe ich hängen. Kann man den Nagel einfach ziehen?", "Her kurdeleye takılıyor. Tırnağı çeksek olmaz mı?", "It catches every ribbon. Could you pull it out?"),
  history: [
    q("q01", "onset", "key", t("Welcher zuerst?", "Önce hangisi?", "Which first?"),
      t("Nur rechter Zeigefinger seit 7 Monaten.", "7 aydır sadece sağ işaret.", "Only right index for 7 months."), "positive", t("Rechter Zeigefinger isoliert seit 7 Monaten", "7 aydır sadece sağ işaret.", "Only right index for 7 months."), { why: explain(t("Einzelnagel verlangt Tumorausschluss bei Progress.", "Tek tırnak ilerlerse tümörü dışlayın.", "Progress in one nail warrants tumour exclusion.")) }),
    q("q02", "occupation", "useful", t("Feuchtigkeit?", "Nem?", "Moisture?"),
      t("Ständig nasse Blumenstiele.", "Sürekli ıslak çiçek sapları.", "Wet stems all day."), "positive", t("Regelmäßige Feuchtarbeit", "Sürekli ıslak çiçek sapları.", "Wet stems all day.")),
    q("q03", "environment", "key", t("Wie reinigen Sie darunter?", "Altını nasıl temizliyorsunuz?", "Cleaning underneath?"),
      t("Täglich mit einer Metallspitze.", "Her gün metal uçla.", "Metal pick every day."), "positive", t("Tägliche subunguale Manipulation mit Metall", "Her gün metal uçla.", "Metal pick every day."), { after: { asked: ["q02"] }, why: explain(t("Unterfahren vergrößert die Ablösung.", "Altını kazımak ayrılmayı artırır.", "Probing worsens separation.")) }),
    q("q04", "symptoms", "useful", t("Schmerzen oder Blut?", "Ağrı veya kanama?", "Pain or bleeding?"),
      t("Nie, nur das Hängenbleiben.", "Hiç yok, sadece takılıyor.", "Never, just snagging."), "negative", t("Hängenbleiben ohne Blutung oder Schmerz", "Hiç yok, sadece takılıyor.", "Never, just snagging.")),
    q("q05", "family", "useful", t("Hautveränderungen bei Angehörigen?", "Ailede deri sorunu?", "Family skin changes?"),
      t("Bruder mit schuppigen Knien.", "Kardeşimin dizleri kepekli.", "Brother has scaly knees."), "positive", t("Bruder mit Schuppung an Knien", "Kardeşimin dizleri kepekli.", "Brother has scaly knees.")),
    q("q06", "complaint", "useful", t("Eigene Schuppenherde?", "Sizde kepekli alan?", "Own scaly patches?"),
      t("Auch am Kopf nichts.", "Başımda bile yok.", "None even on scalp."), "negative", t("Keine weiteren Herde anamnestisch", "Başımda bile yok.", "None even on scalp.")),
    q("q07", "comorbid", "useful", t("Gelenkprobleme?", "Eklem sorunu?", "Joint trouble?"),
      t("Keine Steife oder Schwellung.", "Tutukluk ve şişme yok.", "No stiffness or swelling."), "negative", t("Keine Gelenksteife oder Schwellung", "Tutukluk ve şişme yok.", "No stiffness or swelling.")),
    q("q08", "previous", "useful", t("Behandlung?", "Tedavi?", "Treatment?"),
      t("Nagelöl jeden Abend 6 Wochen, wirkungslos abgesetzt.", "6 hafta her akşam tırnak yağı, faydasız diye bıraktım.", "Nail oil nightly for 6 weeks, stopped for no benefit."), "positive", t("Nagelöl abends 6 Wochen erfolglos, abgesetzt", "6 hafta her akşam tırnak yağı, faydasız diye bıraktım.", "Nail oil nightly for 6 weeks, stopped for no benefit.")),
    q("q09", "medication", "useful", t("Tabletten oder Lack?", "Hap veya oje?", "Tablets or lacquer?"),
      t("Beides nie benutzt.", "İkisini de kullanmadım.", "Never used either."), "negative", t("Keine Tabletten oder Lacke", "İkisini de kullanmadım.", "Never used either.")),
    q("q10", "expectations", "useful", t("Ziel?", "Hedef?", "Goal?"),
      t("Wieder binden ohne Pflaster.", "Bantsız buket yapmak.", "Tie bouquets without tape."), "positive", t("Ziel freie Arbeit ohne Pflaster", "Bantsız buket yapmak.", "Tie bouquets without tape."))
  ],
  meds: [],
  exam: [
    e("e01", "useful", t("Platte seitlich betrachten", "Plağa yandan bak", "Inspect plate laterally"), [
      ["nails", "positive", t("Distale Ablösung 4 mm, unregelmäßige tiefe Grübchen proximal.", "Distal 4 mm ayrılma, proksimal düzensiz derin çukurcuklar.", "Distal 4 mm separation, irregular deep proximal pits.")]
    ]),
    e("e02", "useful", t("Auflicht am Nagelbett", "Tırnak yatağı dermoskopisi", "Nail bed dermoscopy"), [
      ["dermoscopy", "positive", t("Lachsfarbener Fleck und rötlicher Saum, keine Masse.", "Somon rengi leke, kırmızı sınır, kitle yok.", "Salmon patch and red border, no mass.")]
    ]),
    e("e03", "useful", t("Kopfhaut, Nabel, Streckseiten", "Saçlı deri, göbek, ekstansörler", "Scalp, umbilicus and extensors"), [
      ["distribution", "negative", t("Keine Plaques, übrige Nägel glatt.", "Plak yok, diğer tırnaklar düzgün.", "No plaques, remaining nails smooth.")]
    ])
  ],
  tests: [
    i("i01", "later", t("Subunguale Späne vom proximalen Rand", "Proksimalden tırnak altı örneği", "Proximal subungual shavings"), "negative", t("Direktpräparat und Kultur negativ.", "Direkt inceleme ve kültür negatif.", "Direct exam and culture negative."),
      "supported", explain(t("Begleitinfektion möglich, bei Zweifel wiederholen.", "Eşlik eden enfeksiyon mümkün, şüphede tekrarlayın.", "Coinfection possible, repeat if uncertain."))),
    i("i02", "none", t("Matrixbiopsie", "Matriks biyopsisi", "Matrix biopsy"), "unavailable", t("Noch kein Gewebe.", "Henüz doku yok.", "No tissue yet."),
      "conditional", explain(t("Narbenrisiko gegen Tumorverdacht abwägen.", "Skar riskiyle tümör şüphesini tartın.", "Balance scarring risk against tumour suspicion.")))
  ],
  steps: [
    d("d01", "differential", 1, [1, 1], t("Arbeitsdiagnose?", "Ön tanı?", "Working diagnosis?"), [
      a("a01", "supported", t("Isolierte Nagelpsoriasis", "İzole tırnak psoriasisi", "Isolated nail psoriasis"),
        explain(t("Grübchen betreffen Matrix, Ölfleck und Onycholyse das Bett.", "Çukurlar matriksi, yağ lekesi ve onikoliz yatağı gösterir.", "Pits implicate matrix, oil spot and separation the bed."))),
      a("a02", "conditional", t("Distale Onychomykose", "Distal onikomikoz", "Distal onychomycosis"),
        explain(t("Ablösung passt, tiefe Grübchen weniger.", "Ayrılma uyar, derin çukurlar daha az.", "Separation fits better than deep pits."))),
      a("a03", "conditional", t("Traumatische Nagelablösung", "Travmatik tırnak ayrılması", "Traumatic nail separation"),
        explain(t("Metallspitze verstärkt, erklärt Ölfleck schlecht.", "Metal uç artırır, yağ lekesini açıklamaz.", "Pick aggravates but poorly explains oil spot."))),
      a("a04", "conditional", t("Subungualer Tumor", "Tırnak altı tümörü", "Subungual tumour"),
        explain(t("Beim solitären Nagel besonders auf fokale Blutung und Destruktion achten.", "Tek tırnakta odaksal kanama ve yıkıma dikkat edin.", "With a single nail watch for focal bleeding or destruction.")))
    ]),
    d("d02", "management", 1, [1, 1], t("Zunächst?", "İlk adım?", "First approach?"), [
      a("a01", "supported", t("Schützen und mykologisch prüfen", "Koru ve mikoloji iste", "Protect and sample"),
        explain(t("Bei einem Nagel vor immunsuppressiver Therapie abklären.", "Tek tırnakta immünosupresyon öncesi araştırın.", "Investigate single nail disease before immunosuppression."))),
      a("a02", "alternative", t("Nagelsprechstunde hinzuziehen", "Tırnak birimine danış", "Refer to nail clinic"),
        explain(t("Bei diagnostischer Unsicherheit sinnvoll.", "Tanı belirsizse uygundur.", "Appropriate for diagnostic uncertainty."))),
      a("a03", "unsafe", t("Nagelkeil mit Matrixanteil entfernen", "Kısmi matriksektomi ile kama rezeksiyonu", "Wedge resection with partial matrixectomy"),
        explain(t("Irreversibel bei potenziell behandelbarem Befund.", "Tedavi edilebilir tabloda geri dönüşsüz.", "Irreversible for potentially treatable disease.")))
    ]),
    d("d03", "counselling", 1, [1, 1], t("Bei der Arbeit?", "İşte?", "At work?"), [
      a("a01", "supported", t("Kurz halten und trocken schützen", "Kısa tut ve nemden koru", "Keep short and dry"),
        explain(t("Lose Kante kürzen, nicht darunter kratzen.", "Ayrık kenarı kısaltın, altını kazımayın.", "Trim loose edge, avoid scraping underneath."))),
      a("a02", "incomplete", t("Unterseite täglich freischaben", "Altını her gün kazı", "Scrape underside daily"),
        explain(t("Mechanische Onycholyse nimmt zu.", "Mekanik onikoliz artar.", "Aggravates mechanical separation.")))
    ]),
    d("d04", "followup", 1, [1, 1], t("Wann Gewebe gewinnen?", "Ne zaman doku örneği?", "Biopsy trigger?"), [
      a("a01", "supported", t("Bei Blutung oder Raumforderung", "Kanama veya kitlede", "Bleeding or focal mass"),
        explain(t("Progrediente Einzeldystrophie zeitnah im Nagelzentrum abklären.", "İlerleyen tek tırnak distrofisini hızla merkeze gönderin.", "Prompt nail unit evaluation of progressive single nail disease."))),
      a("a02", "incomplete", t("Erst bei mehreren erkrankten Nägeln", "Yalnız birkaç tırnak hastalanınca", "Only if multiple nails become affected"),
        explain(t("Tumoren betreffen oft nur einen Nagel.", "Tümör tek tırnağı tutabilir.", "Tumours may affect one nail.")))
    ]),
    d("d05", "followup", 2, [1, 1], t("Wie reagieren Sie auf diesen Verlauf?", "Bu seyirde ne yaparsınız?", "How would you act on this course?"), [
      a("a01", "supported", t("Schutz und Fotokontrolle", "Koruma ve fotoğraf", "Protect and photograph"),
        nextCare[0], { adjust: [adj(complication, "incomplete", nextCare[2]), adj(omission, "incomplete", nextCare[1])] }),
      a("a02", "incomplete", t("Direktpräparat und Kultur", "Direkt bakı ve kültür", "Microscopy and culture"),
        nextCare[0], { adjust: [adj(complication, "incomplete", nextCare[2]), adj(omission, "supported", nextCare[1])] }),
      a("a03", "incomplete", t("Dringliche gezielte Biopsie", "Acil hedefli biyopsi", "Prompt targeted biopsy"),
        nextCare[0], { adjust: [adj(complication, "supported", nextCare[2]), adj(omission, "incomplete", nextCare[1])] })
    ])
  ],
  followup: { delayDays: 84, when: t("Kontrolle nach 84 Tagen", "84 gün sonra kontrol", "Review after 84 days"), scenes: [
    scene("s01", complication, t("Neue Blutung an einem einzelnen Nagel.", "Tek tırnakta yeni kanama var.", "One nail has started bleeding."), [
      ["neutral", t("3 mm subungualer Knoten.", "3 mm tırnak altı nodülü.", "3 mm subungual nodule.")]
    ]),
    scene("s02", omission, t("Keine Späne gewonnen.", "Örnek alınmamış.", "No shavings taken."), [
      ["neutral", t("Neue gelbe subunguale Krümel.", "Yeni sarı tırnak altı kırıntılar.", "New yellow subungual debris.")]
    ]),
    scene("s03", null, t("Kein Metallstift mehr.", "Metal ucu bırakmış.", "No more picking."), [
      ["neutral", t("Nur 2 mm distal abgehoben, Grübchen bleiben.", "Distal ayrılma 2 mm, çukurlar sürüyor.", "Only 2 mm distal lift, pits persist.")]
    ])
  ] },
  report: {
    objective: t("Matrix und Bett unterscheiden", "Matriks ve yatağı ayır", "Distinguish matrix and bed"),
    second: t("Lose Kante kürzen, nicht darunter kratzen.", "Ayrık kenarı kısaltın, altını kazımayın.", "Trim loose edge, avoid scraping underneath."),
    takeaway: explain(t("Ein Ölfleck ersetzt die Mykologie nicht.", "Yağ lekesi mikolojinin yerini tutmaz.", "An oil spot cannot replace mycology.")),
    summary: explain(combine(t("Floristin, 39", "Çiçekçi, kadın, 39", "Female florist, 39"), t("Ein Nagel löst sich", "Tek tırnak ayrılıyor", "One lifting nail"), t("Isolierte Nagelpsoriasis", "İzole tırnak psoriasisi", "Isolated nail psoriasis"))),
    diagnosis: explain(combine(t("Isolierte Nagelpsoriasis", "İzole tırnak psoriasisi", "Isolated nail psoriasis"), t("Grübchen betreffen Matrix, Ölfleck und Onycholyse das Bett.", "Çukurlar matriksi, yağ lekesi ve onikoliz yatağı gösterir.", "Pits implicate matrix, oil spot and separation the bed."))),
    exam: explain(t("Grübchen betreffen Matrix, Ölfleck und Onycholyse das Bett.", "Çukurlar matriksi, yağ lekesi ve onikoliz yatağı gösterir.", "Pits implicate matrix, oil spot and separation the bed.")),
    medication: explain(t("Bei geringer Ausdehnung zunächst mechanischer Schutz. Bei Persistenz nach Abklärung starkes Lokalsteroid am proximalen Nagelfalz für Matrixbefall diskutieren.", "Sınırlı tutulumda önce mekanik koruma. Sürerse inceleme sonrası matriks için proksimal kıvrıma güçlü topikal steroid tartışın.", "Limited disease warrants protection first. If persistent after workup discuss potent topical steroid to proximal fold for matrix disease.")),
    differentials: [
      ddx(t("Distale Onychomykose", "Distal onikomikoz", "Distal onychomycosis"), explain(t("Ablösung passt, tiefe Grübchen weniger.", "Ayrılma uyar, derin çukurlar daha az.", "Separation fits better than deep pits."))),
      ddx(t("Traumatische Nagelablösung", "Travmatik tırnak ayrılması", "Traumatic nail separation"), explain(t("Metallspitze verstärkt, erklärt Ölfleck schlecht.", "Metal uç artırır, yağ lekesini açıklamaz.", "Pick aggravates but poorly explains oil spot."))),
      ddx(t("Subungualer Tumor", "Tırnak altı tümörü", "Subungual tumour"), explain(t("Beim solitären Nagel besonders auf fokale Blutung und Destruktion achten.", "Tek tırnakta odaksal kanama ve yıkıma dikkat edin.", "With a single nail watch for focal bleeding or destruction.")))
    ],
    safety: [explain(t("Nagelfalzhäute intakt lassen, Gelenke mitbeobachten.", "Kütikülü koruyun, eklemleri izleyin.", "Preserve cuticles and monitor joints."))],
    detail: [explain(t("Bei einem Nagel vor immunsuppressiver Therapie abklären.", "Tek tırnakta immünosupresyon öncesi araştırın.", "Investigate single nail disease before immunosuppression."))],
    followup: explain(t("Progrediente Einzeldystrophie zeitnah im Nagelzentrum abklären.", "İlerleyen tek tırnak distrofisini hızla merkeze gönderin.", "Prompt nail unit evaluation of progressive single nail disease.")),
    changes: nextCare[2],
    reconsider: nextCare[1]
  },
  gaps: [t("Off-label-Schema und Biopsieort festlegen.", "Endikasyon dışı şema ve biyopsi yerini belirleyin.", "Review off-label schedule and biopsy site.")]
})
