// Optional, dependency-free packaging for offline review outside the production tree.
const fs = require("node:fs"),
  path = require("node:path"),
  vm = require("node:vm");
const out = process.argv[2];
if (!out) throw new Error("Supply a new output directory outside the project.");
fs.mkdirSync(out, { recursive: true });
const read = (name) => fs.readFileSync(path.join(__dirname, name), "utf8");
const window = {};
vm.runInNewContext(read("snapshot.js"), { window });
const embed = (src, mime) =>
  "data:" + mime + ";base64," + fs.readFileSync(path.join(__dirname, "../..", src)).toString("base64");
const embedded = {};
for (const c of window.phaseData.cases)
  for (const i of c.images) embedded[i.src] = embed(i.src, "image/jpeg");
for (const src of ["assets/brand/academy.svg", "assets/brand/academy-pro.svg"])
  embedded[src] = embed(src, "image/svg+xml");
const inline = (js) => "<script>" + js.replace(/<\/script/gi, "<\\/script") + "</script>";
const css = read("components.css").replace(
  "../../assets/fonts/instrument-serif-latin.woff2",
  embed("assets/fonts/instrument-serif-latin.woff2", "font/woff2"),
);
const shell = read("index.html")
  .replace("../../assets/brand/icon-32.png", embed("assets/brand/icon-32.png", "image/png"))
  .replace(/<link rel="stylesheet"[^>]*>/, "<style>" + css + "</style>")
  .replace(/<script defer[^>]+><\/script>/g, "")
  .replace(
    "</body>",
    () =>
      inline("window.embedded=" + JSON.stringify(embedded)) +
      ["snapshot.js", "words.js", "viewer.js", "prototype.js"].map((f) => inline(read(f))).join("\n") +
      "</body>",
  );
const credits = "<!--\n" + read("../../LICENSE") + "\n" + read("../../assets/fonts/OFL.txt") + "\n-->";
for (const name of ["Focus", "Atlas"]) {
  const html = shell
    .replace('data-start="focus"', 'data-start="' + name.toLowerCase() + '"')
    .replace("· Focus", "· " + name);
  fs.writeFileSync(path.join(out, "Docutis-" + name + ".html"), html + credits, { flag: "wx" });
}
