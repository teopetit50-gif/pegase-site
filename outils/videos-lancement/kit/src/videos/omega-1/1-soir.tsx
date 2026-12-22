import { Banknote, FileText, Send } from "lucide-react";
import React from "react";
import { AbsoluteFill } from "remotion";
import { Puce, Ton } from "../../kit/Cartes";
import { Tuile } from "../../kit/Objets";
import { Papier } from "../../kit/Scene";
import { Bureau, cadre, CENTRE_ECRAN, Horloge, versEcran } from "./bureau";
import { borne, E, entre, flou, flouV, lin, melange, mesure, mix, Phrase, pr, puis, suit, useT } from "./commun";
import { T } from "./temps";

const TITRE = { graisse: 620, chasse: -0.05 } as const, ENCRE = "#101012";
export const ombreCiel = "0 2px 22px rgba(24,20,34,.28)";

/* ═══ 1 · LE SOIR ═══ */
const PILE: [number, number] = [0.5735, 0.637], BUREAU: [number, number] = [0.485, 0.66];
const vueSoir = (t: number) => cadre(t, [
  { t: 0, s: 2.06, f: BUREAU, p: [955, 752] }, { t: 1.36, s: 1.95, f: BUREAU, p: [957, 748] }, { t: 2.24, s: 1.06, f: BUREAU, p: [950, 744], e: E.milieu }, { t: 3.2, s: 1.035, f: BUREAU, p: [945, 742] },
  { t: T.papier + 0.02, s: 9, f: PILE, p: [980, 560], e: (x) => x ** 2.6 }]);
/** 18:46 → 19:00, puis l'heure reste. */
const minutes = (t: number) => suit(t, [[0, 18 * 60 + 51.4], [0.5, 18 * 60 + 55.2], [0.98, 18 * 60 + 58.6], [T.dixneuf, 19 * 60]])[0];
const P = 104, X1 = 150, Y1 = 232, HP = 128;
export const Soir: React.FC = () => {
  const t = useT(), a = mesure("Il est", TITRE).w * P, wp = P * 0.76 * (0.61 * 4 + 0.27) + 76, xp = X1 + a + P * 0.25, xb = xp + wp + P * 0.02;
  // le nombre géant rentre dans la phrase
  const u = pr(t, T.recul, T.posee, E.milieu), g = 610, n = g * ((P * 0.76) / g) ** u, x = mix(960, xp + wp / 2, u), y = mix(432, Y1, u), v = (pr(t + 0.008, T.recul, T.posee, E.milieu) - pr(t - 0.008, T.recul, T.posee, E.milieu)) * 700;
  const bl = pr(t, T.posee - 0.2, T.posee + 0.06, lin), sortie = pr(t, T.plonge - 0.06, T.papier - 0.14, E.sortie), lampe = t < T.eteint ? 1 : borne(1 - (t - T.eteint) / 0.09) + (t > T.eteint + 0.09 && t < T.eteint + 0.14 ? 0.35 : 0), nuit = 0.34 * pr(t, T.eteint, T.eteint + 0.7, E.doux);
  const nombre = (<div style={{ position: "absolute", left: x, top: y, transform: "translate(-50%,-50%)", filter: flouV(Math.max(-12, Math.min(12, v * 0.2))) }}>
    {bl > 0 ? <div style={{ position: "absolute", left: "50%", top: "50%", width: wp, height: HP, borderRadius: HP / 2, transform: `translate(-50%,-50%) scale(${mix(1.35, 1, E.arrivee(bl))},${mix(1.2, 1, E.arrivee(bl))})`, background: "#fff", boxShadow: "0 14px 38px rgba(24,18,34,.28), 0 2px 5px rgba(24,18,34,.16)", opacity: Math.min(1, bl * 4) }} /> : null}
    <div style={{ position: "relative", filter: u < 0.6 ? "drop-shadow(0 10px 50px rgba(40,26,48,.22))" : undefined }}><Horloge m={minutes} t={t} taille={n} couleur={melange("#fffaf5", ENCRE, pr(t, T.posee - 0.18, T.posee - 0.09, lin))} graisse={620} /></div></div>);
  const anim = (de: number) => puis(entre(t, de, { cad: 0.016, d: 0.42, dy: 0.62 }), () => ({ o: 1 - sortie }));
  return (<AbsoluteFill>
    <Bureau t={t} vue={vueSoir} heures={[["soir", 1], ["nuit", nuit]]} lampe={lampe} derive={-26 + t * 9} derriere={sortie < 1 ? <AbsoluteFill style={{ opacity: 1 - sortie, transform: sortie > 0 ? `scale(${1 + sortie * 0.5})` : undefined }}>{nombre}
      <Phrase txt="Il est" x={X1} y={Y1} taille={P} {...TITRE} couleur="#fff" ombre={ombreCiel} anim={anim(T.posee - 0.36)} />
      <Phrase txt="." x={xb} y={Y1} taille={P} {...TITRE} couleur="#fff" ombre={ombreCiel} anim={anim(T.posee)} />
      <Phrase txt="Vous fermez." x={xb + P * 0.43} y={Y1} taille={P} {...TITRE} couleur="#fff" ombre={ombreCiel} anim={anim(T.fermez)} /></AbsoluteFill> : null} />
    {/* la pile de papier envahit l'image : son blanc devient le fond du plan suivant */}
    {t > T.papier - 0.1 ? <AbsoluteFill style={{ background: "#f4f2ef", opacity: pr(t, T.papier - 0.09, T.papier, lin) }} /> : null}
  </AbsoluteFill>);
};

