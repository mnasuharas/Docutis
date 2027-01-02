"""Second pass: full text names the diagnosis and carries a sentence that gives consent for pictures. Adds to hits.json."""
import json, urllib.parse
from concurrent.futures import ThreadPoolExecutor
from common import *
from topics import TOPICS
PHRASES = ['accompanying images', 'photographs and medical information', 'publication of images', 'identifiable images', 'publication of these images', 'publication of the images', 'publication of this image',
 'publication of photographs', 'publication of their images', 'publication of his images', 'publication of her images', 'use of images', 'use of photographs', 'associated images', 'clinical images', 'clinical photographs', 'patient photographs', 'accompanying photographs', 'and images', 'of the photographs', 'their photographs', 'images to be published', 'accompanying figures', 'anonymized images', 'clinical pictures', 'related images', 'any images']
LIC = '(LICENSE:"cc by" OR LICENSE:"cc by-sa" OR LICENSE:"cc0")'
def run(key):
    terms = TOPICS[key][1]; out, cur = [], '*'
    q = '(' + ' OR '.join(f'"{t}"' for t in terms) + ') AND (' + ' OR '.join(f'"{p}"' for p in PHRASES) + f') AND (PUB_TYPE:"case-report" OR PUB_TYPE:"case reports" OR PUB_TYPE:"letter" OR PUB_TYPE:"brief-report" OR TITLE:"case" OR TITLE:"patient" OR TITLE:"report") AND {LIC} AND OPEN_ACCESS:y AND IN_EPMC:y AND (FIRST_PDATE:[2013-11-01 TO 2027-12-31])'
    n = 0
    while len(out) < 2500:
        d = json.loads(get(REST + 'search?' + urllib.parse.urlencode({'query': q, 'format': 'json', 'pageSize': 1000, 'resultType': 'lite', 'cursorMark': cur})) or b'{}')
        if not d: break
        rows = d['resultList']['result']; n = d['hitCount']
        out += [(r['pmcid'], r.get('title', ''), r.get('pubYear')) for r in rows if r.get('pmcid')]
        if not rows or d.get('nextCursorMark') in (None, cur): break
        cur = d['nextCursorMark']
    return key, n, out
hits = load('hits.json'); before = len(hits)
with ThreadPoolExecutor(6) as ex:
    for key, n, rows in ex.map(run, TOPICS):
        for p, title, y in rows:
            h = hits.setdefault(p, {'title': title, 'year': y, 'topics': []})
            if key not in h['topics']: h['topics'].append(key)
        print(key, n, end='; ', flush=True)
save('hits.json', hits); print('\nnew', len(hits) - before)
