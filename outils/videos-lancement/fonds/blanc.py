"""blanc.py : les textes posés hors des cartes passent en blanc (fonds foncés), les lueurs de fin restent orange jusqu'au bout au lieu de finir en blanc. Le film 7 garde ses titres noirs."""
import sys, shutil, os
R=lambda n,p: f'f{n}/outils/videos-lancement/kit/src/{p}'
def ch(n,p,L):
    f=R(n,p); o=f+'.avant'; os.path.exists(o) or shutil.copy(f,o); s=open(o).read()
    for a,b,c in L:
        assert s.count(a)==c,(n,p,a[:60],s.count(a)); s=s.replace(a,b)
    open(f,'w').write(s)
N='"#111214"'; W='"#fff"'
FIN=[('color: clair ? "#111214" : "#f1f2f4"','color: "#fff"',1),('color: clair ? "#2a1a10" : "#fbefe6"','color: "#fff"',1),('color: clair ? "#111214" : "#f1f1f0"','color: "#fff"',1),
 ('["#f9a273", "#fab48d", "#fbc5a6", "#fcd6c0", "#fde4d6", "#fef0e8", "#fff8f4"]','["#f58a50", "#f37f45", "#f1753b", "#ef6e34", "#ee6a30", "#ed672d", "#ec652b"]',1)]
for n in (2,3,8,9,10): ch(n,'videos/film/final.tsx',FIN)
TIT=[('whiteSpace: "nowrap", color: "#111214", clipPath: "inset(-6% 0 -6% 0)" }}>{texte.split','whiteSpace: "nowrap", color: "#fff", clipPath: "inset(-6% 0 -6% 0)" }}>{texte.split',1),('color: or ? "#ee6f26" : undefined','color: or ? "#fff" : undefined',1)]
for n in (3,8,9): ch(n,'kit/Suite.tsx',TIT)
ch(1,'videos/erx/heure.tsx',[(N,W,3)]); ch(1,'videos/erx/fin.tsx',[(N,W,1)])
ch(2,'videos/garder/base.tsx',[('color: o ? OR : N,','color: "#fff",',1)])
ch(4,'videos/silence/pieces.tsx',[('color: coul ?? "#111214"','color: coul ?? "#fff"',1)]); ch(4,'videos/silence/fin.tsx',[(N,W,1)])
ch(5,'videos/journee/passages.tsx',[('color: la ? C.encre : melange(C.orange, C.encre, (t - d - 5) / 7)','color: la ? "#ffffff" : melange(C.orange, "#ffffff", (t - d - 5) / 7)',1),('fill="none" stroke={C.encre} strokeWidth={1.15 / s}','fill="none" stroke="#fff" strokeWidth={1.15 / s}',1)])
ch(6,'videos/fauxrib3/outils.tsx',[('letterSpacing: "-.05em", color: NOIR }}','letterSpacing: "-.05em", color: "#fff" }}',1)]); ch(6,'videos/fauxrib/base.tsx',[('couleur = NOIR, dy','couleur = "#ffffff", dy',1)])
ch(6,'videos/fauxrib3/Film.tsx',[('couleur={k === 5 ? mele(NOIR, "#ffffff", clic) : NOIR}','couleur="#ffffff"',1),('color: "#4b4a48" }}>{s.split','color: "#fff" }}>{s.split',1),('d={16} c={NOIR}','d={16} c="#ffffff"',1)])
ch(8,'videos/grandit/Grandit.tsx',[('whiteSpace: "nowrap", color: "#111214", clipPath: "inset(-6% 0 -6% 0)" }}>','whiteSpace: "nowrap", color: "#fff", clipPath: "inset(-6% 0 -6% 0)" }}>',1),('color: vif ? "#ee6f26" : undefined','color: undefined',1)])
ch(9,'videos/attend/bouton.tsx',[('lineHeight: "76px", color: GRISE','lineHeight: "76px", color: "#fff"',1)])
ch(10,'videos/passe/objets.tsx',[('lineHeight: 1.1, whiteSpace: "nowrap", opacity: 1 - s, transform: `translateY(${-c * 0.55','lineHeight: 1.1, whiteSpace: "nowrap", color: "#fff", opacity: 1 - s, transform: `translateY(${-c * 0.55',1)])
ch(1,'videos/erx/pile.tsx',[('nom?: (k: number) => number; lues?: number[]; coche?: number }> = ({ ou, nom = () => 1, lues = [], coche = 1 })','nom?: (k: number) => number; lues?: number[]; coche?: number; blanc?: number }> = ({ ou, nom = () => 1, lues = [], coche = 1, blanc = 0 })',1),
 ('const t = useI();\n  return <>{ORDRE','const t = useI(), v = (a: number[]) => `rgb(${a.map((x) => Math.round(x + (255 - x) * blanc)).join(",")})`;\n  return <>{ORDRE',1),
 ('a="c" c="#2b2d30" e={-0.01}','a="c" c={v([43, 45, 48])} e={-0.01}',1),('c={lue ? "#2b2d30" : "#8a8d91"}','c={v(lue ? [43, 45, 48] : [138, 141, 145])}',1)])
