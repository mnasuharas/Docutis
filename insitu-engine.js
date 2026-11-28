/* In Situ Hunter quiz engine: Leitner boxes, card selection, sensitivity and specificity.
   Pure functions only. The page stores the state in localStorage; no clinical text is produced here. */
(function (root, factory) {
  "use strict";
  const api = factory();
  if (typeof module === "object" && module && module.exports) module.exports = api;
  if (root) root.DOCUTIS_INSITU_ENGINE = api;
})(typeof window !== "undefined" ? window : null, function () {
  "use strict";

  const STORAGE_KEY = "docutis-insitu-v1";
  const VERSION = 1;
  // Box 1 is reviewed after about 10 minutes, then 1, 3, 7 and 21 days.
  const BOX_MINUTES = Object.freeze([10, 1440, 4320, 10080, 30240]);
  const BOXES = BOX_MINUTES.length;
  const MAX_LOG = 3000;
  const RETRY_AFTER = 4;
  const MINUTE = 60000;

  const emptyState = () => ({ version: VERSION, items: {}, log: [] });
  const isCorrect = (image, answer) => answer === image.cls;
  const finite = value => typeof value === "number" && Number.isFinite(value);

  function sanitize(raw, images) {
    const state = emptyState();
    if (!raw || typeof raw !== "object" || raw.version !== VERSION) return state;
    const known = new Map(images.map(image => [image.id, image]));
    for (const [id, item] of Object.entries(raw.items && typeof raw.items === "object" ? raw.items : {})) {
      if (!known.has(id) || !item || typeof item !== "object") continue;
      const box = Math.round(item.box);
      if (!(box >= 1 && box <= BOXES) || !finite(item.due)) continue;
      state.items[id] = {
        box, due: item.due,
        seen: Math.max(0, Math.trunc(item.seen) || 0),
        correct: Math.max(0, Math.trunc(item.correct) || 0),
        missed: Math.max(0, Math.trunc(item.missed) || 0),
        lastCorrect: item.lastCorrect === true,
        lastAt: finite(item.lastAt) ? item.lastAt : 0
      };
    }
    if (Array.isArray(raw.log)) {
      for (const entry of raw.log.slice(-MAX_LOG)) {
        const image = entry && known.get(entry.id);
        if (!image || !finite(entry.at) || (entry.answer !== "in_situ" && entry.answer !== "benign")) continue;
        state.log.push({ id: entry.id, cls: image.cls, answer: entry.answer, ok: entry.answer === image.cls, at: entry.at, retry: entry.retry === true });
      }
    }
    return state;
  }

  function load(storage, images) {
    try {
      const text = storage && storage.getItem(STORAGE_KEY);
      return sanitize(text ? JSON.parse(text) : null, images);
    } catch (error) { return emptyState(); }
  }

  function save(storage, state) {
    try { storage.setItem(STORAGE_KEY, JSON.stringify(state)); return true; }
    catch (error) { return false; }
  }

  function clear(storage) {
    try { storage.removeItem(STORAGE_KEY); return true; }
    catch (error) { return false; }
  }

  // Returns a new state. A retry (the same image shown again in the session) moves the box like any answer
  // but is left out of the sensitivity and specificity figures, because the answer was just shown.
  function record(state, image, answer, now, options) {
    const retry = Boolean(options && options.retry);
    const ok = isCorrect(image, answer);
    const previous = state.items[image.id];
    const box = ok ? Math.min(BOXES, (previous ? previous.box : 1) + 1) : 1;
    const item = {
      box,
      due: now + BOX_MINUTES[box - 1] * MINUTE,
      seen: (previous ? previous.seen : 0) + 1,
      correct: (previous ? previous.correct : 0) + (ok ? 1 : 0),
      missed: (previous ? previous.missed : 0) + (ok ? 0 : 1),
      lastCorrect: ok,
      lastAt: now
    };
    const log = state.log.concat([{ id: image.id, cls: image.cls, answer, ok, at: now, retry }]).slice(-MAX_LOG);
    return { version: VERSION, items: Object.assign({}, state.items, { [image.id]: item }), log };
  }

  function newSession() { return { asked: 0, retry: [], last: null, lastNewClass: null }; }

  function afterAnswer(session, image, ok, reason) {
    const next = { asked: session.asked + 1, retry: session.retry.filter(entry => entry.id !== image.id), last: image.id, lastNewClass: reason === "new" ? image.cls : session.lastNewClass };
    if (!ok) next.retry.push({ id: image.id, after: next.asked + RETRY_AFTER });
    return next;
  }

  function counts(state, images, now) {
    let due = 0, fresh = 0;
    for (const image of images) {
      const item = state.items[image.id];
      if (!item) fresh += 1; else if (item.due <= now) due += 1;
    }
    return { due, new: fresh, total: images.length };
  }

  // Order: a missed image after a few other cards, then due images (lowest box first), then unseen images
  // (alternating the two classes), then whatever is due soonest.
  function pickNext(state, images, now, session, rng) {
    const random = typeof rng === "function" ? rng : Math.random;
    const byId = new Map(images.map(image => [image.id, image]));
    const notLast = image => images.length < 2 || image.id !== session.last;
    const retry = session.retry.find(entry => session.asked >= entry.after && byId.has(entry.id) && entry.id !== session.last);
    if (retry) return { image: byId.get(retry.id), reason: "retry" };
    const due = images.filter(image => state.items[image.id] && state.items[image.id].due <= now && notLast(image))
      .sort((a, b) => state.items[a.id].box - state.items[b.id].box || state.items[a.id].due - state.items[b.id].due || (a.id < b.id ? -1 : 1));
    if (due.length) return { image: due[0], reason: "due" };
    const fresh = images.filter(image => !state.items[image.id] && notLast(image));
    if (fresh.length) {
      const wanted = session.lastNewClass === "in_situ" ? "benign" : "in_situ";
      const pool = fresh.filter(image => image.cls === wanted);
      const choices = pool.length ? pool : fresh;
      return { image: choices[Math.min(choices.length - 1, Math.floor(random() * choices.length))], reason: "new" };
    }
    const ahead = images.filter(notLast).sort((a, b) => state.items[a.id].due - state.items[b.id].due || (a.id < b.id ? -1 : 1));
    return ahead.length ? { image: ahead[0], reason: "ahead" } : null;
  }

  function wilson(successes, total, z) {
    if (!total) return null;
    const zz = z || 1.96, p = successes / total, denominator = 1 + zz * zz / total;
    const centre = p + zz * zz / (2 * total);
    const margin = zz * Math.sqrt(p * (1 - p) / total + zz * zz / (4 * total * total));
    return { low: Math.max(0, (centre - margin) / denominator), high: Math.min(1, (centre + margin) / denominator) };
  }

  function stats(state) {
    let tp = 0, fn = 0, tn = 0, fp = 0, retries = 0;
    for (const entry of state.log) {
      if (entry.retry) { retries += 1; continue; }
      if (entry.cls === "in_situ") { if (entry.ok) tp += 1; else fn += 1; }
      else if (entry.ok) tn += 1; else fp += 1;
    }
    const positives = tp + fn, negatives = tn + fp;
    const items = Object.values(state.items);
    return {
      answered: tp + fn + tn + fp, retries, tp, fn, tn, fp,
      sensitivity: positives ? tp / positives : null,
      specificity: negatives ? tn / negatives : null,
      sensitivityCI: wilson(tp, positives),
      specificityCI: wilson(tn, negatives),
      seenImages: items.length,
      mastered: items.filter(item => item.box >= 4).length,
      boxes: Array.from({ length: BOXES }, (_, index) => items.filter(item => item.box === index + 1).length)
    };
  }

  // Images that were missed at least once and are not yet secure: the last answer was wrong, or the image is still in box 1 or 2.
  function missed(state, images) {
    const list = [];
    for (const image of images) {
      const item = state.items[image.id];
      if (item && item.missed > 0 && (!item.lastCorrect || item.box <= 2)) list.push({ image, item });
    }
    return list.sort((a, b) => (a.image.cls === b.image.cls ? 0 : a.image.cls === "in_situ" ? -1 : 1) || b.item.lastAt - a.item.lastAt || (a.image.id < b.image.id ? -1 : 1));
  }

  return Object.freeze({ STORAGE_KEY, VERSION, BOX_MINUTES, BOXES, RETRY_AFTER, MAX_LOG, emptyState, sanitize, load, save, clear, isCorrect, record, newSession, afterAnswer, counts, pickNext, wilson, stats, missed });
});
