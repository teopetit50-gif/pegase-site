import React from "react";
import { AbsoluteFill } from "remotion";
import { Badge, Tuile } from "../../kit/Objets";
import { PIXEL } from "../../kit/theme";
import { FlouMouvement } from "../../kit/Transitions";
import { alpha, C, cles, E, Main5, melange, mix, Papier5, Phrase, q, ROUGE, Touches5, TUILE, useT, vitesseVue, vue, VueCle } from "./base5";
import { Barre, centrePilule, HB, LB } from "./Barre";
import { am } from "./Cartes";
import { Fenetre5, FenetreGrise, HF, LF, T } from "./Fenetre";

/**
 * Tout le milieu de la vidéo (6,4 → 31,1 s) est UN SEUL monde : la barre de demande en haut, les réglages dessous, qui se révèlent être dans la fenêtre.
 * La caméra ne coupe jamais. Fenêtre : origine (0,0), 1640 × 980. Barre : (40,−695) au départ, (40,830) quand elle revient.
 */
export const CLIC = 11.62;
const CAM: VueCle[] = [
  [8.25, 317.7, -620, 1.786], [8.88, 316, -620, 1.8], [9.42, 482, -620, 1.92], [10.3, 700, -620, 1.92], [10.9, 1010, -616, 1.72], [11.5, 820, -474, 1.0], [11.74, 820, -466, 1.0],
  [12.44, 414, 527, 1.79], [13.95, 405, 534, 1.85], [14.6, 1500, 449, 4.5], [15.2, 1510, 446, 4.9], [15.98, 1412, 532, 1.88], [17.02, 1422, 528, 1.95],
  [17.95, 288, 486, 0.98], [19.65, 312, 478, 1.02], [20.45, 820, 486, 1.02], [20.75, 830, 520, 1.04], [21.4, 912, 742, 1.4], [22.0, 850, 742, 1.41], [22.4, 830, 742, 1.42], [23.38, 880, 744, 1.46],
  [24.2, 820, 484, 1.0], [24.9, 820, 480, 1.02], [25.72, 636, 386, 1.8], [27.0, 700, 396, 1.94], [27.9, 84, 520, 0.72], [30.0, 104, 516, 0.74], [30.64, 820, 492, 1.04], [31.2, 820, 492, 1.1],
];
const ROT_Y: [number, number][] = [[11.8, 0], [12.44, 9], [13.95, 5], [14.5, 0], [15.2, 0], [15.98, -8], [17.05, -5.5], [17.95, -15], [19.6, -11.5], [20.34, 0], [27.1, 0], [27.9, -9], [30.0, -6], [30.62, 0]], ROT_X: [number, number][] = [[10.5, 0], [11.42, 26], [11.76, 23], [12.44, 0], [24.9, 0], [25.72, 15], [27.0, 11], [27.7, 0]], ROT_Z: [number, number][] = [[24.9, 0], [25.72, -5], [27.0, -3.2], [27.7, 0]];
const ecran = (t: number, x: number, y: number) => { const v = vue(t, CAM); return { x: 960 + (x - v.x) * v.s, y: 540 + (y - v.y) * v.s, s: v.s }; };

/** Un fil et l'impulsion qui le parcourt. */
const Fil: React.FC<{ d: string; de: number; duree: number; fin: number; ep?: number }> = ({ d, de, duree, fin, ep = 1 }) => { const t = useT(), k = q(t, de, duree, E.milieu), o = 1 - q(t, fin, 0.25, E.doux), r = q(t, de + duree, 0.5, E.doux); if (t < de || o <= 0) return null; return (<g opacity={o} fill="none" strokeLinecap="round">
  <path d={d} pathLength={1} stroke={alpha(ROUGE, 0.2)} strokeWidth={5 * ep} strokeDasharray={`${k} 1`} />
  {r < 1 ? <><path d={d} pathLength={1} stroke={alpha(ROUGE, 0.28 * (1 - r))} strokeWidth={17 * ep} strokeDasharray={`${Math.min(k, 0.2)} 2`} strokeDashoffset={-Math.max(0, k - 0.2)} /><path d={d} pathLength={1} stroke={ROUGE} strokeWidth={5.5 * ep} strokeOpacity={1 - r} strokeDasharray={`${Math.min(k, 0.16)} 2`} strokeDashoffset={-Math.max(0, k - 0.16)} /></> : null}</g>); };
