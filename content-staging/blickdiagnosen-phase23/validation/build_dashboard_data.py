#!/usr/bin/env python3
"""Private data for the clinician review dashboard, the prioritised queues and the before/after audits.

Input: CANDIDATE_CASES.json, TRILINGUAL files and private/*. Output is git-ignored. No network access.
"""
import base64, collections, csv, glob, hashlib, json, os, re, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import privacy_crops
D = os.path.dirname(os.path.dirname(os.path.abspath(__file__))) + '/'
J = lambda p: json.load(open(D + p, encoding='utf8'))
R = lambda p: list(csv.DictReader(open(D + p, encoding='utf-8-sig')))
def W(p, rows):
    os.makedirs(os.path.dirname(D + p) or '.', exist_ok=True)
    with open(D + p, 'w', newline='', encoding='utf-8-sig') as f:
        w = csv.DictWriter(f, rows[0].keys()); w.writeheader(); w.writerows(rows)
sha = lambda b: hashlib.sha256(b).hexdigest()
doc = J('CANDIDATE_CASES.json'); cases = doc['cases']; ctx = J('private/source_context.json')
reg = {x['case_id']: x for x in R('private/CONSENT_LICENCE_EVIDENCE_REGISTER.csv')}
que = {x['case_id']: x for x in R('private/CLINICAL_REVIEW_QUEUE_FULL.csv')}
ref = R('private/MEDICAL_REFERENCE_AUDIT.csv'); claims = R('private/CASE_CLAIM_AUDIT.csv')
KP = {'Typical morphology or defining feature of the diagnosis': 'K', 'Common pitfall': 'P', 'Next diagnostic step': 'N'}
core = {(r['diagnosis'], KP[r['claim_type']]): r for r in ref if r['claim_type'] in KP}; alt = {r['diagnosis']: r for r in ref if r['claim_type'] not in KP}
crops = privacy_crops.build()
patch = {r['case_id']: r['relevance_documented'] == 'yes' for r in R('private/PATCH_TEST_RELEVANCE.csv')}
# Publication candidacy by confirmation method only. It says nothing about approval, licence, consent or privacy,
# and it is not part of the reviewed content, so it cannot change or void a decision.
def candidacy(c):
    m = c['confirmation']['method']; d = c['confirmation']['verificationCategory'] == 'D'
    basis = 'insufficient' if d else 'clinical' if m in ('clin', 'derm') else {'histo': 'histopathology', 'lab': 'laboratory', 'patch': 'patch'}[m]
    return dict(basis=basis, ok=not d and (m != 'patch' or patch.get(c['caseId'], False)))
terms = {}
for l in open(D + 'cases/drafts/ui_terms.txt', encoding='utf8'):
    if l.strip():
        en, tr, de = l.rstrip('\n').split('||'); terms[en] = [tr, de]

def passages(r):
    out = []
    if r['reference']: out.append(dict(reference=r['reference'], doi=r['doi'], pmid=r['pmid'], passage=r['passage']))
    for x in filter(None, r['further_evidence'].split(' || ')):
        m = re.match(r'(.*?), doi:(\S*?): (.*)$', x, re.S)
        if m: out.append(dict(reference=m[1], doi=m[2], pmid='', passage=m[3]))
        else: raise SystemExit('unparsed evidence: ' + x[:120])
    return out
def claim(r): return dict(judgement=r['judgement'], sources=passages(r))

# queues: exactly one per case
def queue(c):   # 0 = excluded, kept as archive
    l = c['consentRegister']['light']; v = c['confirmation']['verificationCategory']
    if c['excluded']: return 0
    return 5 if l == 'RED' else 4 if l == 'YELLOW' else 3 if v == 'D' else 2 if v == 'C' else 1
def risks(c):
    v = c['confirmation']['verificationCategory']; l = c['consentRegister']['light']; q = c['quality']
    weak = any(x['judgement'] != 'supported' for x in c['claims'].values())
    return [k for k, on in dict(
        privacy_red=l == 'RED', privacy_yellow=l == 'YELLOW', face=c['caseId'] in crops, minor=c['minor'], verification_d=v == 'D',
        low_resolution=c['image']['lowResolution'], image_limited=bool(c['image']['note']), evidence_partial=weak, insufficient_info=c['proposeInsufficientInformationOption'],
        existing_case=bool(c['existingCaseId']), shared_article=c['shared'], figure_in_production='production' in c['image']['note'].lower(), below_90=q['total'] < 90).items() if on]
