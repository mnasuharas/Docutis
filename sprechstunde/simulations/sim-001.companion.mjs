import { t } from './format.mjs'
import { review } from '../shared/contract.mjs'

export default {
  id: 'sim-001', status: review, kind: 'simulation',
  oberarzt: [
    t("Wie fragen Sie nach Pausen ohne Vorwurf?", "Aksayan uygulamaları suçlamadan nasıl sorarsınız?", "How would you ask about missed applications without blame?"),
    t("Welche Befunde sprächen für eine frühere Anpassung der Therapie?", "Hangi bulgular tedaviyi daha erken değiştirmeyi düşündürür?", "Which findings would support changing treatment earlier?"),
    t("Welche Befunde würden eher zu Rosazea oder perioraler Dermatitis passen?", "Hangi bulgular rozase veya perioral dermatitle daha uyumlu olurdu?", "Which findings would fit rosacea or perioral dermatitis better?")
  ],
  teachBack: {
    prompt: t("Wie würden Sie der Kollegin den Unterschied zwischen Abholung und Anwendung erklären?", "Asistana jeli almakla düzenli kullanmak arasındaki farkı nasıl açıklarsınız?", "How would you explain the gap between collecting the gel and using it to a junior colleague?"),
    flawedInference: t("Drei Wochen seit Abholung zählen als drei Wochen Therapie.", "Üç hafta önce almış, demek ki üç haftadır tedavi görüyor.", "Three weeks since collection means three weeks of treatment.")
  },
  whatIf: {
    hypothetical: t("Angenommen, es entstehen erste Narben.", "İlk izlerin oluştuğunu varsayın.", "Suppose early scarring appears."),
    discussion: t("Narben zu verhindern ist ein eigenes Therapieziel. Auch bei wenigen Papeln spricht das für eine frühere Überprüfung der Therapie.", "İz oluşumunu önlemek başlı başına bir tedavi hedefidir. Papül sayısı az olsa da tedavinin daha erken gözden geçirilmesini destekler.", "Preventing scars is a treatment goal in its own right. Even with few papules it supports an earlier review of treatment.")
  },
  befund: t("Gesicht: offene und geschlossene Komedonen, einzelne entzündliche Papeln, trockene Wangen. Narben nicht dokumentiert. Anamnestisch Gel nur punktuell angewendet, Brennen, Vermeiden von Fotos.", "Yüz: açık ve kapalı komedonlar, birkaç inflamatuvar papül, yanaklarda kuruluk. İz varlığı kaydedilmemiş. Öyküde jelin yalnızca lezyonlara sürülmesi, yanma ve fotoğraftan kaçınma.", "Face: open and closed comedones, scattered inflammatory papules, dry cheeks. Scarring not recorded. By history, gel applied to spots only, stinging, avoids photos."),
  therapy: t("Welcher Wirkstoff ist es? Klären Sie bei Retinoiden Schwangerschaft, Kinderwunsch und Stillzeit. Welche Routine ist verträglich? Wie beurteilen Sie nach zwölf Wochen Anwendung, Wirkung und Lebensqualität?", "Etken madde hangisi? Retinoid söz konusuysa gebelik, gebelik planı ve emzirmeyi sorgulayın. Hangi uygulama düzeni tolere edilir? On ikinci haftada kullanımı, yanıtı ve yaşam kalitesini nasıl değerlendirirsiniz?", "Which ingredient is it? For retinoids, ask about pregnancy, plans for pregnancy and breastfeeding. Which routine is tolerable? How will you judge use, response and quality of life at twelve weeks?")
}
