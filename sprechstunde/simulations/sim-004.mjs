import { t, visit } from './format.mjs'

export default visit({
  id: 'sim-004', skill: 'followup', delayDays: 2,
  complaint: t("Die kleinen Stellen stören mich bei der Arbeit.", "Küçük lekeler işimi zorlaştırıyor.", "These small patches interfere with work."),
  history: [
    [t("Was fällt Ihnen konkret schwer?", "Özellikle hangi iş zor geliyor?", "Which task is difficult?"),
     t("Beim Klavierspielen platzen die Fingerkuppen auf.", "Piyano çalarken parmak uçlarım yarılıyor.", "My fingertips split when I play piano.")],
    [t("Wie geht es den Gelenken morgens?", "Sabahları eklemleriniz nasıl?", "How do your joints feel in the morning?"),
     t("Keine Steifigkeit, nur die Haut schmerzt.", "Tutukluk yok, sadece derim acıyor.", "No stiffness, just sore skin.")],
    [t("Gibt es noch andere Stellen?", "Başka nerede var?", "Where else have you noticed it?"),
     t("Hinter den Ohren und an den Ellbogen.", "Kulak arkasında ve dirseklerde.", "Behind my ears and on my elbows.")]
  ],
  exam: t("Scharf begrenzte, silbrig schuppende Plaques an beiden Ellenbogen. Fissuren der Fingerbeeren, einzelne Nagelgrübchen.", "Her iki dirsekte keskin sınırlı, gümüşi skuamlı plaklar. Parmak uçlarında fissürler, tırnaklarda birkaç çukurcuk.", "Well-demarcated plaques with silvery scale on both elbows. Fissured finger pads and a few nail pits."),
  actions: [
    t("Hautbefall und Nägel systematisch erfassen", "Deri ve tırnak tutulumunu kaydet", "Map skin and nail involvement"),
    t("Gelenksymptome strukturiert erfragen", "Eklem belirtilerini sistemli sorgula", "Screen for joint symptoms"),
    t("Alltagsbelastung mit dem DLQI erfassen", "DLQI ile günlük yaşam yükünü ölç", "Assess daily impact with the DLQI")
  ],
  reasons: [
    ['communication', t("Die Berufsausübung könnte gefährdet sein.", "Mesleğini sürdürmesi zorlaşabilir.", "The ability to work may be at risk.")],
    ['safety', t("Gelenkbeteiligung hätte eigene Konsequenzen.", "Eklem tutulumu yaklaşımı değiştirir.", "Joint disease would change the plan.")],
    ['morphology', t("Nicht alle Areale müssen dieselbe Ursache haben.", "Her bölgenin nedeni aynı olmayabilir.", "Different sites may have different causes.")]
  ],
  feedback: t("Welche Einschränkung würde eine reine Flächenangabe übersehen?", "Sadece alanı ölçmek hangi kısıtlılığı gözden kaçırır?", "What limitation would a surface estimate miss?"),
  result: t("Ellenbogen und Nägel passen zu Psoriasis. An den Fingern ist auch ein Handekzem möglich. Vor der Einstufung fehlen Gesamtausdehnung und Lebensqualität. Funktionell wichtige Areale können trotz kleiner Fläche schwer wiegen.", "Dirsek ve tırnak bulguları psoriazisi destekler. Parmaklarda el egzaması da olabilir. Toplam alan ve yaşam kalitesi değerlendirilmeden şiddet belirlenemez. Küçük bir tutulum işlevi ciddi etkileyebilir.", "Elbows and nails suggest psoriasis. Hand eczema could contribute to the fissures. Overall extent and quality of life still need assessment. A small area can carry a high functional burden."),
  sources: [
    "https://register.awmf.org/assets/guidelines/013-053l_S2k_Diagnostik-Praevention-Therapie-Handekzem_2023-05.pdf",
    "https://pmc.ncbi.nlm.nih.gov/articles/PMC12800869/",
    "https://www.nice.org.uk/guidance/cg153/chapter/recommendations"
  ]
})