dois = collections.Counter(c['source']['doi'] or c['source']['title'] for c in cases)
os.makedirs(D + 'dashboard/data/img', exist_ok=True)
for f in glob.glob(D + 'dashboard/data/img/*'): os.remove(f)
def embed(path):
    b = open(D + path, 'rb').read(); return dict(mime='image/webp' if path.endswith('webp') else 'image/jpeg', b64=base64.b64encode(b).decode()), sha(b)
for c in cases:
    cid = c['caseId']; dx = c['diagnosis']['en']; x = ctx[cid]
    c['context'] = dict(caption=x['caption'], history=x['history'], figureCited=x['figureCited']); c['original'] = x['original']
    c['claims'] = {'commonPitfall': claim(core[dx, 'P']), 'nextStep': claim(core[dx, 'N']), 'draftInterpretation': claim(core[dx, 'K'])}
    if 'pitfallEvidence' in c: c['claims']['commonPitfall'] = c.pop('pitfallEvidence')
    for i, a in enumerate(c['content']['alternatives']):
        n = a['name']['en']; r = core.get((n, 'K')) or alt.get(n)
        assert r, (cid, n)
        c['claims'][f'alternatives.{i}'] = claim(r)
    c['shared'] = dois[c['source']['doi'] or c['source']['title']] > 1
    c['consentStatement'] = reg[cid]['consent_statement']; c['sourceReopened'] = reg[cid]['source_reopened']
    c['issues'] = (['Higher-resolution original not available'] if c['image']['lowResolution'] else []) + [v for v in (c['image']['note'], c['confirmation']['note']) if v]
    c['privacyCrop'] = crops.get(cid); c['candidacy'] = candidacy(c); c['queue'] = queue(c); c['risks'] = risks(c); c['approvalsNeeded'] = {'A': 1, 'B': 1, 'C': 1, 'D': None}[c['confirmation']['verificationCategory']]
    case, h = embed(c['image']['file']); assert h == c['source']['outputSha256'], cid
    c['image']['sha256'] = h; blob = {'case': case}
    if c['privacyCrop']: blob['privacy'], h2 = embed(c['privacyCrop']['file']); assert h2 == c['privacyCrop']['sha256']
    open(f'{D}dashboard/data/img/{cid}.js', 'w').write(f'(window.P23_IMG=window.P23_IMG||{{}})[{json.dumps(cid)}]={json.dumps(blob)};\n')
# order inside a queue: total quality, then evidence, then teaching value (differential + reasoning + integration), then image size
key = lambda c: (-c['quality']['total'], -c['quality']['evidence'], -(c['quality']['differential'] + c['quality']['reasoning'] + c['quality']['integration']), len([r for r in c['risks'] if r not in ('below_90',)]), -min(c['image']['width'], c['image']['height']), c['caseId'])
opening = 0   # first session: strongest green A/B cases; children come later, their extra protection is an owner decision
rows = []
for q in range(6):
    for n, c in enumerate(sorted((c for c in cases if c['queue'] == q), key=key), 1):
        c['rank'] = n; c['firstSession'] = q == 1 and not c['minor'] and (opening := opening + 1) <= 10
        rows.append(dict(queue=q, rank=n, first_session='yes' if c['firstSession'] else '', case_id=c['caseId'], diagnosis=c['diagnosis']['en'], tani=c['diagnosis']['tr'], category=c['diseaseClassification'], verification=c['confirmation']['verificationCategory'], consent_light=c['consentRegister']['light'], approvals_needed='none; excluded' if c['excluded'] else c['approvalsNeeded'] or 'verification first', quality=c['quality']['total'], evidence=c['quality']['evidence'], teaching_value=c['quality']['differential'] + c['quality']['reasoning'] + c['quality']['integration'], image_px=f"{c['image']['width']}x{c['image']['height']}", risks='; '.join(c['risks'])))
assert len(rows) == len({r['case_id'] for r in rows}) == 110
W('private/REVIEW_QUEUES.csv', rows)

