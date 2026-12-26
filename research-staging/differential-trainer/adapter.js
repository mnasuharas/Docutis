/* Turns what happens in the trainer into learning events (schema of research-staging/learning-engine, read only, commit 89ca9b2).
   Two layers: "records" describe the whole comparison and stay inside this module; "events" are the per-case events the engine accepts.
   Nothing is stored or sent. No scheduling happens here. */
(function (root) {
  "use strict";
  const VERSION = 1, SOURCE = "differential";
  const dayOf = at => { const d = new Date(at), two = n => String(n).padStart(2, "0"); return `${d.getFullYear()}-${two(d.getMonth() + 1)}-${two(d.getDate())}`; };

  /* options: { clock, token, familyOf(caseId), synthetic } */
  function create(options) {
    const records = [], events = [], clock = options.clock || Date.now;
    let count = 0;
    const record = (type, data) => { records.push({ type, at: clock(), ...data }); };
    const event = (ctx, caseId, kind, extra = {}) => {
      const at = clock(), row = { id: [SOURCE, caseId, kind, ctx.token].join(":"), kind, caseId, source: SOURCE, at, day: dayOf(at), origin: "adapter", ...extra };
      if (options.synthetic) row.synthetic = true;
      events.push(row);
    };
    const cases = item => [item.sides.A, item.sides.B];
    /* Choosing a side for diagnosis X also says which diagnosis the other side gets. */
    function perCase(item, answer) {
      return cases(item).map(caseId => {
        if (answer === "U") return { caseId, outcome: "insufficient", pick: null };
        const other = item.sides.A === item.ask ? item.sides.B : item.sides.A;
        const named = item.sides[answer] === caseId ? item.ask : other;
        return { caseId, outcome: named === caseId ? "correct" : "incorrect", pick: options.familyOf(named), chosen: { basis: "case", value: named } };
      });
    }
    return {
      records, events,
      sessionStarted(info) { record("session_started", { mode: info.mode, exercises: info.exercises, heldBack: info.heldBack }); },
      comparisonStarted(item, pair, filtered) {
        const ctx = { item, pair, filtered, token: `${options.token}-${count += 1}`, hint: false, first: null };
        record("comparison_started", { pairId: pair.id, mode: item.mode, review: item.review, scored: pair.scored, token: ctx.token });
        return ctx;
      },
      imagesDisplayed(ctx) {
        if (ctx.shown) return;
        ctx.shown = true; record("images_displayed", { pairId: ctx.pair.id, cases: cases(ctx.item) });
        for (const id of cases(ctx.item)) event(ctx, id, "image");
      },
      hint(ctx) {
        if (ctx.hint) return;
        ctx.hint = true; record("hint", { pairId: ctx.pair.id });
        for (const id of cases(ctx.item)) event(ctx, id, "hint");
      },
      firstImpression(ctx, answer) {
        ctx.first = perCase(ctx.item, answer); record("first_impression", { pairId: ctx.pair.id, answer });
        for (const row of ctx.first) event(ctx, row.caseId, "impression", { first: { outcome: row.outcome, pick: row.pick } });
      },
      /* grade.outcome: correct | incorrect | cautious | overcall | impression */
      finalAnswer(ctx, answer, confidence, grade, seconds) {
        const { item, pair } = ctx, uncertain = pair.verdict === "uncertain", held = answer === "U";
        record("final_answer", { pairId: pair.id, answer, confidence, outcome: grade.outcome, review: item.review });
        if (grade.outcome === "incorrect") record("incorrect_comparison", { pairId: pair.id, confidence });
        if (item.mode !== "B" && (held || grade.outcome === "overcall")) record("diagnostic_uncertainty", { pairId: pair.id, response: held ? (uncertain ? "appropriate" : "cautious") : "overcall" });
        /* No case-level attempt when the learner named a finding (B), when the exercise is not graded (C, E, unscored pairs),
           or when a side was picked although the images do not support it: agreeing with the label is then no proof of recognition. */
        if (!ctx.shown) { record("images_not_displayed", { pairId: pair.id }); return; } /* an answer without both pictures proves nothing */
        if (item.mode === "B" || !pair.scored || grade.outcome === "impression" || grade.outcome === "overcall") return;
        const reasons = ["reported_not_blind"]; /* the question itself names the diagnosis */
        if (item.review) reasons.unshift("revealed");
        if (ctx.hint) reasons.push("hint");
        if (ctx.filtered) reasons.push("targeted_queue");
        /* limited: "cannot be determined" was the accepted answer. The engine then neither shortens the interval nor counts a gap. */
        const limited = uncertain && held ? { limited: true } : {};
        for (const row of perCase(item, answer)) event(ctx, row.caseId, "attempt", {
          ...limited,
          outcome: row.outcome, pick: row.pick, chosen: row.chosen || null, first: null, confidence, confidenceRaw: { value: confidence, scale: "engine-3" },
          blind: false, reasons, hard: false, help: [], retry: item.review, seconds: seconds || null
        });
      },
      answerRevealed(ctx) {
        record("answer_revealed", { pairId: ctx.pair.id, cases: cases(ctx.item) });
        for (const id of cases(ctx.item)) event(ctx, id, "reveal");
      },
      sessionCompleted(summary) { record("session_completed", { ...summary, repeat: summary.repeat.slice() }); }
    };
  }
  /* Licence gate, proposal for the integration; the prototype does not call it. It only ever takes pairs away and approves nothing.
     options: { records, hidden, use }: records of the central image registry (docutis-image-registry/2), paths on hold, intended use.
     A missing registry, an unknown image or a changed file also withdraws the pair. */
  function availablePairs(pairs, cases, { records, hidden = [], use }) {
    const byPath = new Map((records || []).map(record => [record.path, record])), held = new Set(hidden), open = [], withdrawn = [];
    for (const pair of pairs) {
      const reasons = [pair.target, pair.other].flatMap(caseId => {
        const image = cases[caseId].image, record = byPath.get(image.src), code = held.has(image.src) ? "on_hold" : !record ? "not_registered" : record.SHA256 !== image.sha256 ? "file_changed" : !use || !record.permittedUses.includes(use) ? "use_not_permitted" : null;
        return code ? [{ caseId, assetId: record ? record.assetId : null, code }] : [];
      });
      if (reasons.length) withdrawn.push({ pairId: pair.id, reasons }); else open.push(pair);
    }
    return { open, withdrawn };
  }
  root.DDX_ADAPTER = { VERSION, SOURCE, create, availablePairs };
}(typeof window === "undefined" ? globalThis : window));
