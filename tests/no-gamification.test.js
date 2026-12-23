"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const study = require("../insitu-study");
const strip = require("../study-strip");
const root = path.join(__dirname, "..");

test("learner UI must not expose consecutive-day rewards, XP or earned badges", () => {
  // Clinical radial streaks and xeroderma pigmentosum (XP) in case/source data
  // are medical vocabulary, not rewards. Review-status and hint labels remain.
  const forbidden = /\bStreak\b|\bSeri:\s*(?:\d|")|Übungsserie|\bSerie \d+|\bXP\s*[:+]|experience points|earned (?:a )?badge|badge unlocked|reward badge/i;
  for (const name of fs.readdirSync(root).filter(name => /(?:-app|-ui|study-strip)\.js$/.test(name))) {
    assert.doesNotMatch(fs.readFileSync(path.join(root, name), "utf8"), forbidden, name);
  }
  for (const lang of ["en", "tr", "de"]) for (const done of [true, false]) {
    assert.doesNotMatch(strip.text({ due: 3, started: true, done, streak: 99, xp: 999, badges: ["reward"] }, lang), forbidden);
  }
});

test("locale dictionaries, HTML, and user-facing docs must not expose streak, XP, or earned-badge wording", () => {
  const docForbidden = /(?:\b(?:daily|study|learning|practice|day)\s+streak\b|\bstreak\s+(?:counter|continues|alive|days?|reward|bonus)\b|\b(?:due\s+count\s+and|keeps?\s+(?:a|the))\s+streak\b|,\s*streak\s+and\b|\bStreak\s*[:·•]|\*\*Streak\.\*\*|\bStreak\s+\d+|\bSeri:\s*(?:\d|")|\bSeri\s+\d+\s+gün|\b(?:günlük|çalışma)\s+seri(?:si)?\b|Übungsserie|Lernserie|Tages-?serie|\bSerie\s+\d+\s+Tag|\bXP\s*[:+\d]|\b\d+\s*XP\b|experience points|deneyim puan[ıi]|Erfahrungspunkte|earned (?:a )?badge|badge unlocked|reward badge|rozet kazan|Abzeichen (?:verdient|freigeschaltet))/i;
  for (const sample of ["Streak: 3 days", "Seri: 2 gün", "Seri 4 gün", "Übungsserie: 4 Tage", "Serie 2 Tage", "100 XP", "XP: 50", "earned a badge", "badge unlocked"]) {
    assert.match(sample, docForbidden, `guard must catch: ${sample}`);
  }
  for (const clinical of ["Thin dark streak toward the free edge", "White Lines (Shiny White Streaks)", "xeroderma pigmentosum (XP)", "General Hint badge"]) {
    assert.doesNotMatch(clinical, docForbidden, `guard must allow clinical/non-reward text: ${clinical}`);
  }
  const files = fs.readdirSync(root).filter(name => /(?:^locale(?:-core)?|-locale)\.js$|\.html$|\.md$/.test(name) && name !== "CHANGELOG.md");
  for (const required of ["german-locale.js", "german-case-locale.js", "training-locale.js", "index.html", "praxis.html", "INSITU_HUNTER.md", "README.md"]) {
    assert.ok(files.includes(required), `${required} must be scanned`);
  }
  for (const name of files) {
    assert.doesNotMatch(fs.readFileSync(path.join(root, name), "utf8"), docForbidden, name);
  }
});

test("legacy activity days and reward fields are discarded without losing study preferences or daily completion", () => {
  const raw = { version: 1, days: ["2026-12-01"], streak: 10, xp: 100, badges: ["reward"], prefs: { dailySize: 15 }, daily: { date: "2026-12-01", size: 15, done: true, correct: 7, total: 15 } };
  const clean = study.sanitizeStudy(raw);
  for (const key of ["days", "streak", "xp", "badges"]) assert.equal(Object.hasOwn(clean, key), false, key);
  assert.equal(clean.prefs.dailySize, 15);
  assert.equal(clean.daily.correct, 7);
  assert.equal(clean.daily.done, true);
});
