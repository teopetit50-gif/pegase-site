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
export const CLIC = 11.62, FERME = 24.36;
const CAM: VueCle[] = [
  [8.25, 317.7, -620, 1.786], [8.88, 316, -620, 1.8], [9.42, 482, -620, 1.92], [10.3, 700, -620, 1.92], [10.9, 1010, -616, 1.72], [11.5, 820, -474, 1.0], [11.74, 820, -466, 1.0],
  [12.44, 402, 716, 1.6], [13.95, 392, 724, 1.66], [14.6, 1534, 538, 3.9], [15.2, 1546, 534, 4.3], [15.98, 1455, 722, 1.68], [17.02, 1466, 716, 1.74],
  [17.95, 288, 486, 0.98], [19.65, 312, 478, 1.02], [20.45, 820, 500, 1.02], [20.8, 820, 650, 1.05], [21.4, 818, 800, 1.14], [22.0, 816, 808, 1.155], [22.6, 818, 808, 1.17], [23.6, 822, 800, 1.19],
  [24.42, 820, 484, 1.0], [25.1, 820, 480, 1.02], [25.95, 600, 404, 1.72], [26.95, 640, 398, 1.84], [27.7, 1340, 398, 1.7], [28.72, 1352, 402, 1.76], [29.45, 706, 756, 1.6], [30.0, 690, 758, 1.65], [30.62, 820, 492, 1.04], [31.2, 820, 492, 1.1],
];
const ROT_Y: [number, number][] = [[11.8, 0], [12.44, 9], [13.95, 5], [14.5, 0], [15.2, 0], [15.98, -8], [17.05, -5.5], [17.95, -15], [19.6, -11.5], [20.34, 0], [26.95, 0], [27.7, -9], [28.72, -5], [29.45, 8], [30.0, 5], [30.6, 0]], ROT_X: [number, number][] = [[10.5, 0], [11.42, 26], [11.76, 23], [12.44, 0], [25.1, 0], [25.95, 15], [26.95, 10], [27.7, 0]], ROT_Z: [number, number][] = [[25.1, 0], [25.95, -5], [26.95, -3], [27.7, 0]];
const ecran = (t: number, x: number, y: number) => { const v = vue(t, CAM); return { x: 960 + (x - v.x) * v.s, y: 540 + (y - v.y) * v.s, s: v.s }; };

/** Un fil et l'impulsion qui le parcourt. */
const Fil: React.FC<{ d: string; de: number; duree: number; fin: number; ep?: number }> = ({ d, de, duree, fin, ep = 1 }) => { const t = useT(), k = q(t, de, duree, E.milieu), o = 1 - q(t, fin, 0.25, E.doux), r = q(t, de + duree, 0.5, E.doux); if (t < de || o <= 0) return null; return (<g opacity={o} fill="none" strokeLinecap="round">
  <path d={d} pathLength={1} stroke={alpha(ROUGE, 0.2)} strokeWidth={5 * ep} strokeDasharray={`${k} 1`} />
  {r < 1 ? <><path d={d} pathLength={1} stroke={alpha(ROUGE, 0.28 * (1 - r))} strokeWidth={17 * ep} strokeDasharray={`${Math.min(k, 0.2)} 2`} strokeDashoffset={-Math.max(0, k - 0.2)} /><path d={d} pathLength={1} stroke={ROUGE} strokeWidth={5.5 * ep} strokeOpacity={1 - r} strokeDasharray={`${Math.min(k, 0.16)} 2`} strokeDashoffset={-Math.max(0, k - 0.16)} /></> : null}</g>); };
