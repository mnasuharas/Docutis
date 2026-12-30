import { t } from './format.mjs'
import { review } from '../shared/contract.mjs'

export default {
  id: 'sim-005', status: review, kind: 'simulation',
  oberarzt: [
    t("Welche weiteren Auslöser erfragen Sie, etwa Geburt, Operation, Diät oder neue Medikamente?", "Doğum, ameliyat, diyet veya yeni ilaç gibi başka hangi tetikleyicileri sorarsınız?", "Which other triggers would you ask about, such as childbirth, surgery, dieting or new medicines?"),
    t("Wie trennen Sie Haarverlust und Dichte im Verlauf?", "İzlemde dökülme ile yoğunluğu nasıl ayırırsınız?", "How would you track shedding separately from density?"),
    t("Welche Befunde würden eine vernarbende Alopezie nahelegen?", "Hangi bulgular skarlı alopesiyi düşündürürdü?", "Which findings would suggest a scarring alopecia?")
  ],
  teachBack: {
    prompt: t("Welche Beobachtung passt zeitlich nicht zur Erklärung der Kollegin?", "Asistanın açıklamasıyla hangi gözlemin zamanlaması uyuşmuyor?", "Which observation conflicts with your colleague’s timeline?"),
    flawedInference: t("Das Fieber erklärt auch den seit Jahren breiteren Scheitel.", "Ateş yıllardır genişleyen ayrım çizgisini de açıklar.", "The fever explains years of widening too.")
  },
  whatIf: {
    hypothetical: t("Angenommen, es gab zusätzlich eine strenge Diät.", "Ayrıca çok kısıtlı bir diyet uygulansaydı?", "Suppose there had also been a restrictive diet."),
    discussion: t("Gewichtsverlauf und Nährstoffzufuhr verdienen dann gezielte Fragen. Ein Mangel ist damit nicht belegt.", "Kilo değişimi ve besin alımı ayrıntılı sorgulanır. Eksiklik henüz kanıtlanmış olmaz.", "Weight change and intake merit closer questioning. Deficiency remains unproven.")
  },
  befund: t("Kapillitium: diffus verminderte Haardichte, mittig betont. Follikelöffnungen erhalten, keine umschriebenen kahlen Herde. Trichoskopie ausstehend. Anamnestisch Effluvium seit sechs Wochen, breiterer Scheitel seit zwei Jahren.", "Saçlı deri: orta hatta belirgin yaygın seyrelme. Folikül ağızları korunmuş, sınırlı alopesik alan yok. Trikoskopi yapılmadı. Öyküde altı haftadır dökülme, iki yıldır saç ayrımında genişleme.", "Scalp: diffuse thinning accentuated centrally. Follicular openings preserved, no discrete bald patches. Trichoscopy outstanding. By history, shedding for six weeks and a wider parting for two years."),
  therapy: t("Welche Präparate werden bereits eingenommen? Welche Risiken hätte eine ungezielte Ergänzung? Welche Verlaufsbeobachtung lässt sich zuverlässig fortführen?", "Hangi ürünleri kullanıyor? Gelişigüzel takviyenin riski ne? Kontrole kadar hangi gözlemi düzenli sürdürebilir?", "Which products are already in use? What risks would empirical supplementation pose? Which observations could be continued reliably until review?")
}
