import { detailed } from './detailed.mjs'

export default detailed(826, 'morphology', 'resident', 'parent', 3, {
  who: "Junge, 14 Jahre|14 yaşında erkek çocuk|Boy, 14",
  visit: "Mit dem Vater|Babasıyla|With his father",
  opening: "Beim Friseur ist der Kamm an der kahlen Stelle hängen geblieben. Da ist jetzt so ein Knopf.|Berberde tarak saçsız yere takıldı. Orada şimdi düğme gibi bir şey var.|The comb caught on his bald patch at the barber's. There's a little button there now.",
  answers: [
    "Die gelbliche Stelle hat er seit Geburt.|Sarımsı alan doğuştan var.|The yellowish patch was there at birth.",
    "Seit der Pubertät ist sie insgesamt rauer.|Ergenlikten beri geneli daha pütürlü.|The whole patch got rougher at puberty.",
    "Als Kind wurde nur kontrolliert.|Küçükken sadece takip edildi.|Just checkups as a child.",
    "Keine.|Yok.|None.",
    "Er ist gesund.|Sağlıklı.|He's well.",
    "Er will keine größere kahle Stelle.|Saçsız alan büyüsün istemiyor.|He doesn't want a bigger bald patch."
  ],
  probes: [
    ["onset","Seit wann gibt es diese einzelne Erhebung?|Bu tek kabarıklık ne zamandır var?|When did the individual bump appear?","Erst seit 5 Wochen, schon vor dem Friseur.|Sadece 5 haftadır, berberden önce de vardı.|Only 5 weeks ago, before the haircut.","positive"],
    ["symptoms","Wann hat es geblutet?|Ne zaman kanadı?|When did it bleed?","Gestern war auch ohne Kämmen Blut am Kissen.|Dün taramadan da yastıkta kan vardı.|Yesterday there was blood on his pillow even without combing.","positive"],
    ["previous","Wurde eine Probe entnommen?|Örnek alındı mı?|Was it sampled?","Nein, nie.|Hayır, hiç.|No, never.","negative"],
    ["family","Gibt es in der Familie ähnliche Stellen?|Ailede benzer yerler var mı?|Similar patches in the family?","Nein.|Hayır.|No.","negative"]
  ],
  exam: [
    ["primary","Grundfläche und Knoten getrennt ansehen|Zemin ve nodülü ayrı incelemek|Inspect background and nodule separately","positive","Haarlose gelborange verruköse Plaque am Scheitel mit einzelnem rosa Knoten.|Tepe bölgesinde saçsız sarı turuncu verrüköz plak ve tek pembe nodül.|Hairless yellow-orange verrucous plaque at vertex with one pink nodule."],
    ["surface","Oberfläche vergrößern|Yüzeyi büyüterek incelemek|Magnify surface","positive","Nur der Knoten trägt eine Blutkruste.|Sadece nodülde kanlı krut var.|Blood crust confined to nodule."],
    ["nodes","Regionale Lymphknoten tasten|Bölgesel lenf düğümlerine bakmak|Palpate regional nodes","negative","Keine auffälligen Lymphknoten.|Patolojik düğüm yok.|No abnormal nodes."]
  ],
  tests: [
    ["now","Alte Aufnahme vergleichen|Eski görüntüyü kıyaslamak|Compare previous photograph","positive","Die Plaque war rau, der Knoten fehlte.|Plak pütürlüydü, nodül yoktu.|Rough plaque, no nodule then.","supported","Der Vergleich trennt diffuse Reifung von fokaler Änderung.|Karşılaştırma yaygın olgunlaşmayı odaksal değişimden ayırır.|Comparison distinguishes diffuse maturation from focal change."],
    ["none","Routineabstrich der trockenen Kruste|Kuru kruttan rutin sürüntü|Routine dry crust swab","unavailable","Kein Sekret.|Akıntı yok.|No discharge.","unnecessary","Ein Abstrich typisiert keinen Tumor.|Sürüntü tümör tipini göstermez.|A swab cannot classify a tumour."]
  ],
  dx: [
    ["supported","Nävus sebaceus mit neuem Zweittumorverdacht|İkincil tümör kuşkulu nevüs sebaseus|Sebaceous naevus with possible secondary tumour","Angeborene haarlose Plaque spricht für Nävus sebaceus. Der neue Knoten bleibt unklar.|Doğuştan saçsız plak nevüs sebaseusu destekler. Yeni nodül belirsiz.|Congenital hairless plaque suggests sebaceous naevus. The nodule remains unclassified."],
    ["incomplete","Gleichmäßige pubertäre Verdickung eines Organnävus|Organ nevüsünde homojen pubertal kalınlaşma|Uniform pubertal thickening of an organoid naevus","Die Grundfläche passt, der einzelne blutende Knoten nicht.|Zemin uyar, kanayan tek nodül uymaz.|Fits the background, not the bleeding focal nodule."],
    ["incomplete","Verletzungsbedingtes Granulationsgewebe|Travmatik granülasyon dokusu|Traumatic granulation tissue","Der Knoten bestand vor dem Kämmen.|Nodül taramadan önce vardı.|The bump preceded comb trauma."]
  ],
  planPrompt: "Wie klären Sie die Veränderung ab?|Değişikliği nasıl araştırırsınız?|How will you investigate the change?",
  plan: [
    ["supported","Zeitnahe gezielte Histologie des Knotens|Nodülün gecikmeden hedefli histolojisi|Prompt targeted histology of the nodule","Eine neue umschriebene Wucherung benötigt Gewebediagnostik. Meist sind Zweittumoren gutartig.|Yeni sınırlı büyüme doku tanısı gerektirir. İkincil tümörler çoğunlukla benigndir.|New focal growth needs tissue diagnosis. Most secondary tumours are benign."],
    ["alternative","Zeitnah dermatochirurgisch zur Exzisionsplanung vorstellen|Eksizyon planı için hızla dermatocerrahiye sevk etmek|Prompt dermatologic surgery referral for excision planning","Geeignet bei gesicherter histologischer Abklärung.|Histolojik inceleme sağlanırsa uygun.|Reasonable if histology is ensured."],
    ["incomplete","Nach Ende der Pubertät erneut fotografieren|Ergenlik bitince tekrar fotoğraflamak|Repeat photography after puberty","Das wäre bei stabiler Plaque eher vertretbar.|Stabil plakta daha uygun olabilir.|More defensible for a stable plaque."],
    ["unsafe","Störenden Anteil oberflächlich vereisen|Rahatsız eden kısmı yüzeyel dondurmak|Freeze the protruding part superficially","Das würde diagnostisches Gewebe zerstören.|Tanısal dokuyu yok eder.|Would destroy diagnostic tissue."]
  ],
  when: "Nach 3 Tagen|3 gün sonra|After 3 days",
  review: "Vor dem Eingriff fragt der Junge, ob die ganze Stelle wegmuss.|İşlem öncesi çocuk tüm alanın alınıp alınmayacağını soruyor.|Before surgery he asks whether the whole patch must go.",
  rescue: "Noch vor einer Behandlung ruft er an. Kann die Grundfläche bleiben?|Tedavi öncesi arıyor. Zemindeki plak kalabilir mi?|Before treatment he calls. Can the background patch stay?",
  returnPrompt: "Was erklären Sie dem Jugendlichen?|Gence ne anlatırsınız?|What do you explain to him?",
  follow: [
    ["supported","Knoten klären, Umfang gemeinsam planen|Nodülü aydınlatıp kapsamı birlikte planlamak|Assess the nodule and agree on extent together","Befund, Narbenrisiko und Wunsch des Jugendlichen bestimmen mit, ob die ganze Plaque entfernt wird.|Tüm plağın çıkarılmasında bulgu, skar riski ve gencin isteği rol oynar.|Findings, scarring risk and his wishes inform whether to remove the whole plaque."],
    ["incomplete","Haarerhalt durch oberflächliche Abtragung versprechen|Yüzeyel işlemle saçın korunacağını vaat etmek|Promise hair preservation with superficial removal","Oberflächliche Verfahren können Anteile zurücklassen.|Yüzeyel işlemler kalıntı bırakabilir.|Superficial procedures can leave residual tissue."],
    ["unsafe","Wegen Blutung breite Tumorresektion ankündigen|Kanama nedeniyle geniş tümör rezeksiyonu bildirmek|Announce wide resection because of bleeding","Blutung bestimmt weder Typ noch Resektionsrand.|Kanama tip veya cerrahi sınırı belirlemez.|Bleeding determines neither type nor margin."],
    ["incomplete","Bis zur Volljährigkeit jede Probe verschieben|Tüm örneklemeyi erişkinliğe ertelemek|Postpone all sampling until adulthood","Wahloperation und diagnostische Probe unterscheiden.|Elektif işlem ile tanısal örneği ayırın.|Distinguish elective surgery from diagnostic sampling."]
  ],
  objective: "Fokale Änderung erkennen|Odaksal değişimi tanımak|Recognise focal change",
  clue: "Eine Plaque reift diffus, ein einzelner Knoten wächst neu.|Plak yaygın olgunlaşıyor, tek nodül yeni büyüyor.|A plaque matures diffusely while one new nodule grows.",
  safety: "Spontane Blutung erhöht den Abklärungsbedarf.|Kendiliğinden kanama inceleme gereğini artırır.|Spontaneous bleeding adds urgency.",
  takeaway: "Den neuen Anteil getrennt beurteilen.|Yeni kısmı ayrıca değerlendirin.|Assess the new component separately.",
  changes: "Ohne fokale Änderung ist Verlaufskontrolle möglich.|Odaksal değişim yoksa izlem mümkün.|Observation is possible without focal change.",
  reconsider: "Passt der Zeitpunkt zum vermuteten Trauma?|Zamanlama varsayılan travmaya uyuyor mu?|Does the timing fit the assumed trauma?",
  detail: "Auch gutartige Adnextumoren können klinisch auffallen.|Benign adneks tümörleri de klinik olarak dikkat çekebilir.|Benign adnexal tumours can also look striking.",
  gap: "Welche Entnahmetechnik schützt die spätere Rekonstruktion?|Hangi örnekleme yöntemi sonraki rekonstrüksiyonu korur?|Which sampling technique preserves reconstructive options?"
})
