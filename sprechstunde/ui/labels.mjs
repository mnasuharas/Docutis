// Natural DE / TR / EN UI labels for Docutis Sprechstunde.
// Node-safe module: no top-level browser globals.

export const STAGES = Object.freeze(['history', 'exam', 'pending', 'revealed'])
export const CONFIDENCE_CODES = Object.freeze(['low', 'medium', 'high'])

const LABELS = Object.freeze({
  de: {
    moduleTitle: 'Sprechstunde',
    stages: {
      history: 'Anamnese',
      exam: 'Untersuchung',
      pending: 'Rückmeldung',
      revealed: 'Auflösung'
    },
    stageAria: 'Besuchsphase',
    noticeFixture: 'Übungsentwurf · Kein echter Patientenfall · Ärztliche Prüfung ausstehend',
    noticeSimulation: 'Simulationsentwurf · Nur zu Fortbildungszwecken · Ärztliche Prüfung ausstehend',
    complaintLabel: 'Anlass des Besuchs',
    historyHeading: 'Gezielte Anamnese',
    historyCount: (asked, total) => `${asked} von ${total} Fragen gestellt`,
    askAction: 'Fragen',
    askedState: 'Beantwortet',
    proceedToExam: 'Zur Untersuchung',
    examHeading: 'Klinischer Befund',
    anamnesisReview: (count) => count > 0 ? `Bisherige Anamnese (${count})` : 'Anamnese (keine Fragen gestellt)',
    noQuestionsAsked: 'In der Anamnese wurden keine Fragen gestellt.',
    viewerSlotLabel: 'Bildansicht (vorbereitet)',
    viewerSlotNote: 'In diesem Textentwurf ist kein klinisches Foto hinterlegt. Geprüfte Aufnahmen werden später über den gemeinsamen Docutis-Viewer eingebunden.',
    decisionHeading: 'Klinische Einschätzung',
    actionLegend: 'Nächster Schritt',
    reasonLegend: 'Wichtigste Begründung',
    confidenceLegend: 'Sicherheit der Einschätzung',
    confidence: {
      low: 'Unsicher',
      medium: 'Mittel',
      high: 'Sicher'
    },
    commitHint: 'Bitte Schritt, Begründung und Sicherheit wählen.',
    commitAction: 'Einschätzung festlegen',
    pendingHeading: 'Einschätzung festgehalten',
    reflectionHeading: 'Kurze Reflexion',
    delayLabel: 'Vorgesehene Rückmeldezeit im Fall',
    formatDelay: (days) => days === 0
      ? 'Sofort verfügbar'
      : days === 1
        ? '1 Tag (ursprünglicher Abstand)'
        : `${days} Tage (ursprünglicher Abstand)`,
    delayNote: 'Das Ergebnis ist Teil des Fallszenarios und folgt nicht zwingend aus dem gewählten Schritt.',
    revealAction: 'Ergebnis jetzt öffnen',
    revealedHeading: 'Fallbesprechung',
    yourDecisionHeading: 'Ihre vorherige Einschätzung',
    chosenActionLabel: 'Vorgehen',
    chosenReasonLabel: 'Begründung',
    chosenConfidenceLabel: 'Sicherheit',
    resultHeading: 'Einordnung',
    scenarioNote: 'Diese Einordnung gehört zum Fallszenario und hängt nicht von Ihrer vorherigen Auswahl ab.',
    sourcesHeading: 'Quellen',
    notesReview: 'Anamnese und Befund nachlesen',
    completedBadge: 'Besuch abgeschlossen',
    nextPatientAction: 'Nächster Besuch',
    waitingRoom: {
      heading: 'Wartezimmer',
      subtitle: 'Vorschau mit Übungsfällen · Keine Terminplanung oder Speicherung',
      newVisits: 'Neue Vorstellungen',
      pendingResults: 'Offene Rückmeldungen',
      followUps: 'Kontrolltermine',
      openVisit: 'Aufrufen',
      emptyGroup: 'Keine Einträge'
    }
  },
  tr: {
    moduleTitle: 'Poliklinik',
    stages: {
      history: 'Anamnez',
      exam: 'Muayene',
      pending: 'Değerlendirme',
      revealed: 'Sonuç'
    },
    stageAria: 'Görüşme aşaması',
    noticeFixture: 'Alıştırma taslağı · Gerçek hasta kaydı değildir · Hekim incelemesi bekleniyor',
    noticeSimulation: 'Simülasyon taslağı · Yalnızca eğitim amaçlıdır · Hekim incelemesi bekleniyor',
    complaintLabel: 'Başvuru nedeni',
    historyHeading: 'Hedefe yönelik anamnez',
    historyCount: (asked, total) => `${total} sorudan ${asked} tanesi soruldu`,
    askAction: 'Sor',
    askedState: 'Yanıtlandı',
    proceedToExam: 'Muayeneye geç',
    examHeading: 'Klinik muayene',
    anamnesisReview: (count) => count > 0 ? `Anamnez notları (${count})` : 'Anamnez (soru sorulmadı)',
    noQuestionsAsked: 'Anamnez aşamasında soru sorulmadı.',
    viewerSlotLabel: 'Görüntü alanı (hazır)',
    viewerSlotNote: 'Bu metin taslağında klinik fotoğraf yer almaz. Onaylı görseller ileride ortak Docutis görüntüleyicisi ile açılacaktır.',
    decisionHeading: 'Klinik karar',
    actionLegend: 'Sonraki adım',
    reasonLegend: 'Temel gerekçe',
    confidenceLegend: 'Karar güven düzeyi',
    confidence: {
      low: 'Düşük',
      medium: 'Orta',
      high: 'Yüksek'
    },
    commitHint: 'Devam etmek için adım, gerekçe ve güven düzeyini seçin.',
    commitAction: 'Kararı onayla',
    pendingHeading: 'Karar kaydedildi',
    reflectionHeading: 'Kısa değerlendirme',
    delayLabel: 'Senaryoda öngörülen bekleme süresi',
    formatDelay: (days) => days === 0
      ? 'Hemen açılabilir'
      : `${days} gün (başlangıç süresi)`,
    delayNote: 'Sonuç, senaryonun kendisine aittir ve seçtiğiniz adımdan doğrudan kaynaklanmak zorunda değildir.',
    revealAction: 'Sonucu şimdi aç',
    revealedHeading: 'Vaka değerlendirmesi',
    yourDecisionHeading: 'Önceki kararınız',
    chosenActionLabel: 'Seçilen adım',
    chosenReasonLabel: 'Gerekçe',
    chosenConfidenceLabel: 'Güven düzeyi',
    resultHeading: 'Klinik yorum',
    scenarioNote: 'Bu değerlendirme senaryoya aittir; önceki seçiminize göre değişmez.',
    sourcesHeading: 'Kaynaklar',
    notesReview: 'Anamnez ve muayene notları',
    completedBadge: 'Görüşme tamamlandı',
    nextPatientAction: 'Sonraki görüşme',
    waitingRoom: {
      heading: 'Bekleme odası',
      subtitle: 'Alıştırma önizlemesi · Randevu planlaması veya kalıcı kayıt yoktur',
      newVisits: 'Yeni başvurular',
      pendingResults: 'Bekleyen sonuçlar',
      followUps: 'Kontrol randevuları',
      openVisit: 'Görüşmeye al',
      emptyGroup: 'Kayıt yok'
    }
  },
  en: {
    moduleTitle: 'Clinic',
    stages: {
      history: 'History',
      exam: 'Exam',
      pending: 'Pending',
      revealed: 'Result'
    },
    stageAria: 'Encounter stage',
    noticeFixture: 'Practice draft · Not a real patient record · Clinician review required',
    noticeSimulation: 'Simulation draft · Educational use only · Clinician review required',
    complaintLabel: 'Presenting reason',
    historyHeading: 'Focused history',
    historyCount: (asked, total) => `${asked} of ${total} questions asked`,
    askAction: 'Ask',
    askedState: 'Answered',
    proceedToExam: 'Proceed to examination',
    examHeading: 'Clinical examination',
    anamnesisReview: (count) => count > 0 ? `History notes (${count})` : 'History (no questions asked)',
    noQuestionsAsked: 'No history questions were asked.',
    viewerSlotLabel: 'Image viewer slot',
    viewerSlotNote: 'No clinical photograph is attached to this text draft. Clinician-approved imagery will mount here via the shared Docutis viewer.',
    decisionHeading: 'Clinical decision',
    actionLegend: 'Next step',
    reasonLegend: 'Primary rationale',
    confidenceLegend: 'Confidence level',
    confidence: {
      low: 'Low',
      medium: 'Moderate',
      high: 'High'
    },
    commitHint: 'Select a next step, rationale, and confidence level.',
    commitAction: 'Commit decision',
    pendingHeading: 'Decision recorded',
    reflectionHeading: 'Immediate reflection',
    delayLabel: 'Scheduled scenario delay',
    formatDelay: (days) => days === 0
      ? 'Available immediately'
      : days === 1
        ? '1 day (original delay)'
        : `${days} days (original delay)`,
    delayNote: 'The result belongs to the scenario and does not necessarily follow from your chosen step.',
    revealAction: 'Open result now',
    revealedHeading: 'Case discussion',
    yourDecisionHeading: 'Your previous decision',
    chosenActionLabel: 'Next step',
    chosenReasonLabel: 'Rationale',
    chosenConfidenceLabel: 'Confidence',
    resultHeading: 'Discussion',
    scenarioNote: 'This discussion belongs to the scenario and is independent of your selected step.',
    sourcesHeading: 'References',
    notesReview: 'Review history and examination',
    completedBadge: 'Visit complete',
    nextPatientAction: 'Next patient',
    waitingRoom: {
      heading: 'Waiting room',
      subtitle: 'Practice fixture preview · No scheduling engine or saved data',
      newVisits: 'New visits',
      pendingResults: 'Pending results',
      followUps: 'Follow-up appointments',
      openVisit: 'See patient',
      emptyGroup: 'No visits'
    }
  }
})

export function getLabels(lang) {
  return LABELS[lang] || LABELS.de
}
