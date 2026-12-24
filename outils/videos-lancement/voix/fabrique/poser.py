"""Choisit la meilleure prise de chaque phrase, la cale sur l'écran, mixe, écrit le mp4. poser.py <dossier> [films]"""
import json,sys,os,subprocess,numpy as np,soundfile as sf
from texte import film
D=sys.argv[1]; FS=list(map(int,sys.argv[2].split(','))) if len(sys.argv)>2 else list(range(1,11)); SR=48000; FI='../films'
SEG=json.load(open(f'{D}/seg.json'))
A=json.load(open('autres.json')) if os.path.exists('autres.json') else {}
G=.02; RS=np.round(np.arange(.96,1.281,.02),2)
def lire(f):
    x,sr=sf.read(f,dtype='float32'); return (x if x.ndim==1 else x.mean(1)),sr
def candidats(n,p):
    if p['v']!='N': f=A[f"{n}-{p['i']}"]; x,sr=lire(f); return [(f,len(x)/sr,0)]
    C=[(f"{D}/seg/{n:02d}-{p['i']:02d}-{r['k']}.wav",r['dur'],r['fautes']) for r in SEG if r['n']==n and r['i']==p['i']]
    m=min(c[2] for c in C); return [c for c in C if c[2]==m]
def caler(n,P,F):
    """programmation dynamique : instants de départ et vitesses qui collent au plus près des phrases affichées"""
    fin=F['duree']-.15; N=int(fin/G)+1; T=np.arange(N)*G; S=F.get('silences',[])
    best=np.zeros(N); hist=[]                      # best[t] = coût mini si la phrase suivante peut partir à t ou après
    for j,p in enumerate(P):
        nx=P[j+1]['de'] if j+1<len(P) else fin; new=np.full(N,1e9); tr=[None]*N; opt=[]
        for c,(f,d0,_) in enumerate(p['C']):
            d=d0-.09                                # la queue de 90 ms peut se superposer au silence
            for r in RS: opt.append((c,r,d/r))
        s=T-p['de']; cs=np.where(s<0,np.where(s<-.32,1e6,(s/.18)**2*.9),(s/.30)**2)
        for c,r,d in opt:
            e=T+d; cr=((max(0,r-1.06))/.07)**2*.9+((r-1)/.12)**2*.25+(max(0,.99-r)/.03)**2*.4
            ce=np.maximum(0,e-(p['a']+.35))**2*6                    # reste après que la phrase a quitté l'écran
            for z in S:                                               # ne pas mordre sur un silence voulu
                if p['de']<z['de']+.01: ce=ce+np.maximum(0,e-(z['de']+.35))**2*25
            tot=best+cs+cr+ce; k=np.minimum(((e+.13)/G).astype(int)+1,N); ok=(e<=fin)
            for t in np.flatnonzero(ok&(tot<1e5)):
                q=k[t]
                if q<N and tot[t]<new[q]: new[q]=tot[t]; tr[q]=(t,c,r,d)
                elif q>=N and j==len(P)-1 and tot[t]<new[N-1]: new[N-1]=tot[t]; tr[N-1]=(t,c,r,d)
        # cumul : partir plus tard est permis
        m=np.empty(N);arg=np.empty(N,int);b=1e9;ai=-1
        for t in range(N):
            if new[t]<b: b=new[t];ai=t
            m[t]=b;arg[t]=ai
        hist.append((tr,arg)); best=m
    t=N-1; R=[]
    for j in range(len(P)-1,-1,-1):
        tr,arg=hist[j]; q=arg[t]; a,c,r,d=tr[q]; R.append((j,a*G,c,float(r),d)); t=a
    return R[::-1],best[-1]
def ff(x,sr,af,sr2=SR):
    p=subprocess.run(['ffmpeg','-v','error','-f','f32le','-ar',str(sr),'-ac','1','-i','-','-af',af,'-ar',str(sr2),'-f','f32le','-ac','1','-'],input=x.astype('float32').tobytes(),capture_output=True,check=True); return np.frombuffer(p.stdout,'float32').copy()
def rms(x):
    h=int(.05*SR); n=len(x)//h; e=(x[:n*h].reshape(n,h)**2).mean(1); e=e[e>e.max()*.01]; return 10*np.log10(e.mean()+1e-12)
