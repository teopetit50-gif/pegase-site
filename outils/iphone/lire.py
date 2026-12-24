# lire.py <sonde à 390> [sonde à 1440] : lit le résultat de sonder.sh ; avec celui de l'ordinateur, compare aussi chaque maquette à la sienne
import sys,json,re
def lis(p):
    r={}; nom=None
    for l in open(p,encoding='utf8'):
        if l.startswith('### '): nom=l.split()[1]; continue
        if l.startswith('{') and nom:
            try: r[nom]=json.loads(l)
            except Exception as e: print('illisible',nom,e)
            nom=None
        elif l.startswith('ERR') or 'ECHEC' in l: print('!!',nom,l.strip()[:200])
    return r
A=lis(sys.argv[1]); B=lis(sys.argv[2]) if len(sys.argv)>2 else {}
long='-l' in sys.argv
for p,a in A.items():
    b=B.get(p); L=[]
    if a['dep']>0: L.append(f"  déborde de {a['dep']} px : {a['lar'][:3]}")
    if a['zoom']: L.append(f"  zoom restant ×{len(a['zoom'])} : {sorted(set(z[0][:44] for z in a['zoom']))[:4]}")
    ref=set((c[1],c[2]) for c in b['chev']) if b else set()
    ch=[c for c in a['chev'] if (c[1],c[2]) not in ref]
    if ch: L.append(f"  textes l'un sur l'autre ×{len(ch)}"); L+=[f"     y={c[0]} « {c[1]} » / « {c[2]} » {c[3]}{' (maquette)' if c[4] else ''}" for c in ch[:14]]
    refc={}
    if b:
        for c in b['coupe']: refc.setdefault(c[1],[]).append(c[2])
    co=[c for c in a['coupe'] if not(b and c[1] in refc and min(abs(x-c[2]) for x in refc[c[1]])<.25)]
    if co and b: L.append(f"  textes coupés, entiers à l'ordinateur ×{len(co)}"); L+=[f"     y={c[0]} « {c[1]} » vu à {round(c[2]*100)} %{' (maquette)' if c[3] else ''}" for c in co[:14]]
    vus=[r for r in a['red'] if r['vu']]
    for r in a['red']:
        if not r['vu']: continue
        if r['on'] and abs(r['P'][1]-r['Q'][1])>max(1.5,r['Q'][1]*.004): L.append(f"  réduction {r['i']} {r['nom'][:30]} : place {r['P'][1]} pour {r['Q'][1]}")
        if b:
            q=next((x for x in b['red'] if x['i']==r['i']),None)
            if not q or not q['vu']: L.append(f"  réduction {r['i']} {r['nom'][:30]} : absente à l'ordinateur"); continue
            dl=(r['M'][0]-q['M'][0])/max(1,q['M'][0]); dh=(r['M'][1]-q['M'][1])/max(1,q['M'][1])
            ta=[(t[0],t[1]) for t in r['T']]; tb=[(t[0],t[1]) for t in q['T']]
            from collections import Counter
            ca,cb=Counter(ta),Counter(tb); d1=list((ca-cb).elements()); d2=list((cb-ca).elements())
            if abs(dl)>.02 or abs(dh)>.02 or d1 or d2:
                L.append(f"  maquette {r['i']} {r['nom'][:34]} ×{r['k']} : {r['M'][0]}×{r['M'][1]} au lieu de {q['M'][0]}×{q['M'][1]}" + (f" ; autrement ici {d1[:4]} / là {d2[:4]}" if d1 or d2 else ''))
    print(f"{p:28s} {a['h']} px, {len(vus)} maquettes, plus petit k {min([r['k'] for r in vus] or [1])}"+('' if L else ' : rien')); 
    for l in L: print(l)
