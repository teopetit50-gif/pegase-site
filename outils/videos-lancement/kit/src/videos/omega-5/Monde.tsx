import React from "react";
import { AbsoluteFill } from "remotion";
import { Badge, Tuile } from "../../kit/Objets";
import { CARTE, PIXEL } from "../../kit/theme";
import { FlouMouvement } from "../../kit/Transitions";
import { alpha, C, cles, E, Main5, melange, mix, Papier5, Phrase, q, ROUGE, Touches5, TUILE, useT, vitesseVue, vue, VueCle } from "./base5";
import { Barre, centrePilule, HB, LB } from "./Barre";
import { am } from "./Cartes";
import { BANDE, Fenetre5, HF, LF, T, TITRE5 } from "./Fenetre";

/**
 * Tout le milieu de la vidéo (6,4 → 31,1 s) est UN SEUL monde : la barre de demande en haut, les réglages dessous, qui se révèlent être dans la fenêtre.
 * La caméra ne coupe jamais. Fenêtre : origine (0,0), 1640 × 980. Barre : (40,−695) au départ, (40,830) quand elle revient.
 */
export const CLIC = 11.62, SORT = 24.12;
const CAM: VueCle[] = [
  [8.25, 317.7, -620, 1.786], [8.88, 316, -620, 1.8], [9.42, 482, -620, 1.92], [10.3, 700, -620, 1.92], [10.9, 1010, -616, 1.72], [11.5, 820, -474, 1.0], [11.74, 820, -466, 1.0],
  [12.44, 402, 716, 1.6], [13.95, 392, 724, 1.66], [14.6, 1534, 538, 3.9], [15.2, 1546, 534, 4.3], [15.98, 1455, 722, 1.68], [17.02, 1466, 716, 1.74],
  [17.95, 288, 486, 0.98], [19.65, 312, 478, 1.02], [20.45, 820, 500, 1.02], [20.8, 820, 650, 1.05], [21.4, 818, 800, 1.14], [22.0, 816, 808, 1.155], [22.6, 818, 808, 1.17], [23.6, 822, 800, 1.19],
  [24.42, 820, 484, 1.0], [25.1, 820, 480, 1.02], [25.95, 600, 404, 1.72], [26.95, 640, 398, 1.84], [27.7, 1340, 398, 1.7], [28.72, 1352, 402, 1.76], [29.45, 706, 756, 1.6], [30.0, 690, 758, 1.65], [30.62, 820, 492, 1.04], [31.2, 820, 492, 1.1],
];
const ROT_Y: [number, number][] = [[11.8, 0], [12.44, 9], [13.95, 5], [14.5, 0], [15.2, 0], [15.98, -8], [17.05, -5.5], [17.95, -15], [19.6, -11.5], [20.34, 0], [26.95, 0], [27.7, -9], [28.72, -5], [29.45, 8], [30.0, 5], [30.6, 0]], ROT_X: [number, number][] = [[10.5, 0], [11.42, 15], [11.76, 13], [12.44, 0], [25.1, 0], [25.95, 15], [26.95, 10], [27.7, 0]], ROT_Z: [number, number][] = [[25.1, 0], [25.95, -5], [26.95, -3], [27.7, 0]];
const ecran = (t: number, x: number, y: number) => { const v = vue(t, CAM); return { x: 960 + (x - v.x) * v.s, y: 540 + (y - v.y) * v.s, s: v.s }; };

/** Un fil et l'impulsion qui le parcourt. */
const Fil: React.FC<{ d: string; de: number; duree: number; fin: number; ep?: number }> = ({ d, de, duree, fin, ep = 1 }) => { const t = useT(), k = q(t, de, duree, E.milieu), o = 1 - q(t, fin, 0.25, E.doux), r = q(t, de + duree, 0.5, E.doux); if (t < de || o <= 0) return null; return (<g opacity={o} fill="none" strokeLinecap="round">
  <path d={d} pathLength={1} stroke={alpha(ROUGE, 0.2)} strokeWidth={5 * ep} strokeDasharray={`${k} 1`} />
  {r < 1 ? <><path d={d} pathLength={1} stroke={ROUGE} strokeWidth={5.5 * ep} strokeOpacity={1 - r} strokeDasharray={`${Math.min(k, 0.16)} 2`} strokeDashoffset={-Math.max(0, k - 0.16)} /></> : null}</g>); };
