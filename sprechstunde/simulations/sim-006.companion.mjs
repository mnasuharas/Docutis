import { t } from './format.mjs'
import { review } from '../shared/contract.mjs'

export default {
  id: 'sim-006', status: review, kind: 'simulation',
  oberarzt: [
    t("Was wäre ein direkter Nachweis?", "Doğrudan kanıt ne olurdu?", "What would constitute direct evidence?"),
    t("Wie erklären Sie die Kontaktabklärung ohne Schuldzuweisung?", "Temaslı değerlendirmesini suçlamadan nasıl anlatırsınız?", "How would you explain contact assessment without blame?")
  ],
  teachBack: {
    prompt: t("Wie erklären Sie den Unterschied zwischen fehlendem Nachweis und Ausschluss?", "Kanıt bulunmamasıyla tanının dışlanması arasındaki farkı nasıl anlatırsınız?", "How would you explain the difference between failing to see a sign and ruling out a disease?"),
    flawedInference: t("Ohne sichtbaren Gang scheidet Skabies aus.", "Tünel görünmüyorsa uyuz olamaz.", "No visible burrow rules out scabies.")
  },
  whatIf: {
    hypothetical: t("Was wäre bei einer beschwerdefreien Schwester?", "Ablasında hiç yakınma olmasaydı?", "What if his sister had no symptoms?"),
    discussion: t("Fehlender Juckreiz schließt eine frühe Infestation nicht aus. Die Art des Kontakts bleibt wichtig.", "Erken dönemde kaşıntı olmayabilir. Temasın niteliği hâlâ önemlidir.", "Early infestation can be asymptomatic. The nature of contact still matters.")
  },
  befund: t("Nächtlicher Pruritus, interdigitale und periumbilikale Kratzpapeln. Schwester ebenfalls symptomatisch. Keine sicheren Gänge.", "Gece kaşıntısı, interdigital ve periumbilikal ekskoriye papüller. Ablada da yakınma var. Tünel net değil.", "Nocturnal itch with excoriated interdigital and periumbilical papules. Symptomatic sibling. No definite burrows."),
  therapy: t("Welche Altersgrenzen gelten? Wie ließe sich bei gesicherter Diagnose die gleichzeitige Versorgung enger Kontakte organisieren? Was wird bei der Kontrolle erfragt?", "Yaş sınırları neler? Tanı kesinleşirse yakın temaslıların eş zamanlı tedavisi nasıl düzenlenebilir? Kontrolde neler sorulur?", "Which age restrictions apply? If confirmed, how could the family coordinate simultaneous treatment of close contacts? What would you ask at review?")
}
