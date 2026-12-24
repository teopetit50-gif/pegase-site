# copier-essai.py : copie un essai Vercel sur le Mac, puis le sert en local. Un seul lien de partage vit à la fois sur ce compte :
# on l'ouvre une fois, on copie tout, et les contrôles ne dépendent plus de lui.
#   python3 -I outils/iphone/copier-essai.py copier "<lien de partage>" <dossier> [pages…]     (sans pages : celles du sitemap)
#   python3 -I outils/iphone/copier-essai.py servir <dossier> <port>                            puis BASE=http://127.0.0.1:<port>
# Le laissez-passer reste en mémoire : il n'est ni écrit ni affiché.
import sys,os,re,json,hashlib,html,http.cookiejar,urllib.request,urllib.parse,urllib.error
from http.server import ThreadingHTTPServer,BaseHTTPRequestHandler
from concurrent.futures import ThreadPoolExecutor
UA='Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1'
mode=sys.argv[1]; dos=sys.argv[3] if mode=='copier' else sys.argv[2]; os.makedirs(dos,exist_ok=True)
cle=lambda p,rsc='': os.path.join(dos,hashlib.sha1((p+'|'+rsc).encode()).hexdigest())
def garde(p,rsc=''):
    k=cle(p,rsc); return (json.load(open(k+'.j')),open(k,'rb').read()) if os.path.exists(k+'.j') else None

if mode=='copier':
    lien=sys.argv[2]; BASE='/'.join(lien.split('/')[:3]); hote=BASE.split('/')[2]
    pot=http.cookiejar.CookieJar(); o=urllib.request.build_opener(urllib.request.HTTPCookieProcessor(pot)); o.addheaders=[('User-Agent',UA)]
    if not o.open(lien,timeout=40).geturl().startswith(BASE): sys.exit('lien coupé : on arrive sur la page de connexion de Vercel. En demander un nouveau.')
    CK='; '.join(f'{c.name}={c.value}' for c in pot if c.domain.lstrip('.')==hote)
    class Reste(urllib.request.HTTPRedirectHandler):
        def redirect_request(self,*a): return None
    op=urllib.request.build_opener(Reste)
    def prend(p):
        d=garde(p)
        if d: return d
        h={'User-Agent':UA,'Accept':'image/webp,*/*' if p.startswith('/_next/image') else 'text/html,image/avif,image/webp,*/*','Accept-Encoding':'identity','Cookie':CK}
        try: r=op.open(urllib.request.Request(BASE+p,headers=h),timeout=40); st=r.status
        except urllib.error.HTTPError as e: r=e; st=e.code
        except Exception: return None
        lieu=r.headers.get('Location','')
        if 'vercel.com' in lieu: return None
        d=r.read(); m={'s':st,'t':r.headers.get('Content-Type',''),'l':lieu.replace(BASE,'')}
        if st<500: open(cle(p),'wb').write(d); json.dump(m,open(cle(p)+'.j','w'))
        return m,d
    def liens(p,m,d):
        t=m['t']; L=[]
        if 'html' in t or 'javascript' in t or 'css' in t:
            s=html.unescape(d.decode('utf8','ignore')).replace('\\"','"').replace('\\u0026','&').replace('\\/','/')
            L+=re.findall(r'(/_next/static/[^\s"\'\\)<>,]+)',s)+['/_next/'+x for x in re.findall(r'"(static/(?:chunks|css|media)/[^"\\]+)"',s)]
            L+=re.findall(r'(/_next/image\?url=[^\s",]+&w=\d+&q=\d+)',s)
            L+=re.findall(r'["\'(](/(?!_next|/)[\w\-./%]+\.(?:png|jpe?g|webp|avif|svg|mp4|webm|woff2?|json|gif|ico|mp3))',s)
            if 'css' in t: L+=[urllib.parse.urljoin(p,x) for x in re.findall(r'url\(["\']?([^"\')]+)',s) if not x.startswith(('data:','http'))]
        return [x for x in L if len(x)<900]
    L=sys.argv[4:]
    if not L: L=[urllib.parse.urlparse(x).path or '/' for x in re.findall(r'<loc>([^<]+)',prend('/sitemap.xml')[1].decode())]
    print(len(L),'pages'); vu=set(); rate=[]; faux=[]
    for tour in range(5):
        L=[x for x in dict.fromkeys(L) if x not in vu]; vu.update(L); N=[]
        with ThreadPoolExecutor(12) as ex:
            for p,r in zip(L,ex.map(prend,L)):
                if not r: rate.append(p); continue
                if r[0]['s']>=400: faux.append((r[0]['s'],p))
                N+=liens(p,*r)
        L=N
    print(len(vu),'adresses copiées,',len(rate),'ratées',rate[:5],'; en erreur :',faux[:8])
else:
    class S(BaseHTTPRequestHandler):
        protocol_version='HTTP/1.1'
        def log_message(self,*a): pass
        def fin(self,code): self.send_response(code); self.send_header('Content-Length','0'); self.end_headers()
        def do_POST(self): self.rfile.read(int(self.headers.get('Content-Length') or 0)); self.fin(204)   # la mesure d'audience : lue, jamais transmise
        def do_GET(self):
            r=None if self.headers.get('RSC') else garde(self.path)
            if not r: return self.fin(404)
            m,d=r; n=len(d); z=re.match(r'bytes=(\d*)-(\d*)',self.headers.get('Range') or '')
            if z and (z[1] or z[2]):
                a=int(z[1]) if z[1] else n-int(z[2]); b=min(int(z[2]) if z[1] and z[2] else n-1,n-1); d=d[a:b+1]; self.send_response(206); self.send_header('Content-Range',f'bytes {a}-{b}/{n}')
            else: self.send_response(m['s'])
            if m['l']: self.send_header('Location',m['l'])
            self.send_header('Content-Type',m['t']); self.send_header('Accept-Ranges','bytes'); self.send_header('Content-Length',str(len(d))); self.end_headers()
            try: self.wfile.write(d)
            except OSError: pass
    ThreadingHTTPServer.daemon_threads=True; ThreadingHTTPServer(('127.0.0.1',int(sys.argv[3])),S).serve_forever()
