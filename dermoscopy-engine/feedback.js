/* Educational feedback. Compares learner observations with what a case record documents.
   Silence in the record is never read as absence, and a learner answer never becomes a finding.
   Educational draft. Clinician review required. */
(function (root) {
  "use strict";
  const KB = root.DOCUTIS_DERMO_KB, C = root.DOCUTIS_DERMO_COMPARISONS, E = root.DOCUTIS_DERMO_EVIDENCE;
  const t = (en, tr, de) => Object.freeze({ en, tr, de });

  // Impersonal wording, so that it fits the formal address of the interface in Turkish and German.
  const MESSAGES = Object.freeze({
    confirmed: t("Matches the case record: this structure is documented here.", "Vaka kaydıyla uyumlu: bu yapı burada belgelenmiş.", "Stimmt mit dem Fall überein: Diese Struktur ist hier dokumentiert."),
    confirmed_source: t("Matches the original publication, which describes this structure in this lesion.", "Özgün yayınla uyumlu: yayın bu lezyonda bu yapıyı tanımlıyor.", "Stimmt mit der Originalpublikation überein, die diese Struktur in dieser Läsion beschreibt."),
    confirmed_general: t("The general finding is documented. The record does not state the more specific reading.", "Genel bulgu belgelenmiş. Daha ayrıntılı yorum kayıtta belirtilmemiş.", "Der allgemeine Befund ist dokumentiert. Die genauere Einordnung ist nicht vermerkt."),
    probable_match: t("Documented as probable. The reading is plausible, not certain.", "Olası olarak belgelenmiş. Yorum makul, ancak kesin değil.", "Als wahrscheinlich dokumentiert. Die Einordnung ist plausibel, aber nicht gesichert."),
    missed: t("Documented here but not selected. Compare the image with the recognition clue.", "Burada belgelenmiş, ancak seçilmemiş. Görüntüyü tanıma ipucuyla karşılaştırın.", "Hier dokumentiert, aber nicht gewählt. Bild und Erkennungshinweis vergleichen."),
    missed_source: t("The original publication describes this structure in this lesion, but it was not selected.", "Özgün yayın bu lezyonda bu yapıyı tanımlıyor, ancak seçilmemiş.", "Die Originalpublikation beschreibt diese Struktur in dieser Läsion. Sie wurde nicht gewählt."),
    possible_unselected: t("Documented as probable only. Not selecting it is not an error.", "Yalnızca olası olarak belgelenmiş. Seçilmemesi hata değildir.", "Nur als wahrscheinlich dokumentiert. Sie nicht zu wählen ist kein Fehler."),
    probable_not_asked: t("Documented as probable. This pathway did not ask about it.", "Olası olarak belgelenmiş. Bu yol bu yapıyı sormadı.", "Als wahrscheinlich dokumentiert. Dieser Pfad hat nicht danach gefragt."),
    unsure: t("Marked as unsure. The structure is documented in this case.", "Emin olunmadığı belirtilmiş. Bu yapı vakada belgelenmiş.", "Als unsicher markiert. Die Struktur ist in diesem Fall dokumentiert."),
    unassessable: t("Marked as not assessable, so it does not count.", "Değerlendirilemez olarak işaretlenmiş; hesaba katılmaz.", "Als nicht beurteilbar markiert und daher nicht gewertet."),
    contradicted: t("The record states that this structure is not visible in this image. Check the lookalike.", "Kayda göre bu yapı bu görüntüde görülmüyor. Karıştığı yapıyla karşılaştırın.", "Laut Fall ist diese Struktur auf diesem Bild nicht sichtbar. Mit der ähnlichen Struktur vergleichen."),
    contradicted_source: t("The original publication states that this structure is absent in this lesion. Check the lookalike.", "Özgün yayın bu lezyonda bu yapının bulunmadığını belirtiyor. Karıştığı yapıyla karşılaştırın.", "Laut Originalpublikation fehlt diese Struktur in dieser Läsion. Mit der ähnlichen Struktur vergleichen."),
    agreed_absence: t("Correctly not selected: it is described as not visible here.", "Seçilmemesi kayıtla uyumlu: burada görülmediği belirtilmiş.", "Zu Recht nicht gewählt: Sie ist hier als nicht sichtbar beschrieben."),
    not_judged: t("Not documented in this case, so the answer is neither right nor wrong. Use the clue to check the image again.", "Bu vakada belgelenmemiş; yanıt ne doğru ne yanlış sayılır. İpucuyla görüntüyü yeniden değerlendirin.", "In diesem Fall nicht dokumentiert, daher weder richtig noch falsch. Das Bild anhand des Hinweises erneut prüfen."),
    documented_as_alternative: t("The case documents the opposite reading of the same feature. Compare the criteria that separate the two.", "Vakada aynı özelliğin karşıt yorumu belgelenmiş. İkisini ayıran ölçütleri karşılaştırın.", "Der Fall dokumentiert die gegenteilige Einordnung desselben Merkmals. Die trennenden Kriterien vergleichen."),
    other_frame: t("The publication shows this structure in another frame of the same lesion. It cannot be confirmed in this image.", "Yayın bu yapıyı aynı lezyonun başka bir görüntüsünde gösteriyor. Bu görüntüde doğrulanamaz.", "Die Publikation zeigt diese Struktur auf einem anderen Bild derselben Läsion. Auf diesem Bild ist sie nicht belegbar."),
    clinical_only: t("A related change is described on the clinical photograph only. The dermoscopic image has no statement about it.", "İlişkili değişiklik yalnızca klinik fotoğrafta tanımlanmış. Dermatoskopik görüntü için kayıt yok.", "Eine verwandte Veränderung ist nur auf dem klinischen Foto beschrieben. Zum dermatoskopischen Bild fehlt eine Angabe."),
    frame_limited: t("This image does not show the area well enough to confirm or exclude the structure.", "Bu görüntü, yapıyı doğrulamak veya dışlamak için ilgili alanı yeterince göstermiyor.", "Dieses Bild zeigt das Areal nicht gut genug, um die Struktur zu bestätigen oder auszuschließen."),
    not_asked: t("Documented in this case, but this pathway did not ask about it.", "Bu vakada belgelenmiş, ancak bu yol bu yapıyı sormadı.", "In diesem Fall dokumentiert, dieser Pfad hat aber nicht danach gefragt."),
    documented_uncertain: t("The available sources are uncertain or disagree about this structure, so it is not scored.", "Eldeki kaynaklar bu yapı konusunda belirsiz veya uyumsuz; bu nedenle puanlanmaz.", "Die Quellen sind bei dieser Struktur unsicher oder uneinig, daher wird sie nicht gewertet.")
  });
  // Opposite readings of one feature. Documenting one side is no proof that the other is absent everywhere.
  const OPPOSITES = Object.freeze([
    ["typical-pigment-network", "atypical-pigment-network"], ["regular-dots", "irregular-dots"], ["regular-globules", "irregular-globules"],
    ["central-blotch", "irregular-blotch"], ["regular-nail-lines", "irregular-nail-lines"]
  ].map(Object.freeze));
  const oppositeOf = id => { const pair = OPPOSITES.find(row => row.includes(id)); return pair ? pair.find(other => other !== id) : null; };
  const LIMITS = Object.freeze({
    not_reviewed: t("No clinician has reviewed this case for teaching yet.", "Bu vaka eğitim kullanımı için henüz bir hekim tarafından incelenmedi.", "Dieser Fall wurde noch nicht ärztlich für die Lehre geprüft."),
    no_histology: t("The source reports no histopathology for this lesion.", "Kaynak bu lezyon için histopatoloji bildirmemiş.", "Die Quelle nennt für diese Läsion keine Histopathologie."),
    single_frame: t("One image cannot show change over time or the whole lesion in depth.", "Tek görüntü zaman içindeki değişimi veya lezyonun tüm derinliğini göstermez.", "Ein einzelnes Bild zeigt weder Veränderung noch die gesamte Tiefe der Läsion."),
    image_limited: t("The image was rated as limited.", "Görüntü sınırlı kullanılabilir olarak değerlendirildi.", "Das Bild wurde als eingeschränkt nutzbar bewertet."),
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
    const recorded = new Map(evidence.findings.map(row => [row.structureId, row.status]));
    const context = new Map((evidence.context || []).map(row => [row.structureId, row.relation]));
    // Why the record cannot judge a selection. The code explains the gap and never turns it into an error.
    const gapCode = id => context.get(id) || (recorded.get(oppositeOf(id)) === "present" ? "documented_as_alternative" : "not_judged");
    // The lookalike to compare with: a documented one first, then one the learner chose, then the first described pair.
    const lookalike = id => {
      const rank = other => recorded.get(other) === "present" ? 0 : seen.selected.has(other) ? 1 : 2;
      const other = item => item.structures.find(row => row !== id);
      const best = C.forStructure(id).slice().sort((a, b) => rank(other(a)) - rank(other(b)))[0];
      return best ? { row: best, id: other(best) } : null;
    };
    // Teaching text can name diagnoses, so it is attached after the reveal only.
    const teach = id => {
      if (!evidence.revealed) return null;
      const row = KB.localise(id, l), match = lookalike(id), pair = match && C.localise(match.row.structures[0], match.row.structures[1], l);
      return Object.freeze({
        clue: row.recognition, commonMistake: row.commonMistake, limitation: row.limitation,
        confusedWith: match ? Object.freeze({ structureId: match.id, name: KB.get(match.id).name[l] }) : null,
        distinction: pair ? pair.keyDifference : row.distinguishingFeature, check: pair ? pair.recognitionTip : null
      });
    };
    const entry = (structureId, message, finding, extra) => {
      const row = KB.localise(structureId, l), level = finding ? finding.level : null;
      const wording = finding && finding.basis === "publication" && MESSAGES[message + "_source"] ? message + "_source" : message;
      return Object.freeze({
        structureId, name: row.name, message: MESSAGES[wording][l], code: message, recognition: row.recognition, distinguishingFeature: row.distinguishingFeature,
        evidenceLevel: level, evidenceLabel: level ? E.LEVELS[level].label[l] : null,
        basis: finding ? finding.basis || "record_pattern" : null, source: finding ? finding.source || null : null, teaching: teach(structureId),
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
          // A finer reading that has its own statement is judged by that statement.
          [...variants, ...overlaps].filter(other => !recorded.has(other)).forEach(other => {
            const code = gapCode(other);
            groups.notJudged.push(entry(other, code === "not_judged" ? "confirmed_general" : code, null, { documentedAs: code === "documented_as_alternative" ? oppositeOf(other) : id }));
          });
        } else if (seen.unsure.has(id)) groups.uncertainObservations.push(entry(id, "unsure", finding));
        else if (seen.unassessable.has(id)) groups.unassessable.push(entry(id, "unassessable", finding));
        else if (seen.offered.has(id)) groups.missedDocumented.push(entry(id, "missed", finding));
        else groups.notAsked.push(entry(id, "not_asked", finding));
      } else if (finding.status === "probable") {
        groups.probableObservations.push(entry(id, picked ? "probable_match" : seen.offered.has(id) || seen.unsure.has(id) || seen.unassessable.has(id) ? "possible_unselected" : "probable_not_asked", finding, { selected: picked }));
      } else if (finding.status === "absent_in_frame") {
        if (picked) [...(seen.selected.has(id) ? [id] : []), ...variants].forEach(other => groups.contradicted.push(entry(other, "contradicted", finding)));
        else if (seen.denied.has(id)) groups.agreedAbsences.push(entry(id, "agreed_absence", finding));
      } else groups.documentedUncertain.push(entry(id, "documented_uncertain", finding, { selected: picked }));
      [id, ...variants, ...(finding.status === "present" ? overlaps : [])].forEach(other => settled.add(other));
    }
    for (const id of seen.selected.keys()) if (!settled.has(id)) groups.notJudged.push(entry(id, gapCode(id), null));
    // An "unsure" answer is kept even where the record is silent.
    const unsureQuestions = questions.filter(row => answers[row.id] && answers[row.id].status === "unsure").map(row => row.id);

    const present = evidence.findings.filter(row => row.status === "present").map(row => row.structureId);
    const focus = [...groups.contradicted, ...groups.missedDocumented, ...groups.uncertainObservations, ...groups.notJudged.filter(row => ["documented_as_alternative", "not_judged"].includes(row.code))].map(row => row.structureId);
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

  root.DOCUTIS_DERMO_FEEDBACK = Object.freeze({ MESSAGES, LIMITS, OPPOSITES, build, readObservations });
})(typeof window !== "undefined" ? window : globalThis);