/** La prise où un fil se branche. */
const Prise: React.FC<{ x: number; y: number; de: number; fin: number; r?: number }> = ({ x, y, de, fin, r = 11 }) => { const t = useT(), k = am(t, de, 0.06) * (1 - q(t, fin, 0.25, E.doux)), e = q(t, de, 0.5, E.doux); return t < de || k < 0.01 ? null : <g><circle cx={x} cy={y} r={r * (1 + 2.6 * e)} fill={ROUGE} opacity={0.22 * (1 - e)} /><circle cx={x} cy={y} r={r * k} fill="#fff" stroke={ROUGE} strokeWidth={r * 0.42} /></g>; };
const F1X = 40 + centrePilule.gro, F2X = 40 + centrePilule.dep, BAS = -620 + HB / 2 - 26;
const FIL1 = `M${F1X} ${BAS}C${F1X} -140 618 -20 618 478`, FIL2 = `M${F2X} ${BAS}C${F2X} -40 1545 -120 1545 512`;

/** Vague de couleur qui monte dans la fenêtre quand la nouvelle phrase agit. */
const Vague: React.FC = () => { const t = useT(), k = q(t, T.archi - 0.02, 0.62, E.jet); if (k <= 0 || k >= 1) return null; return <div style={{ position: "absolute", left: 0, top: BANDE, width: LF, height: HF - BANDE, borderRadius: "0 0 34px 34px", overflow: "hidden" }}><div style={{ position: "absolute", left: 0, right: 0, height: 420, top: mix(HF - 60, -480, k), background: `linear-gradient(180deg,${alpha(ROUGE, 0)} 0%,${alpha(ROUGE, 0.11)} 22%,${alpha(ROUGE, 0.05)} 60%,${alpha(ROUGE, 0)} 100%)` }} /></div>; };

const Interieur: React.FC = () => {
  const t = useT(), n = am(t, 8.92, 0.12), appui = q(t, CLIC - 0.05, 0.05, E.jet) * (1 - q(t, CLIC + 0.02, 0.1, E.doux)), l1 = q(t, CLIC, 0.08) * (1 - q(t, CLIC + 0.4, 0.5, E.doux));
  const monte = q(t, 20.4, 0.7), ferme = 1 - q(t, FERME, 0.34, E.milieu), vol = q(t, FERME + 0.18, 0.42, E.milieu), by = mix(mix(1420, 1012, monte), 42, vol), bx = mix(40, 28, vol), bs = mix(1, 0.571, vol), vb = (Math.abs(q(t + 1 / 120, FERME + 0.18, 0.42, E.milieu) - q(t - 1 / 120, FERME + 0.18, 0.42, E.milieu)) * 970 + Math.abs(q(t + 1 / 120, 20.4, 0.7) - q(t - 1 / 120, 20.4, 0.7)) * 500);
  return (<>
    {t > 11.6 ? <Fenetre5 /> : null}
    <Vague />
    <svg style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }} width={1} height={1}><Fil d={FIL1} de={CLIC + 0.06} duree={0.76} fin={14.2} /><Prise x={618} y={480} de={CLIC + 0.78} fin={14.2} /><Fil d={FIL2} de={14.12} duree={0.86} fin={16.2} ep={0.5} /></svg>
    {t < 13 ? <div style={{ position: "absolute", left: 820 - LB / 2, top: -620 - HB / 2 }}><Barre n={n} appui={appui} lueurs={[l1, l1, 0]} /></div> : null}
    {t > 20.3 && vol < 1 ? <FlouMouvement vy={vb} style={{ position: "absolute", left: bx - 33 * bs * vol, top: by - 33 * bs * vol, width: LB, height: HB, transform: `scale(${bs})`, transformOrigin: "0 0" }}><Barre n={ferme} repli={1 - ferme} lueurs={[0, 0, q(t, T.archi, 0.1) * (1 - q(t, T.archi + 0.4, 0.5, E.doux))]} /></FlouMouvement> : null}
    <Main5 cle={[[11.02, 1960, -190], [11.5, 1522, -612], [11.74, 1522, -610], [12.3, 1640, -480]]} clics={[CLIC]} de={11.05} a={11.95} taille={66} />
    <Main5 cle={[[T.clic - 0.62, 1700, 610], [T.clic - 0.1, 1570, 303], [T.clic + 0.1, 1570, 303], [T.clic + 0.6, 1704, 420]]} clics={[T.clic]} de={T.clic - 0.6} a={T.clic + 0.5} taille={46} />
  </>);
};

