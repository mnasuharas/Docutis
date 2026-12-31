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
    t("Lidränder und Augenbeschwerden beurteilen", "Göz kapağı kenarlarını ve göz yakınmalarını değerlendir", "Assess lid margins and ocular symptoms"),
    t("Dauerrötung und Flush getrennt erfassen", "Kalıcı kızarıklıkla atakları ayrı kaydet", "Separate background redness from flushing")
  ],
  reasons: [
    ['history', t("Die Reihenfolge hilft bei der Ursachensuche.", "Zaman sırası nedeni aydınlatabilir.", "Timing may clarify causality.")],
    ['differential', t("Mehrere Hautprozesse sind denkbar.", "Birden fazla deri sorunu olabilir.", "Skin conditions can overlap.")],
    ['safety', t("Die Augen könnten die Priorität ändern.", "Göz bulguları önceliği değiştirebilir.", "Eye symptoms could change priorities.")]
  ],
  feedback: t("Welches Symptom passt am wenigsten zu Ihrer ersten Erklärung?", "İlk açıklamanıza en az uyan belirti hangisi?", "Which symptom fits your first explanation least well?"),
  result: t("Das bleibende Erythem im Gesichtszentrum, das sich durch Hitze verstärkt, spricht für Rosazea. Das Peeling kann zusätzlich reizen, das Brennen bestand aber schon vorher. Sandgefühl ist unspezifisch. Bei okulärer Rosazea beginnt es oft früh am Tag, eine Zunahme am Abend passt auch zu einem trockenen Auge anderer Ursache. Ohne Augenbefund bleibt das offen. Leitlinienstand AWMF 013-065, gültig bis 31.12.2026.", "Yüz ortasında ısıyla artan kalıcı eritem rozaseyi destekler. Peeling ek tahriş yapabilir ama yanma daha önce başlamıştı. Batma hissi özgül değildir. Oküler rozasede yakınmalar çoğu kez günün erken saatlerinde başlar, akşama doğru artış başka nedenli göz kuruluğuna da uyar. Göz muayenesi olmadan bu soru açık kalır. AWMF 013-065 kılavuzunun geçerlilik sonu 31.12.2026.", "Persistent central facial erythema that worsens with heat favours rosacea. The exfoliant may add irritation, but the burning came first. Grittiness is nonspecific. In ocular rosacea it often starts early in the day, and worsening towards evening also fits dry eye of another cause. Without an eye examination this stays open. AWMF 013-065 guideline valid through 31.12.2026."),
  sources: [
    "https://www.nhs.uk/symptoms/eye-pain/",
    "https://derma.de/fileadmin/derma/1_derma.de_WebRoot/Leitlinien/013-065l_S2k_Rosazea_2022-02.pdf"
  ]
})
