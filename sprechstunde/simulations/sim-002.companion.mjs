import { t } from './format.mjs'
import { review } from '../shared/contract.mjs'

export default {
  id: 'sim-002', status: review, kind: 'simulation',
  oberarzt: [
    t("Welche Produktlisten und Sicherheitsdatenblätter brauchen Sie?", "Hangi ürün listelerini ve güvenlik bilgi formlarını istersiniz?", "Which product lists and safety data sheets would you request?"),
    t("Wie prüfen Sie die berufliche Relevanz einer Sensibilisierung?", "Duyarlanmanın işle ilişkisini nasıl araştırırsınız?", "How would you assess the occupational relevance of a sensitisation?"),
    t("Wann leiten Sie mit Einverständnis das Hautarztverfahren ein?", "Almanya’daki mesleki deri hastalığı bildirimini (Hautarztverfahren) hasta onayıyla ne zaman başlatırsınız?", "When would you start the German occupational skin disease procedure (Hautarztverfahren) with the patient’s consent?")
  ],
  teachBack: {
    prompt: t("Welchen längeren Vergleichszeitraum würden Sie vorschlagen?", "Hangi daha uzun süreyi karşılaştırmayı önerirsiniz?", "What longer period away from work would you ask about before drawing that conclusion?"),
    flawedInference: t("Am Wochenende unverändert, also nicht arbeitsbedingt.", "Hafta sonu değişmiyorsa işle ilgisi yoktur.", "No weekend improvement rules out a work contribution.")
  },
  whatIf: {
    hypothetical: t("Was wäre bei zusätzlichem Fußbefall?", "Ayaklarda da lezyon olsaydı?", "What if the feet were involved too?"),
    discussion: t("Fußbefall kommt auch beim Handekzem vor. Eine Mykose sollte trotzdem ausgeschlossen werden, besonders wenn nur eine Hand betroffen ist.", "El egzamasında ayak tutulumu da görülebilir. Yine de mantar enfeksiyonu dışlanmalıdır, özellikle tek el tutulmuşsa.", "Foot involvement also occurs in hand eczema. A fungal infection should still be excluded, especially when only one hand is affected.")
  },
  befund: t("Hände beidseits: Schuppung der Fingerrücken, Rhagaden der Fingerkuppen, diskretes Erythem der Handgelenke. Füße nicht dokumentiert. Anamnestisch seit fünf Monaten bei beruflicher Feuchtarbeit. Genese offen.", "Eller, iki taraflı: parmak sırtlarında skuam, parmak uçlarında ragadlar, el bileklerinde hafif eritem. Ayaklar kaydedilmemiş. Öyküde beş aydır süren yakınma ve mesleki ıslak iş. Etiyoloji belirsiz.", "Both hands: scaling of the dorsal fingers, fingertip fissures, faint wrist erythema. Feet not recorded. By history, five months’ duration with occupational wet work. Cause unresolved."),
  therapy: t("Welches Handschuhmaterial passt zu den Stoffen im Salon und zu möglichen Allergien? Wann wird gewechselt und helfen Baumwollunterziehhandschuhe? Wie dokumentieren Sie neue Rhagaden bis zur Kontrolle?", "Hangi eldiven malzemesi salondaki maddelere ve olası alerjilere uygun? Ne zaman değiştirilmeli, altına pamuklu eldiven giymek yararlı olur mu? Kontrole kadar yeni ragadlar nasıl kaydedilir?", "Which glove material suits the salon products and possible allergies? When are gloves changed, and would cotton liners help? How will new fissures be recorded until review?")
}
