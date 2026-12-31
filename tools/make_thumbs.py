"""Make the small picture of each story for the story path (img/small/NN.jpg).

Run from the repository root after you add pictures to img/:  python3 tools/make_thumbs.py
The site uses the full picture when a small one is missing, but it then loads slowly on a phone.
"""
from pathlib import Path
from PIL import Image

out = Path("img/small")
out.mkdir(exist_ok=True)
for src in sorted(Path("img").glob("*.jpg")):
    dst = out / src.name
    if dst.exists() and dst.stat().st_mtime >= src.stat().st_mtime:
        continue
    im = Image.open(src).convert("RGB")
    im.thumbnail((440, 440))
    im.save(dst, quality=78, optimize=True, progressive=True)
    print("made", dst)
