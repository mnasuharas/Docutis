import { t, visit } from './format.mjs'

export default visit({
  id: 'sim-002', skill: 'history', delayDays: 2,
  complaint: t("Beim Greifen reißen mir die Finger auf.", "Bir şey tutarken parmaklarım çatlıyor.", "My fingers split when I grip things."),
  history: [
    [t("Was machen Sie während einer Schicht?", "Vardiyada hangi işleri yapıyorsunuz?", "What does a shift involve?"),
     t("Im Salon wasche ich Haare und spüle Farbschalen aus.", "Kuaförde saç yıkayıp boya kaplarını duruluyorum.", "I shampoo clients and rinse dye bowls at the salon.")],
    [t("Seit wann und wie ist es an freien Tagen?", "Ne zamandır var, izin günlerinde nasıl?", "When did it start and what happens on days off?"),
     t("Seit fünf Monaten. Am Wochenende kaum anders.", "Beş aydır var. Hafta sonu pek değişmiyor.", "Five months ago. Weekends make little difference.")],
    [t("Welche Handschuhe tragen Sie?", "Nasıl eldiven kullanıyorsunuz?", "What gloves do you use?"),
     t("Einmalhandschuhe, innen oft feucht. Die Packung habe ich nicht dabei.", "Tek kullanımlık, içi sık sık nemleniyor. Kutusu yanımda değil.", "Disposable ones. They get damp inside. I don’t have the box.")]
  ],
  exam: t("Beidseits Schuppung der Fingerrücken, Rhagaden an den Fingerkuppen, diskretes Erythem der Handgelenke.", "Her iki elde parmak sırtlarında skuam, parmak uçlarında ragadlar, el bileklerinde hafif eritem.", "Bilateral scaling of the dorsal fingers, fingertip fissures and faint wrist erythema."),
  actions: [
    t("Feuchtarbeit pro Schicht aufschlüsseln", "Vardiyadaki ıslak işleri ayrıntılandır", "Map wet tasks across a shift"),
    t("Epikutantest mit Berufsbezug planen", "Mesleki maruziyete göre yama testi planla", "Plan occupational patch testing"),
    t("Schutzablauf am Arbeitsplatz prüfen", "İş yerindeki korunma adımlarını incele", "Review workplace protection practices")
  ],
  reasons: [
    ['differential', t("Mehrere Auslöser können zusammenwirken.", "Birkaç etken birlikte rol oynayabilir.", "Several exposures may interact.")],
    ['communication', t("Schutz muss im Salon praktikabel sein.", "Korunma salonda uygulanabilir olmalı.", "Protection must work in the salon.")],
    ['safety', t("Auch Handschuhinhaltsstoffe kommen infrage.", "Eldiven bileşenleri de etkili olabilir.", "Glove ingredients may matter too.")]
  ],
  feedback: t("Welche Angaben fehlen, um den Zusammenhang mit der Arbeit zu beurteilen?", "Yakınmaları işe bağlayabilmek için hangi bilgi eksik?", "What else would you need to link these symptoms to work?"),
  result: t("Der Befund passt zu einem chronischen Handekzem. Feuchtarbeit kann irritieren, eine Kontaktallergie kann hinzukommen. Bei einem Verlauf über drei Monate soll epikutan getestet werden. Ob eine Sensibilisierung relevant ist, zeigt erst der Abgleich mit den verwendeten Produkten.", "Bulgular kronik el egzaması ile uyumlu. Islak iş tahriş edebilir, temas alerjisi eşlik edebilir. Yakınmalar üç aydan uzun sürüyorsa yama testi yapılmalıdır. Saptanan duyarlanmanın önemi ancak kullanılan ürünlerle karşılaştırılınca anlaşılır.", "The findings fit chronic hand eczema. Wet work can irritate and contact allergy may coexist. When the course exceeds three months, patch testing should be done. Whether a sensitisation is relevant only becomes clear when it is matched to the products in use."),
  sources: [
    "https://derma.de/fileadmin/user_upload/Leitlinien_Handouts_und_LL/013-053l_S2k_Diagnostik-Praevention-Therapie-Handekzem_2023-05.pdf"
  ]
})
