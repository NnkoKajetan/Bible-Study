"""Make the small picture of each story for the story path (img/small/NN.jpg).

Run from the repository root after you add pictures to img/:  python3 tools/make_thumbs.py
The site uses the full picture when a small one is missing, but it then loads slowly on a phone.
"""
from pathlib import Path
from PIL import Image

out = Path("img/small")
out.mkdir(exist_ok=True)
# 17a.jpg, 17b.jpg and so on are extra scenes inside a story; the path does not show them
for src in sorted(p for p in Path("img").glob("*.jpg") if p.stem.isdigit()):
    dst = out / src.name
    if dst.exists() and dst.stat().st_mtime >= src.stat().st_mtime:
        continue
    im = Image.open(src).convert("RGB")
    im.thumbnail((440, 440))
    im.save(dst, quality=78, optimize=True, progressive=True)
    print("made", dst)
