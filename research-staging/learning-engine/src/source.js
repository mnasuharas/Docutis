/* Loads the full record of one case when a screen needs it.
   If the page already runs the production loader (case-loader.js), that loader does the work.
   Otherwise the same chunk files are added once, in the same way. Production files are read, never changed. */
(function (root, factory) {
  "use strict";
  if (typeof module === "object" && module.exports) module.exports = factory();
  else (root.DLE = root.DLE || {}).source = factory();
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";
  /* win: page globals. addScript(path): promise that loads one script. chunkOf(id): chunk name of a case. */
  function create({ win, addScript, chunkOf }) {
    const running = new Map();
    const once = path => {
      if (!running.has(path)) running.set(path, addScript(path).catch(error => { running.delete(path); throw error; })); // a failed file may be tried again
      return running.get(path);
    };
    const peek = id => {
      const own = win.DOCUTIS_CASE_DETAILS;
      if (own && Object.prototype.hasOwnProperty.call(own, id)) return own[id];
      return typeof win.DOCUTIS_CASE_RECORD === "function" ? win.DOCUTIS_CASE_RECORD(id) || null : null;
    };
    const usesProduction = () => typeof win.DOCUTIS_LOAD_CASE_RECORD === "function";
    async function load(id) {
      const ready = peek(id);
      if (ready) return ready;
      if (usesProduction()) return win.DOCUTIS_LOAD_CASE_RECORD(id);
      const chunk = chunkOf(id);
      if (!chunk) throw new Error("Unknown case " + id);
      await once("case-chunks/" + chunk + ".js");
      const record = peek(id);
      if (!record) throw new Error("No case record for " + id);
      return record;
    }
    return Object.freeze({ peek, load, once, usesProduction, loadedChunks: () => [...running.keys()] });
  }
  return Object.freeze({ create });
});
