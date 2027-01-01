import { t, visit } from './format.mjs'

export default visit({
  id: 'sim-001', skill: 'communication', delayDays: 1,
  complaint: t("Mit 19 immer noch Pickel, trotz Gel.", "19 yaşındayım, jel kullanıyorum ama hâlâ sivilcelerim var.", "I’m 19 and still breaking out despite using a gel."),
  history: [
    [t("Wie lief das letzte Woche mit dem Gel?", "Geçen hafta jeli nasıl kullandınız?", "Talk me through last week with the gel."),
     t("Zweimal abends, nur auf die roten Stellen.", "İki akşam, sadece kızaran yerlere sürdüm.", "On two evenings, just on the red spots.")],
    [t("Was erschwert die Anwendung?", "Uygulamayı zorlaştıran ne?", "What gets in the way?"),
     t("Es brennt. Seit drei Wochen steht die Tube im Bad.", "Yakıyor. Tüp üç haftadır banyoda duruyor.", "It stings. The tube has been in my bathroom for three weeks.")],
    [t("Was belastet Sie am meisten?", "En çok ne rahatsız ediyor?", "What bothers you most?"),
     t("Vor Fotos drücke ich mich inzwischen.", "Artık fotoğraf çektirmekten kaçınıyorum.", "I’ve started avoiding photos.")]
  ],
  exam: t("Offene und geschlossene Komedonen, einzelne entzündliche Papeln, trockene Wangen.", "Açık ve kapalı komedonlar, birkaç inflamatuvar papül ve yanaklarda kuruluk.", "Open and closed comedones, scattered inflammatory papules and dry cheeks."),
  actions: [
    t("Anwendung am Präparat durchgehen", "Ürün üzerinden uygulamayı gözden geçir", "Review application using the actual product"),
    t("Narbenrisiko und Ausdehnung erfassen", "Yaygınlığı ve iz riskini değerlendir", "Assess extent and risk of scarring"),
    t("Belastung und Behandlungsziel klären", "Günlük etkisini ve hedefi konuş", "Explore distress and treatment goals")
  ],
  reasons: [
    ['history', t("Die tatsächliche Anwendung ist wichtig.", "Ürünün nasıl kullanıldığı önemli.", "Actual use matters here.")],
    ['safety', t("Reizung kann die Anwendung begrenzen.", "Tahriş kullanımı kısıtlayabilir.", "Irritation may limit use.")],
    ['followup', t("Ich brauche einen Maßstab für den Verlauf.", "İzlem için bir ölçüte ihtiyacım var.", "I need a benchmark for review.")]
  ],
  feedback: t("Welche Annahme steckt in „trotz Gel“?", "“Jele rağmen” derken neyi varsayıyoruz?", "What does “despite the gel” assume?"),
  result: t("Komedonen sprechen für Akne. Zwei punktuelle Anwendungen in der letzten Woche belegen kein Therapieversagen. Vor einer Empfehlung Packung, Wirkstoff, Stärke, Verträglichkeit und mögliche Schwangerschaft klären. Aus der Bezeichnung Gel allein lässt sich kein Anwendungsplan ableiten.",
    "Komedonlar akneyi düşündürüyor. Geçen hafta iki kez noktasal uygulama tedavi başarısızlığını göstermez. Öneride bulunmadan önce kutuyu, etken maddeyi, konsantrasyonu, toleransı ve gebelik olasılığını değerlendirin. Sadece jel denmesi kullanım planı belirlemek için yeterli değildir.",
    "Comedones favour acne. Two spot applications last week do not establish treatment failure. Check the pack, ingredient, strength, tolerability and pregnancy possibility before advising on use. The word gel alone cannot determine a regimen."),
  sources: [
    "https://derma.de/fileadmin/derma/1_derma.de_WebRoot/Leitlinien/013-017l_S2k_Therapie-Akne_2026-08_compressed.pdf",
    "https://www.nice.org.uk/guidance/ng198/chapter/Recommendations"
  ]
})
