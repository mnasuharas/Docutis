import { a, adj, d, ddx, e, i, med, q, scene, st, t, visit } from './format.mjs'

const sources = "pp: Clinical features and diagnosis | psl: pp. 22–23, 174–176 | ha: pp. 7–8, 15–17, 42 | mo: 4.1–4.4"
const explain = ({ de, tr, en }) => st('interpretation', sources, de, tr, en)
const combine = (...rows) => Object.fromEntries(['de', 'tr', 'en'].map(lang => [lang, rows.map(row => row[lang]).join(' · ')]))

// First matching condition governs both the return scene and its decision.
const complication = { picked: ['d02.a03'] }
const omission = {"not": {"tested": ["i01"]}}
const nextCare = [
    explain(t("Funktionsgewinn erlaubt Reduktion.", "İşlev kazanımı azaltmaya izin verir.", "Function permits step-down.")),
    explain(t("Koexistierende Tinea vor Eskalation prüfen.", "Basamak artırmadan eşlik eden tineayı araştırın.", "Check concomitant tinea before escalation.")),
    explain(t("Mazeration erfordert Wechsel der Lokalpflege.", "Maserasyonda bakım değişmeli.", "Maceration requires different local care."))
  ]

export default visit({
  id: "sim-927", skill: "morphology", level: "resident",
  patient: { who: t("Schlosser, 54", "Çilingir, erkek, 54", "Male locksmith, 54"), visit: t("Risse an Händen und Füßen", "El ve ayakta çatlak", "Cracked palms and soles") },
  opening: t("Der Schlüssel dreht sich kaum noch in meiner Hand. Und jeder Schritt zieht.", "Anahtarı çeviremiyorum, her adımda derim geriliyor.", "I can barely turn a key. Every step pulls."),
  history: [
    q("q01", "onset", "useful", t("Beginn wo?", "Nerede başladı?", "Where first?"),
      t("Beide Fersen vor 8 Monaten.", "8 ay önce iki topukta.", "Both heels 8 months ago."), "positive", t("Beginn beidseits plantar vor 8 Monaten", "8 ay önce iki topukta.", "Both heels 8 months ago.")),
    q("q02", "symptoms", "useful", t("Schmerzen?", "Ağrı?", "Pain?"),
      t("Beim Greifen 8/10, kaum Jucken.", "Kavramada 8/10, kaşıntı az.", "8/10 on gripping, little itch."), "positive", t("Greifschmerz 8/10, kaum Pruritus", "Kavramada 8/10, kaşıntı az.", "8/10 on gripping, little itch.")),
    q("q03", "occupation", "useful", t("Feuchtarbeit?", "Islak iş?", "Wet work?"),
      t("Meist trocken, selten Schneidöl.", "Genelde kuru, nadiren kesme yağı.", "Mostly dry, rarely cutting oil."), "positive", t("Wenig Nässe, selten Schneidöl", "Genelde kuru, nadiren kesme yağı.", "Mostly dry, rarely cutting oil.")),
    q("q04", "environment", "useful", t("Im Urlaub?", "Tatilde?", "On holiday?"),
      t("Auch nach 3 Wochen unverändert.", "3 hafta sonra da aynı.", "Unchanged even after 3 weeks."), "positive", t("3 Wochen Urlaub ohne Effekt", "3 hafta sonra da aynı.", "Unchanged even after 3 weeks."), { after: { asked: ["q03"] } }),
    q("q05", "medication", "useful", t("Welche Pflege?", "Hangi bakım?", "Skin care?"),
      t("Tube vom Fußpfleger.", "Ayak bakımından aldığım tüp.", "A tube from my podiatrist."), "positive", t("Pflege vom Fußpfleger", "Ayak bakımından aldığım tüp.", "A tube from my podiatrist."), { med: "m01" }),
    q("q06", "application", "useful", t("Wie lange und wo?", "Ne kadar, nereye?", "How long and where?"),
      t("Abends 9 Tage dünn auf Fersen, brannte in Rissen, abgesetzt.", "9 gece topuklara ince sürdüm, çatlakları yaktığı için bıraktım.", "Thinly on heels for 9 nights, stopped as cracks stung."), "positive", t("9 Tage abends dünn plantar, Abbruch wegen Brennen in Fissuren", "9 gece topuklara ince sürdüm, çatlakları yaktığı için bıraktım.", "Thinly on heels for 9 nights, stopped as cracks stung."), { after: { asked: ["q05"] } }),
    q("q07", "family", "useful", t("Ähnliche Haut in der Familie?", "Ailede benzeri?", "Similar family history?"),
      t("Vater hatte dicke Schuppen am Ellenbogen.", "Babamın dirsekleri kalın kepekliydi.", "Dad had thick elbow scales."), "positive", t("Väterlich Schuppung an Ellenbogen", "Babamın dirsekleri kalın kepekliydi.", "Dad had thick elbow scales.")),
    q("q08", "symptoms", "key", t("Weitere Stellen?", "Başka bölge?", "Other sites?"),
      t("Hinter den Ohren schuppt es.", "Kulak arkam kepekli.", "Scaling behind ears."), "positive", t("Retroaurikuläre Schuppung", "Kulak arkam kepekli.", "Scaling behind ears."), { why: explain(t("Weitere Plaques helfen bei isoliert wirkendem Handbefund.", "Ek plaklar eldeki görünümü açıklayabilir.", "Other plaques can clarify apparent hand-only disease.")) }),
    q("q09", "comorbid", "useful", t("Morgensteife oder dicke Finger?", "Sabah tutukluğu veya şiş parmak?", "Morning stiffness or swollen digits?"),
      t("Nein, nur Hautschmerzen.", "Hayır sadece derim ağrıyor.", "No, just skin pain."), "negative", t("Keine Morgensteife oder Fingerschwellung", "Hayır sadece derim ağrıyor.", "No, just skin pain.")),
    q("q10", "previous", "key", t("Schon Kortison oder Tabletten?", "Kortizon veya hap?", "Steroids or tablets?"),
      t("Bisher nur die Pflege.", "Şimdiye kadar sadece bakım.", "Only the moisturiser."), "negative", t("Bisher nur Pflege", "Şimdiye kadar sadece bakım.", "Only the moisturiser."), { why: explain(t("Keine adäquate antientzündliche Vorbehandlung.", "Yeterli antiinflamatuvar tedavi yok.", "No adequate anti-inflammatory trial.")) }),
    q("q11", "complaint", "useful", t("Welche Tätigkeiten fallen aus?", "Hangi işler aksıyor?", "Which tasks are limited?"),
      t("Ich lasse Kollegen die Schlösser ausbauen und gehe kaum 200 Meter.", "Kilitleri arkadaşlar söküyor, ancak 200 metre yürüyorum.", "Colleagues remove the locks now. I barely manage 200 metres."), "positive", t("Schlossausbau delegiert, Gehstrecke etwa 200 Meter", "Kilitleri arkadaşlar söküyor, ancak 200 metre yürüyorum.", "Colleagues remove the locks now. I barely manage 200 metres."), { after: { asked: ["q02"] } })
  ],
  meds: [
    med("m01", t("Harnstoff", "Üre", "Urea"), "interpretation", "", [["ingredient", t("Harnstoff", "Üre", "Urea")], ["form", t("10 % Creme", "%10 krem", "10% cream")], ["use", t("Abends 9 Tage dünn auf Fersen, brannte in Rissen, abgesetzt.", "9 gece topuklara ince sürdüm, çatlakları yaktığı için bıraktım.", "Thinly on heels for 9 nights, stopped as cracks stung."), "q06"]])
  ],
  exam: [
    e("e01", "key", t("Handflächen und Sohlen", "Avuç ve taban", "Palms and soles"), [
      ["primary", "positive", t("Symmetrische scharf begrenzte rote hyperkeratotische Plaques, 4 tiefe Rhagaden, keine Bläschen.", "Simetrik keskin sınırlı kırmızı hiperkeratotik plaklar, 4 derin ragad, vezikül yok.", "Symmetric sharply defined red hyperkeratotic plaques, 4 deep fissures, no vesicles.")]
    ], { why: explain(t("Fissurenzahl und Griffkraft als Verlaufskriterien.", "Çatlak sayısı ve kavramayla izleyin.", "Follow fissure count and grip.")) }),
    e("e02", "useful", t("Nagelplatten", "Tırnak plakları", "Nail plates"), [
      ["nails", "positive", t("Unregelmäßige Grübchen an 3 Nägeln, Ölfleck rechts am Daumen.", "3 tırnakta düzensiz çukurcuk, sağ başparmakta yağ lekesi.", "Irregular pits on 3 nails, right thumbnail oil spot.")]
    ]),
    e("e03", "useful", t("Streckseiten und Ohren", "Ekstansör yüz ve kulak", "Extensors and ears"), [
      ["distribution", "positive", t("Silbrige 2 cm Plaque links retroaurikulär, Knie frei.", "Sol kulak arkasında gümüşi 2 cm plak, dizler temiz.", "Silvery 2 cm plaque behind left ear, knees clear.")]
    ])
  ],
  tests: [
    i("i01", "now", t("KOH von Hand und Sohle", "El ve tabandan KOH", "Palm and sole KOH"), "negative", t("Beide Randproben ohne Hyphen.", "İki kenar örneğinde hif yok.", "No hyphae in either edge sample."),
      "supported", explain(t("Bei Restverdacht Kultur ergänzen.", "Şüphe sürerse kültür ekleyin.", "Add culture if suspicion persists."))),
    i("i02", "none", t("Epikutantest", "Yama testi", "Patch test"), "unavailable", t("Noch kein Testtermin.", "Henüz randevu yok.", "Not scheduled yet."),
      "conditional", explain(t("Bei arbeitsabhängigen Schüben sinnvoll.", "İşe bağlı ataklarda yararlı.", "Useful for work-related flares.")))
  ],
  steps: [
    d("d01", "differential", 1, [1, 1], t("Was führt?", "Öncelikli tanı?", "Best fit?"), [
      a("a01", "supported", t("Palmoplantare Psoriasis", "Palmoplantar psoriasis", "Palmoplantar psoriasis"),
        explain(t("Scharfe Symmetrie plus Ölfleck und Ohrplaque.", "Simetrik keskin sınır, yağ lekesi ve kulak plağı.", "Sharp symmetry with oil spot and ear plaque."))),
      a("a02", "incomplete", t("Hyperkeratotisches Handekzem", "Hiperkeratotik el egzaması", "Hyperkeratotic hand eczema"),
        explain(t("Rhagaden passen, Ölfleck und Fernplaque weniger.", "Ragad uyar, yağ lekesi ve uzak plak daha az.", "Fits fissures but less consistent with oil spot and ear plaque."))),
      a("a03", "incomplete", t("Tinea manuum et pedum", "Tinea manuum ve pedis", "Tinea manuum and pedis"),
        explain(t("Beidseits gleiche Handflächen und Nagelgrübchen sprechen dagegen.", "Simetri ve tırnak çukurları aleyhte.", "Symmetry and pitting weigh against it.")))
    ]),
    d("d02", "management", 1, [1, 1], t("Initial lokal?", "İlk lokal tedavi?", "Initial local care?"), [
      a("a01", "supported", t("Kurz Mometason plus Fettpflege", "Kısa mometazon ve yağlı bakım", "Brief mometasone and emollient"),
        explain(t("Salbe für trockene Plaques, Fissuren separat schützen.", "Kuru plağa pomad, çatlaklara ayrı koruma.", "Ointment for dry plaques, protect splits separately."))),
      a("a02", "alternative", t("Stärkeres Lokalsteroid unter Kontrolle", "Gözetimle daha güçlü lokal steroid", "Supervised stronger topical steroid"),
        explain(t("Dicke Hornschicht kann höhere Potenz erfordern.", "Kalın boynuzsu tabaka yüksek güç gerektirebilir.", "Thick stratum corneum may require higher potency."))),
      a("a03", "unsafe", t("Mometason dauerhaft unter Folie", "Sürekli folyo altında mometazon", "Continuous occluded mometasone"),
        explain(t("Dauerokklusion erhöht Steroidrisiken.", "Sürekli oklüzyon steroid riskini artırır.", "Continuous occlusion increases steroid toxicity.")))
    ]),
    d("d03", "counselling", 1, [1, 1], t("Schweregrad bestimmen?", "Şiddet ölçümü?", "Severity assessment?"), [
      a("a01", "supported", t("Funktion und DLQI einbeziehen", "İşlev ve DLQI ekle", "Include function and DLQI"),
        explain(t("Handflächen und Sohlen sind Upgrade-Kriterien.", "Avuç ve taban şiddeti yükseltebilir.", "Palm and sole involvement may upgrade severity."))),
      a("a02", "incomplete", t("Nur betroffene Fläche messen", "Yalnız tutulan alanı ölç", "Measure affected area alone"),
        explain(t("Kleine Fläche kann berufsunfähig machen.", "Küçük alan işi engelleyebilir.", "Limited area may preclude work."))),
      a("a03", "alternative", t("Gehstrecke und Arbeitstage dokumentieren", "Yürüme mesafesi ve iş günlerini kaydet", "Track walking distance and work days"),
        explain(t("Konkrete Alltagseinschränkungen ergänzen Flächenmaße.", "Günlük kısıtlılıklar alan ölçümlerini tamamlar.", "Daily limitations complement area measures.")))
    ]),
    d("d04", "followup", 1, [1, 1], t("Bei neuem Wurstfinger?", "Yeni sosis parmakta?", "New sausage digit?"), [
      a("a01", "supported", t("Arthritis zeitnah prüfen", "Artriti erken değerlendir", "Prompt arthritis workup"),
        explain(t("Bei Daktylitis rheumatologisch mitbeurteilen lassen.", "Daktilitte romatolojiye yönlendirin.", "Seek rheumatology review for dactylitis."))),
      a("a02", "incomplete", t("Erst Hornhauttherapie abwarten", "Önce keratoz yanıtını bekle", "Await keratosis response"),
        explain(t("Hautansprechen klärt Gelenke nicht.", "Deri yanıtı eklemleri açıklamaz.", "Skin response cannot assess joints.")))
    ]),
    d("d05", "followup", 2, [1, 1], t("Wie reagieren Sie auf diesen Verlauf?", "Bu seyirde ne yaparsınız?", "How would you act on this course?"), [
      a("a01", "supported", t("Steroid reduzieren, weiter fetten", "Steroidi azalt, bakımı sürdür", "Reduce steroid, continue emollient"),
        nextCare[0], { adjust: [adj(complication, "incomplete", nextCare[2]), adj(omission, "incomplete", nextCare[1])] }),
      a("a02", "incomplete", t("KOH und Kultur nachholen", "KOH ve kültürü tamamla", "Obtain KOH and culture"),
        nextCare[0], { adjust: [adj(complication, "incomplete", nextCare[2]), adj(omission, "supported", nextCare[1])] }),
      a("a03", "incomplete", t("Okklusion stoppen, Infekt prüfen", "Oklüzyonu kes, enfeksiyonu araştır", "Stop wraps, assess infection"),
        nextCare[0], { adjust: [adj(complication, "supported", nextCare[2]), adj(omission, "incomplete", nextCare[1])] })
    ])
  ],
  followup: { delayDays: 14, when: t("Kontrolle nach 14 Tagen", "14 gün sonra kontrol", "Review after 14 days"), scenes: [
    scene("s01", complication, t("Nächtliche Folie, jetzt Nässen.", "Gece folyo sonrası sulanma.", "Oozing after nightly wraps."), [
      ["neutral", t("Weiß mazerierte Fersen, 4 Risse.", "Topuklar beyaz masere, 4 çatlak.", "White macerated heels, 4 cracks.")]
    ]),
    scene("s02", omission, t("Keine Randprobe, links neue Schuppen.", "Örnek yok, solda yeni skuam.", "No scraping, fresh left scale."), [
      ["neutral", t("Asymmetrischer Rand am Fuß.", "Ayakta asimetrik kenar.", "Asymmetric foot margin.")]
    ]),
    scene("s03", null, t("Schlüssel wieder drehbar.", "Anahtarı çevirebiliyor.", "Can turn keys again."), [
      ["neutral", t("1 flache Fissur, Schmerz 2/10.", "1 yüzeyel çatlak, ağrı 2/10.", "1 shallow fissure, pain 2/10.")]
    ])
  ] },
  report: {
    objective: t("Rhagaden differenzieren", "Ragadları ayırt et", "Differentiate fissuring disorders"),
    second: t("Handflächen und Sohlen sind Upgrade-Kriterien.", "Avuç ve taban şiddeti yükseltebilir.", "Palm and sole involvement may upgrade severity."),
    takeaway: explain(t("Nägel und Ohren liefern hier mehr Trennschärfe als die Hyperkeratose.", "Tırnak ve kulak hiperkeratozdan daha ayırt edici.", "Nails and ears discriminate better than thick scale.")),
    summary: explain(combine(t("Schlosser, 54", "Çilingir, erkek, 54", "Male locksmith, 54"), t("Risse an Händen und Füßen", "El ve ayakta çatlak", "Cracked palms and soles"), t("Palmoplantare Psoriasis", "Palmoplantar psoriasis", "Palmoplantar psoriasis"))),
    diagnosis: explain(combine(t("Palmoplantare Psoriasis", "Palmoplantar psoriasis", "Palmoplantar psoriasis"), t("Scharfe Symmetrie plus Ölfleck und Ohrplaque.", "Simetrik keskin sınır, yağ lekesi ve kulak plağı.", "Sharp symmetry with oil spot and ear plaque."))),
    exam: explain(t("Scharfe Symmetrie plus Ölfleck und Ohrplaque.", "Simetrik keskin sınır, yağ lekesi ve kulak plağı.", "Sharp symmetry with oil spot and ear plaque.")),
    medication: explain(t("Mometasonfuroat 1 mg/g Salbe einmal täglich dünn auf intakte Hand- und Fußplaques, hier 14 Tage. Dann bei Griffverlust Systemtherapie prüfen.", "Mometazon furoat 1 mg/g pomadı el ve ayaktaki sağlam yüzeyli plaklara günde bir kez ince sürün, burada 14 gün. Kavrama düzelmezse sistemik tedaviyi değerlendirin.", "Mometasone furoate 1 mg/g ointment thinly once daily on intact palm and sole plaques for 14 days here. Assess systemic treatment if grip remains impaired.")),
    differentials: [
      ddx(t("Hyperkeratotisches Handekzem", "Hiperkeratotik el egzaması", "Hyperkeratotic hand eczema"), explain(t("Rhagaden passen, Ölfleck und Fernplaque weniger.", "Ragad uyar, yağ lekesi ve uzak plak daha az.", "Fits fissures but less consistent with oil spot and ear plaque."))),
      ddx(t("Tinea manuum et pedum", "Tinea manuum ve pedis", "Tinea manuum and pedis"), explain(t("Beidseits gleiche Handflächen und Nagelgrübchen sprechen dagegen.", "Simetri ve tırnak çukurları aleyhte.", "Symmetry and pitting weigh against it.")))
    ],
    safety: [explain(t("Keine Anwendung bei Infektion oder auf Wunden, Atrophie kontrollieren.", "Enfeksiyonda ve yarada kullanmayın, atrofiyi izleyin.", "Avoid infected or wounded skin, monitor atrophy."))],
    detail: [explain(t("Salbe für trockene Plaques, Fissuren separat schützen.", "Kuru plağa pomad, çatlaklara ayrı koruma.", "Ointment for dry plaques, protect splits separately."))],
    followup: explain(t("Bei Daktylitis rheumatologisch mitbeurteilen lassen.", "Daktilitte romatolojiye yönlendirin.", "Seek rheumatology review for dactylitis.")),
    changes: nextCare[2],
    reconsider: nextCare[1]
  },
  gaps: [t("Reicht Klasse III plantar?", "Tabanda sınıf III yeterli mi?", "Is class III sufficient on soles?")]
})
