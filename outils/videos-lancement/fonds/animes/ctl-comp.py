"""ctl-comp.py <film> : le film sur son fond animé contre le film d'origine (fond blanc). Rien ne manque au premier plan ; le fond bouge toujours, sans à-coup."""
import sys, glob, subprocess, numpy as np
F = '/tmp/claude-0/s/405638185804/scratchpad/films/'; n = sys.argv[1]; W, H = 160, 90
def lit(f): return np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-threads', '1', '-i', f, '-vf', f'scale={W}:{H}:flags=area,format=rgb24', '-f', 'rawvideo', '-'], capture_output=True).stdout, 'uint8').reshape(-1, H, W, 3).astype('float32')
N, A = lit(F + f'fonds/omega-{n}.mp4'), lit(F + f'omega-{n}.mp4'); P = np.concatenate([np.load(f) for f in sorted(glob.glob(f'comp/{n}/?????.npy'))]); assert len(N) == len(A) == len(P), (len(N), len(A), len(P))
R = np.array([((A[k].min(2) < 200) & (np.abs(N[k] - P[k]).max(2) <= 3)).reshape(18, 5, 32, 5).sum((1, 3)).max() for k in range(len(A))]); b = np.where(R > 8)[0]
d = np.abs(np.diff(P, axis=0)).mean((1, 2, 3)); m = np.array([np.median(d[max(0, k - 4):k + 5]) for k in range(len(d))]); s = np.where((d > .35) & (d > 2.2 * m))[0]; dn = np.abs(np.diff(N, axis=0)).mean((1, 2, 3)); da = np.abs(np.diff(A, axis=0)).mean((1, 2, 3))
f = 60; g = np.array([np.abs(P[k + f] - P[k]).mean() for k in range(0, len(P) - f, 15)])
print(f'film {n}: {len(N)} images | zone vide max {R.max()}/25 (image {R.argmax()}), au-dessus de 8 : {len(b)} {b[:10].tolist()} | fond : à-coups {len(s)} {s[:8].tolist()}, change en 1 s de {g.min():.1f} à {g.max():.1f} (médiane {np.median(g):.1f}) | mouvements calés sur l\'original {np.corrcoef(np.sqrt(np.abs(np.diff(N - P, axis=0)).mean((1, 2, 3))), np.sqrt(da))[0, 1]:.2f}', flush=True)
