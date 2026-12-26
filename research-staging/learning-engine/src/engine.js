/* Joins store, registry and rules. Owns the review session. No DOM. Time and randomness are injectable. */
(function (root, factory) {
  "use strict";
  if (typeof module === "object" && module.exports) module.exports = factory(require("./calendar"), require("./scheduler"), require("./integrity"), require("./analytics"), require("./model"), require("./transfer"), require("./adapter"), require("../data/diagnosis-levels"));
  else (root.DLE = root.DLE || {}).engine = factory(root.DLE.calendar, root.DLE.scheduler, root.DLE.integrity, root.DLE.analytics, root.DLE.model, root.DLE.transfer, root.DLE.adapter, root.DLE.levels);
})(typeof window !== "undefined" ? window : globalThis, function (calendar, scheduler, integrity, analytics, model, transfer, adapter, levels) {
  "use strict";
  const RETRY_GAP = 4;
  function create({ store, registry, now = Date.now, rng = Math.random, timeZone }) {
    const S = () => store.state;
    const clock = () => ({ timeZone, startHour: S().settings.startHour });
    const today = () => calendar.dayKey(now(), clock());
    let cache = null;
    function cards() {
      const state = S(), last = state.events[state.events.length - 1];
      const key = state.epoch + "/" + state.events.length + "/" + (last ? last.id + last.hard : "") + JSON.stringify(state.settings.intervals);
      if (!cache || cache.key !== key || cache.state !== state) cache = { key, state, cards: scheduler.replay(state.events, { config: state.settings.intervals, lesionOf: registry.lesionOf }) };
      return cache.cards;
    }
    const mark = (kind, id) => S()[kind][registry.lesionOf(id)] || null;
    const statusOf = id => scheduler.status(cards().get(registry.lesionOf(id)), today(), mark("suspended", id));
    const token = () => now().toString(36) + "-" + Math.floor(rng() * 0xffffffff).toString(36);

    function log(kind, caseId, extra = {}, tokenValue = token()) {
      const at = now();
      return store.append(Object.assign({ id: ["engine", caseId, kind, tokenValue].join(":"), kind, caseId, source: "engine", at, day: calendar.dayKey(at, clock()) },
        S().historyBasis === "demo" ? { synthetic: true } : {}, extra));
    }
    /* The device date is earlier than the newest saved answer. */
    const clockBehind = () => { const newest = S().events.reduce((m, e) => calendar.max(m, e.day), null); return Boolean(newest) && newest > today(); };

    function doneToday() {
      const day = today(); let fresh = 0, reviews = 0;
      for (const r of analytics.classify(S().events, registry.lesionOf)) if (r.event.day === day) { if (r.type === "review") reviews += 1; else if (r.type !== "practice") fresh += 1; }
      return { fresh, reviews };
    }
    function overview() {
      const map = cards(), out = { due: [], overdue: [], fresh: [], missed: [], high: [], bookmarked: [], later: [], suspended: [], learning: 0, relearning: 0, repeated: [] };
      for (const id of registry.lesions) {
        const s = statusOf(id), card = map.get(id);
        if (mark("bookmarks", id)) out.bookmarked.push(id);
        if (mark("later", id)) out.later.push(id);
        if (s.state === "suspended") { out.suspended.push(id); continue; }
        if (s.timing === "due") out.due.push(id); else if (s.timing === "overdue") out.overdue.push(id); else if (s.state === "new") out.fresh.push(id);
        if (!card) continue;
        if (card.lastErrorDay && calendar.diffDays(card.lastErrorDay, today()) <= 14) out.missed.push(id);
        if (card.highConfidenceErrors > 0 && card.step < 2) out.high.push(id);
        if (card.repeatedError) out.repeated.push(id);
        if (s.state === "learning" || s.state === "relearning") out[s.state] += 1;
      }
      const done = doneToday(), set = S().settings;
      out.newLeft = Math.min(out.fresh.length, Math.max(0, set.newPerDay - done.fresh));
      out.reviewLeft = set.reviewsPerDay ? Math.max(0, set.reviewsPerDay - done.reviews) : null;
      out.done = done;
      return out;
    }
    function queue({ mode, size = 0, filter = {}, includeNew = true, only = null }) {
      const done = doneToday(), set = S().settings;
      let ids = registry.filter(filter);
      if (only) { const pick = new Set(only.map(registry.lesionOf)); ids = ids.filter(id => pick.has(id)); }
      return scheduler.buildQueue({
        ids, cards: cards(), today: today(), suspended: S().suspended, mode, rng, includeNew,
        limits: { size, newPerDay: set.newPerDay, reviewsPerDay: set.reviewsPerDay, newDoneToday: done.fresh, reviewsDoneToday: done.reviews }
      });
    }

    /* Topics that still go wrong, their missed cases first (sure but wrong before the rest), then other cases of these topics.
       About a third are cases of the diagnoses they were confused with, so that the topic alone does not give the answer away. */
    const weak = days => analytics.weakTopics({ events: S().events, registry, cards: cards(), today: today(), days });
    const patterns = days => analytics.errorPatterns({ events: S().events, registry, cards: cards(), today: today(), days });
    function weakQueue(size = S().settings.sessionSize) {
      const topics = weak().slice(0, 5), map = cards();
      if (!topics.length) return [];
      const usable = id => statusOf(id).state !== "suspended", groupsOf = keys => scheduler.shuffle(registry.lesions.filter(id => keys.includes(registry.cases.get(id).group) && usable(id)), rng);
      const rank = id => { const c = map.get(id); return !c ? 9 : c.step < 2 && c.highConfidenceErrors ? 0 : c.step < 2 && c.errors ? 1 : c.due <= today() ? 2 : c.errors ? 3 : 4; };
      const own = topics.map(g => g.key), other = [...new Set(topics.flatMap(g => g.picked))].filter(g => !own.includes(g));
      const main = groupsOf(own).sort((a, b) => rank(a) - rank(b)), contrast = groupsOf(other).sort((a, b) => rank(a) - rank(b)).slice(0, Math.floor(size / 3));
      return scheduler.shuffle(main.slice(0, size - contrast.length).concat(contrast), rng);
    }
    const startWeak = size => begin(weakQueue(size), { mode: "weak", targeted: true });
    /* The lesions behind one repeated error. */
    const startPattern = (ids, size = S().settings.sessionSize) => begin(scheduler.shuffle(ids.map(registry.lesionOf).filter(id => statusOf(id).state !== "suspended"), rng).slice(0, size), { mode: "pattern", targeted: true });

    function prepare(session) {
      const caseId = session.queue[session.index];
      session.item = { caseId, token: token(), startedAt: now(), options: registry.options(caseId, S().settings.assessment), first: null, pick: null, detail: null, level: S().settings.assessment, confidence: null, help: [], eventId: null };
    }
    function begin(ids, { mode = "quick", targeted = false } = {}) {
      const list = ids.filter(id => registry.cases.has(id));
      if (!list.length) return null;
      const session = { id: token(), mode, targeted, day: today(), queue: list, index: 0, retried: [], retryFrom: list.length, results: [], item: null };
      prepare(session); S().session = session; store.save();
      return session;
    }
    const start = opts => begin(queue(opts), { mode: opts.mode, targeted: registry.targeted(opts.filter) });
    /* A saved session continues only if its cases still exist. */
    function resume() {
      const s = S().session;
      if (!s) return null;
      if (!s.queue.every(id => registry.cases.has(id))) { S().session = null; store.save(); return null; }
      if (!s.item) prepare(s);
      // Saved by an earlier version: answers that are no longer offered for this case are replaced as long as nothing was submitted.
      if (!s.item.eventId && !(s.item.options.includes(registry.groupOfCase(s.item.caseId)) && s.item.options.every(o => registry.groups.includes(o) || registry.labelOfGroup(o)))) prepare(s);
      // The page may have closed between saving the answer and saving the session.
      const answered = ["engine", s.item.caseId, "attempt", s.item.token].join(":");
      if (!s.item.eventId && S().events.some(e => e.id === answered)) s.item.eventId = answered;
      return s;
    }
    const outcomeOf = (caseId, pick) => !pick || pick === "?" ? "insufficient" : pick === registry.groupOfCase(caseId) ? "correct" : "incorrect";
    const current = () => { const s = S().session; return s && s.item && !s.item.eventId ? s.item : null; };
    function integrityNow(caseId) {
      const s = S().session;
      return integrity.assess(caseId, S(), { source: "engine", targeted: Boolean(s && s.targeted), storageOk: store.storageOk }, registry.lesionOf);
    }
    function seen() { // The photograph was really displayed. This does not reveal a diagnosis.
      const item = current();
      if (!item) return;
      if (S().session.targeted) log("hint", item.caseId, {}, item.token);
      log("image", item.caseId, {}, item.token);
    }
    function choose(pick) {
      const item = current();
      if (!item || (pick !== "?" && !item.options.includes(pick))) return null;
      if (item.pick !== pick) item.detail = null; // the specific answers belong to the chosen group
      item.pick = pick;
      if (!item.first) {
        item.first = { outcome: outcomeOf(item.caseId, pick), pick: pick === "?" ? null : pick };
        log("impression", item.caseId, { first: item.first }, item.token);
      } else store.save();
      return item;
    }
    /* Advanced level: specific diagnoses inside the group that the learner chose. The list depends on that choice only,
       never on the right answer, so it gives nothing away. Groups without a supportable split return an empty list. */
    const detailChoices = item => item && item.level === "advanced" && item.first && item.pick && item.pick !== "?" ? levels.choices(item.pick) : [];
    function specify(id) {
      const item = current();
      if (!item || (id !== "?" && !detailChoices(item).includes(id))) return null;
      item.detail = item.detail === id ? null : id; store.save();
      return item;
    }
    /* Graded only if the group was right and the record names a diagnosis that the images can support. */
    function detailOf(item) {
      if (!item.detail) return {};
      const known = registry.cases.get(item.caseId).specific, right = item.pick === registry.groupOfCase(item.caseId) && known && known.entity;
      const outcome = !right ? "not_assessed" : item.detail === "?" ? "insufficient" : item.detail === right ? "correct" : "incorrect";
      return { detail: { outcome, pick: item.detail === "?" ? null : item.detail } };
    }
    function help(kind) {
      const item = current();
      if (!item || !item.first || item.help.includes(kind)) return;
      item.help.push(kind); store.save();
    }
    function rate(level) {
      const item = current();
      if (item) { item.confidence = item.confidence === level ? null : level; store.save(); }
    }
    function submit() {
      const session = S().session, item = current();
      if (!item || !item.first || !item.pick) return null;
      const check = integrityNow(item.caseId), retry = session.index >= session.retryFrom;
      const event = log("attempt", item.caseId, Object.assign({
        outcome: outcomeOf(item.caseId, item.pick), pick: item.pick === "?" ? null : item.pick, first: item.first,
        confidenceRaw: item.confidence ? { value: item.confidence, scale: "engine-3" } : null, blind: check.blind, reasons: check.reasons,
        limited: item.pick === "?" && Boolean(registry.cases.get(item.caseId).limited), help: model.HELP.filter(h => item.help.includes(h)), retry, seconds: Math.max(1, Math.round((now() - item.startedAt) / 1000))
      }, item.level === "advanced" ? { level: "advanced" } : {}, detailOf(item)), item.token);
      if (!event) return null;
      item.eventId = event.id;
      log("reveal", item.caseId, {}, item.token);
      const live = S().session || session;
      live.results.push({ caseId: item.caseId, outcome: event.outcome, eventId: event.id, retry });
      // A retry right after its explanation would only test short-term memory, so other cases must lie between.
      if (event.outcome === "incorrect" && S().settings.retryInSession && !live.retried.includes(item.caseId) && live.queue.length - live.index >= RETRY_GAP) {
        live.retried.push(item.caseId); live.queue.push(item.caseId);
      }
      store.save();
      return event;
    }
    /* The learner may mark a correct answer as hard after reading the explanation. */
    function hard(value) {
      const s = S().session, event = s && s.item && S().events.find(e => e.id === s.item.eventId);
      if (!event || event.outcome !== "correct") return;
      event.hard = Boolean(value); cache = null; store.save();
    }
    function next() {
      const s = S().session;
      if (!s || !s.item || !s.item.eventId) return null;
      s.index += 1;
      if (s.index >= s.queue.length) { const results = s.results; S().session = null; store.save(); return { finished: true, results }; }
      prepare(s); store.save();
      return { finished: false };
    }
    function stop() { const s = S().session; S().session = null; store.save(); return s ? s.results : []; }
    function toggle(kind, id, until) {
      const key = registry.lesionOf(id), box = S()[kind];
      if (box[key]) delete box[key]; else box[key] = Object.assign({ day: today() }, until ? { until } : {});
      store.save();
      return Boolean(box[key]);
    }
    /* Reading a case in the library or a list shows its diagnosis, so it counts as a reveal. */
    function reveal(caseId) {
      if (!S().events.some(e => e.kind === "reveal" && e.caseId === caseId)) log("reveal", caseId);
    }
    /* An answer given in Focus, Training or Blickdiagnosen, passed on by the adapter. The module's own result is kept;
       the blind flag can only be withdrawn here. The same answer is never stored twice. */
    function record(source, payload) {
      const built = adapter.convert(source, payload, { now: now(), timeZone, startHour: S().settings.startHour, groupOfCase: registry.groupOfCase, knownCase: id => registry.cases.has(id) });
      if (!built.ok) return built;
      const stored = [];
      for (const event of built.events) {
        if (event.kind === "attempt") {
          const check = integrity.assess(event.caseId, S(), { source, storageOk: store.storageOk }, registry.lesionOf);
          event.reasons = [...new Set([...event.reasons, ...check.reasons])]; event.blind = event.blind && !event.reasons.length;
        }
        const saved = store.append(event);
        if (saved) stored.push(saved);
      }
      return { ok: true, events: stored, duplicate: !stored.length };
    }
    function setBasis(basis) { if (model.BASES.includes(basis)) { S().historyBasis = basis; store.save(); } }
    const dashboard = days => analytics.dashboard({ events: S().events, registry, cards: cards(), statusOf, today: today(), days });
    const confidenceReport = (days, scope) => analytics.confidenceReport({ events: S().events, registry, today: today(), days, scope });
    const mistakes = () => analytics.mistakes({ events: S().events, registry, cards: cards() });
    const importContext = () => ({ now: now(), timeZone, startHour: S().settings.startHour, groupOfCase: registry.groupOfCase, knownCase: id => registry.cases.has(id) });
    function importText(text) {
      const parsed = transfer.read(text, importContext());
      return parsed.ok ? Object.assign(parsed, { preview: transfer.preview(S(), parsed) }) : parsed;
    }
    /* Only on the learner's explicit request, after the backup file was saved: begins a new, empty log.
       Every case that was ever met stays marked as met, so no later answer can count as a first one. The old log also stays as safety copy. */
    function startNewLog() {
      const old = S(), next = model.empty();
      for (const k of ["settings", "bookmarks", "later", "suspended"]) next[k] = JSON.parse(JSON.stringify(old[k]));
      next.prior = [...new Set([...old.prior, ...old.events.map(e => e.caseId)])]; next.historyBasis = old.historyBasis;
      return store.commit(next);
    }
    function applyImport(parsed, options, storeOptions) {
      const result = transfer.apply(S(), parsed, Object.assign({ lesionOf: registry.lesionOf }, options));
      return result.ok ? store.commit(result.state, storeOptions) : result;
    }
    return Object.freeze({
      store, registry, today, now, cards, statusOf, mark, overview, queue, weak, patterns, weakQueue, startWeak, startPattern, begin, start, resume, seen, choose, detailChoices, specify, record, help, rate, submit, hard, next, stop, toggle, reveal, setBasis,
      integrityNow, outcomeOf, clockBehind, dashboard, confidenceReport, mistakes, importText, applyImport, startNewLog,
      card: id => cards().get(registry.lesionOf(id)) || null,
      pace: () => analytics.secondsPerCase(S().events), exportText: () => transfer.exportText(S(), now())
    });
  }
  return Object.freeze({ RETRY_GAP, create });
});
