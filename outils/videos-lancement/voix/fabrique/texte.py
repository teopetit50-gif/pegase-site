"""Feuilles de voix -> textes à dire. Un film = une narration (plusieurs blocs) + des répliques d'autres voix."""
import json,re
AUTRES={3:{5:None},}
def dit(s):
    s=s.replace('’',"'").replace('Omega','Oméga').replace('E R P','E.R.P.').replace('E R X','E.R.X.')
    return s
def film(n,d='f'):
    F=json.load(open(f'{d}/{n}.json')); P=[]
    for i,p in enumerate(F['phrases']):
        q=(p.get('qui') or ''); v='N'
        if n==3 and 'Rémi' in q and 'cliente' not in q: v='remi'
        if n==3 and 'cliente' in q: v='annemarie'
        if n==5 and q: v='cliente'
        if n==6 and q: v='fournisseur'
        if n==7 and 'Paul' in q: v='paul'
        P.append(dict(i=i,de=p['de'],a=p['a'],dit=dit(p['dit']),v=v,serre=p.get('serre',False),limite=p.get('limite')))
    return F,P
if __name__=='__main__':
    for n in range(1,11):
        F,P=film(n); print(n,[(p['i'],p['v'],p['dit']) for p in P if p['v']!='N'], sum(len(p['dit']) for p in P))
