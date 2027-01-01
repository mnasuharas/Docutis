import { a, adj, d, ddx, e, i, med, q, scene, st, t, visit } from './format.mjs'

const sources = "ls: pp. 24, 26, 30, 36, 39"
const explain = ({ de, tr, en }) => st('interpretation', sources, de, tr, en)
const combine = (...rows) => Object.fromEntries(['de', 'tr', 'en'].map(lang => [lang, rows.map(row => row[lang]).join(' · ')]))

// First matching condition governs both the return scene and its decision.
const complication = { picked: ['d02.a03', 'd04.a02'] }
const omission = {"not": {"examined": ["e02"]}}
const nextCare = [
    explain(t("Strukturverlust kann bleiben.", "Anatomi kaybı kalabilir.", "Structural loss can persist.")),
    explain(t("Fortschreiten ohne Ausgangsbefund unklar.", "Başlangıç verisi olmadan ilerleme belirsiz.", "Progress unclear without baseline.")),
    explain(t("Plattenepithelkarzinom ausschließen.", "Skuamöz hücreli kanseri dışlayın.", "Exclude squamous carcinoma."))
  ]

export default visit({
  id: "sim-945", skill: "morphology", level: "resident",
  patient: { who: t("Sekretärin, 58", "Sekreter, kadın, 58", "Female secretary, 58"), visit: t("Vulväres Brennen", "Vulvada yanma", "Vulvar burning") },
  opening: t("Ich sitze schief auf dem Bürostuhl. Die nächste Creme vom Drogeriemarkt möchte ich mir sparen.", "Ofiste sandalyede yana eğik oturuyorum. Artık rastgele krem almak istemiyorum.", "I sit sideways at my desk. I don't want another random cream."),
  history: [
    q("q01", "onset", "useful", t("Dauer der Beschwerden?", "Ne zamandır?", "Duration of discomfort?"),
      t("Seit fast einem Jahr, nachts juckt es.", "Neredeyse bir yıl, gece kaşınıyor.", "Nearly a year, itchy at night."), "positive", t("Nächtlicher Pruritus seit knapp einem Jahr", "Neredeyse bir yıl, gece kaşınıyor.", "Nearly a year, itchy at night.")),
    q("q02", "symptoms", "key", t("Wo reißt es ein?", "Neresi çatlıyor?", "Where does it split?"),
      t("Hinten am Eingang, besonders beim Verkehr.", "Özellikle ilişkide girişin arkasında.", "Back of the opening, especially during sex."), "positive", t("Posteriore Fissuren insbesondere bei Verkehr", "Özellikle ilişkide girişin arkasında.", "Back of the opening, especially during sex."), { why: explain(t("Fissuren und Dyspareunie spiegeln Funktionsverlust.", "Çatlak ve disparoni işlev kaybını yansıtır.", "Splitting and dyspareunia reflect functional loss.")) }),
    q("q03", "symptoms", "useful", t("Wasserlassen?", "İdrar yaparken?", "Passing urine?"),
      t("Urin brennt außen, Strahl normal.", "Dışta yanma, akım normal.", "Stings outside, normal stream."), "positive", t("Äußerliches Brennen beim Wasserlassen, Strahl normal", "Dışta yanma, akım normal.", "Stings outside, normal stream."), { after: { asked: ["q02"] } }),
    q("q04", "complaint", "safety", t("Dauerhaft wunde oder harte Stelle?", "Kalıcı yara veya sertlik?", "Persistent sore or lump?"),
      t("Risse schließen sich, kein Knoten.", "Çatlaklar kapanıyor, kitle yok.", "Splits close, no lump."), "negative", t("Abheilende Rhagaden, kein Knoten", "Çatlaklar kapanıyor, kitle yok.", "Splits close, no lump."), { why: explain(t("Persistierende Ulzeration erfordert Histologie.", "Kalıcı ülserasyonda histoloji gerekir.", "Persistent ulceration warrants histology.")) }),
    q("q05", "medication", "useful", t("Letzte Lokaltherapie?", "Son lokal tedavi?", "Last topical?"),
      t("Tube von meiner Frauenärztin.", "Kadın hekiminin verdiği tüp.", "Tube from gynaecologist."), "positive", t("Gynäkologische Vorverordnung", "Kadın hekiminin verdiği tüp.", "Tube from gynaecologist."), { med: "m01" }),
    q("q06", "application", "useful", t("Anwendung und Ergebnis?", "Kullanım ve sonuç?", "How used and result?"),
      t("Außen zweimal täglich 3 Wochen dünn, brannte, ohne Effekt beendet.", "Dışa günde iki ince 3 hafta, yaktı, faydasız diye bıraktım.", "Thin external layer twice daily for 3 weeks, stopped for stinging and no benefit."), "positive", t("Extern zweimal täglich dünn 3 Wochen, Abbruch wegen Brennen und fehlender Wirkung", "Dışa günde iki ince 3 hafta, yaktı, faydasız diye bıraktım.", "Thin external layer twice daily for 3 weeks, stopped for stinging and no benefit."), { after: { asked: ["q05"] } }),
    q("q07", "symptoms", "useful", t("Ausfluss oder Geruch?", "Akıntı veya koku?", "Discharge or odour?"),
      t("Kein veränderter Ausfluss, kein Geruch.", "Akıntı değişmedi, koku yok.", "No change or odour."), "negative", t("Kein auffälliger Fluor oder Geruch", "Akıntı değişmedi, koku yok.", "No change or odour.")),
    q("q08", "reproductive", "useful", t("Letzte Periode?", "Son adet?", "Last period?"),
      t("Vor 7 Jahren.", "7 yıl önce.", "7 years ago."), "positive", t("Menopause vor 7 Jahren", "7 yıl önce.", "7 years ago.")),
    q("q09", "environment", "useful", t("Intimhygiene?", "Genital temizlik?", "Genital hygiene?"),
      t("Parfümierte Feuchttücher nach dem WC.", "Tuvaletten sonra kokulu mendil.", "Fragranced wipes after toileting."), "positive", t("Parfümierte Feuchttücher", "Tuvaletten sonra kokulu mendil.", "Fragranced wipes after toileting.")),
    q("q10", "expectations", "useful", t("Sorge bei Behandlung?", "Tedavi kaygısı?", "Treatment worry?"),
      t("Ich fürchte dünnere Haut durch Kortison.", "Kortizonun deriyi inceltmesinden korkuyorum.", "Afraid steroids will thin the skin."), "positive", t("Sorge vor kortisonbedingter Hautverdünnung", "Kortizonun deriyi inceltmesinden korkuyorum.", "Afraid steroids will thin the skin.")),
    q("q11", "psychosocial", "useful", t("Was bedeutet das für Ihre Partnerschaft?", "İlişkinizi nasıl etkiliyor?", "Impact on intimacy?"),
      t("Ich vermeide Nähe aus Angst vor neuen Rissen.", "Yeniden çatlar korkusuyla yakınlıktan kaçınıyorum.", "I avoid intimacy for fear of splitting again."), "positive", t("Vermeidung von Intimität aus Angst vor Fissuren", "Yeniden çatlar korkusuyla yakınlıktan kaçınıyorum.", "I avoid intimacy for fear of splitting again."), { after: { asked: ["q02"] } })
  ],
  meds: [
    med("m01", t("Clotrimazol", "Klotrimazol", "Clotrimazole"), "interpretation", "", [["ingredient", t("Clotrimazol", "Klotrimazol", "Clotrimazole")], ["form", t("1 % Creme", "%1 krem", "1% cream")], ["use", t("Außen zweimal täglich 3 Wochen dünn, brannte, ohne Effekt beendet.", "Dışa günde iki ince 3 hafta, yaktı, faydasız diye bıraktım.", "Thin external layer twice daily for 3 weeks, stopped for stinging and no benefit."), "q06"]])
  ],
  exam: [
    e("e01", "useful", t("Vulva nach Zustimmung", "Onamla vulva", "Vulva with consent"), [
      ["primary", "positive", t("Porzellanweiße glänzende Plaques beidseits interlabial bis perianal, punktförmige Purpura.", "İki taraflı interlabialden perianale porselen beyazı parlak plaklar, noktasal purpura.", "Bilateral porcelain-white shiny interlabial to perianal plaques, pinpoint purpura.")]
    ]),
    e("e02", "key", t("Architektur und Palpation", "Anatomi ve palpasyon", "Architecture and palpation"), [
      ["shape", "positive", t("Kleine Labien teilweise resorbiert, hintere Kommissur mit 4 mm Fissur, keine Induration.", "Küçük dudaklar kısmen silinmiş, arka komissürde 4 mm çatlak, sertlik yok.", "Partial loss of labia minora, 4 mm posterior fissure, no induration.")]
    ], { why: explain(t("Architekturverlust getrennt von Aktivität erfassen.", "Anatomi kaybını aktiviteden ayrı kaydedin.", "Record structural loss separately from activity.")) }),
    e("e03", "useful", t("Mund und Vaginaleingang", "Ağız ve vajina girişi", "Mouth and introitus"), [
      ["mucosa", "negative", t("Keine vaginalen Erosionen oder oralen Netzzeichnungen.", "Vajinal erozyon ve oral ağsı çizgi yok.", "No vaginal erosions or oral reticulation.")]
    ])
  ],
  tests: [
    i("i01", "now", t("Nativpräparat", "Direkt inceleme", "Wet mount"), "negative", t("Keine Hefen oder Pseudohyphen.", "Maya ve psödohif yok.", "No yeast or pseudohyphae."),
      "alternative", explain(t("Keine Grundlage für weiteres empirisches Azol.", "Yeni ampirik azol gerekçesi yok.", "Little basis for another empirical azole."))),
    i("i02", "none", t("Gewebeprobe", "Doku örneği", "Tissue sample"), "unavailable", t("Noch keine Stanze.", "Henüz punch yok.", "No biopsy yet."),
      "conditional", explain(t("Bei unklarem Bild unbehandelte weiße Stelle wählen, verdächtigen Fokus separat biopsieren.", "Belirsizlikte tedavisiz beyaz alandan, şüpheli odaktan ayrıca biyopsi alın.", "If unclear sample an untreated white area, biopsy suspicious focus separately.")))
  ],
  steps: [
    d("d01", "differential", 1, [1, 1], t("Wahrscheinlichste Diagnose?", "En olası tanı?", "Most likely diagnosis?"), [
      a("a01", "supported", t("Vulvärer Lichen sclerosus", "Vulvar liken skleroz", "Vulvar lichen sclerosus"),
        explain(t("Weiße Plaques, Purpura und Verlust der kleinen Labien.", "Beyaz plak, purpura ve küçük dudak kaybı.", "White plaques, purpura and loss of labial architecture."))),
      a("a02", "incomplete", t("Erosiver Lichen planus", "Eroziv liken planus", "Erosive lichen planus"),
        explain(t("Keine dominierenden Schleimhauterosionen.", "Baskın mukozal erozyon yok.", "Mucosal erosions do not dominate."))),
      a("a03", "conditional", t("Menopausale Atrophie", "Menopozal atrofi", "Menopausal atrophy"),
        explain(t("Kann mitwirken, perianale Plaques atypisch.", "Katkısı olabilir, perianal plak atipik.", "May coexist, perianal plaques atypical.")))
    ]),
    d("d02", "management", 1, [1, 1], t("Initialbehandlung?", "Başlangıç tedavisi?", "Induction?"), [
      a("a01", "supported", t("Clobetasol-Salbe mit Anwendungsschulung", "Klobetazol pomad ve uygulama eğitimi", "Clobetasol ointment with application guidance"),
        explain(t("Entzündung behandeln, weitere Vernarbung begrenzen.", "İnflamasyonu tedavi edip skarı sınırlayın.", "Suppress inflammation to limit further scarring."))),
      a("a02", "alternative", t("Mometason nach Präparateprüfung", "Ürünü doğrulayıp mometazon", "Mometasone after product check"),
        explain(t("S3 nennt auch Mometasonfuroat 0,1 %, konkrete Fachinformation beachten.", "S3 ayrıca %0,1 mometazon furoat belirtir, ürün bilgisine bakın.", "S3 also lists mometasone furoate 0.1%, verify specific label."))),
      a("a03", 'incomplete', t("Salbe nach Juckreiz dosieren, bei Bedarf nachverordnen", "Kaşıntıya göre pomad kullanıp gerektikçe reçeteyi yenile", "Use ointment for itching with repeat prescriptions"),
        explain(t("Symptome allein erfassen neue Herde nicht. Neue Verhärtungen gezielt abklären.", "Yalnız kaşıntıya göre izlem yeni odakları gözden kaçırabilir. Yeni sertlikleri ayrıca değerlendir.", "Symptom-led refills can miss new lesions. Investigate new induration.")))
    ]),
    d("d03", "counselling", 1, [1, 1], t("Einweisung?", "Uygulama eğitimi?", "Technique?"), [
      a("a01", "supported", t("Auftragstellen im Spiegel zeigen", "Aynayla alanları göster", "Demonstrate sites with a mirror"),
        explain(t("Nicht intravaginal, Feuchttücher weglassen, rückfettende Pflege.", "Vajina içine değil, mendili bırakın, yağlı bakım.", "External use only, remove wipes and add emollient."))),
      a("a02", "incomplete", t("Nur schmerzhafte Fissur betupfen", "Yalnız ağrılı çatlağa sür", "Dab painful fissure alone"),
        explain(t("Aktive Nachbarareale bleiben unbehandelt.", "Komşu aktif alanlar tedavisiz kalır.", "Adjacent inflammation untreated.")))
    ]),
    d("d04", "followup", 1, [1, 1], t("Nach Induktion?", "İndüksiyon sonrası?", "After induction?"), [
      a("a01", "supported", t("Aktivität und Anatomie kontrollieren", "Aktivite ve anatomiyi değerlendir", "Review activity and anatomy"),
        explain(t("Nach 3 Monaten Menge, Zielareal und Erhaltung prüfen, langfristige Kontrollen vereinbaren.", "3 ayda miktar, alan ve idameyi değerlendirin, uzun dönem izleyin.", "Review amount, sites and maintenance at 3 months, arrange long-term surveillance."))),
      a("a02", 'unsafe', t("Nur bei erneutem Juckreiz vorstellen", "Yalnız kaşıntı tekrarlarsa kontrol", "Return only if itching recurs"),
        explain(t('Symptomfreiheit schließt fokale Läsionen nicht aus. Ohne feste Kontrollen kann ein Karzinom lange unbemerkt bleiben.', 'Yakınma olmaması odak lezyonu dışlamaz. Düzenli kontrol olmazsa bir karsinom uzun süre fark edilmeyebilir.', 'Freedom from symptoms does not rule out focal lesions. Without fixed reviews a carcinoma can go unnoticed for a long time.'))),
      a("a03", "alternative", t("Kontrolltermin plus Selbstinspektion", "Kontrol ve kendi kendine muayene", "Scheduled review plus self-inspection"),
        explain(t("Neue umschriebene Veränderungen zwischen Terminen früh melden.", "Kontrol arası yeni sınırlı değişiklikleri erken bildirin.", "Report new focal changes between visits promptly.")))
    ]),
    d("d05", "followup", 2, [1, 1], t("Wie reagieren Sie auf diesen Verlauf?", "Bu seyirde ne yaparsınız?", "How would you act on this course?"), [
      a("a01", "supported", t("Erhaltung anpassen", "İdameyi ayarla", "Tailor maintenance"),
        nextCare[0], { adjust: [adj(complication, "incomplete", nextCare[2]), adj(omission, "incomplete", nextCare[1])] }),
      a("a02", "incomplete", t("Kartieren und Technik prüfen", "Haritala ve tekniği kontrol et", "Map and check technique"),
        nextCare[0], { adjust: [adj(complication, "incomplete", nextCare[2]), adj(omission, "supported", nextCare[1])] }),
      a("a03", "incomplete", t("Dringend Fokus biopsieren", "Odağı acilen biyopsile", "Urgent focal biopsy"),
        nextCare[0], { adjust: [adj(complication, "supported", nextCare[2]), adj(omission, "incomplete", nextCare[1])] })
    ])
  ],
  followup: { delayDays: 90, when: t("Kontrolle nach 90 Tagen", "90 gün sonra kontrol", "Review after 90 days"), scenes: [
    scene("s01", complication, t("Trotz weniger Juckreiz jetzt eine blutende Stelle.", "Kaşıntı azaldı ama yeni bir kanama odağı var.", "Itching eased but a new spot bleeds."), [
      ["neutral", t("7 mm harte blutende Papel.", "7 mm sert kanayan papül.", "7 mm firm bleeding papule.")]
    ]),
    scene("s02", omission, t("Architektur initial nicht kartiert.", "Başta anatomi kaydedilmedi.", "No baseline map."), [
      ["neutral", t("Noch 2 Fissuren, Klitorisvorhaut verklebt.", "2 çatlak sürüyor, klitoral başlık yapışık.", "2 persistent fissures, hood adhesions.")]
    ]),
    scene("s03", null, t("Sitzen schmerzfrei.", "Oturmak ağrısız.", "Sitting comfortably."), [
      ["neutral", t("Fissur zu, keine Purpura, Labien unverändert.", "Çatlak kapandı, purpura yok, dudaklar aynı.", "Fissure healed, no purpura, labia unchanged.")]
    ])
  ] },
  report: {
    objective: t("Vernarbung früh erkennen", "Skarı erken tanı", "Recognise early scarring"),
    second: t("Nicht intravaginal, Feuchttücher weglassen, rückfettende Pflege.", "Vajina içine değil, mendili bırakın, yağlı bakım.", "External use only, remove wipes and add emollient."),
    takeaway: explain(t("Nicht jede weiße Restfläche bedeutet Aktivität.", "Her beyaz kalıntı aktif değildir.", "Residual pallor need not mean activity.")),
    summary: explain(combine(t("Sekretärin, 58", "Sekreter, kadın, 58", "Female secretary, 58"), t("Vulväres Brennen", "Vulvada yanma", "Vulvar burning"), t("Vulvärer Lichen sclerosus", "Vulvar liken skleroz", "Vulvar lichen sclerosus"))),
    diagnosis: explain(combine(t("Vulvärer Lichen sclerosus", "Vulvar liken skleroz", "Vulvar lichen sclerosus"), t("Weiße Plaques, Purpura und Verlust der kleinen Labien.", "Beyaz plak, purpura ve küçük dudak kaybı.", "White plaques, purpura and loss of labial architecture."))),
    exam: explain(t("Weiße Plaques, Purpura und Verlust der kleinen Labien.", "Beyaz plak, purpura ve küçük dudak kaybı.", "White plaques, purpura and loss of labial architecture.")),
    medication: explain(t("S3-Option hier Clobetasolpropionat 0,05 % Salbe einmal täglich bis 3 Monate, flächenabhängig eine halbe bis ganze Fingerspitzeneinheit äußerlich.", "Burada S3 seçeneği %0,05 klobetazol propiyonat pomad günde bir, 3 aya dek, alana göre yarım ila bir parmak ucu birimi dıştan.", "S3 option here clobetasol propionate 0.05% ointment daily up to 3 months, half to one fingertip unit externally by extent.")),
    differentials: [
      ddx(t("Erosiver Lichen planus", "Eroziv liken planus", "Erosive lichen planus"), explain(t("Keine dominierenden Schleimhauterosionen.", "Baskın mukozal erozyon yok.", "Mucosal erosions do not dominate."))),
      ddx(t("Menopausale Atrophie", "Menopozal atrofi", "Menopausal atrophy"), explain(t("Kann mitwirken, perianale Plaques atypisch.", "Katkısı olabilir, perianal plak atipik.", "May coexist, perianal plaques atypical.")))
    ],
    safety: [explain(t("Präparatezulassung und Infekt vorab prüfen. Neue Verhärtung sofort vorstellen.", "Ürün ruhsatı ve enfeksiyonu kontrol edin. Yeni sertlikte hemen başvurun.", "Check product licence and infection first. Prompt review of new induration."))],
    detail: [explain(t("Entzündung behandeln, weitere Vernarbung begrenzen.", "İnflamasyonu tedavi edip skarı sınırlayın.", "Suppress inflammation to limit further scarring."))],
    followup: explain(t("Nach 3 Monaten Menge, Zielareal und Erhaltung prüfen, langfristige Kontrollen vereinbaren.", "3 ayda miktar, alan ve idameyi değerlendirin, uzun dönem izleyin.", "Review amount, sites and maintenance at 3 months, arrange long-term surveillance.")),
    changes: nextCare[2],
    reconsider: nextCare[1]
  },
  gaps: [t("Konkretes Präparat, Off-label-Aufklärung und Erhaltung?", "Ürün, endikasyon dışı onam ve idame?", "Product, off-label discussion and maintenance?")]
})
