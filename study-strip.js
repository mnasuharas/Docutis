/* Home-page strip for the In Situ Hunter daily review: due count and streak, read straight from localStorage.
   Deliberately tiny and independent of the quiz scripts, which stay unloaded until the quiz opens. */
(function (root, factory) {
  "use strict";
  const api = factory();
  if (typeof module === "object" && module && module.exports) module.exports = api;
  if (root) { root.DOCUTIS_STUDY_STRIP = api; api.mount(root); }
})(typeof window !== "undefined" ? window : null, function () {
  "use strict";

  const DAY_KEY = /^\d{4}-\d{2}-\d{2}$/;
  const pad = value => String(value).padStart(2, "0");
  const dayKey = ms => { const d = new Date(ms); return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()); };
  const shift = (ms, days) => { const d = new Date(ms); return new Date(d.getFullYear(), d.getMonth(), d.getDate() + days, 12).getTime(); };
  const parse = text => { try { return text ? JSON.parse(text) : null; } catch (error) { return null; } };

  // Same rules as insitu-study.js (a test keeps the two in step): days with an answer or a marked study day; yesterday keeps a streak alive.
  function summarize(insituText, studyText, now) {
    const insitu = parse(insituText), record = parse(studyText);
    const days = new Set();
    let due = 0, started = false;
    if (insitu && typeof insitu === "object") {
      if (insitu.items && typeof insitu.items === "object") for (const item of Object.values(insitu.items)) { started = true; if (item && typeof item.due === "number" && item.due <= now) due += 1; }
      if (Array.isArray(insitu.log)) for (const entry of insitu.log) if (entry && typeof entry.at === "number" && Number.isFinite(entry.at)) days.add(dayKey(entry.at));
    }
    let done = false;
    if (record && typeof record === "object" && record.version === 1) {
      if (Array.isArray(record.days)) for (const key of record.days) if (typeof key === "string" && DAY_KEY.test(key)) days.add(key);
      done = Boolean(record.daily && record.daily.done === true && record.daily.date === dayKey(now));
    }
    let cursor = days.has(dayKey(now)) ? now : shift(now, -1), streak = 0;
    while (days.has(dayKey(cursor))) { streak += 1; cursor = shift(cursor, -1); }
    return { due, streak, done, started };
  }

  function languageCode(flag) {
    if (flag === true || flag === "tr") return "tr";
    if (flag === "de") return "de";
    return "en";
  }

  function text(summary, flag) {
    const language = languageCode(flag);
    if (language === "de") {
      if (!summary.started && !summary.streak) return "Tägliche Wiederholung: Starte mit einer kurzen Sitzung aus 12 Bildern";
      const parts = ["Tägliche Wiederholung"];
      if (summary.done) parts.push("die heutige Wiederholung ist erledigt");
      else if (summary.due > 0) parts.push(summary.due + (summary.due === 1 ? " Bild ist fällig" : " Bilder sind fällig"));
      else parts.push("heute wartet eine kurze Wiederholung auf dich");
      if (summary.streak) parts.push("Serie " + summary.streak + (summary.streak === 1 ? " Tag" : " Tage"));
      return parts.join(" · ");
    }
    const turkish = language === "tr";
    const days = summary.streak + (turkish ? " gün" : summary.streak === 1 ? " day" : " days");
    if (!summary.started && !summary.streak) return turkish ? "Günlük Tekrar: 12 görüntülük kısa bir oturumla başla" : "Daily Review: start with a short 12-image session";
    const parts = [turkish ? "Günlük Tekrar" : "Daily Review"];
    if (summary.done) parts.push(turkish ? "bugünkü tekrar tamamlandı" : "today's review is done");
    else if (summary.due > 0) parts.push(turkish ? summary.due + " görüntünün zamanı geldi" : summary.due + (summary.due === 1 ? " image is" : " images are") + " due");
    else parts.push(turkish ? "bugün için kısa bir tekrar seni bekliyor" : "a short review is waiting for you today");
    if (summary.streak) parts.push((turkish ? "Seri " : "Streak ") + days);
    return parts.join(" · ");
  }

  function mount(win) {
    const doc = win.document;
    const host = doc && doc.getElementById && doc.getElementById("studyStrip");
    if (!host) return;
    const read = key => { try { return win.localStorage.getItem(key); } catch (error) { return null; } };
    const paint = () => {
      const language = doc.documentElement.lang;
      host.textContent = text(summarize(read("docutis-insitu-v1"), read("docutis-study-v1"), Date.now()), language === "tr" ? true : language === "de" ? "de" : false);
      host.hidden = false;
    };
    const open = (link, part) => link.addEventListener("click", event => {
      if (event.button > 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      try {
        const url = new URL(win.location.href); url.searchParams.delete("condition"); url.searchParams.delete("nachsorge"); url.searchParams.set("insitu", part);
        url.hash = "inSituModule";
        win.history.pushState(win.history.state, "", url.pathname + url.search + url.hash);
        win.dispatchEvent(new win.Event("hashchange"));
        return;
      } catch (error) { /* The link still opens In Situ Hunter. */ }
      if (win.location.hash === "#inSituModule") win.dispatchEvent(new win.Event("hashchange")); else win.location.hash = "#inSituModule";
    });
    open(host, "daily");
    if (doc.querySelectorAll) doc.querySelectorAll("[data-study-view]").forEach(link => {
      if (link !== host) open(link, link.getAttribute("data-study-view"));
    });
    paint();
    const language = doc.getElementById("docutisLanguage");
    if (language) language.addEventListener("change", paint);
    // The locale listener is installed at DOMContentLoaded; ours can run before it.
    // Observe the actual language change as well so a first switch never leaves English behind.
    if (win.MutationObserver) new win.MutationObserver(paint).observe(doc.documentElement, { attributes: true, attributeFilter: ["lang"] });
    win.addEventListener("storage", paint);
    win.addEventListener("focus", paint);
    win.addEventListener("pageshow", paint);
    win.addEventListener("hashchange", paint);
  }

  return Object.freeze({ summarize, text, mount });
});
