/* Local weak-spot tracker. Progress stays in this browser. No network, cookies, or accounts. */
(function (root, factory) {
  "use strict";
  const api = factory(typeof module === "object" && module && module.exports ? require("./lesion-identity.js") : root?.DOCUTIS_LESIONS);
  if (typeof module === "object" && module && module.exports) module.exports = api;
  if (root) root.DOCUTIS_WEAK_SPOT = api;
})(typeof window !== "undefined" ? window : (typeof globalThis !== "undefined" ? globalThis : null), function (lesions) {
  "use strict";

  const STORAGE_KEY = "docutis-weak-spot-v1";
  const DAY = 86400000;

  function emptyState() {
    return { schemaVersion: 1, cases: {}, groups: {}, pairs: {} };
  }

  function storageOf(store) {
    if (store) return store;
    try { return typeof localStorage !== "undefined" ? localStorage : null; } catch (error) { return null; }
  }

  function read(store) {
    const storage = storageOf(store);
    if (!storage) return emptyState();
    try {
      const parsed = JSON.parse(storage.getItem(STORAGE_KEY) || "null");
      if (!parsed || parsed.schemaVersion !== 1) return emptyState();
      return {
        schemaVersion: 1,
        cases: parsed.cases && typeof parsed.cases === "object" ? parsed.cases : {},
        groups: parsed.groups && typeof parsed.groups === "object" ? parsed.groups : {},
        pairs: parsed.pairs && typeof parsed.pairs === "object" ? parsed.pairs : {}
      };
    } catch (error) {
      return emptyState();
    }
  }

  function write(state, store) {
    const storage = storageOf(store);
    if (!storage) return false;
    try {
      storage.setItem(STORAGE_KEY, JSON.stringify(state));
      return true;
    } catch (error) {
      return false;
    }
  }

  function bump(map, key, correct) {
    if (!key) return;
    const row = map[key] || { attempts: 0, misses: 0 };
    row.attempts += 1;
    if (!correct) row.misses += 1;
    map[key] = row;
  }

  function pairKey(chosen, diagnosis) {
    const left = String(chosen || "").trim();
    const right = String(diagnosis || "").trim();
    if (!left || !right || left === right) return "";
    return left + " vs. " + right;
  }

  function record(entry, store) {
    if (!entry || !entry.caseId) return read(store);
    const state = read(store);
    const now = Number(entry.at) || Date.now();
    const correct = Boolean(entry.correct);
    const previous = state.cases[entry.caseId] || { attempts: 0, misses: 0, lastSeen: 0, lastMiss: 0 };
    previous.attempts += 1;
    if (!correct) {
      previous.misses += 1;
      previous.lastMiss = now;
    }
    previous.lastSeen = now;
    previous.diagnosis = entry.diagnosis || previous.diagnosis || "";
    previous.category = entry.category || previous.category || "";
    previous.source = entry.source || previous.source || "";
    previous.chosen = entry.chosen || previous.chosen || "";
    state.cases[entry.caseId] = previous;
    bump(state.groups, previous.category || previous.diagnosis, correct);
    if (!correct) {
      const key = pairKey(entry.chosen, entry.diagnosis);
      if (key) state.pairs[key] = (state.pairs[key] || 0) + 1;
    }
    write(state, store);
    return state;
  }

  function touch(entry, store) {
    if (!entry || !entry.caseId) return read(store);
    const state = read(store);
    const previous = state.cases[entry.caseId] || { attempts: 0, misses: 0, lastSeen: 0, lastMiss: 0 };
    previous.lastSeen = Number(entry.at) || Date.now();
    previous.diagnosis = entry.diagnosis || previous.diagnosis || "";
    previous.category = entry.category || previous.category || "";
    previous.source = entry.source || previous.source || "";
    state.cases[entry.caseId] = previous;
    write(state, store);
    return state;
  }

  function reset(store) {
    const storage = storageOf(store);
    if (!storage) return emptyState();
    try { storage.removeItem(STORAGE_KEY); } catch (error) { /* Local-only progress. */ }
    return emptyState();
  }

  function summary(store) {
    const state = read(store);
    const pairs = Object.entries(state.pairs).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).slice(0, 5)
      .map(([label, misses]) => ({ label, misses }));
    const groups = Object.entries(state.groups).map(([name, row]) => ({
      name,
      attempts: row.attempts || 0,
      misses: row.misses || 0,
      accuracy: row.attempts ? (row.attempts - row.misses) / row.attempts : 0
    })).sort((a, b) => a.accuracy - b.accuracy || b.misses - a.misses || a.name.localeCompare(b.name));
    const missedCases = Object.entries(state.cases).filter(([, row]) => row.misses > 0)
      .sort((a, b) => b[1].misses - a[1].misses || (a[1].lastMiss || 0) - (b[1].lastMiss || 0))
      .map(([id, row]) => ({ id, misses: row.misses, diagnosis: row.diagnosis, category: row.category }));
    return { pairs, groups, missedCases, attempts: Object.values(state.cases).reduce((sum, row) => sum + (row.attempts || 0), 0) };
  }

  function queue(caseIds, store, now, limit) {
    const state = read(store);
    const at = Number(now) || Date.now();
    // One entry per lesion. Progress saved under either id of a verified duplicate counts for its rank.
    const ranked = (lesions ? lesions.unique(caseIds) : [...new Set(caseIds || [])]).map(id => {
      const rows = (lesions ? lesions.members(id) : [id]).map(item => state.cases[item]).filter(Boolean);
      const misses = rows.reduce((sum, row) => sum + (row.misses || 0), 0);
      const lastSeen = Math.max(0, ...rows.map(row => row.lastSeen || 0));
      const unseen = !lastSeen;
      const days = lastSeen ? Math.max(0, (at - lastSeen) / DAY) : 365;
      const priority = misses * 1000 + (unseen ? 100 : 0) + days;
      return { id, misses, lastSeen, unseen, priority };
    }).sort((a, b) => b.priority - a.priority || b.misses - a.misses || a.id.localeCompare(b.id));
    return ranked.slice(0, limit || ranked.length);
  }

  return Object.freeze({ STORAGE_KEY, emptyState, read, record, touch, reset, summary, queue, pairKey });
});
