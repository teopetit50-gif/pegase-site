#!/usr/bin/env python3
"""chercher21.py "<requête en anglais>" [nb] : liste identifiant, nom, description des composants 21st.dev.
La clé est posée par le réseau de l'environnement : ne jamais ajouter d'en-tête ni en demander une. Une requête à la fois. Sur un contrôle anti-robot, on s'arrête, on n'insiste pas. Fonction `create` (IA payante) : ne pas l'appeler."""
import json,subprocess,sys,re
def call(outil,args):
    import time
    b=json.dumps({"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":outil,"arguments":args}})
    for k in range(4):
        r=subprocess.run(["curl","-sS","-m","60","-H","Content-Type: application/json","-H","Accept: application/json, text/event-stream","--data-raw",b,"https://21st.dev/api/mcp"],capture_output=True,text=True).stdout
        try:
            j=json.loads(r)
            if "result" in j: return j["result"]
        except ValueError: j=r[:200]
        if 'challenge' in r: break
        time.sleep(3+4*k)
    raise SystemExit(f"21st.dev : {str(j)[:300]}")
if __name__=="__main__":
    r=call("find",{"query":sys.argv[1],"type":sys.argv[3] if len(sys.argv)>3 else "component","limit":int(sys.argv[2]) if len(sys.argv)>2 else 12})
    s=r.get("structuredContent",{})
    for x in s.get("results",[]): print(x.get("id"),"|",x.get("name") or x.get("title"),"|",(x.get("description") or "")[:110])
