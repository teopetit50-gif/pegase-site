# usage : python3 -I vide.py <images du film> : relève les suites d'images où la carte blanche du centre ne porte presque rien
import sys,glob
from PIL import Image
F=sorted(glob.glob(sys.argv[1]+'/*.jpeg')); suite=None; out=[]
for i,f in enumerate(F):
    im=Image.open(f).convert('L').resize((320,180)).crop((60,40,260,150)); p=im.load(); W,H=im.size
    bl=[(x,y) for x in range(W) for y in range(H) if p[x,y]>=250]
    vide=False
    if len(bl)>W*H*.12:
        xs=sorted(x for x,_ in bl); ys=sorted(y for _,y in bl); a,b=xs[len(xs)//50],xs[-len(xs)//50]; c,d=ys[len(ys)//50],ys[-len(ys)//50]
        z=[p[x,y] for x in range(a+3,max(b-3,a+4)) for y in range(c+3,max(d-3,c+4))]
        enc=sum(1 for v in z if v<205)/len(z); vide=enc<.004
    if vide and suite is None: suite=i
    if not vide and suite is not None: out.append((suite,i-1)); suite=None
if suite is not None: out.append((suite,len(F)-1))
for a,b in out:
    if b-a>=3: print(a,'à',b,':',b-a+1,'images')
