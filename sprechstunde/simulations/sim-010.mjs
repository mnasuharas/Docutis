import { t, visit } from './format.mjs'

export default visit({
  id: 'sim-010', skill: 'safety', delayDays: 0,
  complaint: t("Seit gestern schmerzt meine Haut und der Mund brennt.", "Dünden beri derim ağrıyor, ağzım yanıyor.", "My skin has been painful since yesterday and my mouth burns."),
  history: [
    [t("Wie rasch breitet sich der Ausschlag aus?", "Döküntü ne hızla yayılıyor?", "How fast is the rash spreading?"),
     t("Heute Morgen nur am Brustkorb, jetzt auch am Rücken.", "Sabah sadece göğsümdeydi, şimdi sırtımda da var.", "Just my chest this morning, now my back too.")],
    [t("Was haben Sie in letzter Zeit neu eingenommen?", "Son günlerde hangi ilaçlara başladınız?", "Which medicines have you started recently?"),
     t("Vor neun Tagen ein Antibiotikum, gestern ein Schmerzmittel.", "Dokuz gün önce antibiyotik, dün ağrı kesici.", "An antibiotic nine days ago and a painkiller yesterday.")],
    [t("Haben Sie Fieber oder Beschwerden an den Augen?", "Ateş veya göz yakınması var mı?", "Any fever or eye symptoms?"),
     t("Mir ist fiebrig und die Augen brennen.", "Ateşim var gibi, gözlerim yanıyor.", "I feel feverish and my eyes sting.")]
  ],
  exam: t("Akutsituation. Druckschmerzhafte livide Makulae am Stamm, Erosionen der Mundschleimhaut, gerötete Konjunktiven.", "Acil tablo. Gövdede dokunmakla ağrılı morumsu maküller, ağız mukozasında erozyonlar ve konjonktival hiperemi.", "Acute presentation. Tender dusky macules on the trunk, oral erosions and conjunctival injection."),
  actions: [
    t("Sofortige Klinikeinweisung organisieren", "Acil hastane sevkini düzenle", "Arrange emergency hospital transfer"),
    t("Parallel zur Einweisung Vitalfunktionen prüfen", "Sevkle eş zamanlı yaşamsal bulguları değerlendir", "Check vital signs while arranging transfer"),
    t("Alle verdächtigen Mittel stoppen und Einnahmefolge sichern", "Şüpheli tüm ilaçları kes, kullanım sırasını belgele", "Stop all suspect medicines and record drug timing")
  ],
  reasons: [
    ['history', t("Die Latenz unterscheidet sich je nach Präparat.", "Her ilacın başlangıç zamanı farklı.", "Exposure intervals differ between drugs.")],
    ['morphology', t("Schmerz und Schleimhautbefall verändern das Risiko.", "Ağrı ve mukoza tutulumu riski değiştiriyor.", "Pain and mucosal involvement change risk.")],
    ['communication', t("Verdacht und Auslöser müssen getrennt dokumentiert werden.", "Şüphe ile kesin neden ayrı kaydedilmeli.", "The suspected reaction and attribution need separate records.")]
  ],
  feedback: t("Was darf bei der Notfallübergabe nicht auf die vollständige Anamnese warten?", "Acil devirde neyi tüm öykü tamamlanana kadar bekletemezsiniz?", "What cannot wait for a complete history during emergency handover?"),
  result: t("Verdacht auf epidermale Nekrolyse (SJS/TEN). Sofort Klinikeinweisung organisieren, parallel Vitalfunktionen prüfen und mögliche Auslöser sofort absetzen. Bei unklarem Auslöser nicht zwingend notwendige Medikamente pausieren. Das Antibiotikum passt zeitlich eher. Wurde das Analgetikum erst wegen der ersten Symptome genommen? Kein Auslöser ist gesichert. Innerhalb von 24 Stunden dermatologisch und bei klinisch wahrscheinlicher Diagnose auch augenärztlich untersuchen.", "Epidermal nekroliz (SJS/TEN) şüphesi var. Acil hastane sevkini başlatırken yaşamsal bulguları değerlendir ve olası sorumlu ilaçları hemen kes. Etken belirsizse zorunlu olmayan ilaçlara ara ver. Zamanlama antibiyotiği daha şüpheli kılıyor. Ağrı kesici ilk belirtiler için alınmış olabilir mi? Sorumlu ilaç kesinleşmedi. İlk 24 saatte dermatoloji, tanı klinik olarak olasıysa göz hastalıkları değerlendirmesi de gerekir.", "Suspect epidermal necrolysis (SJS/TEN). Arrange emergency transfer, check vital signs and stop potential culprits immediately in parallel. If the cause is unclear, withhold nonessential medicines. Timing favours the antibiotic. Was the analgesic taken for the first symptoms? No culprit is established. Arrange dermatology review within 24 hours and ophthalmology review within that period if the diagnosis is clinically probable."),
  sources: [
    "https://innovationsfonds.g-ba.de/downloads/beschluss-dokumente/739/2024-11-21_SJS-TEN_Ergebnisbericht.pdf",
    "https://www.nice.org.uk/guidance/cg183/chapter/Recommendations"
  ]
})
