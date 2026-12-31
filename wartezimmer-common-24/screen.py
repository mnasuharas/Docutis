"""Run locally with Python and Pillow. Never writes photographs. No network access."""
import hashlib, io, json, os, re, subprocess, sys
from pathlib import Path
from PIL import Image, ImageOps

def git(*args):
    return subprocess.check_output(['git',*args])

def hashes(data):
    sha=hashlib.sha256(data).hexdigest()
    with Image.open(io.BytesIO(data)) as image:
        grey=ImageOps.exif_transpose(image).convert('L')
        def dh(im):
            pix=list(im.resize((9,8),Image.Resampling.LANCZOS).getdata())
            return '%016x'%sum((pix[i]>pix[i+1])<<(i//9*8+i%9) for i in range(72) if i%9<8)
        return dict(sha256=sha,size=list(image.size),dhash=dh(grey),mirror=dh(ImageOps.mirror(grey)))

def inventory(refs):
    paths={}
    revisions={}
    for ref in refs:
        revisions[ref]=git('rev-parse',ref).decode().strip()
        for line in git('ls-tree','--full-tree','-r',ref).decode().splitlines():
            meta,path=line.split('\t',1)
            if path.startswith('wartezimmer-common-24/'):continue
            obj=meta.split()[-1]
            paths.setdefault(obj,path)
    images={};sources={};unknown=[]
    batch=subprocess.Popen(['git','cat-file','--batch'],stdin=subprocess.PIPE,stdout=subprocess.PIPE)
    for obj,path in paths.items():
        photo=re.search(r'\.(png|jpe?g|webp|gif|avif|tiff?|bmp)$',path,re.I)
        if not photo and not re.search(r'\.(js|mjs|json|md|ts|html|csv|txt|ya?ml|svg)$',path,re.I):continue
        batch.stdin.write((obj+'\n').encode());batch.stdin.flush()
        size=int(batch.stdout.readline().split()[-1])
        data=batch.stdout.read(size);batch.stdout.read(1)
        if photo:
            try:images[path+'@'+obj[:8]]=hashes(data)
            except (OSError,ValueError):unknown.append(path)
        else:
            for key in set(re.findall(rb'pmc\d{4,}|10\.\d{4,9}/[-.a-z0-9_()/]+|[a-f0-9]{64}',data.lower())):
                sources.setdefault(key.decode().rstrip('.)'),path)
    batch.stdin.close();batch.wait()
    return dict(revisions=revisions,images=images,references=sources,unreadable=unknown)

def compare(record,db):
    keys=[str(record[k]).lower() for k in ('doi','pmcid','sha256') if record.get(k)]
    matched={r:path for r,path in db['references'].items() if any(r.startswith(k) for k in keys)}
    exact=[];near=[]
    if record.get('sha256'):
        for name,target in db['images'].items():
            if target['sha256']==record['sha256']:exact.append(name)
            delta=min((int(record[k],16)^int(target['dhash'],16)).bit_count() for k in ['dhash','mirror'])
            if delta<=9:near.append([name,delta])
    return dict(metadata=matched,exact=exact,near=near,patientIndependence='unresolved: manual cross-source and panel review required')

if __name__=='__main__':
    if sys.argv[1]=='index':
        print(json.dumps(inventory(sys.argv[2:])))
    else:
        db=json.load(open(sys.argv[1]))
        for path in sys.argv[2:]:
            h=hashes(Path(path).read_bytes())
            print(json.dumps(dict(file=Path(path).name,**h,**compare(h,db))))
            db['images'][Path(path).name]=h
