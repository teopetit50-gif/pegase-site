"""lisse.py : ciels sans blocs de compression (lissage là où rien n'est dessiné, grain fixe d'un niveau contre les bandes), puis fond de chaque film en double taille, pixel pour pixel."""
import numpy as np; from PIL import Image; from scipy import ndimage as nd; from concurrent.futures import ProcessPoolExecutor as P
def un(n):
    a=np.asarray(Image.open(f'nets/fond-{n}.png').convert('RGB')).astype(np.float32); g=nd.gaussian_filter(a.mean(2),2.5)
    act=nd.gaussian_filter(nd.maximum_filter(g,41)-nd.minimum_filter(g,41),8); act=np.maximum(act,nd.maximum_filter(np.abs(nd.gaussian_filter(a.mean(2),1)-g),25)*3)
    m=np.clip((13-act)/6,0,1); m=nd.gaussian_filter(nd.minimum_filter(m,9),6)[...,None]
    s=np.stack([nd.gaussian_filter(a[...,c],11,mode='nearest') for c in range(3)],2); b=a*(1-m)+s*m
    r=np.random.default_rng(n); b+=(r.random(b.shape[:2])-r.random(b.shape[:2]))[...,None]*.9*np.maximum(m,.25)+(r.random(b.shape)-.5)*.6
    b=np.clip(np.round(b),0,255).astype('uint8'); Image.fromarray(b).save(f'nets/final-{n}.png'); Image.fromarray(b).resize((3840,2160),Image.NEAREST).save(f'f{n}/paquet/public/fond.jpg',quality=97,subsampling=0)
    return n,round(float(m.mean()),2),round(float(np.abs(b-a).mean()),2)
if __name__=='__main__':
    with P(4) as e: print(list(e.map(un,range(1,11))))
    S=Image.new('RGB',(1920,2160))
    for k,n in enumerate((2,5)): S.paste(Image.open(f'nets/final-{n}.png'),(0,k*1080))
    S.save('ciel2.jpg',quality=95)
    T=Image.new('RGB',(1800,1440))
    for k,n in enumerate((2,4,5,10)):
        a=np.asarray(Image.open(f'nets/final-{n}.png')).astype(float)[0:180,800:1400]; T.paste(Image.fromarray(np.clip((a-a.mean((0,1)))*5+128,0,255).astype('uint8')).resize((1800,360),Image.NEAREST),(0,k*360))
    T.save('ciel.png')