/** L'enseigne : la plaque rétrécit et devient la tuile, le nom sort de derrière elle. */
const Enseigne: React.FC = () => {
  const t = useT(), k = q(t, 7.63, 0.56, E.milieu), v = (q(t + 1 / 120, 7.63, 0.56, E.milieu) - q(t - 1 / 120, 7.63, 0.56, E.milieu)), P = ecran(t, 115, -620), tx = P.x, der = 1 + 0.012 * (t - 6.45);
  const w = mix(1164 * der, 150, k), h = mix(660 * der, 150, k), cx = mix(960, 598, k), cy = mix(538, 540, k), nom = q(t, 7.95, 0.5), rentre = q(t, 8.86, 0.24, E.chute), bad = q(t, 8.14, 0.42), sort = q(t, 8.8, 0.18, E.doux), rouge = q(t, 7.5, 0.5, E.doux), bord = t < 8.25 ? cx + w / 2 - 6 : tx + 42 * P.s - 4;
  return (<>
    {t > 7.9 && t < 9.2 ? <>
      <div style={{ position: "absolute", left: bord, top: 430, width: 1100, height: 220, overflow: "hidden" }}><div style={{ position: "absolute", left: 111 - (bord - tx) + (nom - 1) * 480 - rentre * 540, top: 30, height: 150, lineHeight: "150px", fontFamily: "'Inter', sans-serif", fontWeight: 600, fontSize: 150, letterSpacing: "-0.055em", color: C.encre, filter: nom < 0.96 ? `blur(${(1 - nom) * 9}px)` : undefined }}>Omega</div></div>
      <div style={{ position: "absolute", left: tx + 598, top: 540 - 54, opacity: bad * (1 - sort), transform: `translateX(${(bad - 1) * 60 - sort * 90}px) scale(${0.8 + 0.2 * bad})`, filter: bad < 0.96 || sort > 0 ? `blur(${(1 - bad) * 8 + sort * 8}px)` : undefined }}><Badge taille={70}>ERX</Badge></div></> : null}
    {t < 8.25 ? <FlouMouvement vx={v * 700} vy={v * 260} style={{ position: "absolute", left: cx - w / 2, top: cy - h / 2, width: w, height: h }}>
      <div style={{ position: "absolute", inset: 0, borderRadius: mix(106 * der, 34, k), background: `linear-gradient(180deg,${melange("#ec3f3c", "#ee2f1f", rouge)} 0%,${melange("#ea302d", TUILE, rouge)} 38%)`, boxShadow: `0 ${mix(26, 12, k)}px ${mix(70, 44, k)}px rgba(214,30,20,${mix(0.2, 0.2, k)}), inset 0 2px 0 rgba(255,255,255,${0.28 * (1 - k)}), inset 0 -3px 0 rgba(120,0,0,${0.14 * (1 - k)})` }} />
      <div style={{ position: "absolute", left: w / 2 - 75, top: h / 2 - 75, opacity: q(t, 7.9, 0.2, E.doux), transform: `scale(${mix(1.6, 1, q(t, 7.88, 0.3))})` }}><Tuile taille={150} eclat={0} style={{ background: "none", boxShadow: "none" }} /></div></FlouMouvement> : null}
  </>);
};

