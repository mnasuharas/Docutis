'use strict';
const test = require('node:test'), assert = require('node:assert/strict'), fs = require('fs'), os = require('os'), path = require('path');
const { spawnSync } = require('child_process');
const { validate, applyBaseline, canonical } = require('./license-validator.js');
const root = path.join(__dirname, 'fixtures/repo'), registryFile = path.join(__dirname, 'fixtures/registry.json');
const policy = JSON.parse(fs.readFileSync(path.join(__dirname, 'policy.json'))), registry = JSON.parse(fs.readFileSync(registryFile));
const run = extra => validate({ root, registry, policy: { ...policy, ignore_paths: [] }, today: '2026-12-26', ...extra });
const codes = (r, p) => r.findings.filter(f => f.path === p).map(f => f.code).sort();
const cli = (...a) => spawnSync(process.execPath, [path.join(__dirname, 'license-validator.js'), '--root', root, '--registry', registryFile, ...a], { encoding: 'utf8' });

const report = run();
for (const r of registry.records) test(`${path.basename(r.path)} gives exactly: ${(r.expect || ['nothing']).join(', ')}`, () => assert.deepEqual(codes(report, r.path), (r.expect || []).slice().sort()));
test('a file without a record is reported', () => assert.deepEqual(codes(report, 'assets/media/bad-unregistered.png'), ['NOT_IN_INVENTORY']));
test('an address on another server is not treated as a local file', () => assert.ok(!report.findings.some(f => f.path.includes('remote.png'))));
test('every error code in the policy is covered by a fixture', () => {
  const missing = Object.keys(policy.severity).filter(c => c !== 'DUPLICATE_RECORD' && !report.by_code[c]);
  assert.deepEqual(missing, []);
});
test('a path registered twice is reported', () => {
  const r = run({ registry: { records: [registry.records[0], registry.records[0]] } });
  assert.ok(codes(r, registry.records[0].path).includes('DUPLICATE_RECORD'));
});
test('incremental scan reports only the named files', () => {
  const p = 'assets/media/bad-nc.png', r = run({ only: new Set([p]) });
  assert.deepEqual([...new Set(r.findings.map(f => f.path))], [p]);
});
test('licence names are normalised without inventing a version', () => {
  assert.equal(canonical('CC-BY'), 'CC BY'); assert.equal(canonical('cc-by-sa-3.0'), 'CC BY-SA 3.0'); assert.equal(canonical('CC-0'), 'CC0 1.0'); assert.equal(canonical('CC BY (original article notice)'), 'CC BY');
});
test('baseline hides known errors but not new ones', () => {
  const all = run(), errors = all.findings.filter(f => f.severity === 'error');
  applyBaseline(all, { accepted: errors.slice(1) });
  assert.deepEqual(all.new_errors, [errors[0]]);
});
test('advisory mode exits 0, strict mode exits 1, bad input exits 2', () => {
  assert.equal(cli().status, 0); assert.equal(cli('--mode', 'strict').status, 1); assert.equal(cli('--mode', 'maybe').status, 2);
  assert.equal(spawnSync(process.execPath, [path.join(__dirname, 'license-validator.js')]).status, 2);
});
test('strict mode passes once the known errors are in the baseline, and JSON is written', () => {
  const d = fs.mkdtempSync(path.join(os.tmpdir(), 'lic-')), b = path.join(d, 'b.json'), j = path.join(d, 'r.json');
  assert.equal(cli('--write-baseline', b).status, 0);
  assert.equal(cli('--mode', 'strict', '--baseline', b, '--json', j).status, 0);
  assert.equal(JSON.parse(fs.readFileSync(j)).new_errors.length, 0);
  fs.rmSync(d, { recursive: true });
});
