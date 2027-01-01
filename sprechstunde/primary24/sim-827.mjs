import { detailed } from './detailed.mjs'

export default detailed(827, 'morphology', 'foundation', 'parent', 3, {
  who: "Junge, 8 Monate|8 aylık erkek bebek|Boy, 8 months",
  visit: "Wickelproblem, mit Mutter|Annesiyle bez bölgesi sorunu|Nappy concern with mother",
  opening: "Beim Wickeln weint er jetzt jedes Mal. Die rote Stelle wird größer.|Artık her alt değiştirmede ağlıyor. Kızarıklık yayılıyor.|He cries every time I change him now. The redness is spreading.",
  answers: [
    "Vor 6 Tagen war nur der Po rot.|6 gün önce sadece poposu kırmızıydı.|Just his bottom was red 6 days ago.",
    "Jetzt sind kleine rote Punkte daneben.|Şimdi yanına minik kırmızı noktalar çıktı.|Now there are little red dots around it.",
    "Zinkpaste bei jedem Wechsel, kaum besser.|Her değişimde çinkolu macun, pek düzelmedi.|Zinc paste at each change, little improvement.",
    "Gerade nur Vitamin D.|Şu an sadece D vitamini.|Just vitamin D now.",
    "Die Ohren sind wieder gut.|Kulakları düzeldi.|His ears are fine again.",
    "Mache ich beim Saubermachen etwas falsch?|Temizlerken yanlış mı yapıyorum?|Am I cleaning him wrong?"
  ],
  probes: [
    ["medication","Was bekam er für die Ohren?|Kulak için ne aldı?|What did he have for his ears?","Antibiotikasaft bis vorgestern. Seither weicher Stuhl.|Evvelsi güne kadar antibiyotik şurup. O zamandan beri dışkısı yumuşak.|Antibiotic syrup until the day before yesterday. Looser stools since.","positive"],
    ["symptoms","Wie sind Temperatur, Trinken und nasse Windeln?|Ateşi, beslenmesi ve ıslak bez sayısı nasıl?|Temperature, feeding and wet nappies?","Kein Fieber, trinkt gut, Windeln wie üblich.|Ateşi yok, iyi emiyor, bezler her zamanki gibi.|No fever, feeds well, usual wet nappies.","negative"],
    ["application","Wie reinigen Sie die Haut?|Nasıl temizliyorsunuz?|How do you clean the skin?","Mit Feuchttüchern, dann rubbele ich sie trocken.|Islak mendille, sonra ovalayarak kuruluyorum.|Wipes, then I rub him dry.","neutral"],
    ["environment","Welche Windeln nehmen Sie?|Hangi bezi kullanıyorsunuz?|Which nappies do you use?","Dieselben Einwegwindeln wie vorher.|Eskisiyle aynı tek kullanımlık bezler.|Same disposable ones as before.","neutral"]
  ],
  exam: [
    ["distribution","Falten und Rand inspizieren|Kıvrımlara ve kenara bakmak|Inspect folds and margins","positive","Kräftiges Erythem bis in die Leistenfalten, peripher Satellitenpapeln und kleine Pusteln.|Kasık kıvrımlarına uzanan yoğun eritem, kenarda uydu papül ve küçük püstüller.|Bright erythema into groin folds with satellite papules and small pustules."],
    ["general","Allgemeinzustand und Hautbarriere prüfen|Genel durumu ve deri bütünlüğünü değerlendirmek|Assess general condition and skin integrity","negative","Wach und zugewandt, keine Blasen oder tiefen Erosionen.|Uyanık ve ilgili, bül veya derin erozyon yok.|Alert and interactive, no blisters or deep erosions."],
    ["mucosa","Mund ansehen|Ağız içine bakmak|Inspect mouth","negative","Keine haftenden weißen Beläge.|Yapışık beyaz plak yok.|No adherent white plaques."]
  ],
  tests: [
    ["now","Direkte Mikroskopie vom Rand|Kenardan direkt mikroskopi|Direct microscopy from edge","positive","Sprosszellen und Pseudohyphen.|Tomurcuklanan mayalar ve psödohifler.|Budding yeasts and pseudohyphae.","conditional","Bei Unsicherheit hilfreich, bei typischem Bild oft entbehrlich.|Şüphede yararlı, tipik görünümde sıklıkla gereksiz.|Helpful if uncertain, often avoidable when typical."],
    ["none","Routinemäßige Stuhlkultur|Rutin dışkı kültürü|Routine stool culture","unavailable","Keine Probe.|Örnek yok.|No sample.","unnecessary","Sie klärt die Hautmorphologie nicht.|Deri görünümünü açıklamaz.|Does not explain the skin pattern."]
  ],
  dx: [
    ["supported","Windeldermatitis mit Candida|Kandidalı bez dermatiti|Candidal nappy dermatitis","Faltenbefall und Satelliten nach Antibiotika sprechen für Candida auf gereizter Haut.|Antibiyotik sonrası kıvrım tutulumu ve uydu lezyonlar tahrişli deride Candida düşündürür.|Fold disease and satellites after antibiotics suggest Candida on irritated skin."],
    ["incomplete","Rein irritative Windeldermatitis|Salt irritan bez dermatiti|Pure irritant nappy dermatitis","Weicher Stuhl reizt, tiefe Falten bleiben dabei eher frei.|Yumuşak dışkı tahriş eder, derin kıvrımlar genelde korunur.|Loose stools irritate, but deep folds are usually spared."],
    ["conditional","Inverse Psoriasis|İnvers psoriasis|Flexural psoriasis","Falten passen, Satellitenpusteln weniger. Bei Persistenz neu prüfen.|Kıvrımlar uyar, uydu püstüller daha az uyar. Sürerse yeniden bakın.|Folds fit, satellite pustules less so. Revisit if persistent."]
  ],
  planPrompt: "Was empfehlen Sie heute?|Bugün ne önerirsiniz?|What do you recommend today?",
  plan: [
    ["supported","Imidazolcreme und Zinkoxid als Barriere|İmidazol krem ve bariyer olarak çinko oksit|Imidazole cream and zinc oxide as a barrier","Die Creme 2-mal täglich dünn, darüber die Zinkschicht. Häufig wechseln, mit Wasser reinigen, trocken tupfen. Die Alterszulassung des Präparats vorher prüfen.|Kremi günde 2 kez ince sürün, üzerine çinko katmanı. Sık değiştirin, suyla temizleyin, tampon yaparak kurutun. Ürünün yaş ruhsatını önceden kontrol edin.|Thin layer of cream 2 times a day, zinc layer on top. Change often, wash with water, pat dry. Check the age licence of the product first."],
    ["alternative","Heute kinderärztlich abgestimmte Lokaltherapie gegen Hefen|Bugün çocuk hekimiyle mayaya yönelik lokal tedavi düzenlemek|Coordinate local antiyeast care with paediatrics today","Auch dabei Hautschutz fortführen.|Bariyer bakımını da sürdürün.|Continue barrier care alongside treatment."],
    ["incomplete","Zinkpaste allein dicker auftragen|Sadece çinkolu macunu daha kalın sürmek|Apply a thicker layer of zinc paste alone","Schutz allein erfasst die Hefekomponente nicht.|Tek başına koruma mayayı hedeflemez.|Barrier alone misses yeast."],
    ["unsafe","Starkes Kortikoid unter der Windel einsetzen|Bez altında güçlü kortikosteroid kullanmak|Use a potent steroid under the nappy","Okklusion erhöht lokale Risiken, die Infektion bleibt unbehandelt.|Oklüzyon yerel riski artırır, enfeksiyon tedavisiz kalır.|Occlusion increases local risks and infection remains untreated."]
  ],
  when: "Nach 3 Tagen|3 gün sonra|After 3 days",
  review: "Die Falten sind blasser. Heute hat er Fieber und trinkt schlecht.|Kıvrımlar soldu. Bugün ateşi var ve az emiyor.|Folds look paler. Today he has fever and feeds poorly.",
  rescue: "Die Rötung hält an. Jetzt hat er Fieber und trinkt schlecht.|Kızarıklık sürüyor. Şimdi ateşli ve az emiyor.|Redness persists. Now fever and poor feeding.",
  returnPrompt: "Wie reagieren Sie auf die Allgemeinsymptome?|Genel belirtilere nasıl yanıt verirsiniz?|How do you handle the systemic symptoms?",
  follow: [
    ["supported","Jetzt akut pädiatrisch untersuchen lassen|Hemen akut pediatrik muayene sağlamak|Arrange urgent paediatric assessment now","Flüssigkeitshaushalt und Infektionsherd sofort beurteilen. Bei Bewusstseinstrübung Notruf.|Hidrasyonu ve enfeksiyon odağını hemen değerlendirin. Bilinç bozulursa acil yardım çağırın.|Assess hydration and infection source now. Call emergency services for impaired consciousness."],
    ["unsafe","Bis zum Ende der Lokaltherapie beobachten|Lokal tedavi bitene dek izlemek|Observe until topical treatment ends","Trinkschwäche erfordert frühere Kontrolle.|Beslenme azalması daha erken kontrol gerektirir.|Poor feeding needs earlier review."],
    ["incomplete","Zuerst ein neues Hautfoto anfordern|Önce yeni deri fotoğrafı istemek|Request a new skin photo first","Ein Foto beurteilt keine Dehydratation.|Fotoğraf sıvı kaybını değerlendirmez.|A photo cannot assess dehydration."],
    ["unsafe","Wegen Fieber auf orale Pilztherapie wechseln|Ateş nedeniyle oral antifungale geçmek|Switch to oral antifungal for fever","Fieber beweist keine invasive Pilzerkrankung.|Ateş invaziv mantarı göstermez.|Fever does not establish invasive fungal disease."]
  ],
  objective: "Windelfalten als Hinweis nutzen|Bez kıvrımlarını ipucu olarak kullanmak|Use nappy folds as a clue",
  clue: "Trotz Barriere breitet sich die Rötung in die Falten aus.|Bariyere rağmen kızarıklık kıvrımlara yayılıyor.|Redness spreads into folds despite barrier care.",
  safety: "Fieber, Trinkschwäche oder Apathie verlangen rasche Beurteilung.|Ateş, az beslenme veya apati hızlı değerlendirme gerektirir.|Fever, poor feeding or listlessness need urgent review.",
  takeaway: "Die Falten helfen bei der Diagnose, das Kind bestimmt die Dringlichkeit.|Kıvrımlar tanıya yardım eder, aciliyeti bebeğin hali belirler.|Folds guide diagnosis. The child sets urgency.",
  changes: "Bei fehlender Besserung Erregerdiagnostik und andere Dermatosen prüfen.|Düzelmezse mikrobiyolojik incelemeyi ve diğer dermatozları değerlendirin.|If persistent consider microbiology and other dermatoses.",
  reconsider: "Wie lässt sich Pflege erklären, ohne Schuld zuzuweisen?|Bakımı suçlamadan nasıl anlatırsınız?|How can you teach care without blame?",
  detail: "Irritation und sekundäre Hefebesiedlung können zusammentreffen.|İrritasyon ve ikincil maya kolonizasyonu birlikte olabilir.|Irritation and secondary yeast colonisation can coexist.",
  gap: "Welche Präparate sind vor Ort für Säuglinge zugelassen?|Yerelde hangi ürünler bebeklerde ruhsatlı?|Which local preparations are licensed for infants?"
})
