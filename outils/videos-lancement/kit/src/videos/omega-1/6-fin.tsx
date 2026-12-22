import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { alpha, Anim, Decor, E, entre, Entre, flou, lin, mesure, mix, Phrase, Pointeur, pr, Reflet, suit, tape, useT } from "./commun";

/* Plans 20 à 22 : le paysage calme, l'invitation, la signature. */
const ST = { graisse: 550, chasse: -0.05 }, T = 45, OMBRE = "0 2px 8px rgba(20,60,80,.18)", VOILE = "rgba(255,255,255,.62)";
const mots = (t: number, txt: string, debuts: number[], d = 0.3): Anim => { const l = [...txt]; return (i) => { const m = l.slice(0, i).filter((c) => c === " ").length, u = pr(t, debuts[m], debuts[m] + d), v = pr(t, debuts[m], debuts[m] + d * 0.7, lin); return { o: v, y: (1 - u) * 0.18, flou: (1 - u) * 0.15 }; }; };
/** La tuile qui s'envole : le symbole tourne pendant le trajet. */
const TuileVol: React.FC<{ x: number; y: number; c: number; tour: number; ombre?: number; ecrase?: number }> = ({ x, y, c, tour, ombre = 1, ecrase = 1 }) => (<div style={{ position: "absolute", left: x - c / 2, top: y - (c * ecrase) / 2, width: c, height: c * ecrase, borderRadius: c * 0.225, background: "linear-gradient(180deg,#ff4d2b 0%,#ff2700 34%,#ff2700 100%)", overflow: "hidden", boxShadow: `0 ${c * 0.1 * ombre}px ${c * 0.24 * ombre}px rgba(12,42,58,.28), 0 ${c * 0.02}px ${c * 0.06}px rgba(12,42,58,.18)` }}><Img src={staticFile("logo/omega-blanc.png")} style={{ position: "absolute", left: "17%", top: "17%", width: "66%", height: "66%", transform: `rotate(${tour}deg)` }} />{x > 900 ? <Reflet de={39.42} d={0.55} force={0.42} /> : null}</div>);

