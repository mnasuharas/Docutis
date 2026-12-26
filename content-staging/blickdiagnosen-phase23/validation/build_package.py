#!/usr/bin/env python3
"""Builds the Phase 2.3 staging package from draft texts, crops and source metadata.

Inputs live in a private work directory (env P23_WORK): crops.json, crops/, dupres.json,
parsed_all.json, parsed2.json, xml/, refs.json, refs2.json, reuse.json.
Nothing here grants clinical approval; every record is a draft awaiting clinician review.
"""
import csv, glob, html, json, os, re, shutil, hashlib, collections
from terms import DX, SITE, DOMAIN, CONF, LEVEL, NONSPEC, HELP, UI
W = os.environ['P23_WORK'].rstrip('/') + '/'
D = os.path.dirname(os.path.dirname(os.path.abspath(__file__))) + '/'
REPO = os.path.abspath(D + '../..') + '/'
LG = ('en', 'tr', 'de'); ACCESS = '2026-12-26'
art = {x['pmc'].replace('PMC', ''): x for f in ('parsed_all.json', 'parsed2.json') for x in json.load(open(W + f))}
crops = {c['sid']: c for c in json.load(open(W + 'crops.json'))}
dup = {r[0]: r for r in json.load(open(W + 'dupres.json'))['res']}
reuse = json.load(open(W + 'reuse.json'))
refdb = {}
for f in ('refs.json', 'refs2.json'):
    for v in json.load(open(W + f)).values():
        for x in v:
            if isinstance(x, list) and x[3]: refdb[x[3]] = x
REF = dict(tinea='27057486', tcap='32026639', pv='37895478', cand='31287594', incog='38892976', pso='24434359', ppp='19467374', gutt='37908643', lp='32678513', acd='26179009', hand='34971008', numm='32778043', pr='27406919', ery='22101078', hz='27579792', wart='25273231', var='30400213', moll='31239742', scab='32034956', clm='21922198', lyme='41195426', ffa='29241802', ttm='39659654', aga='29178529', ony='29959961', npso='38007038', nlp='38007038', habit='28488241', acne='27514932', hs='30552762', vit='37746876', ih='30584062', dh='34004067', ga='27543209', urt='41649409', en='33683567', fde='34577848', pn='34314056', chil='40272049', em='22788803', aa='32926985', syph='33094521', vlu='26916772', cha='31189994', sk='36892019')
def ref(k):
    x = refdb[REF[k]]
    return dict(title=x[0], journal=x[1], year=x[2], pmid=x[3], doi=x[4], use='disease-level background; bibliographic record verified in Europe PMC, full text not reviewed')
