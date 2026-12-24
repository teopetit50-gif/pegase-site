"""isole.py <mp4>… : cherche une image seule de son espèce (carte absente ou texte qui saute pendant une image) dans le film fini"""
import sys,subprocess,numpy as np
W,H=270,480
for f in sys.argv[1:]:
    p=subprocess.Popen(['ffmpeg','-v','error','-threads','2','-i',f,'-vf',f'scale={W}:{H}:flags=area','-f','rawvideo','-pix_fmt','gray','-'],stdout=subprocess.PIPE); a=b=None; i=0; S=[]
    while True:
        c=p.stdout.read(W*H)
        if len(c)<W*H: break
        c=np.frombuffer(c,np.uint8).reshape(H,W).astype(np.int16)
        if a is not None:
            t=lambda x: abs(x).reshape(10,48,6,45).mean((1,3))
            p1,p2,q=t(b-a),t(b-c),t(a-c); r=(p1>5)&(p2>5)&(q<.2*np.minimum(p1,p2)); n=int(r.sum())
            if n: S.append((i-1,n))
        a,b=b,c; i+=1
    print(f.split('/')[-1],i,'images, isolées :',S[:40],'…' if len(S)>40 else '')
