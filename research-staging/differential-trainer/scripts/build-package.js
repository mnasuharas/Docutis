#!/usr/bin/env node
/* Collects the module and only the images and fonts it needs in one folder that runs without a server.
   Usage: node scripts/build-package.js <empty target folder outside the repository> [--preview]
   --preview: the trainer alone at the top level, for a private hosted preview. */
"use strict";
const fs = require("fs"), path = require("path");
const here = path.resolve(__dirname, ".."), root = path.resolve(here, "../.."), target = path.resolve(process.argv[2] || ""), lean = process.argv.includes("--preview");
if (!process.argv[2] || target === root || target.startsWith(root + path.sep)) throw new Error("give a target folder outside the repository");
if (fs.existsSync(target) && fs.readdirSync(target).length) throw new Error("target folder is not empty");
require(path.join(here, "data/cases.js"));
const copy = (from, to) => { fs.mkdirSync(path.dirname(to), { recursive: true }); fs.copyFileSync(from, to); };
const assets = new Set(Object.values(globalThis.DDX_CASES).map(item => item.image.src));
for (const file of lean ? ["index.html", "styles.css"] : ["index.html", "review.html", "styles.css", "review.css"]) for (const [, asset] of fs.readFileSync(path.join(here, file), "utf8").matchAll(/\.\.\/\.\.\/(assets\/[^"')?#]+)/g)) assets.add(asset);
if (!lean) for (const asset of assets) copy(path.join(root, asset), path.join(target, asset));
const parts = ["index.html", "review.html", "styles.css", "review.css", "app.js", "engine.js", "adapter.js", "review.js", "review-core.js", "data", "i18n", "reports", "README.md"];
if (lean) {
  /* Few files: texts in one script, images as data URIs in four JSON files that load when they are needed. */
  const text = file => fs.readFileSync(path.join(here, file), "utf8"), mime = { ".jpg": "image/jpeg", ".png": "image/png", ".webp": "image/webp", ".svg": "image/svg+xml", ".woff2": "font/woff2" };
  const uri = asset => `data:${mime[path.extname(asset)]};base64,${fs.readFileSync(path.join(root, asset)).toString("base64")}`, inline = source => source.replace(/\.\.\/\.\.\/(assets\/[^"')?#]+)/g, (all, asset) => uri(asset));
  const write = (name, body) => { fs.mkdirSync(target, { recursive: true }); fs.writeFileSync(path.join(target, name), body); };
  const images = [...new Set(Object.values(globalThis.DDX_CASES).map(item => item.image.src))], packs = [0, 1, 2, 3].map(n => images.filter((src, i) => i % 4 === n));
  packs.forEach((list, n) => write(`images-${n}.json`, JSON.stringify(Object.fromEntries(list.map(src => [src, uri(src)])))));
  const scripts = [...text("index.html").matchAll(/<script src="((?:data|i18n)\/[^"]+)"><\/script>\n/g)];
  write("data.js", `${scripts.map(([, file]) => text(file)).join("\n")}\nwindow.DDX_IMAGE = (packs => { const loaded = {}; return async src => { const n = packs.findIndex(list => list.includes(src)); loaded[n] ||= fetch(\`images-\${n}.json\`).then(r => r.json()).catch(error => { delete loaded[n]; throw error; }); return (await loaded[n])[src]; }; })(${JSON.stringify(packs)});\n`);
  for (const file of ["engine.js", "adapter.js"]) write(file, text(file));
  write("styles.css", inline(text("styles.css")));
  write("app.js", text("app.js").replace('params.get("lang") : "en"', 'params.get("lang") : "tr"').replace("this.load(ASSET_ROOT + record.image.src);", "this.load(window.DDX_IMAGE(record.image.src).catch(() => window.DDX_IMAGE(record.image.src)).catch(() => \"data:,\"));"));
  let html = inline(text("index.html")); scripts.forEach(([tag], i) => { html = html.replace(tag, i ? "" : '<script src="data.js"></script>\n'); });
  write("index.html", html.replace(/<title>.*?<\/title>/, '<title>Ayırıcı Tanı Eğitmeni v0.2.1</title>\n<meta name="claude:search" content="Research prototype for comparing two similar skin lesions side by side in Turkish, German and English. The learner answers, then reads which documented findings help. Unreviewed draft for education.">'));
} else for (const part of parts) fs.cpSync(path.join(here, part), path.join(target, "research-staging/differential-trainer", part), { recursive: true });
const link = (file, text) => `<p><a href="research-staging/differential-trainer/${file}?lang=tr">${text}</a></p>`;
if (!lean) fs.writeFileSync(path.join(target, "BASLA.html"), `<!DOCTYPE html>
<html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex"><title>Ayırıcı Tanı Eğitmeni v0.2.1</title>
<style>:root{color-scheme:light dark}body{font:18px/1.55 system-ui,sans-serif;max-width:38rem;margin:12vh auto;padding:0 20px}a{display:inline-block;padding:12px 22px;border:1px solid;border-radius:99px;color:inherit;font-weight:650;text-decoration:none}</style></head>
<body><h1>Ayırıcı Tanı Eğitmeni v0.2.1</h1><p><strong>DRAFT — CLINICIAN REVIEW REQUIRED.</strong> Özel inceleme kopyası. Lütfen yayımlamayın.</p>${link("index.html", "Eğitmeni aç")}${link("review.html", "Klinik inceleme ekranını aç")}</body></html>
`);
console.log(`${assets.size} assets, target ${target}`);
