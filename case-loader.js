(function () {
  "use strict";
  const caseTemplate = document.getElementById("caseScripts");
  if (!caseTemplate) return;
  const scriptNodes = template => template ? Array.from(template.content.querySelectorAll("script[src]")) : [];
  const sources = template => scriptNodes(template).map(script => script.getAttribute("src"));
  // A screen loads its own group plus the groups that group needs. No argument loads every group.
  const entries = scriptNodes(caseTemplate).map(script => ({ src: script.getAttribute("src"), group: script.getAttribute("data-group") || "core" }));
  const needs = {
    cases: ["index"],
    sources: [],
    patterndata: [],
    pattern: ["core", "patterndata"],
    trainkit: [],
    training: ["core", "trainkit", "patterndata"],
    practice: ["index", "trainkit"],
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
  const localePaths = sources(document.getElementById("localeScripts"));
  const insituPaths = sources(document.getElementById("insituScripts"));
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
  let redispatching = false;
  let localeReady = false;

  function loadScript(path) {
    return new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = path;
      script.onload = () => {
        const index = window.DOCUTIS_CASE_INDEX;
        const available = window.DOCUTIS_QUARANTINE?.available;
        if (index && available && /(?:^|\/)case-index\.js(?:\?|$)/.test(path)) {
          index.cases = index.cases.filter(available);
        }
        resolve();
      };
      script.onerror = () => {
        script.remove();
        reject(new Error("Could not load " + path));
      };
      document.head.appendChild(script);
    });
  }

  // Scripts run in page order because later files read earlier ones; preloading lets the downloads overlap.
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

  // The full Turkish text loads once, on demand or when idle. Existing entries always win.
  function loadLocale() {
    if (!localePending) {
      localePending = (async () => {
        preload(localePaths);
        // Register each dictionary on arrival, so reference text does not wait for the large case ones.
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

  // The case list and the practice set-up run on case-index.js. A full record arrives with its chunk when the case opens.
  const chunkPaths = new Map(sources(document.getElementById("caseChunkScripts")).map(path => [path.replace(/^.*\/|\.js.*$/g, ""), path]));
  window.DOCUTIS_CASE_RECORD = function (id) {
    const item = (window.DOCUTIS_CASE_DETAILS || {})[id] || (window.DOCUTIS_CASES?.cases || []).find(item => item.id === id) || null;
    return window.DOCUTIS_QUARANTINE?.available?.(item) === false ? null : item;
  };
  window.DOCUTIS_LOAD_CASE_RECORD = async function (id) {
    const path = chunkPaths.get((window.DOCUTIS_CASE_INDEX?.cases || []).find(item => item.id === id)?.chunk);
    if (!window.DOCUTIS_CASE_RECORD(id) && path) await once(path);
    const record = window.DOCUTIS_CASE_RECORD(id);
    if (!record) throw new Error("No case record for " + id);
    return record;
  };

  // In Situ Hunter loads on navigation or when idle, which also keeps it available offline.
  function makeLoader(pathsOrId, skipEmpty) {
    const paths = Array.isArray(pathsOrId) ? pathsOrId : sources(document.getElementById(pathsOrId));
    let pending;
    return function () {
      if (skipEmpty && !paths.length) return Promise.resolve();
      if (!pending) pending = (async () => {
        preload(paths);
        for (const path of paths) await loadScript(path);
      })().catch(error => { pending = null; throw error; });
      return pending;
    };
  }
  window.DOCUTIS_LOAD_INSITU = makeLoader(insituPaths);
  window.DOCUTIS_LOAD_BIOPSY = makeLoader("biopsyScripts");
  window.DOCUTIS_LOAD_NAILS = makeLoader("nailScripts");
  window.DOCUTIS_LOAD_HAIR = makeLoader("hairScripts");
  window.DOCUTIS_LOAD_HAIRNAIL_CASES = makeLoader("hairnailCaseScripts");
  window.DOCUTIS_LOAD_TOPICAL_GUIDE = makeLoader("topicalGuideScripts");
  window.DOCUTIS_LOAD_DECISION_TREES = makeLoader("decisionTreeScripts");
  window.DOCUTIS_LOAD_NACHSORGE = makeLoader("nachsorgeScripts");
  window.DOCUTIS_LOAD_CASE_REVIEWS = makeLoader("caseReviewScripts", true);
  window.DOCUTIS_LOAD_REFERENCE = makeLoader("referenceScripts", true);

  window.DOCUTIS_LOAD_VIEWER = makeLoader("viewerScripts", true);

  function makeAcademyLoader(templateId, caseGroups, includeReference) {
    const paths = sources(document.getElementById(templateId));
    let pending;
    return function () {
      if (!pending) pending = (async () => {
        const deps = [window.DOCUTIS_LOAD_VIEWER(), window.DOCUTIS_LOAD_CASES(caseGroups)];
        if (includeReference) deps.push(window.DOCUTIS_LOAD_REFERENCE());
        await Promise.all(deps);
        preload(paths);
        for (const path of paths) await once(path);
      })().catch(error => { pending = null; throw error; });
      return pending;
    };
  }
  window.DOCUTIS_LOAD_FOCUS = makeAcademyLoader("focusScripts", ["index", "patterndata", "trainkit"], false);
  window.DOCUTIS_LOAD_ATLAS = makeAcademyLoader("atlasScripts", ["index", "patterndata"], true);
  window.DOCUTIS_LOAD_CONTRASTIVE = makeAcademyLoader("contrastiveScripts", ["index", "patterndata"], true);
  window.DOCUTIS_LOAD_DERM_ATLAS = makeAcademyLoader("dermoscopyAtlasScripts", ["index", "patterndata"], true);

  // The Lab entry needs neither photographs nor case records. Its app asks for both when a round starts.
  const labPaths = sources(document.getElementById("patternLabScripts"));
  window.DOCUTIS_LOAD_PATTERN_LAB = async function () { for (const path of labPaths) await once(path); };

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
