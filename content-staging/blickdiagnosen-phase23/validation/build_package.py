#!/usr/bin/env python3
"""Builds the Phase 2.3.3 staging package from draft texts, crops and source metadata.

Inputs live in a private work directory (env P23_WORK): crops.json, crops/, dupres.json,
parsed_all.json, parsed2.json, xml/, refs.json, refs2.json, reuse.json.
Nothing here grants clinical approval; every record is a draft awaiting clinician review.
"""
import csv, glob, html, json, os, re, shutil, hashlib, collections, sys
import rules
from rules import RED, YELLOW, NOIMG, MODERATE, MINOR_M, SKIN_M, VNOTE, IMGDED_M, IMGNOTE_M
from terms import DX, SITE, DOMAIN, CONF, LEVEL, NONSPEC, HELP, UI
W = os.environ['P23_WORK'].rstrip('/') + '/'
D = os.path.dirname(os.path.dirname(os.path.abspath(__file__))) + '/'
REPO = os.path.abspath(D + '../..') + '/'
LG = ('en', 'tr', 'de'); ACCESS = '2026-12-26'; VERSION = '2.3.3'
os.chdir(W); sys.path.insert(0, W)
import aud, ev as evsrc, evcheck   # private evidence readers
mcrop = {c['sid']: c for c in json.load(open(W + 'crops4.json'))}; mfig = json.load(open(W + 'mfig.json')); mdup = json.load(open(W + 'dup4.json'))
hires = {x['sid']: x for x in json.load(open(W + 'hires.json'))}; meta = json.load(open(W + 'refmeta.json')); reopened = json.load(open(W + 'reopen.json'))
NOTES = aud.notes(); EV = evcheck.load()
ALT = json.load(open(D + 'cases/drafts/evidence_alternatives.json'))   # second search round: judged passages
_rv = rules.verdict; XV = {}; EXTRA = {}   # EXTRA: further judged passages per claim
for k_, (vd_, z_, *x_) in ALT.items():
    if k_.startswith('NL:') and z_:
        _, a_, b_ = k_.split(':'); p_ = z_[0][3:]; XV[a_, b_] = vd_; EV[a_, b_] = ('second round', p_, z_[6])
        EXTRA[a_, b_] = x_[0] if x_ else []
        for q_ in [z_] + EXTRA[a_, b_]: meta.setdefault(q_[0][3:], dict(title=q_[3].rstrip('.'), journal=q_[4], year=q_[5], pmid=q_[1], doi=q_[2], pmcid=q_[0]))
rules.verdict = lambda dx, t: XV.get((dx, t)) or _rv(dx, t)
TH = json.load(open(D + 'cases/drafts/evidence_takehome.json'))   # take-home messages: full-text passages per case
EXCLUDED = {'R10': 'Excluded from the new Blickdiagnosen candidate pool by owner decision (Phase 2.3.3); audit history kept; the existing production record is not changed'}
def note(r, t): return r['t']['P'] if t == 'P' and 'P' in r['t'] else dict(zip(LG, NOTES[r['dx']][t]))   # a case may word the shared pitfall for its own site
def th_sources(key, dx):
    o = []
    for x in TH[key]:
        if isinstance(x, dict): o.append(x); continue
        q = x[1:].split(':'); a, b = (dx, q[0]) if len(q) == 1 else q; v = EV[a, b]; m = meta[v[1]]; assert rules.verdict(a, b) == 'supported', (key, x)
        o += [dict(reference=f"{m['title']}. {m['journal']} {m['year']}", doi=m['doi'], pmid=m['pmid'], passage=v[2][:440])] + [dict(reference=f'{z[3]} {z[4]} {z[5]}', doi=z[2], pmid=z[1], passage=z[6][:440]) for z in EXTRA.get((a, b), [])]
    return [z for i, z in enumerate(o) if z not in o[:i]]
UNC = {}
for l in open(D + 'cases/drafts/uncertainty.txt', encoding='utf8'):
    if l[0] != '#' and l.strip():
        a, b, c = l.rstrip('\n').split('|', 2); UNC[a] = (b, dict(zip(LG, c.split('||'))))
CERT = {'definitive': dict(en='Definitive diagnosis (source: laboratory, patch test or histology)', tr='Kesin tanı (kaynak: laboratuvar, yama testi veya histoloji)', de='Gesicherte Diagnose (Quelle: Labor, Epikutantest oder Histologie)'), 'likely': dict(en='Most likely diagnosis (clinical, not proven by a test)', tr='En olası tanı (klinik; testle kanıtlanmamış)', de='Wahrscheinlichste Diagnose (klinisch, nicht durch einen Test gesichert)'), 'label': dict(en='Diagnosis taken from the source label only', tr='Tanı yalnızca kaynak etiketine dayanıyor', de='Diagnose nur nach Angabe der Quelle')}
IMGLEV = {'pref': dict(en='Insufficient image-based evidence', tr='Görüntüye dayalı kanıt yetersiz', de='Bildbasierte Evidenz unzureichend'), 'opt': dict(en='Image gives limited evidence', tr='Görüntü sınırlı kanıt veriyor', de='Bild liefert nur begrenzte Evidenz'), 'none': dict(en='Image supports a most likely diagnosis', tr='Görüntü en olası tanıyı destekliyor', de='Bild stützt eine wahrscheinlichste Diagnose')}
VCAT = {'A': 'A - histopathologically confirmed (as reported by the source)', 'B': 'B - laboratory, microbiological or patch test confirmation (as reported by the source)', 'C': 'C - clinical diagnosis; pending approval by two independent human clinicians', 'D': 'D - insufficient or uncertain verification'}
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
OLDUSE = 'disease-level background; bibliographic record verified in Europe PMC, full text not reviewed'
def refs_for(r):
    o = {}
    def add(p, use):
        m = meta[p]
        if m['pmid'] or m['doi']: o.setdefault(m['pmid'] or m['doi'], dict(m, use=use))
    for k in r['refs'] + NOTES[r['dx']]['refs']:
        if k in aud.M: add(aud.M[k], 'open-access full text searched and relevant passages read')
    for t in 'KPN':
        v = EV.get((r['dx'], t))
        if v and v[2]:
            for p in [v[1]] + [q[0][3:] for q in EXTRA.get((r['dx'], t), [])]: add(p, 'open-access full text searched and relevant passages read')
    for k in r['refs']:
        if k in REF and REF[k] not in o:
            x = refdb[REF[k]]; o[x[3]] = dict(title=x[0], journal=x[1], year=x[2], pmid=x[3], doi=x[4], use=OLDUSE)
    return list(o.values())
