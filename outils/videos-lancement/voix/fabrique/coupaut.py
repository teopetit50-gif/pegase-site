"""Garde, dans chaque réplique d'une autre voix, la phrase de l'écran ; choisit la meilleure prise."""
import json,glob,sys,soundfile as sf
from faster_whisper import WhisperModel
from couper import ecoute,couper
from texte import film
T={'fournisseur':(6,[(-1,'Ah non.'),(12,None)]),'cliente':(5,[(0,None),(5,None),(6,None)]),'paul':(7,[(5,None)]),'remi':(3,[(2,None)]),'annemarie':(3,[(14,None)])}
W=WhisperModel(glob.glob('hf/hub/models--deepdml--*/snapshots/*')[0],device='cpu',compute_type='int8',cpu_threads=4); A={}
for q in sys.argv[1].split(','):
    n,L=T[q]; _,P=film(n); dd={p['i']:p['dit'] for p in P}; L=[(i,d or dd[i]) for i,d in L]; X=[(k,sf.read(k,dtype='float32')) for k in sorted(glob.glob(f'aut/{q}-?.wav'))]; sr=X[0][1][1]
    E=ecoute(W,[(k,x[0]) for k,x in X],sr); C={}
    for k,(x,_) in X:
        o=couper(x,sr,E[k],L)
        if not o: print(k,'non coupé',E[k]); continue
        for i,(y,f,h) in o.items():
            if i<0: continue
            g=k.replace('.wav',f'-{i}.wav'); sf.write(g,y,sr); C.setdefault(i,[]).append((f,len(y)/sr,g,h))
    for i,c in C.items(): c.sort(key=lambda z:(z[0],z[1])); A[f'{n}-{i}']=c[min(1,len([z for z in c if z[0]==c[0][0]])-1)][2]; print(q,i,[(z[0],round(z[1],2),z[3]) for z in c])
json.dump(A,open('autres.json','w'))
