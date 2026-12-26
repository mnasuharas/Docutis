"use strict";

/**
 * Open-formula dermatology score arithmetic for scores.html.
 * Educational use only. Incomplete or out-of-range input throws.
 */
const Scores = (() => {
  const specs = {
    PASI: [...Array(4).fill([100, 4, 4, 4]).flat()],
    EASI: [[0, 1], ...Array(4).fill([100, ...Array(4).fill([0, 1, 1.5, 2, 2.5, 3])]).flat()],
    BSA: Array(4).fill(100),
    BSA9: Array(8).fill(100),
    SALT: [100, 100, 100, 100],
    IHS4: [999, 999, 999],
    FTU: [100, [0.4, 0.5], 10, 365],
    TDS: [2, 8, 6, 5],
    SCORTEN: [125, [0, 1], 300, 100, 100, 100, 100],
    UAS7: Array(14).fill(3),
    MRSS: Array(17).fill(3),
    MSWAT: [7, 2, 13, 8, 6, 5, 13, 5, 19, 14, 7, 1].flatMap(max => [max, max, max]),
    NRS: [10]
  };

  const BSA9_WEIGHTS = [9, 9, 9, 18, 18, 18, 18, 1];
  const MSWAT_MAX = [7, 2, 13, 8, 6, 5, 13, 5, 19, 14, 7, 1];

  const decimal = (id, i) =>
    id === "BSA" ||
    id === "BSA9" ||
    (id === "FTU" && i < 2) ||
    (id === "SCORTEN" && i >= 3) ||
    (id === "EASI" && i > 0 && (i - 1) % 5 !== 0) ||
    id === "MSWAT";

  const area = n => (n === 0 ? 0 : n < 10 ? 1 : n < 30 ? 2 : n < 50 ? 3 : n < 70 ? 4 : n < 90 ? 5 : 6);

  const weights = (id, child) =>
    id === "SALT" ? [40, 18, 18, 24] : id === "EASI" && child === 1 ? [20, 20, 30, 30] : [10, 20, 30, 40];

  function read(id, i, x) {
    if (x == null || (typeof x === "string" && !x.trim())) throw Error("missing");
    if (!["string", "number"].includes(typeof x) || !/^\d+(?:[.,]\d{1,2})?$/.test(String(x).trim())) throw Error("invalid");
    const n = Number(String(x).replace(",", "."));
    const s = specs[id][i];
    const min = (id === "TDS" && i >= 2) || (id === "FTU" && i >= 2) ? 1 : 0;
    if (n < min || (!decimal(id, i) && !Number.isInteger(n)) || (Array.isArray(s) ? !s.includes(n) : n > s)) throw Error("invalid");
    return n;
  }

  function bandUas7(score) {
    if (score === 0) return "free";
    if (score <= 6) return "controlled";
    if (score <= 15) return "mild";
    if (score <= 27) return "moderate";
    return "severe";
  }

  function bandMrss(score) {
    if (score === 0) return "none";
    if (score <= 14) return "mild";
    if (score <= 29) return "moderate";
    if (score <= 39) return "severe";
    return "endstage";
  }

  function bandNrs(score) {
    if (score === 0) return "none";
    if (score <= 3) return "mild";
    if (score <= 6) return "moderate";
    return "severe";
  }

  function calc(id, v, opt) {
    if (id === "BSA" && opt && opt.mode === "nines") id = "BSA9";
    if (!specs[id] || !Array.isArray(v) || v.length !== specs[id].length) throw Error("missing");
    const a = Array.from(v, (x, i) => read(id, i, x));
    const [x, y, z, w] = a;
    let terms = [];
    let band = "";
    let parts = [];
    let extra = {};

    if (id === "PASI" || id === "EASI") {
      const h = id === "EASI" ? 1 : 0;
      weights(id, x).forEach((q, i) => {
        const p = h + i * (4 + h);
        const b = area(a[p]);
        const t = a.slice(p + 1, p + 4 + h);
        const s = t.reduce((m, n) => m + n, 0);
        if (!b !== !s) throw Error("region" + i);
        terms.push([q / 100, b, s]);
        parts.push((q * b * s) / 100);
      });
    } else if (id === "SCORTEN") {
      parts = [x > 40, !!y, z > 120, w > 10, a[4] > 10, a[5] > 14, a[6] < 20].map(Number);
      terms = parts.map(n => [n]);
    } else if (id === "FTU") {
      terms = [a];
      parts = [x * y * z * w];
    } else if (id === "BSA9") {
      terms = a.map((n, i) => [BSA9_WEIGHTS[i], n / 100]);
      parts = terms.map(([q, p]) => q * p);
    } else if (id === "UAS7") {
      terms = [];
      parts = [];
      for (let d = 0; d < 7; d++) {
        const day = a[d * 2] + a[d * 2 + 1];
        terms.push([a[d * 2], a[d * 2 + 1]]);
        parts.push(day);
      }
    } else if (id === "MRSS" || id === "NRS") {
      terms = a.map(n => [n]);
      parts = a.slice();
    } else if (id === "MSWAT") {
      terms = [];
      parts = [];
      for (let r = 0; r < 12; r++) {
        const patch = a[r * 3];
        const plaque = a[r * 3 + 1];
        const tumor = a[r * 3 + 2];
        if (patch + plaque + tumor > MSWAT_MAX[r] + 1e-9) throw Error("region" + r);
        terms.push([patch, plaque, tumor]);
        parts.push(patch * 1 + plaque * 2 + tumor * 4);
      }
    } else {
      const factors = { IHS4: [1, 2, 4], BSA: [1, 1, 1, 1], TDS: [1.3, 0.1, 0.5, 0.5], SALT: [0.4, 0.18, 0.18, 0.24] }[id];
      terms = a.map((n, i) => [n, factors[i]]);
      parts = terms.map(([n, f]) => n * f);
    }

    const score = +parts.reduce((m, n) => m + n, 0).toFixed(6);
    if ((id === "BSA" || id === "BSA9") && score > 100) throw Error("total");
    if (id === "IHS4") band = score <= 3 ? "mild" : score <= 10 ? "moderate" : "severe";
    if (id === "UAS7") band = bandUas7(score);
    if (id === "MRSS") band = bandMrss(score);
    if (id === "NRS") band = bandNrs(score);
    if (id === "BSA" || id === "BSA9") extra.palms = score;
    if (id === "SALT") extra.quadrants = parts.slice();
    return { score, terms, parts, band, extra };
  }

  return { calc, read, specs, decimal, area, weights, BSA9_WEIGHTS, MSWAT_MAX };
})();

if (typeof module !== "undefined") module.exports = Scores;
if (typeof window !== "undefined") window.Scores = Scores;
