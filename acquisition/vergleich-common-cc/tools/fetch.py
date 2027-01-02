"""Full text (JATS XML) of every hit from the PMC open-data bucket. Keeps licence, consent sentences, legends and case facts in articles.jsonl."""
import gzip, json, re, sys, threading, time
import xml.etree.ElementTree as ET
from concurrent.futures import ThreadPoolExecutor
from common import *
XL = '{http://www.w3.org/1999/xlink}href'
norm = lambda s: re.sub(r'\s+', ' ', s or '').strip()
text = lambda e: norm(' '.join(e.itertext())) if e is not None else ''
CONSENT = re.compile(r'consent', re.I)
def sentences(t): return re.split(r'(?<=[.;!?])\s+(?=[A-Z(])', t)
def xml_of(pmc):
    f = WORK / 'xml' / (pmc + '.xml.gz')
    if f.exists(): return gzip.decompress(f.read_bytes()), None
    b = get(f'{S3}{pmc}.1/{pmc}.1.xml')
    v = 1
    if b is None:
        k = re.findall(r'<Key>([^<]+\.xml)</Key>', (get(f'{S3}?list-type=2&prefix={pmc}.') or b'').decode())
        if not k: return None, None
        b = get(S3 + k[-1]); v = int(re.search(r'\.(\d+)/', k[-1])[1])
    return b, v
def parse(pmc, b):
    r = ET.fromstring(b)
    art = r if r.tag == 'article' else r.find('.//article')
    meta = art.find('.//article-meta')
    lic = meta.find('.//license')
    links = [e.get(XL) for e in (lic.iter() if lic is not None else []) if e.get(XL)] + [text(e) for e in meta.iter() if e.tag.endswith('license_ref')]
    names = [' '.join(filter(None, [text(n.find('given-names')), text(n.find('surname'))])) for c in meta.findall('.//contrib') if c.get('contrib-type', 'author') == 'author' for n in c.findall('.//name')]
    years = [text(y) for y in meta.findall('./pub-date/year')]
    figs = []
    for f in art.iter('fig'):
        figs.append({'id': f.get('id'), 'label': text(f.find('label')), 'caption': text(f.find('caption')), 'files': [g.get(XL) for g in f.iter('graphic') if g.get(XL)], 'attrib': text(f.find('attrib')), 'permissions': text(f.find('permissions'))})
    full = text(art)
    cons = [s[:700] for s in sentences(full) if CONSENT.search(s)][:12]
    body = text(art.find('body'))
    return {'pmc': pmc, 'type': art.get('article-type'), 'title': text(meta.find('.//article-title')), 'journal': text(art.find('.//journal-title')),
      'doi': next((text(i) for i in meta.findall('article-id') if i.get('pub-id-type') == 'doi'), None), 'year': min(years) if years else None, 'authors': names,
      'holder': text(meta.find('.//copyright-holder')) or text(meta.find('.//copyright-statement')), 'license': text(lic), 'links': sorted(set(links)), 'consent': cons, 'figs': figs,
      'abstract': text(meta.find('abstract'))[:1500], 'ages': re.findall(r'\b\d{1,3}[- ]?(?:year|month|week|day)s?[- ]?old\b[^.]{0,60}', body)[:12], 'chars': len(full)}
if __name__ == '__main__':
    (WORK / 'xml').mkdir(exist_ok=True)
    out = WORK / 'articles.jsonl'
    done = {json.loads(l)['pmc'] for l in out.open()} if out.exists() else set()
    todo = [p for p in load('hits.json') if p not in done]
    lock = threading.Lock(); f = out.open('a'); n = [0]
    def one(p):
        try:
            b, v = xml_of(p)
            if b is None: rec = {'pmc': p, 'error': 'not in bucket'}
            else:
                rec = parse(p, b); rec['version'] = v
                if rec['figs'] and '/4.0' in ' '.join(rec['links']) + rec['license'] or 'zero' in ' '.join(rec['links']): (WORK / 'xml' / (p + '.xml.gz')).write_bytes(gzip.compress(b))
        except Exception as e: rec = {'pmc': p, 'error': repr(e)[:120]}
        with lock: f.write(json.dumps(rec, ensure_ascii=False) + '\n'); f.flush(); n[0] += 1
    with ThreadPoolExecutor(24) as ex: list(ex.map(one, todo))
    print('done', n[0])
