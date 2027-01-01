import { detailed } from './detailed.mjs'

export default detailed(823, 'differential', 'resident', 'patient', 5, {
  who: "Mann, 54 Jahre|54 yaşında erkek|Man, 54",
  visit: "Vorstellung zur Entfernung|Çıkarma talebi|Removal request",
  opening: "Könnten Sie den Knubbel am Oberschenkel in der Mittagspause rausholen?|Öğle arasında şu uyluğumdaki şişliği alabilir misiniz?|Could you take this lump out of my thigh on my lunch break?",
  answers: [
    "Beim Duschen vor 4 Monaten ertastet.|4 ay önce duşta fark ettim.|Felt it in the shower 4 months ago.",
    "Jetzt sieht man ihn durch die Hose.|Şimdi pantolondan belli oluyor.|Now it shows through my trousers.",
    "Die Hausärztin hat gemessen.|Aile hekimi ölçtü.|My GP measured it.",
    "Keine regelmäßigen Medikamente.|Düzenli ilaç yok.|No regular medication.",
    "Früher wurde am Rücken ein Fettknubbel entfernt.|Eskiden sırtımdan yağ bezesi alındı.|Had a fatty lump removed from my back.",
    "Damals war ich gleich wieder arbeiten.|O zaman hemen işe dönmüştüm.|I went straight back to work last time."
  ],
  probes: [
    ["previous","Was steht im alten Messprotokoll?|Eski ölçüm kaydında ne yazıyor?|What does the earlier measurement say?","Vor 6 Wochen waren es 23 mm.|6 hafta önce 23 mm imiş.|It measured 23 mm at the visit 6 weeks ago.","positive"],
    ["symptoms","Gibt es Schmerzen, Taubheit oder Kraftverlust?|Ağrı, uyuşma veya güç kaybı var mı?|Pain, numbness or weakness?","Nichts davon.|Hiçbiri yok.|None.","negative"],
    ["onset","Gab es dort eine Verletzung?|Orada yaralanma oldu mu?|Injury there?","Keinen Stoß, keinen Bluterguss.|Darbe veya morarma yok.|No knocks or bruising.","negative"],
    ["occupation","Wie arbeiten Sie?|Nasıl bir iş yapıyorsunuz?|What work do you do?","Meist am Schreibtisch.|Genelde masa başı.|Mostly desk work.","neutral"]
  ],
  exam: [
    ["palpation","Konsistenz und Größe prüfen|Kıvamı ve boyutu değerlendirmek|Assess consistency and size","positive","Weiche verschiebliche subkutane Raumforderung, heute 43 mm.|Yumuşak hareketli deri altı kitle, bugün 43 mm.|Soft mobile subcutaneous mass, 43 mm today."],
    ["extent","Tiefengrenze palpieren|Derin sınırı palpe etmek|Palpate deep margin","unknown","Zur Faszie nicht sicher abgrenzbar.|Fasya sınırı net değil.|Relationship to fascia unclear."],
    ["surface","Haut darüber prüfen|Üstteki deriye bakmak|Inspect overlying skin","negative","Keine Rötung, kein Porus.|Kızarıklık veya açıklık yok.|No redness or punctum."]
  ],
  tests: [
    ["later","Dringlicher Weichteilultraschall|İvedi yumuşak doku ultrasonu|Urgent soft tissue ultrasound","unknown","Inhomogen, Kontakt zur Faszie, nicht sicher benigne.|Heterojen, fasya ile temaslı, benignliği belirsiz.|Heterogeneous, abutting fascia, indeterminate.","supported","Sonografie kann kleine zugängliche Tumoren einordnen.|Ultrason küçük erişilebilir kitleleri sınıflamaya yardım eder.|Ultrasound can triage small accessible masses."],
    ["none","Routinemäßige Feinnadelpunktion vor Bildgebung|Görüntüleme öncesi rutin ince iğne aspirasyonu|Routine fine needle aspiration before imaging","unavailable","Keine Probe gewonnen.|Örnek alınmadı.|No sample taken.","unnecessary","Den Biopsieweg erst nach Bildgebung planen.|Biyopsi yolunu görüntülemeden sonra planlayın.|Plan sampling after imaging."]
  ],
  dx: [
    ["supported","Lipom mit atypischem Verlauf|Atipik seyirli lipom|Lipoma with atypical course","Weich und mobil spricht für ein Lipom, dokumentiertes Wachstum verlangt Abklärung.|Yumuşaklık ve hareketlilik lipomu destekler, belgeli büyüme araştırılmalı.|Soft mobility favours lipoma. Documented growth warrants assessment."],
    ["alternative","Abklärungsbedürftiger Weichteiltumor mit Sarkomverdacht|Sarkom kuşkulu yumuşak doku tümörü|Soft tissue tumour suspicious for sarcoma","Wachstum stützt den Verdacht, beweist aber keine Malignität.|Büyüme kuşkuyu destekler ama maligniteyi göstermez.|Growth raises suspicion without proving malignancy."],
    ["incomplete","Organisierendes Hämatom|Organize hematom|Organising haematoma","Trauma fehlt und die Masse nimmt zu.|Travma yok ve kitle büyüyor.|No trauma and the mass is growing."]
  ],
  planPrompt: "Was veranlassen Sie für den Knoten?|Kitle için ne planlarsınız?|What will you arrange for the lump?",
  plan: [
    ["supported","Dringliche Sonografie mit Befundrücklauf|İvedi ultrason ve sonuç takibi|Urgent ultrasound with result tracking","Ein wachsender unklarer Knoten braucht zeitnahe Bildgebung, auch unter 5 cm.|Büyüyen belirsiz kitle 5 cm altında da hızla görüntülenmeli.|An unexplained growing mass needs prompt imaging even under 5 cm."],
    ["alternative","Direkt ans Weichteiltumorzentrum überweisen|Doğrudan yumuşak doku tümörü merkezine sevk|Direct referral to a soft tissue tumour centre","Bei klinischem Verdacht auch direkt sinnvoll.|Klinik şüphede doğrudan sevk de uygun.|Reasonable directly with clinical suspicion."],
    ["unsafe","Ambulante Ausschälung wie beim Rückenknoten|Sırttaki gibi poliklinikte kitleyi çıkarmak|Office removal as for the back lump","Ungeplante Exzision kann die definitive Operation erschweren.|Plansız eksizyon nihai ameliyatı güçleştirebilir.|Unplanned excision can complicate definitive surgery."],
    ["incomplete","Bei Schmerzfreiheit in 3 Monaten messen|Ağrısızsa 3 ay sonra ölçmek|Remeasure in 3 months if painless","Schmerzfreiheit entkräftet Wachstum nicht.|Ağrısız olması büyümenin önemini azaltmaz.|Painless growth still matters."]
  ],
  when: "Nach 5 Tagen|5 gün sonra|After 5 days",
  withResult: "Die Sonografie kann die Raumforderung nicht einordnen. Der Patient bittet um eine Probe noch heute.|Ultrason kitlenin niteliğini gösteremedi. Hasta bugün örnek alınmasını istiyor.|Ultrasound could not classify the mass. He asks for a sample today.",
  review: "Bei der Rücksprache bleibt die Dignität offen. Der Patient möchte morgen operiert werden.|Görüşmede kitlenin niteliği hâlâ belirsiz. Hasta yarın ameliyat istiyor.|At review the nature of the mass remains unclear. He wants surgery tomorrow.",
  rescue: "Vor einem Eingriff bittet die Hausärztin um Rückruf. Der tiefe Rand bleibt unklar.|Girişimden önce aile hekimi arıyor. Derin sınır hâlâ belirsiz.|Before any procedure the GP calls. The deep margin remains unclear.",
  returnPrompt: "Wie gehen Sie bei fortbestehendem Verdacht vor?|Şüphe sürerken nasıl ilerlersiniz?|How do you handle persistent suspicion?",
  follow: [
    ["supported","Zentrum vor Biopsie einbinden|Biyopsiden önce merkezle görüşmek|Involve the centre before biopsy","Bei unklarer Dignität MRT und Gewebegewinnung mit dem Sarkomzentrum planen.|Belirsizlikte MR ve örneklemeyi sarkom merkeziyle planlayın.|For an indeterminate mass coordinate MRI and tissue sampling with a sarcoma centre."],
    ["unsafe","Zunächst lokale offene Probebiopsie|Önce lokal açık biyopsi|Local open biopsy first","Der Zugangsweg beeinflusst spätere Resektionsgrenzen.|Giriş yolu ilerideki rezeksiyon sınırlarını etkiler.|The approach affects subsequent resection margins."],
    ["incomplete","Ultraschall im nächsten Quartal wiederholen|Gelecek çeyrekte ultrasonu yinelemek|Repeat ultrasound next quarter","Der Verdacht bleibt aktuell.|Şüphe güncelliğini koruyor.|Concern is current."],
    ["unnecessary","Erst Ganzkörperstaging anfordern|Önce tüm vücut evrelemesi istemek|Request whole body staging first","Zuerst die lokale Diagnostik koordinieren.|Önce lokal incelemeyi koordine edin.|Coordinate local evaluation first."]
  ],
  objective: "Wachstum vor Exzision bewerten|Eksizyondan önce büyümeyi değerlendirmek|Assess growth before excision",
  clue: "Die dokumentierte Größenzunahme wiegt schwerer als der weiche Tastbefund.|Belgeli büyüme yumuşak kıvamdan daha önemlidir.|Documented enlargement outweighs soft consistency.",
  safety: "Bei neuem Funktionsverlust sofort erneut beurteilen.|Yeni işlev kaybında hemen tekrar değerlendirin.|Reassess immediately for new loss of function.",
  takeaway: "Auch kleine schmerzlose Knoten haben eine Wachstumsgeschichte.|Küçük ağrısız kitlelerde de büyüme öyküsü önemlidir.|Small painless lumps have a growth history too.",
  changes: "Ein stabiler typisch gutartiger Befund erlaubt Beobachtung.|Stabil ve tipik benign bulgu izlenebilir.|Stable typical benign lesions can be observed.",
  reconsider: "Verführt der alte Rückenbefund zum Vergleich?|Sırttaki eski kitle sizi yanıltıyor mu?|Is the previous back lump anchoring you?",
  detail: "Unklare Sonografie beendet die Abklärung nicht.|Belirsiz ultrason incelemeyi sonlandırmaz.|Indeterminate ultrasound does not end the workup.",
  gap: "Wie läuft der lokale dringliche Zuweisungsweg?|Yerel ivedi sevk yolu nedir?|How does local urgent referral work?"
})
