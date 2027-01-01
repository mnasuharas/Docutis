import { a, adj, d, ddx, e, i, med, q, scene, st, t, visit } from './format.mjs'

const sources = "id: II–III, recommendations 3–4, recurrent abscess 1–4"
const explain = ({ de, tr, en }) => st('interpretation', sources, de, tr, en)
const combine = (...rows) => Object.fromEntries(['de', 'tr', 'en'].map(lang => [lang, rows.map(row => row[lang]).join(' · ')]))

// First matching condition governs both the return scene and its decision.
const complication = { picked: ['d02.a03'] }
const omission = {"not": {"tested": ["i01"]}}
const nextCare = [
    explain(t("Bei MSSA lokal empfohlene gezielte Option wählen.", "MSSA için yerel hedefli seçeneği belirleyin.", "Choose directed local regimen for MSSA.")),
    explain(t("Resthöhle oder unvollständige Drainage prüfen.", "Kalan boşluk ve yetersiz drenajı değerlendirin.", "Assess residual cavity or incomplete drainage.")),
    explain(t("Sepsisabklärung, Drainage und systemische Antibiotika dringend.", "Sepsis incelemesi, drenaj ve sistemik antibiyotik acil.", "Urgent sepsis assessment, drainage and systemic antibiotics."))
  ]

