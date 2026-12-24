import numpy as np,subprocess,sys
from scipy.signal import fftconvolve
def l(f): return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','1','-ar','48000','-f','f32le','-'],capture_output=True).stdout,'f4')
for f,m in zip(sys.argv[1::2],sys.argv[2::2]):
    y=l(f); x=np.load(m).mean(1); L=min(len(x),len(y)); x,y=x[:L],y[:L]; c=fftconvolve(y,x[::-1]); k=c.argmax()-(L-1); a=y[max(k,0):L+min(k,0)]; b=x[max(-k,0):L-max(k,0)]; print(f.split('/')[-1],'décalage',k,'échantillons, corrélation',round(np.corrcoef(a,b)[0,1],3))
