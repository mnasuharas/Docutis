import { t } from './format.mjs'
import { review } from '../shared/contract.mjs'

export default {
  id: 'sim-001', status: review, kind: 'simulation',
  oberarzt: [
    t("Wie fragen Sie nach Pausen ohne Vorwurf?", "Ara vermeyi yargılamadan nasıl sorarsınız?", "How would you ask about missed applications without blame?"),
    t("Was würde Ihre Schwelle zur Überweisung senken?", "Hangi bulgu sevki öne çeker?", "What would lower your threshold for referral?")
  ],
  teachBack: {
    prompt: t("Wie würden Sie der Kollegin den Unterschied zwischen Abholung und Anwendung erklären?", "Asistana jeli almakla düzenli kullanmak arasındaki farkı nasıl açıklarsınız?", "How would you explain the gap between collecting the gel and using it to a junior colleague?"),
    flawedInference: t("Drei Wochen seit Abholung zählen als drei Wochen Therapie.", "Üç hafta önce almış, demek ki üç haftadır tedavi görüyor.", "Three weeks since collection means three weeks of treatment.")
  },
  whatIf: {
    hypothetical: t("Angenommen, es entstehen erste Narben.", "İlk izlerin oluştuğunu varsayın.", "Suppose early scarring appears."),
    discussion: t("Dann gewinnt die fachärztliche Mitbeurteilung an Gewicht, auch bei wenigen Papeln.", "Az papül olsa bile dermatoloji değerlendirmesi daha önemli hale gelir.", "Scarring strengthens the case for specialist review even with few papules.")
  },
  befund: t("Gesicht mit Komedonen und Papeln. Punktuelle Gelanwendung, Brennen, psychosoziale Belastung.", "Yüzde komedon ve papüller. Bölgesel jel kullanımı, yanma ve psikososyal etkilenme mevcut.", "Facial comedones and papules. Intermittent spot application, stinging and social distress."),
  therapy: t("Welcher Wirkstoff? Bei topischen Retinoiden Schwangerschaft oder Kinderwunsch klären. Welche Routine wäre verträglich und wie besprechen Sie Anwendung und Wirkung nach zwölf Wochen?", "Etken madde nedir? Topikal retinoid söz konusuysa gebelik ve gebelik planını sorgulayın. Hangi uygulama sürdürülebilir? On ikinci haftada kullanımı ve etkiyi nasıl değerlendirirsiniz?", "What is the ingredient? Check pregnancy and plans for pregnancy if topical retinoids are under consideration. What routine is tolerable and how will use and response be reviewed at twelve weeks?")
}
