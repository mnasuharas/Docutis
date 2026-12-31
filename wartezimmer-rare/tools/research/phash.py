# DCT perceptual hash, 64 bit, for the picture, its mirror image and nine overlapping windows (finds crops)
import numpy as np
from PIL import Image, ImageOps
N=32
C=np.array([[np.cos(np.pi*(2*x+1)*u/(2*N)) for x in range(N)] for u in range(N)])
def one(im):
    a=np.asarray(im.convert('L').resize((N,N),Image.LANCZOS),float); d=(C@a@C.T)[:8,:8].flatten(); m=np.median(d[1:]); 
    return '%016x'%int(''.join('1' if x>m else '0' for x in d),2)
def hashes(im):
    im=im.convert('RGB'); w,h=im.size
    out=dict(p=one(im),m=one(ImageOps.mirror(im)),w=[])
    for s in (.6,.8):
        for fx in (0,.5,1):
            for fy in (0,.5,1):
                a,b=int(w*s),int(h*s); x,y=int((w-a)*fx),int((h-b)*fy); out['w'].append(one(im.crop((x,y,x+a,y+b))))
    return out
def dist(a,b): return bin(int(a,16)^int(b,16)).count('1')
