import { a, adj, d, ddx, e, i, q, scene, st, t, visit } from './format.mjs'

const sources = "fidoxy: §§4.4–4.5 pp. 3–4 | photo: Features, management and prevention"
const explain = ({ de, tr, en }) => st('interpretation', sources, de, tr, en)
const combine = (...rows) => Object.fromEntries(['de', 'tr', 'en'].map(lang => [lang, rows.map(row => row[lang]).join(' · ')]))

// First matching condition governs both the return scene and its decision.
const complication = { picked: ['d02.a03', 'd03.a02'] }
const omission = {"not": {"tested": ["i01"]}}
const nextCare = [
    explain(t("Alternative ohne erneute Provokation wählen.", "Tekrar provokasyonsuz alternatif seçin.", "Choose alternative without rechallenge.")),
    explain(t("Wiederholung durch Arzneipass verhindern.", "İlaç kartıyla tekrarı önleyin.", "Document culprit to prevent recurrence.")),
    explain(t("Verbrennungsausmaß und Kreislauf beurteilen.", "Yanık alanı ve dolaşımı değerlendirin.", "Assess burn extent and circulation."))
  ]

export default visit({
  id: "sim-947", skill: "safety", level: "resident",
  patient: { who: t("Dachdecker, 26", "Çatı ustası, erkek, 26", "Male roofer, 26"), visit: t("Brennende Arme", "Kollarda yanma", "Burning arms") },
  opening: t("So rot war ich noch nie nach einer Schicht. Unter der Uhr ist alles weiß geblieben.", "Bir vardiyada hiç böyle kızarmadım. Saatimin altı bembeyaz kaldı.", "I've never gone this red after one shift. It's white under my watch."),
  history: [
    q("q01", "onset", "key", t("Zeitlicher Verlauf?", "Zamanlama?", "Timeline?"),
      t("Schon nach 2 Stunden auf dem Dach brannte es.", "Çatıda 2 saat sonra yanmaya başladı.", "Burning within 2 hours on the roof."), "positive", t("Brennen nach 2 Stunden Dacharbeit", "Çatıda 2 saat sonra yanmaya başladı.", "Burning within 2 hours on the roof."), { why: explain(t("Kurze Latenz spricht für direkte Lichtreaktion.", "Kısa süre doğrudan ışık reaksiyonuna uyar.", "Short latency supports direct light injury.")) }),
    q("q02", "medication", "key", t("Was ist neu?", "Yeni ne var?", "Anything new?"),
      t("Seit 6 Tagen Tabletten gegen Rückenakne. Die Apotheke kann nachsehen.", "6 gündür sırt aknesine hap alıyorum. Eczane bakabilir.", "Back acne tablets for 6 days. Pharmacy can check."), "positive", t("Seit 6 Tagen orale Aknetherapie, Apothekenabgleich möglich", "6 gündür sırt aknesine hap alıyorum. Eczane bakabilir.", "Back acne tablets for 6 days. Pharmacy can check."), { why: explain(t("Wirkstoff vor nächster Dosis klären.", "Sonraki dozdan önce etkeni öğrenin.", "Identify drug before next dose.")) }),
    q("q03", "adherence", "useful", t("Wie eingenommen?", "Nasıl aldınız?", "Actual dosing?"),
      t("Jeden Morgen eine mit Wasser, heute auch.", "Her sabah suyla bir tane, bugün de.", "One every morning with water including today."), "positive", t("Eine Tablette morgens durchgehend bis heute", "Her sabah suyla bir tane, bugün de.", "One every morning with water including today."), { after: { asked: ["q02"] } }),
    q("q04", "previous", "useful", t("Effekt am Rücken?", "Sırtta etkisi?", "Back response?"),
      t("Noch kaum Änderung.", "Henüz pek fark yok.", "Little change yet."), "positive", t("Bisher kaum Aknebesserung", "Henüz pek fark yok.", "Little change yet."), { after: { asked: ["q02"] } }),
    q("q05", "environment", "useful", t("Lichtschutz?", "Güneş koruması?", "Sun protection?"),
      t("Kurzarm, nur Nase eingecremt.", "Kısa kollu, sadece burnuma sürdüm.", "Short sleeves, sunscreen only on nose."), "positive", t("Kurze Ärmel, Lichtschutz nur nasal", "Kısa kollu, sadece burnuma sürdüm.", "Short sleeves, sunscreen only on nose.")),
    q("q06", "occupation", "useful", t("Sonstiger Kontakt?", "Başka temas?", "Other exposure?"),
      t("Nur Dachziegel, keine Pflanzen oder Teer.", "Sadece kiremit, bitki ve katran yok.", "Only tiles, no plants or tar."), "positive", t("Kein Pflanzen- oder Teerkontakt", "Sadece kiremit, bitki ve katran yok.", "Only tiles, no plants or tar.")),
    q("q07", "symptoms", "safety", t("Blasen, Mund- oder Augenschmerz?", "Bül, ağız veya göz ağrısı?", "Blisters, mouth or eye pain?"),
      t("Keine Blasen, Augen und Mund normal.", "Bül yok, göz ve ağız normal.", "No blisters, eyes and mouth normal."), "negative", t("Keine Blasen, Mund- oder Augenbeschwerden", "Bül yok, göz ve ağız normal.", "No blisters, eyes and mouth normal."), { why: explain(t("Schleimhauterosionen ändern die Dringlichkeit.", "Mukozal erozyon aciliyeti değiştirir.", "Mucosal erosions change urgency.")) }),
    q("q08", "symptoms", "useful", t("Fieber oder Schwindel?", "Ateş veya baş dönmesi?", "Fever or dizziness?"),
      t("Nein, trinke normal.", "Hayır, su içebiliyorum.", "No, drinking normally."), "negative", t("Kein Fieber oder Schwindel, Trinken möglich", "Hayır, su içebiliyorum.", "No, drinking normally.")),
    q("q09", "medication", "useful", t("Weitere Aknemittel oral?", "Başka oral akne ilacı?", "Other oral acne drugs?"),
      t("Keine Vitamin-A-Kapseln oder anderen Tabletten.", "A vitamini kapsülü veya başka hap yok.", "No vitamin A capsules or other tablets."), "negative", t("Keine zusätzlichen oralen Präparate", "A vitamini kapsülü veya başka hap yok.", "No vitamin A capsules or other tablets.")),
    q("q10", "expectations", "useful", t("Nächste Schicht?", "Sonraki vardiya?", "Next shift?"),
      t("Morgen wieder draußen, Lager wäre möglich.", "Yarın dışarıdayım, depo da olabilir.", "Outside tomorrow, warehouse possible."), "positive", t("Innenarbeit alternativ möglich", "Yarın dışarıdayım, depo da olabilir.", "Outside tomorrow, warehouse possible.")),
    q("q11", "medication", "useful", t("Ist die Packung erreichbar?", "Kutuya ulaşabiliyor musunuz?", "Can you get the box?"),
      t("Im Bauwagen, mein Kollege kann ein Foto senden.", "Şantiyede, arkadaşım fotoğraf gönderebilir.", "In the site cabin, a colleague can send a photo."), "positive", t("Zusätzlich Packungsfoto über Kollegen möglich", "Şantiyede, arkadaşım fotoğraf gönderebilir.", "In the site cabin, a colleague can send a photo."), { after: { asked: ["q02"] } })
  ],
  meds: [],
  exam: [
    e("e01", "useful", t("Kleidungslinien", "Giysi sınırları", "Clothing lines"), [
      ["distribution", "positive", t("Beidseits scharf rote leicht ödematöse Unterarmstreckseiten, helle Uhrenkante, Nacken rot.", "İki önkol dışta keskin kırmızı hafif ödemli, saat izi açık, ense kırmızı.", "Sharply red mildly swollen extensor forearms, pale watch outline, red nape.")]
    ]),
    e("e02", "useful", t("Blasen und Ablösung", "Bül ve ayrışma", "Blisters and detachment"), [
      ["surface", "negative", t("Intakte gespannte Oberfläche, kein Ablösen.", "Gergin sağlam yüzey, ayrışma yok.", "Tense intact surface without detachment.")]
    ]),
    e("e03", "useful", t("Mund und Augen", "Ağız ve göz", "Mouth and eyes"), [
      ["mucosa", "negative", t("Keine Erosionen oder Konjunktivitis.", "Erozyon veya konjonktivit yok.", "No erosions or conjunctivitis.")]
    ])
  ],
  tests: [
    i("i01", "now", t("Apothekenabgleich mit Einwilligung", "Onamla eczane doğrulaması", "Pharmacy check with consent"), "positive", t("Doxycyclin 100 mg Tabletten, einmal täglich für Akne verordnet.", "Akne için doksisiklin 100 mg tablet günde bir yazılmış.", "Doxycycline 100 mg tablets prescribed once daily for acne."),
      "supported", explain(t("Bekannter Photosensibilisator mit passendem Beginn.", "Zamanlaması uyan bilinen ışık duyarlılaştırıcı.", "Known photosensitiser with compatible timing."))),
    i("i02", "none", t("Photopatchtest akut", "Akut fotoyama", "Acute photopatch"), "unavailable", t("Keine Provokation.", "Provokasyon yapılmadı.", "No challenge done."),
      "unnecessary", explain(t("Eher bei verzögertem ekzematösem Bild erwägen.", "Gecikmiş ekzematöz tabloda düşünün.", "Consider for delayed eczematous disease.")))
  ],
  steps: [
    d("d01", "differential", 1, [1, 1], t("Mechanismus?", "Mekanizma?", "Mechanism?"), [
      a("a01", "supported", t("Arzneiphototoxizität", "İlaç fototoksisitesi", "Drug phototoxicity"),
        explain(t("Plötzliches Brennen mit Aussparung unter der Uhr nach neuer Medikation.", "Yeni ilaç sonrası saat altını koruyan ani yanma.", "Abrupt burning sparing watch area after new drug."))),
      a("a02", "conditional", t("Gewöhnlicher Sonnenbrand", "Sıradan güneş yanığı", "Ordinary sunburn"),
        explain(t("UV-Dosis relevant, ungewohnte Stärke spricht für Verstärkung.", "UV önemli, alışılmadık şiddet artışı düşündürür.", "UV matters but unusual severity suggests amplification."))),
      a("a03", "incomplete", t("Photoallergisches Ekzem", "Fotoalerjik egzama", "Photoallergic eczema"),
        explain(t("Eher verzögert juckend als rasch schmerzhaft.", "Daha çok gecikmiş kaşıntı beklenir.", "Usually delayed itch rather than rapid pain."))),
      a("a04", "conditional", t("Phytophotodermatitis", "Fitofotodermatit", "Phytophotodermatitis"),
        explain(t("Keine streifigen Spritzer oder Pflanzenexposition erinnert.", "Bitki teması veya çizgisel sıçrama yok.", "No splash streaks or recalled plant exposure.")))
    ]),
    d("d02", "management", 1, [1, 1], t("Vor nächster Aknetablette?", "Sonraki akne dozu öncesi?", "Before next acne dose?"), [
      a("a01", "supported", t("Verdächtiges Mittel pausieren, UV meiden", "Şüpheli ilaca ara ver, UV’den kaçın", "Hold suspect drug, avoid UV"),
        explain(t("Bei Akne hier Doxycyclin beenden und Verordner informieren.", "Bu akne olgusunda doksisiklini kesip hekimi bilgilendirin.", "Stop doxycycline here for acne and notify prescriber."))),
      a("a02", "alternative", t("Heute Verordner vor weiterer Gabe kontaktieren", "Yeni doz öncesi bugün reçeteleyenle görüş", "Contact prescriber today before further dosing"),
        explain(t("Bis zur Klärung keine erneute Einnahme oder Sonne.", "Netleşene kadar tekrar doz ve güneş yok.", "No further doses or sun pending review."))),
      a("a03", "unsafe", t("Weiter unter direkter Mittagssonne arbeiten", "Öğle güneşinde çalışmaya devam et", "Continue work in direct midday sun"),
        explain(t("Weitere Exposition kann Blasen provozieren.", "Ek maruziyet bül yapabilir.", "More exposure may provoke blisters.")))
    ]),
    d("d03", "counselling", 1, [1, 1], t("Arbeit morgen?", "Yarın iş?", "Work tomorrow?"), [
      a("a01", "supported", t("Innendienst mit UV-Schutz planen", "İç mekân ve UV koruması", "Indoor work with UV protection"),
        explain(t("Kleidung und hoher UVA- und UVB-Schutz.", "Giysi ve güçlü UVA ve UVB koruması.", "Clothing and high UVA and UVB protection."))),
      a("a02", "incomplete", t("Nur Einnahme auf abends legen", "Sadece dozu akşama al", "Move dose to evening alone"),
        explain(t("Beseitigt Photosensibilität nicht sicher.", "Duyarlılığı güvenle kaldırmaz.", "Cannot reliably remove photosensitivity.")))
    ]),
    d("d04", "followup", 1, [1, 1], t("Bei großflächigen Blasen?", "Yaygın bülde?", "Extensive blisters?"), [
      a("a01", "supported", t("Sofort in die Notaufnahme", "Hemen acile göndermek", "Straight to the emergency department"),
        explain(t("Schleimhäute und Allgemeinzustand sofort erneut prüfen.", "Mukoza ve genel duruma hemen tekrar bakın.", "Reassess mucosa and systemic state immediately."))),
      a("a02", "unsafe", t("Bis zum regulären Termin kühlen", "Normal randevuya dek soğut", "Cool until routine appointment"),
        explain(t("Verzögert Versorgung schwerer Hautschäden.", "Ağır hasar tedavisini geciktirir.", "Delays care for severe injury.")))
    ]),
    d("d05", "followup", 2, [1, 1], t("Wie reagieren Sie auf diesen Verlauf?", "Bu seyirde ne yaparsınız?", "How would you act on this course?"), [
      a("a01", "supported", t("Pflege und Akneplan", "Bakım ve akne planı", "Skin care and acne plan"),
        nextCare[0], { adjust: [adj(complication, "incomplete", nextCare[2]), adj(omission, "incomplete", nextCare[1])] }),
      a("a02", "incomplete", t("Packung vor Neustart prüfen", "Başlamadan kutuyu doğrula", "Verify pack before restart"),
        nextCare[0], { adjust: [adj(complication, "incomplete", nextCare[2]), adj(omission, "supported", nextCare[1])] }),
      a("a03", "incomplete", t("Akutversorgung veranlassen", "Acil bakım sağla", "Arrange emergency care"),
        nextCare[0], { adjust: [adj(complication, "supported", nextCare[2]), adj(omission, "incomplete", nextCare[1])] })
    ])
  ],
  followup: { delayDays: 5, when: t("Kontrolle nach 5 Tagen", "5 gün sonra kontrol", "Review after 5 days"), scenes: [
    scene("s01", complication, t("Bei der nächsten Außenschicht erneut Sonne abbekommen.", "Sonraki açık hava vardiyasında tekrar güneşe maruz kalmış.", "Sun exposure recurred on the next outdoor shift."), [
      ["neutral", t("Ausgedehnte Blasen, Schwindel.", "Yaygın bül, baş dönmesi.", "Extensive blisters, dizziness.")]
    ]),
    scene("s02", omission, t("Wirkstoff blieb ungeprüft, zweite Packung besorgt.", "Etken doğrulanmadı, ikinci kutuyu almış.", "Drug unchecked, second pack collected."), [
      ["neutral", t("Arme noch druckempfindlich.", "Kollar hâlâ hassas.", "Arms still tender.")]
    ]),
    scene("s03", null, t("Im Lager geblieben.", "Depoda çalışmış.", "Stayed indoors."), [
      ["neutral", t("Feine Abschuppung, Schmerz 1/10.", "İnce soyulma, ağrı 1/10.", "Fine peeling, pain 1/10.")]
    ])
  ] },
  report: {
    objective: t("Lichtmuster und Arznei verknüpfen", "Işık dağılımını ilaçla ilişkilendir", "Link light pattern to medication"),
    second: t("Kleidung und hoher UVA- und UVB-Schutz.", "Giysi ve güçlü UVA ve UVB koruması.", "Clothing and high UVA and UVB protection."),
    takeaway: explain(t("Die helle Uhrensilhouette kartiert die Exposition.", "Açık saat izi maruziyeti gösterir.", "The pale watch outline maps exposure.")),
    summary: explain(combine(t("Dachdecker, 26", "Çatı ustası, erkek, 26", "Male roofer, 26"), t("Brennende Arme", "Kollarda yanma", "Burning arms"), t("Arzneiphototoxizität", "İlaç fototoksisitesi", "Drug phototoxicity"))),
    diagnosis: explain(combine(t("Arzneiphototoxizität", "İlaç fototoksisitesi", "Drug phototoxicity"), t("Plötzliches Brennen mit Aussparung unter der Uhr nach neuer Medikation.", "Yeni ilaç sonrası saat altını koruyan ani yanma.", "Abrupt burning sparing watch area after new drug."))),
    exam: explain(t("Plötzliches Brennen mit Aussparung unter der Uhr nach neuer Medikation.", "Yeni ilaç sonrası saat altını koruyan ani yanma.", "Abrupt burning sparing watch area after new drug.")),
    medication: explain(t("Doxycyclin absetzen, kühle feuchte Umschläge und reizfreie Pflege bei intakter Haut. Auch Nägel kontrollieren.", "Doksisiklin kesilir, sağlam deriye serin nemli kompres ve sade bakım. Tırnakları da inceleyin.", "Stop doxycycline, cool wet compresses and bland care on intact skin. Check nails too.")),
    differentials: [
      ddx(t("Gewöhnlicher Sonnenbrand", "Sıradan güneş yanığı", "Ordinary sunburn"), explain(t("UV-Dosis relevant, ungewohnte Stärke spricht für Verstärkung.", "UV önemli, alışılmadık şiddet artışı düşündürür.", "UV matters but unusual severity suggests amplification."))),
      ddx(t("Photoallergisches Ekzem", "Fotoalerjik egzama", "Photoallergic eczema"), explain(t("Eher verzögert juckend als rasch schmerzhaft.", "Daha çok gecikmiş kaşıntı beklenir.", "Usually delayed itch rather than rapid pain."))),
      ddx(t("Phytophotodermatitis", "Fitofotodermatit", "Phytophotodermatitis"), explain(t("Keine streifigen Spritzer oder Pflanzenexposition erinnert.", "Bitki teması veya çizgisel sıçrama yok.", "No splash streaks or recalled plant exposure.")))
    ],
    safety: [explain(t("Doxycyclin nicht mit systemischem Isotretinoin kombinieren.", "Doksisiklin sistemik izotretinoinle birleştirilmez.", "Avoid combining doxycycline and systemic isotretinoin."))],
    detail: [explain(t("Bei Akne hier Doxycyclin beenden und Verordner informieren.", "Bu akne olgusunda doksisiklini kesip hekimi bilgilendirin.", "Stop doxycycline here for acne and notify prescriber."))],
    followup: explain(t("Schleimhäute und Allgemeinzustand sofort erneut prüfen.", "Mukoza ve genel duruma hemen tekrar bakın.", "Reassess mucosa and systemic state immediately.")),
    changes: nextCare[2],
    reconsider: nextCare[1]
  },
  gaps: [t("Zeitpunkt der UV-exponierten Arbeitsrückkehr?", "Güneşli işe dönüş zamanı?", "When to resume outdoor work?")]
})