/* ═══ 2 · LE POIDS ═══ */
const TACHES: [string, React.ReactNode, Ton, number, number, number][] = [["Les factures à saisir.", <FileText size={64} strokeWidth={2} />, "bleu", T.p1, 150, -0.5], ["La banque à rapprocher.", <Banknote size={64} strokeWidth={2} />, "vert", T.p2, 196, 0.6], ["Les devis à envoyer.", <Send size={58} strokeWidth={2} />, "ambre", T.p3, 134, -0.4]];
const H = 186, PAS = 198, SEUIL = 300, TOMBE = 0.24, TD = 134, XD = 150, YD = 330;
const pointFinal = () => { const w = mesure("Tout ça vous attend demain.", TITRE).w * TD, d = mesure(".", TITRE).w * TD; return [XD + w - d * 0.48, YD + TD * 0.305] as const; };
/** Une pilule tombe, touche la pile, et l'entraîne : tout s'arrête ensemble. Position du haut de la pilule qui tombe. */
const chute = (t: number, de: number) => mix(-420, SEUIL - PAS, pr(t, de, de + TOMBE, E.chute)) + PAS * pr(t, de + TOMBE, de + TOMBE + 0.5, (x) => 1 - (1 - x) ** 5);
const enfonce = (t: number, de: number) => Math.max(0, chute(t, de) - (SEUIL - PAS));
/** La caméra est collée à la première tâche ; chaque nouvelle charge la fait reculer. */
const recule = (t: number) => { const [z, y] = suit(t, [[T.p1 + TOMBE, 1.48, -42], [T.p2 - 0.12, 1.455, -34], [T.p2 + TOMBE - 0.02, 1.27, -44], [T.p2 + TOMBE + 0.46, 1.2, -50], [T.p3 + TOMBE - 0.03, 1.185, -43], [T.p3 + TOMBE + 0.42, 1.07, -92], [T.demain, 1.06, -86], [T.demain + 0.7, 1, 0]]); return `translate(${150 - 150 * z}px,${y}px) scale(${z})`; };
export const Poids: React.FC = () => {
  const t = useT(), zoom = mix(0.8, 1, pr(t, T.papier, T.papier + 0.5)) * (1 + (t - T.papier) * 0.007), poids = 292 * pr(t, T.demain - 0.08, T.demain + 0.52);
  const haut = (q: number, i: number) => chute(q, TACHES[i][3]) + TACHES.slice(i + 1).reduce((s, z) => s + enfonce(q, z[3]), 0);
  return (<AbsoluteFill><Papier />
    <AbsoluteFill style={{ transform: `scale(${zoom})`, transformOrigin: "30% 52%" }}>
      <div style={{ position: "absolute", inset: 0, transformOrigin: "0 0", transform: recule(t) }}>{TACHES.map(([txt, ic, ton, de, x, rot], i) => {
        if (t < de) return null; const vit = haut(t + 0.008, i) - haut(t - 0.008, i), pose = pr(t, de + TOMBE - 0.04, de + TOMBE + 0.16, lin);
        // à chaque choc on s'écrase un peu, puis on se redresse, sans rebond
        const e = [de, ...TACHES.slice(i + 1).map((q) => q[3])].reduce((m, q, j) => { const z = t - q - TOMBE - j * 0.016; return m + (z > 0 ? Math.exp(-z / 0.085) * (1 - Math.exp(-z / 0.014)) * (j ? 0.12 : 0.15) : 0); }, 0);
        return (<div key={txt} style={{ position: "absolute", left: x, top: haut(t, i) + poids, height: H, display: "flex", alignItems: "center", gap: 34, padding: "0 70px 0 33px", borderRadius: H / 2, background: "linear-gradient(180deg,#ffffff,#fbfaf8)", fontFamily: "'Geist', sans-serif", fontWeight: 600, fontSize: 103, letterSpacing: "-0.05em", color: ENCRE, whiteSpace: "nowrap", transformOrigin: "50% 100%", transform: `rotate(${rot * pose}deg) scale(${1 + e * 0.35},${1 - e})`, filter: flouV(Math.min(11, vit * 0.15)),
          boxShadow: `0 0 0 1px rgba(50,42,34,.05), inset 0 -6px 0 rgba(70,58,44,.055), inset 0 2px 0 #fff, 0 3px 5px rgba(60,50,40,.10), 0 ${mix(70, 26, pose)}px ${mix(90, 44, pose)}px -${mix(10, 14, pose)}px rgba(60,48,36,${mix(0.14, 0.32, pose)})` }}><Puce taille={120} ton={ton} rond>{ic}</Puce>{txt}</div>);
      })}</div>
      <Phrase txt="Tout ça vous attend demain." x={XD} y={YD} taille={TD} {...TITRE} couleur={ENCRE} anim={entre(t, T.demain + 0.06, { cad: 0.013, d: 0.46, dy: 0.5, fl: 0.12 })} />
    </AbsoluteFill>
  </AbsoluteFill>);
};

