import { t, visit } from './format.mjs'

export default visit({
  id: 'sim-006', skill: 'differential', delayDays: 1,
  complaint: t("Unser Sechsjähriger kratzt sich nachts wach.", "Altı yaşındaki oğlumuz geceleri kaşınarak uyanıyor.", "Our six-year-old wakes up scratching."),
  history: [
    [t("Wo hat es angefangen?", "Nerede başladı?", "Where did it start?"),
     t("Vor zwei Wochen an den Handgelenken, jetzt auch am Bauch.", "İki hafta önce bileklerde, şimdi karnında da var.", "At the wrists two weeks ago, now on his tummy too.")],
    [t("Wer hat engen Hautkontakt mit ihm?", "Kimlerle yakın ten teması oluyor?", "Who has close skin contact with him?"),
     t("Seine Schwester schläft oft bei ihm. Sie kratzt sich jetzt auch.", "Ablası sık sık yanında uyuyor. O da kaşınmaya başladı.", "His sister often shares his bed. She’s itchy too.")],
    [t("Gab es früher ähnliche Beschwerden?", "Daha önce benzeri oldu mu?", "Anything like this before?"),
     t("Im Winter sind die Armbeugen oft trocken.", "Kışın dirsek içleri sık kurur.", "His elbow creases often get dry in winter.")]
  ],
  exam: t("Exkoriierte Papeln interdigital, volar an den Handgelenken und periumbilikal. Trockene Ellenbeugen. Keine sicheren Gänge.", "Parmak aralarında, el bileklerinin iç yüzünde ve göbek çevresinde ekskoriye papüller. Dirsek içleri kuru. Belirgin tünel seçilmiyor.", "Excoriated papules in finger webs, on flexor wrists and around the umbilicus. Dry elbow creases. No clear burrows."),
  actions: [
    t("Verdächtige Stellen dermatoskopisch prüfen", "Şüpheli alanlara dermoskopi uygula", "Examine suspicious sites with dermoscopy"),
    t("Enge Kontakte zeitlich zuordnen", "Yakın temasların zamanını belirle", "Establish timing of close contacts"),
    t("Weitere Hautregionen mit Einverständnis ansehen", "İzin alarak diğer bölgeleri incele", "Examine other sites with permission")
  ],
  reasons: [
    ['history', t("Die Beschwerden häufen sich im Haushalt.", "Ev içinde benzer yakınmalar var.", "Symptoms cluster at home.")],
    ['communication', t("Die Familie braucht einen gemeinsamen Plan.", "Aile için ortak bir plan gerekiyor.", "The family needs a coordinated plan.")],
    ['morphology', t("Kratzspuren verdecken die Primäreffloreszenz.", "Kaşıma izleri ilk lezyonu gizleyebilir.", "Scratching can obscure the primary lesion.")]
  ],
  feedback: t("Welche Beobachtung gehört zum Kind, welche zum Umfeld?", "Hangi bilgi çocuğa, hangisi çevresine ait?", "Which clues come from the child and which from the household?"),
  result: t("Juckreiz, typische Verteilung und die juckende Schwester machen eine Skabies wahrscheinlich. Nach den IACS-Kriterien wäre das eine klinische, keine gesicherte Diagnose. Trockene Beugen passen auch zu einem atopischen Ekzem, beides kann zusammen vorkommen. Nächtlicher Juckreiz allein trennt sie nicht.", "Kaşıntı, tipik dağılım ve ablasının da kaşınması uyuzu olası kılar. IACS ölçütlerine göre bu, kesinleşmiş değil klinik bir tanı olurdu. Kıvrımlardaki kuruluk atopik egzama ile de uyumludur, ikisi birlikte bulunabilir. Gece kaşıntısı tek başına ayırt ettirmez.", "Itch, a typical distribution and an itchy sister make scabies likely. Under the IACS criteria this would be a clinical, not a confirmed, diagnosis. Dry creases also fit atopic eczema, and the two can coexist. Night itch alone does not separate them."),
  sources: [
    "https://www.rki.de/DE/Aktuelles/Publikationen/RKI-Ratgeber/Ratgeber/Ratgeber_Skabies.html",
    "https://pmc.ncbi.nlm.nih.gov/articles/PMC7687112/"
  ]
})