export default visit({
  id: "sim-944", skill: "safety", level: "resident",
  patient: { who: t("Dachdecker, 33", "Çatı ustası, erkek, 33", "Male roofer, 33"), visit: t("Schmerzhafter Oberschenkelknoten", "Ağrılı uyluk nodülü", "Painful thigh lump") },
  opening: t("Schon der vierte. Gestern konnte ich den Gurt nicht mehr anlegen. Reicht wieder Salbe?", "Bu dördüncü. Dün kemeri takamadım. Yine merhem yeter mi?", "My fourth. Yesterday I couldn't fasten my harness. Will ointment do again?"),
  history: [
    q("q01", "onset", "useful", t("Aktueller Verlauf?", "Bu sefer nasıl?", "Current episode?"),
      t("In 3 Tagen aus einem Haarpickel gewachsen.", "3 günde kıl dibinden büyüdü.", "Grew from a hair bump over 3 days."), "positive", t("Binnen 3 Tagen aus Haarpustel entstanden", "3 günde kıl dibinden büyüdü.", "Grew from a hair bump over 3 days.")),
    q("q02", "previous", "key", t("Frühere Orte?", "Önceki yerler?", "Previous sites?"),
      t("Unterarm, Bauch und anderer Schenkel binnen 6 Monaten.", "6 ayda önkol, karın ve diğer uyluk.", "Forearm, abdomen and opposite thigh in 6 months."), "positive", t("Vorher Unterarm, Bauch und Gegenseite binnen 6 Monaten", "6 ayda önkol, karın ve diğer uyluk.", "Forearm, abdomen and opposite thigh in 6 months."), { why: explain(t("Wechselnde Orte sprechen gegen einzelnen Fremdkörper.", "Farklı yerler tek yabancı cismi zayıflatır.", "Changing sites argue against a single foreign body.")) }),
    q("q03", "previous", "useful", t("Kulturen damals?", "O zaman kültür?", "Previous cultures?"),
      t("Nie, alle gingen selbst auf.", "Hiç yok, kendileri açıldı.", "None, all drained themselves."), "positive", t("Spontandrainagen ohne Kultur", "Hiç yok, kendileri açıldı.", "None, all drained themselves."), { after: { asked: ["q02"] } }),
    q("q04", "symptoms", "safety", t("Fieber oder Schüttelfrost?", "Ateş veya titreme?", "Fever or rigors?"),
      t("Nein, nur Druckschmerz.", "Hayır sadece basınç ağrısı.", "No, just pressure pain."), "negative", t("Druckschmerz ohne Fieber oder Schüttelfrost", "Hayır sadece basınç ağrısı.", "No, just pressure pain."), { why: explain(t("Systemzeichen verändern Dringlichkeit und Antibiotikaindikation.", "Sistemik bulgu aciliyeti ve antibiyotik kararını değiştirir.", "Systemic features affect urgency and antibiotic choice.")) }),
    q("q05", "contacts", "useful", t("Ähnliches zu Hause?", "Evde benzeri?", "Similar household lesions?"),
      t("Mein Sohn hatte letzte Woche einen Eiterknoten.", "Oğlumda geçen hafta irinli nodül vardı.", "My son had a pus-filled lump last week."), "positive", t("Sohn mit eitrigem Knoten in Vorwoche", "Oğlumda geçen hafta irinli nodül vardı.", "My son had a pus-filled lump last week.")),
    q("q06", "environment", "useful", t("Gemeinsame Gegenstände?", "Ortak eşya?", "Shared items?"),
      t("Manchmal dasselbe Badetuch.", "Bazen aynı havlu.", "Sometimes the same towel."), "positive", t("Teilweise gemeinsames Handtuch", "Bazen aynı havlu.", "Sometimes the same towel."), { after: { asked: ["q05"] } }),
    q("q07", "occupation", "useful", t("Scheuert der Gurt?", "Kemer sürtüyor mu?", "Harness friction?"),
      t("Direkt über der Stelle.", "Tam oraya sürtüyor.", "Right over the spot."), "positive", t("Gurtreibung über Herd", "Tam oraya sürtüyor.", "Right over the spot.")),
    q("q08", "comorbid", "useful", t("Zucker oder Immunsuppression?", "Diyabet veya immün baskı?", "Diabetes or immunosuppression?"),
      t("Weder noch, als Kind keine Infekte gehäuft.", "İkisi de yok, çocuklukta sık enfeksiyon yok.", "Neither, no childhood infection pattern."), "negative", t("Kein Diabetes, keine Immunsuppression oder Infekthäufung im Kindesalter", "İkisi de yok, çocuklukta sık enfeksiyon yok.", "Neither, no childhood infection pattern.")),
    q("q09", "medication", "useful", t("Welche Salbe?", "Hangi merhem?", "Which ointment?"),
      t("Die dunkle Zugsalbe aus der Apotheke.", "Eczaneden koyu renkli merhem.", "Dark drawing ointment from pharmacy."), "positive", t("Zugsalbe aus Apotheke", "Eczaneden koyu renkli merhem.", "Dark drawing ointment from pharmacy."), { med: "m01" }),
    q("q10", "application", "useful", t("Seit wann benutzt?", "Ne zamandır sürdünüz?", "How used?"),
      t("2 Nächte unter Pflaster, größer geworden, heute entfernt.", "2 gece bant altında, büyüyünce bugün çıkardım.", "Covered for 2 nights, removed today as it grew."), "positive", t("2 Nächte okklusiv, heute wegen Größenzunahme entfernt", "2 gece bant altında, büyüyünce bugün çıkardım.", "Covered for 2 nights, removed today as it grew."), { after: { asked: ["q09"] } }),
    q("q11", "symptoms", "useful", t("Ist die Stelle heute aufgegangen?", "Bugün açıldı mı?", "Has it opened today?"),
      t("Vorhin ein Tropfen, der Druck ist weiter da.", "Az önce bir damla çıktı, basınç sürüyor.", "One drop earlier, pressure persists."), "positive", t("Minimale spontane Entleerung bei anhaltendem Druck", "Az önce bir damla çıktı, basınç sürüyor.", "One drop earlier, pressure persists."), { after: { asked: ["q04"] } })
  ],
  meds: [
    med("m01", t("Ammoniumbituminosulfonat", "Amonyum bitüminosülfonat", "Ammonium bituminosulfonate"), "interpretation", "", [["ingredient", t("Ammoniumbituminosulfonat", "Amonyum bitüminosülfonat", "Ammonium bituminosulfonate")], ["form", t("20 % Salbe", "%20 pomad", "20% ointment")], ["use", t("2 Nächte unter Pflaster, größer geworden, heute entfernt.", "2 gece bant altında, büyüyünce bugün çıkardım.", "Covered for 2 nights, removed today as it grew."), "q10"]])
  ],
  exam: [
    e("e01", "useful", t("Oberschenkel", "Uyluk", "Thigh"), [
      ["palpation", "positive", t("Rechts lateral 3 cm heißer roter Knoten mit zentraler Fluktuation und Haarpustel.", "Sağ dışta 3 cm sıcak kırmızı nodül, ortada fluktuasyon ve kıl püstülü.", "Right lateral 3 cm hot red nodule with central fluctuation and follicular pustule.")]
    ]),
    e("e02", "useful", t("Achseln und Leisten", "Koltuk altı ve kasık", "Axilla and groin"), [
      ["distribution", "negative", t("Keine Tunnel, Doppelkomedonen oder Brückennarben.", "Tünel, çift komedon veya köprü skarı yok.", "No tunnels, double comedones or bridging scars.")]
    ]),
    e("e03", "useful", t("Vitalparameter", "Vital bulgular", "Vital signs"), [
      ["vitals", "positive", t("36,8 °C, Puls 78, Atmung 14/min, kein roter Streifen.", "36,8 °C, nabız 78, solunum 14/dk, kırmızı çizgi yok.", "36.8 °C, pulse 78, respirations 14/min, no red streak.")]
    ])
  ],
  tests: [
    i("i01", "later", t("Tiefes Sekret aus spontan offener Pustel", "Kendiliğinden açılan püstülden derin örnek", "Deep pus from spontaneously opened pustule"), "positive", t("Staphylococcus aureus, methicillinsensibel.", "Metisiline duyarlı Staphylococcus aureus.", "Meticillin-sensitive Staphylococcus aureus."),
      "supported", explain(t("Tiefe Probe vor Antibiotikum zur gezielten Rezidivtherapie.", "Nükste hedefli tedavi için antibiyotik öncesi derin örnek.", "Take deep sample before antibiotics to guide recurrent disease therapy."))),
    i("i02", "none", t("Blutkulturen", "Kan kültürü", "Blood cultures"), "unavailable", t("Kein Blut versandt.", "Kan gönderilmedi.", "No blood sent."),
      "unnecessary", explain(t("Bei systemischer Verschlechterung neu prüfen.", "Sistemik kötüleşmede düşünün.", "Reconsider if systemically unwell.")))
  ],
  steps: [
    d("d01", "differential", 1, [1, 1], t("Prozess und Stadium?", "Süreç ve evre?", "Process and stage?"), [
      a("a01", "supported", t("Rezidivfurunkel mit Abszess", "Apseli tekrarlayan fronkül", "Recurrent boil with abscess"),
        explain(t("Haarbezug plus fluktuierende Eiterhöhle.", "Kıl odağı ve fluktuan irin boşluğu.", "Follicular origin with fluctuant collection."))),
      a("a02", "incomplete", t("Frühe oberflächliche Follikulitis", "Erken yüzeyel folikülit", "Early superficial folliculitis"),
        explain(t("Tiefe Fluktuation spricht gegen reine Pustel.", "Derin fluktuasyon yüzeyel püstüle uymaz.", "Deep fluctuation exceeds a surface pustule."))),
      a("a03", "conditional", t("Hidradenitis suppurativa", "Hidradenitis süpürativa", "Hidradenitis suppurativa"),
        explain(t("Faltenschwerpunkt fehlt, bei typischen Rezidiven erneut prüfen.", "Kıvrım baskın değil, tipik nükste tekrar inceleyin.", "No fold predominance, revisit if typical recurrences."))),
      a("a04", "conditional", t("Entzündete Epidermoidzyste", "İnflame epidermoid kist", "Inflamed epidermoid cyst"),
        explain(t("Ein vorbestehender Knoten mit Porus würde dafür sprechen.", "Önceden olan poruslu nodül desteklerdi.", "A pre-existing nodule with punctum would favour a cyst.")))
    ]),
    d("d02", "management", 1, [1, 1], t("Heute vor Ort?", "Bugün burada?", "Today on site?"), [
      a("a01", "supported", t("Abszess drainieren und tiefe Kultur anlegen", "Drene et, derin kültür al", "Drain abscess, send deep culture"),
        explain(t("Fluktuation erfordert zeitnahe Entlastung unter sterilen Bedingungen.", "Fluktuasyon steril şartlarda hızlı drenaj gerektirir.", "Fluctuation warrants prompt sterile drainage."))),
      a("a02", "alternative", t("Heute chirurgische Drainage vermitteln", "Bugün cerrahi drenaja yönlendir", "Arrange surgical drainage today"),
        explain(t("Gleichwertig bei fehlender Praxisausstattung.", "Donanım eksikse eşdeğer.", "Equivalent if equipment unavailable."))),
      a("a03", "unsafe", t("Nur Zugsalbe bis nächste Woche", "Gelecek haftaya kadar merhem", "Ointment alone until next week"),
        explain(t("Verschleppung einer drainierbaren Ansammlung.", "Drene edilebilir birikimi geciktirir.", "Delays source control.")))
    ]),
    d("d03", "counselling", 1, [1, 1], t("Haushalt?", "Ev önlemi?", "Household advice?"), [
      a("a01", "supported", t("Wunde abdecken, eigene Tücher", "Yarayı kapat, ayrı havlu", "Cover wound, separate towels"),
        explain(t("Sekretkontakt vermeiden und Hände reinigen.", "İrin temasını önleyip elleri yıkayın.", "Avoid pus exposure and clean hands."))),
      a("a02", 'unnecessary', t("Alle prophylaktisch oral behandeln", "Herkese koruyucu oral tedavi", "Preventive oral drugs for all"),
        explain(t("Ohne individuelle Indikation unnötig.", "Bireysel endikasyon olmadan gereksiz.", "No routine indication for everyone.")))
    ]),
    d("d04", "followup", 1, [1, 1], t("Antibiotika nach Drainage?", "Drenaj sonrası antibiyotik?", "Antibiotics after drainage?"), [
      a("a01", "supported", t("Bei Rezidiv gezielt abwägen", "Nükste hedefli tedaviyi değerlendir", "Consider targeted course for relapse"),
        explain(t("IDSA bei Rezidiv 5 bis 10 Tage nach Isolat, schwache Evidenz. Systemzeichen erfordern rasche Therapie.", "IDSA nükste etkene göre 5 ila 10 gün, kanıt zayıf. Sistemik bulguda hızla tedavi.", "IDSA suggests 5 to 10 days guided by isolate for recurrence, weak evidence. Act promptly for systemic signs."))),
      a("a02", "incomplete", t("Nur Nasenabstrich entscheiden lassen", "Yalnız burun sürüntüsüyle karar ver", "Base decision on nasal swab alone"),
        explain(t("Infektionsherd und Allgemeinzustand entscheidend.", "Odak ve genel durum belirleyici.", "Lesion and systemic state guide care.")))
    ]),
    d("d05", "followup", 2, [1, 1], t("Wie reagieren Sie auf diesen Verlauf?", "Bu seyirde ne yaparsınız?", "How would you act on this course?"), [
      a("a01", "supported", t("Antibiogramm und Hygiene prüfen", "Antibiyogram ve hijyeni incele", "Review susceptibility and hygiene"),
        nextCare[0], { adjust: [adj(complication, "incomplete", nextCare[2]), adj(omission, "incomplete", nextCare[1])] }),
      a("a02", "incomplete", t("Erneut inspizieren und beproben", "Tekrar incele ve örnekle", "Inspect and sample again"),
        nextCare[0], { adjust: [adj(complication, "incomplete", nextCare[2]), adj(omission, "supported", nextCare[1])] }),
      a("a03", "incomplete", t("Sofort Klinikeinweisung", "Hemen hastaneye sevk", "Immediate hospital transfer"),
        nextCare[0], { adjust: [adj(complication, "supported", nextCare[2]), adj(omission, "incomplete", nextCare[1])] })
    ])
  ],
  followup: { delayDays: 2, when: t("Kontrolle nach 48 Stunden", "48 saat sonra kontrol", "Review after 48 hours"), scenes: [
    scene("s01", complication, t("Entlastung verzögert, Schüttelfrost.", "Drenaj gecikti, titreme başladı.", "Delayed drainage, rigors."), [
      ["neutral", t("39 °C, Puls 118, Rötung 12 cm.", "39 °C, nabız 118, eritem 12 cm.", "39 °C, pulse 118, erythema 12 cm.")]
    ]),
    scene("s02", omission, t("Kein Material eingesandt.", "Materyal gönderilmemiş.", "No sample submitted."), [
      ["neutral", t("Restsekret und 1 cm Randsaum.", "Akıntı ve 1 cm eritem.", "Residual pus and 1 cm rim.")]
    ]),
    scene("s03", null, t("Verbandwechsel problemlos.", "Pansuman rahat.", "Dressing changed easily."), [
      ["neutral", t("Wundgrund sauber, Schmerz 2/10.", "Yara temiz, ağrı 2/10.", "Clean base, pain 2/10.")]
    ])
  ] },
  report: {
    objective: t("Drainagebedarf erkennen", "Drenaj ihtiyacını tanı", "Identify drainage need"),
    second: t("Sekretkontakt vermeiden und Hände reinigen.", "İrin temasını önleyip elleri yıkayın.", "Avoid pus exposure and clean hands."),
    takeaway: explain(t("Die Follikelpustel kann über einer tiefen Höhle liegen.", "Folikül püstülü derin boşluğu örtebilir.", "A follicular pustule may overlie a deep cavity.")),
    summary: explain(combine(t("Dachdecker, 33", "Çatı ustası, erkek, 33", "Male roofer, 33"), t("Schmerzhafter Oberschenkelknoten", "Ağrılı uyluk nodülü", "Painful thigh lump"), t("Rezidivfurunkel mit Abszess", "Apseli tekrarlayan fronkül", "Recurrent boil with abscess"))),
    diagnosis: explain(combine(t("Rezidivfurunkel mit Abszess", "Apseli tekrarlayan fronkül", "Recurrent boil with abscess"), t("Haarbezug plus fluktuierende Eiterhöhle.", "Kıl odağı ve fluktuan irin boşluğu.", "Follicular origin with fluctuant collection."))),
    exam: explain(t("Haarbezug plus fluktuierende Eiterhöhle.", "Kıl odağı ve fluktuan irin boşluğu.", "Follicular origin with fluctuant collection.")),
    medication: st('interpretation', 'id: III, recurrent abscess 4 | fimup: 4.1, 4.2', 'Eine Dekolonisation ist nach einem Abszess keine Routine und keine Pflicht. Bei wiederkehrendem S. aureus kann sie nach Drainage und Hygieneprüfung im Einzelfall erwogen werden. Das Schema vorher vor Ort klären.', 'Apseden sonra dekolonizasyon rutin de zorunlu da değildir. Yineleyen S. aureus varsa drenaj ve hijyen değerlendirmesinden sonra kişiye göre düşünülebilir. Şema önceden yerel olarak netleştirilir.', 'Decolonisation after an abscess is neither routine nor mandatory. With recurrent S. aureus it can be considered case by case after drainage and hygiene review. Settle the regimen locally beforehand.'),
    differentials: [
      ddx(t("Frühe oberflächliche Follikulitis", "Erken yüzeyel folikülit", "Early superficial folliculitis"), explain(t("Tiefe Fluktuation spricht gegen reine Pustel.", "Derin fluktuasyon yüzeyel püstüle uymaz.", "Deep fluctuation exceeds a surface pustule."))),
      ddx(t("Hidradenitis suppurativa", "Hidradenitis süpürativa", "Hidradenitis suppurativa"), explain(t("Faltenschwerpunkt fehlt, bei typischen Rezidiven erneut prüfen.", "Kıvrım baskın değil, tipik nükste tekrar inceleyin.", "No fold predominance, revisit if typical recurrences."))),
      ddx(t("Entzündete Epidermoidzyste", "İnflame epidermoid kist", "Inflamed epidermoid cyst"), explain(t("Ein vorbestehender Knoten mit Porus würde dafür sprechen.", "Önceden olan poruslu nodül desteklerdi.", "A pre-existing nodule with punctum would favour a cyst.")))
    ],
    safety: [
      st('conditional', 'msd: Nachsorge', 'Wundkontrolle nach 48 Stunden. Das MSD Manual nennt 24 bis 48 Stunden, bei kleinen Furunkeln auch weniger engmaschig. Es ist ein Nachschlagewerk, keine Leitlinie mit verbindlicher Frist.', 'Yara kontrolü 48 saat sonra yapılır. MSD Manual 24 ila 48 saat der, küçük fronküllerde daha seyrek izlem de yeterli olabilir. Bu bir başvuru kaynağıdır, bağlayıcı süre koyan bir kılavuz değildir.', 'Wound check after 48 hours. The MSD Manual names 24 to 48 hours, with less close checks for small boils. It is a reference work, not a guideline with a binding interval.'),
      st('interpretation', 'msd: Nachsorge | id: II–III, recommendations 3–4', 'Bei Fieber, zunehmenden Schmerzen, sich ausbreitender Rötung oder schlechterem Allgemeinzustand nicht 48 Stunden warten, sondern sofort wiederkommen.', 'Ateş, artan ağrı, yayılan kızarıklık veya genel durumda bozulma olursa 48 saat beklenmez, hemen başvurulur.', 'With fever, increasing pain, spreading redness or a worse general condition do not wait 48 hours, come back at once.')
    ],
    detail: [
      explain(t("Fluktuation erfordert zeitnahe Entlastung unter sterilen Bedingungen.", "Fluktuasyon steril şartlarda hızlı drenaj gerektirir.", "Fluctuation warrants prompt sterile drainage.")),
      st('guideline', 'id: III, recurrent abscess 4', 'IDSA 2014, USA: schwache Empfehlung, niedrige Evidenz. Erwogen werden 5 Tage Mupirocin in die Nase, zweimal täglich, dazu tägliche Chlorhexidinwaschung und tägliches Reinigen von Handtüchern, Bettwäsche und Kleidung.', 'IDSA 2014, ABD: zayıf öneri, düşük kanıt düzeyi. 5 gün boyunca burun içine günde iki kez mupirosin, her gün klorheksidinle yıkanma ve havlu, çarşaf ile giysilerin her gün temizlenmesi düşünülebilir.', 'IDSA 2014, USA: weak recommendation, low evidence. To be considered are 5 days of mupirocin in the nose, twice daily, with daily chlorhexidine washes and daily cleaning of towels, sheets and clothes.'),
      st('guideline', 'fimup: 4.1, 4.2', 'Deutsche Fachinformation zu Mupirocin Nasensalbe: zugelassen, um Staphylokokken aus der Nasenschleimhaut zu entfernen. 2- bis 3-mal täglich über 5 bis 7 Tage, danach mikrobiologische Kontrolle. Ob bei Furunkeln dekolonisiert werden soll, sagt sie nicht.', 'Mupirosin burun merheminin Alman ürün bilgisi: burun mukozasındaki stafilokokları gidermek için ruhsatlıdır. 5 ila 7 gün, günde 2 ila 3 kez, ardından mikrobiyolojik kontrol. Fronkülde dekolonizasyon yapılıp yapılmayacağını söylemez.', 'German product information for mupirocin nasal ointment: licensed to remove staphylococci from the nasal lining. 2 to 3 times daily for 5 to 7 days, then a microbiological check. It does not say whether to decolonise for boils.'),
      st('interpretation', 'dek: Methods and Discussion', 'MSSA und MRSA beschreiben, ob Methicillin wirkt. PVL ist ein Toxin, kommt bei beiden vor und braucht eine eigene PCR. Hier wurde PVL nicht untersucht. Die Berliner Erfahrungen mit PVL gelten deshalb nicht ohne Weiteres für diesen Patienten.', 'MSSA ve MRSA metisilinin etkili olup olmadığını anlatır. PVL ise bir toksindir, ikisinde de bulunabilir ve ayrı bir PCR gerektirir. Burada PVL bakılmadı. Bu yüzden Berlin’deki PVL deneyimi bu hastaya doğrudan uygulanamaz.', 'MSSA and MRSA describe whether methicillin works. PVL is a toxin, occurs in both and needs its own PCR. PVL was not tested here. The Berlin experience with PVL therefore does not simply apply to this patient.')
    ],
    followup: explain(t("IDSA bei Rezidiv 5 bis 10 Tage nach Isolat, schwache Evidenz. Systemzeichen erfordern rasche Therapie.", "IDSA nükste etkene göre 5 ila 10 gün, kanıt zayıf. Sistemik bulguda hızla tedavi.", "IDSA suggests 5 to 10 days guided by isolate for recurrence, weak evidence. Act promptly for systemic signs.")),
    changes: nextCare[2],
    reconsider: nextCare[1]
  },
  gaps: [t('Aktuelles deutsches Antibiotika- und Sanierungsschema prüfen. Eine deutsche Leitlinie dazu konnte nicht gelesen werden.', 'Güncel Alman antibiyotik ve dekolonizasyon şemasını doğrulayın. Bu konuda bir Alman kılavuzu okunamadı.', 'Verify current German antimicrobial and decolonisation policy. No German guideline on this could be read.'),
    t('Für die Wundkontrolle nach 48 Stunden wurde keine Leitlinie gefunden, nur ein klinisches Nachschlagewerk.', '48 saat sonraki yara kontrolü için kılavuz bulunamadı, yalnız klinik bir başvuru kaynağı var.', 'No guideline was found for the wound check after 48 hours, only a clinical reference work.')]
})
