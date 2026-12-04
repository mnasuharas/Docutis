"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { retryStartup } = require("./support/chrome-start");
test("browser startup retries failed attempts and disposes their resources", async () => {
  const started = [], disposed = [];
  const result = await retryStartup(async attempt => ({
    attempt,
    async ready() { started.push(attempt); if (attempt < 3) throw new Error("transient launch failure"); },
    async dispose() { disposed.push(attempt); }
  }));
  assert.deepEqual(started, [1,2,3]);
  assert.deepEqual(disposed, [1,2]);
  assert.equal(result.attempt, 3);
});
test("exhausted Chrome starts fail closed with all attempt diagnostics", async () => {
  let disposed = 0;
  await assert.rejects(retryStartup(async () => ({ async ready() { throw new Error("missing Chrome binary"); }, async dispose() { disposed += 1; } })), /failed to start after 3 attempts[\s\S]*Attempt 1\/3[\s\S]*Attempt 2\/3[\s\S]*Attempt 3\/3/);
  assert.equal(disposed, 3);
});
test("rendered language tests cannot skip a failed startup and retain the German leak assertion", () => {
  for (const name of ["de-ui-chrome.test.js","en-tr-german-ui.test.js"]) {
    const source = fs.readFileSync(path.join(__dirname,name),"utf8");
    assert.match(source, /launchChrome\(bin, \{ attempts: 3 \}\)/);
    assert.doesNotMatch(source, /t\.skip\("headless Chrome could not start/);
    assert.match(source, /if \(process.env.CI\) assert.fail\("Chromium\/Chrome is required/);
  }
  const german = fs.readFileSync(path.join(__dirname,"de-ui-chrome.test.js"),"utf8");
  assert.match(german, /assert.deepEqual\(\[\.\.\.new Set\(leaks\)\], \[\]\)/);
});

test("German UI leak check rejects bare English Age and Sex labels", () => {
  const { DEMOGRAPHIC_LABEL } = require("./support/ui-language");
  for (const label of ["Age: 13", "Sex: Female", "Age: 13 years, per the source case text"]) assert.equal(DEMOGRAPHIC_LABEL.test(label), true);
  for (const label of ["Alter: 13 Jahre", "Geschlecht: weiblich"]) assert.equal(DEMOGRAPHIC_LABEL.test(label), false);
  const german = fs.readFileSync(path.join(__dirname,"de-ui-chrome.test.js"),"utf8");
  assert.match(german, /english.test\(value\) \|\| demographic.test\(value\)/);
});
