#!/usr/bin/env python3
"""Bande-son de la vidéo 3. usage : python3 son/3.py <sortie.wav>
`son/3.json` donne les instants en secondes de la vidéo. La musique de `outils/son.py` commence toujours sur un temps fort :
on la fait partir `avance` secondes plus tôt, puis on coupe ce début, pour que le premier temps fort tombe sur la bascule à 3,54 s
(tempo relevé sur la référence : 92). Niveau final : −14 LUFS, crête sous −1 dB.
"""
import json, os, re, subprocess, sys, tempfile
ICI = os.path.dirname(os.path.abspath(__file__)); c = json.load(open(f"{ICI}/3.json")); av = c.pop("avance"); sortie = sys.argv[1]
c["duree"] += av; c["ips"] = 1000
for s in c["sections"]: s["de"] = 0 if s["de"] == 0 else s["de"] + av; s["a"] += av
for e in c["evenements"]:
    e["img"] = round((e.pop("s") + av) * 1000)
    if "pas" in e: e["pas"] *= 1000
d = tempfile.mkdtemp(); json.dump(c, open(f"{d}/c.json", "w")); subprocess.run([sys.executable, f"{ICI}/../outils/son.py", f"{d}/c.json", f"{d}/brut.wav"], check=True)
tete = f"atrim=start={av},asetpts=PTS-STARTPTS"
m = subprocess.run(["ffmpeg", "-hide_banner", "-i", f"{d}/brut.wav", "-af", f"{tete},loudnorm=I=-14:TP=-1.5:LRA=14:print_format=json", "-f", "null", "-"], capture_output=True, text=True).stderr
v = json.loads(re.search(r"\{[^{}]*\}", m).group(0)); gain = -14 - float(v["input_i"])
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", f"{d}/brut.wav", "-af", f"{tete},volume={gain}dB,treble=g=-3.5:f=7500:w=0.6,alimiter=limit=0.81:attack=3:release=60:level=disabled", "-ar", "48000", sortie], check=True)
print(subprocess.run(["ffmpeg", "-hide_banner", "-i", sortie, "-af", "ebur128=peak=true", "-f", "null", "-"], capture_output=True, text=True).stderr.split("Summary:")[1])
