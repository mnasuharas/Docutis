/* Builds preview/therapiekompetenz.html: one self-contained file, no network access needed.
   Usage: node therapy-education/scripts/build-preview.mjs [--check] */
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join, posix } from "node:path";
import { fileURLToPath } from "node:url";
import { content } from "../content/index.mjs";
const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const read = p => readFileSync(join(root, p), "utf8");
/* minimal bundler for this folder's own modules: named imports and exports only */
const seen = [];
function bundle(path) {
  if (seen.some(m => m.path === path)) return; let src = read(path); const names = [];
  src = src.replace(/^import \{([^}]+)\} from "([^"]+)";?$/gm, (_, list, from) => { const p = posix.join(posix.dirname(path), from); bundle(p); return `const {${list.replace(/ as /g, ": ")}} = __m[${JSON.stringify(p)}];`; });
  src = src.replace(/^export (const|function) (\w+)/gm, (_, k, n) => { names.push(n); return `${k} ${n}`; });
  if (/^(import|export) /m.test(src)) throw new Error(`unsupported module syntax in ${path}`);
  seen.push({ path, code: `__m[${JSON.stringify(path)}] = (() => {\n${src}\nreturn { ${names.join(", ")} };\n})();` });
}
bundle("engine/api.mjs"); bundle("ui/app.mjs");
const font = readFileSync(join(root, "../assets/fonts/instrument-serif-latin.woff2")).toString("base64");
const css = read("ui/styles.css").replace(/url\("[^"]+woff2"\)/, `url("data:font/woff2;base64,${font}")`);
const json = JSON.stringify(content).replace(/</g, "\\u003c").replace(/\u2028|\u2029/g, " ");
const out = `<!DOCTYPE html>
<html lang="de">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="robots" content="noindex, nofollow">
<meta name="claude:search" content="Docutis Therapiekompetenz: dermatologische Therapie lernen, Wirkstoffprofile, Failure Lab, Entscheidungsübungen">
<title>Docutis Therapiekompetenz</title>
<style>
${css}</style>
</head>
<body>
<div id="app"></div>
<script>
"use strict";
{
const __m = {};
const content = ${json};
${seen.map(m => m.code).join("\n")}
__m["ui/app.mjs"].mount(__m["engine/api.mjs"].createApi(content), document);
}
</script>
</body>
</html>
`;
const target = join(root, "preview/therapiekompetenz.html");
if (process.argv.includes("--check")) { if (readFileSync(target, "utf8") !== out) { console.error("preview is out of date, run build-preview.mjs"); process.exit(1); } console.log("preview is up to date"); }
else { writeFileSync(target, out); console.log(`preview written, ${Math.round(out.length / 1024)} KB`); }
