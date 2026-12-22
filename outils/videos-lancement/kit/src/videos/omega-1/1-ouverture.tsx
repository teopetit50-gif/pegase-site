import React from "react";
import { AbsoluteFill, Img, random, staticFile } from "remotion";
import { Coffee, Sunrise } from "lucide-react";
import { C, MONO } from "../../kit/theme";
import { alpha, borne, Decor, E, entre, Entre, Feuille, flou, flouV, lin, melange, mesure, mix, Phrase, pr, puis, Reflet, sort, suit, tape, useT, vitesse } from "./commun";

const ROUGE = "#ee453a", ROSE = "#f0958f";
/** L'heure en rouleaux : la nuit défile, 07:51 quand elle se pose, puis minute par minute jusqu'à 07:58. */
const minutes = (t: number) => t < 1.02 ? mix(150, 471.0, pr(t, -0.3, 1.02, (x) => 1 - (1 - x) ** 1.9)) : suit(t, [[1.02, 471], [1.12, 472], [1.22, 473.1], [1.34, 474], [1.5, 475.6], [1.62, 476], [2.14, 476], [2.3, 477], [2.72, 477], [2.88, 478]])[0];
const Horloge: React.FC<{ taille: number; fondu?: number }> = ({ taille }) => {
  const t = useT(), H = taille * 1.2, W = taille * 0.6;
  const cran = (x: number, n: number) => { const e = Math.floor(x + 1e-6), fr = x - e, s = 1 - 1 / n; return e + (fr > s ? ((fr - s) * n) ** 1.6 : 0); };
  const cols: [number, number, (m: number) => number][] = [[10, 0, () => 0], [10, 1, (m) => cran(m / 60, 60)], [6, 3, (m) => cran((m % 60) / 10, 10) + 6 * Math.floor(m / 60)], [10, 4, (m) => m]];
  return (<div style={{ position: "absolute", left: -2.5 * W, top: -H / 2, width: 5 * W, height: H, fontFamily: MONO, fontWeight: 600, fontSize: taille, lineHeight: `${H}px`, color: "#fff" }}>
    {cols.map(([base, c, g], k) => { const y = g(minutes(t)), dv = Math.abs(y - g(minutes(t - 1 / 60))) * 2, chaud = k < 2 ? 0 : borne((dv - 0.07) * (k === 2 ? 2.4 : 4)), n = Array.from({ length: base + 1 }, (_, i) => i % base);
      return (<div key={k} style={{ position: "absolute", left: c * W, top: 0, width: W, height: H, overflow: "hidden", color: melange("#ffffff", ROSE, chaud), maskImage: "linear-gradient(180deg,transparent 1%,#000 15%,#000 86%,transparent 99%)" }}>
        <div style={{ position: "absolute", left: 0, width: W, top: 0, transform: `translateY(${-(y % base) * H}px)`, filter: flouV(Math.min(22, dv * taille * 0.12)), textShadow: taille > 60 ? `0 ${taille * 0.03}px ${taille * 0.09}px rgba(20,60,80,.18)` : undefined }}>{n.map((d, i) => <div key={i} style={{ height: H, textAlign: "center" }}>{d}</div>)}</div></div>); })}
    <div style={{ position: "absolute", left: 2 * W, width: W, textAlign: "center", top: -taille * 0.045 }}>:</div>
  </div>);
};
/** Mention en petites capitales machine ; les lettres défilent avant de se fixer. */
export const Mention: React.FC<{ txt: string; x: number; y: number; de: number; d?: number; droite?: boolean; taille?: number; o?: number; graisse?: number }> = ({ txt, x, y, de, d = 0.35, droite, taille = 22, o = 0.92, graisse = 500 }) => {
  const t = useT(), l = [...txt], w = l.length * taille * 0.8, A = "ABCDEFGHIKLMNOPRSTUVX";
  return (<div style={{ position: "absolute", left: droite ? x - w : x, top: y - taille, height: 2 * taille, lineHeight: `${2 * taille}px`, fontFamily: MONO, fontWeight: graisse, fontSize: taille, color: "#fff", opacity: o, whiteSpace: "pre", textShadow: "0 1px 6px rgba(20,50,65,.25)" }}>
    {l.map((c, i) => { const u = pr(t, de + (i / l.length) * d, de + (i / l.length) * d + 0.16, lin); return <span key={i} style={{ position: "absolute", left: i * taille * 0.8, opacity: u }}>{u < 1 && c !== " " ? A[Math.floor(random(`${txt}${i}${Math.floor(t * 30)}`) * A.length)] : c}</span>; })}</div>);
};
const COURBE = [[222, 926], [420, 911], [610, 895], [720, 878], [825, 852], [1018, 828], [1125, 790], [1318, 743], [1520, 675], [1570, 662]].map(([x, y]) => [(x - 222) / 1348, (y - 662) / 264]);
const Courbe: React.FC<{ x: number; y: number; w: number; h: number; u: number; e: number; point?: number; o?: number }> = ({ x, y, w, h, u, e, point = 1, o = 1 }) => {
  const pts = COURBE.map(([a, b]) => [a * w, b * h]), n = u * (pts.length - 1), k = Math.min(pts.length - 2, Math.floor(n)), fr = n - k, bout = [mix(pts[k][0], pts[k + 1][0], fr), mix(pts[k][1], pts[k + 1][1], fr)];
  return <svg width={w} height={h} style={{ position: "absolute", left: x, top: y, overflow: "visible", opacity: o }}><polyline points={[...pts.slice(0, k + 1), bout].map((q) => q.join(",")).join(" ")} fill="none" stroke={ROUGE} strokeWidth={e} strokeLinejoin="round" strokeLinecap="round" /><circle cx={bout[0]} cy={bout[1]} r={e * 1.18 * point} fill={ROUGE} /></svg>;
};

