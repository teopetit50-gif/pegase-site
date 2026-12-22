import React from "react";
import { AbsoluteFill } from "remotion";
import { AppWindow } from "lucide-react";
import { C } from "../../kit/theme";
import { borne, Decor, E, entre, Entre, Feuille, flou, flouH, flouV, lin, melange, mesure, mix, ombrePapier, Phrase, pr, puis, sort, suit, tape, useT, vitesse } from "./commun";
import { FH, FW, IconeCherche, LOGICIELS } from "./fenetres";
import { Mention } from "./1-ouverture";

const ROUGE = "#ee453a", STY = { graisse: 600, chasse: -0.05 };
/* Où se posent les fenêtres à 6,2 s : centre, largeur, flou, opacité, ordre. La première est celle qui deviendra la barre de saisie. */
const POSES: [number, number, number, number, number, number][] = [[429, 213, 450, 0, 1, 5], [963, 150, 340, 4, 0.75, 2], [1602, 270, 447, 0.6, 1, 4], [1641, 651, 390, 0, 1, 5], [1191, 855, 399, 0, 1, 5], [600, 831, 420, 0, 1, 5], [255, 543, 372, 1.8, 0.95, 4], [120, 861, 291, 4, 0.5, 2], [1656, 942, 261, 4, 0.55, 2], [1230, 420, 240, 6, 0.3, 1]];
const KY = 0.62;
/** Le tour complet part très vite puis s'éteint : angle restant (degrés) et éloignement, relevés sur la référence. */
const TOUR = [[4.98, 146, 1.75], [5.1, 127, 1.5], [5.2, 112.5, 1.33], [5.3, 97, 1.27], [5.4, 80, 1.13], [5.5, 62, 1.02], [5.6, 44.5, 0.98], [5.7, 31, 0.96], [5.8, 20.4, 0.97], [6.0, 7, 0.99], [6.2, 0, 1], [6.5, -7.6, 1.01], [6.75, -12, 0.95], [7.1, -18, 0.6]];
const orbite = (t: number, x: number, y: number) => { const [d, k] = suit(t, TOUR), dx = x - 960, dy = (y - 540) / KY, r = Math.hypot(dx, dy) * k, a = Math.atan2(dy, dx) + (d * Math.PI) / 180; return [960 + Math.cos(a) * r, 540 + Math.sin(a) * r * KY]; };
const DEBUT = orbite(6.5, 429, 213);
/** De la fenêtre à la barre, puis de la barre à la pilule : centre x, centre y, largeur, hauteur, rayon. */
const BARRE = [[6.5, DEBUT[0], DEBUT[1], 450, 282, 14], [6.6, 446, 366, 500, 268, 18], [6.7, 612, 495, 552, 255, 26], [6.8, 800, 541, 690, 228, 60], [6.9, 912, 544, 846, 210, 100], [7.0, 930, 543, 912, 199, 99], [7.1, 936, 541, 1080, 198, 99], [7.2, 945, 540, 1332, 198, 99], [7.3, 957, 540, 1690, 198, 99], [7.42, 960, 540, 1752, 198, 99], [8.52, 960, 540, 1796, 203, 102], [8.6, 957, 540, 1731, 195, 98], [8.7, 952, 540, 1470, 164, 82], [8.8, 947, 540, 1068, 122, 61], [8.9, 946, 540, 440, 52, 26], [9.0, 946, 541, 322, 76, 38], [9.12, 946, 541, 316, 84, 42], [9.4, 946, 540, 318, 90, 45], [10.0, 946, 540, 330, 94, 47]];
const Q = "où en est vraiment mon entreprise ?", TQ = 85;

