from PIL import Image
import os

base_dir = os.getcwd()
images = [
    '1000013122.jpg',
    '1000013124.jpg',
    '1000013130.jpg',
    '1000013140.jpg',
    '1000013150.jpg',
    '1000013158.jpg',
    '1000013160.jpg'
]
sizes = [480, 800, 1200]

for img_name in images:
    src_path = os.path.join(base_dir, img_name)
    if not os.path.exists(src_path):
        print('Missing', img_name)
        continue
    with Image.open(src_path) as im:
        for w in sizes:
            ratio = w / im.width
            new_h = int(im.height * ratio)
            out = im.resize((w, new_h), Image.LANCZOS)
            out_path = os.path.join(base_dir, f"{os.path.splitext(img_name)[0]}-{w}.webp")
            out.save(out_path, 'WEBP', quality=80)
            print('Saved', out_path)
print('Done')
