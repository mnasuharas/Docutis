#!/usr/bin/env node
'use strict';
/* Docutis image licence validator. Node standard library only.
   node license-validator.js --root <repo> --registry <central-registry.json> [--policy policy.json]
        [--mode advisory|strict] [--changed-since <git ref> | --files a,b] [--baseline accepted.json]
        [--json report.json] [--write-baseline accepted.json] [--today YYYY-MM-DD]
   advisory: always exit 0. strict: exit 1 when an error is not in the baseline. Bad input: exit 2. */
const fs = require('fs'), path = require('path'), crypto = require('crypto'), { execFileSync } = require('child_process');

const blank = v => v === undefined || v === null || String(v).trim() === '' || /^["'\s-]+$/.test(String(v));
const canonical = l => {
  const s = String(l || '').trim().replace(/\s+/g, ' ');
  if (/^(CC[- ]?0|CC[- ]ZERO)\b/i.test(s)) return 'CC0 1.0';
  if (/^public domain/i.test(s)) return 'Public domain';
  const m = s.match(/^CC[- ]BY((?:-(?:NC|SA|ND))*)(?:[ -]+(\d\.\d))?/i);
  return m ? `CC BY${m[1].toUpperCase()}${m[2] ? ' ' + m[2] : ''}` : s;
};

function walk(root, dir, exts, out = []) {
  const abs = path.join(root, dir);
  if (!fs.existsSync(abs)) return out;
  for (const e of fs.readdirSync(abs, { withFileTypes: true })) {
    const rel = dir ? `${dir}/${e.name}` : e.name;
    if (e.isDirectory()) walk(root, rel, exts, out);
    else if (exts.has(e.name.split('.').pop().toLowerCase())) out.push(rel);
  }
  return out;
}

function references(root, policy, ignored) {
  const refs = new Map(), pats = policy.reference_files.map(p => new RegExp(p));
  const re = new RegExp(`(?:${policy.asset_roots.join('|')})/[^"'\`()<>\\\\\\n?#]+?\\.(?:${policy.asset_extensions.join('|')})(?![a-z0-9])`, 'gi');
  const visit = dir => {
    for (const e of fs.readdirSync(path.join(root, dir), { withFileTypes: true })) {
      const rel = dir ? `${dir}/${e.name}` : e.name;
      if (ignored(rel + (e.isDirectory() ? '/' : ''))) continue;
      if (e.isDirectory()) visit(rel);
      else if (pats.some(p => p.test(rel))) {
        const text = fs.readFileSync(path.join(root, rel), 'utf8');
        for (const m of text.matchAll(re)) {
        if (/\$\{|\*/.test(m[0])) continue;
        // part of an external address such as https://host/assets/x.jpg
        if (/(?:https?:)?\/\/[^\s"'`()<>]*$/.test(text.slice(Math.max(0, m.index - 300), m.index))) continue;
        if (!refs.has(m[0])) refs.set(m[0], new Set());
        refs.get(m[0]).add(rel);
        }
      }
    }
  };
  visit('');
  return refs;
}

function validate({ root, registry, policy, today = new Date().toISOString().slice(0, 10), only = null }) {
  if (!registry || !Array.isArray(registry.records)) throw new Error('Registry must contain a "records" list.');
  const findings = [], seen = new Map(), byHash = new Map();
  const ignoreRe = policy.ignore_paths.map(p => new RegExp(p)), ignored = p => ignoreRe.some(r => r.test(p));
  const inScope = p => !only || only.has(p);
  const add = (code, p, message) => { if (inScope(p)) findings.push({ code, severity: policy.severity[code] || 'error', path: p, message }); };
  const files = policy.asset_roots.flatMap(r => walk(root, r, new Set(policy.asset_extensions))).filter(p => !ignored(p));
  const onDisk = new Set(files), refs = references(root, policy, ignored);

  for (const r of registry.records) {
    const p = r.path || r.url || '(record without path)';
    if (seen.has(p)) { add('DUPLICATE_RECORD', p, 'The path is registered more than once.'); continue; }
    seen.set(p, r);
    if (r.kind === 'link-only') { add('LINK_ONLY', p, 'Link-only reference: nothing is copied, so image licence checks do not apply.'); continue; }
    if (!onDisk.has(p)) add('FILE_MISSING', p, 'Registered, but the file does not exist.');
    else {
      const hash = crypto.createHash('sha256').update(fs.readFileSync(path.join(root, p))).digest('hex');
      if (r.sha256 && r.sha256 !== hash) add('HASH_MISMATCH', p, 'The file changed after it was registered. Check the source and licence again.');
      if (!byHash.has(hash)) byHash.set(hash, []);
      byHash.get(hash).push(p);
      if (!refs.has(p) && !r.unreferenced_ok) add('ORPHAN_ASSET', p, 'No page or script names this file literally.');
    }
    const lic = canonical(r.license), all = policy.accepted_licenses.concat(policy.legacy_licenses);
    if (blank(r.license)) add('MISSING_LICENSE', p, r.license_note ? `No usable licence: ${r.license_note}` : 'No licence is recorded.');
    else if (/^CC BY.*-NC/.test(lic)) add('NC_LICENSE', p, `${lic} forbids commercial use.`);
    else if (/^CC BY.*-ND/.test(lic)) add('ND_LICENSE', p, `${lic} forbids sharing cropped or changed images.`);
    else if (/^CC BY/.test(lic) && !/\d\.\d$/.test(lic)) add('UNVERSIONED_CC', p, `"${r.license}" has no version. Ask the source; do not guess one.`);
    else if (!all.includes(lic)) add('UNKNOWN_LICENSE', p, `"${r.license}" is not in the policy.`);
    else if (policy.legacy_licenses.includes(lic)) add('LEGACY_LICENSE', p, `${lic} is valid but not accepted for new images.`);
    if (/-NC/.test(lic) && /-ND/.test(lic)) add('ND_LICENSE', p, `${lic} forbids sharing cropped or changed images.`);
    const pat = policy.license_url_patterns[lic];
    if (pat && !new RegExp(pat).test(r.license_url || '')) add('LICENSE_URL_MISMATCH', p, `Licence link "${r.license_url || 'none'}" does not belong to ${lic}.`);
    if (new RegExp(policy.needs_attribution).test(lic) && blank(r.attribution)) add('MISSING_ATTRIBUTION', p, 'This licence requires a credit.');
    if (lic !== 'Project-owned' && !/^https?:\/\//.test(r.source_url || '')) add('MISSING_SOURCE_URL', p, 'No source link.');
    const others = [...new Set((r.other_license_records || []).map(canonical))].filter(x => x && x !== lic);
    if (others.length) add('CONFLICTING_RECORDS', p, `Other records say: ${others.join(', ')}.`);
    if (r.parent && !seen.has(r.parent) && !registry.records.some(x => x.path === r.parent)) add('BAD_PARENT', p, `Parent ${r.parent} is not registered.`);
    if (r.parent === p) add('BAD_PARENT', p, 'An image cannot be its own parent.');
    if (new RegExp(policy.needs_attribution).test(lic) && blank(r.modification)) add('MISSING_MODIFICATION', p, 'State the changes, or "none".');
    if (/^CC BY-SA/.test(lic) && !/^none$/i.test(r.modification || '') && blank(r.sharealike_statement)) add('MISSING_SHAREALIKE_STATEMENT', p, 'An adapted BY-SA image needs its own BY-SA notice.');
    if (lic !== 'Project-owned' && !policy.documented_consent.includes(r.consent_evidence)) add('MISSING_PRIVACY_EVIDENCE', p, `Consent evidence: ${r.consent_evidence || 'none recorded'}.`);
    if (!policy.image_level_verification.includes(r.verification?.level)) add('NOT_VERIFIED_AT_IMAGE_LEVEL', p, `Verified only at level: ${r.verification?.level || 'none'}.`);
    if (r.permission_expires && r.permission_expires < today) add('EXPIRED_PERMISSION', p, `Permission ended on ${r.permission_expires}.`);
  }
  for (const f of files) if (!seen.has(f)) add('NOT_IN_INVENTORY', f, 'The file is in the repository but has no record.');
  for (const [p, from] of refs) if (!onDisk.has(p) && !ignored(p)) add('BROKEN_REFERENCE', p, `Named in ${[...from].slice(0, 3).join(', ')}, but the file does not exist.`);
  for (const group of byHash.values()) if (group.length > 1) {
    const sig = p => { const r = seen.get(p); return [canonical(r.license), r.source_url || ''].join(' | '); };
    if (new Set(group.map(sig)).size > 1) for (const p of group) add('DUPLICATE_RIGHTS_MISMATCH', p, `Identical file with different licence or source: ${group.filter(q => q !== p).join(', ')}.`);
  }
  findings.sort((a, b) => a.path.localeCompare(b.path) || a.code.localeCompare(b.code));
  const count = k => findings.reduce((m, f) => (m[f[k]] = (m[f[k]] || 0) + 1, m), {});
  return { scanned: { files: files.length, records: registry.records.length, scope: only ? [...only] : 'full' }, by_severity: count('severity'), by_code: count('code'), findings };
}

function applyBaseline(report, baseline) {
  const known = new Set((baseline?.accepted || []).map(x => `${x.code}|${x.path}`));
  report.new_errors = report.findings.filter(f => f.severity === 'error' && !known.has(`${f.code}|${f.path}`));
  report.accepted_errors = report.findings.filter(f => f.severity === 'error').length - report.new_errors.length;
  return report;
}

function summary(r, mode) {
  const L = [`Docutis image licence check (${mode}, ${r.scanned.scope === 'full' ? 'full scan' : r.scanned.scope.length + ' changed files'})`, `Files: ${r.scanned.files}   Records: ${r.scanned.records}`,
    `Errors: ${r.by_severity.error || 0} (${r.accepted_errors} already known, ${r.new_errors.length} new)   Warnings: ${r.by_severity.warning || 0}   Notes: ${r.by_severity.info || 0}`];
  for (const [c, n] of Object.entries(r.by_code).sort((a, b) => b[1] - a[1])) L.push(`  ${String(n).padStart(5)}  ${c}`);
  for (const f of r.new_errors.slice(0, 40)) L.push(`NEW ${f.code}  ${f.path}\n    ${f.message}`);
  if (r.new_errors.length > 40) L.push(`... and ${r.new_errors.length - 40} more; see the JSON report.`);
  return L.join('\n');
}

function main(argv) {
  const a = {}; for (let i = 0; i < argv.length; i += 2) { if (!/^--/.test(argv[i]) || argv[i + 1] === undefined) throw new Error(`Cannot read option "${argv[i]}".`); a[argv[i].slice(2)] = argv[i + 1]; }
  const read = f => JSON.parse(fs.readFileSync(f, 'utf8')), mode = a.mode || 'advisory', root = path.resolve(a.root || '.');
  if (!['advisory', 'strict'].includes(mode)) throw new Error('--mode must be advisory or strict.');
  if (!a.registry) throw new Error('--registry is required.');
  let only = null;
  if (a.files) only = new Set(a.files.split(',').filter(Boolean));
  if (a['changed-since']) only = new Set(execFileSync('git', ['-C', root, 'diff', '--name-only', '-z', a['changed-since'], '--'], { encoding: 'utf8' }).split('\0').concat(execFileSync('git', ['-C', root, 'ls-files', '--others', '--exclude-standard', '-z'], { encoding: 'utf8' }).split('\0')).filter(Boolean));
  const registry = read(a.registry), report = validate({ root, registry, policy: read(a.policy || path.join(__dirname, 'policy.json')), today: a.today, only });
  applyBaseline(report, a.baseline ? read(a.baseline) : null); report.mode = mode;
  if (a['write-baseline']) fs.writeFileSync(a['write-baseline'], JSON.stringify({ note: 'Known errors accepted temporarily. Remove a line when it is fixed.', accepted: report.findings.filter(f => f.severity === 'error').map(({ code, path }) => ({ code, path })) }, null, 1));
  if (a.json) fs.writeFileSync(a.json, JSON.stringify(report, null, 1));
  console.log(summary(report, mode));
  return mode === 'strict' && report.new_errors.length ? 1 : 0;
}

module.exports = { validate, applyBaseline, canonical, summary };
if (require.main === module) { try { process.exitCode = main(process.argv.slice(2)); } catch (e) { console.error(`Licence check could not run: ${e.message}`); process.exitCode = 2; } }