const AV = "Il est", AP = ". Le travail est fait.", L2 = "Votre équipe n’est pas encore arrivée.", T1 = 47;
export const Ouverture: React.FC = () => {
  const t = useT();
  // le groupe « phrase » à l'échelle 1 : celui de l'instant 2,4 s
  const wa = mesure(AV, STY).w * T1, wb = mesure(AP, STY).w * T1, wp = 346, hp = 83, tot = wa + 16 + wp + 4 + wb, x0 = -tot / 2, xp = x0 + wa + 16, nx = xp + 151;
  const S = suit(t, [[0, 8.7], [0.55, 9.05], [0.82, 9.1], [0.9, 8.6], [1.0, 6.6], [1.1, 4.5], [1.2, 2.9], [1.3, 1.62], [1.4, 1.36], [1.5, 1.257], [1.8, 1.16], [2.4, 1], [2.9, 0.918], [3.02, 0.93], [3.15, 1.0], [3.3, 1.12], [3.5, 1.3]])[0];
  const G = suit(t, [[1.3, 905, 340], [1.5, 905, 334], [2.4, 945, 333], [2.9, 958, 334], [3.02, 958, 338], [3.15, 958, 430], [3.28, 958, 520], [3.42, 958, 540]]);
  const N = suit(t, [[0, 960, 484], [0.8, 960, 480], [0.9, 955, 470], [1.0, 950, 430], [1.1, 935, 385], [1.2, 915, 357]]), k = pr(t, 1.17, 1.34, E.doux), NX = mix(N[0], G[0] + S * nx, k), NY = mix(N[1], G[1], k), gx = NX - S * nx, gy = NY;
  const cc = suit(t, [[0.2, 222, 662, 1348, 264], [0.8, 226, 655, 1360, 266], [0.9, 262, 640, 1260, 250], [1.0, 440, 590, 930, 185], [1.1, 640, 500, 620, 128], [1.2, 800, 420, 430, 90]]), cp = [xp + 226, -10, 98, 21], k2 = pr(t, 1.16, 1.4, E.doux);
  const c = [mix(cc[0], gx + S * cp[0], k2), mix(cc[1], gy + S * cp[1], k2), mix(cc[2], S * cp[2], k2), mix(cc[3], S * cp[3], k2)];
  const vit = Math.abs(vitesse(t, [[0.82, 9.1], [0.9, 8.6], [1.0, 6.6], [1.1, 4.5], [1.2, 2.9], [1.3, 1.62], [1.4, 1.36]])[0]);
  const sy = suit(t, [[1.05, 330], [1.3, 190], [1.4, 150], [1.5, 114], [1.6, 78], [1.7, 51], [1.8, 30], [1.9, 18], [2.0, 12], [2.4, 0], [2.95, -13], [3.05, 40], [3.15, 200], [3.25, 420]])[0];
  const blanc = pr(t, 3.12, 3.56, lin), sortie = 3.16, pil = pr(t, 1.2, 1.45), rose = pr(t, 3.16, 3.32, lin);
  // la pilule finit en barre de saisie
  const q = suit(t, [[3.2, wp, hp], [3.3, wp * 0.6, hp * 0.98], [3.36, 60, hp * 0.9], [3.42, 5, 62]]), part = t > 3.2, fx = suit(t, [[3.2, xp + wp / 2], [3.42, 30]])[0];
  const curseurs = pr(t, 3.32, 3.42, lin);
  return (<AbsoluteFill>
    <Decor nom="matin" dy={sy} zoom={1.0 + 0.012 * (t / 3)} dyCiel={suit(t, [[0, -40], [2.4, 0], [3, 0], [3.4, 90]])[0]} />
    {t < 0.62 ? <><Img src={staticFile("decor/voile-1.webp")} style={{ position: "absolute", width: 1500, left: -330, top: suit(t, [[0, 60], [0.3, -420], [0.62, -1000]])[0], filter: flou(5) }} />
      <Img src={staticFile("decor/voile-2.webp")} style={{ position: "absolute", width: 1150, left: 1230, top: suit(t, [[0, 260], [0.3, -330], [0.62, -1100]])[0], transform: "scaleX(-1)" }} /></> : null}
    {blanc > 0 ? <AbsoluteFill style={{ background: "linear-gradient(180deg,#dfe7e9,#eef2f1)", opacity: Math.min(1, blanc * 1.5) }} /> : null}
    <Feuille o={pr(t, 3.3, 3.52, lin)} />
    <Mention txt="DANS VOTRE ENTREPRISE" x={64} y={1019} d={0.12} de={0.36} o={0.95 * (1 - pr(t, 3.0, 3.14, lin))} />
    <Mention txt="PERSONNE N’EST ENCORE ARRIVÉ" x={1853} y={1019} droite de={1.16} d={0.3} o={0.95 * (1 - pr(t, 3.0, 3.14, lin))} />
    <Entre de={0.06} a={3.4}><Courbe x={c[0]} y={c[1]} w={c[2]} h={c[3]} u={pr(t, 0.06, 0.6, (x) => 1 - (1 - x) ** 2.6)} e={mix(12, 2.6 * S, k2)} o={1 - pr(t, 3.14, 3.24, lin)} /></Entre>
    {/* fil et étiquette au-dessus du fauteuil vide */}
    <Entre de={2.55} a={3.25}>{(() => { const u = pr(t, 2.55, 2.85), f = pr(t, 2.64, 3.0, E.doux), dy = sy + 13, o = 1 - pr(t, 3.1, 3.22, lin); return (<div style={{ position: "absolute", left: 0, top: dy * 0.92, opacity: o }}>
      <svg width="1920" height="1080" style={{ position: "absolute", overflow: "visible" }}><line x1="1112" y1="682" x2="1112" y2={mix(682, 892, f)} stroke="#fff" strokeWidth="2.4" strokeDasharray="2.4 6" opacity=".75" /><circle cx="1112" cy={mix(682, 892, f)} r="4" fill="#fff" /></svg>
      <div style={{ position: "absolute", left: 1112 - 104, top: 634, width: 208, height: 50, borderRadius: 26, border: "1.5px solid rgba(255,255,255,.6)", background: "rgba(255,255,255,.24)", display: "flex", alignItems: "center", justifyContent: "center", gap: 9, color: "#fff", fontFamily: "'Geist'", fontWeight: 600, fontSize: 22, letterSpacing: "-0.03em", transform: `translateY(${(1 - u) * 16}px) scale(${mix(0.7, 1, u)})`, opacity: u, filter: flou((1 - u) * 6), boxShadow: "0 8px 22px rgba(20,60,80,.15)" }}><Coffee size={20} strokeWidth={2.4} />Tout est calme</div></div>); })()}</Entre>
    <div style={{ position: "absolute", left: 0, top: 0, transformOrigin: "0 0", transform: `translate(${gx}px,${gy}px) scale(${S})`, filter: flou(vit > 0.25 ? Math.min(7, vit * 4) / S : 0) }}>
      {pil > 0 && t < 3.6 ? <div style={{ position: "absolute", left: part ? fx - q[0] / 2 : xp + (1 - pil) * 60, top: -(part ? q[1] : hp * mix(0.75, 1, pil)) / 2, width: part ? q[0] : wp * mix(0.8, 1, pil), height: part ? q[1] : hp * mix(0.75, 1, pil), borderRadius: 60, overflow: "hidden", opacity: pil * (1 - curseurs), background: part ? `linear-gradient(180deg,${alpha("#f3c3be", mix(0, 0.5, rose))},${alpha("#ee8a82", mix(0, 0.42, rose))}), rgba(255,255,255,.2)` : "linear-gradient(180deg,rgba(255,255,255,.22),rgba(255,255,255,.13))", boxShadow: "inset 0 0 0 1.4px rgba(255,255,255,.55), 0 10px 26px rgba(20,70,90,.13)" }}><Reflet de={1.5} d={0.42} force={0.62} /></div> : null}
      {t > 1.2 && t < 3.4 ? <>
        <Phrase txt={AV} x={x0} y={0} taille={T1} {...STY} ombre="0 2px 8px rgba(20,60,80,.18)" anim={puis(entre(t, 1.22, { cad: 0.012, d: 0.26, dy: 0.12 }), sort(t, sortie, { cad: 0.006, d: 0.12 }))} />
        <Phrase txt={AP} x={xp + wp + 4} y={0} taille={T1} {...STY} ombre="0 2px 8px rgba(20,60,80,.18)" anim={puis(entre(t, 1.26, { cad: 0.008, d: 0.26, dy: 0.12 }), sort(t, sortie + 0.03, { cad: 0.004, d: 0.12 }))} />
        <Phrase txt={L2} x={0} ancre="c" y={82} taille={T1} {...STY} couleur="rgba(255,255,255,.66)" anim={puis(entre(t, 1.74, { cad: 0.013, d: 0.3, dy: 0.4 }), sort(t, 3.0, { cad: 0.001, d: 0.16, dy: 0.1 }))} />
        <div style={{ position: "absolute", left: xp + 20, top: -21, width: 42, height: 42, borderRadius: 11, background: "#ff2700", display: "grid", placeItems: "center", opacity: pr(t, 1.42, 1.56, lin) * (1 - pr(t, 3.14, 3.22, lin)), transform: `scale(${mix(0.5, 1, pr(t, 1.42, 1.66))})` }}><Sunrise size={27} color="#fff" strokeWidth={2.4} /></div></> : null}
    </div>
    {t < 3.36 ? <div style={{ position: "absolute", left: NX, top: NY, opacity: 1 - pr(t, 3.2, 3.32, lin), filter: flou(vit > 0.25 ? Math.min(5, vit * 3) : 0) }}><Horloge taille={39.5 * S} /></div> : null}
    <Entre de={3.24} a={5.3}><Saisie /></Entre>
  </AbsoluteFill>);
};
const STY = { graisse: 550, chasse: -0.05 };

