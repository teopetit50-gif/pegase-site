"""python3 -I sauts.py <dossiers d'images…> : images isolées (un éclair), sauts d'une image, temps morts. Les repères sont en base 30.
   Un saut n'est permis qu'à une coupe voulue. Une image isolée se corrige toujours. """
import sys,glob,re,subprocess,numpy as np
from concurrent.futures import ThreadPoolExecutor
F=sorted((f for d in sys.argv[1:] for f in glob.glob(d+'/*.jp*g')),key=lambda f:int(re.findall(r'(\d+)\.jp',f)[0])); W,H=320,180
import os; sys.path[:0]=[]
from PIL import Image
def lit(f):
    im=Image.open(f); im.draft('L',(640,360)); return np.asarray(im.convert('L').resize((W,H),Image.BOX),np.float32)
with ThreadPoolExecutor(4) as X: v=np.stack(list(X.map(lit,F)))
d1=np.abs(v[1:]-v[:-1]).mean((1,2)); d2=np.abs(v[2:]-v[:-2]).mean((1,2)); print(len(v),'images')
print('isolées :',[round((i+1)/2,1) for i in range(len(d2)) if min(d1[i],d1[i+1])>.5 and d2[i]<.6*min(d1[i],d1[i+1])])
s=[(round((i+1)/2,1),round(float(d1[i]),1)) for i in range(2,len(d1)-2) if d1[i]>1.2 and d1[i]>2.6*max(d1[i-1],d1[i+1],.15)]; print('sauts :',s)
r=[];a=None
for i,x in enumerate(d1):
    if x<.004:
        a=i if a is None else a
    elif a is not None:
        if i-a>=24: r.append((a/2,i/2))
        a=None
print('immobile > 0,4 s :',r); print('noires :',[i/2 for i in np.where(v.mean((1,2))<.6)[0]][:40])