ATLAS = dict(tcorp='tinea-corporis', tcap='tinea-capitis', pv='pityriasis-versicolor', pso='plaque-psoriasis', psopp='palmoplantar-psoriasis', lp='lichen-planus', acd='contact-dermatitis', ery='erysipelas', hz='herpes-zoster', scab='scabies', cscab='scabies', clm='cutaneous-larva-migrans', emig='erythema-migrans', aa='alopecia-areata', vit='vitiligo', gmult='erythema-multiforme', syph='secondary-syphilis', vlu='venous-leg-ulcer', cherry='cherry-angioma', sk='seborrheic-keratosis')
allcases = json.load(open(W + 'cases.json')); cl = allcases['cases']; cl = list(cl.values()) if isinstance(cl, dict) else cl
diseasecount = collections.Counter(c.get('diseaseId') for c in cl)
SKIN = {'N10': 'Source: African American patient', 'N19': 'Fitzpatrick III (source)', 'N39': 'Fitzpatrick I (source)', 'R10': 'Fitzpatrick II (source)', 'R11': 'Fitzpatrick IV (source)'}
IMGDED = dict(N44=5, N21=3, N27=2, N10=4, N05=2, N48=3, N40=1, N18=1, N16=1, N33=1, R03=2, R10=1)
IMGNOTE = dict(N44='Lesions are faint; a clearer view is desirable', N21='Slight blur', N27='Hairline shown at distance; perifollicular signs not visible', N10='Palms photographed from a distance; patterned clothing with lettering in frame', N05='Scale not visible at this size', N48='Lesion occupies a small part of the frame', N40='Vesicles not clearly visible', N33='Nails occupy the lower third', N16='Yellow cast in source', R03='Fine scale cannot be judged')
MINOR = {'N01', 'N02', 'N14', 'N16', 'N18', 'N21', 'N22', 'N35', 'N39', 'N44', 'R06', 'R07'}
CONSENTFLAG = {'N01': 'Child aged 11: statement says "patients consented"; guardian consent is not stated explicitly', 'N16': 'Child aged 7: statement says consent was obtained "from the patient"; guardian consent is not stated explicitly', 'N28': 'Statement names consent of "the patient and his guardian" although the case describes an adult woman; wording inconsistent'}
def age(a):
    m = re.fullmatch(r'(\d+)m([mf])', a)
    if m: g = m[2] == 'f'; n = m[1]; return dict(en=f"{'Girl' if g else 'Boy'}, {n} months", tr=f"{'Kız' if g else 'Erkek'} bebek, {n} aylık", de=f"{'Mädchen' if g else 'Junge'}, {n} Monate")
    m = re.fullmatch(r'(\d+)([mfc-])', a)
    if m:
        n = int(m[1]); s = m[2]
        if s == 'c': return dict(en=f'Child, {n} years', tr=f'Çocuk, {n} yaşında', de=f'Kind, {n} Jahre')
        if s == '-': return dict(en=f'{n} years; sex not given', tr=f'{n} yaşında; cinsiyet belirtilmemiş', de=f'{n} Jahre; Geschlecht nicht angegeben')
        if n < 18: return dict(en=f"{'Girl' if s=='f' else 'Boy'}, {n} years", tr=f"{'Kız' if s=='f' else 'Erkek'} çocuk, {n} yaşında", de=f"{'Mädchen' if s=='f' else 'Junge'}, {n} Jahre")
        return dict(en=f"{'Woman' if s=='f' else 'Man'}, {n} years", tr=f"{'Kadın' if s=='f' else 'Erkek'}, {n} yaşında", de=f"{'Frau' if s=='f' else 'Mann'}, {n} Jahre")
    return {'cf': dict(en='Girl; age not given', tr='Kız çocuk; yaş belirtilmemiş', de='Mädchen; Alter nicht angegeben'), 'a-f': dict(en='Woman; age not given', tr='Kadın; yaş belirtilmemiş', de='Frau; Alter nicht angegeben'), 'e-f': dict(en='Older woman', tr='İleri yaşta kadın', de='Ältere Frau'), 'am': dict(en='Man; age not given', tr='Erkek; yaş belirtilmemiş', de='Mann; Alter nicht angegeben'), 'inf': dict(en='Infant', tr='Bebek', de='Säugling'), 'a-': dict(en='Age and sex not recorded', tr='Yaş ve cinsiyet kaydedilmemiş', de='Alter und Geschlecht nicht dokumentiert')}[a]
def agegroup(a, sid):
    if a in ('inf',) or re.fullmatch(r'\d+m[mf]', a): return 'infant'
    if sid in MINOR: return 'child/adolescent'
    m = re.match(r'\d+', a)
    return 'not recorded' if a == 'a-' else 'older adult' if a == 'e-f' or (m and int(m[0]) >= 65) else 'adult'
def authors(pmc):
    s = open(f'{W}xml/PMC{pmc}.xml', encoding='utf8').read(); s = s.split('</article-meta>')[0]; o = []
    for c in re.findall(r'<contrib [^>]*contrib-type="author".*?</contrib>', s, re.S):
        a = re.search(r'<surname>(.*?)</surname>', c, re.S); b = re.search(r'<given-names[^>]*>(.*?)</given-names>', c, re.S)
        if a: o.append(html.unescape(re.sub('<[^>]+>', '', (b[1] + ' ' if b else '') + a[1])))
    return o
