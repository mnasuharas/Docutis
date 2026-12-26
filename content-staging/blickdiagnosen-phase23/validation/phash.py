import json,itertools,hashlib,numpy as np
from PIL import Image
n=32;D=np.array([[np.cos(np.pi*(2*j+1)*i/(2*n)) for j in range(n)] for i in range(n)])
def ph(im):
    a=np.asarray(im.convert('L').resize((32,32),Image.LANCZOS),float);d=(D@a@D.T)[:8,:8].flatten()[1:];return d>np.median(d)
def hashes(p):
    im=Image.open(p).convert('RGB');return ph(im),ph(im.transpose(Image.FLIP_LEFT_RIGHT))
