"""Europe PMC: open-access articles with a CC BY, CC BY-SA or CC0 label, by title/abstract and by figure legend. Writes hits.json."""
import json, sys, urllib.parse
from concurrent.futures import ThreadPoolExecutor
from common import *
from topics import TOPICS
LIMIT = int(sys.argv[1]) if len(sys.argv) > 1 else 1000
LIC = '(LICENSE:"cc by" OR LICENSE:"cc by-sa" OR LICENSE:"cc0")'
def run(job):
    key, q = job; out, cur = [], '*'
    while len(out) < LIMIT:
        d = get(REST + 'search?' + urllib.parse.urlencode({'query': q, 'format': 'json', 'pageSize': 1000, 'resultType': 'lite', 'cursorMark': cur}))
        if not d: break
        d = json.loads(d); rows = d['resultList']['result']
        out += [(r['pmcid'], r.get('title', ''), r.get('pubYear')) for r in rows if r.get('pmcid')]
        if not rows or d.get('nextCursorMark') in (None, cur): break
        cur = d['nextCursorMark']
    return key, d['hitCount'] if d else 0, out[:LIMIT]
jobs = []
for key, (_, terms, _) in TOPICS.items():
    t = ' OR '.join(f'TITLE:"{x}"' for x in terms); f = ' OR '.join(f'FIG:"{x}"' for x in terms)
    base = f' AND {LIC} AND OPEN_ACCESS:y AND IN_EPMC:y AND (FIRST_PDATE:[2013-11-01 TO 2027-12-31])'
    jobs.append((key, f'({t}){base}'))
    jobs.append((key, f'({f}) AND (TITLE:"case" OR ABSTRACT:"case report" OR ABSTRACT:"we report" OR ABSTRACT:"we present" OR TITLE:"clinical image" OR TITLE:"images"){base}'))
hits = {}
with ThreadPoolExecutor(6) as ex:
    for key, n, rows in ex.map(run, jobs):
        for p, title, y in rows:
            h = hits.setdefault(p, {'title': title, 'year': y, 'topics': []})
            if key not in h['topics']: h['topics'].append(key)
        print(key, n, len(rows), flush=True)
save('hits.json', hits); print('articles', len(hits))
