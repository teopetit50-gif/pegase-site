# pn.py <mp4> <sortie> <colonnes> <largeur> <numéros d'images…> : planche par numéro d'image, quelle que soit la cadence
import sys,subprocess,numpy as np,cv2
f,o,C,W=sys.argv[1],sys.argv[2],int(sys.argv[3]),int(sys.argv[4]); I=[int(x) for x in sys.argv[5:]]; H=W*16//9
b=subprocess.run(['ffmpeg','-v','error','-i',f,'-vf',"select='"+'+'.join(f'eq(n\\,{i})' for i in I)+f"',scale={W}:{H}:flags=area",'-fps_mode','passthrough','-f','rawvideo','-pix_fmt','bgr24','-'],capture_output=True).stdout
a=np.frombuffer(b,np.uint8).reshape(-1,H,W,3); J=sorted(I); R=-(-len(a)//C); s=np.full((R*(H+6),C*(W+6),3),255,np.uint8)
for k,im in enumerate(a): y,x=k//C*(H+6),k%C*(W+6); im=im.copy(); cv2.putText(im,str(J[k]),(6,18),0,.55,(0,0,255),2); s[y:y+H,x:x+W]=im
cv2.imwrite(o,s,[1,92]); print(len(a),s.shape)
