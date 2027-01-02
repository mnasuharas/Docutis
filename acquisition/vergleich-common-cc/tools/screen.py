"""Licence, consent, age, rights and legend filter. Writes screened.json (figures to fetch) and stats.json (reason per article)."""
import collections, json, re
from common import *
from topics import TOPICS
ROOT = pathlib.Path(__file__).resolve().parents[3]
known = (ROOT / 'image-registry.json').read_text().lower() + (ROOT / 'SOURCE_AUDIT_20261230_VERGLEICH.md').read_text().lower() + (ROOT / 'THIRD_PARTY_LICENSES.md').read_text().lower()
def licence(a):
    s = (' '.join(a['links']) + ' ' + a['license']).lower()
    if re.search(r'by-nc|by-nd|noncommercial|non-commercial|noderiv|nc-nd|by nc', s): return None
    if re.search(r'licenses/by-sa/4\.0|cc by-sa 4\.0', s): return 'CC BY-SA 4.0'
    if re.search(r'publicdomain/zero|cc0', s) and not re.search(r'licenses/by', s): return 'CC0 1.0'
    if re.search(r'licenses/by/(?!4\.0)\d', s): return None
    if re.search(r'licenses/by/4\.0|cc by 4\.0|attribution 4\.0', s): return 'CC BY 4.0'
    return None
IMG = r'(image|photo|picture|figure|pictorial|illustration|photographic)'
def consent(a):
    good, flags = None, []
    for s in a['consent']:
        l = s.lower()
        if re.search(r'waive|not required|not applicable|exempt|not necessary', l): flags.append('waiver wording elsewhere')
        if re.search(r'verbal|oral(ly)? (informed )?consent', l) and not re.search(r'written', l): flags.append('verbal'); continue
        if re.search(r'could not be obtained|unable to obtain|no consent|without consent|not obtained', l): flags.append('missing'); continue
        m = re.search(r'consent', l)
        if re.search(IMG, l) and re.search(r'publi|print|use of|journal|report|disclos', l) and not re.search(r'obtained or waived|waived|not applicable|consent (was|is) not', l):
            if good is None or ('written' in l and 'written' not in good.lower()): good = s
    return good, sorted(set(flags))
CLIN = re.compile(r'clinical|lesion|plaque|papul|patch|erythem|photograph|presentation|vesic|pustul|nodul|rash|eruption|scal|crust|ulcer|macul|wheal|swelling|alopecia|hair loss|abscess|bulla|blister|hyperkerat|wart|excoriat|before|baseline', re.I)
MICRO = re.compile(r'histo|hematoxylin|haematoxylin|H&E|H&amp;E|microscop|dermoscop|dermatoscop|trichoscop|immunofluor|immunohist|biops[yi]|magnification|MRI|CT scan|ultraso|radiograph|flow ?chart|PRISMA|schematic|forest plot|culture|×|KOH|Gram|PCR|phylogen|mechanism|pathway|timeline', re.I)
THIRD = re.compile(r'reproduced|adapted|reprinted|with permission|courtesy|taken from|modified from|source:|DermNet|derived from|©', re.I)
def age_ok(a):
    ages = [(int(re.match(r'\d+', x)[0]), x) for x in a['ages']]
    y = [n for n, x in ages if re.search(r'year', x[:14])]; small = any(re.search(r'month|week|day', x[:14]) for _, x in ages[:1])
    if not y: return 'unknown' if not small else 'child'
    return 'child' if y[0] < 18 or small else ('mixed' if min(y) < 18 else 'adult')
hits = load('hits.json'); stat = collections.Counter(); out = []; seen = set()
for line in (WORK / 'articles.jsonl').open():
    a = json.loads(line)
    if a['pmc'] in seen: continue
    seen.add(a['pmc']); stat['articles'] += 1
    if a.get('error'): stat['no open full text'] += 1; continue
    lic = licence(a)
    if not lic: stat['licence not 4.0, or NC/ND, or unclear'] += 1; continue
    if not a['figs']: stat['no figures'] += 1; continue
    c, flags = consent(a)
    if not c: stat['no consent that names images'] += 1; continue
    if (a['doi'] or '#').lower() in known or a['pmc'].lower() in known: stat['article already in Docutis'] += 1; continue
    age = age_ok(a)
    if age == 'child': stat['child'] += 1; continue
    figs = []
    for f in a['figs']:
        cap = f['caption'] + ' ' + f['label']
        if not f['files']: continue
        if THIRD.search(f['caption'] + f['attrib'] + f['permissions']): stat['figure: third-party wording'] += 1; continue
        clin = len(CLIN.findall(cap)); mic = len(MICRO.findall(cap))
        if not clin or (mic and mic >= clin): stat['figure: not clinical by legend'] += 1; continue
        figs.append(f)
    if not figs: stat['no clinical figure left'] += 1; continue
    topics = [t for t in hits[a['pmc']]['topics'] if re.search(TOPICS[t][2], a['title'], re.I) or any(re.search(TOPICS[t][2], f['caption'], re.I) for f in figs)]
    if not topics: stat['diagnosis not in title or legend'] += 1; continue
    stat['articles passed'] += 1
    out.append({**{k: a[k] for k in ('pmc', 'type', 'title', 'journal', 'doi', 'year', 'authors', 'holder', 'version', 'ages')}, 'licence': lic, 'consent': c, 'flags': flags, 'age': age, 'topics': topics, 'intitle': [t for t in topics if re.search(TOPICS[t][2], a['title'], re.I)], 'figs': figs})
save('screened.json', out); save('stats.json', dict(stat))
per = collections.Counter(t for a in out for t in a['topics']); pt = collections.Counter(t for a in out for t in a['intitle'])
print(dict(stat)); print({t: (per[t], pt[t]) for t in TOPICS}, sum(len(a['figs']) for a in out))