const F1X = 40 + centrePilule.gro, F2X = 40 + centrePilule.dep, BAS = -620 + HB / 2 - 26;
const FIL1 = `M${F1X} ${BAS}C${F1X} -180 682 -60 682 430`, FIL2 = `M${F2X} ${BAS}C${F2X} -60 1563 -160 1563 424`;

/** Le logiciel d'avant se relie, puis passe derrière ; ses lignes traversent. */
const GX = -1152, GY = 420, GS = 0.6, REMPLACE = 29.2;
/** Une ligne de l'ancien logiciel, et la ligne d'Omega où elle se range : honoraires puis dossiers. */
const LIGNES = Array.from({ length: 8 }, (_, i) => ({ x: GX + (560 + (i % 3) * 330) * GS, y: GY + (330 + Math.floor(i / 3) * 190) * GS, w: [210, 150, 250][i % 3] * GS, ...(i < 4 ? { X: 1096, Y: 144 + 73 + i * 43, W: 498, H: 43 } : { X: 296, Y: 634 + 72 + (i - 4) * 46, W: 736, H: 46 }), d: REMPLACE + 0.02 + [0, 4, 1, 5, 2, 6, 3, 7].indexOf(i) * 0.05 }));
const Avant: React.FC = () => { const t = useT(); if (t < 27.2) return null; const e = q(t, 27.25, 0.85), k = q(t, REMPLACE + 0.12, 0.72, E.milieu), x = mix(mix(GX - 1100, GX, e), 330, k), y = mix(GY, 250, k), s = mix(GS, 0.58, k), v = Math.abs(q(t + 1 / 120, 27.25, 0.85) - q(t - 1 / 120, 27.25, 0.85)) * 1100 + Math.abs(q(t + 1 / 120, REMPLACE + 0.12, 0.72, E.milieu) - q(t - 1 / 120, REMPLACE + 0.12, 0.72, E.milieu)) * 1750; if (k >= 1) return null;
  return <FlouMouvement vx={v * 0.6} style={{ position: "absolute", left: x, top: y, width: LF, height: HF, transform: `scale(${s})`, transformOrigin: "0 0" }}><FenetreGrise vide={q(t, REMPLACE, 0.6, (z) => z)} /></FlouMouvement>; };
const Lien: React.FC = () => { const t = useT(), k = q(t, 28.0, 0.35), o = 1 - q(t, REMPLACE, 0.16, E.doux); if (k <= 0 || o <= 0) return null; const a = GX + LF * GS - 6, d = `M${a} 800C${a + 190} 800 -170 610 4 610`; return (<svg style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }} width={1} height={1}><g fill="none" opacity={o} strokeLinecap="round"><path d={d} pathLength={1} stroke={alpha(ROUGE, 0.25)} strokeWidth={9} strokeDasharray={`${k} 1`} />
  {[0, 0.28, 0.56, 0.84].map((g, i) => { const u = (t - 28.12 - g) / 0.5; return u > 0 && u < 1 ? <path key={i} d={d} pathLength={1} stroke={ROUGE} strokeWidth={10} strokeDasharray="0.09 2" strokeDashoffset={-(i % 2 ? 1 - u : u)} /> : null; })}<circle cx={a} cy={800} r={17 * k} fill="#fff" stroke={ROUGE} strokeWidth={6} /><circle cx={4} cy={610} r={17 * q(t, 28.2, 0.3)} fill={ROUGE} stroke="#fff" strokeWidth={5} /></g></svg>); };
const Transfert: React.FC = () => { const t = useT(); return <>{LIGNES.map((l, i) => { const D = 0.52, k = q(t, l.d, D, E.milieu), f = q(t, l.d + D - 0.06, 0.5, E.doux); if (t < l.d || f >= 1) return null; const w = mix(l.w, l.W, k * k), h = mix(30, l.H - 6, k * k), x = mix(l.x, l.X, k), y = mix(l.y, l.Y + 3, k) - 110 * Math.sin(k * Math.PI), vx = Math.abs(q(t + 1 / 120, l.d, D, E.milieu) - q(t - 1 / 120, l.d, D, E.milieu)) * (l.X - l.x), pose = q(k, 0.55, 0.45, E.doux); return <FlouMouvement key={i} vx={vx * 0.5} style={{ position: "absolute", left: x, top: y, width: w, height: h }}><div style={{ position: "absolute", inset: 0, borderRadius: mix(20, 9, k), background: melange("#c6c9cb", ROUGE, q(k, 0.1, 0.4, E.doux)), opacity: (1 - 0.84 * pose) * (1 - f), boxShadow: `0 14px 34px ${alpha(ROUGE, 0.25 * Math.sin(k * Math.PI))}` }} /></FlouMouvement>; })}</>; };

