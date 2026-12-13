# Tire du logo de Kratos (logo/source.png, noir sur blanc) l'icône de l'app, le logo blanc de la fenêtre
# et le signe de la barre des menus.
#   python3 outils/logo.py        (depuis app-equipe/kratos ; demande Pillow)
# Les trois images produites sont gardées dans logo/ : la construction de l'app n'a pas besoin de Pillow.
from PIL import Image, ImageChops, ImageDraw, ImageFilter
import os

ICI = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
source = Image.open(os.path.join(ICI, "logo", "source.png")).convert("L")
encre = ImageChops.invert(source)                      # 255 = noir du logo
encre = encre.point(lambda v: 0 if v < 40 else min(255, int((v - 40) * 255 / 175)))

# Le cadre du logo entier, puis celui du signe seul : la première large bande vide sépare le K du mot.
plein = encre.point(lambda v: 255 if v > 128 else 0)
gauche, haut, droite, bas = plein.getbbox()
colonnes = [plein.crop((x, haut, x + 1, bas)).getbbox() is not None for x in range(gauche, droite)]
vide, fin_signe = 0, None
for i, pleine in enumerate(colonnes):
    vide = 0 if pleine else vide + 1
    if vide == 30:
        fin_signe = gauche + i - 29
        break
signe_cadre = plein.crop((gauche, haut, fin_signe, bas)).getbbox()
signe = encre.crop((gauche + signe_cadre[0], haut + signe_cadre[1], gauche + signe_cadre[2], haut + signe_cadre[3]))
print("logo", (gauche, haut, droite, bas), "signe", signe.size)

def net(masque, largeur):
    """Agrandit un masque en gardant des bords francs : on agrandit large, on durcit, on réduit."""
    k = max(1, round(largeur * 4 / masque.width))
    grand = masque.resize((masque.width * k, masque.height * k), Image.LANCZOS)
    grand = grand.point(lambda v: 0 if v < 96 else 255 if v > 160 else int((v - 96) * 255 / 64))
    return grand.resize((largeur, round(masque.height * largeur / masque.width)), Image.LANCZOS)

# 1. L'icône : le signe noir sur un carré blanc aux coins ronds, aux proportions des icônes du Mac.
T = 1024
icone = Image.new("RGBA", (T, T), (0, 0, 0, 0))
ombre = Image.new("L", (T, T), 0)
ImageDraw.Draw(ombre).rounded_rectangle((100, 112, 924, 936), radius=186, fill=70)
icone.paste((0, 0, 0, 255), (0, 0), ombre.filter(ImageFilter.GaussianBlur(14)))
fond = Image.new("L", (T * 2, T * 2), 0)
ImageDraw.Draw(fond).rounded_rectangle((200, 200, 1848, 1848), radius=372, fill=255)
icone.paste((255, 255, 255, 255), (0, 0), fond.resize((T, T), Image.LANCZOS))
k = net(signe, 470)
icone.paste((10, 10, 10, 255), ((T - k.width) // 2, (T - k.height) // 2), k)
icone.save(os.path.join(ICI, "logo", "icone.png"))

# 2. Le logo de la barre : le signe et le mot, en blanc sur fond transparent.
entier = encre.crop((gauche - 4, haut - 4, droite + 4, bas + 4))
m = net(entier, 1100)
blanc = Image.new("RGBA", m.size, (255, 255, 255, 0))
blanc.putalpha(m)
blanc.save(os.path.join(ICI, "logo", "logo-blanc.png"))

# 3. Le signe de la barre des menus : le K seul, noir sur fond transparent (le Mac le teinte selon le thème).
s = net(signe, round(signe.width * 72 / signe.height))
barre = Image.new("RGBA", s.size, (0, 0, 0, 0))
barre.putalpha(s)
barre.save(os.path.join(ICI, "logo", "barre.png"))
print("icône", icone.size, "logo blanc", blanc.size, "barre", barre.size)
