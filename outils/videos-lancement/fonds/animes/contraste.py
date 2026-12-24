"""contraste.py <film>… : contraste entre les textes blancs (ou noirs) posés sur le fond et ce fond. Alerte sous 3."""
import sys, glob, re, numpy as np, cv2, fonds
def lum(a): a = a.astype(np.float32) / 255; a = np.where(a <= .04045, a / 12.92, ((a + .055) / 1.055) ** 2.4); return a @ np.array([.2126, .7152, .0722], np.float32)
fonds.FONDS.update({} if sys.argv[1] in "1 3 6 9 10" else __import__("paysages").FONDS)
for n in map(int, sys.argv[1:]):
    out = []
    for f in sorted(int(re.findall(r'-(\d+)', x)[-1]) for x in glob.glob(f'nus/{n}-*.png')):
        im = cv2.cvtColor(cv2.imread(f'nus/{n}-{f}.png', -1), cv2.COLOR_BGRA2RGBA); a = im[..., 3]; loc = cv2.blur((a > 40).astype(np.float32), (91, 91)); m = im[..., :3].min(2); M = im[..., :3].max(2); r = []
        for nom, t in (('blanc', (a > 240) & (m > 240)), ('noir', (a > 240) & (M < 45))):
            t = t & (loc < .52)
            if t.sum() < 300: continue
            L = lum(fonds.fini(fonds.FONDS[n](f / 2), n))[t]; T = 1. if nom == 'blanc' else .01; k = (np.maximum(L, T) + .05) / (np.minimum(L, T) + .05); r.append((nom, float(np.percentile(k, 3))))
        if r: out += [(f // 2, *x) for x in r]
    print(n, 'min', ' '.join(f'{t}:{k:.1f}' for t, _, k in sorted(out, key=lambda x: x[2])[:7]), '| moyenne', round(np.mean([x[2] for x in out]), 1), flush=True)
