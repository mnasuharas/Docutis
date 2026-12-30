import { t } from './format.mjs'
import { review } from '../shared/contract.mjs'

export default {
  id: 'sim-012', status: review, kind: 'simulation',
  oberarzt: [
    t("Was würden Sie für die Mykologie gewinnen?", "Mikoloji için hangi materyali alırsınız?", "What would you collect for mycology?"),
    t("Was zeigt das Wood-Licht und was schließt es nicht aus?", "Wood ışığı neyi gösterir, neyi dışlamaz?", "What does Wood’s light show, and what does it not exclude?"),
    t("Was raten Sie zu Schule, Geschwistern und engen Kontakten?", "Okul, kardeşler ve yakın temaslılar için ne önerirsiniz?", "What would you advise about school, siblings and close contacts?")
  ],
  teachBack: {
    prompt: t("Was können Sie der Familie über die mögliche Quelle wirklich sagen?", "Olası kaynak hakkında aileye hangi bilgiyi güvenle verebilirsiniz?", "What can you reliably tell the family about the possible source?"),
    flawedInference: t("Die Katze legt den Erreger bereits fest.", "Kediyle temas etkeni belirlemeye yeter.", "The cat contact identifies the organism.")
  },
  whatIf: {
    hypothetical: t("Was wäre bei schmerzhafter, teigiger Schwellung mit Pusteln?", "Ağrılı, yumuşak, püstüllü şişlik gelişseydi?", "What if a painful boggy swelling with pustules appeared?"),
    discussion: t("Ein Kerion wäre möglich. Es wird leicht mit einem bakteriellen Abszess verwechselt. Vor abgeschlossener Pilzdiagnostik wird deshalb nicht inzidiert. Material wird sofort gewonnen, die systemische Behandlung kann schon vor dem Erregernachweis beginnen.", "Kerion olabilir. Bakteriyel apse ile kolayca karışır. Bu nedenle mantar incelemesi tamamlanmadan insizyon yapılmaz. Örnek hemen alınır, sistemik tedavi etken gösterilmeden de başlayabilir.", "A kerion becomes possible. It is easily mistaken for a bacterial abscess, so it is not incised before fungal diagnostics are complete. Samples are taken at once, and systemic treatment may start before the organism is identified.")
  },
  befund: t("Kapillitium parietal, Seite nicht dokumentiert: schuppendes Erythem, umschriebene Ausdünnung, kurz abgebrochene Haare. Keine druckdolente Schwellung. Lymphknoten und übriges Integument nicht dokumentiert. Mykologie ausstehend. Anamnestisch seit vier Wochen größer, Juckreiz, Kontakt zu einer Katze.", "Saçlı deri, parietal, taraf kaydedilmemiş: skuamlı eritem, sınırlı seyrelme, kısa kırık saçlar. Hassas şişlik yok. Lenf nodları ve diğer deri alanları kaydedilmemiş. Mikoloji sonucu yok. Öyküde dört haftadır büyüme, kaşıntı, kedi teması.", "Parietal scalp, side not recorded: scaly erythema, focal thinning, short broken hairs. No tender swelling. Lymph nodes and remaining skin not recorded. Mycology outstanding. By history, enlarging for four weeks, itch, contact with a cat."),
  therapy: t("Welche Zulassungen, Altersgrenzen und Wechselwirkungen prüfen Sie? Wie klären Sie die Eltern über einen Off-Label-Einsatz auf? Wer begleitet die Anwendung zu Hause und wie planen Sie die mykologische Kontrolle?", "Hangi ruhsat koşullarını, yaş sınırlarını ve etkileşimleri kontrol edersiniz? Endikasyon dışı kullanımı ebeveynlere nasıl anlatırsınız? Evde uygulamayı kim takip eder, mikolojik kontrolü nasıl planlarsınız?", "Which licences, age limits and interactions would you check? How would you counsel the parents about off-label use? Who supports treatment at home, and how would you plan mycological follow-up?")
}
