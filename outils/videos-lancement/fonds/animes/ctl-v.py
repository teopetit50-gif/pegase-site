"""ctl-v.py <film> : le film en hauteur contre son brouillon rendu à part. Rien ne manque au premier plan ; le fond bouge sans à-coup ; rien d'immobile ne tremble."""
import sys, glob, subprocess, numpy as np
F = '/tmp/claude-0/s/405638185804/scratchpad/films/'; n = sys.argv[1]; W, H = 90, 160
def lit(f): return np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-threads', '1', '-i', f, '-vf', f'scale={W}:{H}:flags=area,format=rgb24', '-f', 'rawvideo', '-'], capture_output=True).stdout, 'uint8').reshape(-1, H, W, 3).astype('float32')
N, A = lit(F + f'fonds/omega-{n}v.mp4'), lit(f'brouillon/{n}.mp4'); P = np.concatenate([np.load(f) for f in sorted(glob.glob(f'comp/{n}v/?????.npy'))]); assert len(N) == len(A) == len(P), (len(N), len(A), len(P))
B = np.load(f'brouillon/{n}-fond.npy') if glob.glob(f'brouillon/{n}-fond.npy') else np.array([238, 243, 248], 'float32'); plein = np.abs(A - B).max(3) > 45; vide = np.abs(N - P).max(3) <= 3
R = (plein & vide).reshape(len(N), 32, 5, 18, 5).sum((2, 4)).max((1, 2)); b = np.where(R > 8)[0]
trop = ((np.abs(A - B).max(3) <= 2) & (np.abs(N - P).max(3) > 40)).reshape(len(N), 32, 5, 18, 5).sum((2, 4)).max((1, 2)); c = np.where(trop > 8)[0]
d = np.abs(np.diff(P, axis=0)).mean((1, 2, 3)); m = np.array([np.median(d[max(0, k - 4):k + 5]) for k in range(len(d))]); s = np.where((d > .35) & (d > 2.2 * m))[0]; dn = np.abs(np.diff(N, axis=0)).mean((1, 2, 3)); da = np.abs(np.diff(A, axis=0)).mean((1, 2, 3))
g = np.array([np.abs(P[k + 60] - P[k]).mean() for k in range(0, len(P) - 60, 15)])
print(f'film {n} en hauteur : {len(N)} images | manque max {R.max()}/25 (image {R.argmax()}), images {len(b)} {b[:8].tolist()} | en trop : {len(c)} {c[:8].tolist()} | fond : à-coups {len(s)} {s[:8].tolist()}, change en 1 s de {g.min():.1f} à {g.max():.1f} | calé sur le brouillon {np.corrcoef(np.sqrt(np.abs(np.diff(N - P, axis=0)).mean((1, 2, 3))), np.sqrt(da))[0, 1]:.2f}', flush=True)
