"""Ce qui est imprimé sur la feuille de la vidéo 2 : le recto de chaque étape, le verso, le fond.
usage : python3 impression.py <dossier de sortie>   (textes en HTML, rendus par Chromium)
"""
import pathlib, subprocess, sys
import numpy as np
from PIL import Image, ImageFilter

ICI = pathlib.Path(__file__).resolve().parent
POL = (ICI / "../kit/public/polices").resolve()
S = pathlib.Path(sys.argv[1]); S.mkdir(parents=True, exist_ok=True)


def signature(sortie, l=1500, h=640):
    """Une signature à la plume : courbe lissée, trait plus épais en descente, fin aux deux bouts."""
    from scipy.interpolate import splprep, splev
    from PIL import ImageDraw
    traits = [[(196, 250), (280, 176), (356, 84), (350, 30), (306, 60), (276, 190), (258, 340), (232, 452), (196, 486), (186, 456), (232, 446), (306, 476), (366, 446), (404, 372), (414, 352), (416, 440), (446, 366), (456, 352), (460, 438), (490, 372), (500, 360), (508, 432), (540, 384), (560, 412), (600, 398), (690, 404), (840, 372), (1060, 316), (1330, 236)],
              [(128, 566), (300, 530), (560, 496), (800, 486), (940, 490)]]
    k = 2; m = Image.new("L", (l * k, h * k), 0); d = ImageDraw.Draw(m)
    for t in traits:
        p = np.array(t, float).T; tck, _ = splprep(p, s=len(t) * 9, k=3); u = np.linspace(0, 1, 9000); x, y = splev(u, tck); dx, dy = splev(u, tck, der=1); des = np.clip(np.array(dy) / np.hypot(dx, dy), -1, 1)
        e = 9.5 + 9 * np.clip(des, 0, 1) + 1.2 * np.sin(u * 17); e = np.convolve(np.pad(e, 80, "edge"), np.ones(161) / 161, "valid") * np.clip(u / .03, .25, 1) * np.clip((1 - u) / .12, .16, 1)
        for a, b, c in zip(x, y, e): d.ellipse([k * (a - c / 2), k * (b - c / 2), k * (a + c / 2), k * (b + c / 2)], fill=255)
    m = m.resize((l, h), Image.LANCZOS); o = Image.new("RGBA", (l, h), (206, 20, 48, 0)); o.putalpha(m.point(lambda v: int(v * .94))); o.save(sortie)


