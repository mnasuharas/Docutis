import { t } from './format.mjs'
import { review } from '../shared/contract.mjs'

export default {
  id: 'sim-009', status: review, kind: 'simulation',
  oberarzt: [
    t("Wie prüfen Sie einen vermuteten Druckauslöser anamnestisch?", "Basıyla ilişkiyi öyküde nasıl sorgularsınız?", "How would you explore a pressure trigger in the history?"),
    t("Warum fragen Sie nach NSAR und ACE-Hemmern?", "NSAİİ ve ACE inhibitörü kullanımını neden sorarsınız?", "Why would you ask about NSAIDs and ACE inhibitors?"),
    t("Welche Zeichen machen aus Quaddeln einen Notfall?", "Hangi belirtiler ürtikeri acil duruma dönüştürür?", "Which signs turn wheals into an emergency?")
  ],
  teachBack: {
    prompt: t("Welches Gegenbeispiel aus der Anamnese würden Sie anführen?", "Öyküden hangi karşı örneği verirsiniz?", "What counterexample can you give from the history?"),
    flawedInference: t("Das Abendessen muss der Auslöser sein.", "Tetikleyici kesin akşam yemeği.", "Dinner must be the trigger.")
  },
  whatIf: {
    hypothetical: t("Eine Stelle bliebe zwei Tage schmerzhaft und hinterließe einen Bluterguss.", "Tek lezyon iki gün ağrılı kalsa ve morluk bıraksa?", "What if one lesion hurt for two days and left a bruise?"),
    discussion: t("Das wäre für typische Quaddeln ungewöhnlich. Eine urtikarielle Vaskulitis müsste mitbedacht werden.", "Bu seyir tipik ürtiker plağı için olağan değildir. Ürtikeryal vaskülit de düşünülür.", "That course is atypical for ordinary wheals and raises the possibility of urticarial vasculitis.")
  },
  befund: t("Rumpf: blassrote, erhabene Plaques ohne Schuppung, keine Purpura. Angioödem nicht berichtet. Anamnestisch seit neun Wochen fast täglich, Einzelläsion etwa zwei Stunden, rückstandslos. Auslöser offen.", "Gövde: soluk kırmızı, kabarık, skuamsız plaklar, purpura yok. Anjiyoödem tarif edilmiyor. Öyküde dokuz haftadır neredeyse her gün, tek lezyon yaklaşık iki saatte iz bırakmadan kayboluyor. Tetikleyici belirsiz.", "Trunk: pale red raised plaques without scale, no purpura. No angioedema reported. By history, almost daily for nine weeks, individual lesions lasting about two hours and leaving no trace. Trigger unclear."),
  therapy: t("Welche Mittel machen müde oder sind beruflich ungeeignet? Wie lassen sich Einnahme, Juckreiz und Quaddeln bei der Kontrolle abgleichen?", "Hangi ilaçlar uyku yapabilir veya iş açısından sakıncalıdır? Kontrolde kullanım, kaşıntı ve kabarıklık kayıtları nasıl karşılaştırılır?", "Which agents might cause drowsiness or be unsuitable at work? How would you compare actual use with itch and wheal records at review?")
}
