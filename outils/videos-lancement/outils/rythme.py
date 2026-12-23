"""Le dynamisme d'un film, mesuré. À passer sur le brouillon ET sur le film fini.
usage : python3 -I rythme.py <film.mp4 | dossier d'images prises à 10 par seconde> [début-fin d'un silence voulu, en secondes]…
brouillon rapide : npx remotion render <paquet> <Composition> <dossier> --every-nth-frame=6 --scale=0.25 --sequence --image-format=jpeg
Repères, vidéos de playbook-gtm.com : bouge 95 à 100 % (leur image dérive sans cesse, la nôtre non : 75 % suffit), arrêt max 0 à 0,8 s, 3,6 à 4,8 grands mouvements toutes les 10 s, cadre occupé 74 à 93 %."""
import sys, os, glob, subprocess, numpy as np
W, H = 320, 180
f = sys.argv[1]; tus = [tuple(float(x.replace(',', '.')) for x in a.split('-')) for a in sys.argv[2:]]
if os.path.isdir(f):
    from PIL import Image
    V = np.stack([np.asarray((lambda i: i.crop((0, 0, i.width - i.width % 16, (i.width - i.width % 16) * 9 // 16)))(Image.open(p).convert('RGB')).resize((W, H), Image.BOX), dtype=np.int16) for p in sorted(glob.glob(f + '/*.jp*g'))])
else:
    V = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-vf', f'fps=10,scale={W}:{H}:flags=area', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], capture_output=True).stdout, np.uint8).reshape(-1, H, W, 3).astype(np.int16)
T = len(V) / 10; D = (np.abs(V[1:] - V[:-1]).max(3) > 10).mean((1, 2)); b = D > 0.0005; g = D > 0.10
compte = np.array([not any(a <= k / 10 < z for a, z in tus) for k in range(len(b))])
arrets, k = [], 0
for i in range(len(b) + 1):
    if i < len(b) and not b[i] and compte[i]: k += 1
    else:
        if k >= 2: arrets.append(((i - k) / 10, k / 10))
        k = 0
# le film finit posé : son dernier arrêt a droit à une seconde et demie
if arrets and arrets[-1][0] + arrets[-1][1] >= len(b) / 10 - 0.05 and arrets[-1][1] <= 1.5: arrets.pop()
fond = np.array([np.median(np.concatenate([v[:4].reshape(-1, 3), v[-4:].reshape(-1, 3), v[:, :4].reshape(-1, 3), v[:, -4:].reshape(-1, 3)]), 0) for v in V])
M = np.abs(V - fond[:, None, None, :]).max(3) > 6
def boite(m):
    y, x = np.nonzero(m); return (y.max() - y.min() + 1) * (x.max() - x.min() + 1) / (W * H) if len(y) else 0
B = np.array([boite(m) for m in M]); grands = sum(1 for i in range(len(g)) if g[i] and not g[max(0, i - 3):i].any()) / T * 10
vide = ((B[:-1] < 0.02) & compte).sum() / 10; pire = max([a for _, a in arrets] or [0]); mv = b[compte].mean() * 100
for nom, v, bon, cible in (('bouge', f'{mv:.0f} %', mv >= 75, '75 % au moins'), ('arrêt le plus long', f'{pire:.1f} s', pire <= 0.8, '0,8 s au plus'), ('grands mouvements', f'{grands:.1f} / 10 s', grands >= 3.5, '3,5 au moins'),
                           ('cadre occupé', f'{B.mean()*100:.0f} %', B.mean() >= 0.55, '55 % au moins'), ('page vide', f'{vide:.1f} s', vide <= 0.6, '0,6 s au plus en tout'), ('durée', f'{T:.1f} s', T <= 45, '30 à 42 s')):
    print(f"{'bon   ' if bon else 'FAUX  '}{nom:20}{v:>12}   ({cible})")
print('arrêts à remplir :', ', '.join(f'{a:.1f} s ({d:.1f})' for a, d in sorted(arrets, key=lambda x: -x[1])[:12] if d > 0.6) or 'aucun')
