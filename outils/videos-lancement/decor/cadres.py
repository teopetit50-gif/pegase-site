"""Pose les phrases sur les rendus de feuille.py et monte la planche des six cadres.
usage : python3 cadres.py <dossier des rendus> <sortie> [planche.jpg]
"""
import pathlib, subprocess, sys
import numpy as np
from PIL import Image

ICI = pathlib.Path(__file__).resolve().parent; R, S = pathlib.Path(sys.argv[1]).resolve(), pathlib.Path(sys.argv[2]).resolve(); S.mkdir(parents=True, exist_ok=True)
PHRASES = [("devis", "Votre client dit oui."), ("reserve", "Le stock est réservé."), ("colis", "La livraison part."), ("facture", "La facture est prête."), ("releve", "La banque la reconnaît."), ("liasse", "Toute votre entreprise.<br>Au même endroit.")]
CSS = f"@font-face{{font-family:I;src:url('file://{(ICI / '../kit/public/polices').resolve()}/Inter.woff2');font-weight:100 900}}*{{margin:0}}body{{width:1920px;height:1080px;overflow:hidden;font-family:I;font-optical-sizing:auto}}div{{position:absolute;left:124px;top:400px;font-size:72px;font-weight:600;letter-spacing:-.045em;line-height:1.12;color:#1b1c21;white-space:nowrap}}"
args, faits = [], []
for nom, texte in PHRASES:
    if not (R / f"{nom}.png").exists(): continue
    tmp = S / f"{nom}-fond.png"; subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", str(R / f"{nom}.png"), "-vf", "scale=1920:1080:flags=lanczos,noise=alls=2:allf=t,format=rgb24", str(tmp)], check=True)
    (S / f"{nom}.html").write_text(f"<meta charset=utf-8><style>{CSS}body{{background:url({nom}-fond.png)}}</style><div>{texte}</div>"); args += [str(S / f"{nom}.html"), str(S / f"{nom}.png"), "1920", "1080"]; faits.append(nom)
subprocess.run(["node", str(ICI / "../outils/page.js"), *args], check=True)
for nom in faits: (S / f"{nom}.html").unlink(); (S / f"{nom}-fond.png").unlink()
if len(sys.argv) > 3:
    P = Image.new("RGB", (2 * 1440 + 72, 3 * 810 + 96), "#ffffff")
    for i, nom in enumerate(faits): P.paste(Image.open(S / f"{nom}.png").convert("RGB").resize((1440, 810), Image.LANCZOS), (24 + (i % 2) * 1464, 24 + (i // 2) * 834))
    P.save(sys.argv[3], quality=90)
