/* Rules of the comparison exercise. Pure functions, no page access, so they can be tested alone.
   A trial has two photos and one asked side. The learner names a photo, "both" or "open" (the photos cannot settle it). */
(function (root) {
  "use strict";
  const DAY = 86400000;
  const DAYS = [1, 3, 7, 21, 60];
  const OUTCOMES = ["wrong", "bold", "cautious", "right"];

  /* right     the answer holds
     cautious  the learner asked for more information although the photos carry enough
     bold      an undecidable pair was decided, and the guess happened to be true
     wrong     everything else */
  function judge(trial, pick, photos) {
    const asked = id => photos[id]?.dx === trial.ask;
    if (trial.kind === "open") return pick === "open" ? "right" : trial.photos.includes(pick) && asked(pick) ? "bold" : "wrong";
    if (pick === "open") return "cautious";
    if (trial.kind === "twins") return pick === "both" ? "right" : "wrong";
    return pick === trial.photos[0] ? "right" : "wrong";
  }

  function shuffle(list, random = Math.random) {
    const result = [...list];
    for (let i = result.length - 1; i > 0; i--) {
      const j = Math.floor(random() * (i + 1));
      [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
  }

  /* First attempts and transfer checks interleaved: other pairs always come between the two when there are at least two pairs. */
  function interleave(ids) {
    const gap = Math.min(2, Math.max(1, ids.length));
    const order = [];
    for (let i = 0; i < ids.length + gap; i++) {
      if (i < ids.length) order.push([ids[i], 0]);
      if (i >= gap) order.push([ids[i - gap], 1]);
    }
    return order;
  }

  /* Overdue pairs first, weakest first; then pairs never tried; then the ones that are due soonest. */
  function choose(stations, progress, now, count, random) {
    const rank = id => !progress[id] ? 1 : progress[id].due <= now ? 0 : 2;
    return shuffle(stations.map(s => s.id), random).sort((x, y) => rank(x) - rank(y) ||
      (rank(x) === 0 ? progress[x].box - progress[y].box : 0) || (progress[x]?.due || 0) - (progress[y]?.due || 0)).slice(0, count);
  }

  function start(stations, order, random = Math.random) {
    return { at: 0, items: order.map(([s, t]) => {
      const station = stations.find(x => x.id === s);
      return { s, t, flip: random() < 0.5, cues: shuffle(station.cues.map((_, i) => i), random), pick: null, cue: null, sure: null, outcome: null };
    }) };
  }
  const mixed = (stations, progress, now, count, random) => start(stations, interleave(choose(stations, progress, now, count, random)), random);
  const single = (stations, id, random) => start(stations, stations.find(s => s.id === id).trials.map((_, t) => [id, t]), random);

  /* Only sure and right answers on every photo lengthen the interval. */
  function update(entry, items, now) {
    const box = entry?.box ?? 0, last = items[items.length - 1];
    const solid = items.every(i => i.outcome === "right" && i.sure);
    const next = solid ? Math.min(box + 1, DAYS.length - 1) : last.outcome === "right" ? Math.min(box, 1) : 0;
    return { box: next, due: now + DAYS[next] * DAY, last: last.outcome };
  }

  function finish(run, progress, now, stations = []) {
    const result = { ...progress };
    for (const id of new Set(run.items.map(i => i.s))) {
      const station = stations.find(s => s.id === id);
      const items = run.items.filter(i => i.s === id);
      const needsReview = station && items.some(i => station.cues[i.cue]?.role !== "key");
      result[id] = update(progress[id], items, now);
      if (needsReview) result[id] = { ...result[id], box: 0, due: now + DAY };
    }
    return result;
  }

  /* One row per pair, the most instructive first: sure and wrong before unsure and wrong. */
  function summary(run) {
    const weight = i => OUTCOMES.indexOf(i.outcome) * 2 + (i.outcome === "right" ? (i.sure ? 1 : 0) : i.sure ? 0 : 1);
    const rows = [...new Set(run.items.map(i => i.s))].map(id => {
      const items = run.items.filter(i => i.s === id);
      return { id, items, weight: Math.min(...items.map(weight)), slip: items.some(i => i.outcome === "wrong" && i.sure) };
    });
    return rows.sort((a, b) => a.weight - b.weight);
  }

  /* Stored data may be old or damaged. Anything that does not fit the current content is dropped. */
  function clean(raw, stations) {
    const state = { version: 1, progress: {}, run: null };
    if (raw?.version !== 1) return state;
    const find = id => stations.find(s => s.id === id);
    for (const [id, e] of Object.entries(raw.progress || {})) {
      if (find(id) && Number.isInteger(e?.box) && e.box >= 0 && e.box < DAYS.length && Number.isFinite(e.due) && OUTCOMES.includes(e.last))
        state.progress[id] = { box: e.box, due: e.due, last: e.last };
    }
    const items = raw.run?.items;
    const fits = i => {
      const trial = find(i?.s)?.trials[i.t];
      return trial && typeof i.flip === "boolean" && Array.isArray(i.cues) && [...i.cues].sort().join() === find(i.s).cues.map((_, n) => n).join()
        && [null, "both", "open", ...trial.photos].includes(i.pick) && (i.cue === null || i.cues.includes(i.cue))
        && [null, true, false].includes(i.sure) && [null, ...OUTCOMES].includes(i.outcome);
    };
    if (Array.isArray(items) && items.length && items.every(fits) && Number.isInteger(raw.run.at) && raw.run.at >= 0 && raw.run.at < items.length
      && items.every((i, n) => n < raw.run.at ? i.outcome : n > raw.run.at ? !i.outcome : true)) state.run = { at: raw.run.at, items };
    return state;
  }

  // Exhaust unseen pairs first. Never repeat a photo within a short round.
  function quickDeck(pool, seen, random = Math.random) {
    const used = new Set(), deck = [];
    for (const key of shuffle(pool, random)) {
      const ids = key.split("-");
      if (seen.has(key) || ids.some(id => used.has(id))) continue;
      deck.push(key);
      ids.forEach(id => used.add(id));
      if (deck.length === 10) break;
    }
    return deck;
  }

  const api = { quickDeck, DAYS, judge, shuffle, interleave, choose, start, mixed, single, update, finish, summary, clean };
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.DOCUTIS_VERGLEICH_ENGINE = api;
})(typeof window !== "undefined" ? window : globalThis);
