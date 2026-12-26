#!/usr/bin/env python3
"""Derive the proposed central registry (one record per image, public facts only) from the canonical inventory."""
import json, re, sys
inv = json.load(open(sys.argv[1], encoding='utf-8')); out = []
U = ('UNKNOWN', 'NOT APPLICABLE')
ids = {a['asset_id']: a['path'] for a in inv['assets']}
def credit(a):
    if a['source_kind'] == 'project': return 'Docutis'
    who = re.sub(r'\s*Author info - Reusing images.*', '', a['author']).rstrip('.') if a['author'] not in U and a['author'] else 'author not named at source'
    where = {'ISIC Archive': f"ISIC Archive, {a['isic_id']}"}.get(a['source_kind']) or (a['journal'] + (f" {a['year']}" if a['year'] not in U else '') + (f", Fig. {str(a['figure']).replace('Figure ', '').strip()}" if a['figure'] not in U else '') if a['journal'] not in U else a['title'].removeprefix('File:') if a['title'] not in U else a['dataset'] if a['dataset'] not in U else 'title not recorded')
    ch = '' if a['original_or_derivative'].startswith('unmod') else ' Changed by Docutis: ' + ('cropped and re-encoded.' if 'crop' in a['original_or_derivative'] else 'resized or re-encoded.')
    lic = 'licence unresolved, see audit' if 'CONFLICT' in a['verified_license'] or a['verified_license'] in U else a['verified_license']
    sa = ' This adapted image is also licensed under ' + a['verified_license'] + '.' if 'BY-SA' in a['verified_license'] else ''
    who = who.rstrip(". "); return f"{who}. {where}. {a['original_publication_url']}. {lic}.{ch}{sa}"
for a in inv['assets']:
    proj = a['source_kind'] == 'project'; l = a['verified_license']
    lic = None if l in U or 'CONFLICT' in l else l.replace(' (version not stated)', '')
    out.append(dict(path=a['path'], sha256=a['sha256'], kind='file', license=lic, license_url=a['license_url'] if a['license_url'].startswith('http') else None,
        license_note=l if lic != l else None, attribution=credit(a), source_url=a['original_publication_url'] if a['original_publication_url'].startswith('http') else None,
        original=a['original_image'] if a['original_image'] not in U else None, parent=a['parent_asset'] if a['parent_asset'].startswith('assets/') else None,
        modification=a['changes_made'] if a['changes_made'] not in ('not documented',) + U else ('none' if proj or a['original_or_derivative'].startswith('unmod') else None),
        sharealike_statement=('Adapted image licensed under ' + l) if 'BY-SA' in l else None, consent_evidence=a['consent_evidence'],
        verification=dict(level='project' if proj else 'image' if (a['isic_id'] not in U or 'inliers' in a['original_match']) else 'source page', date=inv['generated']), permission_expires=None, unreferenced_ok='file name is assembled at run time' if a['path'].endswith(('.de.svg', '.tr.svg')) or '/context-0' in a['path'] or a['path'].endswith('og-share.png') else None,
        other_license_records=[x for x in {a['registry_license'], a['central_table_license']} if x not in U and x not in ('not listed',)]))
json.dump({'schema': 'docutis-image-registry/1', 'generated': inv['generated'], 'records': out}, open(sys.argv[2], 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print(len(out), 'records')
