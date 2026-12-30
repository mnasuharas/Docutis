import { t } from './format.mjs'
import { review } from '../shared/contract.mjs'

export default {
  id: 'sim-006', status: review, kind: 'simulation',
  oberarzt: [
    t("Was wäre ein direkter Nachweis?", "Doğrudan kanıt ne olurdu?", "What would constitute direct evidence?"),
    t("Wie erklären Sie die Kontaktabklärung ohne Schuldzuweisung?", "Temaslı değerlendirmesini suçlamadan nasıl anlatırsınız?", "How would you explain contact assessment without blame?"),
    t("Woran würden Sie eine bakterielle Superinfektion erkennen?", "Bakteriyel süperenfeksiyonu nasıl anlarsınız?", "How would you recognise bacterial superinfection?")
  ],
  teachBack: {
    prompt: t("Wie erklären Sie den Unterschied zwischen fehlendem Nachweis und Ausschluss?", "Kanıt bulunmamasıyla tanının dışlanması arasındaki farkı nasıl anlatırsınız?", "How would you explain the difference between failing to see a sign and ruling out a disease?"),
    flawedInference: t("Ohne sichtbaren Gang scheidet Skabies aus.", "Tünel görünmüyorsa uyuz olamaz.", "No visible burrow rules out scabies.")
  },
  whatIf: {
    hypothetical: t("Was wäre bei einer beschwerdefreien Schwester?", "Ablasında hiç yakınma olmasaydı?", "What if his sister had no symptoms?"),
    discussion: t("Bei einer Erstinfestation beginnen Symptome erst nach 2 bis 5 Wochen. Das gemeinsame Bett bleibt deshalb wichtig, auch für die gleichzeitige Behandlung.", "İlk bulaşta belirtiler ancak 2 ila 5 hafta sonra başlar. Aynı yatakta uyumak bu nedenle önemini korur, eş zamanlı tedavi açısından da.", "In a first infestation, symptoms only start after 2 to 5 weeks. Sharing a bed therefore still matters, including for simultaneous treatment.")
  },
  befund: t("Interdigital, volar an den Handgelenken und periumbilikal exkoriierte Papeln. Ellenbeugen trocken. Keine sicheren Milbengänge. Dermatoskopie ausstehend. Anamnestisch nächtlicher Juckreiz, Schwester ebenfalls betroffen.", "Parmak araları, el bileklerinin iç yüzü ve göbek çevresinde ekskoriye papüller. Dirsek içleri kuru. Belirgin tünel yok. Dermoskopi yapılmadı. Öyküde gece kaşıntısı, ablasında da benzer yakınma.", "Excoriated papules in the finger webs, on the flexor wrists and around the umbilicus. Dry elbow creases. No definite burrows. Dermoscopy outstanding. By history, night-time itch, sister also affected."),
  therapy: t("Laut RKI ist topisches Permethrin erste Wahl. Ein vermindertes Ansprechen ist möglich. Welche Altersgrenzen gelten für die Präparate? Wie behandeln Sie enge Kontakte gleichzeitig, auch ohne Symptome? Wie unterscheiden Sie bei der Kontrolle Anwendungsfehler, Reinfestation, vermindertes Ansprechen auf Permethrin und postskabiöses Ekzem?", "RKI’ye göre ilk seçenek topikal permetrindir. Yanıt azalabilir. İlaçların yaş sınırları neler? Yakın temaslıları belirtileri olmasa da nasıl aynı anda tedavi edersiniz? Kontrolde uygulama hatasını, yeniden bulaşı, permetrine azalmış yanıtı ve uyuz sonrası egzamayı nasıl ayırırsınız?", "The RKI recommends topical permethrin first line. Reduced response is possible. Which age limits apply to the products? How would you treat close contacts at the same time, even without symptoms? At review, how do you separate application errors, reinfestation, reduced response to permethrin and post-scabietic eczema?")
}
