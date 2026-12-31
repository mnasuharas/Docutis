import json,re,os,concurrent.futures as cf
from cls import *; from fetch import get
from PIL import Image
db=json.load(open('db.json'))
CL=re.compile(r'clinical|lesion|plaque|papul|nodul|erythem|ulcer|blister|bulla|erosion|patch|pustul|rash|skin|hand|leg|limb|trunk|back|arm|foot|feet|vesic|scal|purpur|xanth|hyperpig|photo|appearance|presentation|examination|crust|thigh|abdom|chest|neck|cutaneous',re.I)
HI=re.compile(r'histolog|histopath|hematox|haematox|h&e|h & e|biops|stain|magnif|immunofl|immunohist|original mag|×|dermosc|tomogra|\bct\b|mri|radiogr|\bpet\b|x-ray|echocard|timeline|electro',re.I)
def ok(c):
    if not CL.search(c): return False
    # drop figures that only show histology, imaging or charts
    h=len(HI.findall(c)); k=len(re.findall(r'clinical|plaque|papul|nodul|erythem|ulcer|blister|bulla|erosion|patch|pustul|rash|hand|leg|limb|trunk|back|arm|foot|feet|purpur|lesion|crust|before treatment|photograph',c,re.I))
    return k>h or (k>=1 and h<=2)
rows=[]
for r in db.values():
    if r.get('consent')!='explicit' or r['known'] or r['retracted'] or not r['licver'] : continue
    fs=[(i,g) for i,g in enumerate(r['figs']) if g['g'] and ok(g['cap'])]
    for i,g in fs[:3]:
        k=[m for x in g['g'] for m in r['media'] if os.path.basename(m).rsplit('.',1)[0]==os.path.basename(x).rsplit('.',1)[0] and re.search('jpe?g|png|gif|tif|webp',m,re.I)]
        if k: rows.append(dict(id=f"{r['pmc'][3:]}-{re.sub(r'[^0-9A-Za-z]','',g['label'].split()[-1]) if g['label'] else i+1}",pmc=r['pmc'],dis=disease(r['title']) or '?',key=k[0],cap=g['cap'],label=g['label'],title=r['title'],perm=g['perm']))
def dl(x):
    f=x['file']='img/'+x['id']+'.'+x['key'].rsplit('.',1)[1]
    if not os.path.exists(f):
        d=get(x['key']); 
        if d: open(f,'wb').write(d)
    try: x['size']=Image.open(f).size
    except Exception as e: x['err']=str(e)
    return x
with cf.ThreadPoolExecutor(10) as ex: rows=list(ex.map(dl,rows))
rows.sort(key=lambda x:([n for n,_ in D].index(x['dis']) if x['dis']!='?' else 99,x['pmc']))
json.dump(rows,open('figs.json','w'),ensure_ascii=False)
import collections
print(len(rows),len({x['pmc'] for x in rows}),sum('err' in x for x in rows),collections.Counter(x['dis'] for x in rows if x['label']).most_common(80))