const L1 = "Votre entreprise tourne.", L2 = "Vous, vous avancez.", M1 = "Parlons de votre entreprise.", M2 = "Une heure, offerte.", COMMUN = "otre entreprise";
/** Position et largeur du bouton, demi-largeur par demi-largeur. */
const LARG = [[37.1, 640, 860], [37.15, 622, 906], [37.2, 614, 952], [37.3, 596, 1100], [37.4, 586, 1206], [37.5, 582, 1282], [37.6, 580, 1322], [37.7, 580, 1338], [37.8, 580, 1340]];
const Invitation: React.FC = () => { const t = useT(), k = suit(t, [[35.05, 0.995], [35.8, 1.012], [36.6, 1.065], [37.2, 1.07], [37.8, 1.09], [38.3, 1.12], [38.7, 1.17]])[0];
  const chute = suit(t, [[38.28, 0], [38.32, 3], [38.4, 24], [38.5, 124], [38.6, 380], [38.7, 790], [38.8, 1300]])[0], fl = suit(t, [[38.36, 0], [38.5, 2.2], [38.6, 4.5], [38.7, 5]])[0], y1 = suit(t, [[36.75, 324], [36.8, 318], [36.9, 306], [37.0, 294], [37.2, 296]])[0], y2 = y1 + suit(t, [[36.8, 51], [37.1, 55]])[0];
  const m = mesure(L1, ST), n = mesure(M1, ST), xa = 960 - (m.w * T) / 2, xb = 960 - (n.w * T) / 2, u = pr(t, 36.84, 37.18, E.doux), iV = 0, iN = [...M1].indexOf("v"), glisse = mix(xa + m.x[iV] * T, xb + n.x[iN] * T, u);
  const change = t > 36.76, blanchit: Anim = (i, nb, x) => ({ ...mots(t, L2, [35.34, 35.46, 35.56], 0.28)(i, nb, x), c: `rgba(255,255,255,${mix(0.62, 1, pr(t, 35.98 + x * 0.34, 36.12 + x * 0.34, lin))})` });
  const chuteL: Anim = (i) => { const v = pr(t, 36.76 + i * 0.012, 36.9 + i * 0.012, E.sortie); return { o: 1 - v, y: v * 0.55, flou: v * 0.08 }; };
  const [g, d] = suit(t, LARG), gg = g - (t > 37.8 ? 12 * pr(t, 37.8, 38.3, lin) : 0), dd = d + (t > 37.8 ? 12 * pr(t, 37.8, 38.3, lin) : 0), nait = pr(t, 37.08, 37.26), hb = suit(t, [[37.1, 80], [37.2, 94], [37.3, 114], [37.4, 126], [37.6, 134], [37.8, 138], [38.3, 146]])[0], yb = 498, clair = pr(t, 37.78, 38.06, lin), dit = "Réserver un appel", dit2 = "C’est réservé.", appui = pr(t, 37.7, 37.78, lin) * (1 - pr(t, 37.78, 38.0));
  const wd = mesure(dit, { graisse: 550, chasse: -0.045 }).w * 43, xt = 752, xs = xt + wd + 24, change2 = 37.86;
  const lettres: Anim = (i) => { const v = pr(t, 37.32 + i * 0.013, 37.56 + i * 0.013), s = pr(t, change2 + i * 0.007, change2 + 0.1 + i * 0.007, E.sortie); return { o: v * (1 - s), x: (1 - v) * 0.12, y: (1 - v) * 0.12 - s * 0.5, flou: (1 - v) * 0.12 + s * 0.1 }; };
  const P = (y: number) => y;
  return (<div style={{ position: "absolute", inset: 0, transform: `translateY(${chute}px)`, filter: flou(fl), opacity: 1 - pr(t, 38.66, 38.8, lin) * 0.4 }}>
    <div style={{ position: "absolute", inset: 0, transform: `scale(${k})`, transformOrigin: "960px 620px" }}>
      {!change ? <><Phrase txt={L1} x={960} ancre="c" y={y1} taille={T} {...ST} ombre={OMBRE} anim={mots(t, L1, [35.03, 35.12, 35.22], 0.28)} /><Phrase txt={L2} x={960} ancre="c" y={y2} taille={T} {...ST} ombre={OMBRE} anim={blanchit} /></> : <>
        {t < 37.2 ? <><Phrase txt={L1} x={xa} y={y1} taille={T} {...ST} ombre={OMBRE} anim={(i) => { if (i < 16) return { o: 0 }; const v = pr(t, 36.76, 36.86, E.sortie); return { o: 1 - v, x: v * 0.2, flou: v * 0.12 }; }} /><Phrase txt={L2} x={960} ancre="c" y={y2} taille={T} {...ST} ombre={OMBRE} anim={chuteL} /></> : null}
        <Phrase txt={COMMUN} x={glisse + (mesure("Votre", ST).x[1]) * T} y={y1} taille={T} {...ST} ombre={OMBRE} />
        <div style={{ position: "absolute", left: glisse - 6, top: y1 - T * 0.62, width: T, height: T * 1.24, overflow: "hidden" }}><Phrase txt="V" x={6} y={T * 0.62 - pr(t, 36.84, 36.98) * T * 1.24} taille={T} {...ST} ombre={OMBRE} /><Phrase txt="v" x={6} y={T * 0.62 + (1 - pr(t, 36.84, 36.98)) * T * 1.24} taille={T} {...ST} ombre={OMBRE} /></div>
        <Phrase txt="." x={xb + n.x[M1.length - 1] * T} y={y1} taille={T} {...ST} ombre={OMBRE} anim={() => ({ o: pr(t, 37.0, 37.12, lin) })} />
        <Phrase txt="Parlons de" x={xb + (glisse - (xb + n.x[iN] * T)) * 0.7} y={y1} taille={T} {...ST} ombre={OMBRE} anim={(i) => { const v = pr(t, 36.86 + i * 0.012, 37.1 + i * 0.012); return { o: v, y: (1 - v) * 0.5, flou: (1 - v) * 0.09 }; }} />
        <Phrase txt={M2} x={960} ancre="c" y={y2} taille={T} {...ST} couleur={VOILE} ombre={OMBRE} anim={entre(t, 36.92, { cad: 0.01, d: 0.26, dy: -0.4, fl: 0.09 })} /></>}
      {nait > 0 ? <div style={{ position: "absolute", left: gg, top: yb - hb / 2, width: dd - gg, height: hb, borderRadius: hb / 2, opacity: Math.min(1, nait * 1.5), transform: `scale(${mix(0.8, 1, nait) * (1 - 0.018 * appui)})`, filter: flou((1 - nait) * 7), background: "linear-gradient(180deg,rgba(150,205,220,.26),rgba(150,205,220,.17))", boxShadow: "inset 0 0 0 1.5px rgba(255,255,255,.46), 0 18px 34px rgba(14,56,76,.17), 0 3px 9px rgba(14,56,76,.09)", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, background: "rgba(255,255,255,.27)", maskImage: `linear-gradient(90deg,#000 ${mix(-14, 100, clair)}%,transparent ${mix(0, 114, clair)}%)` }} /></div> : null}
      {t > 37.1 && t < 38.07 ? (() => { const v = pr(t, 37.12, 37.34); return <div style={{ opacity: Math.min(1, v * 1.4), filter: flou((1 - v) * 4) }}><TuileVol x={694} y={P(498)} c={64 * mix(0.7, 1, v)} tour={mix(-120, 0, pr(t, 37.12, 37.6))} ombre={0.6} /></div>; })() : null}
      {t > 38.02 ? (() => { const v = pr(t, 38.02, 38.18), c = pr(t, 38.08, 38.26, E.doux); return <div style={{ position: "absolute", left: 694 - 33, top: yb - 33, width: 66, height: 66, borderRadius: 40, background: "#fff", boxShadow: "0 6px 16px rgba(14,56,76,.2)", transform: `scale(${v})`, opacity: v }}><svg viewBox="0 0 66 66" width="66" height="66"><path d="M22 34 L30 41.500 L45 26" fill="none" stroke="#e8202f" strokeWidth="4.6" strokeLinecap="round" strokeLinejoin="round" pathLength="1" strokeDasharray="1" strokeDashoffset={1 - c} /></svg></div>; })() : null}
      <Phrase txt={dit} x={xt} y={yb - 3} taille={43} graisse={550} chasse={-0.045} ombre={OMBRE} anim={lettres} />
      <Phrase txt={dit2} x={xt} y={yb - 3} taille={43} graisse={550} chasse={-0.045} ombre={OMBRE} anim={(i) => { const v = pr(t, change2 + 0.06 + i * 0.012, change2 + 0.26 + i * 0.012); return { o: v, y: (1 - v) * 0.45, flou: (1 - v) * 0.1 }; }} />
      <div style={{ position: "absolute", left: xs, top: yb - 22, width: 1.6, height: 44, background: "rgba(255,255,255,.42)", opacity: pr(t, 37.52, 37.62, lin) * (1 - pr(t, 37.82, 37.92, lin)) }} />
      <Phrase txt="Offert" x={xs + 26} y={yb} taille={41} graisse={550} chasse={-0.045} couleur="rgba(255,255,255,.72)" anim={() => { const v = pr(t, 37.54, 37.76), s = pr(t, 37.82, 37.96, E.sortie); return { o: v * (1 - s), y: (1 - v) * 0.2 - s * 0.35, flou: (1 - v) * 0.1 + s * 0.12 }; }} />
      <Phrase txt="omegaai.fr" x={960} ancre="c" y={638} taille={29} graisse={550} chasse={-0.035} ombre={OMBRE} anim={() => { const v = pr(t, 37.44, 37.66); return { o: v * 0.94, y: (1 - v) * 0.35, flou: (1 - v) * 0.16 }; }} />
    </div>
    <Entre de={37.36} a={38.8}><Pointeur taille={53} clics={[]} cles={[[37.36, 1290, 1100], [37.4, 1220, 976], [37.5, 984, 664], [37.6, 944, 536], [37.7, 936, 516], [37.8, 936, 518], [37.9, 946, 524], [38.0, 970, 546], [38.1, 1010, 576], [38.2, 1062, 604], [38.3, 1116, 622], [38.4, 1170, 632], [38.5, 1210, 638], [38.8, 1260, 646]]} />
      {[0, 0.06].map((r) => { const v = pr(t, 37.76 + r, 38.2 + r), o = 1 - pr(t, 37.96, 38.2, lin); return v > 0 && o > 0 ? <div key={r} style={{ position: "absolute", left: 936 - 64, top: 518 - 64, width: 128, height: 128, borderRadius: 99, border: "1.8px solid rgba(255,255,255,.75)", boxSizing: "border-box", transform: `scale(${mix(0.3, 1.02 - r * 2, v)})`, opacity: o * (r ? 0.5 : 1) }} /> : null; })}</Entre>
  </div>); };

