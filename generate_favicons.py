from PIL import Image, ImageDraw, ImageFont
import os
import json

base_dir = os.getcwd()

# Create a simple brand icon with letters PC.
size = 1024
bg_color = (31, 111, 224, 255)
text_color = (255, 255, 255, 255)

img = Image.new('RGBA', (size, size), bg_color)
d = ImageDraw.Draw(img)

try:
    font = ImageFont.truetype('arial.ttf', 520)
except Exception:
    font = ImageFont.load_default()

text = 'PC'
try:
    bbox = d.textbbox((0, 0), text, font=font)
    w, h = bbox[2] - bbox[0], bbox[3] - bbox[1]
except AttributeError:
    w, h = font.getsize(text)

d.text(((size - w) / 2, (size - h) / 2), text, font=font, fill=text_color)

png_sizes = [16, 32, 48, 180, 192, 512]
for s in png_sizes:
    out = img.resize((s, s), Image.LANCZOS)
    out.save(os.path.join(base_dir, f'favicon-{s}x{s}.png'))

img.resize((180, 180), Image.LANCZOS).save(os.path.join(base_dir, 'apple-touch-icon.png'))

ico_path = os.path.join(base_dir, 'favicon.ico')
img.save(ico_path, format='ICO', sizes=[(16, 16), (32, 32), (48, 48), (64, 64)])

manifest = {
    'name': 'Pest Control Services',
    'short_name': 'PestControl',
    'start_url': '/',
    'display': 'standalone',
    'background_color': '#1f6fe0',
    'theme_color': '#1f6fe0',
    'icons': [
        {'src': 'favicon-192x192.png', 'sizes': '192x192', 'type': 'image/png'},
        {'src': 'favicon-512x512.png', 'sizes': '512x512', 'type': 'image/png'},
    ],
}

with open(os.path.join(base_dir, 'site.webmanifest'), 'w', encoding='utf-8') as f:
    json.dump(manifest, f, ensure_ascii=False, indent=2)

print('Generated favicon assets in', base_dir)