/** « Et vous, vous saisissez encore { à la main… } » : curseur rouge, quatre points de cadrage qui suivent le texte. */
const D1 = "Et vous, vous saisissez encore", D2 = "à la main…";
const L1 = [[3.2, 0], [3.28, 2], [3.5, 8], [3.62, 9], [4.34, 30]], L2K = [[4.42, 0], [4.78, 10]];
const pas = (t: number, k: number[][]) => { if (t <= k[0][0]) return k[0][1]; for (let n = 1; n < k.length; n++) if (t < k[n][0]) return mix(k[n - 1][1], k[n][1], (t - k[n - 1][0]) / (k[n][0] - k[n - 1][0])); return k[k.length - 1][1]; };
const Saisie: React.FC = () => {
  const t = useT(), T = 70, m1 = mesure(D1, STY2), m2 = mesure(D2, STY2), n1 = pas(t, L1), n2 = pas(t, L2K);
  const pos = (m: { x: number[]; w: number }, n: number) => { const i = Math.min(m.x.length, Math.floor(n)), a = i >= m.x.length ? m.w : m.x[i], b = i + 1 >= m.x.length ? m.w : m.x[i + 1]; return mix(a, b, n - Math.floor(n)) * T; };
  const w1 = pos(m1, n1), acc = 34, br = pr(t, 4.38, 4.62), g = 17, tot = w1 + br * (g + acc + g + pos(m2, n2) + g + acc), z = suit(t, [[3.3, 1.03], [3.6, 1.0], [4.2, 0.94], [5.0, 0.86]])[0], x0 = -tot / 2;
  const s = pr(t, 4.9, 5.04, E.sortie), curseurX = t < 4.4 ? x0 + w1 + 5 : x0 + w1 + g + acc + g + pos(m2, n2) + 4, xa = x0 + w1 + g, xb = xa + acc + g, ligne = Math.floor(t * 30) / 30, pc = suit(t, [[3.3, 290], [3.42, 250], [3.56, curseurX]]);
  const an = (de: (i: number) => number) => (i: number) => { const a = de(i); return { o: t < a ? 0 : 1, c: melange("#ee3d33", C.encre, pr(t, a + 0.05, a + 0.24, lin)), flou: t < a + 0.04 ? 0.05 : 0 }; };
  const quand = (k: number[][], i: number) => { for (let n = 1; n < k.length; n++) if (i + 1 <= k[n][1]) return mix(k[n - 1][0], k[n][0], (i + 1 - k[n - 1][1]) / (k[n][1] - k[n - 1][1])); return 99; };
  const bord = 74, hy = mix(186, 196, pr(t, 3.6, 4.7, lin));
  const noir = (i: number) => (i < 7 ? 1 : 0);
  return (<div style={{ position: "absolute", left: suit(t, [[3.24, 700], [3.4, 745], [4.1, 880], [4.7, 905]])[0], top: 540, transform: `scale(${z})` }}>
    {[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b], i) => { const u = pr(t, 3.46 + i * 0.045, 3.6 + i * 0.045) * (1 - pr(t, 4.9 + i * 0.02, 5.0 + i * 0.02, lin)); return <div key={i} style={{ position: "absolute", left: a * (Math.max(tot, 280) / 2 + bord) - 8, top: b * hy - 8, width: 15, height: 15, borderRadius: 9, background: "#111", transform: `scale(${u})` }} />; })}
    <div style={{ position: "absolute", left: 0, top: 0, clipPath: s > 0 ? "inset(-46px -2000px -60px -2000px)" : undefined }}><div style={{ transform: `translateY(${-s * 96}px)`, filter: flouV(s * 9) }}>
      <Phrase txt={D1} x={x0} y={0} taille={T} couleur={C.encre} {...STY2} anim={(i) => (noir(i) ? { o: pr(t, 3.24 + i * 0.018, 3.36 + i * 0.018), y: (1 - pr(t, 3.24 + i * 0.018, 3.42 + i * 0.018)) * 0.5, flou: (1 - pr(t, 3.24 + i * 0.018, 3.4 + i * 0.018)) * 0.12 } : an((k) => quand(L1, k))(i))} />
      <Phrase txt={D2} x={xb} y={0} taille={T} couleur={C.encre} {...STY2} anim={an((k) => quand(L2K, k))} />
      {[["{", xa], ["}", xa + acc + g + pos(m2, n2) + g + 4]].map(([c, x]) => <div key={c as string} style={{ position: "absolute", left: x as number, top: -T * 0.76, width: acc, height: T * 1.4, lineHeight: `${T * 1.4}px`, textAlign: "center", fontFamily: "'Geist'", fontWeight: 400, fontSize: T, color: "#b3b1ac", opacity: br, transform: `translateY(${(1 - br) * 12}px)`, filter: flou((1 - br) * 5) }}>{c}</div>)}
    </div></div>
    {ligne < 4.93 ? <div style={{ position: "absolute", left: (t < 3.54 ? pc[0] : curseurX) - 2, top: -31, width: 4.5, height: 62, borderRadius: 3, background: ROUGE, opacity: pr(t, 3.34, 3.42, lin) }} /> : null}
  </div>);
};
const STY2 = { graisse: 550, chasse: -0.05 };
