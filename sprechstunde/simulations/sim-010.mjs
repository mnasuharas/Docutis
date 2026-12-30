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
    t("Bei der Notfallübergabe Einnahmefolge sichern", "Acil devirde ilaç sırasını belgele", "Reconstruct drug timing at emergency handover")
  ],
  reasons: [
    ['history', t("Die Latenz unterscheidet sich je nach Präparat.", "Her ilacın başlangıç zamanı farklı.", "Exposure intervals differ between drugs.")],
    ['morphology', t("Schmerz und Schleimhautbefall verändern das Risiko.", "Ağrı ve mukoza tutulumu riski değiştiriyor.", "Pain and mucosal involvement change risk.")],
    ['communication', t("Verdacht und Auslöser müssen getrennt dokumentiert werden.", "Şüphe ile kesin neden ayrı kaydedilmeli.", "The suspected reaction and attribution need separate records.")]
  ],
  feedback: t("Was darf bei der Notfallübergabe nicht auf die vollständige Anamnese warten?", "Acil devirde neyi tüm öykü tamamlanana kadar bekletemezsiniz?", "What cannot wait for a complete history during emergency handover?"),
  result: t("Hautschmerz und Erosionen lassen eine schwere Arzneimittelreaktion einschließlich Stevens-Johnson-Syndrom befürchten. Ein unkompliziertes Exanthem erklärt die Schleimhautbefunde schlecht. Sofortige klinische Notfallversorgung hat Vorrang. Weder Diagnose noch Auslöser sind gesichert. Präparate und Einnahmezeiten parallel klären.", "Deri ağrısı ve erozyonlar Stevens-Johnson sendromu dahil ciddi ilaç reaksiyonu kuşkusu doğurur. Basit ekzantem mukoza bulgularını yeterince açıklamaz. Hastanede acil değerlendirme önceliklidir. Tanı ve sorumlu ilaç kesin değil. İlaçlar ve zamanlama eş zamanlı netleştirilir.", "Skin pain and erosions raise concern for a severe drug reaction including Stevens–Johnson syndrome. An uncomplicated exanthem poorly explains mucosal injury. Emergency hospital care takes priority. Neither diagnosis nor culprit is established. Clarify medicines and timing in parallel."),
  sources: [
    "https://onlinelibrary.wiley.com/doi/full/10.1111/ddg.15515_g",
    "https://www.nice.org.uk/guidance/cg183/chapter/1-Recommendations"
  ]
})
