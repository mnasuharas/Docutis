import { a, adj, d, ddx, e, i, med, q, scene, st, t, visit } from './format.mjs'

const sources = "acr: Exposure, diagnosis and prevention | ha: pp. 7–8, 15–17, 42 | dg: §2.1–2.3 and §202 SGB VII | mo: 4.1–4.4"
const explain = ({ de, tr, en }) => st('interpretation', sources, de, tr, en)
const combine = (...rows) => Object.fromEntries(['de', 'tr', 'en'].map(lang => [lang, rows.map(row => row[lang]).join(' · ')]))

// First matching condition governs both the return scene and its decision.
const complication = { picked: ['d02.a03'] }
const omission = {"not": {"tested": ["i01"]}}
const nextCare = [
    explain(t("Exposition, Spätreaktion und Karenzeffekt passen zusammen.", "Temas, geç reaksiyon ve kaçınma yanıtı uyumlu.", "Exposure, delayed reaction and avoidance response agree.")),
    explain(t("Vor dauerhafter Einschränkung Relevanz klären.", "Kalıcı kısıtlamadan önce ilişkiyi araştırın.", "Establish relevance before lasting restrictions.")),
    explain(t("Rohgelreaktion ist nicht standardisiert auswertbar.", "Ham jel testi standart yorumlanamaz.", "Raw gel reaction cannot be scored reliably."))
  ]

