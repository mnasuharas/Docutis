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

  // ---- Daily review ---------------------------------------------------------------
  const DAILY_SIZES = Object.freeze([10, 12, 15]);

  // Due images first (weak ones earlier, low boxes earlier), then new images, then the ones due soonest.
  // At least 30% of each class so that the set does not give the answer away.
  function dailyQueue(images, state, now, size, rng) {
    const count = size || 12;
    const prof = profile(state, images, now);
    const weightOf = image => {
      const item = state.items[image.id];
      return imageWeight(image, prof, item) * (item && item.due <= now ? 1 + (engine.BOXES - item.box) * 0.3 : 1);
    };
    const due = [], fresh = [], ahead = [];
    for (const image of images) {
      const item = state.items[image.id];
      if (!item) fresh.push(image); else if (item.due <= now) due.push(image); else ahead.push(image);
    }
    ahead.sort((a, b) => state.items[a.id].due - state.items[b.id].due || (a.id < b.id ? -1 : 1));
    const ordered = weightedOrder(due, weightOf, rng).concat(weightedOrder(fresh, weightOf, rng), ahead);
    const picked = ordered.slice(0, count);
    const rest = ordered.slice(count);
    const minEach = Math.min(Math.floor(count * 0.3), Math.floor(picked.length / 2));
    for (const cls of ["in_situ", "benign"]) {
      const of = value => picked.filter(image => image.cls === value).length;
      while (of(cls) < minEach && of(cls === "in_situ" ? "benign" : "in_situ") > minEach) {
        const candidate = rest.find(image => image.cls === cls);
        let drop = -1;
        for (let k = picked.length - 1; k >= 0; k -= 1) if (picked[k].cls !== cls) { drop = k; break; }
        if (!candidate || drop < 0) break;
        rest.splice(rest.indexOf(candidate), 1);
        picked.splice(drop, 1, candidate);
      }
    }
    return entriesOf(shuffle(picked.map(image => image.id), rng));
  }

  // ---- Study days and streak ------------------------------------------------------------
  const pad = value => String(value).padStart(2, "0");
  const dayKey = ms => { const date = new Date(ms); return date.getFullYear() + "-" + pad(date.getMonth() + 1) + "-" + pad(date.getDate()); };
  const shiftDay = (ms, days) => { const date = new Date(ms); return new Date(date.getFullYear(), date.getMonth(), date.getDate() + days, 12).getTime(); };
  const DAY_KEY = /^\d{4}-\d{2}-\d{2}$/;

  // Days with any recorded answer (from the answer log) plus days marked by activities that are not logged.
  function activeDays(state, study) {
    const days = new Set(study && Array.isArray(study.days) ? study.days : []);
    for (const entry of state.log) days.add(dayKey(entry.at));
    return days;
  }
  function streak(days, now) {
    const today = dayKey(now);
    let cursor = days.has(today) ? now : shiftDay(now, -1);
    let current = 0;
    while (days.has(dayKey(cursor))) { current += 1; cursor = shiftDay(cursor, -1); }
    let best = 0, run = 0, previous = null;
    for (const key of Array.from(days).filter(value => DAY_KEY.test(value)).sort()) {
      const [y, m, d] = key.split("-").map(Number);
      const at = new Date(y, m - 1, d, 12).getTime();
      run = previous !== null && dayKey(shiftDay(previous, 1)) === key ? run + 1 : 1;
      previous = at;
      if (run > best) best = run;
    }
    return { current, best: Math.max(best, current), today: days.has(today), total: days.size };
  }
  function touchDay(study, now) {
    const key = dayKey(now);
    if (!study.days.includes(key)) { study.days.push(key); study.days.sort(); if (study.days.length > MAX_DAYS) study.days.splice(0, study.days.length - MAX_DAYS); return true; }
    return false;
  }

  // ---- Study record: preferences, study days and the daily review (exam records follow in a later part) ---------
  const MAX_DAYS = 800;
  const emptyStudy = () => ({ version: STUDY_VERSION, prefs: { adaptive: true, dailySize: 12 }, days: [], daily: null });
  function sanitizeStudy(raw) {
    const study = emptyStudy();
    if (!raw || typeof raw !== "object" || raw.version !== STUDY_VERSION) return study;
    if (raw.prefs && typeof raw.prefs === "object") {
      if (raw.prefs.adaptive === false) study.prefs.adaptive = false;
      if (DAILY_SIZES.includes(raw.prefs.dailySize)) study.prefs.dailySize = raw.prefs.dailySize;
    }
    if (Array.isArray(raw.days)) study.days = Array.from(new Set(raw.days.filter(value => typeof value === "string" && DAY_KEY.test(value)))).sort().slice(-MAX_DAYS);
    const daily = raw.daily;
    if (daily && typeof daily === "object" && typeof daily.date === "string" && DAY_KEY.test(daily.date)) {
      const whole = (value, max) => Math.min(max, Math.max(0, Math.trunc(value) || 0));
      study.daily = { date: daily.date, size: whole(daily.size, 40), done: daily.done === true, correct: whole(daily.correct, 80), total: whole(daily.total, 80) };
    }
    return study;
  }
  function loadStudy(storage) {
    try { const text = storage && storage.getItem(STUDY_KEY); return sanitizeStudy(text ? JSON.parse(text) : null); }
    catch (error) { return emptyStudy(); }
  }
  function saveStudy(storage, study) {
    try { storage.setItem(STUDY_KEY, JSON.stringify(study)); return true; } catch (error) { return false; }
  }

  // ---- Backup: one JSON file with everything the learner stored in this browser ---------------
  const TRAINING_KEY = "docutis-training-revisit-v1", SUBTLE_KEY = "docutis-subtle-revisit-v1", CONTRAST_KEY = "docutis-contrast-lab-revisit-v1";
  const BACKUP_KEYS = Object.freeze([engine.STORAGE_KEY, STUDY_KEY, TRAINING_KEY, SUBTLE_KEY, CONTRAST_KEY]);
  const BACKUP_FORMAT = "docutis-progress";
  const MAX_BACKUP_CHARS = 6000000;
  const cleanIds = list => Array.isArray(list) ? Array.from(new Set(list.filter(id => typeof id === "string" && /^[A-Za-z0-9_.:-]{1,80}$/.test(id)))).slice(0, 500) : [];
  const readJson = (storage, key) => { try { const text = storage && storage.getItem(key); return text ? JSON.parse(text) : undefined; } catch (error) { return undefined; } };

  function exportBundle(storage, now) {
    const keys = {};
    for (const key of BACKUP_KEYS) { const value = readJson(storage, key); if (value !== undefined && value !== null) keys[key] = value; }
    return { format: BACKUP_FORMAT, version: 1, exportedAt: new Date(now).toISOString(), keys };
  }
  // Reads a backup text without touching storage. Everything is re-validated; unknown keys and fields are dropped.
  function parseBundle(text, images) {
    if (typeof text !== "string" || !text.trim()) return { ok: false, error: "empty" };
    if (text.length > MAX_BACKUP_CHARS) return { ok: false, error: "large" };
    let raw;
    try { raw = JSON.parse(text); } catch (error) { return { ok: false, error: "json" }; }
    if (!raw || typeof raw !== "object" || raw.format !== BACKUP_FORMAT || raw.version !== 1 || !raw.keys || typeof raw.keys !== "object") return { ok: false, error: "format" };
    const keys = raw.keys, bundle = {};
    if (keys[engine.STORAGE_KEY] && typeof keys[engine.STORAGE_KEY] === "object") bundle.insitu = engine.sanitize(keys[engine.STORAGE_KEY], images);
    if (keys[STUDY_KEY] && typeof keys[STUDY_KEY] === "object") bundle.study = sanitizeStudy(keys[STUDY_KEY]);
    const training = keys[TRAINING_KEY];
    if (training && typeof training === "object") bundle.training = { schemaVersion: 1, updatedAt: typeof training.updatedAt === "string" ? training.updatedAt.slice(0, 40) : null, patternIds: cleanIds(training.patternIds) };
    if (Array.isArray(keys[SUBTLE_KEY])) bundle.subtle = cleanIds(keys[SUBTLE_KEY]);
    const contrast = keys[CONTRAST_KEY];
    if (contrast && typeof contrast === "object" && contrast.version === 1) bundle.contrast = { version: 1, ids: cleanIds(contrast.ids) };
    if (!Object.keys(bundle).length) return { ok: false, error: "empty" };
    return { ok: true, bundle, summary: {
      items: bundle.insitu ? Object.keys(bundle.insitu.items).length : 0,
      answers: bundle.insitu ? bundle.insitu.log.length : 0,
      days: bundle.study ? bundle.study.days.length : 0,
      lists: (bundle.training ? bundle.training.patternIds.length : 0) + (bundle.subtle ? bundle.subtle.length : 0) + (bundle.contrast ? bundle.contrast.ids.length : 0),
      exportedAt: typeof raw.exportedAt === "string" ? raw.exportedAt.slice(0, 40) : null
    } };
  }

  // Merging keeps everything: per image the more recent record wins, answer logs are combined without duplicates.
  function mergeInsitu(local, incoming) {
    const items = Object.assign({}, local.items);
    for (const [id, item] of Object.entries(incoming.items)) {
      const mine = items[id];
      if (!mine || item.lastAt > mine.lastAt || (item.lastAt === mine.lastAt && item.seen > mine.seen)) items[id] = item;
    }
    const seen = new Set(), log = [];
    for (const entry of local.log.concat(incoming.log).sort((a, b) => a.at - b.at)) {
      const key = entry.id + "|" + entry.at;
      if (seen.has(key)) continue;
      seen.add(key); log.push(entry);
    }
    return { version: engine.VERSION, items, log: log.slice(-engine.MAX_LOG) };
  }
  function mergeStudy(local, incoming) {
    const merged = sanitizeStudy({ version: STUDY_VERSION, prefs: local.prefs, days: local.days.concat(incoming.days), daily: null });
    const dailies = [local.daily, incoming.daily].filter(Boolean).sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : 0) || (a.done ? 1 : 0) - (b.done ? 1 : 0));
    merged.daily = dailies.length ? dailies[dailies.length - 1] : null;
    return merged;
  }
  const union = (a, b) => Array.from(new Set((a || []).concat(b || [])));

  // mode: "merge" (default) or "replace". Only the keys present in the bundle are written. Returns the keys written and any that failed.
  function applyBundle(storage, bundle, mode, images) {
    const replace = mode === "replace";
    const written = [], failed = [];
    const put = (key, value) => { try { storage.setItem(key, JSON.stringify(value)); written.push(key); } catch (error) { failed.push(key); } };
    if (bundle.insitu) put(engine.STORAGE_KEY, replace ? bundle.insitu : mergeInsitu(engine.load(storage, images), bundle.insitu));
    if (bundle.study) put(STUDY_KEY, replace ? bundle.study : mergeStudy(loadStudy(storage), bundle.study));
    if (bundle.training) {
      const mine = readJson(storage, TRAINING_KEY) || {};
      const ids = replace ? bundle.training.patternIds : union(cleanIds(mine.patternIds), bundle.training.patternIds);
      const stamp = [typeof mine.updatedAt === "string" ? mine.updatedAt : "", bundle.training.updatedAt || ""].sort().pop() || null;
      put(TRAINING_KEY, { schemaVersion: 1, updatedAt: replace ? bundle.training.updatedAt : stamp, patternIds: ids });
    }
    if (bundle.subtle) { const mine = readJson(storage, SUBTLE_KEY); put(SUBTLE_KEY, replace ? bundle.subtle : union(cleanIds(mine), bundle.subtle)); }
    if (bundle.contrast) { const mine = readJson(storage, CONTRAST_KEY); put(CONTRAST_KEY, { version: 1, ids: replace ? bundle.contrast.ids : union(mine && mine.version === 1 ? cleanIds(mine.ids) : [], bundle.contrast.ids) }); }
    return { ok: failed.length === 0, written, failed };
  }

  return Object.freeze({ STUDY_KEY, STUDY_VERSION, DAY, MIN_GROUP, QUEUE_SIZE, DIMENSIONS, DAILY_SIZES, BACKUP_KEYS, BACKUP_FORMAT, shuffle, weightedOrder, weightedPick, profile, imageWeight, pickAdaptive,
    entriesOf, groupQueue, missedQueue, overconfidentIds, overconfidentQueue, cluePool, clueOrder, weakSpots, trend, dailyQueue, dayKey, activeDays, streak, touchDay,
    emptyStudy, sanitizeStudy, loadStudy, saveStudy, exportBundle, parseBundle, mergeInsitu, mergeStudy, applyBundle });
});
