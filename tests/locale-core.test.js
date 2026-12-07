"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const root = path.join(__dirname, "..");
const EARLY = ["clinical-locale.js", "differential-locale.js", "profile-locale.js", "remainder-locale.js", "coding-locale.js"];

function context() {
  return {
    window: {},
    document: { title: "Docutis | Dermatology Reference Toolkit", documentElement: {}, body: {}, getElementById() { return null; }, readyState: "loading", addEventListener() {} },
    localStorage: { getItem() { return null; }, setItem() {} },
    MutationObserver: function () { this.observe = function () {}; }
  };
}
function run(ctx, names) {
  vm.createContext(ctx);
  names.forEach(name => vm.runInContext(fs.readFileSync(path.join(root, name), "utf8"), ctx, { filename: name }));
  return ctx.window;
}
const entries = map => Object.entries(map || {});

test("every locale-core entry is copied unchanged from the full Turkish drafts", () => {
  const core = run(context(), ["locale-core.js"]);
  const full = run(context(), ["training-locale.js", "case-prose-locale.js"]);
  assert.ok(entries(core.DOCUTIS_TRAINING_LOCALE).length > 100);
  for (const [key, value] of entries(core.DOCUTIS_TRAINING_LOCALE)) assert.equal(full.DOCUTIS_TRAINING_LOCALE[key], value, key);
  for (const [key, value] of entries(core.DOCUTIS_CASE_PROSE_LOCALE)) assert.equal(full.DOCUTIS_CASE_PROSE_LOCALE[key], value, key);
  assert.ok(fs.statSync(path.join(root, "locale-core.js")).size < 40 * 1024, "the core file must stay small");
});

test("core plus the lazily extended drafts translate exactly like loading everything up front", () => {
  const eager = run(context(), [...EARLY, "training-locale.js", "case-prose-locale.js", "locale.js"]);
  const ctx = context();
  const lazy = run(ctx, [...EARLY, "locale-core.js", "locale.js"]);
  // Before the full files arrive the home-screen strings already work.
  // Entries that locale.js overrides later keep their later value, exactly as before.
  const coreOnly = entries(lazy.DOCUTIS_TRAINING_LOCALE);
  coreOnly.forEach(([key]) => assert.equal(lazy.DOCUTIS_LOCALE.translate(key), eager.DOCUTIS_LOCALE.translate(key), key));
  assert.ok(coreOnly.some(([key, value]) => lazy.DOCUTIS_LOCALE.translate(key) === value));
  run(ctx, ["training-locale.js"]);
  lazy.DOCUTIS_LOCALE.extend(lazy.DOCUTIS_TRAINING_LOCALE);
  run(ctx, ["case-prose-locale.js"]);
  lazy.DOCUTIS_LOCALE.extend(lazy.DOCUTIS_CASE_PROSE_LOCALE);
  const early = {};
  EARLY.forEach(name => Object.assign(early, eager[name.replace(/-locale\.js$/, "").toUpperCase().replace(/^/, "DOCUTIS_") + "_LOCALE"] || {}));
  const keys = new Set([...Object.keys(early), ...Object.keys(eager.DOCUTIS_TRAINING_LOCALE), ...Object.keys(eager.DOCUTIS_CASE_PROSE_LOCALE)]);
  assert.ok(keys.size > 3000);
  for (const key of keys) {
    assert.equal(lazy.DOCUTIS_LOCALE.translate(key), eager.DOCUTIS_LOCALE.translate(key), key);
    assert.equal(lazy.DOCUTIS_LOCALE.chipSource(key), eager.DOCUTIS_LOCALE.chipSource(key), key);
  }

  // Also verify moving all five reference dictionaries behind #localeScripts matches eager loading key-for-key.
  const trCtx = context();
  const deferred = run(trCtx, ["locale-core.js", "locale.js"]);
  run(trCtx, [...EARLY, "training-locale.js", "case-prose-locale.js"]);
  for (const g of ["DOCUTIS_CODING_LOCALE", "DOCUTIS_REMAINDER_LOCALE", "DOCUTIS_PROFILE_LOCALE", "DOCUTIS_DIFFERENTIAL_LOCALE", "DOCUTIS_CLINICAL_LOCALE", "DOCUTIS_TRAINING_LOCALE", "DOCUTIS_CASE_PROSE_LOCALE"]) {
    deferred.DOCUTIS_LOCALE.extend(deferred[g]);
  }
  for (const key of keys) {
    assert.equal(deferred.DOCUTIS_LOCALE.translate(key), eager.DOCUTIS_LOCALE.translate(key), key);
    assert.equal(deferred.DOCUTIS_LOCALE.chipSource(key), eager.DOCUTIS_LOCALE.chipSource(key), key);
  }
});

test("index.html loads only the small core eagerly and keeps the full drafts behind the loader", () => {
  const page = fs.readFileSync(path.join(root, "index.html"), "utf8");
  const template = page.match(/<template id="localeScripts">([\s\S]+?)<\/template>/);
  assert.ok(template);
  const lazy = [...template[1].matchAll(/src="([^"]+)"/g)].map(match => match[1].split("?")[0]);
  assert.deepEqual(lazy, [...EARLY, "training-locale.js", "case-prose-locale.js"]);
  const eager = page.replace(/<template[\s\S]+?<\/template>/g, "");
  assert.doesNotMatch(eager, /src="(?:clinical|differential|profile|remainder|coding|training|case-prose)-locale\.js/);
  const order = ["locale-core.js", "heading-case.js", "locale.js", "case-loader.js"].map(name => eager.indexOf('src="' + name));
  assert.ok(order.every(index => index > 0));
  assert.deepEqual([...order].sort((a, b) => a - b), order);
  assert.ok(page.indexOf('id="localeScripts"') < page.indexOf('src="case-loader.js'));
});