def mixer(n,P,R,F):
    bed,_=sf.read(f'{FI}/fond-{n}.wav',dtype='float32'); L=len(bed); V=np.zeros(L,'float32'); act=[]
    for j,t,c,r,d in R:
        x,sr=lire(P[j]['C'][c][0]); tel=P[j]['v']=='fournisseur'
        af=(f'rubberband=tempo={r}:formant=preserved:pitchq=quality:transients=smooth,' if abs(r-1)>.005 else '')
        af+=('highpass=f=380:p=2,lowpass=f=3300:p=2,acompressor=threshold=-24dB:ratio=5:attack=4:release=80' if tel else
             'highpass=f=75,equalizer=f=250:t=q:w=1:g=-1.5,equalizer=f=3600:t=q:w=1.1:g=2,deesser=i=0.25,acompressor=threshold=-22dB:ratio=2.6:attack=8:release=120')
        y=ff(x,sr,af); y*=10**((-18.5-rms(y))/20); a=int(t*SR); b=min(L,a+len(y)); V[a:b]+=y[:b-a]; act.append((t,t+len(y)/SR-.09))
    # la musique : -4 dB partout, -12,5 dB sous la voix, sans pomper entre deux phrases proches
    Z=[]
    for a,b in act:
        if Z and a-Z[-1][1]<.75: Z[-1][1]=b
        else: Z.append([a,b])
    tt=np.arange(L)/SR; g=np.full(L,-3.5)
    for a,b in Z:
        u=np.clip((tt-(a-.22))/.22,0,1)*np.clip(1-(tt-(b+.05))/.5,0,1); u=u*u*(3-2*u); g=np.minimum(g,-3.5-9*u)
    M=bed*(10**(g/20))[:,None].astype('float32')+V[:,None]
    sf.write(f'{D}/voix-{n}.wav',V,SR,subtype='FLOAT'); sf.write(f'{D}/mus-{n}.wav',bed*(10**(g/20))[:,None],SR,subtype='FLOAT'); sf.write(f'{D}/mix-{n}.wav',M,SR,subtype='FLOAT')
    q=subprocess.run(['ffmpeg','-hide_banner','-nostats','-i',f'{D}/mix-{n}.wav','-af','ebur128=peak=true','-f','null','-'],capture_output=True,text=True).stderr; I=float([l for l in q.splitlines() if l.strip().startswith('I:')][-1].split()[1])
    out=f'{FI}/omega-{n}-voix.mp4'
    subprocess.run(['ffmpeg','-v','error','-y','-i',f'{FI}/omega-{n}.mp4','-i',f'{D}/mix-{n}.wav','-map','0:v','-map','1:a','-c:v','copy','-af',f'volume={-14-I:.2f}dB,aresample=192000,alimiter=limit=0.80:attack=3:release=60:level=disabled,aresample=48000','-c:a','aac','-b:a','256k','-movflags','+faststart',out],check=True)
    return act,I
if __name__=='__main__':
    REP={}
    for n in FS:
        F,P=film(n)
        for p in P: p['C']=candidats(n,p)
        R,c=caler(n,P,F); act,I=mixer(n,P,R,F); print(f'## film {n} coût {c:.1f} mix avant {I} LUFS')
        for (j,t,k,r,d),(a,b) in zip(R,act):
            p=P[j]; nt=R[j+1][1] if j+1<len(R) else F['duree']; w=[]
            if t-p['de']>.35: w.append(f"retard {t-p['de']:.2f}")
            if t-p['de']<-.2: w.append(f"avance {p['de']-t:.2f}")
            if r>1.16: w.append(f'vite x{r:.2f}')
            if t+d-p['a']>.5: w.append(f"dépasse {t+d-p['a']:.2f}")
            if p['C'][k][2]: w.append(f"fautes {p['C'][k][2]}")
            print(f"{p['de']:6.2f} -> {t:6.2f} à {t+d:6.2f} x{r:.2f} trou {nt-t-d:5.2f} {p['v'] if p['v']!='N' else ''} {p['dit']}  {'<<< '+', '.join(w) if w else ''}")
        REP[n]=[dict(i=P[j]['i'],dit=P[j]['dit'],v=P[j]['v'],de=round(t,2),a=round(t+d,2),vitesse=r) for j,t,k,r,d in R]
    json.dump(REP,open(f'{D}/pose.json','w'),ensure_ascii=False,indent=1)
