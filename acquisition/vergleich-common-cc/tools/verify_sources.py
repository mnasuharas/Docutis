"""Re-reads every selected article: licence link, consent sentence, third-party wording in the legend, retraction or correction notes. Writes verified.json."""
import gzip, html, re, sys
from concurrent.futures import ThreadPoolExecutor
from common import *
ROOT = pathlib.Path(__file__).resolve().parents[1]
rows = [dict(zip(h, l.split('|'))) for h in [open(ROOT / 'data/candidates.tsv').readline().strip().split('|')] for l in open(ROOT / 'data/candidates.tsv').read().splitlines()[1:]]
IMG = r'image|photo|picture|figure|illustration'
def xml(pmc): return gzip.open(next((WORK / 'xml').glob(pmc + '*')), 'rt', encoding='utf8', errors='ignore').read()
def plain(s): return re.sub(r'\s+', ' ', html.unescape(re.sub(r'<[^>]+>', ' ', s))).strip()
# sentences the splitter cuts badly: start of the consent sentence, read by hand
FIX = {'PMC10373319': 'The patient gave full informed consent on the use', 'PMC6677688': 'Informed consent was obtained from the patient in the presence', 'PMC8036126': 'Written informed consent was obtained from the patient for publication of their case report',
       'PMC12925556': 'Written informed consent was obtained from the patient for publication of this case report and accompanying clinical images', 'PMC12701944': 'Patient’s consent for the use of images and content for publication'}
def one(pmc):
    x = xml(pmc); lic = ' '.join(re.findall(r'<license.*?</license>', x, re.S)) or x[:20000]
    links = sorted(set(re.findall(r'creativecommons\.org/[a-z]+/[a-z0-9-]+/[\d.]+', x[:x.find('<body')] if '<body' in x else lic)))
    body = plain(re.sub(r'<ref-list.*?</ref-list>', ' ', x, flags=re.S))
    sent = [s for s in re.split(r'(?<=[.;:?]) (?=[A-Z(])', body) if re.search('consent', s, re.I) and re.search(IMG, s, re.I) and re.search(r'obtain|given|gave|provid|sign|agree|received|attest', s, re.I) and not re.search(r'waived by all', s)]
    sent.sort(key=lambda s: (not re.search('publi', s, re.I), not re.search('written', s, re.I), len(s)))
    if pmc in FIX:
        s = next(s for s in [body[m.start():m.start() + 400] for m in re.finditer(re.escape(FIX[pmc]), body)]); sent = [re.split(r'(?<=[.]) (?=[A-Z])', s)[0]]
    q = urllib.parse.quote(f'PMCID:{pmc}'); e = {}
    for _ in range(4):
        r = json.loads(get(f'{REST}search?query={q}&resultType=core&format=json') or b'{}'); e = next((z for z in r.get('resultList', {}).get('result') or [] if z.get('pmcid') == pmc), {})
        if e.get('doi'): break
        time.sleep(2)
    return pmc, {'licenceLinks': links, 'consent': sent[0][:420] if sent else '', 'pubTypes': (e.get('pubTypeList') or {}).get('pubType'), 'corrections': [(c.get('type'), c.get('reference')) for c in ((e.get('commentCorrectionList') or {}).get('commentCorrection') or [])], 'epmcLicence': e.get('license'), 'title': e.get('title'), 'authors': e.get('authorString'), 'journal': ((e.get('journalInfo') or {}).get('journal') or {}).get('title'), 'year': e.get('pubYear'), 'doi': e.get('doi')}
with ThreadPoolExecutor(8) as ex: v = dict(ex.map(one, sorted({r['pmcid'] for r in rows})))
S = {a['pmc']: a for a in load('screened.json')}
for p, d in v.items():  # a few records are not yet complete in the search index: take the article XML
    if not d['doi']: a = S[p]; d.update(title=a['title'], authors=', '.join(a['authors']) + '.', journal=a['journal'], year=a['year'], doi=a['doi'], metadataFrom='article XML')
save('verified.json', v)
print(len(rows), 'photos', len(v), 'articles')
for p, d in v.items():
    bad = []
    if d['licenceLinks'] != ['creativecommons.org/licenses/by/4.0']: bad.append(('LIC', d['licenceLinks'], d['epmcLicence']))
    if not d['consent']: bad.append('NO CONSENT')
    if d['corrections'] or any('etract' in str(t) or 'rratum' in str(t) for t in d['pubTypes'] or []): bad.append((d['corrections'], d['pubTypes']))
    if not d['doi']: bad.append('NO META')
    if bad: print(p, bad)
