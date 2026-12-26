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
  /* One line, gaps where a week has too few answers. Dots carry a tooltip; the table below holds every number. */
  function line(points, { t, pct, title, head }) {
    const W = 640, H = 200, L = 44, R = 14, T = 14, B = 30, n = points.length;
    const x = i => n < 2 ? (L + W - R) / 2 : L + i * (W - L - R) / (n - 1), y = v => T + (1 - v) * (H - T - B);
    const drawn = points.map((p, i) => Object.assign({ i }, p)).filter(p => p.rate.n);
    const grid = [0, 0.5, 1].map(v => [svg("line", { x1: L, x2: W - R, y1: y(v), y2: y(v), class: "dle-grid" }), svg("text", { x: L - 8, y: y(v) + 4, "text-anchor": "end" }, pct(v))]);
    const every = Math.max(1, Math.ceil(n / 5));
    const labels = points.map((p, i) => i % every === 0 ? svg("text", { x: x(i), y: H - 8, "text-anchor": i === 0 && n > 1 ? "start" : "middle" }, p.short) : null);
    const path = drawn.map((p, k) => (k ? "L" : "M") + x(p.i).toFixed(1) + " " + y(p.rate.value).toFixed(1)).join("");
    const dots = drawn.map(p => svg("circle", { cx: x(p.i), cy: y(p.rate.value), r: 5, class: p.rate.n >= 5 ? "" : "is-few" }, svg("title", {}, p.label + ": " + p.rate.correct + "/" + p.rate.n)));
    return h("figure", { class: "dle-line" },
      svg("svg", { viewBox: "0 0 " + W + " " + H, role: "img", "aria-label": title }, grid, svg("path", { d: path, class: "dle-path" }), dots, labels),
      h("details", {}, h("summary", {}, t("as_table")), h("div", { class: "dle-scroll" }, h("table", {}, h("thead", {}, h("tr", {}, head.map(c => h("th", { scope: "col" }, c)))),
        h("tbody", {}, points.map(p => h("tr", {}, h("th", { scope: "row" }, p.label), h("td", {}, p.rate.n ? p.rate.correct + "/" + p.rate.n : "–"))))))));
  }
  return Object.freeze({ bars, line });
});
