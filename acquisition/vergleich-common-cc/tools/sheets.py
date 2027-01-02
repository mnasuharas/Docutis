"""Contact sheets for the first look: one picture per figure, grouped by topic. Writes sheets/<topic>-<n>.jpg and index.json."""
import sys, json, re
from PIL import Image, ImageDraw, ImageFont
from common import *
from topics import TOPICS
COLS, ROWS, W, H = 6, 4, 260, 250
(WORK / 'sheets').mkdir(exist_ok=True)
arts = {a['pmc']: a for a in load('screened.json')}; figs = load('figures.json'); done = set(load('looked.json', []))
count = {t: sum(t in a['topics'] for a in arts.values()) for t in TOPICS}
groups = {}
for f in figs:
    a = arts.get(f['pmc']); k = f['pmc'] + '|' + f['fig']
    if not a or k in done or f.get('skin', 1) <= .25: continue
    own = [t for t in a['topics'] if re.search(TOPICS[t][2], f['caption'], re.I)] or a['intitle'] or a['topics']
    t = min(own, key=lambda t: (t not in a['intitle'], count[t]))
    groups.setdefault(t, []).append((0 if t in a['intitle'] else 1, 0 if a['age'] == 'adult' else 1, a['type'] != 'case-report', f['pmc'], f['fig'], f))
index = {}
font = ImageFont.load_default(14)
want = sys.argv[1].split(',') if len(sys.argv) > 1 else list(groups)
cap = int(sys.argv[2]) if len(sys.argv) > 2 else 9999
for t in want:
    g = [x[-1] for x in sorted(groups.get(t, []), key=lambda x: x[:-1])][:cap]
    for s in range(0, len(g), COLS * ROWS):
        part = g[s:s + COLS * ROWS]; rows = -(-len(part) // COLS)
        im = Image.new('RGB', (COLS * W, rows * H), 'white'); d = ImageDraw.Draw(im)
        name = f'{t}-{s // (COLS * ROWS) + 1}'
        for i, f in enumerate(part):
            try: p = Image.open(WORK / 'src' / f['file']).convert('RGB')
            except Exception: continue
            p.thumbnail((W - 6, H - 22)); x, y = i % COLS * W, i // COLS * H
            im.paste(p, (x + 3, y + 19)); d.text((x + 3, y + 2), f'{i + 1}  {f["pmc"][3:]} {f["label"][:9]}', fill='black', font=font)
            index.setdefault(name, []).append(f['pmc'] + '|' + f['fig'])
        im.save(WORK / 'sheets' / (name + '.jpg'), quality=80)
    print(t, len(g), end='; ')
save('index.json', {**load('index.json', {}), **index}); print(len(index), 'sheets')
