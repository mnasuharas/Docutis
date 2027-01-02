# identifiers and perceptual hashes of everything already in the repository, on every branch
import hashlib,subprocess,re,json,io,collections
from PIL import Image; import numpy as np
from phash import hashes
rows=[l.rstrip('\n').split('\t') for l in open('blobs.txt')]
path={}; refs=collections.defaultdict(set)
for b,p,r in rows: path.setdefault(b,p); refs[b].add(r.replace('refs/remotes/origin/',''))
img=[b for b,p in path.items() if re.search(r'\.(jpe?g|png|webp|gif|tiff?)$',p,re.I)]
txt=[b for b,p in path.items() if re.search(r'\.(js|mjs|json|md|html|txt|csv|py|cff|yml|css|svg)$',p,re.I)]
def cat(bs):
    p=subprocess.Popen(['git','-C',__import__('os').environ['REPO'],'cat-file','--batch'],stdin=subprocess.PIPE,stdout=subprocess.PIPE)
    import threading
    threading.Thread(target=lambda:(p.stdin.write('\n'.join(bs).encode()+b'\n'),p.stdin.close())).start()
    for b in bs:
        h=p.stdout.readline().split(); n=int(h[2]); d=p.stdout.read(n); p.stdout.read(1); yield b,d
ids=collections.defaultdict(set)
from urllib.parse import unquote
for b,d in cat(txt):
    s=d.decode('utf8','ignore')
    if '%' in s: s+=' '+unquote(s) if len(s)<5e6 else ''
    for m in re.findall(r'10\.\d{4,9}/[^\s"\'<>)\]}\\,|`]+',s): ids['doi'].add(m.lower().rstrip('.;:'))
    for m in re.findall(r'PMC\d{5,9}',s): ids['pmc'].add(m)
    for m in re.findall(r'(?:PMID:? ?|pubmed\.ncbi\.nlm\.nih\.gov/)(\d{6,9})',s): ids['pmid'].add(m)
json.dump({k:sorted(v) for k,v in ids.items()},open('known-ids.json','w'))
H={}
for b,d in cat(img):
    try: im=Image.open(io.BytesIO(d)); im.load(); H[b]=dict(sha256=hashlib.sha256(d).hexdigest(),path=path[b],size=im.size,**hashes(im))
    except Exception as e: H[b]=dict(sha256=hashlib.sha256(d).hexdigest(),path=path[b],err=str(e))
json.dump(H,open('known-hashes.json','w'))
print({k:len(v) for k,v in ids.items()},len(H),sum('err' in x for x in H.values()))
