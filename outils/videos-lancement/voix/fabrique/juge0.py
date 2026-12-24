import numpy as np
def f0(x,sr):
    x=x[::max(1,sr//16000)]; s=sr//max(1,sr//16000); H=int(.02*s);L=int(.05*s);r=[]
    for i in range(0,len(x)-L,H):
        w=x[i:i+L]*np.hanning(L)
        if np.sqrt((w**2).mean())<.012: continue
        a=np.correlate(w,w,'full')[L-1:]; lo,hi=int(s/400),int(s/65); k=lo+a[lo:hi].argmax()
        if a[k]>.45*a[0]: r.append(s/k)
    return (np.median(r),np.percentile(r,90)/np.percentile(r,10)) if r else (0,0)
