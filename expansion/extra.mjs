import { t, visit } from '../sprechstunde/simulations/format.mjs'
export const extra = [
visit({
 id:'sim-716', skill:'history', delayDays:0,
 complaint:t('Jetzt habe ich die Flecken auch an den Fußsohlen.','Şimdi ayak tabanlarımda da lekeler çıktı.','Now the spots are on my soles too.'),
 history:[
 [t('Wie hat es angefangen?','Nasıl başladı?','How did this start?'),t('Vor einer Woche am Rumpf. Es juckt kaum.','Bir hafta önce gövdemde başladı. Pek kaşınmıyor.','On my trunk a week ago. Hardly any itch.')],
 [t('Darf ich nach Sexualkontakten und früheren Beschwerden fragen?','Cinsel temas ve önceki yakınmalarınızı sorabilir miyim?','May I ask about sexual contacts and earlier symptoms?'),t('Ja. Nach einem neuen Kontakt hatte ich eine schmerzlose wunde Stelle, die abheilte.','Evet. Yeni bir partnerden sonra ağrısız bir yara çıktı ve iyileşti.','Yes. After a new partner I had a painless sore that healed.')],
 [t('Veränderungen beim Sehen oder Hören, neurologische Beschwerden?','Görme veya işitme değişikliği, nörolojik yakınma var mı?','Any vision, hearing or neurological changes?'),t('Nein.','Hayır.','No.')]],
 exam:t('Rötlich braune Papeln an Rumpf, Handflächen und Sohlen. Mehrere Lymphknotenregionen vergrößert.','Gövdede, avuçlarda ve tabanlarda kızıl kahverengi papüller. Birden fazla bölgede lenfadenopati.','Red-brown papules on trunk, palms and soles. Lymphadenopathy at multiple sites.'),
 actions:[t('Heute Syphilisserologie veranlassen','Bugün sifiliz serolojisi iste','Arrange syphilis serology today'),t('Dringliche Organbeteiligung gezielt prüfen','Acil organ tutulumunu sorgula ve değerlendir','Check for urgent organ involvement')],
 reasons:[['history',t('Das abgeheilte Ulkus ist relevant.','İyileşen ülser önemli.','The healed ulcer matters.')],['safety',t('Augensymptome ändern die Dringlichkeit.','Göz bulguları aciliyeti değiştirir.','Eye symptoms change urgency.')]],
 feedback:t('Was würde ein neuer Visusverlust ändern?','Yeni görme kaybı yaklaşımını nasıl değiştirir?','What if vision suddenly deteriorates?'),
 result:t('Sekundäre Syphilis ist wahrscheinlich. Treponemalen Test und quantitativen RPR oder VDRL zusammen beurteilen, Vorbehandlung klären. Therapie zeitnah sichern, HIV-Test und Partnerinformation besprechen. Bei Augenbeschwerden sofort augenärztlich abklären.','Sekonder sifiliz olası. Treponemal test ile kantitatif RPR veya VDRL’yi birlikte yorumla, geçmiş tedaviyi sorgula. Gecikmeden tedavi planla, HIV testi ve partner bildirimini konuş. Göz yakınmasında hemen göz değerlendirmesi sağla.','Suspect secondary syphilis. Interpret a treponemal test with quantitative RPR or VDRL and prior treatment. Arrange prompt treatment, HIV testing and partner notification. Ocular symptoms require immediate ophthalmic assessment.'),
 sources:['https://www.cdc.gov/std/treatment-guidelines/syphilis.htm','https://www.cdc.gov/std/treatment-guidelines/p-and-s-syphilis.htm']
}),
visit({
 id:'sim-717',skill:'differential',delayDays:1,
 complaint:t('Unter dem abgehobenen Nagel ist es grün geworden.','Kalkan tırnağımın altı yeşile döndü.','It turned green under my lifting nail.'),
 history:[
 [t('Was machen Sie beruflich?','Ne iş yapıyorsunuz?','What is your job?'),t('Ich spüle in der Kantine.','Yemekhanede bulaşık yıkıyorum.','I wash dishes in a cafeteria.')],
 [t('Was kam zuerst?','Önce ne oldu?','Which came first?'),t('Der Nagel war schon seit Wochen lose.','Tırnağım haftalardır kalkıktı.','The nail had been loose for weeks.')],
 [t('Schmerzen, Fieber oder Rötung?','Ağrı, ateş veya kızarıklık var mı?','Pain, fever or redness?'),t('Nichts davon.','Hiçbiri yok.','None.')]],
 exam:t('Distolaterale Onycholyse mit grünlichem Belag an einem Fingernagel. Nagelfalz reizlos.','Bir el tırnağında distolateral onikoliz ve yeşilimsi birikim. Tırnak kıvrımında inflamasyon yok.','Distolateral onycholysis with green debris in one fingernail. No nail fold inflammation.'),
 actions:[t('Bakteriologische Probe entnehmen','Bakteriyolojik inceleme için örnek al','Collect a bacterial sample'),t('Ursache der Ablösung einschließlich Mykose prüfen','Mantar dahil onikoliz nedenlerini araştır','Investigate the separation, including fungal disease')],
 reasons:[['history',t('Die Ablösung bestand zuerst.','Onikoliz daha önce başlamış.','Separation came first.')],['differential',t('Mischinfektionen sind möglich.','Karma enfeksiyon olabilir.','Mixed infections are possible.')]],
 feedback:t('Erklärt ein Keimnachweis auch die Ablösung?','Üreyen bakteri onikolizi de açıklar mı?','Would a positive culture explain the initial separation?'),
 result:t('Die Kultur ergibt Pseudomonas aeruginosa, passend zum grünen Nagel. Feuchtigkeit und Onycholyse begünstigen die Besiedlung. Die ursprüngliche Ablösung bleibt zu klären. Nagel trocken halten und Verlauf kontrollieren.','Kültürde Pseudomonas aeruginosa üremesi yeşil tırnak sendromunu destekliyor. Nem ve onikoliz kolonizasyonu kolaylaştırır. İlk ayrılmanın nedenini ayrıca araştır. Tırnağı kuru tutmayı öner ve kontrol planla.','Culture grows Pseudomonas aeruginosa, supporting green nail syndrome. Moisture and onycholysis favour colonisation. Investigate the original separation separately. Advise keeping the nail dry and arrange review.'),
 sources:['https://pmc.ncbi.nlm.nih.gov/articles/PMC5527843/','https://pmc.ncbi.nlm.nih.gov/articles/PMC9452826/']
}),
visit({
 id:'sim-718',skill:'safety',delayDays:0,
 complaint:t('Der Streifen am Daumen wird breiter.','Başparmağımdaki çizgi genişliyor.','The stripe on my thumbnail is widening.'),
 history:[
 [t('Seit wann?','Ne zamandır?','How long?'),t('Seit sechs Monaten, ich bin 54.','Altı aydır, 54 yaşındayım.','Six months. I’m 54.')],
 [t('Gab es eine Verletzung?','Darbe oldu mu?','Any injury?'),t('Ich habe mich mal gestoßen, weiß aber nicht mehr wann.','Bir kez çarptım ama zamanını hatırlamıyorum.','I knocked it once but can’t remember when.')],
 [t('Andere Nägel betroffen?','Başka tırnakta var mı?','Other nails affected?'),t('Nein, nur hier.','Hayır, sadece burada.','No, just this one.')]],
 exam:t('Einzelne braun-schwarze Längsbande, proximal breiter. Dermatoskopisch ungleich breite Linien mit wechselnden Abständen.','Proksimalde genişleyen tek kahverengi-siyah longitudinal bant. Dermoskopide çizgilerin genişliği ve aralıkları düzensiz.','Single brown-black longitudinal band widening proximally. Dermoscopy shows lines of uneven width and spacing.'),
 actions:[t('Dringlich zur gezielten Nagelbiopsie überweisen','Hedefli tırnak biyopsisi için gecikmeden sevk et','Refer urgently for targeted nail biopsy'),t('Nagelfalze dokumentieren und sofort Biopsie organisieren','Tırnak kıvrımlarını belgele ve hemen biyopsi düzenle','Document folds and organise biopsy without delay')],
 reasons:[['morphology',t('Die Bande wird proximal breiter.','Bant proksimalde genişliyor.','The band widens proximally.')],['safety',t('Ein Stoß schließt Malignität nicht aus.','Travma maligniteyi dışlamaz.','Trauma cannot exclude malignancy.')]],
 feedback:t('Welche Frage kann die Dermatoskopie nicht abschließend beantworten?','Dermoskopi hangi soruyu kesin yanıtlayamaz?','Which question can dermoscopy not settle?'),
 result:t('Verdacht auf ein Melanom des Nagelapparats. Ein Nävus bleibt möglich. Die Veränderung verlangt eine fachgerechte, gezielte Biopsie einschließlich des Matrixursprungs. Keine Entwarnung allein wegen eines Traumas. Histologie steht aus.','Tırnak ünitesi melanomu şüphesi var. Nevüs de olası. Değişen bant, matriksteki kökeni içeren hedefli uzman biyopsisi gerektiriyor. Travma öyküsüyle yetinme. Histoloji henüz yok.','Suspect nail unit melanoma. A naevus remains possible. This changing band warrants expert targeted biopsy including its matrix origin. Trauma alone is not reassuring. Histology is pending.'),
 sources:['https://dermnetnz.org/topics/melanoma-of-the-nail-unit','https://dermnetnz.org/topics/nail-matrix-biopsy']
})]
