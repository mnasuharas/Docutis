#!/usr/bin/env python3
"""Checks the staging package. Exits non-zero on any failure."""
import csv, hashlib, json, os, re, subprocess, sys
D = os.path.dirname(os.path.dirname(os.path.abspath(__file__))) + '/'
bad = []; ok = lambda c, m: None if c else bad.append(m)
cs = json.load(open(D + 'CANDIDATE_CASES.json'))['cases']; tr = json.load(open(D + 'TRILINGUAL_CASE_CONTENT.json'))['cases']
ok(len({c['caseId'] for c in cs}) == len(cs), 'duplicate id'); ok(set(tr) == {c['caseId'] for c in cs}, 'translation ids')
seen = {}; strings = 0
def leaves(o, p):
    global strings
    if isinstance(o, dict):
        if set(o) == {'en', 'tr', 'de'}:
            strings += 1
            for g in o: ok(isinstance(o[g], str) and o[g].strip(), f'{p} empty {g}')
            if len(o['en'].split()) > 5: ok(len(set(o.values())) == 3, f'{p} untranslated')
            for g in o: ok(not re.search(r'\|\||\s{2}', o[g]), f'{p} formatting {g}')
        else: [leaves(v, f'{p}.{k}') for k, v in o.items()]
    elif isinstance(o, list): [leaves(v, f'{p}[{i}]') for i, v in enumerate(o)]
for c in cs:
    i = c['caseId']; leaves(c, i); f = D + c['image']['file']; h = hashlib.sha256(open(f, 'rb').read()).hexdigest()
    ok(h == c['source']['outputSha256'], i + ' hash'); ok(h not in seen, i + ' same file as ' + str(seen.get(h))); seen[h] = i
    ok(re.fullmatch(r'images/p23-\d{3}\.\w+', c['image']['file']), i + ' file name not neutral')
    ok(len(c['options']) == 4 and sum(o['correct'] for o in c['options']) == 1, i + ' options'); ok(len(c['content']['alternatives']) == 3, i + ' alternatives')
    ok(c['source']['license'] in ('CC BY 4.0', 'CC BY-SA 4.0', 'CC0 1.0', 'Public domain'), i + ' licence'); ok(c['source']['consent'], i + ' consent text'); ok(c['references'], i + ' reference')
    ok(c['reviewStatus'] == 'draft awaiting clinician review', i + ' status')
    for g in ('en', 'tr', 'de'):
        ok(len(tr[i][g]) == 7, f'{i} headings {g}'); ok(c['diagnosis'][g].lower() not in (c['neutralAlt'][g] + c['patient'][g]).lower(), f'{i} leak {g}')

    if c['source']['origin'] == 'new':
        b = open(f, 'rb').read(); ok(b'Exif' not in b[:4096] and b'http://ns.adobe.com' not in b, i + ' metadata')
for n in ('IMAGE_SOURCE_LEDGER.csv', 'LICENSE_AND_CONSENT_AUDIT.csv', 'QUALITY_ASSESSMENT.csv', 'CLINICAL_REVIEW_QUEUE.csv'):
    r = list(csv.DictReader(open(D + n, encoding='utf-8-sig'))); ok([x['case_id'] for x in r] == [c['caseId'] for c in cs], n)
ok(len(list(csv.DictReader(open(D + 'EXISTING_CASE_AUDIT.csv', encoding='utf-8-sig')))) == 118, 'audit rows')
st = subprocess.run(['git', '-C', D, 'status', '--porcelain', '--untracked-files=all'], capture_output=True, text=True).stdout.splitlines()
ok(all('content-staging/blickdiagnosen-phase23/' in l for l in st), 'files outside staging')
df = subprocess.run(['git', '-C', D, 'diff', '--name-only', 'origin/main'], capture_output=True, text=True).stdout.split()
ok(all(l.startswith('content-staging/blickdiagnosen-phase23/') for l in df), 'branch changes outside staging'); ok(not any(re.search(r'\.(jpe?g|png|webp)$', l) for l in df), 'photograph tracked')
print(f'{len(cs)} cases, {strings} trilingual strings checked, {len(bad)} problems'); print('\n'.join(bad)); sys.exit(bool(bad))
