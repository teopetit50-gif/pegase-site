#!/usr/bin/env python3
"""code21.py <dossier> <id> [<id> ...] : enregistre le code (composant + démo) d'un ou plusieurs composants"""
import sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from chercher21 import call
D=sys.argv[1]; os.makedirs(D,exist_ok=True)
for i in sys.argv[2:]:
    c=call("find",{"id":i}).get("structuredContent",{}).get("component")
    if not c: print(i,"introuvable ou fermé"); continue
    f=f"{D}/{i}-{c['name'].lower().replace(' ','-').replace('/','-')}.tsx"
    open(f,'w').write(f"// {c['name']} · 21st.dev {i}\n"+c.get("componentCode","")+"\n\n// ==== DÉMO ====\n"+c.get("demoCode","")); print(i,c["name"],os.path.getsize(f),c.get("npmDependencies"),c.get("previewUrl","").split('/')[3:5])
