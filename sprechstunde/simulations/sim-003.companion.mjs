import { t } from './format.mjs'
import { review } from '../shared/contract.mjs'

export default {
  id: 'sim-003', status: review, kind: 'simulation',
  oberarzt: [
    t("Was spricht hier für eine Infektion?", "Enfeksiyonu hangi bulgular destekliyor?", "What favours infection here?"),
    t("Welche Unsicherheit bleibt bei unklarer Vorbehandlung?", "Önceki uygulama bilinmiyorsa hangi belirsizlik kalır?", "What uncertainty does the unknown preparation introduce?")
  ],
  teachBack: {
    flawedInference: t("Juckreiz bedeutet hier Ekzem.", "Kaşındığına göre bu egzama.", "The itch makes this eczema.")
  },
  whatIf: {
    hypothetical: t("Angenommen, zusätzlich brechen Kopfhaare ab.", "Saçlarda da kırılma başladığını varsayın.", "Suppose scalp hairs also begin to break."),
    discussion: t("Kopfhautbefall braucht eine eigene Abklärung. Die Behandlungsmöglichkeiten unterscheiden sich von denen am Arm.", "Saçlı deri ayrıca değerlendirilmeli. Tedavi seçenekleri koldakinden farklıdır.", "Scalp involvement merits separate assessment because management differs from that of arm lesions.")
  },
  befund: t("Anuläre Plaque am Unterarm, peripher schuppend. Topische Steroidexposition, Mykose ungeklärt.", "Ön kolda periferik skuamlı anüler plak. Topikal steroid öyküsü var, mikoz henüz doğrulanmadı.", "Annular forearm plaque with peripheral scale. Prior topical steroid use. Fungal cause unconfirmed."),
  therapy: t("Welche Kombinationscremes enthalten Steroide? Wie lassen sich Fehlanwendung und erneutes Teilen von Handtüchern vermeiden? Wann kontrollieren Sie die Ausdehnung?", "Hangi karma kremler steroid içeriyor? Yanlış kullanımı ve ortak havlu kullanımını nasıl önlersiniz? Yayılımı ne zaman kontrol edersiniz?", "Which combination creams contain steroids? How could misuse and shared towels be avoided? When would you reassess spread?")
}