ATLAS = dict(etr='rosacea', acne='acne-vulgaris', ad='atopic-dermatitis', impetigo='impetigo', ih='infantile-hemangioma', seb='seborrheic-dermatitis', tcorp='tinea-corporis', tcap='tinea-capitis', pv='pityriasis-versicolor', pso='plaque-psoriasis', psopp='palmoplantar-psoriasis', lp='lichen-planus', acd='contact-dermatitis', ery='erysipelas', hz='herpes-zoster', scab='scabies', cscab='scabies', clm='cutaneous-larva-migrans', emig='erythema-migrans', aa='alopecia-areata', vit='vitiligo', gmult='erythema-multiforme', syph='secondary-syphilis', vlu='venous-leg-ulcer', cherry='cherry-angioma', sk='seborrheic-keratosis')
allcases = json.load(open(W + 'cases.json')); cl = allcases['cases']; cl = list(cl.values()) if isinstance(cl, dict) else cl
diseasecount = collections.Counter(c.get('diseaseId') for c in cl)
SKIN = {'N10': 'Source: African American patient', 'N19': 'Fitzpatrick III (source)', 'N39': 'Fitzpatrick I (source)', 'R10': 'Fitzpatrick II (source)', 'R11': 'Fitzpatrick IV (source)'}
IMGDED = dict(N44=5, N21=3, N27=2, N10=4, N05=2, N48=3, N40=1, N18=1, N16=1, N33=1, R03=2, R10=1)
IMGNOTE = dict(N44='Lesions are faint; a clearer view is desirable', N21='Slight blur', N27='Hairline shown at distance; perifollicular signs not visible', N10='Palms photographed from a distance; patterned clothing with lettering in frame', N05='Scale not visible at this size', N48='Lesion occupies a small part of the frame', N40='Vesicles not clearly visible', N33='Nails occupy the lower third', N16='Yellow cast in source', R03='Fine scale cannot be judged')
MINOR = {'N01', 'N02', 'N14', 'N16', 'N18', 'N21', 'N22', 'N35', 'N39', 'N44', 'R06', 'R07'}
def age(a):
    m = re.fullmatch(r'd(\d+)([mf])', a)
    if m: g = m[2] == 'f'; n = m[1]; return dict(en=f"{'Girl' if g else 'Boy'}, {n} days", tr=f"{'Kız' if g else 'Erkek'} bebek, {n} günlük", de=f"{'Mädchen' if g else 'Junge'}, {n} Tage")
    m = re.fullmatch(r'(\d+)m([mf])', a)
    if m: g = m[2] == 'f'; n = m[1]; return dict(en=f"{'Girl' if g else 'Boy'}, {n} months", tr=f"{'Kız' if g else 'Erkek'} bebek, {n} aylık", de=f"{'Mädchen' if g else 'Junge'}, {n} Monate")
    m = re.fullmatch(r'(\d+)([mfc-])', a)
    if m:
        n = int(m[1]); s = m[2]
        if s == 'c': return dict(en=f'Child, {n} years', tr=f'Çocuk, {n} yaşında', de=f'Kind, {n} Jahre')
        if s == '-': return dict(en=f'{n} years; sex not given', tr=f'{n} yaşında; cinsiyet belirtilmemiş', de=f'{n} Jahre; Geschlecht nicht angegeben')
        if n < 18: return dict(en=f"{'Girl' if s=='f' else 'Boy'}, {n} years", tr=f"{'Kız' if s=='f' else 'Erkek'} çocuk, {n} yaşında", de=f"{'Mädchen' if s=='f' else 'Junge'}, {n} Jahre")
        return dict(en=f"{'Woman' if s=='f' else 'Man'}, {n} years", tr=f"{'Kadın' if s=='f' else 'Erkek'}, {n} yaşında", de=f"{'Frau' if s=='f' else 'Mann'}, {n} Jahre")
    return {'ch': dict(en='Child; age not given', tr='Çocuk; yaş belirtilmemiş', de='Kind; Alter nicht angegeben'), 'cf': dict(en='Girl; age not given', tr='Kız çocuk; yaş belirtilmemiş', de='Mädchen; Alter nicht angegeben'), 'a-f': dict(en='Woman; age not given', tr='Kadın; yaş belirtilmemiş', de='Frau; Alter nicht angegeben'), 'e-f': dict(en='Older woman', tr='İleri yaşta kadın', de='Ältere Frau'), 'am': dict(en='Man; age not given', tr='Erkek; yaş belirtilmemiş', de='Mann; Alter nicht angegeben'), 'inf': dict(en='Infant', tr='Bebek', de='Säugling'), 'a-': dict(en='Age and sex not recorded', tr='Yaş ve cinsiyet kaydedilmemiş', de='Alter und Geschlecht nicht dokumentiert')}[a]
