"""Generate 1200×630 Open Graph images in public/og/ (run after changing product names or photos).
Requires Pillow + fonttools/brotli (fonts are converted from src/fonts to /tmp/fonts)."""
import os, sys, re, json
from PIL import Image, ImageDraw, ImageFont, ImageFilter
from fontTools.ttLib import TTFont
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'public', 'og'); os.makedirs(OUT, exist_ok=True)
os.makedirs('/tmp/fonts', exist_ok=True)
_f = TTFont(os.path.join(ROOT, 'src/fonts/hanken-grotesk-latin-wght-normal.woff2')); _f.flavor = None; _f.save('/tmp/fonts/hanken.ttf')
W, H = 1200, 630
INK = (12, 12, 13); SAND = (243, 237, 226); BRASS = (210, 171, 95); MUTED = (181, 174, 162)

def font(path, size, wght):
    f = ImageFont.truetype(path, size)
    try: f.set_variation_by_axes([wght])
    except Exception: pass
    return f
SERIF = lambda s: font('/tmp/fonts/hanken.ttf', s, 500)
SANS = lambda s, w=500: font('/tmp/fonts/hanken.ttf', s, w)

def wrap(draw, text, f, width):
    words, lines, cur = text.split(), [], ''
    for w in words:
        t = (cur + ' ' + w).strip()
        if draw.textlength(t, font=f) <= width: cur = t
        else: lines.append(cur); cur = w
    lines.append(cur); return lines

def star(draw, cx, cy, r, color, width=3):
    import math
    for rot in (0, 45):
        pts = [(cx + r*math.sqrt(2)*math.cos(math.radians(45+k*90+rot)), cy + r*math.sqrt(2)*math.sin(math.radians(45+k*90+rot))) for k in range(4)]
        draw.polygon(pts, outline=color, width=width)

def make(name, title, kicker, photo, color=None):
    im = Image.new('RGB', (W, H), INK)
    if photo and os.path.exists(os.path.join(ROOT, 'public', photo.lstrip('/'))):
        ph = Image.open(os.path.join(ROOT, 'public', photo.lstrip('/'))).convert('RGB')
        pw = 520; scale = max(pw / ph.width, H / ph.height)
        ph = ph.resize((int(ph.width*scale)+1, int(ph.height*scale)+1), Image.LANCZOS)
        x0 = (ph.width - pw)//2; y0 = (ph.height - H)//2
        im.paste(ph.crop((x0, y0, x0+pw, y0+H)), (W-pw, 0))
    else:
        d0 = ImageDraw.Draw(im)
        d0.rectangle((W-520, 0, W, H), fill=(28, 26, 27))
        for yy in range(-40, H+60, 90):
            for xx in range(W-520, W+60, 90): star(d0, xx, yy, 22, (60, 55, 50), 2)
        if color: d0.ellipse((W-300, H//2-60, W-180, H//2+60), fill=color, outline=BRASS, width=4)
    d = ImageDraw.Draw(im)
    star(d, 92, 92, 18, BRASS, 3); d.ellipse((85, 85, 99, 99), fill=BRASS)
    d.text((130, 78), 'MOROCCAN BLACK SOAP', font=SANS(22, 650), fill=SAND)
    d.text((72, 190), kicker.upper(), font=SANS(20, 600), fill=BRASS)
    f = SERIF(60); y = 230
    for line in wrap(d, title, f, 560)[:4]:
        d.text((70, y), line, font=f, fill=SAND); y += 74
    d.text((72, H-78), 'Wholesale · Private label · Shipped from Marrakesh', font=SANS(20, 450), fill=MUTED)
    d.rectangle((W-520, 0, W-516, H), fill=BRASS)
    im.save(os.path.join(OUT, f'{name}.jpg'), 'JPEG', quality=84, optimize=True)

# product names/photos from the content files (English)
cat = open(os.path.join(ROOT, 'src/content/catalog.ts'), encoding='utf-8').read()
items = re.findall(r"slug: '([^']+)',\s*kind: '(\w+)',\s*status: '\w+',\s*family: '\w+',\s*color: '([^']+)',\s*image: (null|'[^']+')", cat)
prod = open(os.path.join(ROOT, 'src/content/en/products.ts'), encoding='utf-8').read()
names = dict(re.findall(r"slug: ['\"]([^'\"]+)['\"],\s*name: ['\"]([^'\"]+)['\"]", prod))
make('home', 'Authentic Moroccan Black Soap — Wholesale & Private Label', 'Beldi soap supplier', '/image/texture-eucalyptus-black-soap.webp')
make('products', 'The Moroccan black soap range', 'Black soaps, sabounia, rose buds', '/image/about-range.webp')
make('bulk-order', 'Bulk Moroccan black soap from 5 kg', 'Bulk order', '/image/export-pallet-bulk-soap.webp')
make('private-label', 'Private label black soap from 50–100 units', 'Private label', '/image/private-label-jars-alt-cropped.webp')
make('benefits', 'Benefits, uses and the hammam ritual', 'Guide', '/image/home-hammam-arm.webp')
make('blog', 'The black soap journal', 'Guides for buyers and spas', '/image/home-hammam-treatment.webp')
for slug, kind, color, img in items:
    photo = None if img == 'null' else img.strip("'")
    rgb = tuple(int(color[i:i+2], 16) for i in (1, 3, 5))
    make(f'products-{slug}', names.get(slug, slug), 'Service' if kind == 'service' else 'Moroccan black soap', photo, rgb)
print('OG images:', len(os.listdir(OUT)))
