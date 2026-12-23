"""Battement des plans immobiles dû à la compression, sur le film fini : python3 -I battement.py <film.mp4> <repos.json>
Dit, pour chaque plan posé, le pire écart d une image à la suivante et combien de points changent de plus de 12 niveaux sur 255."""
import sys, json, subprocess, numpy as np
f=sys.argv[1]; R=json.load(open(sys.argv[2])); R=R.get("repos",R) if isinstance(R,dict) else R
k0=int(sys.argv[3]) if len(sys.argv)>3 else 0; nb=int(sys.argv[4]) if len(sys.argv)>4 else 10**9; W,H=1920,1080
B=[]
for r in R:
    n,a,b,z=r; B.append((n,a*2+1,b*2-1,[int(c*1.5) for c in z]))
cmd=["ffmpeg","-v","error","-i",f]+(["-frames:v",str(nb)] if nb<10**9 else [])+["-f","rawvideo","-pix_fmt","gray","-"]
p=subprocess.Popen(cmd,stdout=subprocess.PIPE); prec=None; k=k0; T={}
while True:
    x=p.stdout.read(W*H)
    if len(x)<W*H: break
    a=np.frombuffer(x,np.uint8)
    if prec is not None:
        for i,(n,u,v,z) in enumerate(B):
            if u<k<=v:
                A,P=[q.reshape(H,W)[z[1]:z[3],z[0]:z[2]] for q in(a,prec)]; d=np.maximum(A,P)-np.minimum(A,P); T.setdefault(i,[]).append((int(d.max()),int((d>12).sum()),k))
    prec=a; k+=1
g=[]
for i,l in sorted(T.items()): m=max(l); q=max(x[1] for x in l); g.append(m[0]); print(f"{B[i][0]} {B[i][1]}-{B[i][2]} : pire ecart {m[0]} (image {m[2]}), {q} points >12")
print("pire du film",max(g),"mediane des plans",int(np.median(g)))
