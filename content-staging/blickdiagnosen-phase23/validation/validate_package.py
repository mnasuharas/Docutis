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
    r = c['consentRegister']; ok(r['light'] in ('GREEN', 'YELLOW', 'RED') and (r['light'] == 'GREEN') == (r['openQuestions'] == 'none known'), i + ' light')
    ok(r['light'] != 'GREEN' or r['explicitImageConsent'] == 'yes', i + ' green without image consent'); ok(c['confirmation']['verificationCategory'] in 'ABCD' and c['confirmation']['clinicianApprovals'] == 0, i + ' verification')
    ok(c['image']['lowResolution'] == (min(c['image']['width'], c['image']['height']) < 300), i + ' resolution flag'); from PIL import Image; ok(Image.open(f).size == (c['image']['width'], c['image']['height']), i + ' size')
    ok(len({o['name'][g] for o in c['options'] for g in ('en',)}) == 4 and len({o['name']['tr'] for o in c['options']}) == 4 and len({o['name']['de'] for o in c['options']}) == 4, i + ' option names')
    ok((c['uncertainty']['role'] in ('pref', 'opt')) == c['proposeInsufficientInformationOption'] and (c['uncertainty']['role'] == 'typical' or c['uncertainty']['resolve']), i + ' uncertainty')
    for g in ('en', 'tr', 'de'):
        ok(len(tr[i][g]) in (9, 10), f'{i} headings {g}'); ok(c['diagnosis'][g].lower() not in (c['neutralAlt'][g] + c['patient'][g]).lower(), f'{i} leak {g}')

    if c['source']['origin'] == 'new':
        b = open(f, 'rb').read(); ok(b'Exif' not in b[:4096] and b'http://ns.adobe.com' not in b, i + ' metadata')
for n in ('IMAGE_SOURCE_LEDGER.csv', 'LICENSE_AND_CONSENT_AUDIT.csv', 'QUALITY_ASSESSMENT.csv', 'CLINICAL_REVIEW_QUEUE.csv', 'IMAGE_QUALITY_COMPARISON.csv', 'private/CONSENT_LICENCE_EVIDENCE_REGISTER.csv'):
    r = list(csv.DictReader(open(D + n, encoding='utf-8-sig'))); ok([x['case_id'] for x in r] == [c['caseId'] for c in cs], n)
ok(len(list(csv.DictReader(open(D + 'EXISTING_CASE_AUDIT.csv', encoding='utf-8-sig')))) == 118, 'audit rows')
st = subprocess.run(['git', '-C', D, 'status', '--porcelain', '--untracked-files=all'], capture_output=True, text=True).stdout.splitlines()
ok(all('content-staging/blickdiagnosen-phase23/' in l for l in st), 'files outside staging')
q = list(csv.DictReader(open(D + 'private/REVIEW_QUEUES.csv', encoding='utf-8-sig'))); ok(len(q) == len({x['case_id'] for x in q}) == len(cs), 'queue double count'); ok([sum(x['queue'] == str(n) for x in q) for n in range(6)] == [1, 24, 33, 7, 42, 3], 'queue sizes')
ok(all(x['judgement'] == 'supported' for x in csv.DictReader(open(D + 'private/MEDICAL_REFERENCE_AUDIT.csv', encoding='utf-8-sig'))), 'claim without full support'); ok([x['case_id'] for x in q if x['first_session']] == [x['case_id'] for x in q if x['queue'] == '1' and not next(c for c in cs if c['caseId'] == x['case_id'])['minor']][:10], 'first session')
ok({r['case_id'] for r in csv.DictReader(open(D + 'private/PATCH_TEST_RELEVANCE.csv', encoding='utf-8-sig')) if r['relevance_documented'] == 'yes' and r['passage']} == {c['caseId'] for c in cs if c['confirmation']['method'] == 'patch'}, 'patch test without documented relevance')
arch = [c for c in cs if c['excluded']]; ok(len(cs) == 110 and [c['caseId'] for c in arch] == ['p23-059'] and arch[0]['consentRegister']['light'] == 'RED', 'pool of 109 and archive')
au = list(csv.DictReader(open(D + 'private/EVIDENCE_AUDIT_BEFORE_AFTER.csv', encoding='utf-8-sig'))); ok(len(au) == 94 and all(x['passages_after'] and 'doi:' in x['sources_after'] for x in au), 'evidence audit')
base = {x['case_id']: x['light'] for x in csv.DictReader(open(D + 'validation/baseline_v2.3.1.csv', encoding='utf-8-sig'))}; ok(all(base[c['caseId']] == c['consentRegister']['light'] for c in cs), 'privacy status changed')
raw = open(D + 'dashboard/data/cases.js', encoding='utf8').read(); dash = json.loads(raw[raw.index('=') + 1:].rstrip().rstrip(';'))
ok(len(dash['cases']) == len(cs) and all(a['content'] == b['content'] and a['quality'] == b['quality'] for a, b in zip(dash['cases'], cs)), 'dashboard data differ'); ok('human-submitted' not in raw, 'decision inside package')
for c in dash['cases']:
    for f, h in [(c['original']['file'], c['original']['viewSha256'])] + ([(c['privacyCrop']['file'], c['privacyCrop']['sha256'])] if c['privacyCrop'] else []): ok(hashlib.sha256(open(D + f, 'rb').read()).hexdigest() == h, c['caseId'] + ' ' + f)
    ok(os.path.exists(f"{D}dashboard/data/img/{c['caseId']}.js"), c['caseId'] + ' image data'); ok(set(c['claims']) == {'commonPitfall', 'nextStep', 'draftInterpretation', 'alternatives.0', 'alternatives.1', 'alternatives.2'} and all(x['sources'] for x in c['claims'].values()), c['caseId'] + ' claims')
df = subprocess.run(['git', '-C', D, 'diff', '--name-only', 'origin/main...HEAD'], capture_output=True, text=True).stdout.split()
ok(all(l.startswith('content-staging/blickdiagnosen-phase23/') for l in df), 'branch changes outside staging'); ok(not any(re.search(r'\.(jpe?g|png|webp)$', l) for l in df), 'photograph tracked'); ok(not any(re.search('/(dashboard/data|dashboard/originals|private|cases/drafts|images)/|CANDIDATE_CASES|TRILINGUAL|preview/data.js', l) for l in df + [x[3:] for x in st]), 'private file visible to git'); ok(len(cs) == 110 and [c['caseId'] for c in cs if c['excluded']] == ['p23-059'], 'case count or excluded case')
ok(all(bool(c['takeHomeEvidence']) != bool(c['excluded']) and (c['excluded'] or c['takeHomeEvidence']['judgement'] == 'supported' and c['takeHomeEvidence']['sources'] and all(z['passage'] and z['reference'] for z in c['takeHomeEvidence']['sources'])) for c in cs), 'take-home evidence')
print(f'{len(cs)} cases, {strings} trilingual strings checked, {len(bad)} problems'); print('\n'.join(bad)); sys.exit(bool(bad))
