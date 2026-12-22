# usage : python3 -I passages.py <images du film> <images de la référence> <sortie> <coupe,réf en s ou -,avant,après> ...
# images du film : npx remotion render src/index.ts <Composition> <dossier> --sequence --image-format=jpeg --scale=0.5 --every-nth-frame=2 ; images de la référence : ffmpeg -vf fps=30:round=up
# une bande par passage : ligne du haut référence, ligne du bas film, douze images
import sys,glob,os
from PIL import Image, ImageDraw
im=sorted(glob.glob(sys.argv[1]+'/*.jpeg')+glob.glob(sys.argv[1]+'/*.jpg')); ref=sorted(glob.glob(sys.argv[2]+'/*.jpg')) if sys.argv[2]!='-' else []
w,h=330,186; L=[]
for a in sys.argv[4:]:
    c,r,av,ap=a.split(','); c=int(c); av=int(av); ap=int(ap); n=12; pas=[-av+(av+ap)*k/(n-1) for k in range(n)]
    b=Image.new('RGB',(6*w,(4 if r!='-' else 2)*h+22),(90,0,0)); d=ImageDraw.Draw(b); d.text((4,4),f'passage {c}  ref {r}',fill=(255,255,0))
    for k,p in enumerate(pas):
        x=k%6*w; y=22+(k//6)*h*(2 if r!='-' else 1)
        if r!='-':
            i=min(max(int(round(float(r)*30+p)),0),len(ref)-1); b.paste(Image.open(ref[i]).convert('RGB').resize((w-3,h-3)),(x,y)); y+=h
        i=min(max(int(round(c+p)),0),len(im)-1); b.paste(Image.open(im[i]).convert('RGB').resize((w-3,h-3)),(x,y)); d.text((x+4,y+4),str(i),fill=(255,0,0))
    L.append(b)
H=sum(b.height for b in L); o=Image.new('RGB',(6*w,H)); y=0
for b in L: o.paste(b,(0,y)); y+=b.height
o.save(sys.argv[3],quality=88); print(o.size)
