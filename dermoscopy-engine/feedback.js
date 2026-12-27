/* Educational feedback. Compares learner observations with what a case record documents.
   Silence in the record is never read as absence, and a learner answer never becomes a finding.
   Educational draft. Clinician review required. */
(function (root) {
  "use strict";
  const KB = root.DOCUTIS_DERMO_KB, C = root.DOCUTIS_DERMO_COMPARISONS, E = root.DOCUTIS_DERMO_EVIDENCE;
  const t = (en, tr, de) => Object.freeze({ en, tr, de });

  const MESSAGES = Object.freeze({
    confirmed: t("You named a structure that this case documents.", "Bu vakada belgelenen bir yapıyı tanıdın.", "Du hast eine in diesem Fall dokumentierte Struktur erkannt."),
    confirmed_general: t("The general finding is documented. The record does not state your more specific reading in this field.", "Genel bulgu belgelenmiştir. Daha ayrıntılı yorumun kayıtta bu alanda belirtilmemiştir.", "Der allgemeine Befund ist dokumentiert. Deine genauere Einordnung ist in diesem Feld nicht vermerkt."),
    probable_match: t("The record lists this structure as probable, so your answer is plausible but not certain.", "Kayıt bu yapıyı olası olarak belirtir; yanıtın makuldür ama kesin değildir.", "Der Fall führt diese Struktur als wahrscheinlich. Deine Antwort ist plausibel, aber nicht sicher."),
    missed: t("This case documents a structure that you did not select. Look again.", "Bu vakada seçmediğin bir yapı belgelenmiş. Yeniden bak.", "In diesem Fall ist eine Struktur dokumentiert, die du nicht gewählt hast. Sieh noch einmal hin."),
    possible_unselected: t("The record lists this as probable. Not selecting it is not an error.", "Kayıt bunu olası olarak belirtir. Seçmemek hata değildir.", "Der Fall führt dies als wahrscheinlich. Es nicht zu wählen ist kein Fehler."),
    unsure: t("You were unsure here. The case documents this structure.", "Burada emin değildin. Vakada bu yapı belgelenmiş.", "Hier warst du unsicher. Der Fall dokumentiert diese Struktur."),
    unassessable: t("You marked this as not assessable. It is not counted.", "Bunu değerlendirilemez olarak işaretledin. Hesaba katılmaz.", "Du hast dies als nicht beurteilbar markiert. Es zählt nicht."),
    contradicted: t("The record states that this structure is not visible in this image.", "Kayıt bu yapının bu görüntüde görülmediğini belirtir.", "Laut Fall ist diese Struktur auf diesem Bild nicht sichtbar."),
    agreed_absence: t("You did not select a structure that the record describes as not visible here.", "Kayıtta burada görülmediği belirtilen bir yapıyı seçmedin.", "Du hast eine Struktur nicht gewählt, die hier als nicht sichtbar beschrieben ist."),
    not_judged: t("The record says nothing about this structure. Your answer is neither right nor wrong.", "Kayıtta bu yapı hakkında bilgi yok. Yanıtın ne doğru ne yanlış sayılır.", "Zu dieser Struktur sagt der Fall nichts. Deine Antwort gilt weder als richtig noch als falsch."),
    not_asked: t("This case documents a structure that this pathway did not ask about.", "Bu vakada, bu yolun sormadığı bir yapı belgelenmiş.", "Der Fall dokumentiert eine Struktur, nach der dieser Pfad nicht gefragt hat."),
    documented_uncertain: t("The record itself is uncertain about this structure.", "Kayıt bu yapı konusunda kendisi de belirsizdir.", "Der Fall selbst ist bei dieser Struktur unsicher.")
  });
  const LIMITS = Object.freeze({
    not_reviewed: t("No clinician has reviewed this case for teaching yet.", "Bu vaka eğitim kullanımı için henüz bir hekim tarafından incelenmedi.", "Dieser Fall wurde noch nicht ärztlich für die Lehre geprüft."),
    no_histology: t("The source reports the diagnosis without histopathology.", "Kaynak tanıyı histopatoloji belirtmeden bildirir.", "Die Quelle nennt die Diagnose ohne Histopathologie."),
    single_frame: t("One image cannot show change over time or the whole lesion in depth.", "Tek görüntü zaman içindeki değişimi veya lezyonun tüm derinliğini göstermez.", "Ein einzelnes Bild zeigt weder Veränderung noch die gesamte Tiefe der Läsion."),
    image_limited: t("You rated the image as limited.", "Görüntüyü sınırlı kullanılabilir olarak değerlendirdin.", "Du hast das Bild als eingeschränkt nutzbar bewertet."),
    no_evidence: t("No structure is documented for this case, so observations cannot be checked.", "Bu vakada belgelenmiş yapı yok; gözlemler karşılaştırılamaz.", "Für diesen Fall ist keine Struktur dokumentiert, Beobachtungen lassen sich daher nicht abgleichen.")
  });

  /* questions: active questions in order. answers: session answers. Returns what the learner said about structures. */
  function readObservations(questions, answers) {
    const selected = new Map(), denied = new Set(), unsure = new Set(), unassessable = new Set(), offered = new Set();
    for (const question of questions) {
      const answer = answers[question.id];
      if (!answer) continue;
      const own = question.structureId ? [question.structureId] : question.options.flatMap(row => row.structureId || []);
      // A gate such as "Which basic elements?" also covers the structures behind each option.
      const behind = root.DOCUTIS_DERMO_QUESTIONS.questions.filter(row => row.when.length && row.when.some(rule => rule.question === question.id));
      const reach = behind.flatMap(row => {
        const open = row.when.every(rule => rule.question !== question.id || answer.values.some(value => rule.in.includes(value)));
        return open ? [] : row.options.flatMap(item => item.structureId || []);
      });
      const ids = [...own, ...reach];
      if (answer.status === "unsure") ids.forEach(id => unsure.add(id));
      else if (answer.status !== "answered") ids.forEach(id => unassessable.add(id));
      else {
        ids.forEach(id => offered.add(id));
        const chosen = question.structureId ? (answer.values[0] === "yes" ? [question.structureId] : [])
          : question.options.filter(row => answer.values.includes(row.id)).flatMap(row => row.structureId || []);
        chosen.forEach(id => selected.set(id, { structureId: id, questionId: question.id, confidence: answer.confidence }));
        own.filter(id => !chosen.includes(id)).forEach(id => denied.add(id));
      }
    }
    return { selected, denied, unsure, unassessable, offered };
  }

  function build({ questions, answers, evidence, language, relatedCases }) {
    const l = KB.languages.includes(language) ? language : "en";
    const seen = readObservations(questions, answers);
    const variantsOf = id => [...seen.selected.keys()].filter(other => (KB.get(other) || {}).variantOf === id);
    const groups = {
      confirmedObservations: [], probableObservations: [], missedDocumented: [], uncertainObservations: [],
      unassessable: [], contradicted: [], agreedAbsences: [], notJudged: [], notAsked: [], documentedUncertain: []
    };
    const settled = new Set();
    const entry = (structureId, message, finding, extra) => {
      const row = KB.localise(structureId, l), level = finding ? finding.level : null;
      return Object.freeze({
        structureId, name: row.name, message: MESSAGES[message][l], code: message, recognition: row.recognition, distinguishingFeature: row.distinguishingFeature,
        evidenceLevel: level, evidenceLabel: level ? E.LEVELS[level].label[l] : null,
        casePatternId: finding ? finding.casePatternId : null, clinicianReviewed: finding ? finding.clinicianReviewed : false,
        note: finding && evidence.revealed ? evidence.notes[finding.casePatternId] || null : null,
        confidence: (seen.selected.get(structureId) || {}).confidence || null, ...extra
      });
    };

    for (const finding of evidence.findings) {
      const id = finding.structureId, variants = variantsOf(id);
      const overlaps = finding.status === "absent_in_frame" ? [] : KB.get(id).overlapsWith.filter(other => seen.selected.has(other));
      const picked = seen.selected.has(id) || variants.length > 0 || overlaps.length > 0;
      if (finding.status === "present") {
        if (picked) {
          groups.confirmedObservations.push(entry(id, "confirmed", finding));
          [...variants, ...overlaps].forEach(other => groups.notJudged.push(entry(other, "confirmed_general", null, { documentedAs: id })));
        } else if (seen.unsure.has(id)) groups.uncertainObservations.push(entry(id, "unsure", finding));
        else if (seen.unassessable.has(id)) groups.unassessable.push(entry(id, "unassessable", finding));
        else if (seen.offered.has(id)) groups.missedDocumented.push(entry(id, "missed", finding));
        else groups.notAsked.push(entry(id, "not_asked", finding));
      } else if (finding.status === "probable") {
        groups.probableObservations.push(entry(id, picked ? "probable_match" : "possible_unselected", finding, { selected: picked }));
      } else if (finding.status === "absent_in_frame") {
        if (picked) [...(seen.selected.has(id) ? [id] : []), ...variants].forEach(other => groups.contradicted.push(entry(other, "contradicted", finding)));
        else if (seen.denied.has(id)) groups.agreedAbsences.push(entry(id, "agreed_absence", finding));
      } else groups.documentedUncertain.push(entry(id, "documented_uncertain", finding, { selected: picked }));
      [id, ...variants, ...(finding.status === "present" ? overlaps : [])].forEach(other => settled.add(other));
    }
    for (const id of seen.selected.keys()) if (!settled.has(id)) groups.notJudged.push(entry(id, "not_judged", null));
    // An "unsure" answer is kept even where the record is silent.
    const unsureQuestions = questions.filter(row => answers[row.id] && answers[row.id].status === "unsure").map(row => row.id);

    const present = evidence.findings.filter(row => row.status === "present").map(row => row.structureId);
    const focus = [...groups.contradicted, ...groups.missedDocumented, ...groups.uncertainObservations, ...groups.notJudged.filter(row => row.code === "not_judged")].map(row => row.structureId);
    const pairs = new Map();
    const addPair = row => { if (row && !pairs.has(row.id)) pairs.set(row.id, row); };
    for (const a of focus) for (const b of [...present, ...seen.selected.keys()]) if (a !== b) addPair(C.get(a, b));
    for (const id of focus) addPair(C.forStructure(id)[0]);
    const distinctions = [...pairs.values()].slice(0, 3).map(row => C.localise(row.structures[0], row.structures[1], l));

    const topics = [...new Set([
      ...groups.contradicted.filter(row => row.confidence === "high").map(row => row.structureId),
      ...[...groups.contradicted, ...groups.missedDocumented, ...groups.uncertainObservations].map(row => row.structureId)
    ])].map(id => Object.freeze({ structureId: id, name: KB.get(id).name[l], difficulty: KB.get(id).difficulty }));

    const limits = [];
    if (!evidence.findings.length) limits.push("no_evidence");
    if (evidence.caseId && !evidence.clinicianReviewed) limits.push("not_reviewed");
    if (evidence.caseId && evidence.confirmationMethod !== "histopathology" && evidence.revealed) limits.push("no_histology");
    limits.push("single_frame");
    if ((answers["image-quality"] || { values: [] }).values[0] === "limited") limits.push("image_limited");

    const differential = !evidence.revealed ? null : Object.freeze({
      diagnosis: evidence.diagnosisLabel, options: evidence.differentials, closestMimic: evidence.closestMimic, trap: evidence.trap,
      structureLimits: Object.freeze(present.map(id => Object.freeze({ structureId: id, limitation: KB.get(id).limitation[l] })))
    });
    return Object.freeze({
      kind: "educational_feedback", schemaVersion: 1, caseId: evidence.caseId, language: l, revealed: evidence.revealed,
      ...Object.fromEntries(Object.entries(groups).map(([name, rows]) => [name, Object.freeze(rows)])),
      unsureQuestions: Object.freeze(unsureQuestions), distinctions: Object.freeze(distinctions), revisionTopics: Object.freeze(topics),
      relatedCases: Object.freeze(evidence.revealed ? relatedCases || [] : []), differential,
      limits: Object.freeze(limits.map(code => Object.freeze({ code, text: LIMITS[code][l] }))),
      disclaimer: KB.disclaimer[l], reviewStatus: KB.reviewStatus,
      counts: Object.freeze(Object.fromEntries(Object.entries(groups).map(([name, rows]) => [name, rows.length])))
    });
  }

  root.DOCUTIS_DERMO_FEEDBACK = Object.freeze({ MESSAGES, LIMITS, build, readObservations });
})(typeof window !== "undefined" ? window : globalThis);