/** Vague de couleur qui monte dans la fenêtre quand la nouvelle phrase agit. */
const Vague: React.FC = () => { const t = useT(), k = q(t, T.archi - 0.02, 0.62, E.jet); if (k <= 0 || k >= 1) return null; return <div style={{ position: "absolute", left: 0, top: 124, width: LF, height: HF - 124, borderRadius: "0 0 28px 28px", overflow: "hidden" }}><div style={{ position: "absolute", left: 0, right: 0, height: 420, top: mix(HF - 60, -480, k), background: `linear-gradient(180deg,${alpha(ROUGE, 0)} 0%,${alpha(ROUGE, 0.11)} 22%,${alpha(ROUGE, 0.05)} 60%,${alpha(ROUGE, 0)} 100%)` }} /></div>; };

const Interieur: React.FC = () => {
  const t = useT(), n = am(t, 8.92, 0.12), appui = q(t, CLIC - 0.05, 0.05, E.jet) * (1 - q(t, CLIC + 0.02, 0.1, E.doux)), l1 = q(t, CLIC, 0.08) * (1 - q(t, CLIC + 0.4, 0.5, E.doux));
  const monte = q(t, 20.4, 0.7), ferme = 1 - q(t, 24.12, 0.34, E.milieu), vol = q(t, 24.3, 0.42, E.milieu), by = mix(mix(1330, 830, monte), 40, vol), bx = mix(40, 24, vol), bs = mix(1, 0.5, vol), vb = (Math.abs(q(t + 1 / 120, 24.3, 0.42, E.milieu) - q(t - 1 / 120, 24.3, 0.42, E.milieu)) * 790 + Math.abs(q(t + 1 / 120, 20.4, 0.7) - q(t - 1 / 120, 20.4, 0.7)) * 500);
  return (<>
    <Avant />
    {t > 11.6 ? <Fenetre5 comptes={t < 17 ? 1 : 1} /> : null}
    <Vague />
    <svg style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }} width={1} height={1}><Fil d={FIL1} de={CLIC + 0.06} duree={0.76} fin={14.2} /><Fil d={FIL2} de={14.12} duree={0.86} fin={16.2} ep={0.5} /></svg>
    {t < 13 ? <div style={{ position: "absolute", left: 820 - LB / 2, top: -620 - HB / 2 }}><Barre n={n} appui={appui} lueurs={[l1, l1, 0]} /></div> : null}
    {t > 20.3 && vol < 1 ? <FlouMouvement vy={vb} style={{ position: "absolute", left: bx - 33 * bs * vol, top: by - 33 * bs * vol, width: LB, height: HB, transform: `scale(${bs})`, transformOrigin: "0 0" }}><Barre n={ferme} repli={1 - ferme} lueurs={[0, 0, q(t, T.archi, 0.1) * (1 - q(t, T.archi + 0.4, 0.5, E.doux))]} /></FlouMouvement> : null}
    <Main5 cle={[[11.02, 1960, -190], [11.5, 1522, -612], [11.74, 1522, -610], [12.3, 1640, -480]]} clics={[CLIC]} de={11.05} a={11.95} taille={66} />
    <Lien /><Transfert />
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
  const S0 = 19.72, k = q(t, S0, 0.6, E.milieu), H = ecran(t, 274, 25), tf = mix(104, 33 * H.s, k), saut = t >= S0, blanc = q(k, 0.62, 0.16, E.doux), dv = q(t + 1 / 120, S0, 0.6, E.milieu) - q(t - 1 / 120, S0, 0.6, E.milieu);
  const y1 = 384, y2 = 492, y3 = 600, x0 = 112, C1 = 98;
  const vole = (mot: string, x: number, cap: number, dx: number, d: number) => { const kk = q(t, S0 + d, 0.6, E.milieu), sz = mix(C1, 33 * H.s, kk), X = mix(x, H.x + dx * H.s, kk), Y = mix(cap, H.y + 8.2 * H.s, kk) - 40 * Math.sin(kk * Math.PI); return <FlouMouvement vx={dv * 260} vy={dv * 160} style={{ position: "absolute", left: X, top: Y - 0.137 * sz, fontSize: sz, fontFamily: "'Inter', sans-serif", fontWeight: 600, letterSpacing: "-0.045em", lineHeight: 1, whiteSpace: "pre", color: melange(C.encre, "#ffffff", blanc) }}>{mot}</FlouMouvement>; };
  return (<>
    {t < 8.2 ? <AbsoluteFill style={{ transform: `scale(${s})` }}><Phrase x={960} cap={437} taille={112} couleur="#fff" mots={m(["Et", "si", "c’était", "à", "lui"], 6.42, 7.56, 0.085)} /><Phrase x={960} cap={559} taille={112} couleur="#fff" mots={m(["de", "s’adapter ?"], 6.86, 7.6, 0.12)} /></AbsoluteFill> : null}
    {t > 11.9 && sp < 1 ? <div style={{ position: "absolute", left: 104, top: 486 - 10 * (t - 12), fontFamily: PIXEL, fontSize: 74, letterSpacing: "-0.02em", lineHeight: 1, whiteSpace: "pre", opacity: 1 - sp, filter: sp > 0 ? `blur(${sp * 14}px)` : undefined, transform: `translateX(${-90 * sp}px)` }}>{[...px].map((c, i) => { const u = np - i; return u < 0 ? null : <span key={i} style={{ color: melange("#f0a3b0", C.encre, Math.min(1, u / 3)) }}>{c}</span>; })}{np > -2 && (np < px.length + 1 || Math.floor(t * 2.2) % 2) ? <span style={{ display: "inline-block", width: 34, height: 52, background: ROUGE, marginLeft: 6, verticalAlign: "-6px" }} /> : null}</div> : null}
    <Phrase x={1396} cap={478} taille={108} aligne="left" mots={[{ t: "en ", de: 15.62, a: 17.06 }, { t: "direct.", de: 15.75, a: 17.1 }]} />
    <Phrase x={x0} cap={y1} taille={C1} aligne="left" mots={[{ t: "C’est ", de: 17.62, a: S0 }, ...(saut ? [] : [{ t: "votre", de: 17.75 }])]} />
    <Phrase x={x0} cap={y2} taille={C1} aligne="left" mots={saut ? [] : [{ t: "entreprise.", de: 17.88 }]} />
    <Phrase x={x0} cap={y3} taille={C1} aligne="left" mots={[{ t: "Au ", de: 18.5, a: S0 + 0.04, couleur: ROUGE }, { t: "complet.", de: 18.63, a: S0 + 0.08, couleur: ROUGE }]} />
    {saut && t < T.titre ? <>{vole(k > 0.7 ? "Votre" : "votre", x0 + 220 + 8, y1, 0, 0)}{vole("entreprise", x0, y2, 79, 0.04)}</> : null}
    <Phrase x={112} cap={176} taille={82} aligne="left" mots={m(["Gardez", "votre", "logiciel,"], 27.72, 29.84)} />
    <Phrase x={112} cap={270} taille={82} aligne="left" mots={m(["ou", "remplacez-le."], REMPLACE - 0.06, 29.9, 0.12)} />
  </>);
};