/** La prise où un fil se branche. */
const Prise: React.FC<{ x: number; y: number; de: number; fin: number; r?: number }> = ({ x, y, de, fin, r = 11 }) => { const t = useT(), k = am(t, de, 0.06) * (1 - q(t, fin, 0.25, E.doux)), e = q(t, de, 0.5, E.doux); return t < de || k < 0.01 ? null : <g><circle cx={x} cy={y} r={r * (1 + 2.6 * e)} fill={ROUGE} opacity={0.22 * (1 - e)} /><circle cx={x} cy={y} r={r * k} fill="#fff" stroke={ROUGE} strokeWidth={r * 0.42} /></g>; };
const F1X = 40 + centrePilule.gro, F2X = 40 + centrePilule.dep, BAS = -620 + HB / 2 - 26;
const FIL1 = `M${F1X} ${BAS}C${F1X} -140 618 -20 618 478`, FIL2 = `M${F2X} ${BAS}C${F2X} -40 1545 -120 1545 512`;

const Interieur: React.FC = () => {
  const t = useT(), n = am(t, 8.92, 0.12), appui = q(t, CLIC - 0.05, 0.05, E.jet) * (1 - q(t, CLIC + 0.02, 0.1, E.doux)), l1 = q(t, CLIC, 0.08) * (1 - q(t, CLIC + 0.4, 0.5, E.doux));
  const monte = q(t, 20.4, 0.7), by = mix(1420, 1012, monte) + 260 * q(t, SORT, 0.6, E.chute), vb = Math.abs(q(t + 1 / 120, 20.4, 0.7) - q(t - 1 / 120, 20.4, 0.7)) * 500;
  return (<>
    {t > 11.6 ? <Fenetre5 /> : null}
    <svg style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }} width={1} height={1}><Fil d={FIL1} de={CLIC + 0.06} duree={0.76} fin={14.2} /><Prise x={618} y={480} de={CLIC + 0.78} fin={14.2} /><Fil d={FIL2} de={14.12} duree={0.86} fin={16.2} ep={0.5} /></svg>
    {t < 13 ? <div style={{ position: "absolute", left: 820 - LB / 2, top: -620 - HB / 2 }}><Barre n={n} appui={appui} lueurs={[l1, l1, 0]} /></div> : null}
    {t > 20.3 && t < SORT + 0.6 ? <FlouMouvement vy={vb} style={{ position: "absolute", left: 40, top: by, width: LB, height: HB }}><Barre n={1} lueurs={[0, 0, q(t, T.archi, 0.1) * (1 - q(t, T.archi + 0.4, 0.5, E.doux))]} /></FlouMouvement> : null}
    <Main5 cle={[[11.02, 1960, -190], [11.5, 1522, -612], [11.74, 1522, -610], [12.3, 1640, -480]]} clics={[CLIC]} de={11.05} a={11.95} taille={66} />
    <Main5 cle={[[T.clic - 0.62, 1700, 610], [T.clic - 0.1, 1570, 303], [T.clic + 0.1, 1570, 303], [T.clic + 0.6, 1704, 420]]} clics={[T.clic]} de={T.clic - 0.6} a={T.clic + 0.5} taille={46} />
  </>);
};

/** La plaque vue par la caméra du mur (decor/mur.py, `vue_plaque`) : largeur, centre, inclinaison. Le dessin prend le relais de la 3D à 7,74, en plein mouvement, au même endroit. */
const plaque5 = (t: number) => { const d = (x: number) => { const u = Math.min(1, Math.max(0, x)); return u * u * u * (u * (6 * u - 15) + 10); }, k = d((t - 7.5) / 0.62); return { k, w: mix(1130 * (1 + 0.012 * (t - 6.45)), 150, k), cx: mix(960, 598, k), inc: 27 * (1 - d((t - 7.4) / 0.34)) }; };
/** La question, écrite sur la plaque : même perspective qu'elle. */
export const Question: React.FC = () => { const t = useT(), { inc } = plaque5(t), m = (mots: string[], de: number, a: number, pas: number) => mots.map((x, i) => ({ t: i < mots.length - 1 ? x + " " : x, de: de + i * pas, a: a + i * 0.024 })); return (
  <AbsoluteFill style={{ perspective: 2667 }}><AbsoluteFill style={{ transform: `rotateX(${inc}deg) scale(${1 + 0.012 * (t - 6.45)})` }}><Phrase x={960} cap={437} taille={110} couleur="#fff" mots={m(["Et", "si", "c’était", "à", "lui"], 6.42, 7.4, 0.085)} /><Phrase x={960} cap={559} taille={110} couleur="#fff" mots={m(["de", "s’adapter ?"], 6.86, 7.44, 0.12)} /></AbsoluteFill></AbsoluteFill>); };
