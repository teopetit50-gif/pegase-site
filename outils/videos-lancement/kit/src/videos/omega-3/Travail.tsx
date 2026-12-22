import React from "react";
import { AbsoluteFill, Img, random, staticFile, useVideoConfig } from "remotion";
import { FileText } from "lucide-react";
import { base, Feuille, Montant, OMBRE, Puce } from "../../kit/Cartes";
import { Mots } from "../../kit/Mots";
import { Curseur, Tuile } from "../../kit/Objets";
import { FlouMouvement, vitesse } from "../../kit/Transitions";
import { alpha, amorti, Cle, E, melange, mix, ms, p, suivre, useCharte, useF } from "../../kit/theme";
import { Accord, ACCORD, CASE, CASES, DOSSIER, Dossier, Indicateur, Tableau } from "./Dossiers";
import { Compte, COURRIER, Courrier, Demandes, Facture, FicheLue, LONG, Releve, RELEVE, Vignette } from "./Pieces";
import { cadreMur } from "./Bureau";
import { im, lin, q, T } from "./temps";

/** Le monde du travail : quatre postes de 1920 × 1080 sur une même grille de touches. La caméra va de l'un à l'autre, puis recule. */
type Vue = { x: number; y: number; s: number };
const K3 = 1.07, POSTE = [[0, 0], [2060, 0], [0, 1240], [2060, 1240]] as const, c0 = (i: number) => ({ x: POSTE[i][0] + 960, y: POSTE[i][1] + 540 }), LARGE: Vue = { x: 1990, y: 1160, s: 0.462 };
const lu = [0.2, 0.5, 1.06, 1.3, 1.56].map((x) => im(T.couvre + x)), liens = [0.3, 0.55, 0.98, 1.2, 1.38].map((x) => im(T.rapproche + x));
const VUES: Cle<Vue>[] = [
  { f: im(T.couvre), ...c0(0), s: 1 }, { f: im(T.versRapproche), ...c0(0), s: 1.012, ease: lin },
  { f: im(T.versRapproche + 0.72), ...c0(1), s: 1, ease: E.milieu }, { f: im(T.versRedige), ...c0(1), s: 1.014, ease: lin },
  { f: im(T.versRedige + 0.7), ...c0(2), s: 1, ease: E.milieu }, { f: im(T.versRange), ...c0(2), s: 1.014, ease: lin },
  { f: im(T.versRange + 0.72), ...c0(3), s: 1, ease: E.milieu }, { f: im(T.bilan), ...c0(3), s: 1.014, ease: lin },
  { f: im(T.bilan + 0.86), ...LARGE, ease: E.recul }, { f: im(28.6), ...LARGE, s: 0.478, ease: lin },
];
export const vueA = (f: number) => suivre<Vue>(f, VUES);

