import sys,glob,json,os,numpy as np,soundfile as sf,torch,torchaudio
torch.set_num_threads(1)
from speechmos import dnsmos
from juge0 import f0
C={c['n']:c for c in json.load(open('refs.json'))}
for f in sorted(sum((glob.glob(a) for a in sys.argv[1:]),[])):
    x,sr=sf.read(f,dtype='float32'); x=x/max(1,abs(x).max()/.95); n=int(os.path.basename(f)[:2])
    y=torchaudio.functional.resample(torch.tensor(x),sr,16000).numpy().clip(-1,1); m=dnsmos.run(y,16000); p,e=f0(x,sr)
    X=np.abs(np.fft.rfft(x))**2; q=np.fft.rfftfreq(len(x),1/sr); hf=10*np.log10(X[q>7000].sum()/X.sum())
    E=np.sqrt(np.convolve(x**2,np.ones(480)/480,'same')); b=E>E.max()*.02; i=np.flatnonzero(b); s=x[i[0]:i[-1]]; pa=(~b[i[0]:i[-1]]).mean()
    print(f"{f:14s} {len(x)/sr:5.1f}s {len(C[n]['texte'])/((i[-1]-i[0])/sr):4.1f} c/s pauses {pa:.2f} F0 {p:3.0f} x{e:.2f} HF {hf:5.1f} dB  MOS ovr {m['ovrl_mos']:.2f} sig {m['sig_mos']:.2f} bak {m['bak_mos']:.2f} p808 {m['p808_mos']:.2f}",flush=True)
