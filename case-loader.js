(function () {
  "use strict";
  const caseTemplate = document.getElementById("caseScripts");
  if (!caseTemplate) return;
  const insituTemplate = document.getElementById("insituScripts");
  const biopsyTemplate = document.getElementById("biopsyScripts");
  const nailTemplate = document.getElementById("nailScripts");
  const hairTemplate = document.getElementById("hairScripts");
  const hairnailCaseTemplate = document.getElementById("hairnailCaseScripts");
  const topicalTpl = document.getElementById("topicalGuideScripts");
  const treeTpl = document.getElementById("decisionTreeScripts");
  const referenceTemplate = document.getElementById("referenceScripts");
  const localeTemplate = document.getElementById("localeScripts");
  const scriptNodes = template => template ? Array.from(template.content.querySelectorAll("script[src]")) : [];
  const sources = template => scriptNodes(template).map(script => script.getAttribute("src"));
  // Every script in the case template names the group it belongs to. A screen asks for its own group, and the groups it
  // builds on come with it. Asking for nothing loads every group, which is how the whole bundle behaved before.
  const entries = scriptNodes(caseTemplate).map(script => ({ src: script.getAttribute("src"), group: script.getAttribute("data-group") || "core" }));
  const needs = {
    cases: ["core"],
    sources: [],
    patterndata: [],
    pattern: ["core", "patterndata"],
    training: ["core", "patterndata"],
    cluedata: ["core"],
    clues: ["cluedata"],
    contrastdata: ["cluedata"],
    contrast: ["contrastdata", "pink-assets"],
    "pink-assets": ["core"],
    pink: ["pink-assets"],
    context: ["core"],
    mimic: ["core", "pink"],
    lessons: ["contrastdata"]
  };
  const localePaths = sources(localeTemplate);
  const insituPaths = sources(insituTemplate);
  const biopsyPaths = sources(biopsyTemplate);
  const nailPaths = sources(nailTemplate);
  const hairPaths = sources(hairTemplate);
  const hairnailCasePaths = sources(hairnailCaseTemplate);
  const topicalGuidePaths = sources(topicalTpl);
  const decisionTreePaths = sources(treeTpl);
  const referencePaths = sources(referenceTemplate);
  const localeGlobals = [
    "DOCUTIS_CODING_LOCALE",
    "DOCUTIS_REMAINDER_LOCALE",
    "DOCUTIS_PROFILE_LOCALE",
    "DOCUTIS_DIFFERENTIAL_LOCALE",
    "DOCUTIS_CLINICAL_LOCALE",
    "DOCUTIS_TRAINING_LOCALE",
    "DOCUTIS_CASE_PROSE_LOCALE"
  ];
  const running = new Map();
  const preloaded = new Set();
  const requests = new Map();
  let localePending;
  let insituPending;
  let biopsyPending;
  let nailPending;
  let hairPending;
  let hairnailCasePending;
  let topicalGuidePending;
  let decisionTreePending;
  let referencePending;
  let redispatching = false;
  let localeReady = false;

  function loadScript(path) {
    return new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = path;
      script.onload = resolve;
      script.onerror = () => {
        script.remove();
        reject(new Error("Could not load " + path));
      };
      document.head.appendChild(script);
    });
  }

  // Scripts still run one after another, in page order, because later files read what earlier ones define. The browser is told
  // about the whole list first, so the downloads overlap instead of queueing behind each other's round trips.
  function preload(paths) {
    paths.forEach(path => {
      if (preloaded.has(path)) return;
      preloaded.add(path);
      const link = document.createElement("link");
      link.rel = "preload";
      link.as = "script";
      link.href = path;
      document.head.appendChild(link);
    });
  }

  function once(path) {
    if (!running.has(path)) {
      running.set(path, loadScript(path).catch(error => {
        running.delete(path);
        throw error;
      }));
    }
    return running.get(path);
  }

  // locale-core.js ships the strings the home screen needs. The full Turkish
  // drafts load once, either when a case module opens in Turkish, when the
  // browser is idle in Turkish, or when the reader switches to Turkish.
  // Existing entries always win, so the result is identical to loading both
  // files up front.
  function loadLocale() {
    if (!localePending) {
      localePending = (async () => {
        preload(localePaths);
        // Register each dictionary as soon as it arrives, so reference text in Turkish does not wait for the two large
        // case dictionaries that follow it in the list.
        const extended = new Set();
        const extendReady = () => {
          const locale = window.DOCUTIS_LOCALE;
          if (!locale || typeof locale.extend !== "function") return;
          localeGlobals.forEach(name => {
            // locale-core.js defines short versions under the same names, so compare the dictionary itself, not its name.
            const dictionary = window[name];
            if (dictionary && !extended.has(dictionary)) { extended.add(dictionary); locale.extend(dictionary); }
          });
        };
        for (const path of localePaths) { await loadScript(path); extendReady(); }
      })().then(() => { localeReady = true; }).catch(error => {
        localePending = null;
        throw error;
      });
    }
    return localePending;
  }

  function closure(names) {
    const wanted = new Set();
    const add = name => {
      if (wanted.has(name)) return;
      (needs[name] || []).forEach(add);
      wanted.add(name);
    };
    (names && names.length ? names : [...new Set(entries.map(entry => entry.group))]).forEach(add);
    return entries.filter(entry => wanted.has(entry.group)).map(entry => entry.src);
  }

  window.DOCUTIS_LOAD_CASES = function (groups) {
    const names = typeof groups === "string" ? [groups] : groups;
    const list = closure(names);
    const key = list.join("|");
    if (!requests.has(key)) {
      const turkishReader = turkish();
      window.DOCUTIS_CASE_SCREENS_STARTED = true;
      const germanCases = window.DOCUTIS_LOAD_GERMAN_CASES?.();
      preload(list);
      requests.set(key, (async () => {
        if (turkishReader) await loadLocale();
        await germanCases;
        for (const path of list) await once(path);
      })().catch(error => {
        requests.delete(key);
        throw error;
      }));
    }
    return requests.get(key);
  };
  window.DOCUTIS_LOAD_LOCALE = loadLocale;

  // The In Situ Hunter shell is only needed once its screen opens, so it stays
  // off the critical path: studio.js asks for it on navigation and the browser
  // fetches it when idle, which also keeps it available offline.
  window.DOCUTIS_LOAD_INSITU = function () {
    if (!insituPending) insituPending = (async () => {
      preload(insituPaths);
      for (const path of insituPaths) await loadScript(path);
    })().catch(error => {
      insituPending = null;
      throw error;
    });
    return insituPending;
  };
  window.DOCUTIS_LOAD_BIOPSY = function () {
    if (!biopsyPending) biopsyPending = (async () => {
      preload(biopsyPaths);
      for (const path of biopsyPaths) await loadScript(path);
    })().catch(error => {
      biopsyPending = null;
      throw error;
    });
    return biopsyPending;
  };
  window.DOCUTIS_LOAD_NAILS = function () {
    if (!nailPending) nailPending = (async () => {
      preload(nailPaths);
      for (const path of nailPaths) await loadScript(path);
    })().catch(error => {
      nailPending = null;
      throw error;
    });
    return nailPending;
  };
  window.DOCUTIS_LOAD_HAIR = function () {
    if (!hairPending) hairPending = (async () => {
      preload(hairPaths);
      for (const path of hairPaths) await loadScript(path);
    })().catch(error => {
      hairPending = null;
      throw error;
    });
    return hairPending;
  };
  window.DOCUTIS_LOAD_HAIRNAIL_CASES = function () {
    if (!hairnailCasePending) hairnailCasePending = (async () => {
      preload(hairnailCasePaths);
      for (const path of hairnailCasePaths) await loadScript(path);
    })().catch(error => {
      hairnailCasePending = null;
      throw error;
    });
    return hairnailCasePending;
  };
  window.DOCUTIS_LOAD_TOPICAL_GUIDE = function () {
    if (!topicalGuidePending) topicalGuidePending = (async () => {
      preload(topicalGuidePaths);
      for (const path of topicalGuidePaths) await loadScript(path);
    })().catch(error => {
      topicalGuidePending = null;
      throw error;
    });
    return topicalGuidePending;
  };
  window.DOCUTIS_LOAD_DECISION_TREES = function () {
    if (!decisionTreePending) decisionTreePending = (async () => {
      preload(decisionTreePaths);
      for (const path of decisionTreePaths) await loadScript(path);
    })().catch(error => {
      decisionTreePending = null;
      throw error;
    });
    return decisionTreePending;
  };
  window.DOCUTIS_LOAD_REFERENCE = function () {
    if (!referencePaths.length) return Promise.resolve();
    if (!referencePending) referencePending = (async () => {
      preload(referencePaths);
      for (const path of referencePaths) await loadScript(path);
    })().catch(error => {
      referencePending = null;
      throw error;
    });
    return referencePending;
  };

  function turkish() {
    try { return localStorage.getItem("docutis-language") === "tr"; } catch (error) { return false; }
  }
  // Idle downloads wait on data saver and slow connections; the same files still load the moment a screen needs them.
  function constrained() {
    const connection = typeof navigator === "object" && navigator ? navigator.connection : null;
    return Boolean(connection && (connection.saveData || /(^|-)(2g|3g)$/.test(String(connection.effectiveType || ""))));
  }
  function warm() {
    const first = !localeReady;
    loadLocale().then(() => {
      // Screens already open drew themselves before the Turkish strings arrived, so they draw again once.
      const control = document.getElementById("docutisLanguage");
      if (!first || !control || redispatching || !running.size || control.value !== "tr" || typeof control.dispatchEvent !== "function" || typeof Event !== "function") return;
      redispatching = true;
      try { control.dispatchEvent(new Event("change")); } finally { redispatching = false; }
    }, () => {});
  }
  function warmInsitu() {
    if (insituPaths.length) window.DOCUTIS_LOAD_INSITU().catch(() => {});
  }
  function whenIdle(task) {
    if (typeof window.requestIdleCallback === "function") window.requestIdleCallback(task, { timeout: 4000 });
    else window.setTimeout(task, 2000);
  }
  function start() {
    if (insituPaths.length && !constrained()) whenIdle(warmInsitu);
    if (!localePaths.length) return;
    if (turkish()) whenIdle(warm);
    const control = document.getElementById("docutisLanguage");
    if (control) control.addEventListener("change", () => { if (control.value === "tr" && !redispatching) warm(); });
  }
  if (document.readyState === "complete") start();
  else window.addEventListener("load", start);
}());
