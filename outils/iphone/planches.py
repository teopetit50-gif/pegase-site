# planches.py <dossier> <par rangée> <largeur d'une vignette> pages… : pose les photos de photos.sh côte à côte, dans <dossier>/planche-N.jpg
import sys,glob,re
from PIL import Image,ImageDraw,ImageFont
dos,N,w=sys.argv[1].rstrip('/'),int(sys.argv[2]),int(sys.argv[3]); pages=sys.argv[4:]
f=ImageFont.truetype('/System/Library/Fonts/HelveticaNeue.ttc',15); nom=lambda p:'accueil' if p=='/' else p.strip('/').replace('/','_')
R=[]
for p in pages:
    V=sorted(glob.glob(f'{dos}/{nom(p)}-[0-9]*.jpg'),key=lambda x:int(re.search(r'-(\d+)\.jpg$',x).group(1)))
    if not V: print('aucune photo',p,nom(p))
    for i in range(0,len(V),N): R.append((f'{p}  ({len(V)} vues)' if i==0 else '',V[i:i+N]))
n=0;T=None;y=0;H=0
def sauve():
    global n
    if T is not None: n+=1; T.crop((0,0,T.width,y)).save(f'{dos}/planche-{n}.jpg',quality=88); print(f'{dos}/planche-{n}.jpg',T.width,y)
for t,g in R:
    I=[Image.open(x).convert('RGB') for x in g]; I=[x.resize((w,round(x.height*w/x.width)),Image.LANCZOS) for x in I]; h=I[0].height+26
    if T is None or y+h>1990: sauve(); T=Image.new('RGB',(N*(w+8),max(2000,h)),(230,60,60)); y=0
    d=ImageDraw.Draw(T); d.rectangle((0,y,T.width,y+24),fill=(255,255,255)); d.text((6,y+4),t,font=f,fill=(0,0,0))
    for k,x in enumerate(I): T.paste(x,(k*(w+8),y+26))
    y+=h
sauve()
