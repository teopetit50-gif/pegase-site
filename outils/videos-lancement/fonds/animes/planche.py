"""planche.py <film> <images 60 i/s…> → acc/p<film>.jpg, tirée du mp4 final"""
import sys,glob,subprocess,numpy as np,cv2
from concurrent.futures import ThreadPoolExecutor as P
n=sys.argv[1]; F=[int(x) for x in sys.argv[2:]]; v=glob.glob(f'/tmp/claude-0/s/405638185804/scratchpad/films/envoi/fonds/omega-{n}-*.mp4')[0]
def im(f):
    x=subprocess.run(['ffmpeg','-v','error','-ss',f'{f/60+.002:.4f}','-i',v,'-frames:v','1','-vf','scale=800:450:flags=area','-pix_fmt','bgr24','-threads','1','-f','rawvideo','-'],capture_output=True).stdout; q=np.frombuffer(x,np.uint8).reshape(450,800,3).copy(); cv2.putText(q,str(f),(6,18),0,.55,(0,0,255),1); return q
with P(4) as p: L=list(p.map(im,F))
while len(L)%3: L.append(L[0]*0+255)
cv2.imwrite(f'acc/p{n}.jpg',np.vstack([np.hstack(L[i:i+3]) for i in range(0,len(L),3)]),[1,90])
