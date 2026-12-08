"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const root = path.join(__dirname, "..");

// Commercial drug brand names that must not appear in public-facing clinical content (HWG § 10).
// Citation/source titles and Fachinformation URLs are intentionally excluded from this check.
const BRAND_RE = /\b(Efudix|Actikerall|Aldara|Zyclara|Klisyri|Solaraze|Solacutan|Ameluz|Metvix|Erivedge|Odomzo|Libtayo|Ecural|Elocom|Elocon|Dermoxin|Advantan|Dermatop|Fucidine|Protopic|Elidel|Soolantra|Skinoren|Scabioral|InfectoScab|Lamisil|Loceryl|Ciclopoli|Canesten|Daivobet|Enstilar|Enstillar|Terzolin|Epiduo|Dupixent|Humira|Cosentyx|Skyrizi|Roaccutan|Roaccutane|Tolak|Veregen|Aknemycin|octenisept|Axhidrox|InfectoPyoderm|Verrumal|Opzelura|Fastjekt|Quensyl|NYDA|InfectoPedicul|Tardocillin|Multilind)\b/i;

function loadWin(file, existing) {
  const ctx = existing || { window: {} };
  vm.runInNewContext(fs.readFileSync(path.join(root, file), "utf8"), ctx);
  return ctx;
}

test("Praxis treatment blocks use INN/Wirkstoff only in public clinical fields (sources exempt)", () => {
  const ctx = { window: {} };
  for (const f of ["praxis-treatments.js", "praxis-treatments-b1.js", "praxis-treatments-b2.js", "praxis-treatments-b3.js", "praxis-treatments-b4.js"]) {
    loadWin(f, ctx);
  }
  const hits = [];
  for (const [id, entry] of Object.entries(ctx.window.DOCUTIS_PRAXIS_TREATMENTS || {})) {
    for (const field of ["therapy", "escalate"]) {
      for (const lang of ["tr", "de", "en"]) {
        const m = (entry[field]?.[lang] || "").match(BRAND_RE);
        if (m) hits.push(`${id}.${field}.${lang}: ${m[0]}`);
      }
    }
    for (const rx of (entry.prescriptions || [])) {
      const pm = (rx.product || "").match(BRAND_RE);
      if (pm) hits.push(`${id}.rx.product: ${pm[0]}`);
      for (const field of ["substance", "use", "frequency", "duration", "maintenance", "cautions"]) {
        for (const lang of ["tr", "de", "en"]) {
          const m = (rx[field]?.[lang] || "").match(BRAND_RE);
          if (m) hits.push(`${id}.rx.${field}.${lang}: ${m[0]}`);
        }
      }
    }
  }
  assert.deepEqual(hits, []);
});

test("Praxis pilot, chapters, handouts, Nail Changes and Biopsy public copy contain no drug brand names", () => {
  const hits = [];
  for (const file of ["praxis-pilot-data.js", "praxis-chapters-de.js", "praxis-chapters-en.js", "praxis-handouts-de.js", "praxis-handouts-en.js", "nail-data.js", "biopsy-data.js"]) {
    const lines = fs.readFileSync(path.join(root, file), "utf8").split(/\r?\n/);
    lines.forEach((line, idx) => {
      if (/https?:\/\/|citation:|Fachinformation|EPAR|sourceUrl|url:/i.test(line)) return;
      const m = line.match(BRAND_RE);
      if (m) hits.push(`${file}:${idx + 1}: ${m[0]}`);
    });
  }
  assert.deepEqual(hits, []);
});

test("German and Turkish reference locale output values strip commercial drug brand names", () => {
  const hits = [];
  for (const file of ["german-reference-locale.js", "remainder-locale.js", "profile-locale.js"]) {
    const lines = fs.readFileSync(path.join(root, file), "utf8").split(/\r?\n/);
    lines.forEach((line, idx) => {
      const m = line.match(/^\s*"((?:[^"\\]|\\.)*)"\s*:\s*"((?:[^"\\]|\\.)*)"/);
      if (!m) return;
      const [, key, val] = m;
      if (/Fachinformation|EPAR|Product Information|Produktinformation/i.test(key)) return;
      const bm = val.match(BRAND_RE);
      if (bm) hits.push(`${file}:${idx + 1}: ${bm[0]}`);
    });
  }
  assert.deepEqual(hits, []);
});
