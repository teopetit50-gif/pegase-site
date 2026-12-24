"""bande.py <sortie> <film:t0:t1:pas>… : une ligne d'images du fond seul par passage"""
import sys, numpy as np, cv2, fonds; fonds.FONDS.update(__import__("paysages").FONDS); L = []
for a in sys.argv[2:]:
    n, t0, t1, p = a.split(':'); n = int(n); r = []
    for t in np.linspace(float(t0), float(t1), 8): r.append(cv2.resize(fonds.fini(fonds.FONDS[n](t), n), (240, 135), interpolation=cv2.INTER_AREA)); cv2.putText(r[-1], f'{n} {t:.0f}', (4, 12), 0, .38, (255, 255, 0), 1)
    L.append(np.hstack(r))
cv2.imwrite(sys.argv[1], cv2.cvtColor(np.vstack(L), cv2.COLOR_RGB2BGR), [1, 90])