def clean(s): return html.unescape(re.sub(r'<[^>]+>', '', html.unescape(s or ''))).strip()
def sha(p): return hashlib.sha256(open(p, 'rb').read()).hexdigest()
raw = []
for f in sorted(glob.glob(D + 'cases/drafts/b*.txt')):
    batch = int(re.search(r'b(\d)', os.path.basename(f))[1]); cur = None
    for l in open(f, encoding='utf8'):
        l = l.rstrip('\n')
        if l.startswith('#'):
            m = l[1:].split('|'); cur = dict(sid=m[0], level=m[1], domain=m[2], dx=m[3], alts=m[4].split(','), conf=m[5], site=m[6], age=m[7], refs=m[8].split(','), ns=m[9].split(','), hi=m[10].split(','), insuf=m[11] == '1', ex=m[12] if len(m) > 12 else None, batch=batch, t={}); raw.append(cur)
        elif l: k, v = l.split('=', 1); cur['t'][k] = dict(zip(LG, [x.strip() for x in v.split('||')]))
os.makedirs(D + 'images', exist_ok=True)
for f in glob.glob(D + 'images/*'): os.remove(f)
cases = []; ledger = []; lic = []; dupes = []; qual = []; queue = []; trans = {}
for n, r in enumerate(raw, 1):
    sid = r['sid']; cid = f'p23-{n:03d}'; new = sid[0] == 'N'; t = r['t']
    if new:
        c = crops[sid]; pmc, fig = c['src'].split(':'); a = art[pmc]; au = authors(pmc)
        fg = next((x for x in a['figs'] if re.sub(r'\D', '', x['label'] or '') == fig), {}); cap = clean(fg.get('caption'))
        img = f'{cid}.jpg'; shutil.copy(f'{W}crops/{sid}.jpg', D + 'images/' + img)
        cons = [clean(x) for x in a['consent']]; ctext = ' | '.join(cons)
        s = dict(origin='new', title=clean(a['title']), journal=a['journal'], year=a['year'], doi=a['doi'], pmid=a['pmid'], pmcid='PMC' + pmc, figure=fg.get('label') or f'Figure {fig}', publicationUrl='https://doi.org/' + a['doi'], articleUrl=f'https://pmc.ncbi.nlm.nih.gov/articles/PMC{pmc}/', imageUrl=c['url'], authors=au, license='CC BY 4.0', licenseUrl='https://creativecommons.org/licenses/by/4.0/', licenseEvidence=clean(a['lictext'])[:400], thirdParty='figure caption contains a reuse or permission notice: check' if re.search(r'reproduc|permission|courtesy|adapted from|reprinted', cap, re.I) else 'no third-party or reuse notice in the figure caption', consent=ctext, width=c['w'], height=c['h'], sourceWidth=c['sw'], sourceHeight=c['sh'], cropBox=c['box'], sourceSha256=c['ssha'], outputSha256=c['osha'], modifications=('Re-encoded as JPEG, metadata removed; full frame kept' if c['full'] else f"Cropped to pixel box {c['box']}; re-encoded as JPEG, metadata removed") + '; no colour change, retouching or generative processing')
        assert a['lic4'] and not a['licbad'], sid
        attr = f"{au[0]}{' et al.' if len(au) > 1 else ''} {s['title']} {a['journal']}. {a['year']}. doi:{a['doi']}. {s['figure']}. CC BY 4.0. {'Cropped. ' if not c['full'] else ''}Metadata removed."
        scope = 'images named' if re.search(r'image|photograph|picture|figure', ctext, re.I) else 'publication of the case; images not named separately'
        existing = None
    else:
        x = reuse[r['ex']]; im = x['images'][0]; src = REPO + im['src']; existing = x['id']; ext = os.path.splitext(src)[1]; img = cid + ext
        shutil.copy(src, D + 'images/' + img); ctext = im['consentBasis']
        s = dict(origin='existing Docutis record ' + x['id'], title=im.get('source', ''), journal='', year='', doi=(re.search(r'doi\.org/(.+)$', im['sourceUrl']) or [None, ''])[1], pmid='', pmcid='', figure='see existing record', publicationUrl=im['sourceUrl'], articleUrl=im['sourceUrl'], imageUrl=im['sourceUrl'], authors=[im.get('creator', '')], license=im['license'], licenseUrl=im.get('licenseUrl', ''), licenseEvidence='Licence recorded in the existing production record; not re-opened in this phase', thirdParty='as recorded in the production record', consent=ctext, width=im['dimensions']['width'], height=im['dimensions']['height'], sourceWidth='', sourceHeight='', cropBox=None, sourceSha256=sha(src), outputSha256=sha(src), modifications='Existing repository file, unchanged. Earlier changes: ' + (im.get('modificationsNotes') or im.get('modificationStatus') or 'none recorded'))
        attr = im.get('attribution', ''); scope = 'ethics approval / dataset release' if r['conf'] == 'expert' else ('images named' if re.search('image', ctext) else 'publication of the case; images not named separately')
    mside = min(s['width'], s['height']); lowres = mside < 300
    flag = CONSENTFLAG.get(sid)
    if r['conf'] == 'expert' and 'waiver' in ctext: flag = 'Consent waiver for research use; confirm that the dataset licence and ethics scope cover teaching use'
    gate = 'conditional' if flag else 'pass'
    now = r['conf'] in ('histo', 'lab')
    pathway = 'A' if now else 'B' if r['conf'] in ('patch', 'derm') else 'C' if r['conf'] == 'clin' else 'D'
    # deterministic, balanced answer position
    keys = r['alts'][:]; keys.insert((n * 7 // 3) % 4, r['dx'])
    assert len({DX[k]['en'] for k in keys}) == 4, (sid, keys)
    ev = dict(histo=25, lab=25, patch=24, derm=21, clin=19, expert=16)[r['conf']] - (2 if sid in ('N10', 'N46') else 0)
    iq = (20 if mside >= 600 else 18 if mside >= 450 else 16 if mside >= 350 else 14 if mside >= 300 else 11) - IMGDED.get(sid, 0)
    dd = 14; rs = 14 if not r['insuf'] else 13; ml = 8; md = 10 if new and not flag else 8 if flag else 9; itg = (5 if now else 3)
    tot = ev + iq + dd + rs + ml + md + itg
    focus = [dict(compareWith=k, name=DX[k], feature=t[f'A{i+1}']) for i, k in enumerate(r['alts'])]
    did = ATLAS.get(r['dx']); atl = dict(diseaseId=did, existingLibraryCases=diseasecount.get(did, 0) if did else 0, note='Matches an existing disease ID' if did and diseasecount.get(did) else 'No existing disease ID; an Atlas entry would be needed')
    rec = dict(caseId=cid, stagingBatch=r['batch'], existingCaseId=existing, reviewStatus='draft awaiting clinician review', diagnosisKey=r['dx'], diagnosis=DX[r['dx']], diseaseClassification=r['domain'], clinicalCategory=DOMAIN[r['domain']], difficulty=r['level'], difficultyLabel=LEVEL[r['level']], anatomicalSite=SITE[r['site']], patient=age(r['age']), ageGroup=agegroup(r['age'], sid), minor=sid in MINOR, documentedSkinType=SKIN.get(sid), confirmation=dict(method=r['conf'], label=CONF[r['conf']], meetsCurrentProductionRule=now, proposedPathway=pathway), image=dict(file='images/' + img, width=s['width'], height=s['height'], lowResolution=lowres, note=IMGNOTE.get(sid, '')), neutralAlt={'en': 'Clinical photograph: ' + SITE[r['site']]['en'], 'tr': 'Klinik fotoğraf: ' + SITE[r['site']]['tr'], 'de': 'Klinisches Foto: ' + SITE[r['site']]['de']}, options=[dict(key=k, name=DX[k], correct=k == r['dx']) for k in keys], proposeInsufficientInformationOption=r['insuf'], content=dict(visibleMorphology=t['F'], sourceDiagnosticFindings=t['C'], draftInterpretation=t['W'], alternatives=focus, nonSpecificFindings=[NONSPEC[k] for k in r['ns']], photographCannotDetermine=t['L'], helpfulAdditionalInformation=[HELP[k] for k in r['hi']], takeHome=t['T']), atlasRelationship=atl, focusRelationship=dict(suggestedPairs=[f"{r['dx']} vs {k}" for k in r['alts']]), references=[ref(k) for k in r['refs']], source=s, attribution=attr, spoilerPolicy='Show attribution, source title and licence link only after the answer; file name, alt text and context are neutral', gates=dict(licence='pass', provenance='pass', privacy='pass (inspected; no recognisable person)', consent=gate, consentScope=scope, consentFlag=flag), quality=dict(evidence=ev, image=iq, differential=dd, reasoning=rs, multilingual=ml, metadata=md, integration=itg, total=tot, note='internal score, not clinical validation'))
    cases.append(rec)
    trans[cid] = {g: {UI['h1'][g]: DX[r['dx']][g], UI['h2'][g]: t['F'][g], UI['h3'][g]: t['W'][g] + ' ' + t['C'][g], UI['h4'][g]: [DX[k][g] + ': ' + t[f'A{i+1}'][g] for i, k in enumerate(r['alts'])], UI['h5'][g]: t['L'][g], UI['h6'][g]: t['T'][g], 'status': UI['draft'][g]} for g in LG}
    base = dict(case_id=cid, existing_case_id=existing or '')
    ledger.append(dict(base, original_image_url=s['imageUrl'], publication_url=s['publicationUrl'], article_url=s['articleUrl'], authors='; '.join(s['authors']), photographer='not named in source', article_title=s['title'], journal=s['journal'], year=s['year'], figure=s['figure'], doi=s['doi'], pmid=s['pmid'], pmcid=s['pmcid'], licence=s['license'], licence_url=s['licenseUrl'], attribution=attr, modification_history=s['modifications'], access_date=ACCESS if new else 'see production record', source_pixels=f"{s['sourceWidth']}x{s['sourceHeight']}" if new else '', output_pixels=f"{s['width']}x{s['height']}", source_sha256=s['sourceSha256'], output_sha256=s['outputSha256'], stored='private package only'))
    lic.append(dict(base, licence=s['license'], licence_version_stated='yes' if new else 'as recorded', share_alike='no', licence_evidence=s['licenseEvidence'], third_party_check=s['thirdParty'], licence_gate='pass', consent_statement=ctext, consent_scope=scope, minor='yes' if sid in MINOR else 'no', consent_flag=flag or '', consent_gate=gate, privacy_check='No recognisable face, tattoo, name or label in the staged frame' + ('; ear and head outline visible' if sid in ('N28', 'N18', 'N07', 'N02') else '') + ('; shirt lettering visible, not personal' if sid == 'N10' else '') + ('; ring visible' if sid == 'N41' else ''), privacy_gate='pass'))
    if new:
        d = dup[sid]; dupes.append(dict(item=cid, compared_with=d[2], method='pHash incl. mirrored, distance of 64', phash_distance=d[1], sha256_match='yes' if d[3] else 'no', decision='not a duplicate', note='Nearest file of all repository and staged images; unrelated on source comparison' ))
    qual.append(dict(base, **{k: v for k, v in rec['quality'].items() if k != 'note'}, target_90='met' if tot >= 90 else 'not met', gates='all pass' if gate == 'pass' else 'consent conditional', low_resolution='yes' if lowres else 'no', image_note=rec['image']['note']))
    issues = ([f'Consent: {flag}'] if flag else []) + (['Higher-resolution original needed'] if lowres else []) + ([rec['image']['note']] if rec['image']['note'] else []) + (['Outside the current histology/laboratory rule: decide on proposed pathway ' + pathway] if not now else []) + (['Decide whether "insufficient information" should be an option or the preferred answer'] if r['insuf'] else [])
    queue.append(dict(base, diagnosis_in_source=DX[r['dx']]['en'], category=r['domain'], confirmation=CONF[r['conf']]['en'], priority=1 if gate == 'pass' and now and not lowres else 2 if gate == 'pass' and not lowres else 3, issues='; '.join(issues) or 'none known', check_photo='', check_options='', check_en='', check_tr='', check_de='', decision='', reviewer='', review_date='', status='draft awaiting clinician review'))
# publication-level duplicate check against production files
prod = ''
for f in glob.glob(REPO + '*.js') + glob.glob(REPO + 'case-chunks/*.js') + glob.glob(REPO + '*.json'): prod += open(f, encoding='utf8', errors='ignore').read().lower()
hits = [(c['caseId'], c['source']['doi']) for c in cases if c['source']['origin'] == 'new' and (c['source']['doi'].lower() in prod or c['source']['pmcid'].lower() + '"' in prod or c['source']['pmcid'].lower() + '/' in prod)]
print('publication already in production:', hits)
dois = collections.Counter(c['source']['doi'] for c in cases if c['source']['origin'] == 'new'); assert max(dois.values()) == 1
for a, b in (('case-b20261202-12', 'case-g26-01'), ('case-b20261202-13', 'case-g26-02')): dupes.append(dict(item=a, compared_with=b, method='source record and visual comparison', phash_distance='', sha256_match='', decision='existing-library duplicate', note='Same source lesion in two production records; report to owner, not changed here'))
def wcsv(p, rows):
    with open(D + p, 'w', newline='', encoding='utf-8-sig') as f:
        w = csv.DictWriter(f, rows[0].keys()); w.writeheader(); w.writerows(rows)
wcsv('IMAGE_SOURCE_LEDGER.csv', ledger); wcsv('LICENSE_AND_CONSENT_AUDIT.csv', lic); wcsv('DUPLICATE_REPORT.csv', dupes); wcsv('QUALITY_ASSESSMENT.csv', qual); wcsv('CLINICAL_REVIEW_QUEUE.csv', queue)
rej = []
for l in open(D + 'rejected/rejected_input.txt', encoding='utf8'):
    if l.strip():
        i, topic, status, why = [x.strip() for x in l.split('|')]; a = art.get(i.split(':')[0], {})
        rej.append(dict(pmcid='PMC' + i.split(':')[0], figure=i.split(':')[1] if ':' in i else '', title=clean(a.get('title', '')), doi=a.get('doi', ''), topic=topic, status=status, reason=why, image_stored='no'))
wcsv('REJECTED_CANDIDATES.csv', rej)
json.dump(dict(schema='docutis-phase23-staging/1', generated=ACCESS, reviewStatus='draft awaiting clinician review', cases=cases), open(D + 'CANDIDATE_CASES.json', 'w'), ensure_ascii=False, indent=1)
json.dump(dict(reviewStatus='draft awaiting clinician review', cases=trans), open(D + 'TRILINGUAL_CASE_CONTENT.json', 'w'), ensure_ascii=False, indent=1)
open(D + 'preview/data.js', 'w').write('window.P23=' + json.dumps(dict(cases=cases, ui=UI), ensure_ascii=False).replace('</', '<\\/') + ';')
C = collections.Counter
summ = dict(total=len(cases), new=sum(c['source']['origin'] == 'new' for c in cases), currentRule=sum(c['confirmation']['meetsCurrentProductionRule'] for c in cases), newCurrentRule=sum(c['confirmation']['meetsCurrentProductionRule'] and c['source']['origin'] == 'new' for c in cases), confirmation=C(c['confirmation']['method'] for c in cases), domain=C(c['diseaseClassification'] for c in cases), difficulty=C(c['difficulty'] for c in cases), age=C(c['ageGroup'] for c in cases), diagnoses=len({c['diagnosis']['en'] for c in cases}), noExistingDisease=sorted(c['diagnosis']['en'] for c in cases if not c['atlasRelationship']['existingLibraryCases']), lowres=[c['caseId'] for c in cases if c['image']['lowResolution']], conditional=[c['caseId'] for c in cases if c['gates']['consent'] != 'pass'], q90=sum(c['quality']['total'] >= 90 for c in cases), qmin=min(c['quality']['total'] for c in cases), qmax=max(c['quality']['total'] for c in cases), qmean=round(sum(c['quality']['total'] for c in cases) / len(cases), 1), answerPos=C([o['correct'] for o in c['options']].index(True) for c in cases), consentScope=C(c['gates']['consentScope'] for c in cases), rejected=C(x['status'] for x in rej), ready=sum(q['priority'] == 1 for q in queue), prio=C(q['priority'] for q in queue), insuf=sum(c['proposeInsufficientInformationOption'] for c in cases), thirdParty=[c['caseId'] for c in cases if 'check' in c['source']['thirdParty']])
json.dump(summ, open(D + 'reports/summary.json', 'w'), ensure_ascii=False, indent=1); print(json.dumps(summ, ensure_ascii=False, indent=0))
