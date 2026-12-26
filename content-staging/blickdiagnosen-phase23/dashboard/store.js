/* Local store: IndexedDB on this computer only, append-only for decisions and events. No network. */
(function () {
  "use strict";
  const NAME = "docutis-p23-review-233", EARLIER = "docutis-p23-review", STORE = "kv", EV = "docutis-p23-event:", META = "docutis-p23-meta:";
  const P = window.DOCUTIS_REVIEW_POLICY, M = window.P23_MODEL;
  let db = null, map = new Map(), pending = [];
  const done = r => new Promise((ok, no) => { r.onsuccess = () => ok(r.result); r.onerror = () => no(new Error("storage")); });

  // Synchronous view with the localStorage interface that the production policy expects.
  const view = {
    get length() { return map.size; },
    key: i => [...map.keys()][i] ?? null,
    getItem: k => map.has(k) ? map.get(k) : null,
    setItem(k, v) { map.set(k, v); pending.push([k, v, true]); }
  };
  async function open() {
    if (!window.indexedDB) throw new Error("storage");
    const request = indexedDB.open(NAME, 1);
    request.onupgradeneeded = () => request.result.createObjectStore(STORE);
    db = await done(request);
    db.onversionchange = () => db.close();
    navigator.storage?.persist?.().catch(() => {});
    await refresh();
  }
  // Records of 2.3.0 to 2.3.2 in this browser. Read only: the earlier store is never created, changed or deleted here.
  async function earlier() {
    const request = indexedDB.open(EARLIER);
    let missing = false;
    request.onupgradeneeded = () => { missing = true; request.transaction.abort(); };
    let old;
    try { old = await done(request); } catch (e) { if (missing) return null; throw e; }
    try {
      if (!old.objectStoreNames.contains(STORE)) return null;
      const s = old.transaction(STORE).objectStore(STORE);
      const [keys, values] = await Promise.all([done(s.getAllKeys()), done(s.getAll())]);
      const list = keys.map((k, i) => [k, values[i]]), of = p => list.filter(([k]) => k.startsWith(p));
      const parse = v => { try { return JSON.parse(v); } catch { return null; } };
      return {clinical: of(P.prefix).filter(([k]) => !map.has(k)).map(([, v]) => parse(v)), events: of(EV).filter(([k]) => !map.has(k)).map(([, v]) => parse(v)),
        meta: Object.fromEntries(of(META).map(([k, v]) => [k.slice(META.length), parse(v)]))};
    } finally { old.close(); }
  }
  async function refresh() {
    const s = db.transaction(STORE).objectStore(STORE);
    const [keys, values] = await Promise.all([done(s.getAllKeys()), done(s.getAll())]);
    map = new Map(keys.map((k, i) => [k, values[i]]));
  }
  // Resolves only when the browser has committed the transaction. "add" refuses to overwrite a decision.
  async function commit() {
    const list = pending; pending = [];
    if (!list.length) return;
    try {
      await new Promise((ok, no) => {
        const t = db.transaction(STORE, "readwrite", {durability: "strict"}), s = t.objectStore(STORE);
        list.forEach(([k, v, once]) => once ? s.add(v, k) : s.put(v, k));
        t.oncomplete = ok; t.onerror = t.onabort = () => no(new Error("storage"));
      });
    } catch (e) { await refresh(); throw e; }
  }
  const rows = () => P.history(view);
  const events = () => [...map].filter(([k]) => k.startsWith(EV)).map(([, v]) => JSON.parse(v)).sort(M.byTime);
  const meta = k => { const v = map.get(META + k); return v == null ? null : JSON.parse(v); };
  async function setMeta(k, v) { map.set(META + k, JSON.stringify(v)); pending.push([META + k, JSON.stringify(v), false]); await commit(); }
  const stampBase = id => [...rows().filter(r => r.caseId === id).map(r => r.savedAt), ...events().filter(e => e.caseId === id).map(e => e.at)].sort().at(-1) || "";
  function stamp(caseId) {  // strictly increasing per case, so that "latest" is unambiguous
    const last = stampBase(caseId);
    const now = Date.now(), min = last ? Date.parse(last) + 1 : 0;
    return new Date(Math.max(now, min)).toISOString();
  }
  async function decide(entry, binding, heads) {
    await refresh();
    while (new Date().toISOString() <= stampBase(entry.caseId)) await new Promise(ok => setTimeout(ok, 2));
    const row = P.append(view, entry, binding, heads);
    await commit();
    return row;
  }
  async function addEvents(list) {
    await refresh();
    const made = list.map(e => {
      const row = {schema: M.EVENT, id: "event-" + crypto.randomUUID(), at: stamp(e.caseId), ...e};
      view.setItem(EV + row.id, JSON.stringify(row));
      return row;
    });
    await commit();
    return made;
  }
  async function merge(plan) {
    await refresh();
    plan.rows.forEach(r => view.setItem(P.prefix + r.id, JSON.stringify(r)));
    plan.events.forEach(e => view.setItem(EV + e.id, JSON.stringify(e)));
    await commit();
  }
  window.P23_STORE = {open, earlier, refresh, rows, events, meta, setMeta, decide, addEvents, merge};
})();
