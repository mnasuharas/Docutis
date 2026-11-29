/* In Situ Hunter study layer: adaptive card choice, practice queues, weak-spot figures and the study record.
   Pure functions on top of insitu-engine.js. Nothing here produces clinical text and nothing leaves the browser. */
(function (root, factory) {
  "use strict";
  const engine = typeof module === "object" && module && module.exports ? require("./insitu-engine.js") : root && root.DOCUTIS_INSITU_ENGINE;
  const api = factory(engine);
  if (typeof module === "object" && module && module.exports) module.exports = api;
  if (root) root.DOCUTIS_INSITU_STUDY = api;
})(typeof window !== "undefined" ? window : null, function (engine) {
  "use strict";

  const STUDY_KEY = "docutis-study-v1";
  const STUDY_VERSION = 1;
  const DAY = 86400000;
  const HALF_LIFE_DAYS = 21;
  const PRIOR_N = 3;
  const PRIOR_RATE = 0.3;
  const MIN_GROUP = 3;
  const QUEUE_SIZE = 10;
  const DIMENSIONS = Object.freeze(["subtype", "siteGroup", "difficulty"]);

  const finite = value => typeof value === "number" && Number.isFinite(value);
  const draw = rng => { const value = (typeof rng === "function" ? rng : Math.random)(); return value >= 1 ? 0.999999 : value < 0 ? 0 : value; };

  function shuffle(items, rng) {
    const list = items.slice();
    for (let i = list.length - 1; i > 0; i -= 1) {
      const j = Math.floor(draw(rng) * (i + 1));
      [list[i], list[j]] = [list[j], list[i]];
    }
    return list;
  }

  // Weighted random order without replacement (Efraimidis-Spirakis): heavier items tend to come first, but any order is possible.
  function weightedOrder(items, weightOf, rng) {
    return items.map(item => {
      const weight = Math.max(1e-6, weightOf(item));
      return { item, key: Math.pow(Math.max(1e-12, draw(rng)), 1 / weight) };
    }).sort((a, b) => b.key - a.key).map(entry => entry.item);
  }
  function weightedPick(items, weightOf, rng) {
    if (!items.length) return null;
    const weights = items.map(item => Math.max(1e-6, weightOf(item)));
    let point = draw(rng) * weights.reduce((sum, value) => sum + value, 0);
    for (let i = 0; i < items.length; i += 1) { point -= weights[i]; if (point < 0) return items[i]; }
    return items[items.length - 1];
  }

  // How often first answers went wrong per image property. Recent answers count more (half-life of three weeks),
  // and a small prior keeps a single miss from making a whole group look weak.
  function profile(state, images, now) {
    const byId = new Map(images.map(image => [image.id, image]));
    const groups = {};
    DIMENSIONS.forEach(key => { groups[key] = new Map(); });
    const log = engine.classificationState(state).log.filter(entry => !entry.retry);
    for (const entry of log) {
      const image = byId.get(entry.id);
      if (!image) continue;
      const age = Math.max(0, (now - entry.at) / DAY);
      const weight = Math.pow(0.5, age / HALF_LIFE_DAYS);
      for (const key of DIMENSIONS) {
        const group = groups[key].get(image[key]) || { n: 0, miss: 0 };
        group.n += weight;
        if (!entry.ok) group.miss += weight;
        groups[key].set(image[key], group);
      }
    }
    const weakness = (key, value) => {
      const group = groups[key].get(value) || { n: 0, miss: 0 };
      return (group.miss + PRIOR_N * PRIOR_RATE) / (group.n + PRIOR_N);
    };
    return { answered: log.length, weakness };
  }

  // Selection weight of one image: weak diagnosis group, region and difficulty raise it, and so does a recent miss.
  function imageWeight(image, prof, item) {
    const base = 1 + 2.5 * prof.weakness("subtype", image.subtype) + prof.weakness("siteGroup", image.siteGroup) + 0.8 * prof.weakness("difficulty", image.difficulty);
    return base * base * (item && item.missed > 0 && !item.lastCorrect ? 1.8 : 1);
  }

  // Same order of ideas as the engine (a missed image returns after a few cards, due images before new ones),
  // but the choice among due and new images is random and leans towards weak spots.
  // `universe` is every image of the quiz: weak spots are judged on all answers, even when the pool is narrowed by a filter.
  function pickAdaptive(state, images, now, session, rng, universe) {
    const prof = profile(state, universe || images, now);
    const byId = new Map(images.map(image => [image.id, image]));
    const notLast = image => images.length < 2 || image.id !== session.last;
    const retry = session.retry.find(entry => session.asked >= entry.after && byId.has(entry.id) && entry.id !== session.last);
    if (retry) return { image: byId.get(retry.id), reason: "retry" };
    const candidates = [];
    for (const image of images) {
      if (!notLast(image)) continue;
      const item = state.items[image.id];
      if (item && item.due <= now) candidates.push({ image, reason: "due", base: 3 + (engine.BOXES - item.box) * 0.5, item });
      else if (!item) candidates.push({ image, reason: "new", base: session.lastNewClass && image.cls !== session.lastNewClass ? 1.6 : 1, item: null });
    }
    if (candidates.length) {
      const chosen = weightedPick(candidates, entry => entry.base * imageWeight(entry.image, prof, entry.item), rng);
      return { image: chosen.image, reason: chosen.reason };
    }
    const ahead = images.filter(notLast).sort((a, b) => state.items[a.id].due - state.items[b.id].due || (a.id < b.id ? -1 : 1));
    return ahead.length ? { image: ahead[0], reason: "ahead" } : null;
  }

  // ---- Practice queues ("study these") --------------------------------------
  const entriesOf = ids => ids.map(id => ({ id, retry: false }));

  function groupQueue(images, state, now, filter, rng, size) {
    const prof = profile(state, images, now);
    const pool = images.filter(filter);
    const weightOf = image => {
      const item = state.items[image.id];
      const need = !item ? 1.2 : item.missed > 0 && !item.lastCorrect ? 3 : item.due <= now ? 2 : 1;
      return need * imageWeight(image, prof, item);
    };
    return entriesOf(shuffle(weightedOrder(pool, weightOf, rng).slice(0, size || QUEUE_SIZE), rng).map(image => image.id));
  }
  // Missed melanomas in situ, plus a few other-diagnosis images (missed ones first, then the ones the learner is weakest on)
  // so that the session does not give the answer away.
  function missedQueue(images, state, now, rng, size) {
    const limit = size || QUEUE_SIZE;
    const missed = engine.missed(state, images);
    const inSitu = missed.filter(entry => entry.image.cls === "in_situ").map(entry => entry.image).slice(0, limit - Math.ceil(limit * 0.3));
    if (!inSitu.length) return [];
    const others = missed.filter(entry => entry.image.cls !== "in_situ").map(entry => entry.image);
    const need = Math.min(limit - inSitu.length, Math.max(1, Math.ceil(inSitu.length * 0.4)));
    const prof = profile(state, images, now);
    const extra = others.slice(0, need);
    if (extra.length < need) {
      const taken = new Set(extra.map(image => image.id));
      const pool = images.filter(image => image.cls !== "in_situ" && !taken.has(image.id));
      extra.push(...weightedOrder(pool, image => imageWeight(image, prof, state.items[image.id]), rng).slice(0, need - extra.length));
    }
    return entriesOf(shuffle(inSitu.concat(extra), rng).map(image => image.id));
  }
  // Images that were missed with a "sure" answer: the costliest kind of error.
  function overconfidentIds(state, images) {
    const known = new Set(images.map(image => image.id));
    const seen = [];
    for (const entry of engine.classificationState(state).log.slice().reverse()) {
      if (entry.retry || entry.ok || entry.confidence !== "sure" || !known.has(entry.id) || seen.includes(entry.id)) continue;
      seen.push(entry.id);
    }
    return seen;
  }
  function overconfidentQueue(images, state, rng, size) {
    return entriesOf(shuffle(overconfidentIds(state, images).slice(0, size || QUEUE_SIZE), rng));
  }

  // ---- Find the Clue pool ---------------------------------------------------
  // Every image that has a detailed draft description with at least one listed structure.
  function cluePool(images, notes) {
    return images.filter(image => {
      const note = notes && notes.notes && notes.notes[image.id];
      return note && note.level === "detailed" && Array.isArray(note.structures) && note.structures.length > 0;
    });
  }
  // A fresh random order. With `adaptive`, weak groups tend to come earlier; every image still appears once per round.
  function clueOrder(pool, state, now, rng, adaptive) {
    if (!adaptive) return shuffle(pool, rng).map(image => image.id);
    const prof = profile(state, pool, now);
    return weightedOrder(pool, image => imageWeight(image, prof, state.items[image.id]), rng).map(image => image.id);
  }

  // ---- Weak-spot figures --------------------------------------------------------
  function weakSpots(state, images, now) {
    const classified = engine.classificationState(state);
    const rows = [];
    for (const dim of DIMENSIONS) {
      for (const row of engine.breakdown(classified, images, dim)) {
        if (row.n < MIN_GROUP) continue;
        const miss = row.n - row.ok;
        rows.push(Object.assign({ dim, miss, weakness: (miss + PRIOR_N * PRIOR_RATE) / (row.n + PRIOR_N) }, row));
      }
    }
    rows.sort((a, b) => b.weakness - a.weakness || b.n - a.n || (a.key < b.key ? -1 : 1));
    const stats = engine.stats(classified);
    return { rows, answered: stats.answered, stats };
  }

  // Accuracy of first answers per calendar week, oldest first. `weeks` buckets end at `now`.
  function trend(state, images, now, weeks) {
    const count = weeks || 6;
    const known = new Set(images.map(image => image.id));
    const buckets = Array.from({ length: count }, (_, index) => ({ start: now - (count - index) * 7 * DAY, end: now - (count - index - 1) * 7 * DAY, n: 0, ok: 0 }));
    for (const entry of engine.classificationState(state).log) {
      if (entry.retry || !known.has(entry.id)) continue;
      const bucket = buckets.find(item => entry.at > item.start && entry.at <= item.end);
      if (!bucket) continue;
      bucket.n += 1; if (entry.ok) bucket.ok += 1;
    }
    return buckets.map(bucket => Object.assign(bucket, { rate: bucket.n ? bucket.ok / bucket.n : null }));
  }

  // ---- Study record (preferences; later also days, exams and the daily review) ---------
  const emptyStudy = () => ({ version: STUDY_VERSION, prefs: { adaptive: true } });
  function sanitizeStudy(raw) {
    const study = emptyStudy();
    if (!raw || typeof raw !== "object" || raw.version !== STUDY_VERSION) return study;
    if (raw.prefs && typeof raw.prefs === "object" && raw.prefs.adaptive === false) study.prefs.adaptive = false;
    return study;
  }
  function loadStudy(storage) {
    try { const text = storage && storage.getItem(STUDY_KEY); return sanitizeStudy(text ? JSON.parse(text) : null); }
    catch (error) { return emptyStudy(); }
  }
  function saveStudy(storage, study) {
    try { storage.setItem(STUDY_KEY, JSON.stringify(study)); return true; } catch (error) { return false; }
  }

  return Object.freeze({ STUDY_KEY, STUDY_VERSION, DAY, MIN_GROUP, QUEUE_SIZE, DIMENSIONS, shuffle, weightedOrder, weightedPick, profile, imageWeight, pickAdaptive,
    entriesOf, groupQueue, missedQueue, overconfidentIds, overconfidentQueue, cluePool, clueOrder, weakSpots, trend, emptyStudy, sanitizeStudy, loadStudy, saveStudy });
});
