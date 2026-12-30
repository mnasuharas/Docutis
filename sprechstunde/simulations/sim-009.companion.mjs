import { t } from './format.mjs'
import { review } from '../shared/contract.mjs'

export default {
  id: 'sim-009', status: review, kind: 'simulation',
  oberarzt: [
    t("Wie prüfen Sie einen vermuteten Druckauslöser anamnestisch?", "Basıyla ilişkiyi öyküde nasıl sorgularsınız?", "How would you explore a pressure trigger in the history?"),
    t("Was würde ein Aktivitätsprotokoll zur Anamnese beitragen?", "Aktivite günlüğü öyküye ne katar?", "What would an activity diary add?")
  ],
  teachBack: {
    prompt: t("Welches Gegenbeispiel aus der Anamnese würden Sie anführen?", "Öyküden hangi karşı örneği verirsiniz?", "What counterexample can you give from the history?"),
    flawedInference: t("Das Abendessen muss der Auslöser sein.", "Tetikleyici kesin akşam yemeği.", "Dinner must be the trigger.")
  },
  whatIf: {
    hypothetical: t("Eine Stelle bliebe zwei Tage schmerzhaft und hinterließe einen Bluterguss.", "Tek lezyon iki gün ağrılı kalsa ve morluk bıraksa?", "What if one lesion hurt for two days and left a bruise?"),
    discussion: t("Das wäre für typische Quaddeln ungewöhnlich. Eine urtikarielle Vaskulitis müsste mitbedacht werden.", "Bu seyir tipik ürtiker plağı için olağan değildir. Ürtikeryal vaskülit de düşünülür.", "That course is atypical for ordinary wheals and raises the possibility of urticarial vasculitis.")
  },
  befund: t("Seit neun Wochen rezidivierende Quaddeln, einzeln etwa zwei Stunden, anamnestisch rückstandslos. Auslöser offen.", "Dokuz haftadır tekrarlayan ürtikeryal plaklar yaklaşık iki saatte iz bırakmadan geriliyor. Tetikleyici belirsiz.", "Recurrent wheals for nine weeks, individually lasting around two hours without residual changes by history. Trigger unclear."),
  therapy: t("Welche Mittel machen müde oder sind beruflich ungeeignet? Wie lassen sich Einnahme, Juckreiz und Quaddeln bei der Kontrolle abgleichen?", "Hangi ilaçlar uyku yapabilir veya iş açısından sakıncalıdır? Kontrolde kullanım, kaşıntı ve kabarıklık kayıtları nasıl karşılaştırılır?", "Which agents might cause drowsiness or be unsuitable at work? How would you compare actual use with itch and wheal records at review?")
}
