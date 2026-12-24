"""essai.py <film>… : pose les images fixes nus/ sur le fond du film → acc/e<n>.jpg"""
import sys, glob, re, time, numpy as np, cv2, fonds, couleurs
fonds.FONDS.update({} if sys.argv[1] in "1 3 6 9 10" else __import__("paysages").FONDS)
for n in map(int, sys.argv[1:]):
    L = sorted(int(re.findall(r'-(\d+)', f)[-1]) for f in glob.glob(f'nus/{n}-*.png')); C = 3; w, h = 640, 360; S = np.zeros((-(-len(L) // C) * h, C * w, 3), np.uint8); d = 0
    for i, f in enumerate(L):
        im = cv2.cvtColor(cv2.imread(f'nus/{n}-{f}.png', -1), cv2.COLOR_BGRA2RGBA)
        if im.shape[1] != 1920: im = cv2.resize(im, (1920, 1080), interpolation=cv2.INTER_AREA)
        im[..., :3] = cv2.multiply(im[..., :3], cv2.cvtColor(im[..., 3], cv2.COLOR_GRAY2RGB), scale=1 / 255); t0 = time.time(); b = fonds.fini(fonds.FONDS[n](f / 2), n); d += time.time() - t0
        o = cv2.resize(fonds.pose(b, couleurs.recolore(im, n)), (w, h), interpolation=cv2.INTER_AREA); cv2.putText(o, str(f // 2), (6, 16), 0, .45, (255, 255, 0), 1); S[i // C * h:i // C * h + h, i % C * w:i % C * w + w] = o
    cv2.imwrite(f'acc/e{n}.jpg', cv2.cvtColor(S, cv2.COLOR_RGB2BGR), [1, 88]); print(n, len(L), 'images', round(d / len(L) * 1000), 'ms par fond')
