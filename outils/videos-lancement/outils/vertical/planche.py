"""Planche d'images en hauteur : [Z=1] python3 -I planche.py <dossier> <sortie.jpg> <largeur> <colonnes> <image>…
Z=1 teinte les zones qu'Instagram recouvre : 220 px en haut, 400 en bas, 120 à droite dans la moitié basse."""
import os, sys
from PIL import Image, ImageDraw
S, out, W, C = sys.argv[1], sys.argv[2], int(sys.argv[3]), int(sys.argv[4]); I = sys.argv[5:]; H = W * 16 // 9; R = -(-len(I) // C); s = Image.new('RGB', (C * (W + 8) - 8, R * (H + 8) - 8), (120, 120, 120))
for i, f in enumerate(I):
    a = Image.open(f'{S}/{f}.png').convert('RGBA'); b = Image.new('RGBA', a.size, (238, 243, 248, 255)); b.alpha_composite(a)
    if os.environ.get('Z'):
        z = Image.new('RGBA', a.size); d = ImageDraw.Draw(z); [d.rectangle(q, fill=(255, 60, 60, 40)) for q in ((0, 0, 1080, 219), (0, 1520, 1080, 1919), (960, 960, 1080, 1519))]; b.alpha_composite(z)
    b = b.convert('RGB').resize((W, H), Image.LANCZOS); ImageDraw.Draw(b).text((8, 6), f, fill=(200, 0, 0)); s.paste(b, (i % C * (W + 8), i // C * (H + 8)))
s.save(out, quality=92); print(s.size)
