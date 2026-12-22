// Relève le tracé des icônes Lucide (licence ISC) en suites de points, pour contours.py. usage : node traits.js <icones-traits.json>
const { chromium } = require('playwright'); const fs = require('fs');
const base = require('path').join(__dirname, '../kit/node_modules/lucide-react/dist/esm/icons/');
const noms = ['package','receipt-text','shopping-cart','truck','warehouse','clipboard-check','store'];
(async () => {
  const b = await chromium.launch(); const p = await b.newPage(); const out = {};
  for (const n of noms) { const src = fs.readFileSync(base + n + '.mjs', 'utf8'); const m = src.match(/__iconData = (\{[\s\S]*?\n\});/) || src.match(/__iconData = (\{[\s\S]*?\});/); const node = eval('(' + m[1] + ')').node;
    out[n] = await p.evaluate((node) => { const ns = 'http://www.w3.org/2000/svg'; const s = document.createElementNS(ns, 'svg'); document.body.appendChild(s);
      return node.map(([t, a]) => { const e = document.createElementNS(ns, t); for (const k in a) if (k !== 'key') e.setAttribute(k, a[k]); s.appendChild(e);
        const d = t === 'path' ? a.d.replace(/([Mm])/g, '|$1').split('|').filter(Boolean) : [null];
        if (t !== 'path') { const L = e.getTotalLength(), N = Math.max(8, Math.ceil(L * 8)); return [Array.from({ length: N + 1 }, (_, i) => { const q = e.getPointAtLength(L * i / N); return [q.x, q.y]; })]; }
        const L = e.getTotalLength(), N = Math.max(8, Math.ceil(L * 10)); const pts = Array.from({ length: N + 1 }, (_, i) => { const q = e.getPointAtLength(L * i / N); return [q.x, q.y]; });
        const r = [[pts[0]]]; for (let i = 1; i < pts.length; i++) { const u = pts[i - 1], v = pts[i]; if (Math.hypot(u[0] - v[0], u[1] - v[1]) > .3) r.push([v]); else r[r.length - 1].push(v); } return r; }); }, node); }
  fs.writeFileSync(process.argv[2], JSON.stringify(out)); await b.close(); })();
