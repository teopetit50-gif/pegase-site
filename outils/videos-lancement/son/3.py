#!/usr/bin/env python3
"""Bande-son de la vidéo 3. usage : python3 son/3.py <sortie.wav>
`son/3.json` donne les instants en secondes de la vidéo. La musique de `outils/son.py` commence toujours sur un temps fort (92 à la minute, un temps toutes les 0,652 s) :
les quatre paquets tombent sur les temps 4 à 7. `avance` fait partir la musique plus tôt, puis on coupe ce début.
Deux bruits de papier sont faits ici, sans échantillon : `liasse` (un paquet tombe sur le bureau) et `feuille` (une feuille se soulève).
Niveau final : −14 LUFS, crête sous −1 dB.
"""
import json, os, re, subprocess, sys, tempfile
import numpy as np
from scipy.io import wavfile
from scipy.signal import butter, sosfilt
ICI = os.path.dirname(os.path.abspath(__file__)); c = json.load(open(f"{ICI}/3.json")); av = c.pop("avance"); sortie = sys.argv[1]
c["duree"] += av; c["ips"] = 1000
for s in c["sections"]: s["de"] = 0 if s["de"] == 0 else s["de"] + av; s["a"] += av
papier = [e for e in c["evenements"] if e["type"] in ("liasse", "feuille")]; c["evenements"] = [e for e in c["evenements"] if e not in papier]
for e in c["evenements"]:
    e["img"] = round((e.pop("s") + av) * 1000)
    if "pas" in e: e["pas"] *= 1000
d = tempfile.mkdtemp(); json.dump(c, open(f"{d}/c.json", "w")); subprocess.run([sys.executable, f"{ICI}/../outils/son.py", f"{d}/c.json", f"{d}/brut.wav"], check=True)
SR = 48000; rng = np.random.default_rng(7)
def bande(x, a, b): return sosfilt(butter(2, [a / (SR / 2), b / (SR / 2)], "band", output="sos"), x, axis=0)
def liasse(g):
    """le poids (une note grave très courte), le claquement du papier, puis l'air chassé entre les feuilles"""
    n = int(.7 * SR); t = np.arange(n) / SR; f = 74 - 5 * g; o = np.zeros((n, 2)); br = rng.standard_normal((n, 2))
    o += (np.sin(2 * np.pi * (f * t + 1.6 * (1 - np.exp(-t / .03)))) * np.exp(-t / .1))[:, None] * .95
    o += bande(br, 260, 1500) * (np.minimum(1, t / .0015) * np.exp(-t / .032))[:, None] * 1.5
    o += bande(br, 1500, 4800) * (np.exp(-t / .014) + .22 * np.exp(-((t - .06) / .035) ** 2))[:, None] * .55
    return o
def feuille(d):
    """un froissement : du bruit clair, haché par de petits plis"""
    n = int(d * SR); u = np.arange(n) / n; plis = np.interp(np.arange(n), np.linspace(0, n, int(d * 95)), rng.random(int(d * 95)) ** 2.2); return bande(rng.standard_normal((n, 2)), 1400, 6500) * (plis * np.sin(np.pi * u ** .7) ** 1.5)[:, None] * .85
_, w = wavfile.read(f"{d}/brut.wav"); w = w / 32768
for e in papier:
    x = (liasse(e.get("g", 0)) * .62 if e["type"] == "liasse" else feuille(e["d"]) * .5) * e["vol"]; i = int((e["s"] + av) * SR) - (len(x) // 2 if e["type"] == "feuille" else 0); n = min(len(x), len(w) - i); w[i:i + n] += x[:n]
w = np.tanh(w / max(1, np.abs(w).max() / 1.25)) * .85; wavfile.write(f"{d}/brut.wav", SR, (w * 32767).astype(np.int16))
tete = f"atrim=start={av},asetpts=PTS-STARTPTS"
m = subprocess.run(["ffmpeg", "-hide_banner", "-i", f"{d}/brut.wav", "-af", f"{tete},loudnorm=I=-14:TP=-1.5:LRA=14:print_format=json", "-f", "null", "-"], capture_output=True, text=True).stderr
v = json.loads(re.search(r"\{[^{}]*\}", m).group(0)); gain = -14 - float(v["input_i"])
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", f"{d}/brut.wav", "-af", f"{tete},volume={gain}dB,treble=g=-3.5:f=7500:w=0.6,alimiter=limit=0.81:attack=3:release=60:level=disabled", "-ar", "48000", sortie], check=True)
print(subprocess.run(["ffmpeg", "-hide_banner", "-i", sortie, "-af", "ebur128=peak=true", "-f", "null", "-"], capture_output=True, text=True).stderr.split("Summary:")[1])
