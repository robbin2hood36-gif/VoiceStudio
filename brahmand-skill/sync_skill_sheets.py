"""Copy the character sheets into the bramhand-katha-video skill.
Writes <skill>/sheets/<name>.jpg (full) and <name>_pN.jpg (readable sections).
Re-run after re-rendering any sheet PNG:  python3 brahmand-skill/sync_skill_sheets.py"""
import glob, os
from PIL import Image
HERE = os.path.dirname(os.path.abspath(__file__))
DST = os.path.join(HERE, '..', '.claude', 'skills', 'bramhand-katha-video', 'sheets')
os.makedirs(DST, exist_ok=True)
for f in glob.glob(os.path.join(DST, '*.jpg')): os.remove(f)
NAMES = {'sheet.png': 'master-style', 'sheet-vishnu.png': 'vishnu', 'sheet-mahadev.png': 'mahadev', 'sheet-brahma.png': 'brahma',
         'sheet-devi.png': 'devi', 'sheet-asura.png': 'asura-lok', 'sheet-jiv-jantu.png': 'jiv-jantu-brahmand-kit'}
for src, name in NAMES.items():
    im = Image.open(os.path.join(HERE, src)).convert('RGB')
    im.save(os.path.join(DST, name + '.jpg'), quality=86, optimize=True)
    W, H = im.size; step = 1800; n = (H + step - 1) // step
    for i in range(n):
        part = im.crop((0, i * step, W, min(H, (i + 1) * step + 120)))
        part = part.resize((1600, round(part.height * 1600 / W)), Image.LANCZOS)
        part.save(os.path.join(DST, f'{name}_p{i + 1}.jpg'), quality=86, optimize=True)
    print(name, n, 'parts')
