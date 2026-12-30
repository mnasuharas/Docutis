import { t } from './format.mjs'
import { review } from '../shared/contract.mjs'

export default {
  id: 'sim-002', status: review, kind: 'simulation',
  oberarzt: [
    t("Welche Produktlisten brauchen Sie?", "Hangi ürün listeleri gerekir?", "Which product lists would you request?"),
    t("Wie prüfen Sie die berufliche Relevanz einer Sensibilisierung?", "Duyarlanmanın işle ilişkisini nasıl araştırırsınız?", "How would you assess occupational relevance?")
  ],
  teachBack: {
    prompt: t("Welchen längeren Vergleichszeitraum würden Sie vorschlagen?", "Hangi daha uzun süreyi karşılaştırmayı önerirsiniz?", "What longer period away from work would you ask about before drawing that conclusion?"),
    flawedInference: t("Am Wochenende unverändert, also nicht arbeitsbedingt.", "Hafta sonu değişmiyorsa işle ilgisi yoktur.", "No weekend improvement rules out a work contribution.")
  },
  whatIf: {
    hypothetical: t("Was wäre bei zusätzlichem Fußbefall?", "Ayaklarda da lezyon olsaydı?", "What if the feet were involved too?"),
    discussion: t("Eine Mykose rückt in die Differenzialdiagnose. Hände und Füße gemeinsam beurteilen.", "Mantar enfeksiyonu ayırıcı tanıda öne çıkar. El ve ayaklar birlikte değerlendirilmeli.", "A fungal cause deserves consideration. Assess hands and feet together.")
  },
  befund: t("Seit fünf Monaten beidseitige Handdermatitis mit Rhagaden bei beruflicher Feuchtarbeit. Genese offen.", "Mesleki ıslak iş öyküsüyle birlikte beş aydır iki elde ragadlı dermatit. Etiyoloji belirsiz.", "Bilateral fissured hand dermatitis for five months with occupational wet work. Cause unresolved."),
  therapy: t("Welche Unverträglichkeiten schränken die Handschuhwahl ein? Wann ist ein Wechsel möglich und wie dokumentieren Sie neue Rhagaden bis zur Kontrolle?", "Hangi intoleranslar eldiven seçimini kısıtlıyor? Vardiyada ne zaman değiştirilebilir? Kontrole kadar yeni çatlaklar nasıl kaydedilir?", "Which sensitivities limit glove choice? When can gloves be changed and how will new fissures be tracked until review?")
}
