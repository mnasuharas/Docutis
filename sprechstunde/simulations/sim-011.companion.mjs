import { t } from './format.mjs'
import { review } from '../shared/contract.mjs'

export default {
  id: 'sim-011', status: review, kind: 'simulation',
  oberarzt: [
    t("Welche Angaben stützen die Dringlichkeit?", "Önceliği hangi bilgiler destekliyor?", "What supports urgency?"),
    t("Wie erklären Sie die Abklärung ohne Krebsdiagnose vorwegzunehmen?", "Kanser tanısı koymadan inceleme gereğini nasıl anlatırsınız?", "How would you explain investigation without presuming cancer?")
  ],
  teachBack: {
    prompt: t("Wie erklären Sie dem Kollegen das Gewicht von Verlauf und Randbefund?", "Asistana lezyonun seyri ile kenar bulgusunun önemini nasıl anlatırsınız?", "How would you explain the significance of change and the border finding to your colleague?"),
    flawedInference: t("Bei 5 mm ist eine bösartige Läsion ausgeschlossen.", "5 mm ise malign olamaz.", "At 5 mm malignancy is excluded.")
  },
  whatIf: {
    hypothetical: t("Angenommen, das Wachstum wäre nicht erinnerlich.", "Büyüme öyküsü hatırlanmasaydı?", "What if growth could not be recalled?"),
    discussion: t("Unbekannter Verlauf bedeutet keine Stabilität. Der auffällige Rand bleibt dermatoskopisch abklärungsbedürftig.", "Seyrin bilinmemesi stabilite göstermez. Şüpheli kenar yine dermoskopik değerlendirme gerektirir.", "Unknown evolution does not establish stability. The irregular margin still merits dermoscopic assessment.")
  },
  befund: t("Wade, 5 mm große zweifarbige Makula mit fokal irregulärem Rand. Wachstum anamnestisch, Vorvergleich nicht verwertbar.", "Baldırda 5 mm, iki renkli, kenarı yer yer düzensiz makül. Öyküde büyüme var, önceki görüntü karşılaştırmaya uygun değil.", "Calf, 5 mm two-tone macule with a focally irregular border. Reported growth without reliable baseline comparison."),
  therapy: t("Welche Eingriffsrisiken sind vor einer Gewebeentnahme zu klären? Was erschwert den Termin und wer verfolgt den Befundeingang?", "Doku örneklemesi öncesi hangi işlem riskleri sorgulanır? Randevuya engel ne olabilir, sonucu kim takip eder?", "Which procedural risks need checking before sampling? What could prevent attendance and who will track the report?")
}
