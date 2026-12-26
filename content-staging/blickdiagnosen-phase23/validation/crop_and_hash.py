import json,re,hashlib,os,glob,itertools,numpy as np
from PIL import Image,ImageDraw,ImageOps
from ph import ph
A={a:(fn,u) for f in('sel.json','sel2.json') for a,fn,u in json.load(open(f))}
F=(0,0,1,1)
B="""N01 11095247:1 .336 .3 .664 1
N02 7036192:1 0 0 .515 .88
N03 10661301:1 0 0 1 1
N04 13277293:1 .36 .06 1 .62
N05 12641580:1 .005 .09 .388 .985
N06 10052466:1 .06 .01 .595 .475
N07 12295823:2 .52 0 1 .85
N08 8366067:1 0 0 1 1
N09 8283862:1 .06 .0 .495 1
N10 12329472:1 .04 .36 .97 .86
N11 13089024:1 0 0 1 1
N12 12423685:1 0 0 1 1
N13 9347329:1 0 0 1 1
N14 13487559:1 .51 .515 .92 1
N15 8036126:1 .36 .02 .985 .705
N16 9295678:1 0 .1 .545 1
N17 8276433:1 .05 .12 1 1
N18 12958432:1 .535 .42 .97 .99
N19 12605154:1 .25 .05 .85 .75
N20 10774547:1 .515 .1 1 .98
N21 11888931:1 .3 .42 .95 .86
N22 11833163:1 .01 .01 .41 .45
N23 10568219:1 0 0 1 1
N24 12197439:1 .15 .16 1 1
N25 9098051:1 0 0 1 1
N26 8996379:1 0 0 1 1
N27 11228347:1 .03 .03 .92 .98
N28 8467022:1 0 .06 .5 .98
N29 9787984:1 .055 .06 .48 .5
N30 11617239:1 0 0 1 1
N31 9274809:1 .15 .1 .95 1
N32 11526221:1 0 0 .495 .87
N33 8953487:3 0 0 .49 .905
N34 10951446:1 .56 0 1 .9
N35 12648522:1 .13 .46 .515 .97
N36 11794952:2 .08 .12 .62 .8
N37 13089052:2 .06 .5 1 .97
N38 5428486:1 .08 .05 .8 .95
N39 10108420:1 .01 0 .92 .86
N40 11543363:1 .01 .06 .51 .7
N41 11794954:1 0 0 1 1
N42 13251469:1 0 0 .45 .99
N43 8142299:2 0 0 1 1
N44 13181270:1 0 0 1 1
N45 11720081:1 0 0 1 1
N46 11750519:1 .05 .37 1 1
N47 13127467:1 .02 .07 .49 1
N48 11958165:1 0 0 1 .5
N49 11801485:1 .3 .25 .9 .75
N50 12453617:1 0 0 1 1"""
L=[]
for l in B.split('\n'):
    i,a,*b=l.split();b=list(map(float,b));fn,u=A[a];im=Image.open(fn).convert('RGB');W,H=im.size
    if a=='13181270:1':b=[.05,.03,.99,.99]
    box=[round(b[0]*W),round(b[1]*H),round(b[2]*W),round(b[3]*H)]
    c=im.crop(box);
    if max(c.size)>1420:c.thumbnail((1420,1420),Image.LANCZOS)
    o=f'crops/{i}.jpg';c.save(o,quality=92)
    L.append(dict(sid=i,src=a,url=u,box=box,sw=W,sh=H,w=c.width,h=c.height,ssha=hashlib.sha256(open(fn,'rb').read()).hexdigest(),osha=hashlib.sha256(open(o,'rb').read()).hexdigest(),full=box==[0,0,W,H]))
json.dump(L,open('crops.json','w'))
if __name__=='__main__':
    S=300;sh=Image.new('RGB',(7*S,8*(S+12)),'white');d=ImageDraw.Draw(sh)
    for k,x in enumerate(L):
        t=ImageOps.contain(Image.open(f"crops/{x['sid']}.jpg"),(S-4,S-4));X=k%7*S;Y=k//7*(S+12);sh.paste(t,(X,Y+11));d.text((X,Y),f"{x['sid']} {x['w']}x{x['h']}",fill='red')
    sh=sh.crop((0,0,7*S,8*(S+12)));sh.save('sel/crops.png')
    R='/home/user/docutis-phase23/assets';E=[p for p in glob.glob(R+'/**/*',recursive=True) if re.search(r'\.(jpe?g|png|webp)$',p,re.I)]
    from concurrent.futures import ProcessPoolExecutor
    def two(p):
        try:im=Image.open(p).convert('RGB');return p,ph(im),ph(im.transpose(Image.FLIP_LEFT_RIGHT)),hashlib.sha256(open(p,'rb').read()).hexdigest()
        except Exception:return None
    with __import__('multiprocessing').get_context('fork').Pool() as po:H=[x for x in po.map(two,E+[f"crops/{x['sid']}.jpg" for x in L]+sorted({A[x['src']][0] for x in L})) if x]
    n=[x for x in H if x[0].startswith(('crops','big'))];res=[]
    for a in n:
        best=sorted(((min((a[1]!=b[1]).sum(),(a[1]!=b[2]).sum()),b[0]) for b in H if b[0]!=a[0] and not (a[0][:3]=='big' or b[0][:3]=='big')),key=lambda t:t[0])[:1]
        if a[0].startswith('crops'):res.append((os.path.basename(a[0])[:3],int(best[0][0]),best[0][1].replace('/home/user/docutis-phase23/',''),any(a[3]==b[3] and a[0]!=b[0] for b in H)))
    json.dump(dict(n=len(E),res=res),open('dupres.json','w'));print(len(E),[r for r in res if r[1]<=12 or r[3]])