/** Les mots écrits à l'écran, hors du monde. */
const Mots5: React.FC = () => {
  const t = useT(), s = 1 + 0.012 * (t - 6.45) - 0.3 * q(t, 7.63, 0.34, E.chute), m = (mots: string[], de: number, a: number, pas = 0.1) => mots.map((x, i) => ({ t: i < mots.length - 1 ? x + " " : x, de: de + i * pas, a: a + i * 0.028 }));
  const px = "Vos réglages", np = (t - 12.02) / 0.05, sp = q(t, 13.93, 0.14, E.doux);
  // « votre entreprise » : les deux mots quittent la phrase et vont s'écrire dans le bandeau
  const S0 = 19.72, k = q(t, S0, 0.6, E.milieu), H = ecran(t, TITRE5.x, TITRE5.y), saut = t >= S0, blanc = q(k, 0.62, 0.16, E.doux), dv = q(t + 1 / 120, S0, 0.6, E.milieu) - q(t - 1 / 120, S0, 0.6, E.milieu);
  const y1 = 384, y2 = 492, y3 = 600, x0 = 112, C1 = 98;
  const vole = (mot: string, x: number, cap: number, dx: number, d: number) => { const kk = q(t, S0 + d, 0.6, E.milieu), sz = mix(C1, TITRE5.taille * H.s, kk), X = mix(x, H.x + dx * H.s, kk), Y = mix(cap, H.y + 8.2 * H.s, kk) - 40 * Math.sin(kk * Math.PI), f = q(kk, 0.5, 0.3, E.doux), c: React.CSSProperties = { position: "absolute", left: 0, fontWeight: 600, lineHeight: 1, whiteSpace: "pre" };
    // la phrase est en Inter, l'écran en Fira Sans : les deux se relaient au plus fort de l'élan
    return <FlouMouvement vx={dv * 260} vy={dv * 160} style={{ position: "absolute", left: X, top: Y, color: melange(C.encre, "#ffffff", blanc) }}>{f < 1 ? <span style={{ ...c, top: -0.137 * sz, fontSize: sz * mix(1, 0.948, kk), fontFamily: "'Inter', sans-serif", letterSpacing: "-0.045em", opacity: 1 - f }}>{mot}</span> : null}{f > 0 ? <span style={{ ...c, top: -0.146 * sz, fontSize: sz, fontFamily: CARTE, letterSpacing: "-0.028em", opacity: f }}>{mot}</span> : null}</FlouMouvement>; };
  return (<>
    {t < 8.2 ? <AbsoluteFill style={{ transform: `scale(${s})` }}><Phrase x={960} cap={437} taille={112} couleur="#fff" mots={m(["Et", "si", "c’était", "à", "lui"], 6.42, 7.56, 0.085)} /><Phrase x={960} cap={559} taille={112} couleur="#fff" mots={m(["de", "s’adapter ?"], 6.86, 7.6, 0.12)} /></AbsoluteFill> : null}
    {t > 11.9 && sp < 1 ? <div style={{ position: "absolute", left: 104, top: 486 - 10 * (t - 12), fontFamily: PIXEL, fontSize: 74, letterSpacing: "-0.02em", lineHeight: 1, whiteSpace: "pre", opacity: 1 - sp, filter: sp > 0 ? `blur(${sp * 14}px)` : undefined, transform: `translateX(${-90 * sp}px)` }}>{[...px].map((c, i) => { const u = np - i; return u < 0 ? null : <span key={i} style={{ color: melange("#f0a3b0", C.encre, Math.min(1, u / 3)) }}>{c}</span>; })}{np > -2 && (np < px.length + 1 || Math.floor(t * 2.2) % 2) ? <span style={{ display: "inline-block", width: 34, height: 52, background: ROUGE, marginLeft: 6, verticalAlign: "-6px" }} /> : null}</div> : null}
    <Phrase x={1396} cap={478} taille={108} aligne="left" mots={[{ t: "en ", de: 15.62, a: 17.06 }, { t: "direct.", de: 15.75, a: 17.1 }]} />
    <Phrase x={x0} cap={y1} taille={C1} aligne="left" mots={[{ t: "C’est ", de: 17.62, a: S0 }, ...(saut ? [] : [{ t: "votre", de: 17.75 }])]} />
    <Phrase x={x0} cap={y2} taille={C1} aligne="left" mots={saut ? [] : [{ t: "entreprise.", de: 17.88 }]} />
    <Phrase x={x0} cap={y3} taille={C1} aligne="left" mots={[{ t: "Au ", de: 18.5, a: S0 + 0.04, couleur: ROUGE }, { t: "complet.", de: 18.63, a: S0 + 0.08, couleur: ROUGE }]} />
    {saut && t < T.titre ? <>{vole(k > 0.7 ? "Votre" : "votre", x0 + 220 + 8, y1, 0, 0)}{vole("entreprise", x0, y2, 105, 0.04)}</> : null}
  </>);
};

