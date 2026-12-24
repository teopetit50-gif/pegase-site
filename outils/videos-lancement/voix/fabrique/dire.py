"""Fait dire les blocs de phrases par la voix choisie de chaque film. dire.py <dossier> <prises> [films]"""
import json,sys,time,os,torch,soundfile as sf
from texte import film
torch.set_num_threads(4)
from qwen_tts import Qwen3TTSModel as M
D=sys.argv[1]; K=list(map(int,sys.argv[2].split(','))); FS=list(map(int,sys.argv[3].split(','))) if len(sys.argv)>3 else list(range(1,11))
os.makedirs(D,exist_ok=True)
CH=json.load(open('choix.json')); R={c['n']:c for c in json.load(open('refs.json'))}
def blocs(n):
    F,P=film(n); S=[s['de'] for s in F.get('silences',[])]; B=[];b=[]
    for p in P:
        if p['v']!='N':
            if b: B.append(b); b=[]
            continue
        if b and (sum(len(q['dit']) for q in b)>120 or any(b[-1]['de']<s<=p['de'] for s in S)): B.append(b); b=[]
        b.append(p)
    if b: B.append(b)
    # jamais un bloc d'une phrase très courte tout seul
    i=0
    while i<len(B):
        if sum(len(q['dit']) for q in B[i])<30 and len(B)>1:
            j=i+1 if i+1<len(B) and i==0 else i-1 if i else i+1
            a,b_=sorted((i,j)); B[a]=B[a]+B[b_]; del B[b_]; continue
        i+=1
    return B
if __name__=='__main__':
    m=M.from_pretrained(open('qb.path').read().strip(),device_map="cpu",dtype=torch.bfloat16)
    J=[];PR=[]
    for n in FS:
        c=CH[str(n)]; p=m.create_voice_clone_prompt(ref_audio=c['wav'],ref_text=c.get('texte') or R[n]['texte'])[0]
        for b,B in enumerate(blocs(n)): J.append((n,b,[q['i'] for q in B],' '.join(q['dit'] for q in B))); PR.append(p)
    json.dump(J,open(f'{D}/blocs.json','w'),ensure_ascii=False)
    o=sorted(range(len(J)),key=lambda i:len(J[i][3]))
    for k in K:
        torch.manual_seed(1000+k); t=time.time(); tot=0
        for a in range(0,len(o),14):
            g=o[a:a+14]
            w,sr=m.generate_voice_clone(text=[J[i][3] for i in g],language=['French']*len(g),voice_clone_prompt=[PR[i] for i in g],max_new_tokens=240)
            for i,x in zip(g,w): sf.write(f"{D}/{J[i][0]:02d}-{J[i][1]:02d}-{k}.wav",x,sr); tot+=len(x)/sr
        print('PRISE',k,round(tot,1),'s de voix en',round(time.time()-t),'s',flush=True)
