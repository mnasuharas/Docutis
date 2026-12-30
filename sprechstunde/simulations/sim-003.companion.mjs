import { t } from './format.mjs'
import { review } from '../shared/contract.mjs'

export default {
  id: 'sim-003', status: review, kind: 'simulation',
  oberarzt: [
    t("Was spricht hier für eine Infektion?", "Enfeksiyonu hangi bulgular destekliyor?", "What favours infection here?"),
    t("Wie wirkt sich die unbekannte Wirkstärke auf Ihre Einschätzung aus?", "Kremin gücünü bilmemek yorumunuzu nasıl etkiler?", "How does uncertainty about steroid potency affect your interpretation?")
  ],
  teachBack: {
    prompt: t("Was müsste Ihr Kollege außer dem Juckreiz berücksichtigen?", "Asistan kaşıntı dışında hangi bulguları dikkate almalı?", "Which clues besides itch should your colleague weigh?"),
    flawedInference: t("Juckreiz bedeutet hier Ekzem.", "Kaşındığına göre bu egzama.", "The itch makes this eczema.")
  },
  whatIf: {
    hypothetical: t("Angenommen, zusätzlich brechen Kopfhaare ab.", "Saçlarda da kırılma başladığını varsayın.", "Suppose scalp hairs also begin to break."),
    discussion: t("Kopfhautbefall braucht eine eigene Abklärung. Die Behandlungsmöglichkeiten unterscheiden sich von denen am Arm.", "Saçlı deri ayrıca değerlendirilmeli. Tedavi seçenekleri koldakinden farklıdır.", "Scalp involvement merits separate assessment because management differs from that of arm lesions.")
  },
  befund: t("Anuläre Plaque am Unterarm, peripher schuppend. Topische Steroidexposition, Mykose ungeklärt.", "Ön kolda periferik skuamlı anüler plak. Topikal steroid öyküsü var, mikoz henüz doğrulanmadı.", "Annular forearm plaque with peripheral scale. Prior topical steroid use. Fungal cause unconfirmed."),
  therapy: t("Welche Kombinationscremes enthalten Steroide? Wie lassen sich Fehlanwendung und gemeinsame Nutzung von Handtüchern vermeiden? Wann kontrollieren Sie die Ausdehnung?", "Hangi kombine kremler steroid içeriyor? Yanlış kullanımı ve ortak havlu kullanımını nasıl önlersiniz? Yayılımı ne zaman kontrol edersiniz?", "Which combination creams contain steroids? How could misuse and shared towels be avoided? When would you reassess spread?")
}