CSS = f"""@font-face{{font-family:I;src:url('file://{POL}/Inter.woff2');font-weight:100 900}}
*{{margin:0;box-sizing:border-box}} body{{font-family:I;color:#1a1b1f;font-feature-settings:'ss03','cv11';font-optical-sizing:auto}}
.p{{position:relative;overflow:hidden}} .a{{position:absolute;white-space:nowrap}} .t{{font-weight:600;letter-spacing:-.045em;line-height:1}} .g{{color:#8a8b93;font-weight:500;letter-spacing:-.02em}}
.l{{position:absolute;left:170px;right:170px;display:flex;justify-content:space-between;font-size:86px;font-weight:500;letter-spacing:-.028em}} .f{{position:absolute;left:170px;right:170px;height:4px;background:#e6e4e1}}
sup{{font-size:.5em;vertical-align:baseline;position:relative;top:-.02em;color:#8a8b93;letter-spacing:-.02em;margin-left:.06em}}"""
MONTANT = '2&#8239;150<sup>,00&nbsp;€</sup>'
PAGES = {
    # (largeur, hauteur, corps)
    "devis": (2100, 2970, f"""<div class="a t" style="left:160px;top:190px;font-size:250px">Devis</div><div class="a g" style="right:170px;top:318px;font-size:86px">D-0312</div>
      <div class="l" style="top:640px"><span>Cartouche d’encre noire</span></div><div class="l" style="top:800px"><span>Ramette A4</span></div><div class="l" style="top:960px"><span>Classeur à levier</span></div>
      <div class="f" style="top:1160px"></div><div class="a t" style="right:160px;top:1290px;font-size:330px">{MONTANT}</div>
      <img src="signature.png" style="position:absolute;right:110px;top:1860px;width:1600px">"""),
    "reserve": (2100, 1485, """<div class="a t" style="left:0;right:0;text-align:center;top:470px;font-size:430px;letter-spacing:-.055em">Réservé</div>
      <div class="a g" style="left:0;right:0;text-align:center;top:1010px;font-size:112px">38 articles</div>"""),
    "facture": (2100, 2970, f"""<div class="a t" style="left:160px;top:250px;font-size:250px">Facture</div><div class="a g" style="right:170px;top:378px;font-size:86px">F-2054</div>
      <div class="a t" style="left:160px;top:1300px;font-size:372px">{MONTANT}</div><div class="a g" style="left:172px;top:1760px;font-size:86px">Total TTC</div>
      <div class="l" style="top:2380px"><span>Lemaire SAS</span></div>"""),
    "colis": (1750, 920, """<div class="a t" style="left:104px;bottom:112px;font-size:196px;color:#fff">Lemaire SAS</div><div class="a" style="right:104px;bottom:138px;font-size:84px;font-weight:500;letter-spacing:-.02em;color:#ffffffe6">BL-0871</div>"""),
    "repli-dessus": (1900, 1250, """<img src="omega.png" style="position:absolute;left:120px;top:120px;width:270px"><div class="a t" style="left:112px;bottom:118px;font-size:300px">Omega</div>"""),
    "releve": (7600, 620, f"""<div class="a g" style="left:2700px;top:236px;font-size:150px">Virement reçu</div><div class="a t" style="left:3960px;top:206px;font-size:206px;letter-spacing:-.04em">Lemaire SAS</div>
      <div class="a t" style="left:5550px;top:182px;font-size:260px">+&#8239;{MONTANT}</div>"""),
}


