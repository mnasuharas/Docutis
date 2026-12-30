import { t, visit } from './format.mjs'

export default visit({
  id: 'sim-007', skill: 'communication', delayDays: 1,
  complaint: t("Meine Wangen glühen, auch ohne Sport.", "Spor yapmasam da yanaklarım alev gibi oluyor.", "My cheeks burn even when I’m not exercising."),
  history: [
    [t("Wann verstärkt sich die Rötung?", "Kızarıklık ne zaman artıyor?", "When does the redness flare?"),
     t("Bei heißen Getränken. Etwas Rot bleibt inzwischen immer.", "Sıcak içeceklerle. Artık hafif kızarıklık hep kalıyor.", "After hot drinks. A little redness now stays all day.")],
    [t("Was benutzen Sie im Gesicht?", "Yüzünüze ne sürüyorsunuz?", "What do you use on your face?"),
     t("Ein neues Peeling, aber das Brennen kenne ich schon länger.", "Yeni bir peeling ürünüm var ama yanma daha eski.", "A new exfoliant, though the burning started earlier.")],
    [t("Wie fühlen sich die Augen an?", "Gözlerinizde yakınma var mı?", "How do your eyes feel?"),
     t("Abends sandig. Keine Schmerzen, ich sehe normal.", "Akşamları kum kaçmış gibi. Ağrı yok, normal görüyorum.", "Gritty by evening. No pain or change in vision.")]
  ],
  exam: t("Persistierendes zentrofaziales Erythem mit Teleangiektasien und wenigen Papeln. Keine Komedonen.", "Kalıcı sentrofasiyal eritem, telenjiektaziler ve az sayıda papül. Komedon yok.", "Persistent central facial erythema with telangiectasia and sparse papules. No comedones."),
  actions: [
    t("Pflegeprodukte und zeitlichen Zusammenhang prüfen", "Bakım ürünleriyle zaman ilişkisini araştır", "Relate skincare changes to symptom onset"),
    t("Lidränder und Augenbeschwerden beurteilen", "Kapak kenarlarını ve göz yakınmalarını değerlendir", "Assess lid margins and ocular symptoms"),
    t("Dauerrötung und Flush getrennt erfassen", "Kalıcı kızarıklıkla atakları ayrı kaydet", "Separate background redness from flushing")
  ],
  reasons: [
    ['history', t("Die Reihenfolge hilft bei der Ursachensuche.", "Zaman sırası nedeni aydınlatabilir.", "Timing may clarify causality.")],
    ['differential', t("Mehrere Hautprozesse sind denkbar.", "Birden fazla deri sorunu olabilir.", "Skin conditions can overlap.")],
    ['safety', t("Die Augen könnten die Priorität ändern.", "Göz bulguları önceliği değiştirebilir.", "Eye symptoms could change priorities.")]
  ],
  feedback: t("Welches Symptom passt am wenigsten zu Ihrer ersten Erklärung?", "İlk açıklamanıza en az uyan belirti hangisi?", "Which symptom fits your first explanation least well?"),
  result: t("Dauerrötung und Flush sprechen für Rosazea. Das Peeling könnte zusätzlich reizen, erklärt aber den Beginn schlecht. Sandgefühl ist unspezifisch. Ohne Augenbefund bleibt eine okuläre Beteiligung offen.", "Kalıcı eritem ve kızarma atakları rozaseyi düşündürür. Peeling tahrişi artırabilir ancak başlangıcı açıklamıyor. Batma özgül değildir. Göz muayenesi olmadan oküler tutulum belirsizdir.", "Persistent redness and flushing suggest rosacea. The exfoliant might irritate but fits the onset poorly. Grittiness is nonspecific. Ocular involvement remains uncertain without examination."),
  sources: [
    "https://register.awmf.org/assets/guidelines/013-065l_S2k_Rosazea_2022-02.pdf",
    "https://academic.oup.com/bjd/article/185/4/725/6599936"
  ]
})
