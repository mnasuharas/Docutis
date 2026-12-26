/* Cross-module learning continuity for Docutis Academy (Focus <-> Atlas <-> Patterns <-> Related Cases).
   Persists active session state in sessionStorage and opaque case bookmarks + Atlas exposure flags in localStorage.
   Never stores clinical answers, free-text notes, or diagnoses inside bookmark storage. */
(function (root, factory) {
  "use strict";
  const api = factory(typeof module === "object" && module && module.exports ? require("./lesion-identity.js") : root?.DOCUTIS_LESIONS);
  if (typeof module === "object" && module && module.exports) module.exports = api;
  if (root) root.DOCUTIS_CONTINUITY = api;
})(typeof window !== "undefined" ? window : (typeof globalThis !== "undefined" ? globalThis : null), function (lesions) {
  "use strict";

  const SESSION_KEY = "docutis-academy-continuity-v1";
  const BOOKMARK_KEY = "docutis-ac-saved-cases-v1";
  const ATLAS_REVEALED_KEY = "docutis-ac-atlas-revealed-v1";

  function defaultSession() {
    return {
      schemaVersion: 1,
      mode: "core",
      queue: [],
      currentCaseId: "",
      originCaseId: "",
      answers: {},
      atlasDiseaseId: "cutaneous-melanoma",
      atlasSection: "overview",
      atlasGallery: {}
    };
  }

  function safeStorage(kind) {
    try {
      return kind === "session" ? window.sessionStorage : window.localStorage;
    } catch (_) {
      return null;
    }
  }

  let fallback;
  function readSession(store) {
    if (!store && fallback) return fallback;
    const storage = store || safeStorage("session");
    if (!storage) return defaultSession();
    try {
      const parsed = JSON.parse(storage.getItem(SESSION_KEY) || "null");
      if (!parsed || parsed.schemaVersion !== 1) return defaultSession();
      return Object.assign(defaultSession(), parsed, {
        queue: Array.isArray(parsed.queue) ? parsed.queue.filter(id => typeof id === "string") : [],
        answers: parsed.answers && typeof parsed.answers === "object" ? parsed.answers : {},
        atlasGallery: parsed.atlasGallery && typeof parsed.atlasGallery === "object" ? parsed.atlasGallery : {}
      });
    } catch (_) {
      return defaultSession();
    }
  }

  function writeSession(state, store) {
    const storage = store || safeStorage("session");
    if (!store && !storage) fallback = state;
    if (!storage) return false;
    try {
      storage.setItem(SESSION_KEY, JSON.stringify(Object.assign(defaultSession(), state, { schemaVersion: 1 })));
      if (!store) fallback = null;
      return true;
    } catch (_) {
      if (!store) fallback = state;
      return false;
    }
  }

  function readIdList(key, store) {
    const storage = store || safeStorage("local");
    if (!storage) return [];
    try {
      const parsed = JSON.parse(storage.getItem(key) || "[]");
      return Array.isArray(parsed) ? [...new Set(parsed.filter(id => typeof id === "string" && id.trim().length > 0))] : [];
    } catch (_) {
      return [];
    }
  }

  function writeIdList(key, list, store) {
    const storage = store || safeStorage("local");
    if (!storage) return false;
    try {
      const clean = [...new Set((list || []).filter(id => typeof id === "string" && id.trim().length > 0))];
      storage.setItem(key, JSON.stringify(clean));
      return true;
    } catch (_) {
      return false;
    }
  }

  function getBookmarks(store) {
    return readIdList(BOOKMARK_KEY, store);
  }

  function isBookmarked(caseId, store) {
    return getBookmarks(store).includes(caseId);
  }

  function toggleBookmark(caseId, store) {
    if (!caseId) return getBookmarks(store);
    const current = getBookmarks(store);
    const next = current.includes(caseId) ? current.filter(id => id !== caseId) : current.concat(caseId);
    writeIdList(BOOKMARK_KEY, next, store);
    return next;
  }

  function getAtlasRevealed(store) {
    return readIdList(ATLAS_REVEALED_KEY, store);
  }

  function markAtlasRevealed(caseId, store) {
    if (!caseId) return getAtlasRevealed(store);
    const current = getAtlasRevealed(store);
    if (!current.includes(caseId)) {
      current.push(caseId);
      writeIdList(ATLAS_REVEALED_KEY, current, store);
    }
    return current;
  }

  function isAtlasRevealed(caseId, store) {
    // Legacy API asks whether a case must be excluded. A contextual hint is session-only.
    // Duplicate records of one verified lesion share the exclusion.
    if (!caseId) return false;
    const ids = lesions ? lesions.members(caseId) : [caseId];
    const revealed = getAtlasRevealed(store), answers = store ? {} : readSession().answers;
    return ids.some(id => revealed.includes(id) || !!answers[id]?.hint);
  }

  function getCaseState(session, caseId) {
    const existing = (session.answers || {})[caseId];
    if (existing && typeof existing === "object") return existing;
    return {
      selectedIndex: null,
      selectedLabel: "",
      confidence: null,
      revealed: false,
      viewMode: "",
      blindExcluded: isAtlasRevealed(caseId),
      recordedInWeakSpot: false
    };
  }

  function setCaseState(caseId, patch, store) {
    const session = readSession(store);
    const prev = getCaseState(session, caseId);
    session.answers[caseId] = Object.assign({}, prev, patch);
    writeSession(session, store);
    return session;
  }

  function updateSession(patch, store) {
    const session = Object.assign(readSession(store), patch);
    writeSession(session, store);
    return session;
  }

  function openAtlas(diseaseId, section = "overview", options = {}) {
    const session = readSession();
    if (options.fromCaseId && !session.originCaseId) {
      session.originCaseId = options.fromCaseId;
    }
    session.atlasDiseaseId = diseaseId || "cutaneous-melanoma";
    session.atlasSection = section || "overview";
    writeSession(session);
    if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      url.searchParams.delete("compare");
      url.searchParams.delete("pattern");
      url.searchParams.set("condition", session.atlasDiseaseId);
      url.searchParams.delete("focusCase");
      url.hash = "#atlasModule";
      if (window.history?.pushState) window.history.pushState(window.history.state, "", url.href);
      else window.location.hash = "#atlasModule";
      window.dispatchEvent(new HashChangeEvent("hashchange"));
      window.dispatchEvent(new CustomEvent("docutis:atlas-open", {
        detail: { diseaseId: session.atlasDiseaseId, section: session.atlasSection }
      }));
    }
  }

  function openFocusCase(caseId, options = {}) {
    const session = readSession();
    if (options.preserveOriginFrom && !session.originCaseId) {
      session.originCaseId = options.preserveOriginFrom;
    } else if (options.clearOrigin) {
      session.originCaseId = "";
    }
    if (caseId) {
      session.currentCaseId = caseId;
      if (options.fromAtlas) {
        const cur = getCaseState(session, caseId);
        session.answers[caseId] = Object.assign({}, cur, { blindExcluded: true, hint: true });
      }
    }
    writeSession(session);
    if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      url.searchParams.delete("compare");
      url.searchParams.delete("pattern");
      url.searchParams.delete("condition");
      if (caseId && options.includeUrlParam) url.searchParams.set("focusCase", caseId);
      else url.searchParams.delete("focusCase");
      url.hash = "#focusModule";
      if (window.history?.pushState) window.history.pushState(window.history.state, "", url.href);
      else window.location.hash = "#focusModule";
      window.dispatchEvent(new HashChangeEvent("hashchange"));
      window.dispatchEvent(new CustomEvent("docutis:focus-open", { detail: { caseId: session.currentCaseId } }));
    }
  }

  function returnToOrigin() {
    const session = readSession();
    const target = session.originCaseId || session.currentCaseId;
    session.originCaseId = "";
    if (session.originQueue) {
      Object.assign(session, session.originQueue);
      delete session.originQueue;
    }
    if (target) session.currentCaseId = target;
    writeSession(session);
    openFocusCase(target, { clearOrigin: true });
  }

  function openFocusDiseaseQueue(diseaseId, caseIds, options = {}) {
    const session = readSession();
    const list = Array.isArray(caseIds) ? caseIds.filter(Boolean) : [];
    if (!list.length) return;
    // A disease-specific queue is a hint, not proof that any answer has been viewed.
    if (!session.originQueue && session.currentCaseId) {
      session.originQueue = {mode:session.mode, queue:session.queue};
      session.originCaseId ||= session.currentCaseId;
    }
    if (options.preserveOriginFrom && !session.originCaseId) {
      session.originCaseId = options.preserveOriginFrom;
    }
    session.mode = "disease:" + diseaseId;
    session.queue = list;
    session.currentCaseId = list[0];
    writeSession(session);
    if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      url.searchParams.delete("compare");
      url.searchParams.delete("pattern");
      url.searchParams.delete("condition");
      url.searchParams.delete("focusCase");
      url.hash = "#focusModule";
      if (window.history?.pushState) window.history.pushState(window.history.state, "", url.href);
      else window.location.hash = "#focusModule";
      window.dispatchEvent(new HashChangeEvent("hashchange"));
      window.dispatchEvent(new CustomEvent("docutis:focus-open", { detail: { caseId: list[0], diseaseId } }));
    }
  }

  return Object.freeze({
    SESSION_KEY,
    BOOKMARK_KEY,
    ATLAS_REVEALED_KEY,
    defaultSession,
    readSession,
    writeSession,
    updateSession,
    getCaseState,
    setCaseState,
    getBookmarks,
    isBookmarked,
    toggleBookmark,
    getAtlasRevealed,
    markAtlasRevealed,
    isAtlasRevealed,
    openAtlas,
    openFocusCase,
    openFocusDiseaseQueue,
    returnToOrigin
  });
});
