import { t } from './format.mjs'
import { review } from '../shared/contract.mjs'

export default {
  id: 'sim-008', status: review, kind: 'simulation',
  oberarzt: [
    t("Wo würden Sie bei diesem Nagel Material entnehmen?", "Bu tırnakta örneği nereden alırdınız?", "Where would you sample this nail?"),
    t("Was bedeutet ein positiver Pilznachweis, wenn zugleich eine Nagelpsoriasis möglich ist?", "Tırnak psoriazisi de olasıysa pozitif mantar sonucu ne anlama gelir?", "What does a positive fungal test mean when nail psoriasis is also possible?"),
    t("Wann denken Sie bei nur einem betroffenen Nagel an einen subungualen Tumor?", "Tek tırnak tutulumunda subungual tümörü ne zaman düşünürsünüz?", "When would a single affected nail make you consider a subungual tumour?")
  ],
  teachBack: {
    prompt: t("Welcher Befund gehört zu welcher Entnahmestelle?", "Hangi bulgu hangi örnekleme bölgesine ait?", "Which finding belongs to which sampling site?"),
    flawedInference: t("Die Schuppung zwischen den Zehen beweist Nagelpilz.", "Parmak arası skuam tırnak mantarını kanıtlar.", "Interdigital scale proves fungal nail disease.")
  },
  whatIf: {
    hypothetical: t("Angenommen, dem Befund ging ein Stoß gegen den Zeh voraus.", "Öncesinde parmak sert bir yere çarpmış olsaydı?", "Suppose the toe had been struck before the change."),
    discussion: t("Ein Trauma wird plausibler. Eine gleichzeitige Infektion bleibt möglich.", "Travma olasılığı güçlenir. Eşlik eden enfeksiyon dışlanmaz.", "Trauma becomes more plausible. Coexisting infection remains possible.")
  },
  befund: t("Großzehennagel rechts: distal-laterale Onycholyse, gelbliche subunguale Hyperkeratose. Interdigital feine Schuppung. Übrige Nägel nicht dokumentiert. Mykologie ausstehend. Anamnestisch Druck durch Sicherheitsschuh, Beginn vor sechs Monaten.", "Sağ ayak başparmağı tırnağı: distal lateral onikoliz, sarımsı subungual hiperkeratoz. Parmak aralarında ince skuam. Diğer tırnaklar kaydedilmemiş. Mikoloji sonucu yok. Öyküde iş ayakkabısı basısı ve altı ay önce başlangıç.", "Right great toenail: distal lateral onycholysis, yellowish subungual hyperkeratosis. Fine interdigital scale. Other nails not recorded. Mycology outstanding. By history, pressure from the safety boot, onset six months ago."),
  therapy: t("Welche Leber- und Nierenerkrankungen, Medikamente und Gegenanzeigen prüfen Sie vor einer systemischen Therapie? Wie verfolgen Sie das langsame Nachwachsen bei Schichtarbeit?", "Sistemik tedaviden önce hangi karaciğer ve böbrek hastalıklarını, ilaçları ve kontrendikasyonları sorgularsınız? Vardiyalı çalışan birinde yavaş tırnak uzamasını nasıl izlersiniz?", "Which liver and kidney conditions, medicines and contraindications would you check before systemic treatment? How would you track slow regrowth in a shift worker?")
}