/** L'enseigne : la plaque rétrécit et devient la tuile, le nom sort de derrière elle. */
const Enseigne: React.FC = () => {
  const t = useT(), V = plaque5(t), v = (plaque5(t + 1 / 120).k - plaque5(t - 1 / 120).k), P = ecran(t, 115, -620), tx = P.x, { k, w, cx } = V, kh = q(t, 7.72, 0.4, E.milieu), h = w * mix(1 / 1.76, 1, kh), cy = 540;
  const nom = q(t, 7.95, 0.5), rentre = q(t, 8.86, 0.24, E.chute), bad = q(t, 8.14, 0.42), sort = q(t, 8.8, 0.18, E.doux), rouge = q(t, 7.76, 0.34, E.doux), bord = t < 8.25 ? cx + w / 2 - 6 : tx + 42 * P.s - 4;
  return (<>
    {t > 7.9 && t < 9.2 ? <>
      <div style={{ position: "absolute", left: bord, top: 430, width: 1100, height: 220, overflow: "hidden" }}><div style={{ position: "absolute", left: 111 - (bord - tx) + (nom - 1) * 480 - rentre * 540, top: 30, height: 150, lineHeight: "150px", fontFamily: "'Inter', sans-serif", fontWeight: 600, fontSize: 150, letterSpacing: "-0.055em", color: C.encre, filter: nom < 0.96 ? `blur(${(1 - nom) * 9}px)` : undefined }}>Omega</div></div>
      <div style={{ position: "absolute", left: tx + 598, top: 540 - 54, opacity: bad * (1 - sort), transform: `translateX(${(bad - 1) * 60 - sort * 90}px) scale(${0.8 + 0.2 * bad})`, filter: bad < 0.96 || sort > 0 ? `blur(${(1 - bad) * 8 + sort * 8}px)` : undefined }}><Badge taille={70}>ERX</Badge></div></> : null}
    {t > 7.7 && t < 8.25 ? <FlouMouvement vx={v * 700} vy={v * 260} style={{ position: "absolute", left: cx - w / 2, top: cy - h / 2, width: w, height: h }}>
      <div style={{ position: "absolute", inset: 0, borderRadius: w * mix(0.0909, 34 / 150, kh), background: `linear-gradient(${mix(150, 180, rouge)}deg,${melange("#f65350", "#ee2f1f", rouge)} 0%,${melange("#f13a37", TUILE, rouge)} ${mix(60, 38, rouge)}%)`, boxShadow: `${mix(26, 0, k)}px ${mix(30, 12, k)}px ${mix(44, 44, k)}px rgba(150,60,50,${mix(0.26, 0.2, k)}), 0 0 ${mix(60, 20, k)}px rgba(240,60,50,${0.2 * (1 - k)}), inset 2px 2px 0 rgba(255,255,255,${0.2 * (1 - k)}), inset 0 -3px 0 rgba(120,0,0,${0.14 * (1 - k)})` }} />
      <div style={{ position: "absolute", left: w / 2 - 75, top: h / 2 - 75, opacity: q(t, 7.9, 0.2, E.doux), transform: `scale(${mix(1.6, 1, q(t, 7.88, 0.3))})` }}><Tuile taille={150} eclat={0} style={{ background: "none", boxShadow: "none" }} /></div></FlouMouvement> : null}
  </>);
};

