/* The only code that touches browser storage. Uses its own namespace and refuses every other key. */
(function (root, factory) {
  "use strict";
  if (typeof module === "object" && module.exports) module.exports = factory(require("./model"), require("./codec"));
  else (root.DLE = root.DLE || {}).store = factory(root.DLE.model, root.DLE.codec);
})(typeof window !== "undefined" ? window : globalThis, function (model, codec) {
  "use strict";
  const NAMESPACE = "docutis-research-learning-v01";
  // The browser gives one site about 5 million characters, shared with the production pages. The prototype stops well before that.
  const LIMIT = 1500000, NEAR = 0.8;
  const isQuota = e => Boolean(e) && (e.name === "QuotaExceededError" || e.name === "NS_ERROR_DOM_QUOTA_REACHED" || e.code === 22 || e.code === 1014);

  function create(storage, options = {}) {
    const base = NAMESPACE + (options.suite ? ".suite" + (options.suite === "1" ? "" : "-" + options.suite) : "") + (options.demo ? ".demo" : ""); // .suite is used by the pages in tests/ only
    const KEYS = Object.freeze({ state: base, backup: base + ".backup", corrupt: base + ".corrupt" });
    const guard = key => { if (!Object.values(KEYS).includes(key)) throw new Error("Storage key outside the prototype namespace: " + key); return key; };
    const get = key => storage.getItem(guard(key));
    const set = (key, value) => storage.setItem(guard(key), value);
    const remove = key => storage.removeItem(guard(key));

    let state = model.empty();
    const limit = options.limit || LIMIT;
    let size = 0;      // characters of the last written or read state
    let health = "ok"; // ok | disabled | corrupt | newer | quota | full
    let dropped = 0, knownRev = 0;

    /* The demo and the learner's own answers live under different keys. A record of the other kind is never loaded, added or written. */
    const demo = Boolean(options.demo), foreign = s => (s.events.length > 0 || s.historyBasis === "demo") && (demo ? s.historyBasis !== "demo" || s.events.some(e => !e.synthetic) : s.historyBasis === "demo" || s.events.some(e => e.synthetic));
    const writable = () => health === "ok" || health === "quota" || health === "full";
    const encode = codec.encoder(), pack = () => JSON.stringify(encode(state));
    function load() {
      dropped = 0;
      if (!storage) { health = "disabled"; return state; }
      let raw;
      try { raw = get(KEYS.state); } catch { health = "disabled"; return state; }
      if (raw === null || raw === undefined) { state = model.empty(); health = "ok"; knownRev = 0; return state; }
      let parsed;
      try { parsed = codec.decode(JSON.parse(raw)); } catch { return quarantine(raw); }
      const result = model.clean(parsed);
      if (!result.ok) {
        if (result.error === "newer") { state = model.empty(); health = "newer"; return state; }
        return quarantine(raw);
      }
      if (foreign(result.state)) return quarantine(raw);
      state = result.state; knownRev = state.rev; health = "ok"; size = raw.length; dropped = result.dropped;
      if (dropped) { try { set(KEYS.corrupt, raw); } catch { /* The readable part still loads. */ } }
      return state;
    }
    /* Unreadable data stays where it is, plus a copy. Nothing is written until the learner decides. */
    function quarantine(raw) {
      try { set(KEYS.corrupt, raw); } catch { /* The original is still under the main key. */ }
      state = model.empty(); health = "corrupt";
      return state;
    }
    /* Another tab may have saved in the meantime: join its answers instead of overwriting them. */
    function absorb(fresh) {
      let other;
      try { other = model.clean(codec.decode(JSON.parse(get(KEYS.state)))); } catch { return; }
      if (!other.ok || other.state.rev === knownRev) return;
      if (other.state.epoch !== state.epoch) { // The other tab reset, replaced or restored the data: follow it.
        const session = state.session;
        state = other.state; knownRev = state.rev;
        if (session) state.session = session;
        if (fresh && !state.events.some(e => e.id === fresh.id)) state.events.push(fresh);
        return;
      }
      const ids = new Set(state.events.map(e => e.id));
      const missing = other.state.events.filter(e => !ids.has(e.id));
      if (missing.length) state.events = mergeEvents(state.events, missing);
      state.prior = [...new Set([...state.prior, ...other.state.prior])];
      for (const key of ["bookmarks", "later", "suspended"]) state[key] = Object.assign({}, other.state[key], state[key]);
      state.rev = Math.max(state.rev, other.state.rev);
    }
    function save(fresh) {
      if (!writable()) return false;
      if (options.simulate) return true; // demo generator: works in memory only
      try {
        absorb(fresh);
        state.rev += 1;
        const text = pack();
        // Too large: the last saved state stays as it is, the new answer stays in this window, and the page says so. Nothing is deleted.
        if (text.length > limit) { state.rev -= 1; health = "full"; return false; }
        set(KEYS.state, text);
        knownRev = state.rev; size = text.length; health = "ok";
        return true;
      } catch (error) { health = isQuota(error) ? "quota" : "disabled"; return false; }
    }
    /* Adds one event. A blind flag that could not be saved is withdrawn, as in learning-history.js. */
    function append(event) {
      const cleanEvent = model.cleanEvent(event);
      if (!cleanEvent || Boolean(cleanEvent.synthetic) !== demo || state.events.some(e => e.id === cleanEvent.id)) return null;
      state.events.push(cleanEvent);
      if (!save(cleanEvent) && cleanEvent.kind === "attempt" && cleanEvent.blind) { cleanEvent.blind = false; cleanEvent.reasons = ["storage"]; }
      return cleanEvent;
    }
    function backup() {
      if (!storage) return false;
      try {
        const raw = get(KEYS.state);
        if (raw === null) return true; // Nothing stored yet, so nothing can be lost.
        set(KEYS.backup, raw);
        return get(KEYS.backup) === raw;
      } catch { return false; }
    }
    const hasBackup = () => { try { return Boolean(storage) && get(KEYS.backup) !== null; } catch { return false; } };
    function commit(next, { withoutBackup = false } = {}) {
      if (foreign(next)) return { ok: false, error: "synthetic" };
      if (!backup() && !withoutBackup) return { ok: false, error: "backup" };
      const previous = state, previousHealth = health;
      let before = null;
      try { before = get(KEYS.state); } catch { /* handled below */ }
      state = next;
      // A deliberate replacement must not absorb the state that it replaces.
      try {
        Object.assign(state, { rev: Math.max(knownRev, previous.rev) + 1, epoch: previous.epoch + 1 });
        const text = pack();
        if (text.length > limit) { state = previous; health = previousHealth; return { ok: false, error: "full" }; }
        set(KEYS.state, text);
        if (get(KEYS.state) !== text) throw new Error("read back"); // what was written must be what is there
        size = text.length;
      } catch (error) {
        state = previous; health = previousHealth;
        try { if (before !== null && get(KEYS.state) !== before) set(KEYS.state, before); } catch { /* The safety copy is still there. */ }
        return { ok: false, error: isQuota(error) ? "quota" : "storage" };
      }
      knownRev = state.rev; health = "ok"; dropped = 0;
      return { ok: true };
    }
    const reset = opts => {
      const next = model.empty();
      next.settings.lang = state.settings.lang; next.settings.theme = state.settings.theme;
      return commit(next, opts);
    };
    function restore() {
      let result;
      try { result = model.clean(codec.decode(JSON.parse(get(KEYS.backup)))); } catch { return { ok: false, error: "none" }; }
      return result.ok ? commit(result.state) : { ok: false, error: result.error };
    }
    const rawCorrupt = () => { try { return get(KEYS.corrupt); } catch { return null; } };
    const dropCorrupt = () => { try { remove(KEYS.corrupt); return true; } catch { return false; } };

    /* Characters used by each stored copy, and roughly how many more answers fit at the size of the learner's own answers. */
    function usage() {
      const len = key => { try { return (storage && get(key) || "").length; } catch { return 0; } };
      const answers = state.events.reduce((n, e) => n + (e.kind === "attempt" ? 1 : 0), 0), each = answers >= 20 ? Math.max(40, size / answers) : 130;
      return { state: size, backup: len(KEYS.backup), corrupt: len(KEYS.corrupt), limit, ratio: size / limit, near: size >= limit * NEAR, room: Math.max(0, Math.floor((limit - size) / each)) };
    }

    load();
    return Object.freeze({
      KEYS, load, save, append, backup, hasBackup, commit, reset, restore, rawCorrupt, dropCorrupt, usage,
      get state() { return state; }, get health() { return health; }, get dropped() { return dropped; },
      get storageOk() { return writable() && health !== "quota" && health !== "full"; }
    });
  }
  /* Stable join by time. Events that were already stored keep their relative order. */
  function mergeEvents(own, added) {
    const out = [];
    const extra = added.slice().sort((a, b) => a.at - b.at || (a.id < b.id ? -1 : 1));
    let i = 0;
    for (const event of own) {
      while (i < extra.length && extra[i].at < event.at) out.push(extra[i++]);
      out.push(event);
    }
    return out.concat(extra.slice(i));
  }
  return Object.freeze({ NAMESPACE, LIMIT, create, mergeEvents, isQuota });
});
