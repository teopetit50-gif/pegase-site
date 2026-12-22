#!/usr/bin/env python3
"""planche21.py <sortie.jpg> <nb> "<requête 1>" "<requête 2>" ... : une rangée d'aperçus par requête, avec leurs identifiants"""
import sys,os,subprocess,concurrent.futures as cf
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from chercher21 import call
from PIL import Image,ImageDraw
out,n,Q=sys.argv[1],int(sys.argv[2]),sys.argv[3:]; D=os.path.join(os.path.dirname(out),'ap21'); os.makedirs(D,exist_ok=True)
def ch(q): return q,call("find",{"query":q,"type":"component","limit":n}).get("structuredContent",{}).get("results",[])
def im(x):
    f=f"{D}/{x['id']}.img"
    if not os.path.exists(f) and x.get("previewUrl"): subprocess.run(["curl","-sSL","-m","25","-A","Mozilla/5.0","-o",f,"https://cdn.21st.dev/cdn-cgi/image/fit=scale-down,width=640,quality=80,format=webp/"+x["previewUrl"]])
with cf.ThreadPoolExecutor(2) as ex: R=list(ex.map(ch,Q))
with cf.ThreadPoolExecutor(12) as ex: list(ex.map(im,[x for _,r in R for x in r]))
W,H=400,290; p=Image.new('RGB',(W*n,(H+22)*len(R)),(28,28,30)); d=ImageDraw.Draw(p)
for j,(q,r) in enumerate(R):
    for i,x in enumerate(r[:n]):
        d.text((i*W+4,j*(H+22)+4),f"{x['id']} {x['name'][:40]}",fill=(255,230,0))
        try: a=Image.open(f"{D}/{x['id']}.img").convert('RGBA'); b=Image.new('RGBA',a.size,(255,255,255,255)); b.alpha_composite(a); b=b.convert('RGB'); b.thumbnail((W-6,H-4)); p.paste(b,(i*W,j*(H+22)+20))
        except Exception: pass
    d.text((4,j*(H+22)+H+4),q,fill=(140,200,255))
p.save(out,quality=86); print(out,p.size)
