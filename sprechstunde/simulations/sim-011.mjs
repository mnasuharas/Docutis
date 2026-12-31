import { t, visit } from './format.mjs'

export default visit({
  id: 'sim-011', skill: 'differential', delayDays: 0,
  complaint: t("Eine kleine Stelle an der Wade sieht anders aus.", "Baldırımdaki küçük bir lekenin görünümü değişti.", "A small mark on my calf looks different."),
  history: [
    [t("Was hat sich verändert?", "Nesi değişti?", "What has changed?"),
     t("Seit dem Frühjahr ist sie breiter geworden.", "İlkbahardan beri genişledi.", "It’s wider than it was in spring.")],
    [t("Gibt es ältere Aufnahmen mit Größenvergleich?", "Boyutu karşılaştırabileceğimiz eski bir fotoğraf var mı?", "Any older photos that show the size?"),
     t("Nur ein unscharfes Urlaubsbild.", "Sadece net olmayan bir tatil fotoğrafı var.", "Just a blurry holiday photo.")],
    [t("Blutet oder juckt die Stelle?", "Kanama veya kaşıntı var mı?", "Has it bled or itched?"),
     t("Nein, ich spüre nichts.", "Hayır, hiçbir şey hissetmiyorum.", "No, I can’t feel it at all.")]
  ],
  exam: t("5 mm große flache pigmentierte Läsion, überwiegend gleichmäßig hellbraun, an einem Pol dunkler und unregelmäßig begrenzt.", "5 mm çapında yassı pigmentli lezyon. Çoğu homojen açık kahverengi, bir kutbunda daha koyu ve sınırı düzensiz.", "Flat 5 mm pigmented lesion, mostly uniform light brown with a darker irregular margin at one pole."),
  actions: [
    t("Zeitnahe fachärztliche Dermatoskopie sichern", "Gecikmeden uzman dermoskopisi planla", "Arrange prompt specialist dermoscopy"),
    t("Dringliche Abklärung mit Hinweis auf die Veränderung veranlassen", "Değişim öyküsüyle öncelikli değerlendirme iste", "Flag the evolution for expedited assessment"),
    t("Größe und Rand für die rasche Vorstellung dokumentieren", "Hızlı sevk için çapı ve kenarı kaydet", "Record size and border for prompt referral")
  ],
  reasons: [
    ['morphology', t("Ein Randabschnitt weicht vom Gesamtbild ab.", "Bir kenar bölümü genel görünümden farklı.", "One margin differs from the rest.")],
    ['safety', t("Ein kleiner Durchmesser kann trügerisch beruhigen.", "Küçük çap yanıltıcı biçimde güven verebilir.", "Small size can be falsely reassuring.")],
    ['history', t("Erinnerte und gemessene Größe sind zu trennen.", "Hatırlanan boyut ile ölçümü ayırmak gerekir.", "Recalled and measured size differ in evidential value.")]
  ],
  feedback: t("Was wurde gemessen, was nur berichtet?", "Hangi bilgi ölçüme, hangisi anlatıma dayanıyor?", "What was measured and what was reported?"),
  result: t("Ein Nävus bleibt möglich. Berichtetes Wachstum und unregelmäßige Pigmentierung begründen trotz geringer Größe eine dringliche Abklärung auf Melanom. Eine verwertbare Voraufnahme fehlt. Bleibt der Verdacht nach der Dermatoskopie bestehen, wird die Läsion vollständig mit kleinem Sicherheitsabstand exzidiert und histologisch untersucht.", "Nevüs olasılığı sürüyor. Küçük çapa rağmen tarif edilen büyüme ve düzensiz pigmentasyon melanom açısından öncelikli inceleme gerektirir. Karşılaştırılabilir eski görüntü yok. Dermoskopiden sonra şüphe sürüyorsa lezyon küçük bir güvenlik sınırıyla tamamen çıkarılır ve histolojik olarak incelenir.", "A naevus remains possible. Reported growth and uneven pigmentation warrant urgent melanoma assessment despite small size. There is no usable baseline image. If suspicion persists after dermoscopy, the lesion is excised completely with a small margin and examined histologically."),
  sources: [
    "https://derma.de/fileadmin/derma/1_derma.de_WebRoot/Leitlinien/032-052OLl_S3_Praevention-Hautkrebs_2026-11_kl.pdf",
    "https://www.nice.org.uk/guidance/ng12/chapter/recommendations-organised-by-site-of-cancer",
    "https://pubmed.ncbi.nlm.nih.gov/39700658/"
  ]
})
