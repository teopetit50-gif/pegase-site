#!/usr/bin/env python3
"""Bande-son originale, synthétisée : musique + effets calés à l'image. Aucun échantillon, aucun droit à demander.
usage : python3 son.py <config.json> <sortie.wav> [bruitages.wav]      le troisième fichier : les effets seuls, sans musique

config = {
  "duree": 40.0, "ips": 30, "bpm": 100, "graine": 1,
  "accords": [["D2","A2","F#3","C#4","E4"], ...],            une mesure (4 temps) chacun, en boucle
  "sections": [{"de":0,"a":11.2,"nappe":0.6,"arpege":0.3,"basse":0,"batterie":0}, ...],   niveaux 0..1, fondus de 0,25 s
  "evenements": [{"img":336,"type":"impact","vol":1}, {"img":100,"type":"frappe","n":34,"pas":1.05}, ...]
}
types : souffle (mouvement de caméra), frappe (saisie, n lettres, pas en images), clic, pop (pilule), rouleau (n crans),
        impact (révélation), cloche, montee (tension avant l'impact, finit SUR l'image), coche (ligne validée)
Caler le coup : pour un changement de plan, l'image de l'évènement est celle où le mouvement est le plus rapide.
"""
import json, sys
import numpy as np
from scipy.io import wavfile
from scipy.signal import butter, sosfilt, fftconvolve
SR = 48000
cfg = json.load(open(sys.argv[1])); N = int(cfg["duree"] * SR); ips = cfg.get("ips", 30); bpm = cfg.get("bpm", 100); T = 60 / bpm
rng = np.random.default_rng(cfg.get("graine", 1)); t_all = np.arange(N) / SR
NOTES = dict(C=0, D=2, E=4, F=5, G=7, A=9, B=11)
def hz(n):
    k = NOTES[n[0]] + (1 if "#" in n else -1 if "b" in n else 0); o = int(n[-1]); return 440 * 2 ** ((k + 12 * (o + 1) - 69) / 12)
def filt(x, f, genre, o=2): return sosfilt(butter(o, np.clip(np.array(f) / (SR / 2), 1e-4, .99), genre, output="sos"), x, axis=0)
def ajout(buf, s, i, g=1.0, pan=0.0):
    if i < 0: s = s[-i:]; i = 0
    n = min(len(s), len(buf) - i)
    if n <= 0: return
    if s.ndim == 1: s = np.stack([s * np.cos((pan + 1) * np.pi / 4), s * np.sin((pan + 1) * np.pi / 4)], 1) * 1.2
    buf[i:i + n] += s[:n] * g
def niveau(cle):
    e = np.zeros(N)
    for s in cfg["sections"]: e[int(s["de"] * SR):int(s["a"] * SR)] = s.get(cle, 0)
    k = int(.25 * SR); c = np.cumsum(np.r_[np.full(k, e[0]), e]); return ((c[k:] - c[:-k]) / k)[:, None]
env = lambda n, a, d: np.minimum(1, np.arange(n) / SR / a) * np.exp(-np.arange(n) / SR / d)