const VOL = [[38.04, 688, 494, 68], [38.1, 650, 426, 84], [38.2, 516, 399, 105], [38.3, 500, 376, 135], [38.4, 512, 350, 162], [38.5, 534, 330, 186], [38.6, 576, 330, 213], [38.7, 699, 360, 231], [38.8, 834, 393, 246], [38.9, 894, 408, 261], [39.0, 930, 417, 270], [39.2, 960, 417, 285], [39.5, 960, 419, 291], [40.2, 960, 419, 287]];
const Signature: React.FC = () => { const t = useT(), [x, y, c] = suit(t, VOL), v = pr(t, 38.98, 39.3), e = c * mix(1.18, 1.44, v), adr = "omegaai.fr", w = mesure(adr, { graisse: 600, chasse: -0.045 }), T2 = 50, x0 = 960 - (w.w * T2) / 2, n = Math.min(adr.length, Math.max(0, Math.floor((t - 39.4) / 0.045) + 1)), xc = x0 + (n === 0 ? 0 : n >= adr.length ? w.w : (w.x[n] ?? w.w)) * T2 + 4;
  const tour = suit(t, [[38.04, 0], [38.2, -26], [38.6, -170], [38.9, -315], [39.2, -360], [40.2, -360]])[0], ec = suit(t, [[38.04, 1], [38.12, 1.02], [38.28, 1.08], [38.45, 1.07], [38.65, 1.0], [39, 1]])[0];
  return (<>
    {v > 0 ? <div style={{ position: "absolute", left: x - e / 2, top: y - e / 2, width: e, height: e, borderRadius: e * 0.262, opacity: Math.min(1, v * 1.5), background: "linear-gradient(180deg,rgba(236,240,232,.52),rgba(190,214,224,.42) 60%,rgba(176,206,220,.44))", boxShadow: "inset 0 0 0 1.6px rgba(255,255,255,.55), inset 0 0 30px rgba(255,255,255,.14), 0 34px 70px rgba(16,52,72,.24), 0 6px 18px rgba(16,52,72,.12)", overflow: "hidden" }}><Reflet de={39.42} d={0.55} force={0.3} /></div> : null}
    <TuileVol x={x} y={y} c={c} tour={tour} ecrase={ec} />
    <Phrase txt={adr} x={x0} y={702} taille={T2} graisse={600} chasse={-0.045} ombre="0 2px 10px rgba(20,60,80,.22)" anim={(i, k, q) => { const a = tape(t, 39.42, 0.045, "#ffffff", "#ffffff")(i, k, q), z = pr(t, 39.42 + i * 0.045, 39.56 + i * 0.045); return { o: a.o ? z : 0, y: (1 - z) * 0.1, flou: (1 - z) * 0.1 }; }} />
    {t > 39.34 ? <div style={{ position: "absolute", left: xc, top: 702 - 27, width: 2.6, height: 54, background: "#f0384a", opacity: pr(t, 39.34, 39.4, lin) * (1 - pr(t, 39.94, 40.02, lin)) }} /> : null}
  </>); };

