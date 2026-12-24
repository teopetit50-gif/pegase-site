# [Z=1] vplanche.py <n> <sortie> <largeur> <colonnes> <image>… : planche verticale, premier plan recoloré sur le vrai fond ; Z=1 marque les zones d'Instagram
import os; os.environ['VERT']='1'
import sys,numpy as np,cv2,fonds,paysages,couleurs; from concurrent.futures import ThreadPoolExecutor
fonds.FONDS.update(paysages.FONDS); n,out,W,C=int(sys.argv[1]),sys.argv[2],int(sys.argv[3]),int(sys.argv[4]); I=sys.argv[5:]; H=W*16//9
def un(f):
    p=cv2.cvtColor(cv2.imread(f'vv/{n}-{f}.png',-1),cv2.COLOR_BGRA2RGBA); a=p[...,3:].astype(np.float32)/255; p[...,:3]=np.round(p[...,:3]*a)
    b=fonds.pose(fonds.fini(fonds.FONDS[n](int(f)/2),n),couleurs.recolore(np.ascontiguousarray(p),n))
    if os.environ.get('Z'):
        for x0,y0,x1,y1 in ((0,0,1080,220),(0,1520,1080,1920),(960,960,1080,1520)): b[y0:y1,x0:x1]=(b[y0:y1,x0:x1]*.86+np.array([255,60,60])*.14).astype(np.uint8)
    b=cv2.resize(b,(W,H),interpolation=cv2.INTER_AREA).copy(); cv2.putText(b,f,(8,24),0,.7,(200,0,0),2); return b
couleurs.recolore(np.zeros((4,4,4),np.uint8),n); un(I[0]) # tables et décors chargés une fois
with ThreadPoolExecutor(4) as e: T=list(e.map(un,I))
R=-(-len(T)//C); s=np.full((R*(H+8)-8,C*(W+8)-8,3),255,np.uint8)
for i,b in enumerate(T): y,x=i//C*(H+8),i%C*(W+8); s[y:y+H,x:x+W]=b
cv2.imwrite(out,cv2.cvtColor(s,cv2.COLOR_RGB2BGR),[1,92]); print(s.shape)