export default visit({
  id: "sim-928", skill: "history", level: "resident",
  patient: { who: t("Angestellte Nageldesignerin, 28", "Maaşlı tırnak uzmanı, kadın, 28", "Employed nail technician, 28, female"), visit: t("Finger und Lider", "Parmak ve kapaklar", "Fingers and eyelids") },
  opening: t("Die Kunden fragen nach meinen Händen. Verliere ich jetzt meine Stelle?", "Müşteriler ellerimi soruyor. İşimi kaybedecek miyim?", "Clients ask about my hands. Will I lose my job?"),
  history: [
    q("q01", "onset", "useful", t("Seit wann?", "Ne zamandır?", "How long?"),
      t("Seit dem Sortimentswechsel vor 4 Monaten.", "4 ay önce ürün değişince başladı.", "Since the range changed 4 months ago."), "positive", t("Beginn nach Produktwechsel vor 4 Monaten", "4 ay önce ürün değişince başladı.", "Since the range changed 4 months ago.")),
    q("q02", "occupation", "key", t("Welcher Arbeitsschritt?", "Hangi işlem?", "Which task?"),
      t("UV-Aufbaugel, laut Datenblatt HEMA.", "UV yapı jeli, bilgi formunda HEMA var.", "UV builder gel, HEMA on the data sheet."), "positive", t("HEMA-haltiges UV-Aufbaugel", "UV yapı jeli, bilgi formunda HEMA var.", "UV builder gel, HEMA on the data sheet."), { why: explain(t("Produktliste mit Testreaktion abgleichen.", "Ürün listesini testle karşılaştırın.", "Match ingredients to test reactions.")) }),
    q("q03", "environment", "key", t("Wie kommt Gel auf die Haut?", "Jel deriye nasıl değiyor?", "How does gel reach skin?"),
      t("Ich wische nasses Gel mit dem Zeigefinger ab.", "Islak jeli işaret parmağımla siliyorum.", "I wipe uncured gel with my index finger."), "positive", t("Feuchtes Gel am Zeigefinger", "Islak jeli işaret parmağımla siliyorum.", "I wipe uncured gel with my index finger."), { after: { asked: ["q02"] }, why: explain(t("Flüssiges Monomer erreicht die Fingerkuppe.", "Sıvı monomer parmak ucuna ulaşıyor.", "Liquid monomer reaches the pulp.")) }),
    q("q04", "occupation", "useful", t("Handschuhe?", "Eldiven?", "Gloves?"),
      t("Zum Feilen, beim Modellieren nicht.", "Törpülerken var, şekillendirirken yok.", "For filing but not sculpting."), "positive", t("Handschuhe nur zum Feilen", "Törpülerken var, şekillendirirken yok.", "For filing but not sculpting."), { after: { asked: ["q03"] } }),
    q("q05", "symptoms", "useful", t("Wann schwellen die Lider?", "Kapaklar ne zaman şişiyor?", "When do lids swell?"),
      t("Am Morgen danach. Ich reibe oft die Augen.", "Ertesi sabah. Gözlerimi sık ovuştururum.", "Next morning. I rub my eyes often."), "positive", t("Lidschwellung am Folgetag, häufiges Augenreiben", "Ertesi sabah. Gözlerimi sık ovuştururum.", "Next morning. I rub my eyes often.")),
    q("q06", "environment", "useful", t("An freien Tagen?", "İzinlerde?", "Time off?"),
      t("Nach 10 Tagen Urlaub fast weg.", "10 gün tatilde neredeyse geçti.", "Almost clear after 10 days off."), "positive", t("Fast beschwerdefrei nach 10 Tagen Karenz", "10 gün tatilde neredeyse geçti.", "Almost clear after 10 days off.")),
    q("q07", "medication", "useful", t("Welche Selbstbehandlung?", "Kendiniz ne kullandınız?", "Self-treatment?"),
      t("Apothekencreme für die Finger.", "Parmaklara eczaneden krem.", "Pharmacy cream for fingers."), "positive", t("Apothekencreme an Fingern", "Parmaklara eczaneden krem.", "Pharmacy cream for fingers."), { med: "m01" }),
    q("q08", "application", "useful", t("Mit welchem Effekt?", "Etkisi?", "Effect?"),
      t("7 Abende dünn, weniger Jucken, nach Kundentermin wieder da. Dann abgesetzt.", "7 akşam ince sürdüm, kaşıntı azaldı, müşteri sonrası dönünce bıraktım.", "Thinly for 7 evenings, less itch, relapsed after a client so I stopped."), "positive", t("7 Abende dünn, weniger Pruritus, nach Reexposition Rezidiv und Abbruch", "7 akşam ince sürdüm, kaşıntı azaldı, müşteri sonrası dönünce bıraktım.", "Thinly for 7 evenings, less itch, relapsed after a client so I stopped."), { after: { asked: ["q07"] } }),
    q("q09", "symptoms", "useful", t("Sehprobleme oder Augenschmerz?", "Görme sorunu veya göz ağrısı?", "Visual change or eye pain?"),
      t("Nur die Haut juckt.", "Yalnız cilt kaşınıyor.", "Only skin itch."), "negative", t("Nur Hautpruritus, keine Augensymptome", "Yalnız cilt kaşınıyor.", "Only skin itch.")),
    q("q10", "reproductive", "useful", t("Schwanger oder stillend?", "Gebelik, emzirme?", "Pregnancy or nursing?"),
      t("Beides nein.", "İkisi de yok.", "Neither."), "negative", t("Keine Schwangerschaft oder Stillzeit", "İkisi de yok.", "Neither.")),
    q("q11", "occupation", "useful", t("Zugang zu Sicherheitsdatenblättern?", "Güvenlik bilgi formları var mı?", "Access to safety sheets?"),
      t("Die Chefin schickt die Listen für Primer und Versiegler.", "Patronum primer ve son kat listesini gönderecek.", "Manager will forward primer and top coat details."), "positive", t("Weitere Produktlisten angefordert", "Patronum primer ve son kat listesini gönderecek.", "Manager will forward primer and top coat details."), { after: { asked: ["q02"] } }),
    q("q12", "environment", "useful", t("Was benutzen Sie direkt am Lid?", "Kapağa ne uyguluyorsunuz?", "Anything directly on the lid?"),
      t("Nur Wasser, keine Augenkosmetik.", "Sadece su, göz kozmetiği yok.", "Water only, no eye makeup."), "positive", t("Lidreinigung mit Wasser ohne Kosmetik", "Sadece su, göz kozmetiği yok.", "Water only, no eye makeup."), { after: { asked: ["q05"] } })
  ],
  meds: [
    med("m01", t("Hydrocortison", "Hidrokortizon", "Hydrocortisone"), "interpretation", "", [["ingredient", t("Hydrocortison", "Hidrokortizon", "Hydrocortisone")], ["form", t("0,5 % Creme", "%0,5 krem", "0.5% cream")], ["use", t("7 Abende dünn, weniger Jucken, nach Kundentermin wieder da. Dann abgesetzt.", "7 akşam ince sürdüm, kaşıntı azaldı, müşteri sonrası dönünce bıraktım.", "Thinly for 7 evenings, less itch, relapsed after a client so I stopped."), "q08"]])
  ],
  exam: [
    e("e01", "useful", t("Nagelfalze", "Tırnak kıvrımları", "Nail folds"), [
      ["primary", "positive", t("Rechts an Daumen und Zeigefinger rote schuppende Nagelwälle, 5 Mikrovesikel, Kuppen eingerissen.", "Sağ baş ve işaret parmağında kırmızı skuamlı tırnak kıvrımları, 5 mikrovezikül, uçlarda çatlak.", "Red scaly right thumb and index folds, 5 microvesicles, cracked pulps.")]
    ]),
    e("e02", "useful", t("Oberlider", "Üst kapaklar", "Upper lids"), [
      ["eyes", "positive", t("Beidseits feine Schuppen auf rosa Ödem, Konjunktiven frei.", "İki taraflı pembe ödem üstünde ince skuam, konjonktiva temiz.", "Bilateral fine scale on pink swelling, clear conjunctivae.")]
    ]),
    e("e03", "useful", t("Finger palpieren", "Parmak palpasyonu", "Palpate digits"), [
      ["palpation", "negative", t("Kein Eiter oder Druckschmerz.", "İrin veya hassasiyet yok.", "No pus or tenderness.")]
    ])
  ],
  tests: [
    i("i01", "later", t("Standard- und Nagelserie epikutan", "Standart ve tırnak serisi yama", "Baseline and nail patch series"), "positive", t("HEMA Tag 2 +, Tag 3 ++, Duftstoffmix I +, übrige negativ.", "HEMA gün 2 +, gün 3 ++, koku karışımı I +, diğerleri negatif.", "HEMA day 2 +, day 3 ++, fragrance mix I +, others negative."),
      "supported", explain(t("HEMA passt zum Gel. Für Duftstoffe fehlt bisher die Zuordnung.", "HEMA jelle uyumlu. Koku ilişkisi henüz belirsiz.", "HEMA matches gel. Fragrance relevance unresolved."))),
    i("i02", "none", t("Pricktest auf Latex", "Lateks prik testi", "Latex prick test"), "unavailable", t("Kein Soforttest erfolgt.", "Ani tip test yapılmadı.", "No immediate test done."),
      "unnecessary", explain(t("Keine Sofortquaddeln beschrieben.", "Ani ürtiker tariflenmiyor.", "No immediate whealing.")))
  ],
  steps: [
    d("d01", "differential", 1, [1, 1], t("Verdacht vor Testung?", "Test öncesi şüphe?", "Pretest suspicion?"), [
      a("a01", "supported", t("Acrylat-Kontaktallergie", "Akrilat temas alerjisi", "Acrylate contact allergy"),
        explain(t("Verzögertes Lid- und Fingerbild nach Nassgel.", "Yaş jel sonrası gecikmiş kapak ve parmak bulgusu.", "Delayed lid and finger eruption after wet gel."))),
      a("a02", "incomplete", t("Irritatives Feilekzem", "Törpüye bağlı irritan egzama", "Irritant filing dermatitis"),
        explain(t("Reibung allein erklärt Lidrezidive schlechter.", "Sürtünme kapak nüksünü az açıklar.", "Friction poorly explains recurrent lid disease."))),
      a("a03", "incomplete", t("Bakterielle Paronychie", "Bakteriyel paronişi", "Bacterial paronychia"),
        explain(t("Juckende Bläschen ohne Eiter sprechen dagegen.", "İrinsiz kaşıntılı veziküller aleyhte.", "Itchy vesicles without pus argue against it.")))
    ]),
    d("d02", "management", 1, [1, 1], t("Studio bis zur Klärung?", "Sonuca dek iş?", "Work pending results?"), [
      a("a01", "supported", t("Gelarbeit aussetzen, Hände behandeln", "Jel işine ara ver, elleri tedavi et", "Suspend gel work, treat hands"),
        explain(t("Rezeption ohne Produktumgang ermöglicht Karenz.", "Ürünsüz resepsiyon işi kaçınmayı sağlar.", "Reception duties permit avoidance."))),
      a("a02", "alternative", t("Expositionsfreie Umsetzung und Testung", "Maruziyetsiz göreve geçiş ve test", "Exposure-free reassignment and testing"),
        explain(t("Auch externe Aufgaben sind möglich.", "Salon dışı görevler de olur.", "Off-site duties also work."))),
      a("a03", "unsafe", t("Eigenes Rohgel okklusiv testen", "Ham jeli kapalı test et", "Patch test with neat uncured gel"),
        explain(t("Sensibilisierungsrisiko durch Rohmonomere.", "Ham monomer duyarlılık oluşturabilir.", "Raw monomers may sensitise."))),
      a("a04", "incomplete", t("Auf ein als HEMA-frei beworbenes Gel wechseln", "HEMA içermediği söylenen jele geç", "Switch directly to a HEMA-free gel"),
        explain(t("Weitere Monomere und Mitreaktionen erst prüfen.", "Önce diğer monomerleri ve eş duyarlılığı araştırın.", "Review other monomers and co-sensitisation first.")))
    ]),
    d("d03", "counselling", 1, [1, 1], t("Bedeutung der Lider?", "Kapakların anlamı?", "Lid mechanism?"), [
      a("a01", "supported", t("Verschleppung berücksichtigen", "Elle taşınmayı düşün", "Consider hand transfer"),
        explain(t("Monomerreste gelangen beim Reiben ans Lid.", "Ovuşturma monomeri kapağa taşır.", "Rubbing transfers residues to lids."))),
      a("a02", "incomplete", t("Augencreme als einzige Quelle", "Tek kaynak göz kremi", "Eye cream as sole cause"),
        explain(t("Fingerbefall bleibt offen.", "Parmaklar açıklanmaz.", "Leaves fingers unexplained.")))
    ]),
    d("d04", "followup", 1, [1, 1], t("Beruflicher Schutz?", "Mesleki korunma?", "Occupational protection?"), [
      a("a01", "supported", t("Hautarztverfahren einleiten", "Hautarztverfahren başlat", "Start occupational referral"),
        explain(t("F6050 bei Einverständnis an UV-Träger, arbeitsmedizinische Schutzberatung.", "Onamla F6050 kaza sigortasına, iş hekimliğiyle korunma planı.", "With consent send F6050 to accident insurer and plan workplace protection."))),
      a("a02", "incomplete", t("Erst Berufswechsel abwarten", "Önce meslek değişimini bekle", "Wait for a career change"),
        explain(t("Prävention beginnt bei Verdacht.", "Koruma şüphede başlar.", "Prevention starts at suspicion."))),
      a("a03", "incomplete", t("Erst nach gesicherter Berufskrankheit melden", "Yalnız meslek hastalığı kesinleşince bildir", "Report only after occupational disease is established"),
        explain(t("Das Hautarztverfahren soll bereits der Entstehung vorbeugen.", "Hautarztverfahren hastalık gelişimini de önlemeyi amaçlar.", "The procedure also aims to prevent occupational disease.")))
    ]),
    d("d05", "followup", 2, [1, 1], t("Wie reagieren Sie auf diesen Verlauf?", "Bu seyirde ne yaparsınız?", "How would you act on this course?"), [
      a("a01", "supported", t("HEMA meiden, Pass ausstellen", "HEMA önlemi ve alerji kartı", "Avoid HEMA, issue allergy card"),
        nextCare[0], { adjust: [adj(complication, "incomplete", nextCare[2]), adj(omission, "incomplete", nextCare[1])] }),
      a("a02", "incomplete", t("Gezielte Testung nachholen", "Hedefli testi tamamla", "Arrange directed patch testing"),
        nextCare[0], { adjust: [adj(complication, "incomplete", nextCare[2]), adj(omission, "supported", nextCare[1])] }),
      a("a03", "incomplete", t("Akut versorgen, Rohgel meiden", "Akut bakım, ham jelden kaçın", "Treat reaction, avoid raw gel"),
        nextCare[0], { adjust: [adj(complication, "supported", nextCare[2]), adj(omission, "incomplete", nextCare[1])] })
    ])
  ],
  followup: { delayDays: 35, when: t("Kontrolle nach 35 Tagen", "35 gün sonra kontrol", "Review after 35 days"), scenes: [
    scene("s01", complication, t("Nach Rohgeltest Blasen am Arm.", "Ham jel testi sonrası kolda kabarcık.", "Arm blisters after testing raw gel."), [
      ["neutral", t("3 cm nässendes Testfeld.", "3 cm sulantılı alan.", "3 cm weeping site.")]
    ]),
    scene("s02", omission, t("Ohne Test jetzt Beratung im Studio.", "Testsiz salonda danışmanlık yapıyor.", "Advising in salon without testing."), [
      ["neutral", t("Noch 3 juckende Nagelfalze.", "3 tırnak kıvrımında kaşıntı sürüyor.", "3 itchy folds remain.")]
    ]),
    scene("s03", null, t("Rezeption seit 5 Wochen.", "5 haftadır resepsiyonda.", "Reception for 5 weeks."), [
      ["neutral", t("Lider frei, nur 1 Rhagade.", "Kapaklar temiz, 1 çatlak kaldı.", "Clear lids, 1 split remains.")]
    ])
  ] },
  report: {
    objective: t("Fernmanifestation zuordnen", "Uzak tutulumu yorumla", "Link distant dermatitis"),
    second: t("Monomerreste gelangen beim Reiben ans Lid.", "Ovuşturma monomeri kapağa taşır.", "Rubbing transfers residues to lids."),
    takeaway: explain(t("Ein positives Testergebnis allein begründet kein Berufsverbot.", "Pozitif test tek başına meslek yasağı gerekçesi değildir.", "A positive patch alone cannot justify excluding someone from work.")),
    summary: explain(combine(t("Angestellte Nageldesignerin, 28", "Maaşlı tırnak uzmanı, kadın, 28", "Employed nail technician, 28, female"), t("Finger und Lider", "Parmak ve kapaklar", "Fingers and eyelids"), t("Acrylat-Kontaktallergie", "Akrilat temas alerjisi", "Acrylate contact allergy"))),
    diagnosis: explain(combine(t("Acrylat-Kontaktallergie", "Akrilat temas alerjisi", "Acrylate contact allergy"), t("Verzögertes Lid- und Fingerbild nach Nassgel.", "Yaş jel sonrası gecikmiş kapak ve parmak bulgusu.", "Delayed lid and finger eruption after wet gel."))),
    exam: explain(t("Verzögertes Lid- und Fingerbild nach Nassgel.", "Yaş jel sonrası gecikmiş kapak ve parmak bulgusu.", "Delayed lid and finger eruption after wet gel.")),
    medication: explain(t("Hier Mometasonfuroat 1 mg/g Salbe täglich dünn für 7 Tage auf intakte entzündete Fingerhaut. Lider reizarm pflegen.", "Burada mometazon furoat 1 mg/g pomad, bütünlüğü korunmuş iltihaplı parmak derisine günde bir ince, 7 gün. Kapağa sade bakım.", "Here mometasone furoate 1 mg/g ointment thinly daily for 7 days to intact inflamed finger skin. Bland lid care.")),
    differentials: [
      ddx(t("Irritatives Feilekzem", "Törpüye bağlı irritan egzama", "Irritant filing dermatitis"), explain(t("Reibung allein erklärt Lidrezidive schlechter.", "Sürtünme kapak nüksünü az açıklar.", "Friction poorly explains recurrent lid disease."))),
      ddx(t("Bakterielle Paronychie", "Bakteriyel paronişi", "Bacterial paronychia"), explain(t("Juckende Bläschen ohne Eiter sprechen dagegen.", "İrinsiz kaşıntılı veziküller aleyhte.", "Itchy vesicles without pus argue against it.")))
    ],
    safety: [explain(t("Kein Mometason an Lidern, offenen Rissen oder bei Infekt.", "Kapakta, açık çatlakta veya enfeksiyonda mometazon kullanmayın.", "No mometasone on lids, open cracks or infection.")),
      st('interpretation', 'acr: Exposure, diagnosis and prevention', 'Acrylate stecken auch in Zahnfüllungen, Knochenzement, Klebern und Sensorpflastern. Zahnarzt und Chirurgie müssen von der Sensibilisierung wissen.', 'Akrilatlar diş dolgusunda, kemik çimentosunda, yapıştırıcıda ve sensör bantlarında da bulunur. Diş hekimi ve cerrah duyarlılığı bilmelidir.', 'Acrylates are also found in dental fillings, bone cement, glues and sensor plasters. Dentists and surgeons must know about the sensitisation.')
    ],
    detail: [explain(t("Rezeption ohne Produktumgang ermöglicht Karenz.", "Ürünsüz resepsiyon işi kaçınmayı sağlar.", "Reception duties permit avoidance."))],
    followup: explain(t("F6050 bei Einverständnis an UV-Träger, arbeitsmedizinische Schutzberatung.", "Onamla F6050 kaza sigortasına, iş hekimliğiyle korunma planı.", "With consent send F6050 to accident insurer and plan workplace protection.")),
    changes: nextCare[2],
    reconsider: nextCare[1]
  },
  gaps: [t("Welche Ersatzprodukte und Handschuhdurchbruchzeiten?", "Hangi alternatif ürünler ve eldiven geçirgenlik süreleri?", "Which substitutes and glove breakthrough times?")]
})