/** Les mots écrits à l'écran, hors du monde. */
const Mots5: React.FC = () => {
  const t = useT();
  const px = "Vos réglages", np = (t - 12.02) / 0.05, sp = q(t, 13.93, 0.14, E.doux);
  // « votre entreprise » : les deux mots quittent la phrase et vont s'écrire dans le bandeau
  const S0 = 19.6, saut = t >= S0;
  const y1 = 384, y2 = 492, y3 = 600, x0 = 112, C1 = 98;
  // une étiquette blanche les porte : les mots se rangent sur une ligne, l'étiquette monte dans la marge vide, à gauche de la fenêtre, puis glisse le long du bandeau, vide lui aussi, et s'y fond
  const vol = () => {
    const monte = (x: number) => q(x, S0, 0.4, E.recul), glisse = (x: number) => q(x, S0 + 0.2, 0.56, E.recul), k = monte(t), g = glisse(t), vy = (monte(t + 1 / 120) - monte(t - 1 / 120)) * 60, vx = (glisse(t + 1 / 120) - glisse(t - 1 / 120)) * 60, H = ecran(t, TITRE5.x, TITRE5.y), sz = mix(C1, TITRE5.taille * H.s, k), croise = q(t, S0 + 0.05, 0.15, E.milieu), ligne = q(t, S0 + 0.11, 0.13, E.milieu), fira = t > S0 + 0.24, leve = q(t, S0, 0.16, E.doux) * (1 - q(t, S0 + 0.5, 0.24, E.doux));
    const X = mix(x0, H.x, g), Y = mix(y1, H.y + 8.2 * H.s, k), xv = 2.33 * (1 - croise), xe = 2.5 * croise, ye = 1.102 * (1 - ligne), px = 0.46, py = 0.42, c: React.CSSProperties = { position: "absolute", left: 0, fontWeight: 600, lineHeight: 1, whiteSpace: "pre" };
    const mot = (a: string, b: string, x: number, y: number) => <div style={{ position: "absolute", left: x * sz, top: y * sz, width: 0, height: 0, color: C.encre }}>{fira ? <span style={{ ...c, top: -0.146 * sz, fontSize: sz, fontFamily: CARTE, letterSpacing: "-0.028em" }}>{b}</span> : <span style={{ ...c, top: -0.137 * sz, fontSize: sz, fontFamily: "'Inter', sans-serif", letterSpacing: "-0.045em" }}>{a}</span>}</div>;
    return <div style={{ position: "absolute", left: X, top: Y }}>
      <div style={{ position: "absolute", left: -px * sz, top: -py * sz, width: (Math.max(xv + 2.2, xe + 4.45) + 2 * px) * sz, height: (ye + 0.74 + 2 * py) * sz, borderRadius: 0.4 * sz, background: "#fff", boxShadow: `0 0 0 1px rgba(24,24,32,${0.05 * leve}), 0 ${8 * leve}px ${20 * leve}px rgba(40,20,26,${0.1 * leve}), 0 ${40 * leve}px ${70 * leve}px -16px rgba(40,20,26,${0.36 * leve})` }} />
      <FlouMouvement vx={vx * 1.6} vy={vy * 0.8} style={{ position: "absolute", left: 0, top: 0 }}>{mot("votre", "Votre", xv, 0)}{mot("entreprise", "entreprise", xe, ye)}</FlouMouvement></div>; };
  return (<>
    {t > 11.9 && sp < 1 ? <div style={{ position: "absolute", left: 100, top: 478 - 10 * (t - 12), display: "flex", alignItems: "center", height: 124, fontFamily: "'Inter', sans-serif", fontWeight: 600, fontSize: 104, letterSpacing: "-0.045em", lineHeight: 1, whiteSpace: "pre", opacity: 1 - sp, filter: sp > 0 ? `blur(${sp * 14}px)` : undefined, transform: `translateX(${-90 * sp}px)` }}>{[...px].map((c, i) => { const u = np - i; return u < 0 ? null : <span key={i} style={{ display: "inline-block", color: melange(ROUGE, C.encre, Math.min(1, u / 5)), opacity: Math.min(1, 0.3 + u / 2), transform: u < 2 ? `translateY(${(1 - u / 2) * 9}px)` : undefined }}>{c}</span>; })}{np > -2 && (np < px.length + 1 || Math.floor(t * 2.2) % 2) ? <span style={{ width: 6, height: 100, borderRadius: 3, background: ROUGE, marginLeft: 8 }} /> : null}</div> : null}
    <Phrase x={1396} cap={478} taille={108} aligne="left" mots={[{ t: "en ", de: 15.62, a: 17.06 }, { t: "direct.", de: 15.75, a: 17.1 }]} />
    <Phrase x={x0} cap={y1} taille={C1} aligne="left" mots={[{ t: "C’est ", de: 17.62, a: S0 }, ...(saut ? [] : [{ t: "votre", de: 17.75 }])]} />
    <Phrase x={x0} cap={y2} taille={C1} aligne="left" mots={saut ? [] : [{ t: "entreprise.", de: 17.88 }]} />
    <Phrase x={x0} cap={y3} taille={C1} aligne="left" mots={[{ t: "Au ", de: 18.5, a: S0 + 0.04, couleur: ROUGE }, { t: "complet.", de: 18.63, a: S0 + 0.08, couleur: ROUGE }]} />
    {saut && t < T.titre ? vol() : null}
  </>);
};

