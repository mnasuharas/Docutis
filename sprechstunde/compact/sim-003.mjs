import { t, visit } from './format.mjs'

export default visit({
  id: 'sim-003', skill: 'morphology', delayDays: 1,
  complaint: t("Der Fleck am Unterarm wird breiter.", "Ön kolumdaki leke genişliyor.", "The patch on my forearm is spreading."),
  history: [
    [t("Wie fing es an?", "Nasıl başladı?", "How did it start?"),
     t("Vor drei Wochen als juckende kleine Stelle.", "Üç hafta önce kaşıntılı küçük bir lekeydi.", "A small itchy spot three weeks ago.")],
    [t("Was haben Sie aufgetragen?", "Ne sürdünüz?", "What have you applied?"),
     t("Eine alte Kortisoncreme, die Stärke weiß ich nicht.", "Eski bir kortizonlu krem, gücünü bilmiyorum.", "An old steroid cream of unknown strength.")],
    [t("Gibt es ähnliche Stellen bei anderen?", "Yakınlarınızda benzer lekeler var mı?", "Anyone close to you with similar patches?"),
     t("Mein Trainingspartner hat etwas am Hals.", "Antrenman arkadaşımın boynunda bir şey var.", "My training partner has a patch on his neck.")]
  ],
  exam: t("Einseitige ringförmige Plaque mit randbetonter Schuppung und blasserem Zentrum.", "Tek taraflı, kenarı daha skuamlı, ortası soluk anüler plak.", "Unilateral annular plaque with peripheral scale and a paler centre."),
  actions: [
    t("Weitere Hautareale untersuchen", "Diğer deri bölgelerini incele", "Examine other skin sites"),
    t("Schuppen mykologisch untersuchen lassen", "Skuamdan mikolojik inceleme iste", "Arrange mycology on skin scales"),
    t("Vorbehandlung und Kontaktwege klären", "Önceki kremi ve temasları netleştir", "Clarify cream use and close contacts")
  ],
  reasons: [
    ['history', t("Vorbehandlung kann das Bild verändern.", "Önceki uygulama görünümü değiştirebilir.", "Prior topical use can alter appearances.")],
    ['differential', t("Ringform allein trennt die Ursachen schlecht.", "Halka şekli tek başına ayırt ettirmez.", "Shape alone discriminates poorly.")],
    ['followup', t("Die Ausbreitung ist bisher unklar.", "Yaygınlık henüz bilinmiyor.", "The extent is still unclear.")]
  ],
  feedback: t("Welche Beobachtung ist unabhängig von der Creme?", "Hangi gözlem kremden bağımsız?", "Which observation is independent of the cream?"),
  result: t("Randständige Schuppung und Ausbreitung lenken den Verdacht auf eine Tinea corporis. Ein nummuläres Ekzem bleibt möglich. Das Kortison kann die typische Schuppung verschleiern. Der Kontakt beweist keine Übertragung. Die mykologische Untersuchung klärt, ob eine antimykotische Behandlung begründet ist.", "Kenardaki skuam ve lezyonun genişlemesi tinea korporis şüphesini öne çıkarır. Nümmüler egzama yine de olasıdır. Kortizon tipik skuamı maskeleyebilir. Temas bulaşı kanıtlamaz. Antifungal tedavinin gerekli olup olmadığını mikolojik inceleme gösterir.", "Peripheral scale and spread raise suspicion of tinea corporis. Discoid eczema remains possible. The steroid can mask the typical scale. Contact does not prove transmission. Mycology shows whether antifungal treatment is justified."),
  sources: [
    "https://www.cdc.gov/ringworm/hcp/clinical-overview/index.html",
    "https://www.cdc.gov/ringworm/treatment/index.html",
    "https://pmc.ncbi.nlm.nih.gov/articles/PMC7341072/",
    "https://derma.de/fileadmin/user_upload/Leitlinien_Handouts_und_LL/013-033l_S1_Tinea_capitis_2026-01-komprimiert.pdf"
  ]
})
