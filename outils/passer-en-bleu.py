"""Passe en bleu les violets, rouges et orangés d'une vidéo ou d'une image.

    python3 outils/passer-en-bleu.py entrée.mp4 sortie.mp4
    python3 outils/passer-en-bleu.py entrée.jpg sortie.jpg

Le 22/12/2026, Teo : « enlève aussi l'orange sur le site, je veux du bleu ».
Les vidéos de l'accueil et de Formation portaient encore l'ancien dégradé
(violet, rouge, orange). Une table de couleurs remplace ces teintes par la
rampe des bandeaux de l'accueil (components/accueil-sx/RubanFibre.tsx), à
luminosité et saturation égales, au débit de la source plus 12 %. Les gris, les noirs, les verts et les bleus
ne bougent pas. Le son est recopié tel quel. Il faut ffmpeg et Pillow."""
import colorsys
import json
import os
import subprocess
import sys
import tempfile

RAMPE = [(0x16, 0x2C, 0xE6), (0x0B, 0x3F, 0xF5), (0x0A, 0x55, 0xFF), (0x0A, 0x78, 0xFF), (0x22, 0x9F, 0xFA), (0x67, 0xCA, 0xF2)]
RAMPE = [tuple(c / 255 for c in x) for x in RAMPE]
N = 49


def rampe(p):
    p = min(max(p, 0), 1) * (len(RAMPE) - 1)
    i = min(int(p), len(RAMPE) - 2)
    return [a + (b - a) * (p - i) for a, b in zip(RAMPE[i], RAMPE[i + 1])]


def poids(h):
    """1 du violet à l'orange, 0 du jaune au bleu, avec un fondu aux deux bords."""
    if h >= 246 or h <= 48:
        return 1
    if h > 228:
        return (h - 228) / 18
    if h < 62:
        return (62 - h) / 14
    return 0


def convertir(r, v, b):
    h, s, l = colorsys.rgb_to_hsv(r, v, b)
    h *= 360
    w = poids(h)
    if not w or s < 0.02:
        return r, v, b
    # du violet (258°) à l'orange (48°, soit 408°) ; avant 258°, le premier arrêt :
    # un saut ici déchire les dégradés flous
    t = rampe(0 if 228 < h < 258 else ((h - 258) % 360) / 150)
    return tuple(min(max(x * (1 - w) + (l * (1 - s) + l * s * c) * w, 0), 1) for x, c in zip((r, v, b), t))


def table(chemin):
    with open(chemin, "w") as f:
        f.write(f"LUT_3D_SIZE {N}\n")
        for b in range(N):
            for v in range(N):
                for r in range(N):
                    f.write("%.5f %.5f %.5f\n" % convertir(r / (N - 1), v / (N - 1), b / (N - 1)))


def main():
    entree, sortie = sys.argv[1:3]
    dossier = tempfile.mkdtemp()
    cube = os.path.join(dossier, "bleu.cube")
    table(cube)
    if not entree.endswith(".mp4"):
        from PIL import Image

        ppm = os.path.join(dossier, "s.png")
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", entree, "-vf", f"format=gbrp,lut3d={cube}:interp=tetrahedral", ppm], check=True)
        Image.open(ppm).convert("RGB").save(sortie, quality=88)
        return
    flux = json.loads(subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_streams", "-of", "json", entree], capture_output=True, text=True, check=True).stdout)["streams"][0]
    matrice = flux.get("color_space", "bt709")
    m = "bt601" if matrice in ("bt470bg", "smpte170m") else "bt709"
    debit = int(int(flux["bit_rate"]) * 1.12)
    vf = f"scale=in_color_matrix={m},format=gbrp,lut3d={cube}:interp=tetrahedral,scale=out_color_matrix={m}:out_range=tv,format=yuv420p"
    subprocess.run(
        ["ffmpeg", "-v", "error", "-y", "-i", entree, "-vf", vf, "-c:v", "libx264", "-preset", "medium",
         "-b:v", str(debit), "-maxrate", str(debit * 3), "-bufsize", str(debit * 6),
         "-colorspace", matrice, "-color_range", "tv", "-c:a", "copy", "-movflags", "+faststart", sortie],
        check=True,
    )


if __name__ == "__main__":
    main()
