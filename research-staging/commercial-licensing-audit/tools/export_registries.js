// Loads the production registries read-only and writes one JSON list of image records.
// Usage: node export_registries.js <repo root> <out.json>
const fs = require('fs'), vm = require('vm'), path = require('path');
const [root, out] = process.argv.slice(2);
const c = { console, setTimeout, clearTimeout, URL, structuredClone };
c.window = c.self = c.globalThis = c;
c.document = { documentElement: { lang: 'en' }, addEventListener() {}, querySelector: () => null, getElementById: () => null, currentScript: null };
c.localStorage = { getItem: () => null, setItem() {}, removeItem() {} };
vm.createContext(c);
const order = ['case-data.js', 'case-batches.js', 'media-data.js', 'mimic-data.js', 'early-clue-data.js', 'contrast-lab-media.js', 'contrast-lab-data.js', 'contrast-pink-data.js', 'pink-media.js', 'pink-case-data.js',
  'insitu-images.js', 'insitu-clue-media.js', 'subtle-clue-data.js', 'pattern-context-data.js', 'source-study-data.js', 'nail-data.js', 'hair-data.js', 'hairnail-case-data.js', 'biopsy-data.js', 'acquisition-ledger.js'];
const rows = [], failed = [], seen = new Set(Object.keys(c));
const INHERIT = ['license', 'licenseUrl', 'sourceUrl', 'creator'];
const walk = (v, at, file, d = 0, up = {}) => {
  if (!v || typeof v !== 'object' || d > 12) return;
  const s = v.src || v.file || v.asset;
  if (typeof s === 'string' && s.startsWith('assets/')) rows.push({ registry: file, at, record: v.license ? v : { ...up, ...v } });
  const next = { ...up };
  if (typeof v.license === 'string') for (const k of INHERIT) if (typeof v[k] === 'string') next[k] = v[k];
  if (!next.sourceUrl && v.doi) next.sourceUrl = 'https://doi.org/' + v.doi;
  for (const k of Object.keys(v)) walk(v[k], at + '/' + k, file, d + 1, next);
};
for (const f of order) {
  const p = path.join(root, f);
  if (!fs.existsSync(p)) continue;
  try { vm.runInContext(fs.readFileSync(p, 'utf8'), c, { filename: f }); } catch (e) { failed.push([f, String(e).slice(0, 120)]); }
  for (const k of Object.keys(c)) if (!seen.has(k)) { seen.add(k); walk(c[k], k, f); }
}
// case-batches.js replaces the case list with the full set, so read it once more after loading
const known = new Set(rows.filter(r => r.registry !== 'acquisition-ledger.js').map(r => r.record.src || r.record.file || r.record.asset));
const before = rows.length; walk(c.DOCUTIS_CASES, 'DOCUTIS_CASES', 'case-data.js');
for (let i = rows.length - 1; i >= before; i--) if (known.has(rows[i].record.src)) rows.splice(i, 1);
const cases = (c.DOCUTIS_CASES?.cases || []).map(x => ({ id: x.id, diseaseId: x.diseaseId, images: (x.images || []).map(i => i.src) }));
fs.writeFileSync(out, JSON.stringify({ rows, cases, failed }));
console.log(`${rows.length} image records, ${cases.length} cases, load problems: ${failed.length ? JSON.stringify(failed) : 'none'}`);
