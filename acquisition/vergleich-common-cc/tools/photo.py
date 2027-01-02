"""Cheap pre-sort: share of warm skin-like pixels. Charts, slides and stained sections fall out. Adds 'skin' to figures.json."""
from concurrent.futures import ProcessPoolExecutor
import numpy as np
from PIL import Image
from common import *
def skin(name):
    try:
        im = Image.open(WORK / 'src' / name).convert('RGB'); im.thumbnail((160, 160)); a = np.asarray(im).astype(int); r, g, b = a[..., 0], a[..., 1], a[..., 2]
        white = (a.min(-1) > 244)
        return round(float(((r > g + 8) & (g >= b - 6) & (r > 50) & ~white).mean()), 3)
    except Exception: return 0.0
if __name__ == '__main__':
    F = load('figures.json'); todo = [f for f in F if 'skin' not in f]
    with ProcessPoolExecutor(4) as ex:
        for f, s in zip(todo, ex.map(skin, [f['file'] for f in todo], chunksize=20)): f['skin'] = s
    save('figures.json', F); print(len(todo), 'scored', sum(f['skin'] > .25 for f in F), 'kept of', len(F))
