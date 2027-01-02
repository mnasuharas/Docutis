"""Cuts the selected panels, compares them with the archive and with each other, writes manifest.json. The crops go to VG_WORK/package, never into the repository."""
import hashlib, io, re
import numpy as np
from PIL import Image
from common import *
ROOT = pathlib.Path(__file__).resolve().parents[1]; REPO = ROOT.parents[1]
def table(name, head=None):
    L = (ROOT / 'data' / name).read_text().splitlines(); h = head or L.pop(0).split('|'); return [dict(zip(h, l.split('|'))) for l in L]
DX = {d['key']: d for d in table('diagnoses.tsv', ['key', 'de', 'tr', 'en', 'topic', 'role'])}
V = load('verified.json'); FIG = {(f['pmc'], re.sub(r'\D', '', f['label'])): f for f in load('figures.json')}
def dct_matrix(n=32): k = np.arange(n)[:, None]; return np.cos(np.pi * (2 * np.arange(n) + 1) * k / (2 * n))
M = dct_matrix()
def phash(im):
    a = np.asarray(im.convert('L').resize((32, 32), Image.LANCZOS), float); d = (M @ a @ M.T)[:8, :8].ravel(); b = d > np.median(d[1:]); return sum(1 << i for i, x in enumerate(b) if x)
def dist(a, b): return bin(a ^ b).count('1')
def archive():
    out = load('archive.json', [])
    if out: return out
    for p in sorted(REPO.rglob('*')):
        if p.suffix.lower() in ('.jpg', '.jpeg', '.png', '.webp') and '.git' not in p.parts and 'node_modules' not in p.parts:
            b = p.read_bytes()
            try: im = Image.open(io.BytesIO(b)).convert('RGB')
            except Exception: continue
            out.append((str(p.relative_to(REPO)), hashlib.sha256(b).hexdigest(), phash(im), phash(im.transpose(Image.FLIP_LEFT_RIGHT))))
    save('archive.json', out); return out
if __name__ == '__main__':
    reg = json.loads((REPO / 'image-registry.json').read_text())['records']; regtext = json.dumps(reg).lower()
    arch = archive(); shas = {a[1] for a in arch}; out = WORK / 'package'; (out / 'photos').mkdir(parents=True, exist_ok=True)
    for f in (out / 'photos').glob('*.jpg'): f.unlink()
    items, hashes, near = [], [], []
    for n, c in enumerate(table('candidates.tsv'), 1):
        f = FIG[(c['pmcid'], c['figure'])]; v = V[c['pmcid']]; d = DX[c['diagnosis']]; raw = (WORK / 'src' / f['file']).read_bytes(); src = Image.open(io.BytesIO(raw)).convert('RGB')
        sha = hashlib.sha256(raw).hexdigest(); assert sha == f['sha256']
        box = [max(0, int(c['left'])), max(0, int(c['top'])), min(src.width, int(c['right'])), min(src.height, int(c['bottom']))]
        im = src.crop(box); cid = f'cc-{n:03d}'; p = out / 'photos' / f'{cid}.jpg'
        im.save(p, 'JPEG', quality=93, subsampling=0); csha = hashlib.sha256(p.read_bytes()).hexdigest(); h = phash(im)
        assert min(im.size) >= 300, (cid, im.size); assert csha not in shas and sha not in shas, cid; assert v['doi'] and v['doi'].lower() not in regtext and c['pmcid'].lower() not in regtext, (cid, v['doi'])
        a = min((min(dist(h, x[2]), dist(h, x[3])), x[0]) for x in arch); near.append((a[0], cid, a[1]))
        for o, oh in hashes: near.append((dist(h, oh), cid, o)) if dist(h, oh) <= 12 else None
        hashes.append((cid, h)); fam = (v['authors'] or '').split(',')[0].strip(' .')
        items.append({'id': cid, 'selectionNumber': int(c['key']), 'topicGroup': int(d['topic']), 'role': 'target' if d['role'] == 't' else 'mimic', 'diagnosis': {k: d[k] for k in ('de', 'tr', 'en')}, 'diagnosisKey': c['diagnosis'],
            'diagnosisBasis': c['basis'], 'patient': c['patient'], 'patientKey': f"{c['pmcid']}/{c['patient']}", 'region': c['region'], 'visibleMorphology': {k: c[k] for k in ('de', 'tr', 'en')},
            'source': {'pmcid': c['pmcid'], 'doi': v['doi'], 'url': f"https://doi.org/{v['doi']}", 'pmcUrl': f"https://pmc.ncbi.nlm.nih.gov/articles/{c['pmcid']}/", 'title': v['title'], 'authors': v['authors'], 'journal': v['journal'], 'year': v['year'], 'figure': c['figure'], 'panel': c['panel'] or None, 'legend': f['caption'][:600], 'fileUrl': S3 + f['key'], 'width': src.width, 'height': src.height, 'sha256': sha},
            'licence': {'name': 'CC BY 4.0', 'url': 'https://creativecommons.org/licenses/by/4.0/'}, 'thirdPartyCredit': None, 'consentEvidence': v['consent'], 'corrections': [x[1] or x[0] for x in v['corrections'] if x[0] not in ('Preprint in',)],
            'crop': {'box': box, 'width': im.width, 'height': im.height, 'format': 'JPEG quality 93, 4:4:4', 'sha256': csha, 'phash': f'{h:016x}', 'scaled': False, 'colourChanged': False, 'metadataRemoved': True},
            'attribution': f"{fam} et al., {v['journal']} {v['year']}, Figure {c['figure']}{c['panel'] if len(c['panel']) == 1 else ''}. https://doi.org/{v['doi']}. CC BY 4.0. Cropped by Docutis."})
    pairs = [{'a': p['a'], 'b': p['b'], 'region': p['r'], 'photoAloneCannotDistinguish': p['v'] == 'open', 'note': {k: p[k] for k in ('de', 'tr', 'en')}} for p in table('pairs.tsv', ['a', 'b', 'r', 'v', 'de', 'tr', 'en'])]
    idx = {str(i['selectionNumber']): i for i in items}
    for p in pairs: A, B = idx[p['a']], idx[p['b']]; p['kind'] = 'same-diagnosis-variation' if A['diagnosisKey'] == B['diagnosisKey'] else 'differential'; p['a'], p['b'] = A['id'], B['id']
    for i in items: i['pairs'] = [n for n, p in enumerate(pairs, 1) if i['id'] in (p['a'], p['b'])]
    save('built.json', {'items': items, 'pairs': pairs}); save('near.json', sorted(near)[:60])
    print(len(items), 'photos', len({i['patientKey'] for i in items}), 'patients', len({i['source']['doi'] for i in items}), 'articles', len(pairs), 'pairs', len(arch), 'archive images'); print(sorted(near)[:14])
