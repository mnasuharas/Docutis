"""Checks the research records. Run: python3 acquisition/vergleich-common-cc/verify.py [path to the private package]"""
import hashlib, json, pathlib, re, sys
R = pathlib.Path(__file__).resolve().parent; REPO = R.parents[1]; bad = []
def need(ok, *msg): ok or bad.append(msg)
load = lambda n: json.loads((R / n).read_text())
M, P, S, I = load('manifest.json')['items'], load('pairs.json')['pairs'], load('statistics.json'), load('integration-records.json')['records']
reg = (REPO / 'image-registry.json').read_text().lower(); ids = [i['id'] for i in M]
NOT_ENOUGH = re.compile(r'obtained or waived|waived by|verbal(?! informed consent for publication)|ethics approval', re.I)
for i in M:
    n, s, c = i['id'], i['source'], i['crop']
    need(i['licence']['url'] == 'https://creativecommons.org/licenses/by/4.0/', n, 'licence')
    need(re.search('image|photo|picture|figure', i['consentEvidence'], re.I) and re.search('consent|permission', i['consentEvidence'], re.I) and not NOT_ENOUGH.search(i['consentEvidence']), n, 'consent', i['consentEvidence'][:90])
    need(re.fullmatch(r'PMC\d+', s['pmcid']) and s['doi'].startswith('10.') and s['figure'] and s['authors'] and s['year'] and s['title'], n, 'source')
    need(re.fullmatch('[0-9a-f]{64}', s['sha256']) and re.fullmatch('[0-9a-f]{64}', c['sha256']), n, 'hash')
    need(s['doi'].lower() not in reg and s['pmcid'].lower() not in reg and c['sha256'] not in reg, n, 'already in the registry')
    need(min(c['width'], c['height']) >= 300 and c['box'][2] - c['box'][0] == c['width'] and c['box'][3] - c['box'][1] == c['height'] and not c['scaled'] and not c['colourChanged'], n, 'crop')
    need(all(i['visibleMorphology'][k] and i['diagnosis'][k] for k in ('de', 'tr', 'en')), n, 'language')
    need(i['reviewStatus'] == {'copyright': 'evidence-checked', 'privacy': 'pending', 'clinical': 'pending'}, n, 'review status')
for name, v in (('id', ids), ('crop', [i['crop']['sha256'] for i in M])): need(len(set(v)) == len(v), 'duplicate', name)
for p in P: need(p['a'] in ids and p['b'] in ids and p['a'] != p['b'] and all(p['note'].values()), 'pair', p['a'], p['b'])
need(len({frozenset((p['a'], p['b'])) for p in P}) == len(P), 'duplicate pair')
need([r['candidateId'] for r in I] == ids and all(r['privacyReviewStatus'] == 'pending' and r['permittedUses'] == [] and r['path'] is None for r in I), 'integration records')
need(S['accepted']['photographs'] == len(M) and S['accepted']['patients'] == len({i['patientKey'] for i in M}), 'statistics')
need(not [f for f in R.rglob('*') if f.suffix.lower() in ('.jpg', '.jpeg', '.png', '.webp', '.gif', '.pdf', '.zip')], 'photographs must not be in the repository')
if len(sys.argv) > 1:
    for i in M: need(hashlib.sha256((pathlib.Path(sys.argv[1]) / 'photos' / f"{i['id']}.jpg").read_bytes()).hexdigest() == i['crop']['sha256'], i['id'], 'file differs from the manifest')
print('\n'.join(map(str, bad)) or f"OK: {len(M)} photographs, {S['accepted']['patients']} patients, {len(P)} pairs" + (', files match' if len(sys.argv) > 1 else '')); sys.exit(bool(bad))
