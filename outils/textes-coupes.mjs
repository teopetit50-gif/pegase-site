// textes-coupes.mjs : ce qui se lit sur ordinateur et qu'un cadre coupe, ou fait disparaître, à une autre largeur.
//   node outils/textes-coupes.mjs https://omegaai.fr pages.txt releve.txt 1440 820 390
// `pages.txt` : une adresse par ligne (/, /metiers…). La première largeur sert de référence, les suivantes lui sont comparées.
// INJ=<fichier .js> : lance ce script dans chaque page avant de mesurer, pour essayer une correction sur la page en ligne.
// Un bandeau qui défile tout seul (« group relative flex overflow-hidden ») sort dans la liste : c'est voulu.
import { spawn } from 'node:child_process'; import { writeFileSync, readFileSync, rmSync } from 'node:fs'; import { setTimeout as dormir } from 'node:timers/promises'; import { tmpdir } from 'node:os'; import { join } from 'node:path'; import { trouverChrome } from './chrome.mjs';
const [,, base, liste, sortie, ref, ...autres] = process.argv; const pages = readFileSync(liste, 'utf8').split(/\s+/).filter(Boolean);
const port = 9800 + Math.floor(Math.random() * 190), prof = join(tmpdir(), 'textes-coupes-' + port);
const proc = spawn(trouverChrome(), [`--remote-debugging-port=${port}`, '--headless', '--hide-scrollbars', '--mute-audio', `--user-data-dir=${prof}`, 'about:blank'], { stdio: 'ignore' });
process.on('uncaughtException', e => { console.error(String(e).slice(0, 400)); proc.kill(); process.exit(1); });
let v; for (let i = 0; i < 80 && !v; i++) { try { v = await (await fetch(`http://127.0.0.1:${port}/json/version`)).json(); } catch { await dormir(200); } }
const ws = new WebSocket(v.webSocketDebuggerUrl); await new Promise(r => ws.onopen = r); let id = 0; const att = new Map(); let charge = null;
ws.onmessage = m => { const d = JSON.parse(m.data); if (d.id && att.has(d.id)) { att.get(d.id)(d); att.delete(d.id); } if (d.method === 'Page.loadEventFired' && charge) charge(); };
const brut = (method, params = {}, sessionId) => new Promise(r => { const i = ++id; att.set(i, r); ws.send(JSON.stringify({ id: i, method, params, sessionId })); });
const SONDE = `(async()=>{
  for(let y=0;y<document.documentElement.scrollHeight;y+=650){scrollTo({top:y,behavior:'instant'});await new Promise(r=>setTimeout(r,90))}
  await new Promise(r=>setTimeout(r,400)); const O=[]; const E=[];
  const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT); let n; const T=[];
  while(n=w.nextNode()){const t=n.nodeValue.replace(/\\s+/g,' ').trim(); if(t.length>1&&n.parentElement&&!n.parentElement.closest('header,footer,[role=dialog],.barre-appel,script,style,noscript,template,.sr-only,[class*=sr-only],marquee')) T.push([n,t])}
  let y0=-1e9;
  for(const [n,t] of T){ const e=n.parentElement; if(!e||!e.isConnected||!e.checkVisibility())continue;
    let r0=e.getBoundingClientRect(); if(!r0.width||!r0.height)continue; const ya=r0.y+scrollY;
    if(Math.abs(ya-y0)>500){scrollTo({top:Math.max(0,ya-400),behavior:'instant'});y0=ya;await new Promise(r=>setTimeout(r,60))}
    const g=document.createRange();g.selectNodeContents(n);const r=g.getBoundingClientRect(); if(r.width<2||r.height<2)continue;
    let a=r.left,b=r.right,c=r.top,d=r.bottom,defile=false,points=false,qui='';
    for(let p=e;p&&p!==document.body;p=p.parentElement){const s=getComputedStyle(p); const ox=s.overflowX,oy=s.overflowY;
      if(s.position==='fixed'){defile=true;break}
      if(ox==='auto'||ox==='scroll'||oy==='auto'||oy==='scroll'){defile=true;break}
      if(s.textOverflow==='ellipsis'||s.webkitLineClamp!=='none')points=true;
      if(ox!=='visible'||oy!=='visible'){const q=p.getBoundingClientRect(); const avant=(b-a)*(d-c);
        if(ox!=='visible'){a=Math.max(a,q.left);b=Math.min(b,q.right)} if(oy!=='visible'){c=Math.max(c,q.top);d=Math.min(d,q.bottom)}
        if(Math.max(0,b-a)*Math.max(0,d-c)<avant*0.9&&!qui)qui=(p.getAttribute('class')||p.tagName).slice(0,70)} }
    a=Math.max(a,0);b=Math.min(b,innerWidth);
    const part=defile?1:Math.max(0,b-a)*Math.max(0,d-c)/(r.width*r.height);
    E.push([t.slice(0,60),Math.round(part*100),points?1:0,qui,Math.round(ya)]) }
  return JSON.stringify(E)})()`;
const { result: { targetId } } = await brut('Target.createTarget', { url: 'about:blank' }); const { result: { sessionId } } = await brut('Target.attachToTarget', { targetId, flatten: true });
const env = (m, p) => brut(m, p, sessionId); await env('Page.enable'); await env('Runtime.enable'); await env('Emulation.setFocusEmulationEnabled', { enabled: true });
let dit = '';
for (const p of pages) { const R = {};
  for (const L of [ref, ...autres]) {
    await env('Emulation.setDeviceMetricsOverride', { width: +L, height: L < 700 ? 844 : L < 1100 ? 1180 : 900, deviceScaleFactor: 1, mobile: false });
    const fini = new Promise(r => charge = r); await env('Page.navigate', { url: base + p }); await Promise.race([fini, dormir(20000)]); charge = null; await dormir(900);
    if (process.env.INJ) { await env('Runtime.evaluate', { expression: readFileSync(process.env.INJ, 'utf8') }); await dormir(700); }
    const rep = await env('Runtime.evaluate', { expression: SONDE, returnByValue: true, awaitPromise: true });
    if (typeof rep.result?.result?.value !== 'string') { console.log(p, L, JSON.stringify(rep.result?.exceptionDetails || rep).slice(0, 600)); R[L] = []; continue; }
    R[L] = JSON.parse(rep.result?.result?.value || '[]');
  }
  const entiers = {}; for (const [t, part] of R[ref]) entiers[t] = Math.max(entiers[t] ?? 0, part);
  for (const L of autres) { const vu = {}; for (const o of R[L]) { if (!vu[o[0]] || vu[o[0]][1] < o[1]) vu[o[0]] = o; }
    const lignes = Object.values(vu).filter(o => o[1] < 80 && (entiers[o[0]] ?? 0) >= 95).sort((x, y) => x[4] - y[4]).map(o => `     coupé à ${o[1]} % (y ${o[4]}) « ${o[0]} » par ${o[3]}${o[2] ? ' (points de suspension)' : ''}`);
    const abs = Object.keys(entiers).filter(t => entiers[t] >= 95 && !vu[t]);
    dit += `${p}  ${ref} → ${L} : ${R[ref].length} / ${R[L].length} textes, ${lignes.length} coupés, ${abs.length} absents\n` + lignes.join('\n') + (lignes.length ? '\n' : '') + (abs.length ? '     absents : ' + abs.slice(0, 14).join(' · ') + '\n' : '');
  }
  writeFileSync(sortie, dit);
}
proc.kill(); await dormir(300); rmSync(prof, { recursive: true, force: true }); process.exit(0);
