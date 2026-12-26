import json,csv,itertools
from ph import hashes
R='/home/user/docutis-phase23/';OUT=R+'content-staging/blickdiagnosen-phase23/'
d=json.load(open('cases.json'));P=set(d['pool'])
J="""b20261130-01|B|2|Ruler with brand text in frame; atrophic variant is a special presentation
b20261202-01|B|3|Faint lesion on cheek; useful but subtle
b20261202-02|A|2|Clear irregular facial pigmentation
b20261202-03|A|2|Clear black asymmetric lesion; small file
b20261202-04|B|3|Lesion partly hidden by hair
b20261202-05|C|3|Rare histological variant; crusted nodule is not specific
b20261202-06|C|3|Collision lesion; cannot be recognised from the photograph
b20261202-07|C|3|Collision lesion; cannot be recognised from the photograph
b20261202-08|C|3|Lesion very small in frame
b20261202-09|C|3|Two coexisting conditions; contextual teaching
b20261202-10|C|3|Unusual combination
b20261202-11|C|3|Blurred, very faint lesion on grafted-looking skin
b20261202-12|B|3|Heel lesion usable; same lesion also stored as g26-01
b20261202-13|C|3|Printed arrow, lesion barely visible; same lesion also stored as g26-02
b20261202-14|B|3|Slight blur
b20261202-15|C|2|Printed arrow and label in frame
b20261202-16|D|3|324 x 206 px; insufficient resolution
b20261202-17|C|3|Longitudinal melanonychia needs dermoscopy and context
b20261202-18|C|3|Cause is a drug history, not a visual finding; low resolution
b20261203-01|D|3|142 x 182 px; insufficient resolution
b20261203-03|D|2|215 x 224 px; insufficient resolution
b20261203-05|D|2|224 x 184 px; insufficient resolution
b20261203-09|A|2|Striking arcuate black lesion with central clearing
b20261203-10|A|2|Large irregular lesion with depigmented areas
b20261203-11|A|3|Red-violet nodule with pigment remnant
b20261203-15|A|2|Large keratotic tumour
b20261203-16|A|2|Scaly red plaque; overlaps with Bowen disease and actinic keratosis
b20261203-17|A|2|Keratin horn on a red base
d20261224-12|A|1|Typical dark red papule
d20261224-24|A|1|Typical papillomatous lesion
e20261225-01|C|3|Diffuse redness; diagnosis rests on biopsy and culture
e20261225-02|C|3|Non-specific leg redness, no palpable purpura visible
e20261225-03|C|3|Ulcer mimics pyoderma gangrenosum; travel history decides
e20261225-04|C|3|Ulcer; exclusion diagnosis that needs context
e20261225-05|C|3|Septic patient; context-dependent
e20261225-06|B|3|Blisters visible, but venous disease coexists; variant label
e20261225-07|C|3|Clinical diagnosis without virus test; face not shown
e20261225-09|A|2|Brown-red macules on the sole
e20261225-10|C|3|Palmar lesions too faint
e20261225-14|C|3|Diagnosis rests on drug history and biopsy
e20261225-15|B|2|Lesions in a dermatomal arm distribution; no virus test
e20261225-17|C|3|Severe reaction; needs whole-patient context
e20261225-18|C|3|Diagnosis rests on systemic criteria
e20261225-19|C|3|Surgical emergency; rare cause
e20261225-20|A|2|Ulcer with surrounding hyperpigmentation on the lower leg
g18-01|B|2|Historic NCI slide; lesion-level histology not documented
g18-02|B|2|Historic NCI slide; lesion-level histology not documented
g18-03|B|2|Historic NCI slide; lesion-level histology not documented
g18-04|B|2|Historic NCI slide; lesion-level histology not documented
g18-05|B|2|Historic NCI slide; lesion-level histology not documented
g18-06|D|3|Lesion cut off at the frame edge; pen circle
g18-07|C|3|Printed arrow and number
g18-08|B|3|Two adjacent lesions; lesion-level histology not documented
g18-09|B|2|Historic NCI slide; lesion-level histology not documented
g18-10|C|3|Amelanotic nodule cannot be diagnosed from a photograph
g18-12|C|3|Destroyed thumb nail; context-dependent
g18-13|B|2|Dataset label only
g18-14|C|2|Lesion small in frame; part of the head visible
g18-15|B|2|Dataset label only
g18-16|B|2|Dataset label only; strong colour cast
g21-01|D|1|Composite of five different lesions
g21-02|A|1|Typical stuck-on brown plaque
g21-04|A|1|Multiple brown macules on the back of the hand
g21-05|A|1|Two typical bright red papules
g21-06|B|2|Typical colour, but no histology
g21-07|C|3|Surgical marker dots around the lesion
g21-08|C|3|Unusual site for this diagnosis
g22-01|A|1|Dark discolouration under the nail plate
g24-01|C|3|Surgical marker dots around the lesion
g24-02|C|3|Surgical marker dots around the lesion
g25-01|C|3|361 x 268 px, printed panel letter
g25-02|C|3|361 x 268 px, printed panel letter
g25-03|C|3|Scalp nodule; not specific
g25-04|B|3|Printed panel letter; lesion clear
g25-05|D|3|Lesion not discernible in the clinical photograph
g25-06|C|3|Low resolution; periocular lesion hard to see
g26-01|D|3|Duplicate of b20261202-12 at lower resolution
g26-02|D|3|Duplicate of b20261202-13 at lower resolution
g26-03|B|2|Printed panel letter
g26-04|C|2|Small lesion, panel letter; dermoscopy decides
g26-05|C|3|Low light, panel letter
g26-06|C|3|Longitudinal melanonychia; needs dermoscopy and context
g26-07|C|3|Clinical diagnosis only for a malignant nail tumour
g27-01|C|3|Rare arrangement; low resolution
g27-02|C|2|Lesion small in frame; clinical diagnosis only
g27-03|B|2|Clear lesion, panel letter, 457 px wide
g27-04|B|2|Clear lesion on brown skin, panel letter
g27-05|C|3|Low resolution; needs dermoscopy
g27-06|B|2|Panel letter; diagnosis confirmed only clinically
g29-01|B|3|Blue-grey colour makes the lesion atypical; no histology
g30-01|D|3|White privacy oval over the eye; face partly visible
g30-02|C|3|Close-up looks like several other lesions
g31-01|C|3|Rare lesion with ruler in frame
g32-01|B|3|Crusted, eroded example; not a typical first example
g33-01|D|3|490 x 180 px strip; site cannot be interpreted
i20261224-02|A|1|Sharply bordered red plaque with silvery scale
i20261224-03|A|2|Boggy, crusted, hair-poor scalp mass
i20261224-04|A|1|Several smooth, round, hairless patches
i20261224-05|C|3|Single eroded lesion; serology and history decide
i20261224-07|B|2|Track faint at screen size
i20261224-13|A|1|Oval red patch on the lower leg
i20261224-16|A|1|Sharply bordered white patch
i20261224-17|A|2|Papules on an infant's soles
i20261224-19|C|3|Unspecific redness of the nose, slight blur
i20261224-20|B|3|Atypical, heavily crusted ring; first biopsy was misread
p20261225-02|A|2|Dark papule near the hairline
p20261225-03|C|2|Red circle printed in the figure
p20261225-07|C|2|Oral lesion outside the present scope
p20261225-08|B|2|Oral mucosa; the tongue itself was not biopsied
p20261225-09|A|2|Hairless, scaly scalp patch in a child
p20261225-10|C|3|Needs age and history
p20261225-11|B|3|Finger swelling needs travel or residence history
p20261225-12|C|3|Rare disease
p20261225-13|C|3|Lesion small in frame; rare context
p20261225-14|C|3|Advanced oral tumour
acral-melanoma-plantar|A|2|Extensive irregular pigmentation of the sole
ak-field-hand|A|2|Multiple scaly red lesions on sun-damaged skin
scc-ak-paraspinal|D|3|582 x 238 px, pen marks, two diagnoses in one frame"""
j={'case-'+x.split('|')[0]:x.split('|')[1:] for x in J.split('\n')}
strength={'histopathology':'histopathologically confirmed','laboratory_test':'laboratory confirmed','expert_diagnosis':'expert confirmed','clinical_diagnosis':'clinically diagnosed','source_dataset_diagnosis':'dataset labelled'}
sel=[c for c in d['cases'] if c['id'] not in P and any(i['type']=='clinical' for i in c['images'])]
assert set(j)=={c['id'] for c in sel},set(j)^{c['id'] for c in sel}
bysrc={}
for c in d['cases']:
    for i in c['images']:
        if i['type']=='clinical':bysrc.setdefault(i['sourceUrl'],set()).add(c['id'])
