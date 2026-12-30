import { t, visit } from './format.mjs'

export default visit({
  id: 'sim-005', skill: 'history', delayDays: 2,
  complaint: t("Ich bin 34 und verliere beim Waschen büschelweise Haare.", "34 yaşındayım, yıkarken saçım tutam tutam dökülüyor.", "I’m 34 and my hair comes out in handfuls in the shower."),
  history: [
    [t("Seit wann und an welchen Stellen?", "Ne zamandır, hangi bölgelerde?", "When did it start and where?"),
     t("Seit sechs Wochen am ganzen Kopf.", "Altı haftadır başımın her yerinde.", "All over for six weeks.")],
    [t("Was war in den Monaten vor Beginn anders?", "Başlamadan önceki aylarda neler değişti?", "What changed in the months before it started?"),
     t("Etwa drei Monate davor hatte ich hohes Fieber.", "Dökülme başlamadan yaklaşık üç ay önce yüksek ateşim vardı.", "I had a high fever about three months before the shedding.")],
    [t("Ist Ihnen schon vorher etwas am Scheitel aufgefallen?", "Öncesinde saç ayrım çizginiz nasıldı?", "What was your parting like before this?"),
     t("Er wird schon seit zwei Jahren breiter.", "İki yıldır genişliyor.", "It’s been widening for two years.")]
  ],
  exam: t("Diffus verminderte Dichte, mittig betont. Follikelöffnungen erhalten, keine umschriebenen kahlen Herde.", "Orta hatta belirgin diffüz seyrelme. Folikül ağızları korunmuş, sınırlı alopesik alan yok.", "Diffuse thinning accentuated centrally. Follicular openings preserved, no discrete bald patches."),
  actions: [
    t("Auslöser und Medikamente zeitlich ordnen", "Tetikleyici ve ilaçların zamanını belirle", "Build a timeline of triggers and medicines"),
    t("Scheitel und Hinterkopf trichoskopisch vergleichen", "Orta hat ile oksipital bölgeyi trikoskopide karşılaştır", "Compare central and occipital scalp by trichoscopy"),
    t("Hinweise auf Eisenmangel oder Schilddrüsenstörung erfragen", "Demir eksikliği ve tiroit belirtilerini sorgula", "Ask about iron deficiency and thyroid symptoms")
  ],
  reasons: [
    ['differential', t("Zwei Prozesse könnten überlappen.", "İki süreç örtüşebilir.", "Two processes might overlap.")],
    ['morphology', t("Die Verteilung liefert einen eigenen Hinweis.", "Dağılım ayrı bir ipucu sunuyor.", "Distribution offers an independent clue.")],
    ['communication', t("Die sichtbare Ausdünnung könnte besonders belasten.", "Görünür seyrelme kaygı yaratabilir.", "Visible thinning may be the main concern.")]
  ],
  feedback: t("Welche Zeitangabe spricht gegen eine gemeinsame Ursache?", "Hangi süre tek bir açıklamaya sığmıyor?", "Which detail in the timeline argues against a single cause?"),
  result: t("Der Abstand von etwa drei Monaten zum Fieber passt zu einem telogenen Effluvium, beweist es aber nicht. Der schon früher breitere Scheitel spricht für eine mögliche zusätzliche androgenetische Alopezie. Erhaltene Follikelöffnungen sprechen gegen eine vernarbende Alopezie. Trichoskopie und gezielte Laborwerte stehen noch aus.", "Ateşle dökülme arasındaki yaklaşık üç aylık süre telogen effluvium ile uyumludur ama kanıt değildir. Daha önce genişlemiş saç ayrımı, eşlik eden bir androgenetik alopesi olasılığını düşündürür. Folikül ağızlarının korunmuş olması skarlı alopesi aleyhinedir. Trikoskopi ve hedefe yönelik laboratuvar tetkikleri henüz yapılmadı.", "The gap of about three months after the fever fits telogen effluvium but does not prove it. The parting that widened earlier suggests possible coexisting androgenetic alopecia. Preserved follicular openings argue against scarring alopecia. Trichoscopy and targeted laboratory tests are still outstanding."),
  sources: [
    "https://cdn.bad.org.uk/uploads/2021/12/14161411/Telogen-effluvium-PIL-Oct-2025.pdf",
    "https://pmc.ncbi.nlm.nih.gov/articles/PMC4576621/",
    "https://pmc.ncbi.nlm.nih.gov/articles/PMC2938574/",
    "https://pmc.ncbi.nlm.nih.gov/articles/PMC13340995/"
  ]
})
