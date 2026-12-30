import { t } from './format.mjs'
import { review } from '../shared/contract.mjs'

export default {
  id: 'sim-004', status: review, kind: 'simulation',
  oberarzt: [
    t("Was erfasst der DLQI zusätzlich zur Fläche?", "DLQI alana ek olarak neyi ölçer?", "What does the DLQI add to surface area?"),
    t("Wie prüfen Sie, ob die Fissuren zur selben Erkrankung gehören?", "Fissürlerin aynı hastalığa ait olup olmadığını nasıl araştırırsınız?", "How would you test whether the fissures belong to the same disease?"),
    t("Welchen Fragebogen nutzen Sie zum Gelenkscreening?", "Eklem taramasında hangi anketi kullanırsınız?", "Which questionnaire would you use to screen the joints?")
  ],
  teachBack: {
    prompt: t("Wie würden Sie die Folgen für das Klavierspiel einbeziehen?", "Piyano çalmadaki güçlüğü bu değerlendirmeye nasıl katarsınız?", "Where does difficulty playing the piano fit in that assessment?"),
    flawedInference: t("Wenig Fläche bedeutet leichte Erkrankung.", "Alan küçükse hastalık hafiftir.", "Limited area means mild disease.")
  },
  whatIf: {
    hypothetical: t("Neu käme ein geschwollener, morgens steifer Finger hinzu.", "Sabah tutukluğu olan şiş bir parmak eklenseydi?", "Suppose a finger became swollen and stiff in the morning."),
    discussion: t("Bei Verdacht auf Psoriasisarthritis wird die zeitnahe rheumatologische Abklärung wichtig.", "Psoriatik artrit şüphesinde gecikmeden romatoloji değerlendirmesi önem kazanır.", "Suspected psoriatic arthritis warrants prompt rheumatology assessment.")
  },
  befund: t("Ellenbogen beidseits: scharf begrenzte, silbrig schuppende Plaques. Fingerbeeren: Fissuren. Nagelplatten: einzelne Grübchen. Befall hinter den Ohren nur anamnestisch. Keine Morgensteifigkeit angegeben, Einschränkung beim Klavierspielen.", "Dirsekler, iki taraflı: keskin sınırlı, gümüşi skuamlı plaklar. Parmak uçları: fissürler. Tırnak plakları: birkaç çukurcuk. Kulak arkası tutulumu yalnızca öyküde. Sabah tutukluğu tarif edilmiyor, piyano çalmada kısıtlanma var.", "Elbows, bilateral: well-demarcated plaques with silvery scale. Finger pads: fissures. Nail plates: a few pits. Involvement behind the ears by history only. No morning stiffness reported, piano playing limited."),
  therapy: t("Welche Präparate eignen sich für welchen Ort? Ab wann besprechen Sie eine Systemtherapie? Wie passt die Behandlung zu den Proben und wann prüfen Sie die Spieldauer erneut?", "Hangi ürün hangi bölgeye uygun? Sistemik tedaviyi ne zaman konuşursunuz? Uygulama provalara nasıl uyar, çalma süresini ne zaman yeniden değerlendirirsiniz?", "Which preparation suits which site? When would you discuss systemic treatment? How does treatment fit around rehearsals, and when will you recheck playing time?")
}