def agegroup(a, sid):
    if a in ('inf',) or re.fullmatch(r'\d+m[mf]|d\d+[mf]', a): return 'infant'
    if sid in MINOR or sid in MINOR_M: return 'child/adolescent'
    m = re.match(r'\d+', a)
    return 'not recorded' if a == 'a-' else 'older adult' if a == 'e-f' or (m and int(m[0]) >= 65) else 'adult'
def authors(pmc):
    s = open(f'{W}xml/PMC{pmc}.xml' if os.path.exists(f'{W}xml/PMC{pmc}.xml') else f'{W}xml3/{pmc}.xml', encoding='utf8').read(); s = s.split('</article-meta>')[0]; o = []
    for c in re.findall(r'<contrib [^>]*contrib-type="author".*?</contrib>', s, re.S):
        a = re.search(r'<surname>(.*?)</surname>', c, re.S); b = re.search(r'<given-names[^>]*>(.*?)</given-names>', c, re.S)
        if a: o.append(html.unescape(re.sub('<[^>]+>', '', (b[1] + ' ' if b else '') + a[1])))
    return o
def clean(s): return html.unescape(re.sub(r'<[^>]+>', '', html.unescape(s or ''))).strip()
def sha(p): return hashlib.sha256(open(p, 'rb').read()).hexdigest()
raw = []
for f in sorted(glob.glob(D + 'cases/drafts/b*.txt')):
    batch = int(re.search(r'b(\d+)', os.path.basename(f))[1]); cur = None
    for l in open(f, encoding='utf8'):
        l = l.rstrip('\n')
        if l.startswith('#'):
            m = l[1:].split('|'); cur = dict(sid=m[0], level=m[1], domain=m[2], dx=m[3], alts=m[4].split(','), conf=m[5], site=m[6], age=m[7], refs=m[8].split(','), ns=m[9].split(','), hi=m[10].split(','), insuf=m[11] == '1', ex=m[12] if len(m) > 12 else None, batch=batch, t={}); raw.append(cur)
        elif l: k, v = l.split('=', 1); cur['t'][k] = dict(zip(LG, [x.strip() for x in v.split('||')]))
