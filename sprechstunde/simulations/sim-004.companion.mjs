import { t } from './format.mjs'
import { review } from '../shared/contract.mjs'

export default {
  id: 'sim-004', status: review, kind: 'simulation',
  oberarzt: [
    t("Was erfasst der DLQI zusätzlich zur Fläche?", "DLQI alana ek olarak neyi ölçer?", "What does DLQI add to surface area?"),
    t("Wie prüfen Sie, ob die Fissuren dazugehören?", "Fissürlerin aynı tabloya ait olduğunu nasıl araştırırsınız?", "How would you link the fissures to the plaques?")
  ],
  teachBack: {
    prompt: t("Wie würden Sie die Folgen für das Klavierspiel einbeziehen?", "Piyano çalmadaki güçlüğü bu değerlendirmeye nasıl katarsınız?", "Where does difficulty playing the piano fit in that assessment?"),
    flawedInference: t("Wenig Fläche bedeutet leichte Erkrankung.", "Alan küçükse hastalık hafiftir.", "Limited area means mild disease.")
  },
  whatIf: {
    hypothetical: t("Neu käme ein geschwollener, morgens steifer Finger hinzu.", "Sabah tutukluğu olan şiş bir parmak eklenseydi?", "Suppose a finger became swollen and stiff in the morning."),
    discussion: t("Bei Verdacht auf Psoriasisarthritis wird die zeitnahe rheumatologische Abklärung wichtig.", "Psoriatik artrit şüphesinde gecikmeden romatoloji değerlendirmesi önem kazanır.", "Suspected psoriatic arthritis warrants prompt rheumatology assessment.")
  },
  befund: t("Streckseitige Plaques, Nagelgrübchen, schmerzhafte Fingerkuppenrhagaden mit beruflicher Einschränkung.", "Ekstansör plaklar, tırnak çukurcukları ve mesleki işlevi kısıtlayan ağrılı parmak ucu ragadları.", "Extensor plaques, nail pits and painful fingertip fissures limiting work."),
  therapy: t("Welche Präparate eignen sich für welchen Ort? Welche Gegenanzeigen bestehen dort? Wie passen Anwendungen zu Proben und wann prüfen Sie die Spieldauer erneut?", "Hangi ürün hangi bölgeye uygun, nerede sakıncalı? Uygulama provalara nasıl uyar? Çalma süresini ne zaman tekrar değerlendirirsiniz?", "Which preparations suit each site and which are contraindicated there? How would use fit rehearsals and when would you review playing time?")
}
