"""Write src/content/image-manifest.json: intrinsic width/height of every image the site uses,
so next/image gets correct dimensions (no layout shift). next/image handles AVIF/WebP and sizes.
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
    manifest[rel] = entry
json.dump(manifest, open(os.path.join(ROOT, 'src/content/image-manifest.json'), 'w'), indent=1, sort_keys=True)
print(len(manifest), 'images')
