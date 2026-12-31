import { t } from './format.mjs'
import { review } from '../shared/contract.mjs'

export default {
  id: 'sim-007', status: review, kind: 'simulation',
  oberarzt: [
    t("Wie trennen Sie Auslöser und Ursache?", "Tetikleyici ile nedeni nasıl ayırırsınız?", "How would you distinguish trigger from cause?"),
    t("Welche Augenbeschwerden ändern die Dringlichkeit?", "Hangi göz yakınmaları aciliyeti değiştirir?", "Which eye symptoms change urgency?"),
    t("Welche Befunde würden eher zu Lupus erythematodes oder Kontaktekzem passen?", "Hangi bulgular lupus eritematozus veya kontakt dermatitle daha uyumlu olurdu?", "Which findings would fit lupus erythematosus or contact dermatitis better?")
  ],
  teachBack: {
    prompt: t("Welche Zeitangaben sollte der Kollege noch einmal vergleichen?", "Asistan hangi iki olayın zamanını yeniden karşılaştırmalı?", "Which two events should your colleague put back in chronological order?"),
    flawedInference: t("Das Peeling erklärt auch die früheren Schübe.", "Önceki ataklar da peeling yüzündendir.", "The exfoliant accounts for the earlier episodes too.")
  },
  whatIf: {
    hypothetical: t("Was wäre bei neuer Visusminderung?", "Yeni görme azalması olsaydı?", "What if vision had newly declined?"),
    discussion: t("Bei neuer Sehverschlechterung, Augenschmerz oder Lichtscheu noch am selben Tag augenärztlich abklären. Bei plötzlichem Sehverlust sofort in die Notaufnahme. Unbehandelte Hornhautinfiltrate können ulzerieren. Die Ursache bleibt offen.", "Yeni görme azalması, göz ağrısı veya fotofobide aynı gün göz hekimi değerlendirmesi gerekir. Ani görme kaybında hemen acile başvurulmalıdır. Tedavisiz kornea infiltratları ülserleşebilir. Neden henüz belirsizdir.", "New visual impairment, eye pain or photophobia warrants same-day ophthalmic assessment. Sudden vision loss requires immediate emergency care. Untreated corneal infiltrates can ulcerate. The cause remains uncertain.")
  },
  befund: t("Gesicht zentrofazial: persistierendes Erythem, Teleangiektasien, wenige Papeln, keine Komedonen. Lidränder und Augen nicht untersucht. Anamnestisch Zunahme bei heißen Getränken, abends Sandgefühl ohne Schmerzen oder Sehstörung.", "Yüz, sentrofasiyal: kalıcı eritem, telenjiektaziler, az sayıda papül, komedon yok. Göz kapağı kenarları ve gözler muayene edilmedi. Öyküde sıcak içecekle artış, akşamları ağrısız ve görme kaybı olmaksızın batma hissi.", "Central face: persistent erythema, telangiectasia, sparse papules, no comedones. Lid margins and eyes not examined. By history, worse with hot drinks, gritty eyes in the evening without pain or visual change."),
  therapy: t("Welche Inhaltsstoffe werden nicht vertragen? Welche vereinfachte Pflege ist machbar? Wie kontrollieren Sie Haut und Augen getrennt?", "Hangi bileşenler tolere edilmiyor? Nasıl bir sade bakım sürdürülebilir? Deri ve göz yakınmaları ayrı ayrı nasıl izlenir?", "Which ingredients are poorly tolerated? What simpler routine is feasible? How will you review skin and eye symptoms separately?")
}
