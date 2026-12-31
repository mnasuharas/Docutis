import { t } from './format.mjs'
import { review } from '../shared/contract.mjs'

export default {
  id: 'sim-003', status: review, kind: 'simulation',
  oberarzt: [
    t("Was spricht hier für eine Infektion?", "Enfeksiyonu hangi bulgular destekliyor?", "What favours infection here?"),
    t("Wie wirkt sich die unbekannte Wirkstärke auf Ihre Einschätzung aus?", "Kremin gücünü bilmemek yorumunuzu nasıl etkiler?", "How does the unknown steroid potency affect your interpretation?"),
    t("Wo entnehmen Sie Schuppen und warum dort?", "Skuam örneğini nereden alırsınız, neden?", "Where would you take the scale sample, and why there?")
  ],
  teachBack: {
    prompt: t("Was müsste Ihr Kollege außer dem Juckreiz berücksichtigen?", "Asistan kaşıntı dışında hangi bulguları dikkate almalı?", "Which clues besides itch should your colleague weigh?"),
    flawedInference: t("Juckreiz bedeutet hier Ekzem.", "Kaşındığına göre bu egzama.", "The itch makes this eczema.")
  },
  whatIf: {
    hypothetical: t("Angenommen, zusätzlich brechen Kopfhaare ab.", "Saçlarda da kırılma başladığını varsayın.", "Suppose scalp hairs also begin to break."),
    discussion: t("Kopfhautbefall braucht eine eigene Abklärung. Eine Tinea capitis wird systemisch und zusätzlich topisch behandelt.", "Saçlı deri ayrıca değerlendirilmelidir. Tinea kapitiste sistemik tedaviye topikal tedavi eklenir.", "Scalp involvement needs its own work-up. Tinea capitis is treated systemically with additional topical therapy.")
  },
  befund: t("Unterarm einseitig, Seite nicht dokumentiert: anuläre Plaque mit randständiger Schuppung und blasserem Zentrum. Übriges Integument nicht dokumentiert. Anamnestisch Kortisoncreme unbekannter Stärke. Mykologie ausstehend.", "Ön kol, tek taraflı, taraf kaydedilmemiş: kenarı skuamlı, ortası daha soluk anüler plak. Diğer deri alanları kaydedilmemiş. Öyküde gücü bilinmeyen kortizonlu krem. Mikoloji sonucu yok.", "Forearm, unilateral, side not recorded: annular plaque with peripheral scale and a paler centre. Remaining skin not recorded. By history, steroid cream of unknown strength. Mycology outstanding."),
  therapy: t("Welche Kombinationscremes enthalten Steroide? Wie lassen sich Fehlanwendung und gemeinsame Nutzung von Handtüchern vermeiden? Wann kontrollieren Sie die Ausdehnung?", "Hangi kombine kremler steroid içeriyor? Yanlış kullanımı ve ortak havlu kullanımını nasıl önlersiniz? Yayılımı ne zaman kontrol edersiniz?", "Which combination creams contain steroids? How could misuse and shared towels be avoided? When would you reassess spread?")
}