/** Le bandeau noir grandit et devient la nuit. */
export const NUIT = 30.58;
const Nuit: React.FC = () => { const t = useT(); if (t < NUIT) return null; const k = q(t, NUIT, 0.5, E.milieu), a = ecran(t, 0, 0), L = LF * a.s, H = 124 * a.s, saut = q(t, NUIT + 0.02, 0.44, E.chute), lx = mix(a.x + 45 * a.s, 1640, saut), ly = mix(a.y + 61 * a.s, -230, saut) + 190 * Math.sin(saut * Math.PI) , ls = mix(42 * a.s, 330, saut), dv = (q(t + 1 / 120, NUIT + 0.02, 0.44, E.chute) - q(t - 1 / 120, NUIT + 0.02, 0.44, E.chute));
  return (<><div style={{ position: "absolute", left: mix(a.x, 0, k), top: mix(a.y, 0, k), width: mix(L, 1920, k), height: mix(H, 1080, k), borderRadius: `${28 * (1 - k)}px ${28 * (1 - k)}px 0 0`, background: `radial-gradient(38% ${mix(190, 62, k)}% at 90% ${mix(46, 40, k)}%, #a00a22 0%, #4a0410 44%, rgba(8,7,9,0) 100%), #080709`, boxShadow: "0 40px 90px rgba(20,4,8,.4)", opacity: q(t, NUIT, 0.09, (z) => z) }} />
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