export const Recherche: React.FC = () => {
  const t = useT(), g = suit(t, BARRE), vb = vitesse(t, BARRE), e = g[3] / 198, eclat = suit(t, [[7.02, 0], [7.1, 0.9], [7.2, 0.6], [7.3, 0.2], [7.42, 0.04], [7.5, 0]])[0], paysage = pr(t, 7.02, 7.17, lin) * (1 - pr(t, 8.72, 9.02, lin));
  const conv = suit(t, [[6.6, 0], [6.7, 0.07], [6.8, 0.28], [6.9, 0.66], [7.0, 0.9], [7.1, 1]])[0], v = Math.abs(suit(t + 1 / 60, TOUR)[0] - suit(t - 1 / 60, TOUR)[0]);
  const tq = pr(t, 8.9, 8.97, lin), contenu = pr(t, 6.62, 6.82, lin), x0 = g[0] - g[2] / 2 + 162 * e, mq = mesure(Q, STY);
  // saisie : les premiers mots arrivent en vague avec la barre, la suite se tape
  const deb = 18, frappe = (i: number) => (i < deb ? 6.75 + i * 0.013 : 7.33 + (i - deb) * 0.052), nb = Array.from({ length: Q.length }, (_, i) => i).filter((i) => t >= frappe(i)).length;
  const xc = x0 + (nb >= Q.length ? mq.w : mq.x[nb]) * TQ * e + 7 * e, clig = t < 8.36 || (t > 8.52 && t < 8.76);
  return (<AbsoluteFill>
    {paysage > 0 ? <AbsoluteFill style={{ opacity: paysage }}><Decor nom="matin" flou={2} dy={suit(t, [[7.1, 26], [8.6, 8], [9.1, -4]])[0]} zoom={1 + 0.02 * (t - 7)} /><AbsoluteFill style={{ background: "linear-gradient(180deg,rgba(190,215,224,.10),rgba(196,216,222,.26))" }} /><AbsoluteFill style={{ background: `linear-gradient(180deg,${melange("#e2edf4", "#bcdfee", pr(t, 7.1, 7.2, lin))},${melange("#f1f6f7", "#cfeaf0", pr(t, 7.1, 7.2, lin))})`, opacity: eclat }} /></AbsoluteFill> : null}
    {/* les fenêtres */}
    {t < 7.2 ? POSES.map((q, i) => { const [x, y, w, fl, o, z] = q, F = LOGICIELS[i]; if (i === 0 && t > 6.5) return null;
      const [px, py] = orbite(t, x, y), k = w / FW, cx = mix(px, 960, conv * 0.66), cy = mix(py, 540, conv * 0.66), a = pr(t, 5.04, 5.27, lin) * (1 - pr(t, 6.88, 7.05, lin));
      return a > 0 && cx > -w && cx < 1920 + w && cy > -w && cy < 1080 + w ? <div key={i} style={{ position: "absolute", left: cx - w / 2, top: cy - (w * FH) / FW / 2, width: w, height: (w * FH) / FW, zIndex: z, opacity: o * a, filter: flou(fl + conv * conv * 7 + Math.min(6, v * 0.42)), boxShadow: `0 ${10 * k * 2}px ${40 * k * 2}px rgba(60,54,44,.14), 0 1px 4px rgba(60,54,44,.08)`, borderRadius: 14 * k }}><div style={{ transform: `scale(${k})`, transformOrigin: "0 0", width: FW, height: FH }}><F /></div></div> : null; }) : null}
    {/* titre */}
    <Entre de={5.02} a={7.05}><div style={{ position: "absolute", inset: 0, zIndex: 6 }}><Phrase txt="Dix logiciels plus tard…" x={960} ancre="c" y={542} taille={90} couleur={C.encre} {...STY} anim={puis(entre(t, 5.04, { cad: 0.013, d: 0.32, dy: 0.55, fl: 0.12 }), sort(t, 6.55, { cad: 0.005, d: 0.11, dy: 0.06, fl: 0.12 }))} /></div></Entre>
    {/* la barre */}
    <Entre de={6.5} a={9.0}><div style={{ position: "absolute", zIndex: 7, left: g[0] - g[2] / 2, top: g[1] - g[3] / 2, width: g[2], height: g[3], borderRadius: Math.min(g[4], g[3] / 2), background: `rgba(${melange("#ffffff", "#f3f7f8", paysage).slice(4, -1)},${mix(1, 0.87, pr(t, 7.2, 7.42, lin) * paysage)})`, boxShadow: paysage > 0.4 ? "0 26px 60px rgba(20,50,65,.17), 0 4px 14px rgba(20,50,65,.10)" : ombrePapier, overflow: "hidden", filter: flouH(Math.min(9, Math.abs(vb[2]) * 0.012)) }}>
      {contenu < 1 ? <div style={{ position: "absolute", left: 0, top: 0, width: FW, height: FH, transform: `scale(${g[2] / FW})`, transformOrigin: "0 0", opacity: 1 - contenu, filter: flou(contenu * 8) }}>{React.createElement(LOGICIELS[0])}</div> : null}
    </div></Entre>
    <Entre de={6.72} a={9.0}><div style={{ position: "absolute", inset: 0, zIndex: 8, opacity: 1 - tq }}>
      <div style={{ position: "absolute", left: g[0] - g[2] / 2 + 74 * e, top: 540 - 31 * e, width: 62 * e, height: 62 * e, borderRadius: 17 * e, background: "#ee3d33", display: "grid", placeItems: "center", opacity: pr(t, 6.94, 7.08), transform: `scale(${mix(0.4, 1, pr(t, 6.94, 7.2))})` }}><IconeCherche size={37 * e} color="#fff" strokeWidth={3} /></div>
      <Phrase txt={Q} x={x0} y={541} taille={TQ * e} couleur={C.encre} {...STY} anim={(i, n, x) => (i < deb ? entre(t, 6.75, { cad: 0.013, d: 0.26, dy: 0.4, fl: 0.13 })(i, n, x) : tape(t - frappe(i), 0, 0, "#ee3d33", C.encre, 0.24)(0, n, x))} />
      {t < 7.02 ? [-1, 0, 1].map((k) => { const u = pr(t, 6.76, 6.93), r = pr(t, 6.9, 7.0, lin); return <div key={k} style={{ position: "absolute", left: mix(g[0] + g[2] / 2 - 54, xc, 0) + k * (1 - u) * 26, top: 540 + k * mix(26, 24, r) - 13, width: 10, height: 24 + r * 6, borderRadius: 6, background: "#c9322a", opacity: u * (1 - pr(t, 6.93, 6.98, lin)) }} />; }) : null}
      <div style={{ position: "absolute", left: mix(g[0] + g[2] / 2 - 54, xc, pr(t, 6.98, 7.16)), top: 540 - 46 * e, width: 5.5 * e, height: 92 * e, borderRadius: 3, background: ROUGE, opacity: (clig ? 1 : 0) * pr(t, 6.95, 7.0, lin) }} />
    </div></Entre>
    <Entre de={7.3} a={8.9}><div style={{ position: "absolute", inset: 0, opacity: 1 - pr(t, 8.69, 8.78, lin), transform: t > 8.5 ? `translate(${g[0] - g[2] / 2 + 151 * e}px,${g[1] - g[3] / 2 - 46 * e}px) scale(${e}) translate(-210px,-393px)` : undefined, transformOrigin: "0 0" }}><Numero /></div></Entre>
    <Entre de={8.92} a={11.3}><Carrousel g={g} /></Entre>
  </AbsoluteFill>);
};
const Numero: React.FC = () => { const t = useT(), u = pr(t, 7.72, 7.98, E.recul), T = 28, w = T * 0.8, txt = "22 H 47 · FICHIER N° ", y = 396 - pr(t, 7.4, 8.6, lin) * 3;
  return (<><Mention txt={txt} x={210} y={y} de={7.31} d={0.24} taille={T} graisse={600} o={0.96} /><div style={{ position: "absolute", left: 210 + txt.length * w, top: y - 20, height: 40, width: 60, overflow: "hidden", fontFamily: "'Geist Mono'", fontWeight: 600, fontSize: T, lineHeight: "40px", color: "#fff", opacity: pr(t, 7.6, 7.7, lin), textShadow: "0 1px 6px rgba(20,50,65,.25)" }}><span style={{ position: "absolute", left: 0 }}>3</span><span style={{ position: "absolute", left: w, transform: `translateY(${-u * 40}px)`, filter: flouV(Math.sin(u * Math.PI) * 5) }}>0<br />1</span></div></>); };