/** Grille de touches dans le monde : seules les touches visibles sont dessinées. Une onde part de chaque tâche finie. */
const ONDES: [number, number, number][] = [[T.couvre + 2.0, 380, 900], [T.rapproche + 1.62, 2700, 560], [T.redige + 1.86, 1340, 1960], [T.range + 1.3, 3360, 1800], [T.board + 0.35, 1990, 1160], [T.valide + 0.06, 1000, 1700]];
const PAS = 276, COTE = 239;
export const Damier: React.FC<{ v: Vue; haut?: number }> = ({ v, haut = 1080 }) => {
  const f = useF(), a = useCharte().accent, out: React.ReactNode[] = [], x0 = Math.floor((v.x - 960 / v.s) / PAS) - 1, x1 = Math.ceil((v.x + 960 / v.s) / PAS), y0 = Math.floor((v.y - haut / 2 / v.s) / PAS) - 1, y1 = Math.ceil((v.y + haut / 2 / v.s) / PAS), petit = v.s < 0.7;
  const act = ONDES.filter(([t]) => f > im(t) && f < im(t) + 40);
  for (let i = x0; i <= x1; i++) for (let j = y0; j <= y1; j++) {
    const x = i * PAS + 40, y = j * PAS - 30; let o = 0;
    for (const [t, ox, oy] of act) { const R = p(f, im(t), 38, E.doux) * 2500 / Math.min(1, v.s * 1.6), d = Math.hypot(x + COTE / 2 - ox, y + COTE / 2 - oy); o = Math.max(o, Math.exp(-(((d - R) / 190) ** 2)) * (1 - R / 5000) * 0.62); }
    const b = 0.5 + 0.5 * Math.sin(f / 22 + random(`d${i}-${j}`) * 6.28);
    out.push(<div key={`${i}/${j}`} style={{ position: "absolute", left: x, top: y, width: COTE, height: COTE, borderRadius: 48, background: `linear-gradient(180deg,${melange("#fbfbf9", "#f9e3e3", o * 0.9)},${melange(b > 0.5 ? "#f8f8f5" : "#f7f7f4", "#f4d3d5", o * 0.9)})`, boxShadow: petit ? "0 0 0 1px rgba(90,80,66,.028), 0 8px 14px -4px rgba(80,72,60,.06), inset 0 3px 0 rgba(255,255,255,.8)" : `0 0 0 1px rgba(90,80,66,.02), 0 ${5 - 3 * o}px 14px rgba(80,72,60,${0.05 - 0.01 * o}), inset 0 2px 0 rgba(255,255,255,.8)`, transform: `translateY(${o * 10}px) scale(${1 - o * 0.03})` }} />);
  }
  return <>{out}</>;
};

/** Une suite d'images 3D (60 par seconde), posée dans un cadre. `attend` : la première image est là d'avance ; `tenue` : la dernière reste. */
export const Suite: React.FC<{ nom: string; de: number; n: number; attend?: boolean; tenue?: boolean; style?: React.CSSProperties }> = ({ nom, de, n, attend, tenue, style }) => {
  const f = useF(), { fps } = useVideoConfig(), k = Math.round(((f - de) * fps) / 30);
  return (k < 0 && !attend) || (k >= n && !tenue) ? null : <Img src={staticFile(`decor/${nom}/${String(Math.max(0, Math.min(k, n - 1))).padStart(3, "0")}.webp`)} style={{ position: "absolute", ...style }} />;
};
/** La feuille se déroule (3D, 42 images), puis la carte prend sa place exacte. Le cadre de la suite fait 1,7 fois la carte. */
export const DEPLI = 42;
const Deplie: React.FC<{ de: number; w: number; h: number; miroir?: boolean; children: React.ReactNode }> = ({ de, w, h, miroir, children }) => {
  const f = useF(), t = p(f, de + DEPLI / 2 - 2.5, 2.5, lin);
  return <div style={{ position: "absolute", left: 0, top: 0, width: w, height: h }}>{t < 1 ? <Suite nom="depli" de={de} n={DEPLI} attend style={{ left: -0.35 * w, top: -0.35 * h, width: 1.7 * w, height: 1.7 * h, filter: "drop-shadow(0 46px 46px rgba(24,24,32,.22))", transform: miroir ? "scaleX(-1)" : undefined }} /> : null}<div style={{ opacity: t }}>{children}</div></div>;
};
const Verbe: React.FC<{ de: number; x: number; y: number; taille: number; tuile?: "gauche" | "dessus"; children: string }> = ({ de, x, y, taille, tuile = "dessus", children }) => {
  const f = useF(), t = amorti(f, de - 5, ms(110));
  return <div style={{ position: "absolute", left: x, top: y }}><div style={{ position: "absolute", left: 6, top: tuile === "dessus" ? -taille * 1.0 : 0, opacity: Math.min(1, t * 2.2), transform: `translateY(${(1 - t) * -70}px) scale(${mix(0.7, 1, t)})` }}><Tuile taille={taille * 0.74} eclat={0.6} /></div><div style={{ marginTop: -0.12 * taille }}><Mots morceaux={[children]} de={de} taille={taille} aligne="left" chasse={-0.052} interligne={1.26} /></div></div>;
};

