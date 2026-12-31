#!/usr/bin/env python3
"""Local review gallery. Downloads the candidate figures, checks the SHA-256, crops them and writes an
offline HTML page. The output must stay outside the repository, because no picture is cleared yet.

  python3 wartezimmer-rare/tools/gallery.py /path/outside/the/repository [--groups AB]
"""
import argparse, hashlib, html, io, json, pathlib, sys, urllib.request
from concurrent.futures import ThreadPoolExecutor
from PIL import Image

HERE = pathlib.Path(__file__).resolve().parent.parent
REPO = HERE.parent


def outside_repository(target):
    t = pathlib.Path(target).resolve()
    if t == REPO or REPO in t.parents:
        sys.exit('Refused: unreviewed patient photographs must not be written into the repository.')
    return t


def load(target, groups='ABCD'):
    """Returns [(candidate, cropped picture path)], downloading what is missing."""
    out = outside_repository(target)
    (out / 'figures').mkdir(parents=True, exist_ok=True)
    (out / 'crops').mkdir(exist_ok=True)
    todo = [c for c in json.loads((HERE / 'images/candidates.json').read_text('utf8')) if c['group'] in groups]

    def one(c):
        sha = c['duplicateCheck']['sha256']
        file = out / 'figures' / (sha + pathlib.PurePosixPath(c['imageUrl']).suffix)
        if not file.exists():
            assert c['imageUrl'].startswith('https://pmc-oa-opendata.s3.amazonaws.com/'), c['id']
            data = urllib.request.urlopen(c['imageUrl'], timeout=60).read()
            if hashlib.sha256(data).hexdigest() != sha:
                return c, None
            file.write_bytes(data)
        crop = out / 'crops' / (c['id'] + '.jpg')
        Image.open(io.BytesIO(file.read_bytes())).convert('RGB').crop(c['crop']['pixels']).save(crop, quality=95)
        return c, crop

    with ThreadPoolExecutor(6) as pool:
        done = list(pool.map(one, todo))
    bad = [c['id'] for c, p in done if p is None]
    if bad:
        print('SHA-256 differs from the manifest, left out:', ', '.join(bad))
    return [(c, p) for c, p in done if p]


def main():
    a = argparse.ArgumentParser()
    a.add_argument('target')
    a.add_argument('--groups', default='ABC')
    a = a.parse_args()
    rows = load(a.target, a.groups)
    e = html.escape
    cards = ''.join(f'''<article><h2>{c['id']} · {e(c['disease'])} <small>{c['group']}</small></h2>
<img loading="lazy" src="crops/{c['id']}.jpg" alt="{e(c['morphology'])}">
<p><b>{e(c['subtype'])}</b>. {e(c['site'])}: {e(c['morphology'])}.</p><p>Limits: {e(c['limitations'])}</p>
<p>Consent ({e(c['consent']['location'])}): “{e(c['consent']['quote'])}”</p><p>{e(c['attribution'])}</p><p><b>Not reviewed by a physician or for privacy.</b></p></article>''' for c, _ in rows)
    page = pathlib.Path(a.target).resolve() / 'index.html'
    page.write_text('<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><meta name="robots" content="noindex"><title>Local review gallery</title><style>body{font:16px/1.5 system-ui;max-width:760px;margin:auto;padding:16px}img{max-width:100%;max-height:75vh}article{border-bottom:1px solid #ccc;padding:20px 0}h2{font-size:19px}</style><h1>Local review gallery, do not publish</h1>' + cards, 'utf8')
    print(len(rows), 'pictures in', page)


if __name__ == '__main__':
    main()
