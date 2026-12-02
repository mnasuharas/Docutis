const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const vm = require("node:vm");
const root = path.join(__dirname, "..");
const context = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(root, "case-data.js"), "utf8"), context);
vm.runInNewContext(fs.readFileSync(path.join(root, "how-to-think-data.js"), "utf8"), context);
const cases = new Set(context.window.DOCUTIS_CASES.cases.map(item => item.id));
const notes = context.window.DOCUTIS_HOW_TO_THINK;

test("bilingual how-to-think samples meet editorial limits and have valid case IDs", () => {
  assert.equal(Object.keys(notes).length, 13);
  const batch = ["case-acral-melanoma-plantar", "case-ak-field-hand", "case-b20261130-01", "case-b20261130-04", "case-b20261130-05", "case-b20261202-01", "case-b20261202-02", "case-b20261202-03", "case-b20261202-04", "case-b20261202-05"];
  for (const id of batch) assert.ok(notes[id], `missing batch note ${id}`);
  for (const [id, note] of Object.entries(notes)) {
    assert.ok(cases.has(id), `unknown case ${id}`);
    assert.equal(note.status, "educational draft; clinician review required");
    for (const lang of ["en", "tr"]) {
      assert.equal(typeof note[lang], "string", `${id} missing ${lang}`);
      const count = note[lang].trim().split(/\s+/u).length;
      assert.ok(count >= 80 && count <= 150, `${id} ${lang}: ${count} words`);
      // Editorial guard for common German UI and clinical terms; full language review remains human.
      assert.match(note[lang], lang === "tr" ? /Akılda kalsın: [^.!?]+[.!?]$/u : /Remember: [^.!?]+[.!?]$/u, `${id} ${lang} missing pearl`);
      assert.doesNotMatch(note[lang], /\b(?:Nachsorge|Befund|Verdacht|Hautkrebs|Leitlinie|Überweisung|Arzt|Ärztin|Entfernung|Abklärung|Kontrolle|Muttermal|Gewebeprobe)\b/iu, `${id} ${lang} contains German`);
    }
  }
});

test("notes are shown only in the post-reveal review step", () => {
  const app = fs.readFileSync(path.join(root, "case-app.js"), "utf8");
  assert.match(app, /script\.src = "how-to-think-data\.js/);
  assert.match(app, /if \(!diagnosisRevealed\)[\s\S]*?return;[\s\S]*?DOCUTIS_HOW_TO_THINK\[caseItem\.id\]/);
  assert.match(app, /element\("details"/);
  assert.doesNotMatch(app, /script\.onload = \(\) => renderDetail/);
});
