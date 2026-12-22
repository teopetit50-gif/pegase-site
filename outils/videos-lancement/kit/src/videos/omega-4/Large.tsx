import React from "react";
import { AbsoluteFill, random } from "remotion";
import { E, mix, ms, p, useF } from "../../kit/theme";
import { BLANC, Feu, Mer, ORANGE, projette } from "./Mer";
import { camLarge, LUMIERES, MOTS4, SIGNAUX } from "./monde";
import { Etiquette, Titre } from "./pieces";
import { Tour } from "./Phare";
import { pointCourbe } from "./Client";

const m3 = (a: number[], b: number[], t: number) => a.map((v, i) => mix(v, b[i], t)) as [number, number, number];
/** Les trois premiers plans : une seule mer, une seule caméra. */
export const Large: React.FC = () => {
  const f = useF(), cam = camLarge(f), T = f / 30;
  const nuit = 0.95 * p(f, 120, 190, E.doux) + 0.0;
  const eteint = p(f, 298, 9, E.doux), passage = 342;
  // le faisceau : il vient de la droite, nous éblouit sur le temps, repart
  const ph = { x: 54, y: 15, z: cam.z + 165, a: 3.4580 + (passage - f) * 0.05, i: p(f, 312, 8, E.doux) * (1 - p(f, 366, 10, E.doux)) * 1.0, ouvre: 0.034 };
  const lums = LUMIERES.map((l, k) => {
    const all = p(f, l.n, 7, E.arrivee), bob = 0.05 * Math.sin(T * 1.7 + k * 1.9), scint = 1 + 0.07 * Math.sin(T * 5.1 + k * 2.7) + 0.05 * Math.sin(T * 8.7 + k);
    let i = all * l.i * scint * (1 + 1.6 * Math.exp(-Math.pow((f - l.n - 3) / 4, 2))); i *= 1 - 0.72 * eteint;
    const e = projette(cam, l.x, 0.28, l.z), tOr = passage + 3 + Math.min(16, Math.max(0, l.z - cam.z) * 0.1), or = p(f, tOr, 10, E.doux); i *= 1 + 2.4 * or * (1 - p(f, tOr + 8, 22, E.doux)); i *= 1 - 0.86 * p(f, 366, 24, E.doux);
    return { l, k, i, or, e, y: 0.28 + bob };
  });
  const feux: Feu[] = lums.filter(({ e, i }) => e.z > 0.8 && i > 0.01 && e.x > -260 && e.x < 2180 && e.y < 1330).sort((a, b) => a.e.z - b.e.z).slice(0, 58).map(({ l, i, or, y }) => ({ x: l.x, y, z: l.z, i, c: m3(BLANC, ORANGE, or), r: 0.075 }));
  if (ph.i > 0.01) feux.push({ x: ph.x, y: ph.y, z: ph.z, i: ph.i * 2.6, c: ORANGE, r: 0.42 });
  // la lumière de chaque mot
  MOTS4.forEach((m, k) => { const i = p(f, m.de - 3, 6) * (k === 3 ? 1 - p(f, 210, 5, E.doux) : 1) * (1 - 0.8 * eteint); if (i > 0.01 && projette(cam, m.x, 0.28, m.z).z > 0.8 && f < 330) feux.push({ x: m.x, y: 0.24, z: m.z + 0.3, i: i * 1.25, c: BLANC, r: 0.085 }); });
  // les lumières qui s'alignent en courbe : du champ vers leur place dans l'air
  const D = 30, e0 = cam.F / D;
  for (let i = 0; i < 9; i++) { const c = pointCourbe(i, Math.max(f, 396)), t = p(f, 342 + i * 3.3, 28, E.recul); if (f < 344 || f > 414) break;
    const dep = { x: (random(`g${i}`) - 0.5) * 22, z: cam.z + 26 + 46 * random(`h${i}`) }, cible = { x: cam.x + (c.x - 960) / e0, y: cam.y - (c.y - cam.h) / e0, z: cam.z + D };
    feux.push({ x: mix(dep.x, cible.x, t), y: mix(0.28, cible.y, p(f, 345 + i * 3.3, 25, E.recul)), z: mix(dep.z, cible.z, t), i: (p(f, 344, 10) * 1.3 + 0.5 * t) * (1 - p(f, 402, 10, E.doux)), c: ORANGE, r: mix(0.075, 0.085, t) }); }
  const ronds = [LUMIERES[0], LUMIERES[1], LUMIERES[2], LUMIERES[3], LUMIERES[4]].map((l) => ({ x: l.x, z: l.z, t: (f - l.n - 1) / 30, i: 1.1 })).concat(MOTS4.map((m) => ({ x: m.x, z: m.z, t: (f - m.de) / 30, i: 1.4 })));

  const etiquettes = lums.filter(({ l, e }) => l.sig !== undefined && f > l.o! - 1 && e.z > 3.5 && e.x > -300 && e.x < 2220).sort((a, b) => b.e.z - a.e.z);
  const recouvre = p(f, 268, 28, E.doux);
  // la nuit : chaque étiquette se replie dans sa lumière, de gauche à droite, vers le phare
  const repli = (x: number) => p(f, 297 + 7 * Math.min(1, Math.max(0, x / 1920)), ms(190), E.doux);
  return <AbsoluteFill style={{ background: "#241f1c", overflow: "hidden" }}>
    <Mer t={T + 4} cam={cam} feux={feux} phare={ph.i > 0.002 ? ph : undefined} nuit={nuit} ronds={ronds} />
    {/* la tour du phare, silhouette au loin */}
    {f > 299 ? <Tour cam={cam} x={ph.x} z={ph.z} H={ph.y} o={p(f, 299, 12, E.doux) * (1 - p(f, 366, 18, E.doux)) * (1 - 0.86 * Math.exp(-Math.pow((f - 342) / 6, 2)))} lampe={p(f, 308, 6, E.doux)} /> : null}
    {f < 160 ? <Titre lignes={[["Une entreprise parle"], ["toute la journée."]]} de={[32, 44]} a={132} taille={112} style={{ left: 116, top: 132 }} ombre="0 2px 34px rgba(50,30,16,.22)" /> : null}

    {/* les quatre mots posés sur l'eau, et leur reflet */}
    {MOTS4.map((m, k) => { const q = projette(cam, m.x, 0.72, m.z), bas = projette(cam, m.x, 0, m.z); if (q.z < 2.2 || f < m.de - 2 || f > 236) return null;
      const taille = 1.24 * q.e, fin = k === 3 ? 1 - p(f, 212, 12, E.doux) : 1, op = fin * Math.min(1, (q.z - 2.2) / 4), fl = Math.max(0, (8.5 - q.z) * 1.6) + (1 - fin) * 10;
      const mot = <Titre lignes={[[m.t]]} de={m.de} taille={100} aligne="center" cadence={0.5} course={11} style={{ left: -1000, width: 2000, top: -92 }} />;
      return <React.Fragment key={k}>
        <div style={{ position: "absolute", left: q.x, top: q.y, transform: `scale(${taille / 100})`, transformOrigin: "0 0", opacity: op, filter: fl > 0.4 ? `blur(${fl * 0.7}px)` : undefined, textShadow: "0 0 40px rgba(255,214,160,.28)" }}>{mot}</div>
        <div style={{ position: "absolute", left: bas.x, top: bas.y + (bas.y - q.y) * 0.9, transform: `scale(${taille / 100}, ${(-taille / 100) * 1.05})`, transformOrigin: "0 0", opacity: op * 0.3, filter: `blur(${3 + fl}px)`, maskImage: "linear-gradient(0deg,#000 0%, transparent 95%)" }}>{mot}</div>
      </React.Fragment>; })}

    {etiquettes.map(({ l, k, e }) => { const o = p(f, l.o!, 15, (x) => x) * (1 - repli(e.x)), foule = l.o! > 200, s = foule ? 0.34 + 0.0052 * e.e : 0.32 + 0.0033 * e.e, proche = Math.min(1, Math.max(0, (e.z - 3.5) / 5));
      return <Etiquette key={k} x={e.x} y={e.y} s={Math.min(1.35, s)} o={o} I={SIGNAUX[l.sig!].I} titre={SIGNAUX[l.sig!].t} sous={SIGNAUX[l.sig!].s} tige={l.tige} cote={l.cote} verre={!foule} op={proche * (foule ? 1 : 1 - p(f, 136, 14, E.doux)) * (foule ? Math.min(1, 0.55 + e.e / 120) : 1)} />; })}
    {/* la phrase : une seconde seule avant que le bruit ne passe devant */}
    {f > 218 && f < 312 ? <Titre lignes={[["Personne ne peut"], ["tout entendre."]]} de={[221, 229]} a={299} taille={150} aligne="center" style={{ left: 0, width: 1920, top: 300, opacity: 1 - 0.62 * recouvre, filter: recouvre > 0.03 ? `blur(${recouvre * 7}px)` : undefined }} ombre="0 2px 40px rgba(20,14,10,.35)" /> : null}
    {/* celles qui passent devant la phrase */}
    {f > 260 && f < 312 ? Array.from({ length: 40 }, (_, k) => { const o0 = 263 + 31 * Math.pow((k + 0.5) / 40, 0.8), t = p(f, o0, 14); if (t <= 0) return null; const s = 0.62 + 0.62 * random(`s${k}`), x = 120 + 1680 * ((k * 0.618) % 1), y = 250 + 560 * random(`y${k}`), g = SIGNAUX[(k * 5 + 1) % 16];
      return <Etiquette key={`d${k}`} x={x + (f - o0) * (random(`v${k}`) - 0.5) * 1.2} y={y + 120 - (f - o0) * 0.55} s={s * mix(0.9, 1, t)} o={p(f, o0, 13, (z) => z) * (1 - repli(x))} I={g.I} titre={g.t} sous={g.s} tige={0} verre={s > 0.8} />; }) : null}

    {/* l'arrivée */}
    {f > 330 && f < 412 ? (() => { const t = p(f, 336, 11, E.doux), z = 1 + (f - 336) * 0.0009, chaud = 1 - p(f, 346, 22, E.doux);
      return <div style={{ position: "absolute", left: 0, width: 1920, top: 208, textAlign: "center", transform: `scale(${z})`, filter: t < 1 ? `blur(${(1 - t) * 14}px)` : undefined, maskImage: t < 1 ? `linear-gradient(270deg,#000 ${t * 120 - 20}%, transparent ${t * 120}%)` : undefined }}>
        <span style={{ fontFamily: "'Geist'", fontWeight: 600, fontSize: 218, letterSpacing: "-0.05em", lineHeight: 1.05, color: `rgb(255,${Math.round(mix(255, 226, chaud))},${Math.round(mix(255, 188, chaud))})`, textShadow: `0 0 ${mix(18, 70, chaud)}px rgba(255,150,70,${0.14 + 0.6 * chaud})` }}>{[..."Omega, si."].map((c, i) => { const s = p(f, 393 + i * 0.62, ms(115), E.doux); return <span key={i} style={{ display: "inline-block", whiteSpace: "pre", opacity: s >= 1 ? 0 : 1, clipPath: f > 392 ? "inset(-4% -8% 0 -8%)" : undefined }}><span style={{ display: "inline-block", transform: s > 0 ? `translateY(${-s * 1.1}em)` : undefined, filter: s > 0.04 ? `blur(${s * 6}px)` : undefined }}>{c}</span></span>; })}</span></div>; })() : null}
  </AbsoluteFill>;
};