/* ---------- La pilule-carrousel, puis l'emplacement vide ---------- */
const T6 = 46, G6 = "Tout est", D6 = "éparpillé.", S6 = "Et c’est vous qui faites le lien.", T7 = 50, G7 = "Et si tout tenait dans", D7 = "un seul logiciel ?";
/** Pilule de l'emplacement vide : centre x, largeur, hauteur. Reprise au plan suivant. */
export const VIDE = (() => { const f = () => 960 + ((mesure(G7, STY).w - mesure(D7, STY).w) * T7) / 2; return { cx: f }; })();
const Carrousel: React.FC<{ g: number[] }> = ({ g }) => {
  const t = useT(), w6g = mesure(G6, STY).w * T6, w6d = mesure(D6, STY).w * T6, c6 = 960 + (w6g - w6d) / 2, c7 = VIDE.cx(), z = 1 + 0.03 * pr(t, 9.0, 10.1, lin);
  const q = t < 10 ? [mix(g[0], c6, pr(t, 8.9, 9.1, E.doux)), g[2], g[3]] : suit(t, [[10.0, c6, 330, 94], [10.1, mix(c6, c7, 0.45), 200, 90], [10.2, c7, 136, 90], [10.35, c7, 146, 96], [10.6, c7, 162, 101], [10.8, c7, 164, 102], [11.3, 928, 192, 115]]);
  const noir = pr(t, 8.92, 9.06, lin) * (1 - pr(t, 10.04, 10.2, lin)), defil = (t - 8.9) * 150 + 40 * pr(t, 8.9, 9.6), vide = pr(t, 10.1, 10.36), h = q[2], bord = 5.5, esp = 26, lm = 78, pas = lm + esp;
  const flotte = (k: number) => Math.sin(t * 3.1 + k * 0.9) * 5.5 * pr(t, 10.5, 10.9, lin), x6g = q[0] - 330 / 2 * 1 - 14 - w6g;
  const glisse = t > 10.8 ? q[0] - c7 : 0;
  const mots = (txt: string, x: number, cote: -1 | 1) => { const m = mesure(txt, STY), l = [...txt], mot = l.map((_, i) => txt.slice(0, i).split(" ").length); return <Phrase txt={txt} x={x + glisse} y={541} taille={T7} couleur={C.encre} {...STY} anim={(i) => { const d = cote < 0 ? 1 - m.x[i] / m.w : m.x[i] / m.w, u = pr(t, 10.06 + d * 0.2, 10.36 + d * 0.2), s = pr(t, 11.02, 11.22, lin); return { o: Math.min(1, u * 1.3) * (1 - s), y: (1 - u) * (cote < 0 ? -0.35 : 0.35) + flotte(mot[i] + (cote > 0 ? 6 : 0)) / T7, flou: (1 - u) * 0.1 + s * 0.24 }; }} />; };
  return (<AbsoluteFill style={{ transform: t < 10.05 ? `scale(${z})` : `scale(${mix(1.03, 1.0, pr(t, 10.0, 10.3)) + 0.03 * pr(t, 10.3, 11.1, lin)})`, transformOrigin: "960px 540px" }}>
    {t > 9.02 && t < 10.4 ? <>
      <Phrase txt={G6} x={x6g} y={541} taille={T6} couleur={C.encre} {...STY} anim={puis(entre(t, 9.04, { cad: 0.012, d: 0.3, dy: 0.2 }), (i) => { const u = pr(t, 9.94 + (G6.length - i) * 0.006, 10.05 + (G6.length - i) * 0.006, E.doux); return { o: 1 - u, y: u * 0.4, flou: u * 0.12 }; })} />
      <Phrase txt={D6} x={c6 + 330 / 2 + 14} y={541} taille={T6} couleur={C.encre} {...STY} anim={puis(entre(t, 9.12, { cad: 0.014, d: 0.3, dy: 0.2 }), (i) => { const u = pr(t, 9.96 + i * 0.006, 10.06 + i * 0.006, E.doux); return { o: 1 - u, y: -u * 0.4, flou: u * 0.12 }; })} />
      <Phrase txt={S6} x={960} ancre="c" y={641} taille={31} couleur="#8d8c89" graisse={500} chasse={-0.04} anim={puis(entre(t, 9.22, { cad: 0.008, d: 0.3, dy: 0.35 }), sort(t, 10.2, { cad: 0.006, d: 0.16, dy: -0.4 }))} /></> : null}
    {t > 10 ? <>{mots(G7, c7 - 164 / 2 - 15 - mesure(G7, STY).w * T7, -1)}{mots(D7, c7 + 164 / 2 + 15, 1)}</> : null}
    <div style={{ position: "absolute", left: q[0] - q[1] / 2, top: 540 - h / 2, width: q[1], height: h, borderRadius: h / 2, background: "#fff", overflow: "hidden", boxShadow: `0 ${mix(12, 22, vide)}px ${mix(30, 54, vide)}px rgba(60,54,44,${mix(0.18, 0.2, vide)}), 0 3px 9px rgba(60,54,44,.08)`, opacity: pr(t, 8.92, 8.98, lin) }}>
      {noir > 0 ? <div style={{ position: "absolute", inset: bord, borderRadius: h, overflow: "hidden", background: "#050506", opacity: noir, filter: flou((1 - pr(t, 8.9, 9.2)) * 3) }}>
        {Array.from({ length: 12 }, (_, i) => { const x = i * pas - (defil % (pas * 10)) - 20, F = LOGICIELS[(i * 3 + 1) % 10]; const X = x < -pas ? x + pas * 12 : x; return X < 340 ? <div key={i} style={{ position: "absolute", left: X, top: 3, width: lm, bottom: 3, overflow: "hidden", borderRadius: 3, background: "#fff" }}><div style={{ transform: `scale(${84 / FH})`, transformOrigin: "0 0", width: FW, height: FH }}><F /></div></div> : null; })}
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(90deg,rgba(0,0,0,.9) 0,rgba(0,0,0,.35) 7%,transparent 14%,transparent 86%,rgba(0,0,0,.35) 93%,rgba(0,0,0,.9) 100%)" }} /></div> : null}
      {vide > 0 ? <Emplacement w={q[1]} h={h} u={vide} /> : null}
    </div>
  </AbsoluteFill>);
};
export const Emplacement: React.FC<{ w: number; h: number; u: number; plein?: number }> = ({ w, h, u, plein = 0 }) => { const c = h * 0.64; return (<>
  <div style={{ position: "absolute", left: h * 0.25, top: h / 2 - h * 0.17, opacity: borne(u) * (1 - plein), color: "#6d6d72" }}><AppWindow size={h * 0.34} strokeWidth={2} /></div>
  <svg width={c} height={c} style={{ position: "absolute", left: w - c - h * 0.19, top: (h - c) / 2, opacity: u * (1 - plein), transform: `scale(${mix(0.7, 1, u)})` }}><rect x="1.500" y="1.500" width={c - 3} height={c - 3} rx={c * 0.24} fill="#fdeeed" stroke="#f0a5a0" strokeWidth="2.6" strokeDasharray="8 6" /></svg></>); };
