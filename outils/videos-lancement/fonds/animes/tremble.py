"""tremble.py <n>… : cherche les images où tout le texte posé se décale d'une fraction de pixel, puis ne bouge plus (nu/<n>v)"""
import sys,glob,subprocess,numpy as np,cv2; from concurrent.futures import ThreadPoolExecutor
cv2.setNumThreads(1); W,H=1080,1920
def un(f):
    de=int(f.split('/')[-1][:5]); p=subprocess.Popen(['ffmpeg','-v','error','-threads','1','-i',f,'-f','rawvideo','-pix_fmt','gray','-'],stdout=subprocess.PIPE); a=None; R=[]; i=de
    while True:
        b=p.stdout.read(W*H)
        if len(b)<W*H: break
        b=np.frombuffer(b,np.uint8).reshape(H,W)
        if a is not None:
            d=cv2.absdiff(a,b); g=cv2.morphologyEx(a,cv2.MORPH_GRADIENT,np.ones((3,3),np.uint8))>60; n=max(g.sum(),1); R.append((i,float((d[g]>10).mean()),float((d>10).sum()),int(d[g].max()) if g.any() else 0))
        a=b; i+=1
    return R
for n in sys.argv[1:]:
    with ThreadPoolExecutor(4) as x: R=sorted(sum(x.map(un,sorted(glob.glob(f'nu/{n}v/*.mkv'))),[]))
    r=np.array([q[1] for q in R]); I=[q[0] for q in R]
    S=[(I[k],round(r[k],2),R[k][3]) for k in range(1,len(r)-1) if r[k]>.12 and r[k]>4*max(r[k-1],r[k+1],.004)]
    print('film',n,'images',len(R),'posées',int((r<.02).sum()),'sauts isolés',S)
