import { t } from './format.mjs'
import { review } from '../shared/contract.mjs'

export default {
  id: 'sim-010', status: review, kind: 'simulation',
  oberarzt: [
    t("Welche Befunde gehören an den Anfang der Übergabe?", "Devirde önce hangi bulguları aktarırsınız?", "Which findings should lead the handover?"),
    t("Wie dokumentieren Sie den Verdacht ohne vorschnelle Allergiefestlegung?", "Alerjiyi kesinleştirmeden şüpheyi nasıl kaydedersiniz?", "How would you document suspicion without a definitive allergy label?"),
    t("Welche Fachgebiete müssen den Patienten innerhalb des ersten Tages sehen?", "İlk gün içinde hastayı hangi branşlar görmelidir?", "Which specialties need to see the patient within the first day?")
  ],
  teachBack: {
    prompt: t("Wie korrigieren Sie diese Zuordnung, ohne die Einweisung aufzuhalten?", "Sevki geciktirmeden bu nedensellik yorumunu nasıl düzeltirsiniz?", "How would you challenge that attribution without delaying transfer?"),
    flawedInference: t("Das zuletzt eingenommene Mittel ist der Auslöser.", "Sorumlu olan son alınan ilaçtır.", "The last medicine taken must be responsible.")
  },
  whatIf: {
    hypothetical: t("Beide Mittel wären erst nach Ausschlagbeginn eingenommen worden.", "İki ilaca da döküntüden sonra başlanmış olsaydı?", "What if both drugs were started after rash onset?"),
    discussion: t("Dann erklären sie den Beginn nicht. Schmerzmittel werden oft gegen erste Beschwerden eingenommen. Die Warnzeichen bleiben ein Notfall. Erfragen Sie alle Mittel der letzten Wochen, auch rezeptfreie.", "Bu durumda ilaçlar başlangıcı açıklamaz. Ağrı kesiciler çoğu kez ilk yakınmalar için alınır. Uyarı bulguları yine acildir. Son haftalarda alınan her ilacı sorun, reçetesiz olanları da.", "Neither would then explain the onset. Painkillers are often taken for the first symptoms. The warning signs remain an emergency. Ask about every medicine from recent weeks, including over-the-counter products.")
  },
  befund: t("Stamm: druckschmerzhafte livide Makulae, rasche Ausbreitung berichtet. Mundschleimhaut: Erosionen. Konjunktiven gerötet. Nikolski-Zeichen, betroffene Körperoberfläche und Genitalschleimhaut nicht dokumentiert. Anamnestisch Antibiotikum seit neun Tagen, Schmerzmittel seit gestern.", "Gövde: dokunmakla ağrılı morumsu maküller, hızlı yayılım tarif ediliyor. Ağız mukozası: erozyonlar. Konjonktival hiperemi. Nikolsky belirtisi, tutulan vücut yüzeyi ve genital mukoza kaydedilmemiş. Öyküde dokuz gündür antibiyotik, dünden beri ağrı kesici.", "Trunk: tender dusky macules, rapid spread reported. Oral mucosa: erosions. Conjunctival injection. Nikolsky sign, body surface area and genital mucosa not recorded. By history, antibiotic for nine days, painkiller since yesterday."),
  therapy: t("Wie verhindert das Team eine versehentliche Reexposition? Wie prüfen Sie das Verständnis der Warnhinweise und organisieren später die allergologische Abklärung?", "Ekip kazara yeniden maruziyeti nasıl önler? Uyarıların anlaşıldığını nasıl kontrol eder, sonrasında alerji değerlendirmesini nasıl düzenlersiniz?", "How would the team prevent inadvertent re-exposure, check understanding of warnings and arrange subsequent allergy assessment?")
}