/** Le bandeau noir grandit et devient la nuit. */
export const NUIT = 30.58;
const Nuit: React.FC = () => { const t = useT(); if (t < NUIT) return null; const k = q(t, NUIT, 0.5, E.milieu), a = ecran(t, 0, 0), L = LF * a.s, H = BANDE * a.s, saut = q(t, NUIT + 0.02, 0.44, E.chute), lx = mix(a.x + 52 * a.s, 1640, saut), ly = mix(a.y + 66 * a.s, -230, saut) + 190 * Math.sin(saut * Math.PI) , ls = mix(48 * a.s, 330, saut), dv = (q(t + 1 / 120, NUIT + 0.02, 0.44, E.chute) - q(t - 1 / 120, NUIT + 0.02, 0.44, E.chute));
  return (<><div style={{ position: "absolute", left: mix(a.x, 0, k), top: mix(a.y, 0, k), width: mix(L, 1920, k), height: mix(H, 1080, k), borderRadius: `${34 * (1 - k)}px ${34 * (1 - k)}px 0 0`, background: `radial-gradient(${mix(40, 38, k)}% ${mix(190, 62, k)}% at ${mix(92, 90, k)}% ${mix(46, 40, k)}%, #a00a22 0%, #4a0410 44%, rgba(8,7,9,0) 100%), #080709`, boxShadow: "0 40px 90px rgba(20,4,8,.4)", opacity: q(t, NUIT, 0.09, (z) => z) }} />
    {saut < 1 ? <FlouMouvement vx={dv * 1500} vy={dv * 500} style={{ position: "absolute", left: lx - ls / 2, top: ly - ls / 2, transform: `rotate(${saut * 26}deg)` }}><Tuile taille={ls} eclat={0.6} /></FlouMouvement> : null}</>); };

export const Monde: React.FC = () => {
  const t = useT(), v = vue(t, CAM), d = vitesseVue(t, CAM), ry = cles(t, ROT_Y), rx = cles(t, ROT_X), rz = cles(t, ROT_Z), sf = v.s ** 0.42, pos = t > 8.25, K0 = 1.36, loc = (x: number, c: number) => c + (x - c) / K0;
  return (<>
    <Papier5><AbsoluteFill style={{ perspective: 2300 }}><AbsoluteFill style={{ transform: `rotateX(${rx}deg) rotateY(${ry}deg) rotateZ(${rz}deg) translateZ(-260px) scale(${K0 / 0.898})` }}>
      <Touches5 entree={7.7} cx={t < 8.25 ? 0 : ((v.x - 317.7) * 0.62 * sf) / K0} cy={t < 8.25 ? 0 : ((v.y + 620) * 0.62 * sf) / K0} s={(t < 8.25 ? 1 : sf / 1.786 ** 0.42) / K0} clics={[[8.24, loc(598, 960), loc(540, 540), 0.45], [CLIC, loc(1640, 960), loc(400, 540), 1], [T.archi, 960, loc(860, 540), 0.9]]} /></AbsoluteFill></AbsoluteFill></Papier5>
    {pos ? <FlouMouvement vx={d.x * 0.8} vy={d.y * 0.8} style={{ position: "absolute", inset: 0 }}><AbsoluteFill style={{ perspective: 2300 }}><AbsoluteFill style={{ transform: rx || ry || rz ? `rotateX(${rx}deg) rotateY(${ry}deg) rotateZ(${rz}deg)` : undefined }}>
      <div style={{ position: "absolute", left: 0, top: 0, transformOrigin: "0 0", transform: `translate(${960 - v.x * v.s}px, ${540 - v.y * v.s}px) scale(${v.s})` }}><Interieur /></div></AbsoluteFill></AbsoluteFill></FlouMouvement> : null}
    <Enseigne /><Mots5 /><Nuit />
  </>);
};
