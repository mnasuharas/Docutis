/* Small charts from plain HTML and SVG. Every value is also written as text; colour never carries meaning alone. */
(function (root, factory) {
  "use strict";
  (root.DLE = root.DLE || {}).charts = factory(root.DLE.dom);
})(typeof window !== "undefined" ? window : globalThis, function (dom) {
  "use strict";
  const { h, svg } = dom;
  /* rows: [{ label, lang, rate, onClick }]; t: translate; pct: percentage text */
  function bars(rows, { t, pct }) {
    return h("ul", { class: "dle-bars" }, rows.map(({ label, rate, note }) => {
      const width = rate.n ? Math.round(rate.value * 100) : 0;
      return h("li", { class: "dle-bar" + (rate.enough ? "" : " is-few") },
        h("span", { class: "dle-bar-label" }, label),
        h("span", { class: "dle-bar-track", "aria-hidden": "true" }, rate.n ? h("span", { class: "dle-bar-fill", style: "width:" + Math.max(width, 1) + "%" }) : null),
        h("span", { class: "dle-bar-value" }, rate.enough ? h("strong", {}, pct(rate.value)) : h("em", {}, t("few_s")), " ", h("span", {}, rate.correct + "/" + rate.n)),
        note ? h("small", { class: "dle-bar-note" }, note) : null);
    }));
  }
  /* Two panels over the same time spans: share of correct answers as two lines, and the number of answers as columns.
     One scale per panel. The numbers of a span appear as text on hover, tap or focus; the table holds all of them. */
  const SERIES = ["first", "review"];
  function trend(points, { t, pct }) {
    const small = typeof innerWidth === "number" && innerWidth < 600, W = small ? 340 : 720, H = small ? 190 : 230, V = small ? 84 : 96, L = 46, R = 12, T = 12, B = 26, n = points.length, step = (W - L - R) / n;
    const x = i => L + step * (i + 0.5), y = v => T + (1 - v) * (H - T - B), many = Math.max(1, ...points.map(p => p.first.n + p.first.insufficient + p.review.n + p.review.insufficient));
    const every = Math.max(1, Math.ceil(n / (small ? 4 : 7))), all = r => r.n + r.insufficient;
    const ticks = height => points.map((p, i) => i % every === 0 ? svg("text", { x: x(i), y: height - 7, "text-anchor": "middle" }, p.short) : null);
    const lines = SERIES.map(key => {
      const drawn = points.map((p, i) => ({ i, r: p[key] })).filter(p => p.r.n);
      const at = p => x(p.i).toFixed(1) + " " + y(p.r.value).toFixed(1); // a line next to a small sample is only a faint hint
      return [drawn.slice(1).map((p, k) => svg("path", { d: "M" + at(drawn[k]) + "L" + at(p), class: "dle-path is-" + key + (p.r.n >= 5 && drawn[k].r.n >= 5 ? "" : " is-few") })),
        drawn.map(p => key === "first" ? svg("circle", { cx: x(p.i), cy: y(p.r.value), r: 4.5, class: "is-first" + (p.r.n >= 5 ? "" : " is-few") }) : svg("rect", { x: x(p.i) - 4.2, y: y(p.r.value) - 4.2, width: 8.4, height: 8.4, class: "is-review" + (p.r.n >= 5 ? "" : " is-few") }))];
    });
    const base = V - B, high = v => v / many * (base - 8), wide = Math.min(24, step * 0.62);
    const columns = points.map((p, i) => { const a = high(all(p.first)), b = high(all(p.review)), gap = a && b ? 2 : 0; return [a ? svg("rect", { x: x(i) - wide / 2, y: base - a, width: wide, height: a, class: "dle-col is-first" }) : null, b ? svg("rect", { x: x(i) - wide / 2, y: base - a - gap - b, width: wide, height: b, class: "dle-col is-review" }) : null]; });
    const words = r => r.n ? (r.n >= 5 ? pct(r.value) + " (" + r.correct + "/" + r.n + ")" : r.correct + "/" + r.n) + (r.insufficient ? ", " + t("plus_ins", { n: r.insufficient }) : "") : r.insufficient ? t("plus_ins", { n: r.insufficient }) : t("t_none");
    const say = p => p.label + ": " + t("acc_first") + " " + words(p.first) + " · " + t("acc_review") + " " + words(p.review);
    const tip = h("p", { class: "dle-tip", role: "status" }, t("trend_tap")), marks = [];
    const show = i => { tip.textContent = say(points[i]); marks.forEach(m => { m.setAttribute("x", L + step * i); m.classList.add("is-on"); }); };
    const areas = height => { const mark = svg("rect", { x: L, y: T, width: step, height: height - T - B, class: "dle-mark" }); marks.push(mark); return [mark, points.map((p, i) => svg("rect", { x: L + step * i, y: 0, width: step, height, class: "dle-hit", onpointerenter: () => show(i), onclick: () => show(i) }))]; };
    const markA = areas(H), markB = areas(V);
    const legend = h("ul", { class: "dle-legend" }, SERIES.map(key => h("li", {}, svg("svg", { viewBox: "0 0 26 12", width: 26, height: 12, "aria-hidden": "true" }, svg("path", { d: "M0 6H26", class: "dle-path is-" + key }), key === "first" ? svg("circle", { cx: 13, cy: 6, r: 4.5, class: "is-first" }) : svg("rect", { x: 8.8, y: 1.8, width: 8.4, height: 8.4, class: "is-review" })), t("acc_" + key))));
    return h("figure", { class: "dle-trend" }, legend,
      svg("svg", { viewBox: "0 0 " + W + " " + H, role: "img", "aria-label": t("trend") }, [0, 0.5, 1].map(v => [svg("line", { x1: L, x2: W - R, y1: y(v), y2: y(v), class: "dle-grid" }), svg("text", { x: L - 7, y: y(v) + 4, "text-anchor": "end" }, pct(v))]), markA[0], lines, ticks(H), markA[1]),
      h("p", { class: "dle-hint" }, t("volume")),
      svg("svg", { viewBox: "0 0 " + W + " " + V, role: "img", "aria-label": t("volume") }, svg("line", { x1: L, x2: W - R, y1: base, y2: base, class: "dle-grid" }), svg("text", { x: L - 7, y: 14, "text-anchor": "end" }, many), svg("text", { x: L - 7, y: base + 1, "text-anchor": "end" }, 0), markB[0], columns, ticks(V), markB[1]),
      tip,
      h("details", {}, h("summary", {}, t("as_table")), h("div", { class: "dle-scroll" }, h("table", {}, h("thead", {}, h("tr", {}, [t("period"), t("acc_first"), t("acc_review")].map(c => h("th", { scope: "col" }, c)))),
        h("tbody", {}, points.map(p => h("tr", {}, h("th", { scope: "row" }, p.label), SERIES.map(key => h("td", {}, words(p[key]))))))))));
  }
  return Object.freeze({ bars, trend });
});
