import { t, visit } from './format.mjs'

export default visit({
  id: 'sim-004', skill: 'followup', delayDays: 2,
  complaint: t("Die kleinen Stellen stören mich bei der Arbeit.", "Derimdeki bu küçük yerler işimi zorlaştırıyor.", "These small patches interfere with work."),
  history: [
    [t("Was fällt Ihnen konkret schwer?", "Özellikle hangi iş zor geliyor?", "Which task is difficult?"),
     t("Beim Klavierspielen platzen die Fingerkuppen auf.", "Piyano çalarken parmak uçlarım yarılıyor.", "My fingertips split when I play piano.")],
    [t("Wie geht es den Gelenken morgens?", "Sabahları eklemleriniz nasıl?", "How do your joints feel in the morning?"),
     t("Keine Steifigkeit, nur die Haut schmerzt.", "Tutukluk yok, sadece derim acıyor.", "No stiffness, just sore skin.")],
    [t("Gibt es noch andere Stellen?", "Başka nerede var?", "Where else have you noticed it?"),
     t("Hinter den Ohren und an den Ellenbogen.", "Kulak arkasında ve dirseklerde.", "Behind my ears and on my elbows.")]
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
  result: t("Ellenbogen und Nägel passen zu Psoriasis. An den Fingern kann zusätzlich ein Handekzem bestehen. Für die Einstufung fehlen Gesamtausdehnung und Lebensqualität. Auch eine kleine Fläche kann als mittelschwer bis schwer gelten, wenn sichtbare Areale, Handflächen oder mehrere Fingernägel ausgeprägt betroffen sind. Nagelbefall ist mit einem höheren Risiko für Psoriasisarthritis verbunden.", "Dirsek ve tırnak bulguları psoriazisle uyumlu. Parmaklarda ayrıca el egzaması bulunabilir. Şiddeti belirlemek için toplam alan ve yaşam kalitesi eksik. Görünür bölgeler, avuç içleri veya birden fazla el tırnağı belirgin tutulmuşsa küçük bir alan da orta-ağır sayılabilir. Tırnak tutulumu daha yüksek psoriatik artrit riskiyle ilişkilidir.", "Elbows and nails fit psoriasis. Hand eczema may also be present on the fingers. Overall extent and quality of life are missing for grading. A small area can still count as moderate to severe when visible sites, palms or several fingernails are markedly affected. Nail involvement is associated with a higher risk of psoriatic arthritis."),
  sources: [
    "https://derma.de/fileadmin/user_upload/Leitlinien_Handouts_und_LL/013-053l_S2k_Diagnostik-Praevention-Therapie-Handekzem_2023-05.pdf",
    "https://pmc.ncbi.nlm.nih.gov/articles/PMC12800869/",
    "https://derma.de/fileadmin/user_upload/Leitlinien_Handouts_und_LL/013-001l_S3_Therapie-Psoriasis-vulgaris_2025-08-komprimiert.pdf",
    "https://www.nice.org.uk/guidance/cg153/chapter/recommendations"
  ]
})
