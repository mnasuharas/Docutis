/* Tiny DOM helper. Text is always set as text, never as HTML. */
(function (root) {
  "use strict";
  const put = (node, kids) => { for (const kid of kids.flat(9)) if (kid !== null && kid !== undefined && kid !== false) node.append(kid instanceof Node ? kid : String(kid)); return node; };
  function make(node, attrs, kids) {
    for (const [key, value] of Object.entries(attrs || {})) {
      if (value === null || value === undefined || value === false) continue;
      if (key.startsWith("on")) node.addEventListener(key.slice(2), value);
      else if (key === "value" || key === "checked" || key === "disabled") node[key] = value;
      else node.setAttribute(key, value === true ? "" : value);
    }
    return put(node, kids);
  }
  const h = (tag, attrs, ...kids) => make(document.createElement(tag), attrs, kids);
  const svg = (tag, attrs, ...kids) => make(document.createElementNS("http://www.w3.org/2000/svg", tag), attrs, kids);
  const PATHS = {
    today: "M5 5H19V20H5ZM5 10H19M9 3V7M15 3V7", mistakes: "M12 4L21 20H3ZM12 10V14M12 17V17.2", progress: "M4 20H20M7 20V13M12 20V8M17 20V4", confidence: "M4 17A8 8 0 0 1 20 17M12 17L16 10",
    settings: "M4 7H13M17 7H20M15 5V9M4 17H7M11 17H20M9 15V19", check: "M5 13L10 18L19 7", x: "M6 6L18 18M18 6L6 18", info: "M12 11V17M12 7V7.2M12 3A9 9 0 1 0 12 21A9 9 0 1 0 12 3Z", arrow: "M5 12H19M13 6L19 12L13 18", zoom: "M10 4A6 6 0 1 0 10 16A6 6 0 1 0 10 4ZM15 15L20 20", theme: "M12 3A9 9 0 1 0 12 21ZM12 3A9 9 0 0 1 12 21"
  };
  const icon = name => svg("svg", { viewBox: "0 0 24 24", class: "dle-icon", "aria-hidden": "true", focusable: "false" }, svg("path", { d: PATHS[name] }));
  (root.DLE = root.DLE || {}).dom = Object.freeze({ h, svg, icon });
})(window);
