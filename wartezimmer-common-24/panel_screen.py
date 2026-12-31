"""Read-only similarity triage. Windows approximate panel layout, never export as image edits or annotations."""
from pathlib import Path
from PIL import Image
import json, sys
from screen import compare
from hashlib import sha256
# Fractions of the article figure for comparison only. Final crop decisions remain open.
windows = {
  722:(0,0,1/3,1), 723:(.13,.31,.85,.84), 724:(0,0,.5,.5),
  728:(0,0,.5,.5), 730:(0,0,.2,1), 732:(0,0,1/3,.51),
  733:(0,0,.5,.5), 734:(0,.13,.5,.94), 735:(0,0,.29,1),
  736:(.03,.09,.99,.96), 738:(0,0,.44,1), 740:(0,0,.50,1),
  741:(.46,0,1,.72), 742:(0,.5,.5,1), 743:(.1,.58,.95,.98), 744:(0,0,1/3,1)
}

def signature(image, box):
    left,top,right,bottom=box
    thumb=image.convert('L').resize((9,8),Image.Resampling.LANCZOS,
            box=(left*image.width,top*image.height,right*image.width,bottom*image.height))
    def digest(x):
        return '%016x'%sum((thumb.getpixel((x(i),j))>thumb.getpixel((x(i+1),j)))<<(j*8+i)
                           for j in range(8) for i in range(8))
    return {'dhash':digest(lambda x:x),'mirror':digest(lambda x:8-x)}

def screen(folder, db):
    out={}
    db['references']={}
    for src in json.loads(Path('images.json').read_text()):
        key=src['id']
        path=folder/(key+'.photo')
        if sha256(path.read_bytes()).hexdigest()!=src['sha256']:raise ValueError(key)
        with Image.open(path) as im:
            box=windows.get(int(key[-3:]),(0,0,1,1))
            sig=signature(im,box)
        # Sentinel only enables the hash comparison. The source byte check above is separate.
        screen=compare(dict(sha256='panel',**sig),db)
        out[key]=dict(**sig,near=screen['near'],sourceDigest=src['sha256'])
        db['images'][key]=dict(sha256='',**sig)
    return dict(method='Reviewer-estimated panel layout windows, greyscale 64-bit horizontal dHash and mirror, Hamming distance <=9. Compared to repository and previous windows. These hashes cannot exclude other crops, visits or angles.',results=out)

if __name__=='__main__':
    print(json.dumps(screen(Path(sys.argv[1]),json.load(open(sys.argv[2]))),indent=2))