/* ═══ 3 · LE BASCULEMENT ═══ */
const vueLarge = (t: number) => cadre(t, [{ t: T.iris - 0.1, s: 1.16, f: BUREAU, p: [952, 760], }, { t: T.iris + 0.75, s: 1.075, f: BUREAU, p: [948, 752], e: E.arrivee }, { t: T.allume + 0.1, s: 1.04, f: BUREAU, p: [944, 748] }, { t: T.proche, s: 4.2, f: CENTRE_ECRAN.A, p: [960, 690], e: (x) => x ** 3 }]);
export const vueProche = (t: number) => cadre(t, [{ t: T.proche, s: 1.3, f: CENTRE_ECRAN.B, p: [960, 690] }, { t: T.proche + 0.55, s: 1.92, f: CENTRE_ECRAN.B, p: [960, 604], e: E.arrivee }, { t: T.ecran, s: 1.98, f: CENTRE_ECRAN.B, p: [960, 600] }, { t: T.ecran + 0.5, s: 3.2, f: CENTRE_ECRAN.B, p: [960, 560], e: E.milieu }]);
/** Ce que montre l'ordinateur quand il s'allume tout seul. */
const Veille: React.FC<{ de: number }> = ({ de }) => { const t = useT(), u = t < T.ecran + 0.02 ? pr(t, de + 0.1, de + 0.5) : 0; return <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg,#fffdfb,#fbf4ee)", display: "grid", placeItems: "center" }}><div style={{ opacity: Math.min(1, u * 2), transform: `scale(${mix(0.72, 1, u)})` }}><Tuile taille={250} eclat={0.9} /></div></div>; };
const L1 = "Et si, cette nuit,", L2 = "quelqu’un s’en chargeait\u00a0?";
export const Basculement: React.FC = () => {
  const t = useT(), [ix, iy] = pointFinal(), k = pr(t, T.iris, T.iris + 0.5, (x) => x * x * (3 - 2 * x) * 0.55 + x ** 3 * 0.45), r = mix(8, 2150, k ** 1.7), allume = borne((t - T.allume) / 0.1) - (t > T.allume + 0.1 && t < T.allume + 0.16 ? 0.4 : 0), s = pr(t, T.elan, T.proche - 0.05, E.sortie), zoomIris = 1 + (t - T.papier) * 0.007, ox = 576 + (ix - 576) * zoomIris, oy = 562 + (iy - 562) * zoomIris;
  const an = (de: number) => puis(entre(t, de, { cad: 0.017, d: 0.46, dy: 0.6 }), () => ({ o: 1 - s }));
  // le trou s'ouvre comme une fenêtre de verre : bord clair, ombre portée sur le papier
  const cx = mix(ox, 960, k * k), cy = mix(oy, 540, k * k), bd = Math.min(20, r * 0.16), rond = (q: number, st: React.CSSProperties) => <div style={{ position: "absolute", left: cx - q, top: cy - q, width: 2 * q, height: 2 * q, borderRadius: "50%", ...st }} />;
  return (<>{k > 0 && r < 1300 ? rond(r + bd, { background: "linear-gradient(180deg,rgba(255,255,255,.92),rgba(226,234,244,.78))", boxShadow: `0 0 0 1px rgba(40,60,90,.07), 0 ${Math.min(46, r * 0.22)}px ${Math.min(90, r * 0.5)}px -${Math.min(18, r * 0.08)}px rgba(24,44,78,.42), 0 3px 10px rgba(24,44,78,.14)` }) : null}<AbsoluteFill style={{ clipPath: k < 1 ? `circle(${r}px at ${cx}px ${cy}px)` : undefined }}>
    {t < T.proche ? <Bureau t={t} vue={vueLarge} heures={[["nuit", 1]]} ecran={t < T.allume ? 0 : Math.max(0.001, allume)} derive={12 - (t - T.iris) * 7} surEcran={t >= T.allume ? <div style={{ opacity: allume, position: "absolute", inset: 0 }}><Veille de={T.allume - 0.1} /></div> : null} />
      : <Bureau t={t} cam="B" vue={vueProche} heures={[["nuit", 1]]} ecran={1} derive={-8 - (t - T.iris) * 7} surEcran={<Veille de={T.allume - 0.4} />} />}
    {s < 1 ? <AbsoluteFill style={{ transform: s > 0 ? `scale(${1 + s * 0.5})` : `scale(${1 + (t - T.question) * 0.006})`, transformOrigin: "60% 60%", filter: flou(s * 10) }}>
      <Phrase txt={L1} x={588} y={190} taille={108} {...TITRE} couleur="#fff" ombre={ombreCiel} anim={an(T.question)} />
      <Phrase txt={L2} x={588} y={314} taille={108} {...TITRE} couleur="#fff" ombre={ombreCiel} anim={an(T.question + 0.42)} /></AbsoluteFill> : null}
  </AbsoluteFill>{k > 0 && r < 1300 ? rond(r, { boxShadow: `inset 0 0 0 1.5px rgba(255,255,255,.55), inset 0 ${Math.min(20, r * 0.1)}px ${Math.min(50, r * 0.3)}px rgba(12,30,60,.22)` }) : null}</>);
};
export { versEcran };