rows=[]
for c in sel:
    i=next(i for i in c['images'] if i['type']=='clinical');g=c['diagnosticGroundTruth'];k,lv,why=j[c['id']];cb=i['consentBasis']
    weak=any(s in cb.lower() for s in ['waived','no separate','not printed','no claim']) or not any(s in cb.lower() for s in ['consent','public-domain','public domain'])
    gov='public-domain' in cb
    ce='explicit statement in source' if ('consent' in cb.lower() and not weak) else ('US government public-domain release; no individual consent text seen' if gov else 'weak or absent')
    if k=='A' and ce!='explicit statement in source': k='B';why+='. Downgraded from A: consent evidence '+('is indirect' if gov else 'is weak or missing')
    ok=g['confirmationMethod'] in('histopathology','laboratory_test')
    rows.append(dict(case_id=c['id'],recorded_diagnosis=c['diagnosisLabel'],category=c['category'],clinical_image_id=i['id'],width=i['dimensions']['width'],height=i['dimensions']['height'],
     image_quality='low (<400 px short side)' if min(i['dimensions'].values())<400 else 'medium' if min(i['dimensions'].values())<700 else 'high',
     source_url=i['sourceUrl'],original_publication=i['source'],license=i['license'],attribution=i['attribution'],consent_evidence=cb,consent_strength=ce,
     identifiability='No recognisable person seen on visual inspection 2026-12-26' if c['id'] not in('case-g30-01','case-g18-14') else 'Part of face or head visible; re-check',
     confirmation_method=g['confirmationMethod'],confirmation_group=strength[g['confirmationMethod']],diagnostic_uncertainty=g['confirmationNotes'],
     languages='EN; TR/DE through existing locale files (exact strings to be re-checked)',
     visual_recognition={'A':'suitable','B':'after correction','C':'weak','D':'no'}[k],additional_information_disclosure='suitable' if k in'AB' else 'suitable in Focus format' if k=='C' else 'no',
     differential_training='suitable' if k!='D' else 'no',same_source_cases=';'.join(sorted(bysrc[i['sourceUrl']]-{c['id']})) ,difficulty={'1':'basic','2':'intermediate','3':'advanced'}[lv],classification=k,
     meets_current_production_confirmation_rule='yes' if ok else 'no',reason=why))
with open(OUT+'EXISTING_CASE_AUDIT.csv','w',newline='') as f:
    w=csv.DictWriter(f,rows[0]);w.writeheader();w.writerows(rows)
from collections import Counter
print(Counter(r['classification'] for r in rows),Counter((r['classification'],r['confirmation_group']) for r in rows))
print([r['case_id']+':'+r['consent_strength'] for r in rows if 'Downgraded' in r['reason']]);print([r['case_id'] for r in rows if r['classification']=='A'])
