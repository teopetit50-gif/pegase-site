"""flux.py <dossier net> : toutes les images en RVB brut sur la sortie. Un seul décodage pour toutes : lues directement par ffmpeg,
les images nettes (4:2:0) et moyennées (4:4:4) passent par deux conversions et la vidéo scintille d'un niveau."""
import sys, os, re
from collections import deque
from concurrent.futures import ThreadPoolExecutor
from PIL import Image
d = sys.argv[1]; F = sorted(os.listdir(d), key=lambda f: int(re.sub(r"\D", "", f))); lit = lambda f: Image.open(os.path.join(d, f)).convert("RGB").tobytes()
with ThreadPoolExecutor(3) as ex:
    q = deque(); it = iter(F)
    for f in it:
        q.append(ex.submit(lit, f))
        if len(q) >= 12: sys.stdout.buffer.write(q.popleft().result())
    while q: sys.stdout.buffer.write(q.popleft().result())
