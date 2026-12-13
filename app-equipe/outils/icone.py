#!/usr/bin/env python3
"""
Fabrique l'icône de l'app Mac et le logo affiché dans l'app, à partir du vrai logo Omega.

    python3 outils/icone.py

Source : mac/logo-omega.png, le logo du site (public/logo-pegase.png, sorti de outils/logo-omega.py) :
512 px, marque unie #0f1013 sur fond transparent. Si le logo du site change, recopier ce fichier puis relancer.

Sorties :
- mac/icone.png, 1024 px : plaque blanche à la grille des icônes macOS (824 px dans 1024, coins de 185 px,
  ombre légère) et logo noir au centre. mac/construire.sh en tire toutes les tailles.
- public/logo-omega.png, 96 px : le logo de la barre latérale et de l'écran de connexion.

Décision de Teo, 03/12/2026 : « le logo Omega soit le vrai logo et que la couleur de l'icône de l'app soit
blanc avec le logo Omega noir ». Elle remplace le carré « O » en dégradé de l'image de référence.
"""
from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter

APP = Path(__file__).resolve().parent.parent
TOILE, PLAQUE, RAYON = 1024, 824, 185
MARQUE = 584  # côté du carré du logo : la marque elle-même occupe environ 61 % de la plaque
FIN = 4  # les bords sont dessinés quatre fois plus grand, puis réduits

logo = Image.open(APP / "mac/logo-omega.png").convert("RGBA")

bord = (TOILE - PLAQUE) // 2
grand = Image.new("L", (TOILE * FIN, TOILE * FIN), 0)
ImageDraw.Draw(grand).rounded_rectangle(
    [bord * FIN, bord * FIN, (bord + PLAQUE) * FIN - 1, (bord + PLAQUE) * FIN - 1], RAYON * FIN, fill=255
)
forme = grand.resize((TOILE, TOILE), Image.LANCZOS)

# L'ombre : la plaque à 26 % de noir, descendue de 14 px et adoucie.
voile = Image.new("L", (TOILE, TOILE), 0)
voile.paste(forme.point(lambda v: int(v * 0.26)), (0, 14))
ombre = Image.new("RGBA", (TOILE, TOILE), (0, 0, 0, 0))
ombre.putalpha(voile.filter(ImageFilter.GaussianBlur(15)))

plaque = Image.new("RGBA", (TOILE, TOILE), (255, 255, 255, 0))
plaque.putalpha(forme)

icone = Image.alpha_composite(ombre, plaque)
marque = logo.resize((MARQUE, MARQUE), Image.LANCZOS)
icone.alpha_composite(marque, ((TOILE - MARQUE) // 2, (TOILE - MARQUE) // 2))
icone.save(APP / "mac/icone.png")

logo.resize((96, 96), Image.LANCZOS).save(APP / "public/logo-omega.png")
print("Icône écrite dans mac/icone.png, logo de l'app dans public/logo-omega.png")