def degrade(l, h, taches, fond, flou, fin=None, gain=1.0):
    """Taches de couleur très floues, additionnées par poids : la même matière pour le verso et pour le fond."""
    y, x = np.mgrid[0:h, 0:l].astype(np.float32); x /= l; y /= h
    n = np.zeros((h, l, 3), np.float32) + np.array(fond, np.float32) * .35; p = np.full((h, l, 1), .35, np.float32)
    for (cx, cy, r, c) in taches:
        w = np.exp(-(((x - cx) ** 2 + ((y - cy) * h / l) ** 2) / (2 * r * r)))[..., None]; n += w * np.array(c, np.float32); p += w
    if fin:   # fond : 16 bits par couleur, pour qu'aucune bande ne se voie dans le dégradé
        subprocess.run(["ffmpeg", "-y", "-v", "error", "-f", "rawvideo", "-pix_fmt", "rgb48le", "-s", f"{l}x{h}", "-i", "-", str(fin)], input=np.clip(n / p * 257 * gain, 0, 65535).astype("<u2").tobytes(), check=True); return
    a = n / p + np.random.default_rng(3).normal(0, .8, (h, l, 1)); return Image.fromarray(np.clip(a, 0, 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(flou))


hexa = lambda s: tuple(int(s[i:i + 2], 16) for i in (1, 3, 5))
degrade(1050, 1485, [(.12, .1, .3, hexa("#b9d2e6")), (.8, .14, .26, hexa("#f6c9cb")), (.3, .5, .26, hexa("#f0808a")), (.86, .62, .34, hexa("#d61a37")), (.2, .95, .3, hexa("#e23a4f")), (1, .97, .17, hexa("#d61a37")), (.72, .93, .12, hexa("#f7b4b3"))], hexa("#f3a9ab"), 6).save(S / "verso.png")
FONDS = {"colis": f"url(file://{S}/verso-colis.png) 0 0/100% 100%"}
ROUGE, ROSE, PALE, CIEL = map(hexa, ("#d61a37", "#ef7480", "#f7c9c9", "#b9d2e6"))
degrade(1750, 920, [(.12, 1, .3, ROUGE), (.55, .95, .26, hexa("#da2440")), (1, .55, .24, ROSE), (.95, .0, .2, hexa("#f6b9ba")), (.1, .0, .22, hexa("#e4475a")), (.5, .1, .2, hexa("#ea6572"))], hexa("#e2485c"), 5).save(S / "verso-colis.png")
degrade(1250, 920, [(.05, .7, .3, hexa("#dc2843")), (.6, .4, .3, ROSE), (.98, .1, .3, PALE)], hexa("#ea6572"), 5).save(S / "colis-cote.png")
degrade(1750, 1550, [(.5, 1, .30, hexa("#ff909c")), (.1, .8, .3, hexa("#fb8390")), (.5, .55, .24, hexa("#f25d70")), (.5, .26, .16, hexa("#e8465d")), (.5, .0, .10, hexa("#ee6a79"))], hexa("#f25d70"), 5).save(S / "colis-dessus.png")
d = Image.open(S / "colis-dessus.png"); t = Image.new("L", d.size, 0); t.paste(150, (0, 268, 1750, 275)); d.paste(Image.new("RGB", d.size, "#ffd9dc"), (0, 0), t.filter(ImageFilter.GaussianBlur(1.6))); d.save(S / "colis-dessus.png")   # l'encre s'use sur l'arête du pli
degrade(960, 540, [(.0, .08, .36, hexa("#d3e4f0")), (.45, .0, .36, hexa("#e2ecf2")), (1, .0, .3, hexa("#e3ebf1")), (.0, 1, .34, hexa("#efefed")), (.45, 1, .3, hexa("#f6ede8")), (1, .95, .46, hexa("#f9e2dc")), (.66, .5, .2, hexa("#f1f2f2"))], hexa("#eaeff1"), 8, S / "fond.png", 1.0)
o = Image.open(ICI / "../kit/public/logo/omega-noir.png").convert("RGBA"); z = Image.new("RGBA", o.size, (211, 24, 54, 255)); z.putalpha(o.getchannel("A")); z.save(S / "omega.png"); signature(S / "signature.png")
args = []
for nom, (l, h, corps) in PAGES.items():
    (S / f"{nom}.html").write_text(f"<meta charset=utf-8><style>{CSS}</style><div class=p style='width:{l}px;height:{h}px;background:{FONDS.get(nom, '#fdfcfb')}'>{corps}</div>")
    args += [str(S / f"{nom}.html"), str(S / f"{nom}.png"), str(l), str(h)]
subprocess.run(["node", str(ICI / "../outils/page.js"), *args], check=True)
r = Image.open(S / "reserve.png").convert("RGB"); d = Image.new("RGB", (2100, 2970), "#fdfcfb"); d.paste(r, (0, 1485)); d.save(S / "reserve2.png")
# la bande en accordéon : cinq volets, Omega sur le dernier
b = Image.new("RGB", (9500, 1250), "#fdfcfb"); b.paste(Image.open(S / "repli-dessus.png").convert("RGB"), (7600, 0)); b.save(S / "repli.png")
degrade(2375, 312, [(.3, .5, .05, hexa("#e23a50")), (.24, .5, .05, ROSE), (.37, .5, .05, PALE), (.68, .4, .06, hexa("#e23a50")), (.62, .6, .06, ROSE), (.78, .5, .05, PALE)], hexa("#ea6572"), 5).save(S / "verso-bande.png")
# les quatre côtés du colis, bout à bout : gauche, avant, droite, arrière (1000 px par unité)
t = Image.new("RGB", (6000, 920)); cote = Image.open(S / "colis-cote.png"); t.paste(cote.transpose(Image.FLIP_LEFT_RIGHT), (0, 0)); t.paste(Image.open(S / "colis.png").convert("RGB"), (1250, 0)); t.paste(cote, (3000, 0)); t.paste(Image.open(S / "verso-colis.png"), (4250, 0)); t.save(S / "colis-tour.png")
print("fait")