/** Verbes, fiche, compteur : ils s'effacent quand les cartes partent vers le tableau. */
const Annexe: React.FC<{ children: React.ReactNode }> = ({ children }) => { const f = useF(), t = q(f, T.board - 0.06, T.board + 0.16, E.doux); return t >= 1 ? null : <div style={{ opacity: 1 - t, filter: t > 0 ? `blur(${t * 34}px)` : undefined }}>{children}</div>; };

/** Poste 1 : la facture. Elle reprend la feuille 3D à la même taille, à la même place (CALE) et avec le même élan, puis on recule en la lisant. */
const CALE = [0.5, -14];
const Poste1: React.FC<{ carte: boolean }> = ({ carte }) => {
  const f = useF(), r = q(f, T.couvre + 0.3, T.couvre + 1.02, E.recul), a = q(f, T.couvre, T.couvre + 0.5, E.doux), n = Math.max(0, f - im(T.couvre)) * 2, elan = 104 * (1 - Math.exp(-n / 5.2)), s = mix(mix(1.047 * (0.7235 / 0.255) * cadreMur(im(T.couvre)).s, 2.66, a), 1.25, r), sx = mix(960 + CALE[0] - 455 * s, 836, r), sy = mix(540 + CALE[1] + elan - mix(330, 301, a) * s, -150, r) - 120 * q(f, T.couvre + 0.9, T.couvre + 2.3, E.doux) - (f > im(T.bilan) ? 150 : 0); /* vue de loin, elle laisse de l'air à la lettre du dessous */
  return (<>
    {carte ? <FlouMouvement vy={(20 * Math.exp(-n / 5.2)) / s} style={{ position: "absolute", left: 0, top: 0, transformOrigin: "0 0", transform: `translate(${sx}px,${sy}px) scale(${s})` }}><Facture lu={lu} /></FlouMouvement> : null}
    <Annexe><Verbe de={im(T.couvre + 0.62)} x={104} y={208} taille={158}>Il lit.</Verbe>
    <div style={{ position: "absolute", left: 104, top: 424 }}><FicheLue de={im(T.couvre + 0.66)} lu={lu.map((x, i) => (i < 2 ? im(T.couvre + 0.86 + i * 0.1) : x))} fini={im(T.couvre + 1.95)} /></div></Annexe>
  </>);
};
/** La pièce 8841 quitte la fiche et passe d'un poste à l'autre : c'est elle que la caméra suit. */
const Piece8841: React.FC = () => {
  const f = useF(), a = T.versRapproche - 0.16, b = T.rapproche + 0.42; if (f < im(a) || f > im(b)) return null;
  const x = (z: number) => mix(160, POSTE[1][0] + 46 + 620, q(z, a + 0.05, b, E.milieu)), y = (z: number) => mix(548, 150 + RELEVE.y0 + 3 * RELEVE.pas, q(z, a, b, E.doux)), l = Math.sin(q(f, a, b, lin) * Math.PI);
  return <div style={{ ...base, position: "absolute", left: x(f), top: y(f), width: 526, height: 98, borderRadius: 24, background: "#fff", boxShadow: l > 0.1 ? OMBRE.carte : OMBRE.case, display: "flex", alignItems: "center", gap: 18, padding: "0 28px", boxSizing: "border-box", transform: `scale(${1 + 0.13 * l}) rotate(${-1.6 * l}deg)`, zIndex: 9 }}><FileText size={30} color="#a3a2a9" strokeWidth={2.1} /><span style={{ flex: 1 }}><span style={{ display: "block", fontSize: 26, fontWeight: 600, letterSpacing: "-0.02em", lineHeight: 1.15 }}>8841</span><span style={{ fontSize: 22, color: "#8d8c93" }}>Sté Électra</span></span><Montant valeur="1 032,48" unite="€" taille={27} couleur="#55545b" /></div>;
};
/** La lettre finie rétrécit en vignette et part dans son dossier. */
const Lettre: React.FC = () => {
  const f = useF(), a = T.versRange - 0.1, b = T.versRange + 0.86; if (f < im(a) || f > im(b)) return null;
  const t = q(f, a, b, E.milieu), k = q(f, a, a + 0.5, E.recul), x = (z: number) => mix(POSTE[2][0] + 838 + (COURRIER.w * K3) / 2, POSTE[3][0] + 740 + DOSSIER.w / 2, q(z, a, b, E.milieu)), y = (z: number) => mix(POSTE[2][1] + 66 + (COURRIER.h * K3) / 2, POSTE[3][1] + 560 + 150, q(z, a, b, E.milieu)) - 170 * Math.sin(q(z, a, b, E.milieu) * Math.PI), s = mix(K3, 0.21, k), v = p(k, 0.72, 0.2, lin);
  return <div style={{ position: "absolute", left: x(f), top: y(f), transform: `rotate(${-9 * Math.sin(t * Math.PI)}deg)`, zIndex: 9, clipPath: t > 0.93 ? "inset(-400px -400px 60px -400px)" : undefined }}>{v < 1 ? <div style={{ position: "absolute", transformOrigin: "50% 50%", left: -COURRIER.w / 2, top: -COURRIER.h / 2, transform: `scale(${s})`, opacity: 1 - v }}><Courrier de={-99} ecrit={999} joint={-99} fini={-99} /></div> : null}{v > 0 ? <div style={{ position: "absolute", left: -75, top: -98, opacity: v }}><Vignette genre={1} /></div> : null}</div>;
};
const ecrit = (f: number) => Math.min(LONG, Math.max(0, (f - im(T.redige + 0.7)) * (LONG / im(1.04))));
const ARR = [[0.2, 0.62], [0.36, 0.86], [T.versRange + 0.84 - T.range], [0.48, 1.02]].map((l) => l.map((x) => im(T.range + x)));

