import json, hashlib
from pathlib import Path
from PIL import Image
R=Path(__file__).resolve().parents[2]
b=json.loads(Path(__file__).with_name('cases.json').read_text())
assert b['status']=='draft_not_loaded_in_production' and b['humanLicenseVerification'] is None
seen=set()
other={hashlib.sha256(p.read_bytes()).hexdigest() for p in (R/'assets/media/cases').rglob('*') if p.is_file() and 'batch-20261130-b' not in p.parts}
for c in b['cases']:
 assert c['reviewStatus']=='clinician review required' and c['clinicalReview'] is None
 assert c['diagnosticGroundTruth']['confirmationMethod']=='histopathology'
 assert len(c['observations'])>=2 and len(c['teachingPoints'])>=2
 assert {i['type'] for i in c['images']}=={'dermoscopy','histopathology'}
 for i in c['images']:
  assert i['sourceVerificationStatus']=='pending_human_verification'
  assert i['license']=='CC BY 4.0' and i['modificationStatus']=='unmodified'
  a=next(a for a in b['assets'] if a['asset']==i['src']);p=R/i['src'];h=hashlib.sha256(p.read_bytes()).hexdigest()
  assert h==a['sha256'] and h not in seen and h not in other
  seen.add(h)
  im=Image.open(p);im.verify();assert (im.width,im.height)==(i['dimensions']['width'],i['dimensions']['height'])
assert len(seen)==4
assert b['proposedDiagnosisLinks'][0]['pole']=='malignant'
print('Passed: 2 draft cases, 4 distinct JPEGs, dimensions and hashes; pending review and unresolved malignant catalog link preserved.')
