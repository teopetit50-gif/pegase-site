"""Écoute les blocs, vérifie les mots, coupe phrase par phrase aux silences. couper.py <dossier> <prises>"""
import json,sys,re,glob,os,difflib,unicodedata,numpy as np,soundfile as sf,torch,torchaudio
from faster_whisper import WhisperModel
from texte import film
U='zero un deux trois quatre cinq six sept huit neuf dix onze douze treize quatorze quinze seize dix-sept dix-huit dix-neuf'.split()
T={20:'vingt',30:'trente',40:'quarante',50:'cinquante'}
def mot(k):
    k=int(k)
    if k<20: return U[k]
    d,u=k//10*10,k%10
    return T.get(d,str(k))+('' if not u else ' et un' if u==1 else ' '+U[u]) if d in T else str(k)
def net(s):
    s=s.lower().replace('œ','oe').replace('’',"'"); s=re.sub(r'(\d+)\s*h(eures?)?\s*(\d+)?',lambda m:mot(m[1])+' heures '+(mot(m[3]) if m[3] else ''),s); s=re.sub(r'\d+',lambda m:' '+mot(m[0])+' ',s)
    s=re.sub(r'\b([ex])\.\s*(r)\.\s*([px])\.?',r'\1\2\3',s)
    s=unicodedata.normalize('NFD',s); s=''.join(c for c in s if unicodedata.category(c)!='Mn'); return re.findall(r'[a-z0-9]+',s)
def env(x,sr,h=.005):
    H=int(h*sr); n=len(x)//H; return np.sqrt((x[:n*H].reshape(n,H)**2).mean(1)+1e-12),H
def rogner(x,sr,av=.03,ap=.09,db=-42):
    e,H=env(x,sr); s=e>e.max()*10**(db/20); i=np.flatnonzero(s)
    if not len(i): return x
    a=max(0,i[0]*H-int(av*sr)); b=min(len(x),(i[-1]+1)*H+int(ap*sr)); y=x[a:b].copy()
    f=int(.012*sr); g=int(.05*sr); y[:f]*=np.linspace(0,1,f); y[-g:]*=np.linspace(1,0,g)**1.5; return y
def ecoute(W,L,sr):
    """L = [(cle, wav)] -> {cle:[(debut,fin,mot)]}, par fenêtres de 28 s"""
    R={};i=0
    while i<len(L):
        G=[];t=0;j=i
        while j<len(L) and (t+len(L[j][1])/sr+.8<28 or j==i): G.append((L[j][0],t,L[j][1])); t+=len(L[j][1])/sr+.8; j+=1
        x=np.concatenate([np.concatenate([w,np.zeros(int(.8*sr),w.dtype)]) for _,_,w in G])
        y=torchaudio.functional.resample(torch.tensor(x,dtype=torch.float32),sr,16000).numpy()
        seg,_=W.transcribe(y,language='fr',beam_size=3,word_timestamps=True,condition_on_previous_text=False,initial_prompt="Oméga, le rib, un E.R.P., un E.R.X.")
        M=[(w.start,w.end,w.word) for s in seg for w in s.words]
        for c,t0,w in G: R[c]=[(a-t0,b-t0,m) for a,b,m in M if t0-.1<=(a+b)/2<t0+len(w)/sr+.4]
        i=j
    return R
def couper(x,sr,mots,phr):
    """phr = [(i,dit)] ; rend {i:(wav,fautes,entendu)}"""
    H=[];
    for a,b,m in mots:
        for w in net(m): H.append((w,a,b))
    ref=[];own=[]
    for i,d in phr:
        for w in net(d): ref.append(w); own.append(i)
    sm=difflib.SequenceMatcher(None,ref,[h[0] for h in H],autojunk=False); M={}
    for a,b,n in sm.get_matching_blocks():
        for q in range(n): M[a+q]=b+q
    e,hp=env(x,sr); es=np.convolve(e,np.ones(5)/5,'same'); cut=[0]
    for k in range(len(phr)-1):
        la=[M[r] for r in range(len(ref)) if own[r]==phr[k][0] and r in M]; fb=[M[r] for r in range(len(ref)) if own[r]==phr[k+1][0] and r in M]
        if not la or not fb: return None
        t0=H[la[-1]][2]-.12; t1=H[fb[0]][1]+.12
        if t1<=t0+.03: t0,t1=(t0+t1)/2-.12,(t0+t1)/2+.12
        i0,i1=max(0,int(t0*sr/hp)),min(len(es)-1,int(t1*sr/hp)+1); z=es[i0:i1]; q=np.flatnonzero(z<=z.min()*1.6+1e-5); cut.append((i0+int(np.median(q)))*hp)
    cut.append(len(x)); O={}
    for k,(i,d) in enumerate(phr):
        hb=[h[0] for h in H if cut[k]/sr-.05<=(h[1]+h[2])/2<cut[k+1]/sr+.05]; rb=net(d); s=difflib.SequenceMatcher(None,rb,hb,autojunk=False)
        f=max(len(rb),len(hb))-sum(b.size for b in s.get_matching_blocks()); y=rogner(x[cut[k]:cut[k+1]],sr)
        O[i]=(y,f,' '.join(hb))
    return O
if __name__=='__main__':
    D=sys.argv[1]; K=list(map(int,sys.argv[2].split(',')))
    W=WhisperModel(glob.glob('hf/hub/models--deepdml--*/snapshots/*')[0],device='cpu',compute_type='int8',cpu_threads=4)
    J=json.load(open(f'{D}/blocs.json')); os.makedirs(f'{D}/seg',exist_ok=True); R=[]
    for k in K:
        L=[];sr=24000
        for n,b,I,t in J: x,sr=sf.read(f'{D}/{n:02d}-{b:02d}-{k}.wav',dtype='float32'); L.append(((n,b),x))
        E=ecoute(W,L,sr)
        for (n,b,I,t),(_,x) in zip(J,L):
            _,P=film(n); dd={p['i']:p['dit'] for p in P}; o=couper(x,sr,E[(n,b)],[(i,dd[i]) for i in I])
            if o is None: print('!!',n,b,k,' '.join(m[2] for m in E[(n,b)])); continue
            for i,(y,f,h) in o.items(): sf.write(f'{D}/seg/{n:02d}-{i:02d}-{k}.wav',y,sr); R.append(dict(n=n,i=i,k=k,dur=len(y)/sr,fautes=f,entendu=h))
        print('prise',k,'phrases',sum(r['k']==k for r in R),'sans faute',sum(r['k']==k and not r['fautes'] for r in R),flush=True)
    json.dump(R,open(f'{D}/seg.json','w'),ensure_ascii=False)
    for r in R:
        if r['fautes']: print(r['n'],r['i'],r['k'],r['fautes'],r['entendu'])
