const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const vm = require("node:vm");
const root = path.join(__dirname, "..");
const context = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(root, "case-data.js"), "utf8"), context);
vm.runInNewContext(fs.readFileSync(path.join(root, "case-batches.js"), "utf8"), context);
vm.runInNewContext(fs.readFileSync(path.join(root, "how-to-think-data.js"), "utf8"), context);
const cases = new Set(context.window.DOCUTIS_CASES.cases.map(item => item.id));
const notes = context.window.DOCUTIS_HOW_TO_THINK;

test("bilingual how-to-think samples meet editorial limits and have valid case IDs", () => {
  assert.deepEqual(new Set(Object.keys(notes)), cases);
  for (const [id, note] of Object.entries(notes)) {
    assert.ok(cases.has(id), `unknown case ${id}`);
    assert.equal(note.status, "educational draft; clinician review required");
    for (const lang of ["en", "tr"]) {
      assert.equal(typeof note[lang], "string", `${id} missing ${lang}`);
      const count = note[lang].trim().split(/\s+/u).length;
      assert.ok(count >= 80 && count <= 150, `${id} ${lang}: ${count} words`);
      // Editorial guard for common German UI and clinical terms; full language review remains human.
      assert.doesNotMatch(note[lang], /\b(?:Nachsorge|Befund|Verdacht|Hautkrebs|Leitlinie|Überweisung|Arzt|Ärztin|Entfernung|Abklärung|Kontrolle|Muttermal|Gewebeprobe)\b/iu, `${id} ${lang} contains German`);
    }
  }
});

test("notes are shown only in the post-reveal review step", () => {
  const app = fs.readFileSync(path.join(root, "case-app.js"), "utf8");
  assert.match(app, /script\.src = "how-to-think-data\.js/);
  assert.match(app, /function renderReview[\s\S]*?if \(!diagnosisRevealed\)[\s\S]*?return;[\s\S]*?renderThought\(parent, caseItem\)/);
  assert.match(app, /if \(diagnosisRevealed\) \{\s*const result = element\("section", undefined, "case-quick-explanation case-diagnosis-panel"\)[\s\S]*?renderThought\(result, caseItem\)/);
  assert.match(app, /element\("details"/);
  assert.doesNotMatch(app, /script\.onload = \(\) => renderDetail/);
});
