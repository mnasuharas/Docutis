"""Downloads the figure files of screened articles from the PMC open-data bucket. Writes figures.json with size and SHA-256 of every source file."""
import hashlib, io, json, re
from concurrent.futures import ThreadPoolExecutor
from PIL import Image
from common import *
(WORK / 'src').mkdir(exist_ok=True)
old = {(f['pmc'], f['fig']): f for f in load('figures.json', [])}
def one(a):
    todo = [f for f in a['figs'] if (a['pmc'], f['id']) not in old]
    rows = [old[(a['pmc'], f['id'])] for f in a['figs'] if (a['pmc'], f['id']) in old]
    if not todo: return rows
    keys = re.findall(r'<Key>([^<]+)</Key>', (get(f'{S3}?list-type=2&prefix={a["pmc"]}.{a["version"] or 1}/') or b'').decode())
    img = [k for k in keys if re.search(r'\.(jpe?g|png|webp|gif|tiff?)$', k, re.I)]
    for f in todo:
        for h in f['files']:
            stem = re.sub(r'\.\w{3,4}$', '', h.split('/')[-1])
            m = [k for k in img if re.sub(r'\.\w{3,4}$', '', k.split('/')[-1]) == stem]
            if not m: continue
            b = get(S3 + m[0])
            if not b: continue
            try: im = Image.open(io.BytesIO(b)); size = im.size
            except Exception: continue
            name = f'{a["pmc"]}__{m[0].split("/")[-1]}'
            (WORK / 'src' / name).write_bytes(b)
            rows.append({'pmc': a['pmc'], 'fig': f['id'], 'label': f['label'], 'caption': f['caption'], 'file': name, 'key': m[0], 'w': size[0], 'h': size[1], 'sha256': hashlib.sha256(b).hexdigest()})
            break
    return rows
arts = load('screened.json')
# extra.txt: PMC ids added by hand after reading their consent sentence
extra = set((WORK / 'extra.txt').read_text().split()) - {a['pmc'] for a in arts} if (WORK / 'extra.txt').exists() else set()
if extra: arts += [dict(a, version=a.get('version')) for a in map(json.loads, open(WORK / 'articles.jsonl')) if a['pmc'] in extra]
with ThreadPoolExecutor(20) as ex: rows = [r for x in ex.map(one, arts) for r in x]
save('figures.json', rows); print(len(arts), 'articles', len(rows), 'figures'); import statistics; print('median short side', statistics.median(min(r['w'], r['h']) for r in rows))
