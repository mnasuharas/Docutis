(function () {
  "use strict";
  const caseTemplate = document.getElementById("caseScripts");
  if (!caseTemplate) return;
  const insituTemplate = document.getElementById("insituScripts");
  const localeTemplate = document.getElementById("localeScripts");
  const sources = template => template ? Array.from(template.content.querySelectorAll("script[src]"), script => script.getAttribute("src")) : [];
  const paths = sources(caseTemplate);
  const localePaths = sources(localeTemplate);
  const insituPaths = sources(insituTemplate);
  const localeGlobals = ["DOCUTIS_TRAINING_LOCALE", "DOCUTIS_CASE_PROSE_LOCALE"];
  let loaded = 0;
  let pending;
  let localePending;
  let insituPending;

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

  // locale-core.js ships the strings the home screen needs. The full Turkish
  // drafts load once, either when a case module opens or, in Turkish, when the
  // browser is idle. Existing entries always win, so the result is identical to
  // loading both files up front.
  function loadLocale() {
    if (!localePending) {
      localePending = (async () => {
        for (const path of localePaths) await loadScript(path);
        const locale = window.DOCUTIS_LOCALE;
        if (locale && typeof locale.extend === "function") localeGlobals.forEach(name => { if (window[name]) locale.extend(window[name]); });
      })().catch(error => {
        localePending = null;
        throw error;
      });
    }
    return localePending;
  }

  async function loadInOrder() {
    await loadLocale();
    while (loaded < paths.length) {
      await loadScript(paths[loaded]);
      loaded += 1;
    }
  }

  window.DOCUTIS_LOAD_CASES = function () {
    if (!pending) pending = loadInOrder().catch(error => {
      pending = null;
      throw error;
    });
    return pending;
  };
  window.DOCUTIS_LOAD_LOCALE = loadLocale;

  // The In Situ Hunter shell is only needed once its screen opens, so it stays
  // off the critical path: studio.js asks for it on navigation and the browser
  // fetches it when idle, which also keeps it available offline.
  window.DOCUTIS_LOAD_INSITU = function () {
    if (!insituPending) insituPending = (async () => {
      for (const path of insituPaths) await loadScript(path);
    })().catch(error => {
      insituPending = null;
      throw error;
    });
    return insituPending;
  };

  function turkish() {
    try { return localStorage.getItem("docutis-language") === "tr"; } catch (error) { return false; }
  }
  function warm() {
    loadLocale().catch(() => {});
  }
  function warmInsitu() {
    if (insituPaths.length) window.DOCUTIS_LOAD_INSITU().catch(() => {});
  }
  function whenIdle(task) {
    if (typeof window.requestIdleCallback === "function") window.requestIdleCallback(task, { timeout: 4000 });
    else window.setTimeout(task, 2000);
  }
  function start() {
    if (insituPaths.length) whenIdle(warmInsitu);
    if (!localePaths.length) return;
    if (turkish()) whenIdle(warm);
    const control = document.getElementById("docutisLanguage");
    if (control) control.addEventListener("change", () => { if (control.value === "tr") warm(); });
  }
  if (document.readyState === "complete") start();
  else window.addEventListener("load", start);
}());