BASE = {x['case_id']: x for x in csv.DictReader(open(D + 'validation/baseline_v2.3.0.csv', encoding='utf-8-sig'))}
MMETA = json.load(open(W + 'mmeta.json'))
os.makedirs(D + 'images', exist_ok=True)
for f in glob.glob(D + 'images/*.*'): os.remove(f)
cases = []; REG = []; IQ = []; CLAIM = []; ledger = []; lic = []; dupes = []; qual = []; queue = []; trans = {}
for n, r in enumerate(raw, 1):
    sid = r['sid']; cid = f'p23-{n:03d}'; new = sid[0] in 'NM'; t = r['t']; imgcmp = None
    if sid[0] == 'M':
        c = mcrop[sid]; i = evsrc.info(mfig[sid]); pmc, fig = mfig[sid].split('|'); au = authors(pmc); img = f'{cid}.jpg'; shutil.copy(f'{W}crops4/{sid}.jpg', D + 'images/' + img)
        cap = clean(i['cap']); ctext = ' | '.join(clean(x) for x in i['con'] if not re.search('CT scans|Inclusion criteria', x)); m = meta.get(pmc) or MMETA[pmc]; src = glob.glob(W + c['file'])[0]; full = c['box'] == [0, 0, c['sw'], c['sh']]
        assert any('/by/4.0' in h for h in i['hr']) and not any(re.search('by-n|by-sa|nd/', h) for h in i['hr']), (sid, i['hr'])
        s = dict(origin='new', title=m['title'], journal=clean(i['j']), year=m['year'], doi=i['doi'], pmid=m['pmid'], pmcid='PMC' + pmc, figure='Figure ' + fig, publicationUrl='https://doi.org/' + i['doi'], articleUrl=f'https://pmc.ncbi.nlm.nih.gov/articles/PMC{pmc}/', imageUrl=f'https://pmc.ncbi.nlm.nih.gov/articles/PMC{pmc}/', authors=au, license='CC BY 4.0', licenseUrl='https://creativecommons.org/licenses/by/4.0/', licenseEvidence=(clean(i['lic']) or 'license element links to CC BY 4.0')[:400], thirdParty='figure caption contains a reuse or permission notice: check' if re.search(r'reproduc|permission|courtesy|adapted from|reprinted', cap, re.I) else 'no third-party or reuse notice in the figure caption', consent=ctext, width=c['w'], height=c['h'], sourceWidth=c['sw'], sourceHeight=c['sh'], cropBox=c['box'], sourceSha256=sha(src), outputSha256=sha(D + 'images/' + img), modifications=('Full frame kept' if full else f"Cropped to pixel box {c['box']}") + '; re-encoded as JPEG, metadata removed; no colour change, retouching, resizing or generative processing')
        attr = f"{au[0]}{' et al.' if len(au) > 1 else ''} {s['title']}. {s['journal']}. {s['year']}. doi:{s['doi']}. {s['figure']}. CC BY 4.0. {'' if full else 'Cropped. '}Metadata removed."; existing = None
        imgcmp = dict(v230='', final=f"{c['w']}x{c['h']}", source=f"{c['sw']}x{c['sh']}", method='publisher original from the PMC open-access store' if '/' not in c['src'] else 'image embedded in the publisher PDF', note='PDF checked as well: no larger version')
    elif new:
        c = crops[sid]; pmc, fig = c['src'].split(':'); a = art[pmc]; au = authors(pmc)
        fg = next((x for x in a['figs'] if re.sub(r'\D', '', x['label'] or '') == fig), {}); cap = clean(fg.get('caption'))
        img = f'{cid}.jpg'; shutil.copy(f'{W}crops/{sid}.jpg', D + 'images/' + img)
        cons = [clean(x) for x in a['consent']]; ctext = ' | '.join(cons)
        s = dict(origin='new', title=clean(a['title']), journal=a['journal'], year=a['year'], doi=a['doi'], pmid=a['pmid'], pmcid='PMC' + pmc, figure=fg.get('label') or f'Figure {fig}', publicationUrl='https://doi.org/' + a['doi'], articleUrl=f'https://pmc.ncbi.nlm.nih.gov/articles/PMC{pmc}/', imageUrl=c['url'], authors=au, license='CC BY 4.0', licenseUrl='https://creativecommons.org/licenses/by/4.0/', licenseEvidence=clean(a['lictext'])[:400], thirdParty='figure caption contains a reuse or permission notice: check' if re.search(r'reproduc|permission|courtesy|adapted from|reprinted', cap, re.I) else 'no third-party or reuse notice in the figure caption', consent=ctext, width=c['w'], height=c['h'], sourceWidth=c['sw'], sourceHeight=c['sh'], cropBox=c['box'], sourceSha256=c['ssha'], outputSha256=c['osha'], modifications=('Re-encoded as JPEG, metadata removed; full frame kept' if c['full'] else f"Cropped to pixel box {c['box']}; re-encoded as JPEG, metadata removed") + '; no colour change, retouching or generative processing')
        assert a['lic4'] and not a['licbad'], sid
        x = hires[sid]; imgcmp = dict(v230=f"{c['w']}x{c['h']}", final=f"{c['w']}x{c['h']}", source=f"{c['sw']}x{c['sh']}", method='unchanged', note='Publisher PDF checked: no larger usable version')
        if x['how'] != 'unchanged':
            shutil.copy(f'{W}hr/{sid}.jpg', D + 'images/' + img); from PIL import Image; w2, h2 = Image.open(D + 'images/' + img).size; pf = glob.glob(W + 'pdf/x/' + x['pdf'])[0]; Image.MAX_IMAGE_PIXELS = None; pw, ph = Image.open(pf).size; icc = 'ICC' in x['how']
            s.update(width=w2, height=h2, sourceWidth=pw, sourceHeight=ph, cropBox='see modifications', sourceSha256=sha(pf), outputSha256=sha(D + 'images/' + img), modifications='Taken at original resolution from the image embedded in the publisher PDF; same view as version 2.3.0' + ('; cropped' if not c['full'] and 'panel' not in x['how'] else '') + ('; CMYK data converted to sRGB with an ICC profile, a technical colour-space conversion' if icc else '') + '; re-encoded as JPEG, metadata removed; no resampling, enhancement, retouching or generative processing')
            imgcmp.update(final=f'{w2}x{h2}', source=f'{pw}x{ph}', method=x['how'], note=f"Same picture verified against version 2.3.0 (similarity {x['sim']})")
        attr = f"{au[0]}{' et al.' if len(au) > 1 else ''} {s['title']} {a['journal']}. {a['year']}. doi:{a['doi']}. {s['figure']}. CC BY 4.0. {'Cropped. ' if not c['full'] else ''}Metadata removed."
        existing = None
    else:
        x = reuse[r['ex']]; im = x['images'][0]; src = REPO + im['src']; existing = x['id']; ext = os.path.splitext(src)[1]; img = cid + ext
        shutil.copy(src, D + 'images/' + img); ctext = im['consentBasis']
        s = dict(origin='existing Docutis record ' + x['id'], title=im.get('source', ''), journal='', year='', doi=(re.search(r'doi\.org/(.+)$', im['sourceUrl']) or [None, ''])[1], pmid='', pmcid='', figure='see existing record', publicationUrl=im['sourceUrl'], articleUrl=im['sourceUrl'], imageUrl=im['sourceUrl'], authors=[im.get('creator', '')], license=im['license'], licenseUrl=im.get('licenseUrl', ''), licenseEvidence='Licence recorded in the existing production record', thirdParty='as recorded in the production record', consent=ctext, width=im['dimensions']['width'], height=im['dimensions']['height'], sourceWidth='', sourceHeight='', cropBox=None, sourceSha256=sha(src), outputSha256=sha(src), modifications='Existing repository file, unchanged. Earlier changes: ' + (im.get('modificationsNotes') or im.get('modificationStatus') or 'none recorded'))
        attr = im.get('attribution', '')
        o = reopened[sid]
        if 'isic' in o: s['licenseEvidence'] = f"ISIC API re-opened {ACCESS}: copyright_license \"{o['isic']['copyright_license']}\" (no version), attribution \"{o['isic']['attribution']}\""; s['thirdParty'] = 'dataset image; no third-party notice'; s['consent'] = ctext = {'R10': 'Data descriptor (doi:10.1038/s41597-023-02630-0): the IRB approved publication of the images under a CC BY license and waived individual consent.', 'R11': 'Data descriptor (doi:10.1016/j.dib.2020.106221): "all data is collected under patient consent and the patients privacy is completely preserved".'}[sid]
        else: assert any('by/4.0' in q for q in o['license']); s['licenseEvidence'] = f'Article XML re-opened {ACCESS}: ' + o['lictext'][:300]; s['thirdParty'] = 'figure caption contains a reuse or permission notice: check' if o['third'] else 'no third-party or reuse notice in the figure caption'; s['consent'] = ctext = o['consent']; s['pmcid'] = 'PMC' + o['pmc']; s['figure'] = 'Figure ' + o['fig']
        imgcmp = dict(v230=f"{s['width']}x{s['height']}", final=f"{s['width']}x{s['height']}", source='', method='existing repository file, unchanged', note='')
    mside = min(s['width'], s['height']); lowres = mside < 300
    lt, flag = rules.light(sid); flag = flag or None; gate = {'GREEN': 'pass', 'YELLOW': 'clarify', 'RED': 'quarantined'}[lt]
    vc = 'D' if sid == 'R10' else {'histo': 'A', 'lab': 'B', 'patch': 'B', 'derm': 'C', 'clin': 'C', 'expert': 'D'}[r['conf']]
    now = r['conf'] in ('histo', 'lab'); pathway = vc
    named = sid not in NOIMG and sid not in ('R10', 'R11', 'M08', 'M35', 'M47')
    minor = sid in MINOR or sid in MINOR_M
    ident = 'moderate: part of a face, human decision needed' if sid in MODERATE else 'low: no recognisable face, name, tattoo or label' + ('; ear or head outline visible' if sid in ('N28', 'N18', 'N07', 'N02', 'M09', 'M16', 'M45') else '') + ('; minor' if minor else '')
    consentReg = dict(light=lt, copyrightLicence=s['license'], figureException=s['thirdParty'], publicationConsent={'R10': 'waived by ethics board', 'R03': 'not stated (study participation only)', 'R05': 'not stated (study participation only)', 'R11': 'data collection under consent; publication not named', 'M08': 'research and medical education use', 'M35': 'scope not stated', 'M47': 'scientific use'}.get(sid, 'stated'), explicitImageConsent='yes' if named and lt != 'RED' else 'unclear' if lt == 'RED' and sid != 'R10' or sid in ('M08', 'M35', 'M47') else 'no', identifiabilityRisk=ident, secondaryReuse={'GREEN': 'CC BY 4.0 permits reuse with attribution; consent names images. Suitable for final human review.', 'YELLOW': 'Licence permits reuse, but consent or identifiability needs clarification first.', 'RED': 'Do not reuse until clarified in writing.'}[lt], openQuestions=flag or 'none known')
    role, resolve = UNC.get(sid, ('typical', None)); assert (role != 'typical') == r['insuf'], sid
    offered = role in ('pref', 'opt')
    # deterministic, balanced answer position
    keys = r['alts'][:]; keys.insert((n * 7 // 3) % 4, r['dx'])
    assert len({DX[k]['en'] for k in keys}) == 4, (sid, keys)
    ev = dict(histo=25, lab=25, patch=24, derm=21, clin=19, expert=16)[r['conf']] - (2 if sid in ('N10', 'N46') else 0) - (3 if sid == 'R10' else 0)
    iq = (20 if mside >= 600 else 18 if mside >= 450 else 16 if mside >= 350 else 14 if mside >= 300 else 11) - (IMGDED | IMGDED_M).get(sid, 0)
    v3 = [rules.verdict(r['dx'], t_) for t_ in 'KPN']; dd = 14; rs = 15 if set(v3) == {'supported'} else 14 if 'not located' not in v3 else 13; ml = 8; md = {'GREEN': 10, 'YELLOW': 8, 'RED': 7}[lt]; itg = 5 if now else 3
    tot = ev + iq + dd + rs + ml + md + itg
    focus = [dict(compareWith=k, name=DX[k], feature=t[f'A{i+1}']) for i, k in enumerate(r['alts'])]
    did = ATLAS.get(r['dx']); atl = dict(diseaseId=did, existingLibraryCases=diseasecount.get(did, 0) if did else 0, note='Matches an existing disease ID' if did and diseasecount.get(did) else 'No existing disease ID; an Atlas entry would be needed')
    rec = dict(caseId=cid, stagingBatch=r['batch'], existingCaseId=existing, reviewStatus='draft awaiting clinician review', diagnosisKey=r['dx'], diagnosis=DX[r['dx']], diseaseClassification=r['domain'], clinicalCategory=DOMAIN[r['domain']], difficulty=r['level'], difficultyLabel=LEVEL[r['level']], anatomicalSite=SITE[r['site']], patient=age(r['age']), ageGroup=agegroup(r['age'], sid), minor=minor, documentedSkinType=(SKIN | SKIN_M).get(sid), confirmation=dict(method=r['conf'], label=CONF[r['conf']], meetsCurrentProductionRule=now, verificationCategory=vc, verificationLabel=VCAT[vc], note=VNOTE.get(sid, ''), clinicianApprovals=0), image=dict(file='images/' + img, width=s['width'], height=s['height'], lowResolution=lowres, note=(IMGNOTE | IMGNOTE_M).get(sid, '')), neutralAlt={'en': 'Clinical photograph: ' + SITE[r['site']]['en'], 'tr': 'Klinik fotoğraf: ' + SITE[r['site']]['tr'], 'de': 'Klinisches Foto: ' + SITE[r['site']]['de']}, options=[dict(key=k, name=DX[k], correct=k == r['dx']) for k in keys], proposeInsufficientInformationOption=offered, uncertainty=dict(role=role, sourceCertainty=CERT['definitive' if vc in 'AB' else 'likely' if vc == 'C' else 'label'], imageEvidence=IMGLEV['none' if role == 'typical' else role], resolve=resolve), content=dict(visibleMorphology=t['F'], sourceDiagnosticFindings=t['C'], draftInterpretation=t['W'], alternatives=focus, nonSpecificFindings=[NONSPEC[k] for k in r['ns']], photographCannotDetermine=t['L'], helpfulAdditionalInformation=[HELP[k] for k in r['hi']], takeHome=t['T'], commonPitfall=note(r, 'P'), nextStep=note(r, 'N')), atlasRelationship=atl, focusRelationship=dict(suggestedPairs=[f"{r['dx']} vs {k}" for k in r['alts']]), references=refs_for(r), source=s, attribution=attr, spoilerPolicy='Show attribution, source title and licence link only after the answer; file name, alt text and context are neutral', gates=dict(licence='pass', provenance='pass', privacy=ident, consent=gate, consentFlag=flag), consentRegister=consentReg, quality=dict(evidence=ev, image=iq, differential=dd, reasoning=rs, multilingual=ml, metadata=md, integration=itg, total=tot, note='internal score, not clinical validation'))
    rec['excluded'] = EXCLUDED.get(sid)
    rec['takeHomeEvidence'] = None if rec['excluded'] else dict(judgement='supported', sources=th_sources(f'{n:03d}', r['dx']))
    if 'P' in t: rec['pitfallEvidence'] = dict(judgement='supported', sources=th_sources(f'{n:03d}P', r['dx']))
    cases.append(rec)
    trans[cid] = {g: {UI['h1'][g]: DX[r['dx']][g], UI['h2'][g]: t['F'][g], UI['h3'][g]: t['W'][g] + ' ' + t['C'][g], UI['h4'][g]: [DX[k][g] + ': ' + t[f'A{i+1}'][g] for i, k in enumerate(r['alts'])], UI['h5'][g]: t['L'][g], UI['h6'][g]: t['T'][g], UI['pit'][g]: note(r, 'P')[g], UI['nxt'][g]: NOTES[r['dx']]['N'][LG.index(g)], **({UI['res'][g]: resolve[g]} if resolve else {}), 'status': UI['draft'][g]} for g in LG}
    base = dict(case_id=cid, existing_case_id=existing or '')
    ledger.append(dict(base, original_image_url=s['imageUrl'], publication_url=s['publicationUrl'], article_url=s['articleUrl'], authors='; '.join(s['authors']), photographer='not named in source', article_title=s['title'], journal=s['journal'], year=s['year'], figure=s['figure'], doi=s['doi'], pmid=s['pmid'], pmcid=s['pmcid'], licence=s['license'], licence_url=s['licenseUrl'], attribution=attr, modification_history=s['modifications'], access_date=ACCESS if new else 'see production record', source_pixels=f"{s['sourceWidth']}x{s['sourceHeight']}" if new else '', output_pixels=f"{s['width']}x{s['height']}", source_sha256=s['sourceSha256'], output_sha256=s['outputSha256'], stored='private package only'))
    full_reg = dict(base, light=lt, copyright_licence=s['license'], licence_evidence=s['licenseEvidence'], figure_specific_exception=s['thirdParty'], publication_consent=consentReg['publicationConsent'], explicit_image_consent=consentReg['explicitImageConsent'], consent_statement=ctext, minor='yes' if minor else 'no', identifiability_risk=ident, secondary_reuse_assessment=consentReg['secondaryReuse'], open_legal_or_privacy_questions=flag or 'none known', source_reopened=ACCESS, human_decision='')
    REG.append(full_reg); lic.append({**{k: v for k, v in full_reg.items() if k not in ('consent_statement', 'licence_evidence')}, 'open_legal_or_privacy_questions': 'yes; wording in the private register' if flag else 'none known'})
    IQ.append(dict(base, size_v2_3_0=imgcmp['v230'], size_v2_3_1=imgcmp['final'], short_edge_before=min(map(int, imgcmp['v230'].split('x'))) if imgcmp['v230'] else '', short_edge_now=mside, source_file_pixels=imgcmp['source'], method=imgcmp['method'], reached_600='yes' if mside >= 600 else 'no', low_resolution='yes' if lowres else 'no', upscaling='no', enhancement='no', note=imgcmp['note']))
    for t_, txt in (('F', 'visible finding (case)'), ('C', 'source finding (case)'), ('W', 'reasoning (general)'), ('A1', 'alternative 1'), ('A2', 'alternative 2'), ('A3', 'alternative 3'), ('L', 'limitation'), ('T', 'take-home message')):
        k = r['alts'][int(t_[1]) - 1] if t_[0] == 'A' else r['dx']
        st = 'described from the photograph; clinician to check against the image' if t_ == 'F' else 'documented in the image source; read there' if t_ == 'C' else ('typical picture of this diagnosis: ' + rules.verdict(k, 'K') if (k, 'K') in EV else 'distinguishing feature: ' + ALT[DX[k]['en']][0] if DX[k]['en'] in ALT else 'not checked in full text; clinician to confirm') if t_ in ('W', 'A1', 'A2', 'A3') else 'inference from the photograph' if t_ == 'L' else 'not checked: case excluded from the pool' if rec['excluded'] else 'checked against full text: ' + rec['takeHomeEvidence']['judgement']
        CLAIM.append(dict(base, field=txt, concerns=DX[k]['en'], text_en=t[t_]['en'], status=st))
    if new:
        d = [0, *mdup[sid]] if sid[0] == 'M' else dup[sid]; dupes.append(dict(item=cid, compared_with=d[2], method='pHash incl. mirrored, distance of 64', phash_distance=d[1], sha256_match='yes' if d[3] else 'no', decision='not a duplicate', note='Nearest file of all repository and staged images; unrelated on source comparison' ))
    qual.append(dict(base, **{k: v for k, v in rec['quality'].items() if k != 'note'}, target_90='met' if tot >= 90 else 'not met', light=lt, low_resolution='yes' if lowres else 'no', image_note=rec['image']['note']))
    b0 = BASE.get(cid); qual[-1].update(before_v2_3_0=b0['total'] if b0 else '', change=tot - int(b0['total']) if b0 else '')
    issues = ([f'Consent or privacy: {flag}'] if flag else []) + (['Higher-resolution original not available'] if lowres else []) + ([rec['image']['note']] if rec['image']['note'] else []) + ([VNOTE[sid]] if sid in VNOTE else []) + (['Uncertainty: "image alone is insufficient" is proposed as the defensible image-only answer'] if role == 'pref' else [])
    pr = 8 if rec['excluded'] else 9 if lt == 'RED' else 1 if lt == 'GREEN' and vc in 'AB' and not lowres else 2 if lt == 'GREEN' and vc == 'C' and not lowres else 3
    queue.append(dict(base, diagnosis_in_source=DX[r['dx']]['en'], category=r['domain'], verification=vc, light=lt, approvals_needed=2 if vc == 'C' else 'further verification first' if vc == 'D' else 1, priority='excluded' if pr == 8 else 'quarantined' if pr == 9 else pr, issues='; '.join(issues) or 'none known', check_photo='', check_options='', check_en='', check_tr='', check_de='', reviewer_1='', decision_1='', date_1='', reviewer_2='', decision_2='', date_2='', status='excluded from the candidate pool; history kept' if rec['excluded'] else 'quarantined; no review requested' if lt == 'RED' else 'draft awaiting clinician review'))
# same rubric and weights as v2.3.0; only image size, reference support and consent clarity may move a score
# publication-level duplicate check against production files
prod = ''
for f in glob.glob(REPO + '*.js') + glob.glob(REPO + 'case-chunks/*.js') + glob.glob(REPO + '*.json'): prod += open(f, encoding='utf8', errors='ignore').read().lower()
hits = [(c['caseId'], c['source']['doi']) for c in cases if c['source']['origin'] == 'new' and (c['source']['doi'].lower() in prod or c['source']['pmcid'].lower() + '"' in prod or c['source']['pmcid'].lower() + '/' in prod)]
print('publication already in production:', hits)
dois = collections.Counter(c['source']['doi'] for c in cases if c['source']['origin'] == 'new'); print('articles used more than once:', {k: v for k, v in dois.items() if v > 1}); assert len({(c['source']['doi'], c['source']['figure'], c['source']['outputSha256']) for c in cases}) == len(cases)
for a, b in (('case-b20261202-12', 'case-g26-01'), ('case-b20261202-13', 'case-g26-02')): dupes.append(dict(item=a, compared_with=b, method='source record and visual comparison', phash_distance='', sha256_match='', decision='existing-library duplicate', note='Same source lesion in two production records; report to owner, not changed here'))
def wcsv(p, rows):
    with open(D + p, 'w', newline='', encoding='utf-8-sig') as f:
        w = csv.DictWriter(f, rows[0].keys()); w.writeheader(); w.writerows(rows)
wcsv('IMAGE_SOURCE_LEDGER.csv', ledger); wcsv('LICENSE_AND_CONSENT_AUDIT.csv', lic); wcsv('DUPLICATE_REPORT.csv', dupes); wcsv('QUALITY_ASSESSMENT.csv', qual); os.makedirs(D + 'private', exist_ok=True); wcsv('private/CLINICAL_REVIEW_QUEUE_FULL.csv', queue); wcsv('CLINICAL_REVIEW_QUEUE.csv', [{**q, 'issues': re.sub(r'Consent or privacy: .*?(?=; Higher-res|; Biopsy|; Uncertainty|$)', 'Consent or privacy question open (private register)', q['issues'])} for q in queue]); wcsv('IMAGE_QUALITY_COMPARISON.csv', IQ)
os.makedirs(D + 'private', exist_ok=True); wcsv('private/CONSENT_LICENCE_EVIDENCE_REGISTER.csv', REG); wcsv('private/CASE_CLAIM_AUDIT.csv', CLAIM)
KTXT = {'K': 'Typical morphology or defining feature of the diagnosis', 'P': 'Common pitfall', 'N': 'Next diagnostic step'}; mref = []
def more(z): return ' || '.join(f"{q[3]} {q[4]} {q[5]}, doi:{q[2]}: {q[6]}" for q in z)
for dx in sorted({r['dx'] for r in raw}):
    for t_ in 'KPN':
        v = EV.get((dx, t_)); vd = rules.verdict(dx, t_); m = meta[v[1]] if v and v[2] else {}
        mref.append(dict(diagnosis=DX[dx]['en'], claim_type=KTXT[t_], claim_en=NOTES[dx][t_][0] if t_ in 'PN' else KTXT['K'], judgement=vd, reference=f"{m['title']}. {m['journal']} {m['year']}" if m and vd != 'not located' else '', pmid=m.get('pmid', '') if vd != 'not located' else '', doi=m.get('doi', '') if vd != 'not located' else '', passage=(v[2][:440] if v and v[2] and vd != 'not located' else ''), further_evidence=more(EXTRA.get((dx, t_), [])), action='clinician to confirm' if vd == 'supported' else 'clinician to confirm and add a source'))
core = len(mref)
for k_, (vd_, z_, *x_) in ALT.items():
    if not k_.startswith('NL:'): mref.append(dict(diagnosis=k_, claim_type='Distinguishing feature as alternative diagnosis', claim_en=' / '.join(dict.fromkeys(x['text_en'] for x in CLAIM if x['concerns'] == k_)), judgement=vd_, reference=f'{z_[3]} {z_[4]} {z_[5]}' if z_ else '', pmid=z_[1] if z_ else '', doi=z_[2] if z_ else '', passage=z_[6][:440] if z_ else '', further_evidence=more(x_[0] if x_ else []), action='clinician to confirm' if vd_ == 'supported' else 'clinician to confirm and add a source'))
wcsv('private/MEDICAL_REFERENCE_AUDIT.csv', mref)
TE = [dict(case_id=c['caseId'], diagnosis=c['diagnosis']['en'], field=f_, text_en=c['content'][k_]['en'], text_tr=c['content'][k_]['tr'], text_de=c['content'][k_]['de'], judgement=c[e_]['judgement'], sources=' || '.join(z['reference'] + ' doi:' + z['doi'] for z in c[e_]['sources']), passages=' || '.join(z['passage'] for z in c[e_]['sources']), judged_by='AI-assisted full-text check; clinician confirmation pending') for c in cases for f_, k_, e_ in (('take-home message', 'takeHome', 'takeHomeEvidence'), ('common pitfall (case wording)', 'commonPitfall', 'pitfallEvidence')) if c.get(e_)]
wcsv('private/TAKE_HOME_EVIDENCE_AUDIT.csv', TE)
rej = []; RJ = {x['pmc'][3:]: x for x in json.load(open(W + 'cand3.json'))}
for l in open(D + 'rejected/rejected_input.txt', encoding='utf8'):
    if l.strip():
        i, topic, status, why = [x.strip() for x in l.split('|')]; a = art.get(i.split(':')[0]) or RJ.get(i.split(':')[0], {})
        rej.append(dict(pmcid='PMC' + i.split(':')[0], figure=i.split(':')[1] if ':' in i else '', title=clean(a.get('title', '')), doi=a.get('doi', ''), topic=topic, status=status, reason=why, image_stored='no'))
rej += [dict(pmcid=c['source']['pmcid'], figure=c['source']['figure'], title=c['source']['title'], doi=c['source']['doi'], topic='phase 2.3.3 owner decision', status='excluded', reason=c['caseId'] + ': ' + c['excluded'], image_stored='private archive only') for c in cases if c['excluded']]
wcsv('REJECTED_CANDIDATES.csv', rej)
json.dump(dict(schema='docutis-phase23-staging/2', version=VERSION, generated=ACCESS, reviewStatus='draft awaiting clinician review', cases=cases), open(D + 'CANDIDATE_CASES.json', 'w'), ensure_ascii=False, indent=1)
json.dump(dict(reviewStatus='draft awaiting clinician review', cases=trans), open(D + 'TRILINGUAL_CASE_CONTENT.json', 'w'), ensure_ascii=False, indent=1)
open(D + 'preview/data.js', 'w').write('window.P23=' + json.dumps(dict(cases=cases, ui=UI), ensure_ascii=False).replace('</', '<\\/') + ';')
C = collections.Counter
def stats(cs):
    g = lambda f: sum(bool(f(c)) for c in cs); L = lambda c: c['consentRegister']['light']; V = lambda c: c['confirmation']['verificationCategory']
    return dict(total=len(cs), diagnoses=len({c['diagnosis']['en'] for c in cs}), verification=C(map(V, cs)), light=C(map(L, cs)), awaitingClinician=g(lambda c: L(c) != 'RED'), privacyBlocked=g(lambda c: L(c) == 'RED' and not c['excluded']), excluded=g(lambda c: c['excluded']), pool=g(lambda c: not c['excluded']), needsClarification=g(lambda c: L(c) == 'YELLOW'), lowres=[c['caseId'] for c in cs if c['image']['lowResolution']], shortEdge600=g(lambda c: min(c['image']['width'], c['image']['height']) >= 600), q90=g(lambda c: c['quality']['total'] >= 90), qmin=min(c['quality']['total'] for c in cs), qmax=max(c['quality']['total'] for c in cs), qmean=round(sum(c['quality']['total'] for c in cs) / len(cs), 1), eligibleAB=g(lambda c: L(c) == 'GREEN' and V(c) in 'AB' and not c['image']['lowResolution']), eligibleC=g(lambda c: L(c) == 'GREEN' and V(c) == 'C' and not c['image']['lowResolution']), domain=C(c['diseaseClassification'] for c in cs), difficulty=C(c['difficulty'] for c in cs), age=C(c['ageGroup'] for c in cs), skinDocumented=C(c['documentedSkinType'] for c in cs if c['documentedSkinType']))
old, nw = cases[:60], cases[60:]
summ = dict(version=VERSION, all=stats(cases), revised60=stats(old), new50=stats(nw), before60=dict(q90=sum(int(x['total']) >= 90 for x in BASE.values()), mean=round(sum(int(x['total']) for x in BASE.values()) / 60, 1)), uncertainty=C(c['uncertainty']['role'] for c in cases), claims=C(x['judgement'] for x in mref[:core]), claimsAlternatives=C(x['judgement'] for x in mref[core:]), answerPos=C([o['correct'] for o in c['options']].index(True) for c in cases), newDiagnosesVsOld=len({c['diagnosis']['en'] for c in nw} - {c['diagnosis']['en'] for c in old}), noExistingDisease=sorted({c['diagnosis']['en'] for c in cases if not c['atlasRelationship']['existingLibraryCases']}), rejected=C(x['status'] for x in rej), prio=C(str(q['priority']) for q in queue), thirdParty=[c['caseId'] for c in cases if 'check' in c['source']['thirdParty']], publishedCases=0)
json.dump(summ, open(D + 'reports/summary.json', 'w'), ensure_ascii=False, indent=1); print(json.dumps(summ, ensure_ascii=False))
