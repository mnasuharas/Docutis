// Offline only. No imports from the application, writes, network or record logging.
import { readFileSync, readdirSync, lstatSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import assert from 'node:assert/strict';

const summary = JSON.parse(readFileSync(new URL('./screening.json', import.meta.url)));
const hex = (x, length) => typeof x === 'string' && x.length === length && /^[a-f0-9]+$/.test(x);
const positive = x => Number.isSafeInteger(x) && x > 0;
const ok = (condition, reason) => { if (!condition) throw new Error(reason); };
const distinct = xs => new Set(xs).size === xs.length;

export function distance(a, b) {
  ok(hex(a, 16) && hex(b, 16), 'Invalid pHash');
  let bits = BigInt('0x' + a) ^ BigInt('0x' + b), count = 0;
  while (bits) { bits &= bits - 1n; count++; }
  return count;
}

export function checkRecord(r, index) {
  const id = String(index + 1).padStart(3, '0');
  ok(r.id === id && r.photo.path === 'photos/' + id + '.png', 'Noncanonical path or ID');
  ok(r.clinicalReview === null && r.reviewStatus === 'clinician review required' &&
     r.publicationAllowed === false && r.patientIdentifiable === false, 'Check hold flags');
  ok(r.rights.license === 'CC BY 4.0' &&
     r.rights.licenseUrl === 'https://creativecommons.org/licenses/by/4.0/', 'Unexpected licence');
  ok(r.rights.consentEvidence && r.rights.figureExceptions && r.adultEvidence &&
     r.publication.authors.length && r.methods.length && r.evidenceTR && r.clueTR, 'Missing evidence');
  ok(/^10\.\d+\//.test(r.publication.doi) && /^PMC\d+$/.test(r.publication.pmcid) &&
     r.publication.sourceUrl === 'https://doi.org/' + r.publication.doi, 'Source mismatch');
  ok(['de','tr','en'].every(k => r.diagnosis[k]?.trim() && r.morphology[k]?.trim()), 'Incomplete locale');
  const [x,y,w,h] = r.photo.cropXYWH;
  ok(r.photo.cropXYWH.length === 4 && [x,y].every(v => Number.isSafeInteger(v) && v >= 0) &&
     w === r.photo.width && h === r.photo.height &&
     x+w <= r.original.width && y+h <= r.original.height, 'Invalid crop');
  for (const f of [r.original, r.photo]) {
    ok(positive(f.width) && positive(f.height) && hex(f.sha256, 64) && hex(f.pHash, 16), 'Invalid fingerprint');
  }
}

export function verify(dir) {
  const read = name => {
    const path = join(dir, name);
    ok(lstatSync(path).isFile(), 'Expected regular file');
    return readFileSync(path);
  };
  ok(lstatSync(join(dir,'photos')).isDirectory(), 'Expected photos directory');
  const m = JSON.parse(read('manifest.json'));
  for (const key of Object.keys(summary)) assert.deepEqual(m[key], summary[key]);
  const rows = m.records;
  ok(rows.length === summary.count && readdirSync(join(dir, 'photos')).length === rows.length, 'Inventory mismatch');
  rows.forEach(checkRecord);
  for (const values of [rows.map(r=>r.publication.doi.toLowerCase()), rows.map(r=>r.publication.pmcid),
    rows.map(r=>r.patientGroup), rows.map(r=>r.photo.sha256), rows.map(r=>r.original.sha256)]) {
    ok(distinct(values), 'Repeated record');
  }
  for (const [group, count] of Object.entries(summary.categories))
    ok(rows.filter(r=>r.category===group).length === count, 'Category mismatch');
  for (const r of rows) {
    ok(r.comparison ? rows.some(s=>s.id===r.comparison && s!==r) : r.externalComparator, 'Missing comparison');
    const data = read(r.photo.path);
    ok(data.length === r.photo.bytes && createHash('sha256').update(data).digest('hex') === r.photo.sha256, 'File mismatch');
    ok(data.subarray(0,8).toString('hex') === '89504e470d0a1a0a' && data.readUInt32BE(16) === r.photo.width &&
       data.readUInt32BE(20) === r.photo.height, 'Unexpected PNG dimensions');
    for (const f of [r.original,r.photo]) {
      const near = Math.min(...rows.filter(s=>s!==r).flatMap(s=>[s.original,s.photo].map(g=>distance(f.pHash,g.pHash))));
      ok(near === f.nearestOtherCaseDistance && near > summary.distanceTrigger &&
         f.nearestMainDistance > summary.distanceTrigger, 'Recheck similarity');
    }
  }
  return rows.length;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  if (process.argv.length !== 3) throw new Error('Provide the extracted private directory');
  try {
    console.log(verify(resolve(process.argv[2])) + ' files verified locally. Publication remains blocked.');
  } catch {
    console.error('Verification failed. Inspect the private package locally.');
    process.exitCode = 1;
  }
}
