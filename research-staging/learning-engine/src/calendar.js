/* Local civil dates. All review dates are calendar days ("2026-12-26"), never timestamps,
   so a 23- or 25-hour day cannot move a review by a day. The time zone is injectable for tests. */
(function (root, factory) {
  "use strict";
  if (typeof module === "object" && module.exports) module.exports = factory();
  else (root.DLE = root.DLE || {}).calendar = factory();
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";
  const DAY = 86400000;
  const pad = n => String(n).padStart(2, "0");
  const formats = new Map();

  function civil(ms, timeZone) {
    if (!timeZone) {
      const d = new Date(ms);
      return { y: d.getFullYear(), m: d.getMonth() + 1, d: d.getDate(), h: d.getHours() };
    }
    if (!formats.has(timeZone)) formats.set(timeZone, new Intl.DateTimeFormat("en-US", {
      timeZone, hourCycle: "h23", year: "numeric", month: "numeric", day: "numeric", hour: "numeric"
    }));
    const part = Object.fromEntries(formats.get(timeZone).formatToParts(new Date(ms)).map(p => [p.type, Number(p.value)]));
    return { y: part.year, m: part.month, d: part.day, h: part.hour };
  }
  const toKey = utc => {
    const d = new Date(utc);
    return d.getUTCFullYear() + "-" + pad(d.getUTCMonth() + 1) + "-" + pad(d.getUTCDate());
  };
  function isDay(key) {
    if (typeof key !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(key)) return false;
    const utc = Date.parse(key + "T00:00:00Z");
    return Number.isFinite(utc) && toKey(utc) === key;
  }
  const serial = key => Math.round(Date.parse(key + "T00:00:00Z") / DAY);
  const addDays = (key, n) => toKey((serial(key) + n) * DAY);
  const diffDays = (from, to) => serial(to) - serial(from);
  /* startHour lets a late study session (for example 01:00 after a shift) still count as the previous day. */
  function dayKey(ms, options = {}) {
    const c = civil(ms, options.timeZone);
    const key = c.y + "-" + pad(c.m) + "-" + pad(c.d);
    return c.h < (options.startHour || 0) ? addDays(key, -1) : key;
  }
  const weekKey = key => addDays(key, -((serial(key) + 3) % 7)); // Monday of that week; 1970-01-01 was a Thursday.
  const max = (a, b) => !a ? b : !b ? a : a > b ? a : b;
  return Object.freeze({ DAY, dayKey, isDay, addDays, diffDays, weekKey, max });
});
