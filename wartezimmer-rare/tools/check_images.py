#!/usr/bin/env python3
"""Checks the picture manifest without a network connection. With --pictures DIR (output of gallery.py) it also
compares the files with the manifest. Exit code 1 if anything is wrong."""
import argparse, collections, hashlib, json, pathlib, re, subprocess, sys
HERE = pathlib.Path(__file__).resolve().parent.parent
read = lambda p: json.loads((HERE / p).read_text('utf8'))
PICTURES = {'.jpg', '.jpeg', '.png', '.webp', '.gif', '.tif', '.tiff', '.pdf', '.bmp', '.heic', '.svg'}


def problems(pictures=None):
    out, cand, art = [], read('images/candidates.json'), {a['pmcid']: a for a in read('images/articles.json')}
    reserved = {r['pmcid'] for r in read('images/reservations.json')['reservations']}
    bad = lambda c, why: out.append(f"{c['id']}: {why}")
    if len({c['id'] for c in cand}) != len(cand): out.append('duplicate candidate id')
    hashes = collections.Counter((c['duplicateCheck']['sha256'], str(c['crop']['pixels'])) for c in cand)
    out += [f'same crop twice: {k[0][:12]}' for k, n in hashes.items() if n > 1]
    owner = {}
    for c in cand:
        lic, con, rev, p = c['licence'], c['consent'], c['review'], c['publication']
        if lic['name'] not in ('CC BY 4.0', 'CC BY-SA 4.0', 'CC0', 'Public Domain'): bad(c, 'licence ' + lic['name'])
        if rev != {'physician': 'not reviewed', 'privacy': 'not reviewed', 'status': 'awaiting human review'}: bad(c, 'claims a review')
        written, publication = re.search(r'\b(written|signed)\b', con['quote'], re.I), re.search(r'publi|image|photo|picture', con['quote'], re.I)
        if not publication: bad(c, 'consent sentence does not mention publication or pictures')
        if c['group'] in 'AB' and not (written and con['level'].startswith('explicit written')): bad(c, 'group A or B without written consent')
        if not written and c['group'] not in 'CD': bad(c, 'consent wording needs group C')
        if c['duplicateCheck']['sameFileInRepository'] or c['duplicateCheck']['doiOrPmcidInRepository']: bad(c, 'already in Docutis')
        for h in c['duplicateCheck'].get('nearHashHits') or []:
            if h.get('resolvedByEye') != 'different picture': bad(c, 'unresolved near duplicate')
        if not (p['doi'] and p['pmcid'] and c['imageUrl'].startswith('https://pmc-oa-opendata.s3.amazonaws.com/' + p['pmcid'])): bad(c, 'source address')
        if lic['name'] not in c['attribution'] or p['doi'] not in c['attribution'] or 'cropped' not in c['attribution'] and c['crop']['size'] != c['originalPixels']: bad(c, 'attribution line')
        x0, y0, x1, y1 = c['crop']['pixels']; w, h = c['originalPixels']
        if not (0 <= x0 < x1 <= w and 0 <= y0 < y1 <= h): bad(c, 'crop outside the picture')
        if p['pmcid'] not in reserved: bad(c, 'article not reserved')
        if art.get(p['pmcid'], {}).get('disposition') != 'selected': bad(c, 'article log says ' + str(art.get(p['pmcid'], {}).get('disposition')))
        if owner.setdefault(c['patient'], p['pmcid']) != p['pmcid']: bad(c, 'patient number used for two articles')
        for k in ('disease', 'imageClass', 'diagnosticBasis', 'privacy', 'site', 'morphology', 'limitations', 'patientIndependence'):
            if not c[k]: bad(c, 'empty ' + k)
        if pictures:
            f = list((pathlib.Path(pictures) / 'figures').glob(c['duplicateCheck']['sha256'] + '.*'))
            if not f or hashlib.sha256(f[0].read_bytes()).hexdigest() != c['duplicateCheck']['sha256']: bad(c, 'file differs from the manifest')
    for s in read('simulations/photo-slots.json')['slots']:
        if s['approved']: out.append(s['simulation'] + ': picture marked as approved')
    tracked = subprocess.run(['git', 'ls-files', '-co', str(HERE)], capture_output=True, text=True, cwd=HERE).stdout.split('\n')
    out += [f'picture or PDF in the repository folder: {f}' for f in tracked if pathlib.Path(f).suffix.lower() in PICTURES]
    return out, len(cand)


if __name__ == '__main__':
    a = argparse.ArgumentParser(); a.add_argument('--pictures'); a = a.parse_args()
    found, n = problems(a.pictures)
    print('\n'.join(found) if found else f'{n} candidates, no problem')
    sys.exit(bool(found))
