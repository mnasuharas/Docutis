import { a, adj, d, ddx, e, i, med, q, scene, st, t, visit } from './format.mjs'

const sources = "ace: Clinical features and emergency management | ram: 4.3–4.4"
const explain = ({ de, tr, en }) => st('interpretation', sources, de, tr, en)
const combine = (...rows) => Object.fromEntries(['de', 'tr', 'en'].map(lang => [lang, rows.map(row => row[lang]).join(' · ')]))

// First matching condition governs both the return scene and its decision.
const complication = { picked: ['d02.a03'] }
const omission = {"not": {"asked": ["q03"]}}
const nextCare = [
    explain(t("Rezidive auch nach Absetzen möglich.", "Kesilince de nüks olabilir.", "Recurrence possible after withdrawal.")),
    explain(t("Doppeleinträge aktiv entfernen lassen.", "Tekrarlı kayıtları sildirin.", "Remove duplicate listings actively.")),
    explain(t("Akute Atemwegsgefahr auch bei noch möglicher Sprache.", "Konuşabilse de akut hava yolu riski.", "Airway threatened even while speaking."))
  ]

export default visit({
  id: "sim-939", skill: "safety", level: "resident",
  patient: { who: t("Rentner, 71", "Emekli, erkek, 71", "Retired man, 71"), visit: t("Nach Lippenschwellung", "Dudak şişmesi sonrası", "After lip swelling") },
  opening: t("Gestern aus der Klinik entlassen. Die Lippe ist normal. Welche Blutdrucktablette darf ich wieder nehmen?", "Dün taburcu oldum. Dudağım normal. Hangi tansiyon hapını tekrar alabilirim?", "Discharged yesterday. My lip is normal. Which blood pressure pill can I restart?"),
  history: [
    q("q01", "symptoms", "safety", t("Jetzt Atemnot, Heiserkeit, Schluckstörung?", "Şu an nefes darlığı, ses kısıklığı, yutma güçlüğü?", "Breathlessness, hoarseness or trouble swallowing now?"),
      t("Nein, Atmen und Schlucken normal.", "Hayır solunum ve yutma normal.", "No, breathing and swallowing normal."), "negative", t("Aktuell freie Atmung und normales Schlucken, keine Heiserkeit", "Hayır solunum ve yutma normal.", "No, breathing and swallowing normal."), { why: explain(t("Rezidiv mit Atemwegszeichen verlangt unmittelbar 112.", "Hava yolu bulgulu nükste hemen 112.", "Airway symptoms on recurrence require immediate 112.")) }),
    q("q02", "onset", "useful", t("Was geschah vorgestern?", "Önceki gün ne oldu?", "What happened two days ago?"),
      t("Binnen einer Stunde dicke Unterlippe und Zunge. Rettungsdienst kam.", "Bir saatte alt dudak ve dil şişti. Ambulans geldi.", "Lower lip and tongue swelled within an hour. Ambulance came."), "positive", t("Akute Unterlippen- und Zungenschwellung binnen einer Stunde, Rettungsdiensteinsatz", "Bir saatte alt dudak ve dil şişti. Ambulans geldi.", "Lower lip and tongue swelled within an hour. Ambulance came.")),
    q("q03", "medication", "safety", t("Welches Mittel wurde pausiert?", "Hangi ilaca ara verildi?", "Which medicine was held?"),
      t("Hier der Entlassbrief mit dem roten Kreuz.", "Kırmızı işaretli taburcu raporu burada.", "Here's the discharge list with the red cross."), "positive", t("Pausiertes Mittel laut Entlassbrief", "Kırmızı işaretli taburcu raporu burada.", "Here's the discharge list with the red cross."), { med: "m01", why: explain(t("Ramipril kann auch nach Jahren auslösen.", "Ramipril yıllar sonra da tetikleyebilir.", "Ramipril can trigger this even years later.")) }),
    q("q04", "adherence", "useful", t("Einnahme bisher?", "Önceki kullanım?", "Prior dosing?"),
      t("8 Jahre täglich morgens eine, seit Aufnahme keine.", "8 yıl sabah bir tane, yatıştan beri yok.", "One every morning for 8 years, none since admission."), "positive", t("8 Jahre morgens eine Tablette, seit Aufnahme pausiert", "8 yıl sabah bir tane, yatıştan beri yok.", "One every morning for 8 years, none since admission."), { after: { asked: ["q03"] } }),
    q("q05", "symptoms", "useful", t("Quaddeln oder Jucken dabei?", "Kabarıklık veya kaşınma oldu mu?", "Wheals or skin irritation?"),
      t("Weder Quaddeln noch Hautreiz.", "Ne kabarıklık ne deri rahatsızlığı.", "No wheals or irritation."), "negative", t("Keine Quaddeln oder Hautreizung", "Ne kabarıklık ne deri rahatsızlığı.", "No wheals or irritation.")),
    q("q06", "environment", "useful", t("Neue Speise, Stich oder Medikament?", "Yeni besin, sokma veya ilaç?", "New food, sting or medicine?"),
      t("Nur mein gewohntes Frühstück, sonst nichts.", "Sadece her zamanki kahvaltım.", "Only my usual breakfast."), "negative", t("Kein neuer Auslöser erkennbar", "Sadece her zamanki kahvaltım.", "Only my usual breakfast.")),
    q("q07", "previous", "useful", t("Früher ähnlich?", "Daha önce benzeri?", "Similar episodes?"),
      t("Vor 2 Monaten kurz die Oberlippe.", "2 ay önce kısa süre üst dudak.", "Brief upper lip swelling 2 months ago."), "positive", t("Vor 2 Monaten transiente Oberlippenschwellung", "2 ay önce kısa süre üst dudak.", "Brief upper lip swelling 2 months ago.")),
    q("q08", "family", "useful", t("Auch Angehörige?", "Ailede de var mı?", "Relatives affected?"),
      t("In der Familie nie.", "Ailede hiç olmadı.", "Never in the family."), "negative", t("Familienanamnese negativ", "Ailede hiç olmadı.", "Never in the family.")),
    q("q09", "comorbid", "useful", t("Kollaps oder Atemgeräusche damals?", "O sırada bayılma veya hırıltı?", "Collapse or wheeze then?"),
      t("Nein, Kreislauf stabil.", "Hayır dolaşım iyiydi.", "No, circulation stable."), "negative", t("Kein Kollaps oder Giemen", "Hayır dolaşım iyiydi.", "No, circulation stable.")),
    q("q10", "previous", "useful", t("Beobachtungszeit?", "Gözlem süresi?", "Observation time?"),
      t("24 Stunden, dann komplett abgeschwollen.", "24 saat, sonra tamamen indi.", "24 hours, swelling fully gone."), "positive", t("Vollständig regredient nach 24 Stunden Überwachung", "24 saat, sonra tamamen indi.", "24 hours, swelling fully gone."), { after: { asked: ["q02"] } }),
    q("q11", "medication", "useful", t("Ist die Dosierbox zu Hause geändert?", "Evdeki ilaç kutusu güncellendi mi?", "Home pill organiser updated?"),
      t("Meine Tochter hat die alten Fächer noch nicht geleert.", "Kızım eski bölmeleri henüz boşaltmadı.", "My daughter hasn't emptied the old compartments yet."), "positive", t("Alte Medikamentenbox noch nicht geleert", "Kızım eski bölmeleri henüz boşaltmadı.", "My daughter hasn't emptied the old compartments yet."), { after: { asked: ["q03"] } }),
    q("q12", "symptoms", "useful", t("Was kam zuerst, Lippe oder Zunge?", "Önce dudak mı dil mi?", "Which swelled first?"),
      t("Erst die Lippe, dann klang meine Stimme dumpf.", "Önce dudak, sonra sesim boğuk çıktı.", "Lip first, then my voice sounded muffled."), "positive", t("Initial Lippe, im Verlauf dumpfe Stimme", "Önce dudak, sonra sesim boğuk çıktı.", "Lip first, then my voice sounded muffled."), { after: { asked: ["q02"] } })
  ],
  meds: [
    med("m01", t("Ramipril", "Ramipril", "Ramipril"), "interpretation", "", [["ingredient", t("Ramipril", "Ramipril", "Ramipril")], ["form", t("5 mg Tablette", "5 mg tablet", "5 mg tablet")]])
  ],
  exam: [
    e("e01", "useful", t("Atmung und Kreislauf", "Solunum ve dolaşım", "Breathing and circulation"), [
      ["vitals", "positive", t("SpO2 98 %, RR 142/84, freie Sprache, kein Stridor.", "SpO2 %98, TA 142/84, konuşma rahat, stridor yok.", "SpO2 98%, BP 142/84, normal speech, no stridor.")]
    ]),
    e("e02", "useful", t("Mundboden und Zunge", "Ağız tabanı ve dil", "Floor of mouth and tongue"), [
      ["mucosa", "negative", t("Zunge normal, Mundboden weich, Lippen schlank.", "Dil normal, ağız tabanı yumuşak, dudaklar doğal.", "Normal tongue, soft floor, lips normal.")]
    ]),
    e("e03", "useful", t("Hautstatus", "Deri muayenesi", "Skin survey"), [
      ["primary", "negative", t("Keine Urtikae oder Rötung.", "Ürtiker plağı ve kızarıklık yok.", "No wheals or erythema.")]
    ])
  ],
  tests: [
    i("i01", "now", t("Klinikprotokoll prüfen", "Hastane kaydını incele", "Review emergency chart"), "positive", t("Zungenschwellung fotografisch beschrieben, kein Larynxbefall bei Spiegelung.", "Dil şişliği fotoğrafla tarif edilmiş, endoskopide larinks tutulumu yok.", "Chart describes photographed tongue swelling, no laryngeal involvement on scope."),
      "supported", explain(t("Damals freier Kehlkopf entwarnt nicht für Rezidive.", "Önceki normal larinks nükste güvence vermez.", "Prior clear larynx cannot guarantee future safety."))),
    i("i02", "none", t("Breites Nahrungs-IgE", "Geniş gıda IgE", "Broad food IgE"), "unavailable", t("Kein Panel veranlasst.", "Panel istenmedi.", "No panel sent."),
      "unnecessary", explain(t("Kein reproduzierbarer Nahrungsbezug.", "Tekrarlanabilir besin ilişkisi yok.", "No reproducible food association.")))
  ],
  steps: [
    d("d01", "differential", 1, [1, 1], t("Wahrscheinlichster Mechanismus?", "Olası mekanizma?", "Likely mechanism?"), [
      a("a01", "supported", t("ACE-Hemmer-Angioödem", "ACE inhibitörü anjiyoödemi", "ACE inhibitor angioedema"),
        explain(t("Zunge und Lippen ohne Quaddeln bei Ramipril passen zu Bradykinin.", "Ramiprille ürtikersiz dil ve dudak şişmesi bradikininle uyumlu.", "Tongue and lip swelling without wheals on ramipril suggests bradykinin."))),
      a("a02", "conditional", t("Mastzellvermitteltes Angioödem", "Mast hücresi aracılı anjiyoödem", "Mast cell mediated angioedema"),
        explain(t("Auch ohne Quaddeln möglich, kein klarer Sofortauslöser.", "Ürtikersiz olabilir, ani tetikleyici belirsiz.", "Possible without wheals but no clear immediate trigger."))),
      a("a03", "conditional", t("C1-Inhibitor-Mangel", "C1 inhibitör eksikliği", "C1 inhibitor deficiency"),
        explain(t("Bei weiteren Episoden gezielt prüfen.", "Yeni ataklarda araştırın.", "Investigate with further episodes.")))
    ]),
    d("d02", "management", 1, [1, 1], t("Medikamentenplan heute?", "Bugünkü ilaç planı?", "Medication plan today?"), [
      a("a01", "supported", t("ACE-Hemmer dauerhaft sperren", "ACE inhibitörlerini kalıcı kes", "Permanently avoid ACE inhibitors"),
        explain(t("Klassenrisiko dokumentieren, heute Blutdruckalternative hausärztlich klären.", "Sınıf riskini kaydedin, bugün aile hekimiyle alternatif belirleyin.", "Document class risk and arrange alternative with GP today."))),
      a("a02", "alternative", t("Sperrvermerk und direkte Übergabe", "Yasak kaydı ve doğrudan devir", "Class alert and direct handover"),
        explain(t("Auch Kombitabletten prüfen und Apotheke mit Einwilligung einbinden.", "Kombine ilaçları da kontrol edip onamla eczaneyi katın.", "Check combinations and involve pharmacist with consent."))),
      a("a03", "unsafe", t("Ramipril halbiert wieder ansetzen", "Yarım doz ramiprile dön", "Restart half-dose ramipril"),
        explain(t("Reexposition kann lebensbedrohlich sein.", "Tekrar maruziyet ölümcül olabilir.", "Rechallenge can be life-threatening.")))
    ]),
    d("d03", "urgency", 1, [1, 1], t("Bei erneuter Zungenschwellung?", "Dil tekrar şişerse?", "Recurrent tongue swelling?"), [
      a("a01", "supported", t("112 und Atemwegssicherung vorbereiten", "112 ve hava yolu hazırlığı", "Call 112 and prepare airway support"),
        explain(t("Unmittelbar Notfallteam, ABC und Überwachung. Bei Anaphylaxieverdacht parallel nach Notfallstandard handeln.", "Hemen acil ekip, ABC ve izlem. Anafilaksi şüphesinde eşzamanlı acil protokol.", "Emergency team, ABC and monitoring now. Follow emergency protocol in parallel if anaphylaxis suspected."))),
      a("a02", "unsafe", t("Erst Antihistaminwirkung abwarten", "Önce antihistaminik yanıtı bekle", "Wait for oral antihistamine response"),
        explain(t("Bei Bradykinin keine verlässliche Wirkung, Atemweg gefährdet.", "Bradikininde güvenilir etki yok, hava yolu riskte.", "Unreliable for bradykinin and risks airway delay."))),
      a("a03", "unsafe", t("Zunächst zum Hausarzt fahren lassen", "Önce aile hekimine gitsin", "Send by car to GP first"),
        explain(t("Zungenschwellung kann unterwegs die Atemwege verschließen.", "Dil şişmesi yolda hava yolunu kapatabilir.", "Tongue swelling may obstruct the airway en route.")))
    ]),
    d("d04", "followup", 1, [1, 1], t("Überwachung bei akutem Ereignis?", "Akut atakta izlem?", "Acute observation?"), [
      a("a01", "supported", t("Klinisch überwachen bis abgeklungen", "Gerileyene kadar hastanede izle", "Observe in hospital to resolution"),
        explain(t("Ramipril-FI fordert mindestens 12 bis 24 Stunden Beobachtung und vollständige Rückbildung vor Entlassung.", "Ramipril ürün bilgisi en az 12 ila 24 saat izlem ve taburculuk öncesi tam düzelme ister.", "Ramipril information requires at least 12 to 24 hours of observation and full resolution before discharge."))),
      a("a02", "unsafe", t("Entlassung nach erster Abschwellung", "İlk gerilemede taburcu et", "Discharge on first improvement"),
        explain(t("Frühe Besserung genügt nicht.", "Erken düzelme yetmez.", "Initial improvement insufficient.")))
    ]),
    d("d05", "followup", 2, [1, 1], t("Wie reagieren Sie auf diesen Verlauf?", "Bu seyirde ne yaparsınız?", "How would you act on this course?"), [
      a("a01", "supported", t("Notfallplan wiederholen", "Acil planı tekrarla", "Rehearse emergency plan"),
        nextCare[0], { adjust: [adj(complication, "incomplete", nextCare[2]), adj(omission, "incomplete", nextCare[1])] }),
      a("a02", "incomplete", t("Vor nächster Gabe abgleichen", "Sonraki dozdan önce kontrol", "Reconcile before next dose"),
        nextCare[0], { adjust: [adj(complication, "incomplete", nextCare[2]), adj(omission, "supported", nextCare[1])] }),
      a("a03", "incomplete", t("Jetzt 112, keine Eigenanfahrt", "Hemen 112, kendi gitmesin", "112 now, no self-transport"),
        nextCare[0], { adjust: [adj(complication, "supported", nextCare[2]), adj(omission, "incomplete", nextCare[1])] })
    ])
  ],
  followup: { delayDays: 7, when: t("Kontrolle nach 7 Tagen", "7 gün sonra kontrol", "Review after 7 days"), scenes: [
    scene("s01", complication, t("Nach Wiedereinnahme ruft er heiser an.", "Tekrar aldıktan sonra kısık sesle arıyor.", "Hoarse phone call after restarting."), [
      ["neutral", t("Zunge schwillt erneut.", "Dil tekrar şişiyor.", "Tongue swelling again.")]
    ]),
    scene("s02", omission, t("Medikament nicht abgeglichen.", "İlaçlar uzlaştırılmamış.", "Medicines not reconciled."), [
      ["neutral", t("Alte Kombipackung mit Ramipril noch im Dispenser, momentan beschwerdefrei.", "Kutuda eski ramipril kombinasyonu var, şimdi belirtisiz.", "Old ramipril combination still in dispenser, currently well.")]
    ]),
    scene("s03", null, t("Hausarzt hat umgestellt.", "Aile hekimi ilacı değiştirdi.", "GP changed treatment."), [
      ["neutral", t("7 Tage symptomfrei, Sperrvermerk vorhanden.", "7 gün belirtisiz, yasak kaydı var.", "7 days asymptomatic, class alert recorded.")]
    ])
  ] },
  report: {
    objective: t("Rezidiv nach Entlassung verhindern", "Taburculuk sonrası nüksü önle", "Prevent recurrence after discharge"),
    second: t("Unmittelbar Notfallteam, ABC und Überwachung. Bei Anaphylaxieverdacht parallel nach Notfallstandard handeln.", "Hemen acil ekip, ABC ve izlem. Anafilaksi şüphesinde eşzamanlı acil protokol.", "Emergency team, ABC and monitoring now. Follow emergency protocol in parallel if anaphylaxis suspected."),
    takeaway: explain(t("Jahrelange Einnahme entlastet den ACE-Hemmer nicht.", "Yıllarca kullanım ACE inhibitörünü dışlamaz.", "Years of tolerance do not exonerate an ACE inhibitor.")),
    summary: explain(combine(t("Rentner, 71", "Emekli, erkek, 71", "Retired man, 71"), t("Nach Lippenschwellung", "Dudak şişmesi sonrası", "After lip swelling"), t("ACE-Hemmer-Angioödem", "ACE inhibitörü anjiyoödemi", "ACE inhibitor angioedema"))),
    diagnosis: explain(combine(t("ACE-Hemmer-Angioödem", "ACE inhibitörü anjiyoödemi", "ACE inhibitor angioedema"), t("Zunge und Lippen ohne Quaddeln bei Ramipril passen zu Bradykinin.", "Ramiprille ürtikersiz dil ve dudak şişmesi bradikininle uyumlu.", "Tongue and lip swelling without wheals on ramipril suggests bradykinin."))),
    exam: explain(t("Zunge und Lippen ohne Quaddeln bei Ramipril passen zu Bradykinin.", "Ramiprille ürtikersiz dil ve dudak şişmesi bradikininle uyumlu.", "Tongue and lip swelling without wheals on ramipril suggests bradykinin.")),
    medication: explain(t("Ramipril dauerhaft abgesetzt lassen. Keine Provokation, kein Wechsel innerhalb der Klasse.", "Ramipril kesilmiş kalmalı. Provokasyon veya sınıf içi değişim yok.", "Keep ramipril discontinued permanently. No challenge or same-class switch.")),
    differentials: [
      ddx(t("Mastzellvermitteltes Angioödem", "Mast hücresi aracılı anjiyoödem", "Mast cell mediated angioedema"), explain(t("Auch ohne Quaddeln möglich, kein klarer Sofortauslöser.", "Ürtikersiz olabilir, ani tetikleyici belirsiz.", "Possible without wheals but no clear immediate trigger."))),
      ddx(t("C1-Inhibitor-Mangel", "C1 inhibitör eksikliği", "C1 inhibitor deficiency"), explain(t("Bei weiteren Episoden gezielt prüfen.", "Yeni ataklarda araştırın.", "Investigate with further episodes.")))
    ],
    safety: [explain(t("Bei erneuter Schwellung sofort Notfallversorgung, nie auf Labordiagnostik warten.", "Tekrar şişmede hemen acil bakım, laboratuvar beklenmez.", "Emergency care immediately for recurrent swelling, never wait for labs.")),
      st('guideline', 'ram: 4.3 and 4.5', 'Sacubitril mit Valsartan ist nach einem Angioödem durch ACE-Hemmer keine Alternative. Die Fachinformation zu Ramipril nennt das erhöhte Risiko. Auch Gliptine wie Vildagliptin können es steigern.', 'ACE inhibitörüne bağlı anjiyoödemden sonra sakubitril ile valsartan seçenek değildir. Ramipril ürün bilgisi artmış riski belirtir. Vildagliptin gibi gliptinler de riski artırabilir.', 'After angioedema from an ACE inhibitor, sacubitril with valsartan is not an alternative. The ramipril product information names the increased risk. Gliptins such as vildagliptin can raise it as well.')
    ],
    detail: [explain(t("Klassenrisiko dokumentieren, heute Blutdruckalternative hausärztlich klären.", "Sınıf riskini kaydedin, bugün aile hekimiyle alternatif belirleyin.", "Document class risk and arrange alternative with GP today."))],
    followup: explain(t("Ramipril-FI fordert mindestens 12 bis 24 Stunden Beobachtung und vollständige Rückbildung vor Entlassung.", "Ramipril ürün bilgisi en az 12 ila 24 saat izlem ve taburculuk öncesi tam düzelme ister.", "Ramipril information requires at least 12 to 24 hours of observation and full resolution before discharge.")),
    changes: nextCare[2],
    reconsider: nextCare[1]
  },
  gaps: [t("Schwelle für Komplementdiagnostik bei spätem Beginn?", "Geç başlangıçta kompleman tetkik eşiği?", "Complement workup threshold for late onset?")]
})
