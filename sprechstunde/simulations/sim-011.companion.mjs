import { t } from './format.mjs'
import { review } from '../shared/contract.mjs'

export default {
  id: 'sim-011', status: review, kind: 'simulation',
  oberarzt: [
    t("Welche Angaben stützen die Dringlichkeit?", "Önceliği hangi bilgiler destekliyor?", "What supports urgency?"),
    t("Wie erklären Sie die Abklärung, ohne eine Krebsdiagnose vorwegzunehmen?", "Kanser tanısı koymadan inceleme gereğini nasıl anlatırsınız?", "How would you explain investigation without presuming cancer?"),
    t("Wie beurteilen Sie die Exzision, wenn die Histologie einen Nävus zeigt?", "Histoloji nevüs gösterirse eksizyon kararını nasıl değerlendirirsiniz?", "How would you judge the excision if histology shows a naevus?")
  ],
  teachBack: {
    prompt: t("Wie erklären Sie dem Kollegen das Gewicht von Verlauf und Randbefund?", "Asistana lezyonun seyri ile kenar bulgusunun önemini nasıl anlatırsınız?", "How would you explain the significance of change and the border finding to your colleague?"),
    flawedInference: t("Bei 5 mm ist eine bösartige Läsion ausgeschlossen.", "5 mm ise malign olamaz.", "At 5 mm malignancy is excluded.")
  },
  whatIf: {
    hypothetical: t("Angenommen, das Wachstum wäre nicht erinnerlich.", "Büyüme öyküsü hatırlanmasaydı?", "What if growth could not be recalled?"),
    discussion: t("Unbekannter Verlauf bedeutet keine Stabilität. Der auffällige Rand bleibt dermatoskopisch abklärungsbedürftig.", "Seyrin bilinmemesi stabilite göstermez. Şüpheli kenar yine dermoskopik değerlendirme gerektirir.", "Unknown evolution does not establish stability. The irregular margin still merits dermoscopic assessment.")
  },
  befund: t("Wade, Seite nicht dokumentiert: flache pigmentierte Läsion, 5 mm, überwiegend homogen hellbraun, an einem Pol dunkler und unregelmäßig begrenzt. Dermatoskopie ausstehend. Anamnestisch Größenzunahme seit dem Frühjahr, keine Blutung, kein Juckreiz, kein verwertbares Vorbild.", "Baldır, taraf kaydedilmemiş: yassı pigmentli lezyon, 5 mm, çoğu homojen açık kahverengi, bir kutbunda daha koyu ve düzensiz sınırlı. Dermoskopi yapılmadı. Öyküde ilkbahardan beri büyüme, kanama ve kaşıntı yok, karşılaştırmaya uygun eski görüntü yok.", "Calf, side not recorded: flat pigmented lesion, 5 mm, mostly uniform light brown, darker and irregularly bordered at one pole. Dermoscopy outstanding. By history, enlarging since spring, no bleeding, no itch, no usable earlier image."),
  therapy: t("Warum wird bei Melanomverdacht vollständig exzidiert statt nur teilweise biopsiert? Welche Eingriffsrisiken klären Sie vorher? Wer verfolgt den Befundeingang und was erschwert den Termin?", "Melanom şüphesinde neden kısmi biyopsi yerine tam eksizyon yapılır? Önceden hangi işlem risklerini sorgularsınız? Sonucu kim takip eder, randevuya ne engel olabilir?", "Why is a suspected melanoma excised completely rather than partially biopsied? Which procedural risks would you check beforehand? Who will track the report, and what could prevent attendance?")
}