# evidence audit, before (v2.3.1) and after
short = {'Common pitfall': 'P', 'Next diagnosti': 'N', 'Typical morpho': 'K'}
log = J('private/language_edits.json'); out = []; J0 = {'partl': 'partly supported', 'not l': 'not located'}
for l in open(D + 'private/evidence_before_v2.3.1.txt', encoding='utf8'):
    d, t, old, j, pmid, psg = l.rstrip('\n').split('|', 5); r = core[d, short[t]] if t in short else alt[d]; new = r['claim_en']
    before = J0.get(j[:5], j); changed = t in short and short[t] != 'K' and old.strip() != new.strip()
    now = {s.strip() for s in new.split(' / ')}; prev = {s.strip() for s in old.split(' / ')}
    if t not in short: changed = now != prev
    act = ('claim narrowed or corrected; ' if changed else 'claim kept; ') + ('full-text passage found' if r['judgement'] == 'supported' else 'passage covers only part of the claim; stays open')
    src = passages(r)
    out.append(dict(no=len(out) + 1, diagnosis=d, claim_type=r['claim_type'], claim_before=old, judgement_before=before, pmid_before=pmid, passage_before=psg, claim_after=new, judgement_after=r['judgement'], action=act, sources_after=' || '.join(s['reference'] + ' doi:' + s['doi'] for s in src), passages_after=' || '.join(s['passage'] for s in src), judged_by='AI-assisted full-text check; clinician confirmation pending'))
W('private/EVIDENCE_AUDIT_BEFORE_AFTER.csv', out)
W('private/LANGUAGE_EDIT_LOG.csv', [dict(record=a, language=b, before=x, after=y) for a, b, x, y in log])
base = {r['case_id']: r for r in csv.DictReader(open(D + 'validation/baseline_v2.3.2.csv', encoding='utf-8-sig'))}
cmpr = [dict(case_id=c['caseId'], diagnosis=c['diagnosis']['en'], v2_3_2=int(base[c['caseId']]['total']), v2_3_3=c['quality']['total'], change=c['quality']['total'] - int(base[c['caseId']]['total']), changed_part='; '.join(f"{k} {base[c['caseId']][k]}->{c['quality'][k]}" for k in ('evidence', 'image', 'differential', 'reasoning', 'multilingual', 'metadata', 'integration') if int(base[c['caseId']][k]) != c['quality'][k]), limit_below_90='' if c['quality']['total'] >= 90 else '; '.join(f'{k} {c["quality"][k]}/{m}' for k, m in dict(evidence=25, image=20, differential=15, reasoning=15, multilingual=10, metadata=10, integration=5).items() if c['quality'][k] < m)) for c in cases]
W('SCORE_COMPARISON.csv', cmpr)
C = collections.Counter
summ = dict(queues=C(r['queue'] for r in rows), firstSession=[r['case_id'] for r in rows if r['first_session']], evidenceBefore=C(o['judgement_before'] for o in out), evidenceAfter=C(o['judgement_after'] for o in out), claimsReworded=sum(o['action'].startswith('claim narrowed') for o in out), allClaims=C(r['judgement'] for r in ref), takeHome=C(c['takeHomeEvidence']['judgement'] for c in cases if c['takeHomeEvidence']), excluded=[c['caseId'] for c in cases if c['excluded']], languageEdits=C(x[1] for x in log), scoreMean=[round(sum(c[k] for c in cmpr) / 110, 1) for k in ('v2_3_2', 'v2_3_3')], score90=[sum(c[k] >= 90 for c in cmpr) for k in ('v2_3_2', 'v2_3_3')], raised=sum(c['change'] > 0 for c in cmpr), lowered=sum(c['change'] < 0 for c in cmpr))
json.dump(summ, open(D + 'reports/review_summary.json', 'w'), ensure_ascii=False, indent=1)
data = dict(package=dict(version=doc['version'], generated=doc['generated'], baseline='origin/main 6f6fc48', primaryReviewer=dict(displayName=open(D + 'cases/drafts/primary_reviewer.txt', encoding='utf8').read().strip()), datasetHash=sha(json.dumps(cases, ensure_ascii=False, sort_keys=True).encode())), terms=terms, cases=cases)
open(D + 'dashboard/data/cases.js', 'w', encoding='utf8').write('window.P23_DATA=' + json.dumps(data, ensure_ascii=False).replace('</', '<\\/').replace('\u2028', ' ') + ';\n')
print(json.dumps(summ, ensure_ascii=False)); miss = set()
for c in cases:
    r = c['consentRegister']
    for v in [r[k] for k in ('figureException', 'publicationConsent', 'explicitImageConsent', 'identifiabilityRisk', 'secondaryReuse', 'openQuestions')] + [c['confirmation']['note'], c['image']['note']] + c['issues']:
        if v and v not in terms: miss.add(v)
print('untranslated', miss)
