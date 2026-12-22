"""Partition de la vidéo 6 : écrit son/6.json à partir des repères du montage.
usage : python3 son/6.py, puis python3 outils/son.py son/6.json <sortie.wav>"""
import json, os, re
# lit les repères dans le code de la vidéo : le son reste calé si le montage bouge
ici=os.path.dirname(os.path.abspath(__file__)); b=ici+'/../kit/src/videos/omega-6/'
T={k:float(v) for k,v in re.findall(r'(\w+): ([\d.]+)', re.search(r'export const T = \{(.*?)\};', open(b+'mois.ts').read()).group(1))}
bu=open(b+'bureau.ts').read(); PLONGE,PAPIER,FINB=[float(re.search(n+r' = ([\d.]+)',bu).group(1)) for n in('PLONGE','PAPIER_A','FIN_B')]
PAS=float(re.search(r'PAS = ([\d.]+)',open(b+'journee.ts').read()).group(1)); PLI=4*PAS+20; OUVRE=PLI+14; FIN=PLI+115; J=FINB-8; MO=J+FIN; t=60/124; B=lambda k: round(k*t,3); D=round((MO+T['fin'])/30,3)
F=["F2","C3","A3","E4","G4"]; Dm=["D2","A2","F3","C4","E4"]; Bb=["A#1","F2","D3","A3","C4"]; C=["C2","G2","F3","A#3","D4"]; Am=["A1","E2","C3","G3","B3"]
ev=lambda img,ty,**k: dict(img=round(img,1),type=ty,**k)
E=[ev(113,'souffle',d=1.0,vol=.9), ev(PAPIER-6,'impact',vol=.34)]
# la case se décolle du calendrier avant J ; les trois pièces suivantes arrivent sur leur temps
E+=[ev(J-7,'souffle',d=.8,vol=.4), ev(J+4,'pop',vol=.42)]+[ev(J+i*PAS+4,'souffle',d=.42,vol=.34) for i in range(1,4)]+[ev(J+i*PAS+6,'pop',vol=.42) for i in range(1,4)]
E+=[ev(J+PLI+7,'souffle',d=.7,vol=.6)]+[ev(J+OUVRE+3+i*2.4,'frappe',n=1,vol=.75) for i in range(4)]+[ev(J+OUVRE+58,'coche',vol=.8)]
E+=[ev(MO+9,'souffle',d=.6,vol=.5)]+[ev(MO+T['arrive']+50*(j/30)**.74+9,'frappe',n=1,vol=.3+.25*j/30) for j in range(1,31)]
E+=[ev(MO+T['serre']+8,'souffle',d=.5,vol=.6), ev(MO+T['serre']+13,'impact',vol=.3), ev(MO+T['leve']+9,'souffle',d=.6,vol=.5), ev(MO+T['solde']+6,'cloche',vol=.6)]
E+=[ev(MO+T['crans']+i*3.625+6,'frappe',n=1,vol=.8) for i in range(9)]
E+=[ev(MO+T['tranche']+7,'souffle',d=.5,vol=.6)]+[ev(MO+T['range']+k*1.7+15,'frappe',n=1,vol=.6) for k in range(9)]
E+=[ev(MO+T['macro']+10,'souffle',d=.7,vol=.6), ev(MO+T['prop']+8,'pop',vol=.5), ev(MO+T['clic'],'clic',vol=.9), ev(MO+T['clic']+4,'coche',vol=.9), ev(MO+T['deux']-3,'souffle',d=.6,vol=.4), ev(MO+T['deux']+1,'coche',vol=.8), ev(MO+T['trois']+1,'coche',vol=.9)]
E+=[ev(MO+T['ouvre']+5,'montee',d=1.1,vol=.7), ev(MO+T['ouvre']+5,'impact',vol=.8), ev(MO+T['ouvre']+16,'souffle',d=1.3,vol=.8)]+[ev(MO+T['ouvre']+20+i*1.4,'frappe',n=1,vol=.34) for i in range(31)]+[ev(MO+T['ouvre']+34,'cloche',vol=.7), ev(MO+T['ouvre']+136,'cloche',vol=.9)]
S=[(0,B(8),.8,.12,0,0),(B(8),B(24),.62,.42,.5,.3),(B(24),B(38),.62,.6,.8,.58),(B(38),B(44),.85,.3,.45,.12),(B(44),B(60),.62,.6,.8,.6),(B(60),B(61),.8,.3,0,0),(B(61),B(70),.85,.8,.9,.72),(B(70),B(76),.85,.7,.75,.45),(B(76),D,.8,.3,.3,0)]
cfg=dict(duree=D,ips=30,bpm=124,graine=6,fondu_fin=2.0,accords=[F,Dm,Bb,C,F,Dm,Am,Bb,C,Dm,Bb,F,C,Dm,Bb,F,C,Bb,C,F],sections=[dict(de=a,a=b,nappe=n,arpege=r,basse=s,batterie=d) for a,b,n,r,s,d in S],evenements=E)
open(ici+'/6.json','w').write(json.dumps(cfg,ensure_ascii=False,indent=None,separators=(', ',': ')).replace('{"img"','\n  {"img"').replace('{"de"','\n  {"de"')+'\n'); print(D, len(E), J, MO)
