import { t } from './format.mjs'
import { review } from '../shared/contract.mjs'

export default {
  id: 'sim-008', status: review, kind: 'simulation',
  oberarzt: [
    t("Wo würden Sie bei diesem Nagel Material entnehmen?", "Bu tırnakta örneği nereden alırdınız?", "Where would you sample this nail?"),
    t("Wie beeinflusst die Testmethode Ihre Sicherheit?", "Test yöntemi güveninizi nasıl etkiler?", "How does test selection affect confidence?")
  ],
  teachBack: {
    prompt: t("Welcher Befund gehört zu welcher Entnahmestelle?", "Hangi bulgu hangi örnekleme bölgesine ait?", "Which finding belongs to which sampling site?"),
    flawedInference: t("Die Schuppung zwischen den Zehen beweist Nagelpilz.", "Parmak arası skuam tırnak mantarını kanıtlar.", "Interdigital scale proves fungal nail disease.")
  },
  whatIf: {
    hypothetical: t("Angenommen, dem Befund ging ein Stoß gegen den Zeh voraus.", "Öncesinde parmak sert bir yere çarpmış olsaydı?", "Suppose the toe had been struck before the change."),
    discussion: t("Ein Trauma wird plausibler. Eine gleichzeitige Infektion bleibt möglich.", "Travma olasılığı güçlenir. Eşlik eden enfeksiyon dışlanmaz.", "Trauma becomes more plausible. Coexisting infection remains possible.")
  },
  befund: t("Einseitige Großzehennageldystrophie rechts bei Druckbelastung. Mykologische Sicherung ausstehend.", "Sağ ayak başparmağında bası öyküsüyle birlikte tırnak distrofisi. Mikolojik doğrulama yok.", "Right great toenail dystrophy with pressure exposure. No mycological confirmation yet."),
  therapy: t("Welche Begleitmedikation und Gegenanzeigen wären vor systemischer Therapie zu prüfen? Wie lässt sich langsames Nachwachsen bei Schichtarbeit verfolgen?", "Sistemik tedavi öncesi hangi ilaçlar ve kontrendikasyonlar sorgulanır? Vardiyalı çalışırken yavaş tırnak uzaması nasıl izlenebilir?", "Which medicines and contraindications need review before systemic therapy? How could a shift worker track slow nail regrowth?")
}