const SOIR = "#efe7e4";
/** 10,4 → 20,3 s : les quatre postes. */
export const Travail: React.FC = () => {
  const f = useF(), v = vueA(f), g = f > im(T.bilan), vx = vitesse((x) => vueA(x).x, f) * v.s, vy = vitesse((x) => vueA(x).y, f) * v.s, voit = (i: number, a: number, b: number) => (f >= im(a) && f < im(b)) || g;
  const part = (i: number) => f < im(T.board + i * 0.05);
  return (<>
    <FlouMouvement vx={g ? 0 : vx * 0.85} vy={g ? 0 : vy * 0.85} style={{ position: "absolute", inset: 0 }}>
      <AbsoluteFill style={{ overflow: "hidden" }}><div style={{ position: "absolute", left: 0, top: 0, transformOrigin: "0 0", transform: `translate(${960 - v.x * v.s}px,${540 - v.y * v.s}px) scale(${v.s})` }}>
        <Damier v={v} />
        {voit(0, T.couvre, T.versRapproche + 0.7) ? <div style={{ position: "absolute", left: 0, top: 0 }}><Poste1 carte={part(0)} /></div> : null}
        {voit(1, T.versRapproche, T.versRedige + 0.7) ? <div style={{ position: "absolute", left: POSTE[1][0], top: POSTE[1][1] }}>
          {part(1) ? <div style={{ position: "absolute", left: 46, top: 150 }}><Releve de={im(T.rapproche - 0.12)} liens={liens} accueil={im(T.rapproche + 0.38)} fini={im(T.rapproche + 1.62)} /></div> : null}
          <Annexe><Verbe de={im(T.rapproche + 0.02)} x={1290} y={420} taille={106}>Il rapproche.</Verbe>
          <div style={{ position: "absolute", left: 1296, top: 574 }}><Compte de={im(T.rapproche + 0.1)} v={6 + liens.slice(0, 3).reduce((n, x) => n + p(f, x + 5, 12), 0)} sur={12} texte="lignes rapprochées sur 12" /></div></Annexe>
        </div> : null}
        {voit(2, T.versRedige, T.versRange + 0.7) ? <div style={{ position: "absolute", left: POSTE[2][0], top: POSTE[2][1] }}>
          {part(2) ? <div style={{ position: "absolute", left: 838, top: 66, transformOrigin: "0 0", transform: `scale(${K3})`, opacity: g || f < im(T.versRange - 0.1) ? 1 : 0 }}><Deplie de={im(T.versRedige + 0.33)} w={COURRIER.w} h={COURRIER.h}><Courrier de={-99} ecrit={ecrit(f)} joint={im(T.redige + 1.5)} fini={im(T.redige + 1.8)} /></Deplie></div> : null}
          <Annexe><div style={{ position: "absolute", left: 104, top: 128 }}><Demandes de={im(T.redige - 0.08)} faites={[T.redige + 1.8, T.redige + 0.7].map(im)} /></div>
          <Verbe de={im(T.redige + 0.02)} x={106} y={770} taille={160}>Il rédige.</Verbe></Annexe>
        </div> : null}
        {voit(3, T.versRange, T.bilan) ? <div style={{ position: "absolute", left: POSTE[3][0], top: POSTE[3][1] }}>
          {part(3) ? [0, 1, 2, 3].map((i) => <div key={i} style={{ position: "absolute", left: 740 + (i % 2) * 582, top: 104 + Math.floor(i / 2) * 456, zIndex: 4 - i }}><Dossier i={i} de={im(T.versRange + 0.3 + i * 0.06)} arrivees={ARR[i]} /></div>) : null}
          <Annexe><Verbe de={im(T.range)} x={106} y={476} taille={150}>Il range.</Verbe></Annexe>
        </div> : null}
        <Piece8841 /><Lettre />
      </div></AbsoluteFill>
    </FlouMouvement>
    {/* la page sort de la lumière du soir : la teinte de la dernière image 3D s'efface en une demi-seconde */}
    {f < im(T.couvre + 0.6) ? <AbsoluteFill style={{ background: SOIR, mixBlendMode: "multiply", opacity: 1 - q(f, T.couvre + 0.04, T.couvre + 0.58, E.doux) }} /> : null}
    {/* l'encre photographiée est plus claire que l'encre à l'écran : elle fonce en un quart de seconde */}
    {f < im(T.couvre + 0.4) ? <AbsoluteFill style={{ background: "#ece4e1", opacity: 0.42 * (1 - q(f, T.couvre, T.couvre + 0.36, E.doux)) }} /> : null}
  </>);
};

