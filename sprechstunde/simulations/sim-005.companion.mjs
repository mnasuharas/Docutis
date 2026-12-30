import { t } from './format.mjs'
import { review } from '../shared/contract.mjs'

export default {
  id: 'sim-005', status: review, kind: 'simulation',
  oberarzt: [
    t("Wann begann die Ausdünnung im Verhältnis zum Fieber?", "Seyrelme ateşe göre ne zaman başladı?", "How did the thinning relate to the fever?"),
    t("Wie trennen Sie Haarverlust und Dichte im Verlauf?", "İzlemde dökülme ile yoğunluğu nasıl ayırırsınız?", "How would you track shedding separately from density?")
  ],
  teachBack: {
    flawedInference: t("Das Fieber erklärt auch den seit Jahren breiteren Scheitel.", "Ateş yıllardır genişleyen ayrım çizgisini de açıklar.", "The fever explains years of widening too.")
  },
  whatIf: {
    hypothetical: t("Angenommen, es gab zusätzlich eine strenge Diät.", "Ayrıca çok kısıtlı bir diyet uygulansaydı?", "Suppose there had also been a restrictive diet."),
    discussion: t("Gewichtsverlauf und Nährstoffzufuhr verdienen dann gezielte Fragen. Ein Mangel ist damit nicht belegt.", "Kilo değişimi ve besin alımı ayrıntılı sorgulanır. Eksiklik henüz kanıtlanmış olmaz.", "Weight change and intake merit closer questioning. Deficiency remains unproven.")
  },
  befund: t("Seit sechs Wochen diffuses Effluvium bei vorbestehender Scheitellichtung, Follikelostien erhalten.", "Önceden orta hatta seyrelme, altı haftadır diffüz dökülme. Folikül ağızları korunmuş.", "Six weeks of diffuse shedding on a background of central thinning, with preserved follicular openings."),
  therapy: t("Welche Präparate nimmt sie bereits? Welche Risiken hätte eine ungezielte Ergänzung? Welche Verlaufsbeobachtung kann sie zuverlässig fortführen?", "Hangi ürünleri kullanıyor? Gelişigüzel takviyenin riski ne? Kontrole kadar hangi gözlemi düzenli sürdürebilir?", "What products is she taking? What risks would empirical supplementation pose? Which observations could she reliably continue until review?")
}
