"""pfin.py <mp4> <sortie> <colonnes> <largeur> <image 60 i/s>… : planche tirée du mp4 final"""
import sys,subprocess,numpy as np,cv2
from concurrent.futures import ThreadPoolExecutor as T
v,o,C,W=sys.argv[1],sys.argv[2],int(sys.argv[3]),int(sys.argv[4]); F=[int(x) for x in sys.argv[5:]]; H=W*16//9
def im(f):
    x=subprocess.run(['ffmpeg','-v','error','-ss',f'{f/60+.002:.4f}','-i',v,'-frames:v','1','-vf',f'scale={W}:{H}:flags=area','-pix_fmt','bgr24','-threads','1','-f','rawvideo','-'],capture_output=True).stdout; q=np.frombuffer(x,np.uint8).reshape(H,W,3).copy(); cv2.putText(q,str(f),(6,20),0,.6,(0,0,255),2); return q
with T(4) as p: L=list(p.map(im,F))
while len(L)%C: L.append(L[0]*0+255)
cv2.imwrite(o,np.vstack([np.hstack([np.pad(q,((0,6),(0,6),(0,0)),constant_values=255) for q in L[i:i+C]]) for i in range(0,len(L),C)]),[1,92])