/** Le bandeau blanc grandit comme une feuille qu'on déroule, et devient le jour. Il couvre l'écran quand le mur prend le relais (30,95). */
export const JOUR = 30.46;
const Feuille: React.FC = () => { const t = useT(); if (t < JOUR) return null; const k = q(t, JOUR, 0.48, E.milieu), a = ecran(t, 0, 0);
  return <div style={{ position: "absolute", left: mix(a.x, 0, k), top: mix(a.y, 0, k), width: mix(LF * a.s, 1920, k), height: mix(BANDE * a.s, 1080, k), borderRadius: 34 * (1 - k), background: `linear-gradient(180deg,#ffffff,${melange("#fdfdfd", "#f4f2f0", k)})`, boxShadow: "0 0 0 1px rgba(24,24,32,.04), 0 14px 30px -8px rgba(40,20,26,.12), 0 60px 110px -30px rgba(40,20,26,.3)", opacity: q(t, JOUR, 0.14, (z) => z) }} />; };
/** La tuile quitte le bandeau, grandit, et sort par le haut quand le mur est déjà là : elle y redescend, en volume. Dessinée par-dessus les deux actes. */
export const Envol: React.FC = () => { const t = useT(), g = (x: number) => q(x, JOUR + 0.04, 0.72, E.milieu), k = g(t), a = ecran(t, 0, 0); if (t < JOUR || k >= 1) return null; const dv = g(t + 1 / 120) - g(t - 1 / 120), pt = (z: number) => ({ x: mix(a.x + 52 * a.s, 1560, z), y: mix(a.y + 66 * a.s, -260, z) + 620 * Math.sin(z * Math.PI) * (1 - 0.35 * z) }), p0 = pt(k), p1 = pt(Math.min(1, k + 0.01)), ls = mix(48 * a.s, 420, k), v = dv * 100;
  return <FlouMouvement vx={(p1.x - p0.x) * v} vy={(p1.y - p0.y) * v} style={{ position: "absolute", left: p0.x - ls / 2, top: p0.y - ls / 2, transform: `rotate(${k * 14}deg)`, filter: `drop-shadow(0 ${40 * k}px ${34 * k}px rgba(80,20,14,${0.26 * Math.min(1, k * 3)}))` }}><Tuile taille={ls} eclat={0.4} /></FlouMouvement>; };

export const Monde: React.FC = () => {
  const t = useT(), v = vue(t, CAM), d = vitesseVue(t, CAM), ry = cles(t, ROT_Y), rx = cles(t, ROT_X), rz = cles(t, ROT_Z), sf = v.s ** 0.42, pos = t > 8.25, K0 = 1.36, loc = (x: number, c: number) => c + (x - c) / K0;
  return (<>
    <Papier5><AbsoluteFill style={{ perspective: 2300 }}><AbsoluteFill style={{ transform: `rotateX(${rx}deg) rotateY(${ry}deg) rotateZ(${rz}deg) translateZ(-260px) scale(${K0 / 0.898})` }}>
      <Touches5 entree={7.7} cx={t < 8.25 ? 0 : ((v.x - 317.7) * 0.62 * sf) / K0} cy={t < 8.25 ? 0 : ((v.y + 620) * 0.62 * sf) / K0} s={(t < 8.25 ? 1 : sf / 1.786 ** 0.42) / K0} clics={[[8.24, loc(598, 960), loc(540, 540), 0.45], [CLIC, loc(1640, 960), loc(400, 540), 1], [T.archi, 960, loc(860, 540), 0.9]]} /></AbsoluteFill></AbsoluteFill></Papier5>
    {pos ? <FlouMouvement vx={d.x * 0.8} vy={d.y * 0.8} style={{ position: "absolute", inset: 0 }}><AbsoluteFill style={{ perspective: 2300 }}><AbsoluteFill style={{ transform: rx || ry || rz ? `rotateX(${rx}deg) rotateY(${ry}deg) rotateZ(${rz}deg)` : undefined }}>
      <div style={{ position: "absolute", left: 0, top: 0, transformOrigin: "0 0", transform: `translate(${960 - v.x * v.s}px, ${540 - v.y * v.s}px) scale(${v.s})` }}><Interieur /></div></AbsoluteFill></AbsoluteFill></FlouMouvement> : null}
    <Enseigne /><Mots5 /><Feuille />
  </>);
};