export const Fin: React.FC = () => { const t = useT(), arrive = pr(t, 34.93, 35.19, lin), z = suit(t, [[34.9, 0.985], [35.8, 1], [38.2, 1.095], [38.6, 1.11]])[0], haut = suit(t, [[34.9, 838], [35.7, 846], [35.8, 849], [36.0, 857], [36.2, 862], [36.6, 870], [37.0, 880], [37.6, 892], [38.0, 902], [38.2, 912], [38.3, 936], [38.4, 1002], [38.5, 1130], [38.6, 1400], [38.7, 1800]])[0], f = suit(t, [[35.36, 2], [35.46, 1.35], [35.54, 0.9], [35.62, 0.36], [35.72, 0]])[0];
  const n1 = suit(t, [[38.5, -1500], [38.6, -1300], [38.7, -930], [38.8, -470], [38.9, -190], [39.0, -106], [39.1, -48], [39.2, -10], [39.3, 22], [39.4, 46], [39.5, 60], [39.7, 74], [40.2, 84]])[0], n2 = suit(t, [[38.5, -1250], [38.6, -1010], [38.7, -560], [38.8, -60], [38.9, 260], [39.0, 545], [39.1, 780], [39.2, 960], [39.3, 1090]])[0];
  const brume = suit(t, [[38.5, 8], [38.8, 6], [39.0, 2.4], [39.2, 0]])[0];
  return (<AbsoluteFill>
    <AbsoluteFill style={{ opacity: arrive }}><Decor nom="matin" flou={f} zoom={z} dx={mix(0, -64, pr(t, 35.8, 38.2, lin))} dy={haut - (540 + 316 * z)} dyCiel={suit(t, [[35, 0], [38.3, 6], [38.6, 60], [39, 92]])[0]} /></AbsoluteFill>
    {t > 38.5 ? <>{n2 < 1090 ? <Img src={staticFile("decor/film-nues.webp")} style={{ position: "absolute", left: 0, top: n2, width: 1920, height: 1080, transform: "scaleX(-1)", opacity: 0.86, filter: flou(brume + 1.5) }} /> : null}<Img src={staticFile("decor/film-nues.webp")} style={{ position: "absolute", left: 0, top: n1, width: 1920, height: 1080, filter: flou(brume) }} /></> : null}
    <Entre de={35} a={38.85}><Invitation /></Entre>
    <Entre de={38.04} a={41}><Signature /></Entre>
  </AbsoluteFill>); };
export { alpha };
