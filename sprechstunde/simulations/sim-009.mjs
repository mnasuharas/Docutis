import { t, visit } from './format.mjs'

export default visit({
  id: 'sim-009', skill: 'followup', delayDays: 1,
  complaint: t("Abends habe ich oft juckende Schwellungen.", "Akşamları sık sık kaşıntılı kabarıklıklarım oluyor.", "I often get itchy raised patches in the evenings."),
  history: [
    [t("Seit wann kommen die Schübe?", "Ataklar ne zamandır oluyor?", "How long have you had these episodes?"),
     t("Seit neun Wochen fast täglich.", "Dokuz haftadır neredeyse her gün.", "Almost daily for nine weeks.")],
    [t("Wie lange bleibt dieselbe Stelle?", "Tek bir kabarıklık ne kadar kalıyor?", "How long does one individual patch last?"),
     t("Zwei Stunden, dann ist die Haut wieder normal.", "İki saat sonra deri normale dönüyor.", "Two hours, then the skin looks normal again.")],
    [t("Gibt es feste Auslöser oder Schwellungen im Mund?", "Belirli bir tetikleyici veya ağız içinde şişme oldu mu?", "Any consistent triggers or swelling inside your mouth?"),
     t("Mal nach dem Essen, mal davor. Im Mund nie.", "Bazen yemekten önce, bazen sonra. Ağzımda hiç olmadı.", "Sometimes before dinner, sometimes after. Never in my mouth.")]
  ],
  exam: t("Blassrote, erhabene, nicht schuppende Plaques am Rumpf. Keine Purpura.", "Gövdede soluk kırmızı, kabarık, skuamsız plaklar. Purpura yok.", "Pale red raised plaques on the trunk without scale or purpura."),
  actions: [
    t("Reproduzierbare physikalische Reize erfragen", "Tekrarlanabilir fiziksel tetikleyicileri sorgula", "Ask about reproducible physical triggers"),
    t("Aktivität über eine Woche dokumentieren", "Bir haftalık hastalık aktivitesini kaydet", "Record activity over a week"),
    t("Gezielte Basisdiagnostik besprechen", "Sınırlı bir temel inceleme planını konuş", "Discuss a focused baseline workup")
  ],
  reasons: [
    ['history', t("Der zeitliche Zusammenhang schwankt.", "Zaman ilişkisi değişken.", "The timing varies.")],
    ['differential', t("Einzelläsion und Gesamtdauer unterscheiden sich.", "Tek lezyonun süresiyle toplam süre farklı.", "A single wheal lasts far less than the overall illness.")],
    ['communication', t("Die Alltagsbelastung wurde noch nicht erfasst.", "Günlük yaşam yükü henüz bilinmiyor.", "Daily impact remains unclear.")]
  ],
  feedback: t("Welche zwei Zeitspannen würden Sie getrennt dokumentieren?", "Hangi iki süreyi ayrı kaydedersiniz?", "Which two time intervals would you record separately?"),
  result: t("Kurze Quaddeldauer bei Schüben über sechs Wochen passt zu chronischer Urtikaria. Eine spontane Form ist möglich, induzierbare Formen sind noch zu prüfen. Der wechselnde Bezug zum Essen belegt keine Nahrungsmittelallergie. Empfohlen ist nur eine begrenzte Basisdiagnostik, weitere Tests richten sich nach konkreten Hinweisen.", "Altı haftayı aşan ataklarda tek tek kabarıklıkların kısa sürmesi kronik ürtikerle uyumludur. Spontan tip olasıdır, uyarılabilir tipler araştırılmalıdır. Öğünlerle değişken ilişki besin alerjisini kanıtlamaz. Yalnızca sınırlı bir temel inceleme önerilir, ek testleri öykü yönlendirir.", "Short-lived wheals recurring beyond six weeks fit chronic urticaria. Spontaneous disease is possible, but inducible forms need assessment. Inconsistent timing around meals does not establish food allergy. Only a limited baseline workup is recommended, and specific clues should guide further tests."),
  sources: [
    "https://pubmed.ncbi.nlm.nih.gov/37364667/",
    "https://pmc.ncbi.nlm.nih.gov/articles/PMC13466004/"
  ]
})
