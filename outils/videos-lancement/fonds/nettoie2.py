import numpy as np, sys; from PIL import Image; from scipy.ndimage import gaussian_filter
src=open('nettoie.py').read().split("sauve(repeint(L('8.0')")[0]; exec(src)
q=sys.argv[1]
if q=='butte': sauve(repeint(L('1.93'),[(395,325,1525,435)],bord=34,f=80),'butte')
if q=='nuages': sauve(repeint(L('38.4'),[(820,0,1090,300)],bord=34,f=90),'nuages-b'); sauve(repeint(L('35.2'),[(455,310,500,430),(380,0,1560,60)],bord=30,f=90),'nuages-a')
if q=='herbe':
    a=L('12.27'); m=np.zeros((1080,1920),np.float32); m[425:680,150:1770]=1; m=gaussian_filter(m,18); s=np.roll(a,-262,0); lo=lambda i: np.stack([gaussian_filter(i[...,k],60) for k in range(3)],-1); w=(m<.01).astype(np.float32); W=gaussian_filter(w,90)+1e-5
    bas=np.stack([gaussian_filter(a[...,k]*w,90)/W for k in range(3)],-1); mm=m[...,None]; sauve(a*(1-mm)+(s-lo(s)+bas)*mm,'herbe')
