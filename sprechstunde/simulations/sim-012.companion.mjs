import { t } from './format.mjs'
import { review } from '../shared/contract.mjs'

export default {
  id: 'sim-012', status: review, kind: 'simulation',
  oberarzt: [
    t("Was würden Sie für die Mykologie gewinnen?", "Mikoloji için hangi materyali alırsınız?", "What would you collect for mycology?"),
    t("Wie beraten Sie die Familie bei unklarer Quelle?", "Kaynak belirsizken aileye nasıl bilgi verirsiniz?", "How would you counsel the family while the source is uncertain?")
  ],
  teachBack: {
    prompt: t("Was können Sie der Familie über die mögliche Quelle wirklich sagen?", "Olası kaynak hakkında aileye hangi bilgiyi güvenle verebilirsiniz?", "What can you reliably tell the family about the possible source?"),
    flawedInference: t("Die Katze legt den Erreger bereits fest.", "Kediyle temas etkeni belirlemeye yeter.", "The cat contact identifies the organism.")
  },
  whatIf: {
    hypothetical: t("Was wäre bei schmerzhafter, teigiger Schwellung mit Pusteln?", "Ağrılı, yumuşak, püstüllü şişlik gelişseydi?", "What if a painful boggy swelling with pustules appeared?"),
    discussion: t("Ein Kerion wäre möglich. Bei schwerem Verlauf ist eine rasche fachärztliche Entscheidung schon vor dem endgültigen Erregernachweis wichtig.", "Kerion olasılığı doğar. Ağır tabloda kesin etken sonucu beklenmeden hızlı uzman değerlendirmesi önemlidir.", "A kerion becomes possible. Severe disease calls for prompt specialist assessment even before definitive identification.")
  },
  befund: t("Parietales schuppendes Erythem mit fokalem Haarbruch. Keine druckschmerzhafte Schwellung. Erreger ungeklärt.", "Parietalde skuamlı eritem ve fokal saç kırılması. Basmakla ağrılı şişlik yok. Etken belirsiz.", "Scaly parietal erythema with focal hair breakage. No tender swelling. Organism unknown."),
  therapy: t("Welche Altersgrenzen und Wechselwirkungen wären zu prüfen? Wer begleitet die Anwendung zu Hause und wie planen Sie die klinische und mykologische Kontrolle?", "Hangi yaş sınırları ve etkileşimler kontrol edilmeli? Evde uygulamayı kim takip eder? Klinik ve mikolojik kontrol nasıl planlanır?", "Which age limits and interactions need checking? Who would support treatment at home and how would clinical and mycological follow-up be arranged?")
}
