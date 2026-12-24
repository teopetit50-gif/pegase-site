"""isole.py <mp4>… : cherche une image seule de son espèce (carte absente ou texte qui saute pendant une image) dans le film fini"""
import sys,subprocess,numpy as np; from concurrent.futures import ThreadPoolExecutor
W,H=270,480
def part(f,de,nb):
    p=subprocess.Popen(['ffmpeg','-v','error','-threads','1','-ss',f'{max(de-.25,0)/60:.5f}','-i',f,'-frames:v',str(nb),'-vf',f'scale={W}:{H}:flags=area','-f','rawvideo','-pix_fmt','gray','-'],stdout=subprocess.PIPE); a=b=None; i=de; S=[]
    while True:
        c=p.stdout.read(W*H)
        if len(c)<W*H: break
        c=np.frombuffer(c,np.uint8).reshape(H,W).astype(np.int16)
        if a is not None:
            t=lambda x: abs(x).reshape(10,48,6,45).mean((1,3))
            p1,p2,q=t(b-a),t(b-c),t(a-c); r=(p1>5)&(p2>5)&(q<.2*np.minimum(p1,p2)); n=int(r.sum())
            if n: S.append((i-1,n))
        a,b=b,c; i+=1
    return i-de,S
for f in sys.argv[1:]:
    N=int(subprocess.run(['ffprobe','-v','error','-select_streams','v','-count_packets','-show_entries','stream=nb_read_packets','-of','csv=p=0',f],capture_output=True,text=True).stdout.strip().strip(',')); P=[N*k//4 for k in range(5)]
    with ThreadPoolExecutor(4) as x: L=list(x.map(lambda k: part(f,P[k],min(P[k+1]+2,N)-P[k]),range(4)))
    S=sorted(set(sum([q[1] for q in L],[]))); print(f.split('/')[-1],N,'images, lues',sum(q[0] for q in L)-6,', isolées :',S[:40],'…' if len(S)>40 else '')