nappe, arp, basse, bat, fx = (np.zeros((N, 2)) for _ in range(5)); mesure = 4 * T; nm = int(np.ceil(cfg["duree"] / mesure)); acc = cfg["accords"]
for m in range(nm):
    A = acc[m % len(acc)]; i0 = int(m * mesure * SR); L = int((mesure + 1.4) * SR); t = np.arange(L) / SR
    e = np.minimum(1, t / .5) * np.clip((mesure + 1.4 - t) / 1.4, 0, 1)
    for j, n in enumerate(A[1:]):
        f0 = hz(n)
        for v in range(4):
            d = 1 + (v - 1.5) * .0032; ph = rng.random() * 6.28; s = np.zeros(L)
            for h in range(1, 9):
                if f0 * h < 9000: s += np.sin(2 * np.pi * f0 * d * h * t + ph * h) * h ** -1.25 * np.exp(-h * f0 / (1500 + 900 * np.sin(2 * np.pi * (.07 * (t + m * mesure)) + j)))
            ajout(nappe, s * e, i0, .032, (v - 1.5) / 1.7)
    f0 = hz(A[0])
    for b in ([0, 1.5, 2.5, 3] if m % 2 == 0 else [0, 1.5, 3, 3.5]):
        n = int(T * .95 * SR); tt = np.arange(n) / SR
        ajout(basse, (np.sin(2 * np.pi * f0 * tt) + .32 * np.sin(4 * np.pi * f0 * tt) + .1 * np.sin(6 * np.pi * f0 * tt)) * env(n, .006, .34) , i0 + int(b * T * SR), .36)
    mot = [0, 2, 1, 3, 2, 1, 3, 2]
    for k in range(8):
        f1 = hz(A[1 + mot[(k + m) % 8] % (len(A) - 1)]) * 2; n = int(.9 * SR); tt = np.arange(n) / SR
        s = (np.sin(2 * np.pi * f1 * tt + 1.4 * np.exp(-tt / .06) * np.sin(4 * np.pi * f1 * tt)) + .22 * np.sin(4 * np.pi * f1 * tt)) * env(n, .003, .2)
        for r, g in ((0, 1), (.75, .36), (1.5, .16)): ajout(arp, s, i0 + int((k * .5 + r) * T * SR), .105 * g * (1 if k % 4 else 1.25), (-1) ** k * (.35 + .2 * r))
nb = int(cfg["duree"] / T) + 1; pompe = np.ones(N)
for b in range(nb):
    i = int(b * T * SR); n = int(.34 * SR); tt = np.arange(n) / SR
    k = np.sin(2 * np.pi * (46 * tt + 105 * .034 * (1 - np.exp(-tt / .034)))) * np.exp(-tt / .13) + .25 * rng.standard_normal(n) * np.exp(-tt / .0025)
    ajout(bat, k, i, .62)
    q = min(int(.28 * SR), max(0, N - i)); pompe[i:i + q] = np.minimum(pompe[i:i + q], .42 + .58 * (np.arange(q) / (.28 * SR)) ** .7)
    if b % 2:
        n = int(.24 * SR); c = filt(rng.standard_normal(n), [1100, 5200], "band") * env(n, .001, .055)
        for r in (0, .011, .021): ajout(bat, c, i + int(r * SR), .3)
    for h in (0, .25, .5, .75):
        n = int(.1 * SR); ajout(bat, filt(rng.standard_normal(n), 7800, "high") * env(n, .001, .05 if h == .5 else .016), i + int((h + (.02 if h in (.25, .75) else 0)) * T * SR), .17 if h == .5 else .075, .3)

def souffle(d=.75, a=350, b=3800):
    n = int(d * SR); x = rng.standard_normal((n, 2)); u = np.arange(n) / n; o = np.zeros((n, 2)); K = 14
    for k in range(K):
        w = np.exp(-((u - (k + .5) / K) * K / 1.1) ** 2)[:, None]; c = a * (b / a) ** np.sin(np.pi * (k + .5) / K); o += filt(x, [c * .6, c * 1.5], "band") * w
    return o * (np.sin(np.pi * u ** .8) ** 2)[:, None]
def note(f, d, dec, mod=2.0):
    n = int(d * SR); t = np.arange(n) / SR; return np.sin(2 * np.pi * f * t + mod * np.exp(-t / (dec * .3)) * np.sin(2 * np.pi * f * 2.76 * t)) * env(n, .002, dec)
def touche():
    n = int(.05 * SR); return filt(rng.standard_normal(n), [1500 + 900 * rng.random(), 5200], "band") * env(n, .0006, .008) + .4 * np.sin(2 * np.pi * (190 + 40 * rng.random()) * np.arange(n) / SR) * env(n, .001, .012)
