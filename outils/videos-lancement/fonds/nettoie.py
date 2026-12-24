"""nettoie.py : les fonds de la vidéo d'accueil d'Omega, sans le texte posé dessus. Ciel : on repeint sous le texte la surface lisse qui l'entoure. Herbe : on reprend la même herbe d'une image où le texte est ailleurs."""
import numpy as np; from PIL import Image; from scipy.ndimage import gaussian_filter
L=lambda t: np.asarray(Image.open(f'src/k/{t}.png').convert('RGB')).astype(np.float32); H,W=1080,1920; Y,X=np.mgrid[0:H,0:W].astype(np.float32)
def sauve(im,n): Image.fromarray(im.clip(0,255).astype('uint8')).save(f'nets/{n}.png'); print(n)
def repeint(im,boites,bord=26,f=60):
    """chaque boîte (x0,y0,x1,y1) est remplacée par une surface lisse calée sur son pourtour, avec le même grain, et fondue au bord"""
    im=im.copy()
    for x0,y0,x1,y1 in boites:
        a,b,c,d=max(0,x0-f),max(0,y0-f),min(W,x1+f),min(H,y1+f); s=im[b:d,a:c]; yy,xx=Y[b:d,a:c],X[b:d,a:c]; dedans=(xx>=x0)&(xx<=x1)&(yy>=y0)&(yy<=y1); u=(xx-(x0+x1)/2)/(x1-x0); v=(yy-(y0+y1)/2)/(y1-y0)
        A=np.stack([np.ones_like(u),u,v,u*v,u*u,v*v,u**3,v**3],-1); nuage=(s[...,0]>125); ok=~dedans&~nuage; P=np.stack([A[ok]@np.linalg.lstsq(A[ok],s[...,k][ok],rcond=None)[0] for k in range(3)],-1); sol=np.stack([np.linalg.lstsq(A[ok],s[...,k][ok],rcond=None)[0] for k in range(3)],-1); fond=A@sol
        g=np.random.default_rng(3).normal(0,(s[ok]-P).std()*.8,fond.shape[:2]); g=gaussian_filter(g,1.1)*2.2; dist=np.minimum(np.minimum(xx-(x0-bord),(x1+bord)-xx),np.minimum(yy-(y0-bord),(y1+bord)-yy)); m=np.clip(dist/bord,0,1); m=(m*m*(3-2*m))[...,None]; im[b:d,a:c]=s*(1-m)+(fond+g[...,None])*m
    return im
sauve(repeint(L('8.0'),[(655,455,1275,585)]),'prairie')
sauve(repeint(L('27.2'),[(215,275,1720,395),(460,480,1455,660)]),'butte')
c=L('35.2'); d=L('38.4'); sauve(c,'nuages-a'); sauve(repeint(d,[(840,0,1070,255)]),'nuages-b')
# l'herbe : deux phrases différentes, au même endroit → on prend la plus sombre là où l'autre porte du texte
a,b,e=L('12.27'),L('16.93'),L('12.40'); print('decalage herbe',np.abs(a[700:,:]-b[700:,:]).mean(),np.abs(a[700:]-e[700:]).mean())
