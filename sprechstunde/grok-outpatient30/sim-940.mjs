import { a, adj, d, ddx, e, i, q, scene, st, t, visit } from './format.mjs'

const sources = "pru: pp. 32, 70"
const explain = ({ de, tr, en }) => st('interpretation', sources, de, tr, en)
const combine = (...rows) => Object.fromEntries(['de', 'tr', 'en'].map(lang => [lang, rows.map(row => row[lang]).join(' · ')]))

// First matching condition governs both the return scene and its decision.
const complication = { picked: ['d02.a03'] }
const omission = {"not": {"tested": ["i01"]}}
const nextCare = [
    explain(t("Teilantwort bei möglichem Mischbild.", "Karma tabloda kısmi yanıt.", "Partial response, possible mixed causes.")),
    explain(t("Anämie suchen statt symptomatisch eskalieren.", "Semptom tedavisini artırmadan anemi araştırın.", "Look for anaemia before escalating symptom relief.")),
    explain(t("Hautschaden prüfen und Ursachenklärung sichern.", "Deri hasarını ve nedeni araştırın.", "Assess injury and ensure investigation."))
  ]

export default visit({
  id: "sim-940", skill: "history", level: "resident",
  patient: { who: t("Rentner, 67", "Emekli, erkek, 67", "Retired man, 67"), visit: t("Nächtliches Kratzen", "Gece kaşıma", "Scratching at night") },
  opening: t("Meine Frau räumt schon die Bürste weg. Ich komme am Rücken sonst nicht dran.", "Eşim fırçayı saklıyor. Yoksa sırtıma yetişemiyorum.", "My wife hides the brush now. I can't reach my back otherwise."),
  history: [
    q("q01", "onset", "useful", t("Dauer und Beginn?", "Süre ve başlangıç?", "When and how?"),
      t("Seit 4 Monaten, zuerst Schienbeine.", "4 aydır, önce kaval kemiklerimde.", "4 months, shins first."), "positive", t("Beginn vor 4 Monaten prätibial", "4 aydır, önce kaval kemiklerimde.", "4 months, shins first.")),
    q("q02", "complaint", "key", t("Vor dem Kratzen sichtbar?", "Kaşımadan önce ne vardı?", "Visible before scratching?"),
      t("Gar nichts außer trockener Haut.", "Sadece kuruluk.", "Nothing except dryness."), "positive", t("Initial nur trockene Haut", "Sadece kuruluk.", "Nothing except dryness."), { why: explain(t("Primär unveränderte Haut erweitert die Ursachensuche.", "Başlangıçta lezyon yoksa araştırma genişler.", "Initially normal skin broadens the workup.")) }),
    q("q03", "symptoms", "useful", t("Stärke abends?", "Akşam şiddeti?", "Evening severity?"),
      t("8/10, zweimal nachts wach.", "8/10, gece iki kez uyanıyorum.", "8/10, awake twice nightly."), "positive", t("Abends 8/10, zweimaliges Erwachen", "8/10, gece iki kez uyanıyorum.", "8/10, awake twice nightly.")),
    q("q04", "environment", "useful", t("Duschgewohnheit?", "Duş alışkanlığı?", "Shower habits?"),
      t("Heiß und lange mit Kernseife.", "Sıcak, uzun, kalıp sabunla.", "Long hot showers with bar soap."), "positive", t("Lange heiße Duschen mit Kernseife", "Sıcak, uzun, kalıp sabunla.", "Long hot showers with bar soap.")),
    q("q05", "contacts", "useful", t("Andere Betroffene?", "Evde başka yakınma?", "Others affected?"),
      t("Frau und Enkel schlafen ruhig.", "Eşim ve torunum rahat uyuyor.", "Wife and grandson sleep well."), "negative", t("Haushalt ohne Beschwerden", "Eşim ve torunum rahat uyuyor.", "Wife and grandson sleep well.")),
    q("q06", "medication", "useful", t("Neue Arznei vor Beginn?", "Öncesinde yeni ilaç?", "New medicine beforehand?"),
      t("Amlodipin unverändert seit 6 Jahren.", "6 yıldır aynı amlodipin.", "Unchanged amlodipine for 6 years."), "positive", t("Amlodipin unverändert seit 6 Jahren", "6 yıldır aynı amlodipin.", "Unchanged amlodipine for 6 years.")),
    q("q07", "previous", "useful", t("Selbsthilfe?", "Ne denediniz?", "Self-care?"),
      t("Mentholspiritus abends eine Woche, brannte, weggelassen.", "Bir hafta akşam mentollü alkol, yakınca bıraktım.", "Menthol spirit nightly for a week, stopped for burning."), "positive", t("Mentholspiritus abends eine Woche, Abbruch wegen Brennen", "Bir hafta akşam mentollü alkol, yakınca bıraktım.", "Menthol spirit nightly for a week, stopped for burning.")),
    q("q08", "comorbid", "safety", t("Gewichtsverlust, Fieber, Nachtschweiß?", "Kilo kaybı, ateş, gece terlemesi?", "Weight loss, fever, night sweats?"),
      t("Keines davon, Gewicht 78 kg.", "Hiçbiri yok, 78 kg.", "None, weight 78 kg."), "negative", t("Keine B-Symptomatik, 78 kg", "Hiçbiri yok, 78 kg.", "None, weight 78 kg."), { why: explain(t("B-Symptome beschleunigen Abklärung.", "B semptomlarında inceleme hızlanır.", "B symptoms accelerate workup.")) }),
    q("q09", "symptoms", "useful", t("Dunkler Urin oder heller Stuhl?", "Koyu idrar veya açık dışkı?", "Dark urine or pale stools?"),
      t("Keine Farbänderung.", "Renk değişmedi.", "No colour changes."), "negative", t("Kein Urin- oder Stuhlfarbwechsel", "Renk değişmedi.", "No colour changes.")),
    q("q10", "psychosocial", "useful", t("Was fehlt im Alltag?", "Günlük hayatta etkisi?", "Daytime impact?"),
      t("Zu müde zum Schach.", "Satranç için çok yorgunum.", "Too tired for chess."), "positive", t("Tagesmüdigkeit mit Freizeitverlust", "Satranç için çok yorgunum.", "Too tired for chess."), { after: { asked: ["q03"] } }),
    q("q11", "previous", "useful", t("Schon eine Schlafhilfe genommen?", "Uyku ilacı aldınız mı?", "Any sleeping tablets?"),
      t("Keine, ich muss nachts sicher zur Toilette kommen.", "Hayır, gece tuvalete güvenle gitmeliyim.", "No, I need to walk safely to the bathroom."), "positive", t("Keine Schlafmittel wegen nächtlicher Mobilität", "Hayır, gece tuvalete güvenle gitmeliyim.", "No, I need to walk safely to the bathroom."), { after: { asked: ["q03"] } })
  ],
  meds: [],
  exam: [
    e("e01", "useful", t("Gesamte Haut", "Tüm deri", "Whole skin"), [
      ["surface", "positive", t("Fein polygonale trockene Schuppen an Unterschenkeln, lineare Kratzspuren am Rücken, keine Primärpapeln.", "Baldırlarda ince çokgen kuru skuam, sırtta çizgisel ekskoriasyon, primer papül yok.", "Fine polygonal dry scale on legs, linear back excoriations, no primary papules.")]
    ]),
    e("e02", "useful", t("Interdigital und Handgelenke", "Parmak arası ve bilek", "Webs and wrists"), [
      ["dermoscopy", "negative", t("Keine Gänge oder Milbenzeichen.", "Tünel veya akar işareti yok.", "No burrows or mite signs.")]
    ]),
    e("e03", "useful", t("Lymphknoten", "Lenf düğümleri", "Lymph nodes"), [
      ["nodes", "negative", t("Zervikal, axillär und inguinal nicht vergrößert.", "Servikal, aksiller, inguinal büyüme yok.", "No cervical, axillary or groin enlargement.")]
    ])
  ],
  tests: [
    i("i01", "later", t("Basislabor inklusive Ferritin", "Ferritin dahil temel tetkikler", "Baseline panel including ferritin"), "positive", t("Hb 10,8 g/dl, MCV 74 fl, Ferritin 7 µg/l, CRP, Nieren-, Leberwerte und TSH normal. Sofort rückgemeldet.", "Hb 10,8 g/dl, MCV 74 fl, ferritin 7 µg/l, CRP, böbrek, karaciğer ve TSH normal. Hemen bildirildi.", "Hb 10.8 g/dl, MCV 74 fl, ferritin 7 µg/l, normal CRP, renal and hepatic tests and TSH. Prompt callback."),
      "supported", explain(t("Eisenmangelanämie zügig abklären, Kausalität für Jucken offen.", "Demir eksikliği anemisini hızla araştırın, kaşıntıyla nedensellik belirsiz.", "Investigate iron deficiency anaemia promptly, causal link to itch uncertain."))),
    i("i02", "none", t("Biopsie einer Kratzspur", "Çizikten biyopsi", "Biopsy excoriation"), "unavailable", t("Kein Primärherd für Histologie.", "Histoloji için primer odak yok.", "No primary target."),
      "unnecessary", explain(t("Bei neuen Blasen Histologie und Immunfluoreszenz prüfen.", "Yeni bülde histoloji ve immünfloresan düşünün.", "Consider histology and immunofluorescence for new bullae.")))
  ],
  steps: [
    d("d01", "differential", 1, [1, 1], t("Ausgangssituation?", "Başlangıç tablosu?", "Initial category?"), [
      a("a01", "supported", t("Pruritus bei Xerosis", "Kserozla kronik kaşıntı", "Chronic itch with xerosis"),
        explain(t("Erst Trockenheit, dann sekundäre Kratzspuren.", "Önce kuruluk sonra ekskoriasyon.", "Dryness preceded secondary scratch marks."))),
      a("a02", "incomplete", t("Skabies im Haushalt", "Ev içi uyuz", "Household scabies"),
        explain(t("Fehlende Gänge und Kontaktfälle schwächen Verdacht.", "Tünel ve temaslı bulgusu yokluğu olasılığı azaltır.", "Absent burrows and contact symptoms lower suspicion."))),
      a("a03", "conditional", t("Präbullöses Pemphigoid", "Prebüllöz pemfigoid", "Prebullous pemphigoid"),
        explain(t("Bei anhaltendem Jucken im Alter mitbedenken.", "Yaşlıda kalıcı kaşıntıda düşünün.", "Reconsider if persistent in older age.")))
    ]),
    d("d02", "management", 1, [1, 1], t("Erster Plan?", "İlk plan?", "First plan?"), [
      a("a01", "supported", t("Rückfettende Pflege und stufenweise Ursachenklärung", "Bariyer bakımı ve aşamalı tetkik", "Emollients and staged investigation of itch"),
        explain(t("Xerosis behandeln, systemische Mitursachen parallel suchen.", "Kserozu tedavi ederken sistemik nedenleri araştırın.", "Treat dryness while seeking systemic contributors."))),
      a("a02", "alternative", t("Rückfettung mit hausärztlichem Labor", "Yağlı bakım ve aile hekiminde tetkik", "Emollients with GP laboratory review"),
        explain(t("Befundverantwortung verbindlich festlegen.", "Sonucu kimin izleyeceğini belirleyin.", "Assign responsibility for results."))),
      a("a03", "unsafe", t("Starkes Steroid als flächige Erhaltungstherapie", "Geniş alanda güçlü steroidle idame", "Maintain potent steroid over extensive areas"),
        explain(t("Kein entzündliches Ziel, hohe Exposition.", "İnflamatuvar hedef yok, maruziyet yüksek.", "High exposure without inflammatory target."))),
      a("a04", "incomplete", t("Breit angelegte Tumorsuche vor Basislabor", "Temel test öncesi geniş tümör taraması", "Broad cancer search before initial labs"),
        explain(t("Zusatzdiagnostik an Befund und Warnzeichen ausrichten.", "İleri incelemeyi bulgu ve uyarılara göre seçin.", "Direct further tests by findings and red flags.")))
    ]),
    d("d03", "counselling", 1, [1, 1], t("Duschberatung?", "Duş önerisi?", "Bathing advice?"), [
      a("a01", "supported", t("Kurz lauwarm, danach eincremen", "Ilık duş ve nemlendirici", "Lukewarm wash, moisturise"),
        explain(t("Heißes Wasser und Seife fördern Austrocknung.", "Sıcak su ve sabun kurutur.", "Heat and soap promote dryness."))),
      a("a02", "incomplete", t("Heiß waschen und abbürsten", "Sıcak yıka ve fırçala", "Hot washing and brushing"),
        explain(t("Verstärkt Exkoriationen.", "Ekskoriasyonu artırır.", "Aggravates excoriations.")))
    ]),
    d("d04", "followup", 1, [1, 1], t("Bei auffälligem Blutbild?", "Hemogram bozuksa?", "Abnormal blood count?"), [
      a("a01", "supported", t("Zeitnah gezielt weiterklären", "Hızla hedefli incele", "Prompt directed workup"),
        explain(t('Eisenmangelanämie mit 67 Jahren heißt Blutungsquelle suchen, vor allem im Magen-Darm-Trakt. Labor nach Eingang bearbeiten, Hautkontrolle in 4 Wochen.', '67 yaşında demir eksikliği anemisi kanama kaynağı aramayı gerektirir, öncelikle mide ve bağırsakta. Sonuç çıkar çıkmaz değerlendirin, cilt kontrolü 4 haftada.', 'Iron deficiency anaemia at 67 means looking for a bleeding source, above all in the gut. Act on results as received, skin review in 4 weeks.'))),
      a("a02", "incomplete", t("Erst Pflegeerfolg abwarten", "Önce bakım yanıtını bekle", "Await skin response first"),
        explain(t("Rückgang schließt Systemursache nicht aus.", "Düzelme sistemik nedeni dışlamaz.", "Relief cannot exclude systemic causes.")))
    ]),
    d("d05", "followup", 2, [1, 1], t("Wie reagieren Sie auf diesen Verlauf?", "Bu seyirde ne yaparsınız?", "How would you act on this course?"), [
      a("a01", "supported", t("Pflege und Abklärung fortsetzen", "Bakım ve incelemeyi sürdür", "Continue care and workup"),
        nextCare[0], { adjust: [adj(complication, "incomplete", nextCare[2]), adj(omission, "incomplete", nextCare[1])] }),
      a("a02", "incomplete", t("Heute Blutbild und Basislabor", "Bugün hemogram ve temel testler", "Blood count and panel today"),
        nextCare[0], { adjust: [adj(complication, "incomplete", nextCare[2]), adj(omission, "supported", nextCare[1])] }),
      a("a03", "incomplete", t("Steroidexposition und Labor prüfen", "Steroid ve tetkikleri incele", "Review steroid exposure and labs"),
        nextCare[0], { adjust: [adj(complication, "supported", nextCare[2]), adj(omission, "incomplete", nextCare[1])] })
    ])
  ],
  followup: { delayDays: 28, when: t("Kontrolle nach 28 Tagen", "28 gün sonra kontrol", "Review after 28 days"), scenes: [
    scene("s01", complication, t("Großflächig Steroid benutzt.", "Geniş alana steroid sürmüş.", "Extensive steroid use."), [
      ["neutral", t("Neue Purpura, NRS 7/10.", "Yeni purpura, NRS 7/10.", "New purpura, NRS 7/10.")]
    ]),
    scene("s02", omission, t("Kein Labor, jetzt müde und blass.", "Tetkik yok, yorgun ve soluk.", "No tests, now pale and tired."), [
      ["neutral", t("NRS 7/10, blasse Konjunktiven.", "NRS 7/10, soluk konjonktiva.", "NRS 7/10, pale conjunctivae.")]
    ]),
    scene("s03", null, t("Hausarzt klärt Blutverlust ab.", "Aile hekimi kan kaybını araştırıyor.", "GP investigating blood loss."), [
      ["neutral", t("Haut glatt, NRS 4/10.", "Cilt düz, NRS 4/10.", "Smooth skin, NRS 4/10.")]
    ])
  ] },
  report: {
    objective: t("Primärbefund rekonstruieren", "Primer bulguyu belirle", "Reconstruct initial findings"),
    second: t("Heißes Wasser und Seife fördern Austrocknung.", "Sıcak su ve sabun kurutur.", "Heat and soap promote dryness."),
    takeaway: explain(t("Kratzspuren beweisen kein Ekzem.", "Ekskoriasyon egzama kanıtı değildir.", "Scratching does not establish eczema.")),
    summary: explain(combine(t("Rentner, 67", "Emekli, erkek, 67", "Retired man, 67"), t("Nächtliches Kratzen", "Gece kaşıma", "Scratching at night"), t("Pruritus bei Xerosis", "Kserozla kronik kaşıntı", "Chronic itch with xerosis"))),
    diagnosis: explain(combine(t("Pruritus bei Xerosis", "Kserozla kronik kaşıntı", "Chronic itch with xerosis"), t("Erst Trockenheit, dann sekundäre Kratzspuren.", "Önce kuruluk sonra ekskoriasyon.", "Dryness preceded secondary scratch marks."))),
    exam: explain(t("Erst Trockenheit, dann sekundäre Kratzspuren.", "Önce kuruluk sonra ekskoriasyon.", "Dryness preceded secondary scratch marks.")),
    medication: explain(t("Hier Harnstoff 5 % Creme morgens und abends auf trockene intakte Haut für 4 Wochen, bei Brennen wirkstofffreie Fettcreme.", "Burada kuru sağlam deriye %5 üre krem sabah akşam 4 hafta, yanarsa sade yağlı krem.", "Here use urea 5% cream morning and evening on intact dry skin for 4 weeks, bland emollient if stinging.")),
    differentials: [
      ddx(t("Skabies im Haushalt", "Ev içi uyuz", "Household scabies"), explain(t("Fehlende Gänge und Kontaktfälle schwächen Verdacht.", "Tünel ve temaslı bulgusu yokluğu olasılığı azaltır.", "Absent burrows and contact symptoms lower suspicion."))),
      ddx(t("Präbullöses Pemphigoid", "Prebüllöz pemfigoid", "Prebullous pemphigoid"), explain(t("Bei anhaltendem Jucken im Alter mitbedenken.", "Yaşlıda kalıcı kaşıntıda düşünün.", "Reconsider if persistent in older age.")))
    ],
    safety: [explain(t("Basisdiagnostik auch BSG, Glukose, LDH, Calcium und Urinstatus.", "Temelde sedimentasyon, glukoz, LDH, kalsiyum ve idrar da bakın.", "Include ESR, glucose, LDH, calcium and urinalysis in baseline workup."))],
    detail: [explain(t("Xerosis behandeln, systemische Mitursachen parallel suchen.", "Kserozu tedavi ederken sistemik nedenleri araştırın.", "Treat dryness while seeking systemic contributors."))],
    followup: explain(t("Labor nach Eingang bearbeiten, Hautkontrolle in 4 Wochen.", "Sonuç çıkar çıkmaz değerlendirin, cilt kontrolü 4 haftada.", "Act on results as received, skin review in 4 weeks.")),
    changes: nextCare[2],
    reconsider: nextCare[1]
  },
  gaps: [t("Wann direkte Immunfluoreszenz ohne Blasen?", "Bül olmadan ne zaman direkt immünfloresan?", "When to obtain direct immunofluorescence without blisters?")]
})
