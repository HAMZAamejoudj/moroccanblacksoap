"""Create 640px-wide WebP variants for site images and write src/content/image-manifest.json
(width/height for every image used, so <img> tags reserve space and avoid layout shift).
Run: python3 scripts/build-image-variants.py   (requires Pillow)"""
import json, os, re, glob
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PUBLIC = os.path.join(ROOT, 'public')
used = set()
for f in glob.glob(os.path.join(ROOT, 'src/**/*.ts*'), recursive=True):
    for m in re.findall(r"/image/[A-Za-z0-9_\-./]+\.(?:webp|png|jpe?g|svg)", open(f, encoding='utf-8').read()):
        used.add(m)
manifest = {}
for rel in sorted(used):
    path = os.path.join(PUBLIC, rel.lstrip('/'))
    if not os.path.exists(path) or rel.endswith('.svg') or '-640.' in rel:
        continue
    im = Image.open(path)
    w, h = im.size
    entry = {'w': w, 'h': h}
    if w > 760:
        small = rel.rsplit('.', 1)[0] + '-640.webp'
        sp = os.path.join(PUBLIC, small.lstrip('/'))
        if not os.path.exists(sp):
            im2 = im.convert('RGB') if im.mode not in ('RGB', 'RGBA') else im
            im2.resize((640, round(h * 640 / w)), Image.LANCZOS).save(sp, 'WEBP', quality=78, method=6)
        entry['small'] = small
    manifest[rel] = entry
json.dump(manifest, open(os.path.join(ROOT, 'src/content/image-manifest.json'), 'w'), indent=1, sort_keys=True)
print(len(manifest), 'images')