/** 19,9 → 28,5 s : le tableau du matin, puis l'accord. Repère : l'écran. `haut` : hauteur visible (1080, ou davantage dans l'ordinateur du bureau). */
const TX = 796, TY = 106, OUV = { x: 96, y: 90 };
/** Rectangles des quatre cartes vues de loin, dans l'écran : c'est de là que partent les cases. */
const LOIN = [[836, -420, 1125, 1591], [2060 + 46, 150, RELEVE.w, RELEVE.h], [838, 1240 + 66, COURRIER.w * K3, COURRIER.h * K3], [2060 + 740, 1240 + 104, 1122, 864]].map(([x, y, w, h]) => [960 + (x - LARGE.x) * LARGE.s, 540 + (y - LARGE.y) * LARGE.s, w * LARGE.s, h * LARGE.s]);
/** Ce que montrait chaque carte juste avant de devenir une case. */
const AVANT = [[900, 1273], [RELEVE.w, RELEVE.h], [COURRIER.w, COURRIER.h], [1122, 864]];
const Ancienne: React.FC<{ i: number }> = ({ i }) => i === 0 ? <Facture lu={lu} ombre={false} /> : i === 1 ? <Releve de={-99} liens={[-99, -99, -99, -99, -99]} fini={-99} /> : i === 2 ? <Courrier de={-99} ecrit={999} joint={-99} fini={-99} /> : <div style={{ position: "relative", width: 1122, height: 864, background: "#f7f6f3" }}>{[0, 1, 2, 3].map((k) => <div key={k} style={{ position: "absolute", left: (k % 2) * 582, top: Math.floor(k / 2) * 456 }}><Dossier i={k} de={-99} arrivees={[]} /></div>)}</div>;
export const Interface: React.FC<{ haut?: number; nu?: boolean }> = ({ haut = 1080, nu }) => {
  const f = useF(), charte = useCharte(), d = (haut - 1080) / 2, ouvre = (x: number) => q(x, T.clic + 0.05, T.clic + 0.7, E.arrivee) * (1 - q(x, T.sortie + 0.1, T.sortie + 0.95, E.milieu)), ret = q(f, T.sortie + 0.1, T.sortie + 0.95, E.milieu), o = ouvre(f), ouvert0 = q(f, T.clic + 0.05, T.clic + 0.7, E.arrivee), clic = im(T.clic), compte = [0, 1, 2, 3].map((i) => im(T.board + 0.3 + i * 0.07));
  const enter = p(f, im(T.board + 0.1), 12), v = vueA(f), appui = Math.max(0, p(f, clic - 3, 3) - p(f, clic + 2, 6));
  /** Quand on sort de l'écran, la réponse validée redevient sa case, et le tableau du matin se centre. */
  const centre = (960 - 540 - TX) * ret, cx = 60 * o + centre, ouvert = f > clic + 1.5 && ret < 1, w = mix(CASE.w, ACCORD.w, o), h = mix(CASE.h, ACCORD.h, o), X = mix(TX + CASES[2][0] + centre, OUV.x, o), Y = mix(TY + CASES[2][1], OUV.y, o), vw = vitesse((x) => mix(TX + CASES[2][0], OUV.x, ouvre(x)), f);
  return (
    <div style={{ position: "absolute", left: 0, top: -d, width: 1920, height: haut, overflow: "hidden", background: nu ? undefined : `linear-gradient(180deg,${charte.haut},${charte.bord})` }}>
      {nu ? null : <div style={{ position: "absolute", left: 0, top: d, transformOrigin: "0 0", transform: `translate(${960 - v.x * v.s}px,${540 - v.y * v.s}px) scale(${v.s})` }}><Damier v={v} haut={haut} /></div>}
      <div style={{ position: "absolute", left: 0, top: d, width: 1920, height: 1080 }}>
        <div style={{ position: "absolute", left: 104, top: 322, transform: `translateX(${-260 * o}px)` }}>{ouvert0 < 1 ? <Mots morceaux={["Ce qui prenait\nla journée est fait\navant qu’elle\ncommence."]} de={im(T.board + 0.32)} a={im(T.clic - 0.02)} taille={84} interligne={1.1} aligne="left" /> : null}</div>
        <div style={{ position: "absolute", left: TX + cx, top: TY, filter: o > 0.02 ? `blur(${o * 20}px)` : undefined, transform: `scale(${mix(0.96 + 0.04 * enter, 0.94, o)})`, opacity: enter * mix(1, 0.1, o) }}><Tableau de={im(T.board + 0.14)} compte={compte} caches={f < im(T.board + 0.75) ? [0, 1, 2, 3] : ouvert ? [2] : []} /></div>
        {f < im(T.board + 0.75) ? CASES.map(([x, y], i) => { const a = T.board + i * 0.05, z = (k: number) => { const A = LOIN[i][k], B = [TX + x, TY + y, CASE.w, CASE.h][k]; return (e: number) => mix(A, B, q(e, a, a + 0.66, E.recul)); }, t = q(f, a, a + 0.66, E.recul), W = z(2)(f), H = z(3)(f); return f < im(a) ? null : (
          <FlouMouvement key={i} vx={vitesse(z(0), f)} vy={vitesse(z(1), f)} style={{ position: "absolute", left: z(0)(f), top: z(1)(f), width: W, height: H }}><div style={{ position: "absolute", inset: 0, borderRadius: mix(16, 32, t), background: "linear-gradient(160deg,#ffffff 10%,#f7f7fa)", boxShadow: t < 0.98 ? OMBRE.carte : OMBRE.case, overflow: "hidden" }}>{t < 0.6 ? <div style={{ position: "absolute", left: 0, top: 0, transformOrigin: "0 0", transform: `scale(${W / AVANT[i][0]},${H / AVANT[i][1]})`, opacity: 1 - p(t, 0.14, 0.42, lin), filter: t > 0.14 ? `blur(${p(t, 0.14, 0.42, lin) * 22}px)` : undefined }}><Ancienne i={i} /></div> : null}<div style={{ position: "absolute", left: "50%", top: "50%", width: CASE.w, height: CASE.h, transform: `translate(-50%,-50%) scale(${Math.max(W / CASE.w, 0.6)})`, opacity: p(t, 0.36, 0.4, lin) }}><Indicateur i={i} de={compte[i]} /></div></div></FlouMouvement>); }) : null}
        {ouvert ? <FlouMouvement vx={vw * 0.7} style={{ position: "absolute", left: X, top: Y, width: w, height: h }}><Feuille w={w} h={h} r={mix(32, 44, o)} style={{ boxShadow: "0 0 0 1px rgba(24,24,32,.05), 0 3px 8px rgba(24,24,32,.06), 0 80px 140px -40px rgba(24,24,32,.42)" }}>
          <div style={{ position: "absolute", left: 0, top: 0, opacity: Math.max(1 - p(f, clic + 2, 5, lin), p(ret, 0.6, 0.35, lin)) }}><Indicateur i={2} de={-99} /></div>
          <div style={{ position: "absolute", left: 0, top: 0, transformOrigin: "0 0", transform: `scale(${Math.max(0.62, w / ACCORD.w)})`, opacity: 1 - p(ret, 0.3, 0.4, lin) }}><Accord de={clic + 5} choisi={im(T.accord + 0.92)} tape={im(T.accord + 1.36)} clic={im(T.valide)} /></div>
        </Feuille></FlouMouvement> : null}
        {!ouvert && f > clic - 4 ? <div style={{ position: "absolute", left: X, top: Y, width: CASE.w, height: CASE.h, borderRadius: 32, background: alpha(charte.accent, 0.08 * appui), boxShadow: `inset 0 0 0 4px ${alpha(charte.accent, 0.8 * appui)}` }} /> : null}
        {f > clic ? <div style={{ position: "absolute", left: 1186, top: 322 }}><Mots morceaux={["Rien ne part\nsans votre\naccord."]} de={im(T.clic + 0.3)} a={im(T.sortie - 0.06)} taille={114} interligne={1.1} aligne="left" chasse={-0.05} /></div> : null}
        <Curseur de={im(22.95)} a={im(T.sortie - 0.1)} taille={54} clics={[clic, im(T.accord + 0.98), im(T.valide)]} cles={[{ f: im(22.95), x: 1240, y: 1120 }, { f: im(23.55), x: 1130, y: 742 }, { f: clic + 6, x: 1130, y: 742 }, { f: im(T.accord + 0.74), x: MARDI.x, y: MARDI.y }, { f: im(T.accord + 1.3), x: MARDI.x, y: MARDI.y }, { f: im(T.accord + 1.6), x: MARDI.x + 150, y: MARDI.y + 96 }, { f: im(T.accord + 2.0), x: MARDI.x + 156, y: MARDI.y + 100 }, { f: im(T.valide - 0.14), x: OUV.x + 880, y: OUV.y + 846 }]} />
      </div>
    </div>
  );
};
/** Sous le mot « mardi », dans l'écran. */
const MARDI = { x: 0, y: 0 };
MARDI.x = 506; MARDI.y = 618;
