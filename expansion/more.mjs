import { t, visit } from '../sprechstunde/simulations/format.mjs'

export const more = [
  visit({
    id: 'sim-711', skill: 'history', delayDays: 0,
    complaint: t('Nach dem Gartenfest brennen diese Streifen am Arm.', 'Bahçe partisinden sonra kolumdaki bu çizgiler yanmaya başladı.', 'These streaks on my arm started burning after the garden party.'),
    history: [
      [t('Was haben Sie vorbereitet?', 'Ne hazırladınız?', 'What did you prepare?'),
       t('Ich habe Limetten ausgepresst. Der Saft lief mir über den Arm.', 'Misket limonu sıktım. Suyu kolumdan aşağı aktı.', 'I squeezed limes. Juice ran down my arm.')],
      [t('Was haben Sie danach gemacht?', 'Sonrasında ne yaptınız?', 'What did you do afterwards?'),
       t('In der Sonne Getränke verteilt, mit kurzen Ärmeln.', 'Kısa kollu giyip güneşte içecek dağıttım.', 'I served drinks in the sun in short sleeves.')],
      [t('Wann fiel die Hautveränderung auf?', 'Değişikliği ne zaman fark ettiniz?', 'When did you notice the rash?'),
       t('Erst am nächsten Abend. Es juckt kaum.', 'Ancak ertesi akşam. Kaşıntı yok denecek kadar az.', 'Only the following evening. It barely itches.')]
    ],
    exam: t('Am Unterarm scharf begrenzte rote Streifen mit einzelnen kleinen Blasen. Unter dem Uhrenarmband ist die Haut ausgespart.', 'Ön kolda keskin sınırlı kırmızı çizgiler üzerinde birkaç küçük vezikül var. Saat kayışının altı korunmuş.', 'Sharply defined red streaks with a few small blisters on the forearm. Skin under the watch strap is spared.'),
    actions: [
      t('Verlauf der Spritzer mit dem Hautbefund abgleichen', 'Sıçrama izlerini lezyon dağılımıyla karşılaştır', 'Compare the splash pattern with the rash'),
      t('Blasen beurteilen und Lichtschutz besprechen', 'Bülleri değerlendir ve güneşten korunmayı konuş', 'Assess blistering and discuss sun protection')
    ],
    reasons: [
      ['morphology', t('Die Streifen folgen einer Flüssigkeitsspur.', 'Çizgiler sıvının akışını izliyor.', 'The streaks trace a liquid trail.')],
      ['history', t('Entscheidend ist die Reihenfolge der Expositionen.', 'Maruziyetlerin sırası önemli.', 'The sequence of exposures matters.')]
    ],
    feedback: t('Was erklärt die Lücke unter dem Armband?', 'Saat kayışının altı neden korunmuş olabilir?', 'What explains the gap under the strap?'),
    result: t('Limettensaft auf der Haut und anschließende UVA-Exposition sprechen für eine Phytophotodermatitis. Die Reaktion ist phototoxisch und erfordert keine Sensibilisierung. Nach Abheilung können dunkle Streifen bleiben.', 'Ciltte misket limonu suyu varken UVA maruziyeti fitofotodermatiti düşündürüyor. Fototoksik reaksiyon için önceden duyarlanma gerekmez. İyileştikten sonra koyu renkli izler kalabilir.', 'Lime juice followed by UVA exposure suggests phytophotodermatitis. This phototoxic reaction requires no prior sensitisation. Dark streaks may persist after healing.'),
    sources: ['https://dermnetnz.org/topics/phytophotodermatitis']
  }),
  visit({
    id: 'sim-712', skill: 'safety', delayDays: 0,
    complaint: t('Seit gestern ist ein Bein heiß und rot.', 'Dünden beri bir bacağım sıcak ve kırmızı.', 'One leg has been hot and red since yesterday.'),
    history: [
      [t('Wie hat es angefangen?', 'Nasıl başladı?', 'How did this start?'),
       t('Erst fror ich, dann kam der rote Fleck.', 'Önce üşüdüm, ardından kızarıklık çıktı.', 'I had chills before the red patch appeared.')],
      [t('Wie stark sind die Schmerzen?', 'Ağrı ne kadar şiddetli?', 'How bad is the pain?'),
       t('Die rote Stelle tut bei Berührung weh. In Ruhe geht es.', 'Kırmızı yere dokununca acıyor. Dinlenirken hafif.', 'The red area is tender. It eases at rest.')],
      [t('Wo ist die Haut verletzt?', 'Cildinizde yara veya çatlak var mı?', 'Any breaks in the skin?'),
       t('Zwischen den Zehen habe ich immer wieder Risse.', 'Ayak parmaklarımın arası sık sık çatlıyor.', 'I keep getting cracks between my toes.')]
    ],
    exam: t('Links am Unterschenkel überwärmtes, hellrotes Ödem mit scharfem, erhabenem Rand. Interdigitale Rhagade. 38,1 °C, Kreislauf stabil, wach und orientiert.', 'Sol bacakta sıcak, parlak kırmızı, kenarı keskin sınırlı ve kabarık ödemli alan. Ayak parmakları arasında ragad. Ateş 38,1 °C, dolaşım stabil, bilinç açık, oryante.', 'Warm bright red swelling with a sharp raised edge on the left lower leg. Toe web fissure. Temperature 38.1 °C, haemodynamically stable, alert and oriented.'),
    actions: [
      t('Jetzt Schweregrad prüfen und Antibiotikatherapie einleiten', 'Hemen şiddeti değerlendir ve antibiyotik tedavisine başla', 'Assess severity and start antibiotics now'),
      t('Bei sofortigem Therapiebeginn den Rand markieren und Kontrolle planen', 'Tedaviye hemen başlarken sınırı işaretle ve kontrol planla', 'Mark the border and arrange review while starting treatment immediately')
    ],
    reasons: [
      ['safety', t('Systemische Beschwerden verändern die Dringlichkeit.', 'Sistemik belirtiler aciliyeti etkiler.', 'Systemic symptoms affect urgency.')],
      ['followup', t('Eine weitere Ausbreitung muss erkennbar sein.', 'Yayılma fark edilebilmeli.', 'Further spread needs to be detectable.')]
    ],
    feedback: t('Was würde eine sofortige Klinikeinweisung erfordern?', 'Hangi bulgu acil hastane sevki gerektirir?', 'What would prompt emergency hospital referral?'),
    result: t('Ein Erysipel ist wahrscheinlich. Der Zehenzwischenraum kann die Eintrittspforte sein. Bei Verschlechterung sofort neu beurteilen, auch bei fehlender Besserung nach zwei bis drei Tagen. Bei unverhältnismäßigem Schmerz an eine nekrotisierende Infektion denken. Bei diesem Verdacht oder Sepsisverdacht sofort in die Klinik.', 'Erizipel olası. Giriş kapısı parmak arası olabilir. Kötüleşme olursa hemen, iki üç gün içinde düzelme başlamazsa tekrar değerlendir. Bulgularla orantısız ağrı nekrotizan enfeksiyonu düşündürür. Bu durumda veya sepsis şüphesinde acilen hastaneye sevk et.', 'Erysipelas is likely. The toe web may be the entry site. Reassess immediately if worsening or if improvement has not begun within two to three days. Disproportionate pain raises concern for necrotising infection. Suspected necrotising infection or sepsis requires emergency hospital referral.'),
    sources: ['https://www.nice.org.uk/guidance/ng141/chapter/Recommendations', 'https://dermnetnz.org/topics/erysipelas']
  }),
  visit({
    id: 'sim-713', skill: 'safety', delayDays: 0,
    complaint: t('Über den Socken kommen ständig neue lila Punkte dazu.', 'Çorap hizasının üstünde sürekli yeni mor noktalar çıkıyor.', 'New purple spots keep appearing above my socks.'),
    history: [
      [t('Wie alt sind die jüngsten Flecken?', 'En yeni lekeler ne zaman çıktı?', 'When did the newest spots appear?'),
       t('Heute früh. Die ersten waren vorgestern da.', 'Bu sabah. İlkleri iki gün önce çıktı.', 'This morning. The first appeared two days ago.')],
      [t('Gibt es Bauchschmerzen oder Gelenkbeschwerden?', 'Karın veya eklem ağrınız var mı?', 'Any abdominal or joint pain?'),
       t('Die Knöchel schmerzen etwas, der Bauch nicht.', 'Ayak bileklerim biraz ağrıyor, karnım ağrımıyor.', 'My ankles ache a little. No abdominal pain.')],
      [t('Hat sich der Urin verändert?', 'İdrarda değişiklik oldu mu?', 'Any change in your urine?'),
       t('Er sieht aus wie sonst.', 'Her zamanki gibi görünüyor.', 'It looks normal.')]
    ],
    exam: t('Beidseits distal an den Unterschenkeln tastbare, nicht wegdrückbare purpurrote Papeln. Afebril, Allgemeinzustand gut.', 'Her iki bacak distalinde basmakla solmayan, ele gelen mor kırmızı papüller. Ateş yok, genel durum iyi.', 'Palpable non-blanching purpuric papules on both distal lower legs. Afebrile and well.'),
    actions: [
      t('Heute Urin, Blutbild und Organwerte prüfen', 'Bugün idrar, hemogram ve organ işlevlerini değerlendir', 'Check urine, blood count and organ function today'),
      t('Parallel zum Organscreening zwei Biopsiestellen wählen', 'Organ taramasıyla birlikte iki biyopsi yeri seç', 'Select two biopsy sites alongside systemic screening')
    ],
    reasons: [
      ['safety', t('Eine Nierenbeteiligung kann unbemerkt bleiben.', 'Böbrek tutulumu sessiz olabilir.', 'Kidney involvement may be silent.')],
      ['morphology', t('Das Läsionsalter beeinflusst die Aussagekraft der Biopsie.', 'Lezyon yaşı biyopsinin tanısal değerini etkiler.', 'Lesion age affects biopsy yield.')]
    ],
    feedback: t('Welche Läsion eignet sich jeweils für Histologie und direkte Immunfluoreszenz?', 'Histoloji ve direkt immünfloresan için hangi lezyonları seçersin?', 'Which lesions would you select for histology and direct immunofluorescence?'),
    result: t('Tastbare Purpura spricht für eine Kleingefäßvaskulitis. Für die Histologie eine 24 bis 48 Stunden alte Papel, für direkte Immunfluoreszenz eine frischere Läsion unter 24 Stunden wählen. Im Urin finden sich hier Blut und Eiweiß. Eine Nierenbeteiligung muss noch heute internistisch abgeklärt werden.', 'Palpabl purpura küçük damar vaskülitini düşündürür. Histoloji için 24–48 saatlik papül, direkt immünfloresan için 24 saatten yeni bir lezyon seç. Bu vakada idrarda kan ve protein saptanıyor. Olası böbrek tutulumu aynı gün dahiliye tarafından değerlendirilmeli.', 'Palpable purpura suggests small-vessel vasculitis. Select a 24–48-hour-old papule for histology and a lesion under 24 hours old for direct immunofluorescence. Here, urine testing reveals blood and protein. Possible kidney involvement needs same-day medical assessment.'),
    sources: ['https://dermnetnz.org/topics/cutaneous-small-vessel-vasculitis']
  }),
  visit({
    id: 'sim-714', skill: 'differential', delayDays: 0,
    complaint: t('Erst war der Mund wund, jetzt geht die Haut am Rücken auf.', 'Önce ağzım yara oldu, şimdi sırtımın derisi soyuluyor.', 'My mouth was sore first. Now the skin on my back is peeling.'),
    history: [
      [t('Wie lange schon?', 'Ne zamandır?', 'For how long?'),
       t('Im Mund seit sechs Wochen, am Rücken seit vier Tagen.', 'Ağzım altı haftadır, sırtım dört gündür.', 'Six weeks in my mouth, four days on my back.')],
      [t('Wie viel trinken Sie?', 'Ne kadar sıvı içebiliyorsunuz?', 'How much can you drink?'),
       t('Heute nur ein paar Schlucke. Alles brennt.', 'Bugün sadece birkaç yudum. Ne içsem yakıyor.', 'A few sips today. Everything stings.')],
      [t('Neue Medikamente in den letzten Wochen?', 'Son haftalarda yeni ilaç kullandınız mı?', 'Any new medicines in recent weeks?'),
       t('Nein, auch nichts Rezeptfreies.', 'Hayır, reçetesiz ilaç da almadım.', 'No, not even over-the-counter medicines.')]
    ],
    exam: t('Ausgedehnte schmerzhafte Erosionen der Wangenschleimhaut. Am Rücken schlaffe Blasen und flache Erosionen mit Resten der Blasendecke. Lippen trocken.', 'Yanak mukozasında yaygın ağrılı erozyonlar. Sırtta gevşek büller ve bül tavanı kalıntılarının eşlik ettiği yüzeysel erozyonlar. Dudaklar kuru.', 'Extensive painful buccal erosions. Flaccid blisters and shallow erosions with remnants of blister roof on the back. Dry lips.'),
    actions: [
      t('Sofort klinisch einweisen und Flüssigkeitsbedarf beurteilen', 'Acil hastane sevki yap ve sıvı ihtiyacını değerlendir', 'Arrange emergency hospital assessment and assess fluid needs'),
      t('Bei der sofortigen Einweisung die Blasendiagnostik abstimmen', 'Acil hastane sevki sırasında büllöz hastalık tetkiklerini koordine et', 'Coordinate blister investigations during emergency referral')
    ],
    reasons: [
      ['safety', t('Die orale Flüssigkeitsaufnahme reicht kaum aus.', 'Ağızdan sıvı alımı çok yetersiz.', 'Oral fluid intake is severely limited.')],
      ['differential', t('Mundbefall und schlaffe Blasen lenken die Diagnostik.', 'Mukoza tutulumu ve gevşek büller tanıya yön verir.', 'Oral involvement and flaccid blisters guide testing.')]
    ],
    feedback: t('Warum reicht eine einzelne Probe aus einer alten Erosion nicht aus?', 'Eski bir erozyondan tek örnek almak neden yetersiz?', 'Why is a single sample from an old erosion insufficient?'),
    result: t('Verdacht auf Pemphigus vulgaris. Die Versorgung bei drohender Austrocknung hat Vorrang. Für die Histologie den Rand einer frischen Blase wählen, für die direkte Immunfluoreszenz separat intakte Haut daneben. Suprabasale Akantholyse und interzelluläre IgG-Ablagerungen stützen hier die Diagnose.', 'Pemfigus vulgaris olası. Öncelik dehidratasyon riskinin yönetimidir. Histoloji için taze bül kenarından, direkt immünfloresan için hemen yanındaki sağlam deriden ayrı örnek al. Bu vakada suprabazal akantoliz ve hücreler arası IgG birikimi tanıyı destekliyor.', 'Suspect pemphigus vulgaris. Address dehydration risk first. Sample the edge of a fresh blister for histology and adjacent intact skin separately for direct immunofluorescence. In this case suprabasal acantholysis and intercellular IgG deposition support the diagnosis.'),
    sources: ['https://doi.org/10.1111/jdv.16752', 'https://www.nhs.uk/conditions/pemphigus-vulgaris/']
  }),
  visit({
    id: 'sim-715', skill: 'differential', delayDays: 0,
    complaint: t('Diese schmerzhaften Knoten verschwinden nicht.', 'Bu ağrılı şişlikler bir türlü geçmiyor.', 'These painful lumps just won’t go away.'),
    history: [
      [t('Wie haben sich die Knoten verändert?', 'Şişlikler nasıl değişti?', 'How have the lumps changed?'),
       t('Seit zwei Monaten kommen neue dazu. Einer ist aufgegangen.', 'İki aydır yenileri çıkıyor. Biri açıldı.', 'New ones have appeared for two months. One broke open.')],
      [t('Welche Medikamente nehmen Sie dauerhaft?', 'Sürekli hangi ilaçları alıyorsunuz?', 'What regular medicines do you take?'),
       t('Seit der Nierentransplantation nehme ich Tacrolimus und Prednisolon.', 'Böbrek naklinden beri takrolimus ve prednizolon kullanıyorum.', 'I take tacrolimus and prednisolone after a kidney transplant.')],
      [t('Was wurde bisher untersucht?', 'Şimdiye kadar hangi tetkikler yapıldı?', 'What tests have you had?'),
       t('Beim normalen Abstrich ist nichts gewachsen.', 'Rutin sürüntü kültüründe üreme olmadı.', 'Nothing grew on the routine swab.')]
    ],
    exam: t('Druckschmerzhafte lividrote Knoten an Schienbeinen und Unterarmen. Ein Knoten ist ulzeriert. Kein Fieber, Kreislauf stabil.', 'Her iki kaval kemiği üzerinde ve ön kollarda basmakla ağrılı, morumsu kırmızı nodüller. Biri ülsere. Ateş yok, dolaşım stabil.', 'Tender violaceous red nodules on the shins and forearms. One is ulcerated. Afebrile and haemodynamically stable.'),
    actions: [
      t('Heute Transplantationsteam und Infektiologie einbeziehen', 'Bugün nakil ekibi ve enfeksiyon hastalıklarına danış', 'Involve transplant and infectious disease teams today'),
      t('Heute mit dem Labor eine tiefe Gewebeentnahme planen', 'Bugün laboratuvarla derin doku örneklemesini planla', 'Coordinate deep tissue sampling with the laboratory today')
    ],
    reasons: [
      ['history', t('Immunsuppression verändert das Erregerspektrum.', 'İmmün baskılanma olası etkenleri değiştirir.', 'Immunosuppression changes the range of likely pathogens.')],
      ['differential', t('Ein Routineabstrich erfasst tiefe Infektionen nicht zuverlässig.', 'Rutin sürüntü derin enfeksiyonları güvenilir biçimde dışlamaz.', 'Routine swabs may miss deep infections.')]
    ],
    feedback: t('Welche Information braucht das Labor noch vor der Biopsie?', 'Biyopsi öncesi laboratuvara hangi şüpheyi bildirmelisin?', 'What should the laboratory know before biopsy?'),
    result: t('Die Knoten erinnern an ein Erythema nodosum. Die Ulzeration unter Immunsuppression verlangt jedoch eine Infektionsabklärung. Gewebe getrennt für Histologie und Mikrobiologie einsenden. Hier zeigt die Biopsie säurefeste Stäbchen, die PCR weist Mycobacterium haemophilum nach. Infektiologie hinzuziehen. Weitere Organherde abklären.', 'Nodüller eritema nodozumu andırıyor. İmmün baskılanma altında ülserasyon enfeksiyon araştırmayı gerektirir. Histoloji ve mikrobiyoloji için ayrı doku örnekleri gönder. Bu vakada biyopside aside dirençli basiller görüldü, PCR ile Mycobacterium haemophilum saptandı. Enfeksiyon hastalıklarına danış. Başka organlarda tutulum araştır.', 'The nodules resemble erythema nodosum. Ulceration during immunosuppression warrants an infection workup. Send separate tissue samples for histology and microbiology. Here biopsy shows acid-fast bacilli and PCR identifies Mycobacterium haemophilum. Involve infectious diseases. Assess for disease at other sites.'),
    sources: ['https://pmc.ncbi.nlm.nih.gov/articles/PMC8218986/', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13424453/']
  })
]