for ev in cfg["evenements"]:
    i = int(ev["img"] / ips * SR); g = ev.get("vol", 1); ty = ev["type"]
    if ty == "souffle": s = souffle(ev.get("d", .75)); ajout(fx, s, i - len(s) // 2, .5 * g)
    elif ty == "frappe":
        for k in range(ev.get("n", 20)): ajout(fx, touche(), i + int(k * ev.get("pas", 1.05) / ips * SR + rng.normal(0, .004) * SR), .3 * g * (.7 + .5 * rng.random()), rng.uniform(-.25, .25))
    elif ty == "rouleau":
        for k in range(ev.get("n", 16)): ajout(fx, touche(), i + int((k / ev.get("n", 16)) ** 1.5 * ev.get("d", 1.0) * SR), .2 * g)
    elif ty == "clic": ajout(fx, touche(), i, .95 * g); ajout(fx, note(1250, .08, .012, .5), i, .2 * g); ajout(fx, touche(), i + int(.075 * SR), .45 * g)
    elif ty == "pop": n = int(.16 * SR); tt = np.arange(n) / SR; ajout(fx, np.sin(2 * np.pi * (330 * tt + 1500 * tt ** 2)) * env(n, .003, .038), i, .34 * g)
    elif ty == "coche": ajout(fx, note(1318.5, .5, .1, .8), i, .13 * g, -.2); ajout(fx, note(1975.5, .6, .13, .8), i + int(.055 * SR), .13 * g, .2)
    elif ty == "cloche":
        for f, v in ((880, 1), (1318.5, .7), (1760, .45), (2637, .2)): ajout(fx, note(f, 2.6, .75, 1.1), i, .12 * g * v, (f % 7 - 3) / 6)
    elif ty == "impact":
        n = int(1.6 * SR); tt = np.arange(n) / SR; ajout(fx, np.sin(2 * np.pi * (38 * tt + 90 * .07 * (1 - np.exp(-tt / .07)))) * np.exp(-tt / .42), i, .85 * g); ajout(fx, filt(rng.standard_normal((n, 2)), 2600, "low") * np.exp(-tt / .13)[:, None], i, .3 * g)
    elif ty == "montee":
        d = ev.get("d", 1.3); n = int(d * SR); u = np.arange(n) / n; x = rng.standard_normal((n, 2)); o = sum(filt(x, [c, c * 1.8], "band") * np.exp(-((u - k / 9) * 6) ** 2)[:, None] for k, c in enumerate(np.geomspace(300, 7500, 10)))
        ajout(fx, o * (u ** 2.4)[:, None] + (np.sin(2 * np.pi * np.cumsum(160 * 2 ** (2 * u)) / SR) * u ** 3 * .25)[:, None], i - n, .42 * g)
pm = pompe[:, None]; act = niveau("batterie"); pm = 1 - (1 - pm) * np.clip(act * 1.4, 0, 1)
mus = nappe * niveau("nappe") * pm + arp * niveau("arpege") * (.5 + .5 * pm) + basse * niveau("basse") * pm + bat * act
n = int(2.3 * SR); ir = rng.standard_normal((n, 2)) * np.exp(-np.arange(n) / SR / .55)[:, None]; ir = filt(filt(ir, 6500, "low"), 260, "high"); ir /= np.sqrt((ir ** 2).sum(0))
def rev(x): return np.stack([fftconvolve(x[:, c], ir[:, c])[:N] for c in (0, 1)], 1)
sec = mus - bat * act; mix = mus + .3 * rev(sec) + fx + .2 * rev(fx); mix = filt(mix, 28, "high")
fin = int(cfg.get("fondu_fin", 1.2) * SR); mix[-fin:] *= np.linspace(1, 0, fin)[:, None] ** 1.5
mix = np.tanh(mix / np.percentile(np.abs(mix), 99.7) * .82); mix *= 10 ** (-1.2 / 20) / np.abs(mix).max()
wavfile.write(sys.argv[2], SR, (mix * 32767).astype(np.int16)); print("écrit", sys.argv[2], round(N / SR, 2), "s")
if len(sys.argv) > 3:
    br = filt(fx + .2 * rev(fx), 28, "high"); br[-fin:] *= np.linspace(1, 0, fin)[:, None] ** 1.5
    wavfile.write(sys.argv[3], SR, (br * 10 ** (-3 / 20) / np.abs(br).max() * 32767).astype(np.int16)); print("écrit", sys.argv[3], "(bruitages seuls)")