ch(1,'videos/erx/nuits.tsx',[('<Douze ou={(k) => place(t, k)}','<Douze blanc={borne((t - F.reprenons - 27) / 2)} ou={(k) => place(t, k)}',1)])
f=R(1,'videos/erx/fin.tsx'); s=open(f).read(); assert s.count('<Douze lues={VAGUE}')==1; open(f,'w').write(s.replace('<Douze lues={VAGUE}','<Douze blanc={borne((t - F.erx - 12) / 2)} lues={VAGUE}'))
ch(1,'videos/erx/tournant.tsx',[(N,W,2),('color: "#ef6a28", ...roule(1 - g)','color: "#fff", ...roule(1 - g)',1)])
ch(5,'videos/journee/pieces.tsx',[('fontWeight: 520, color: C.encre }}>{titre}','fontWeight: 520, color: "#fff" }}>{titre}',1)])
ch(5,'videos/journee/Journee.tsx',[('    <div style={{ opacity: retour ? 1 : 1 - 0.62 * borne((t - F.ecrivez - 3) / 4) }}><Dite x={80} y={-700}','    {!retour && t > F.ecrivez + 3 && <div style={{ filter: "brightness(0) invert(1)" }}><Dite x={80} y={-700} t={42} texte={"«\\u00a0Chaque matin, avant la réunion, je recopie les ventes.\\u00a0»"} de={-12} pas={[8, 15, 25, 32, 36, 47, 52, 64, 69]} dure={86} /></div>}\n    <div style={{ opacity: retour ? 1 : 1 - 0.62 * borne((t - F.ecrivez - 3) / 4) }}><Dite x={80} y={-700}',1)])
ch(7,'videos/demandez-3/apres.tsx',[('<T x={640} y={566} t={42} g={500} a="c" e={-0.045}>','<T x={640} y={566} t={42} g={500} c="#fff" a="c" e={-0.045}>',1)])
ch(10,'videos/passe/Passe.tsx',[('k={arrive(t, a, 5) * (1 + 0.5 * p)} />','c="#fff" k={arrive(t, a, 5) * (1 + 0.5 * p)} />',1),('fontWeight: 500, lineHeight: 1, letterSpacing: "-.055em", transform: `translate(${s.x}px','fontWeight: 500, lineHeight: 1, letterSpacing: "-.055em", color: "#fff", transform: `translate(${s.x}px',1)])
for n in (2,3,8,9): ch(n,'videos/extrait/ouverture.tsx',[('{ "#2c1603": "#fef1e9", "#7c3c12": "#fbcbad", "#76390f": "#fcd5bd" }','{ "#2c1603": "rgba(250,150,100,.3)", "#7c3c12": "rgba(247,130,76,.75)", "#76390f": "rgba(247,130,76,.55)" }',1)])
from PIL import Image
for n in range(1,11): Image.open(f'nets/fond-{n}.png').convert('RGB').save(f'f{n}/outils/videos-lancement/kit/public/fond.jpg',quality=96,subsampling=0)
print('ok')
