#!/usr/bin/env python3
"""Film 6 : douze images autour de chacun des vingt-deux passages, T0 à gauche, nous à droite.
usage : python3 passages-6.py <t0.mp4> <notre film.mp4, 60 i/s> <dossier hors dépôt>   six planches cmp0.jpg à cmp5.jpg
        python3 passages-6.py --nous <notre film.mp4, 60 i/s> <sortie.jpg>             nos seules images, une ligne par passage
Les planches comparées contiennent des images de T0 : elles ne vont jamais dans le dépôt.
T0 : yt-dlp -f "bv*[height<=1080]" -o t0.mp4 https://x.com/MarkKnd/status/2095477905845547492"""
import glob, os, subprocess, sys
from PIL import Image, ImageDraw, ImageFont
L, A, w, h = 480, 270, 300, 169
# nom, instant de T0 en secondes (None : plan ajouté), notre image (base 30), pas entre deux images (base 30)
P = [("Vous grandissez > Grandir", .767, 32, 1), ("le mot recule, ses copies sortent", 1.7, 60, 1), ("Grandir > Saisir une écriture", 3.07, 101, 1), ("écriture > comptes", 4.27, 137, 1),
     ("comptes > sont", 5.3, 164, 1.5), ("sont > tenus", 6.45, 201, 2), ("par > vous", 7.6, 240, 2), ("vous > la case du tableur", 8.37, 261, 1),
     ("la case est traînée", 10.1, 313, 3), ("l'erreur se répand", 11.7, 360, 2), ("tout s'efface sauf la case", 13.0, 399, 1), ("la case > Voici Omega", 13.87, 423, 1),
     ("le vert se retire en cadre", 14.63, 449, 1), ("le logo > la facture", 15.45, 473, 1), ("chaque pièce, lue > puis rangée", None, 525, 1.5), ("puis rangée > et rapprochée", None, 567, 1.5),
     ("la caméra entre, Rapprochée", 16.25, 600, 1.5), ("Rapprochée > Tenez", 17.47, 635, 1), ("Tenez > votre entreprise,", 17.8, 650, 1.5), ("entreprise > pas vos comptes", 19.15, 686, 1.5),
     ("pas vos comptes > Omega", 20.53, 727, 1), ("Omega > omegaai.fr", 21.5, 758, 1.5)]

def lire(f, ips):
    r = subprocess.run(["ffmpeg", "-v", "error", "-i", f, "-vf", f"fps={ips},scale={L}:{A}:flags=lanczos", "-pix_fmt", "rgb24", "-f", "rawvideo", "-"], capture_output=True, check=True).stdout
    t = L * A * 3
    return [r[i * t:(i + 1) * t] for i in range(len(r) // t)]

def vignette(images, i):
    return Image.frombytes("RGB", (L, A), images[min(len(images) - 1, max(0, round(i)))]).resize((w, h), Image.LANCZOS)

F = ImageFont.truetype(glob.glob("/usr/share/fonts/**/*Sans*.ttf", recursive=True)[0], 20)
if sys.argv[1] == "--nous":
    N, S = lire(sys.argv[2], 60), Image.new("RGB", (12 * (w + 4) + 8, len(P) * (h + 34) + 8), (138, 138, 138)); d = ImageDraw.Draw(S)
    for r, (n, t, o, p) in enumerate(P):
        y = 8 + r * (h + 34); d.text((8, y), f"{r + 1}. {n}   ·   {o / 30:.2f} s   ·   une image toutes les {p * 1000 / 30:.0f} ms   ·   " + (f"T0 {t} s" if t else "plan ajouté"), fill=(255, 255, 255), font=F)
        for k in range(12): S.paste(vignette(N, (o + (k - 6) * p) * 2), (8 + k * (w + 4), y + 28))
    S.save(sys.argv[3], quality=86); print(sys.argv[3], S.size); sys.exit()
T, N, O = lire(sys.argv[1], 30), lire(sys.argv[2], 60), sys.argv[3]; os.makedirs(O, exist_ok=True)
for g in range(0, len(P), 4):
    Q = P[g:g + 4]; S = Image.new("RGB", (8 * (w + 3) + 20, len(Q) * (3 * (h + 3) + 30)), (120, 120, 120)); d = ImageDraw.Draw(S)
    for r, (n, t, o, p) in enumerate(Q):
        y = r * (3 * (h + 3) + 30); d.text((6, y + 3), f"{g + r + 1}. {n} | T0 " + (f"{t} s" if t else "n'a pas ce plan") + f" | nous {o / 30:.2f} s | une image toutes les {p * 1000 / 30:.0f} ms", fill=(255, 255, 0), font=F)
        for k in range(12):
            x, Y = (k % 4) * (w + 3), y + 28 + (k // 4) * (h + 3)
            if t: S.paste(vignette(T, t * 30 + (k - 6) * p), (x, Y))
            S.paste(vignette(N, (o + (k - 6) * p) * 2), (x + 4 * (w + 3) + 16, Y))
    S.save(f"{O}/cmp{g // 4}.jpg", quality=88); print(f"{O}/cmp{g // 4}.jpg")
