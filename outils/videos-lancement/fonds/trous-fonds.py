"""trous-fonds.py <n>… : un morceau perdu = dessiné dans l'ancien film, mais seulement le fond dans le nouveau. Compte par zone de 30 px (sur 480×270), pour chaque image."""
import subprocess,sys,numpy as np; from PIL import Image
F='/tmp/claude-0/s/405638185804/scratchpad/films/'; W,H,C=480,270,15
def lit(f):
    x=subprocess.run(['ffmpeg','-v','error','-threads','2','-i',f,'-vf',f'scale={W}:{H}:flags=area','-pix_fmt','rgb24','-f','rawvideo','-'],capture_output=True).stdout; return np.frombuffer(x,'uint8').reshape(-1,H,W,3)
for n in sys.argv[1:]:
    A=lit(F+f'omega-{n}.mp4'); N=lit(F+f'fonds/omega-{n}.mp4'); fond=np.asarray(Image.open(f'nets/final-{n}.png').resize((W,H),Image.BOX)).astype('int16'); R=[]
    for k in range(len(A)):
        m=(A[k].min(2)<215)&(np.abs(N[k].astype('int16')-fond).max(2)<=5); z=m.reshape(H//C,C,W//C,C).sum((1,3)); R.append(int(z.max()))
    R=np.array(R); b=np.where(R>25)[0]; print(f'film {n}: zone la plus vide {R.max()}/225 px (image {R.argmax()}), images au-dessus de 25 : {len(b)} {b[:14].tolist()}',flush=True)
