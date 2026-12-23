import React from "react";
import { AbsoluteFill } from "remotion";
import { freine, part } from "../../kit/Mouvement";
import { choix, Main, Onde, RAMPES, teint, texte } from "../../kit/Nuit";
import { E, GEIST, mix, p, suivre, useF, type Cle } from "../../kit/theme";

/**
 * FILM 4, LE TEMPS ET LA LUMIÈRE. Tout se lit sur l'horloge du film, en images à 30 par seconde. Les nombres entre crochets sont les
 * coupes de la vidéo suivie (Evey), relevées image par image : decoupages/4-v3-nuit.md.
 */
export const D = {
  /** « Vos outils ne se parlent pas. » [0] */ un: 0, /** « Omega les relie. » [49] */ deux: 52, /** « Voici Omega. » [94] */ trois: 102, /** la boule grossit, sans coupe [122] */ quatre: 160,
  /** les règles [214] */ six: 226, /** ce qu'il lit [270] */ sept: 282, /** le fichier [327] */ huit: 342, /** le bouton de verre [369] */ neuf: 388, /** les pièces [406] */ dix: 428,
  /** le planning [466] */ onze: 488, /** la commande lue [511] */ douze: 534, /** la conversation, sans coupe [611] */ treize: 604, /** « Puis vous voyez tout. » [709] */ quatorze: 694,
  /** le tableau [752] */ quinze: 742, /** la carte du devis [829] */ seize: 806, /** ce qu'il a compris, sans coupe [865] */ dixsept: 850, /** retour au bouton, sans coupe [930] */ dixhuit: 918,
  /** la relecture, sans coupe [950] */ dixneuf: 942, /** les barres, sans coupe [990] */ vingt: 996, /** la consigne, sans coupe [1060] */ vingtun: 1056, /** la règle [1131] */ vingtdeux: 1132,
  /** le sceau [1159] */ vingttrois: 1170, /** la question [1216] */ vingtquatre: 1202, /** la réponse, sans coupe [1271] */ vingtcinq: 1258, /** la promesse [1329] */ vingtsix: 1322, /** la signature [1378] */ vingtsept: 1374, fin: 1440,
};

export const abs = (x: number, y: number, w?: number, h?: number, s?: React.CSSProperties): React.CSSProperties => ({ position: "absolute", left: x, top: y, width: w, height: h, boxSizing: "border-box", ...s });
/** La ligne choisie et le bouton : la même teinte, plus vive que tout le reste ; l'encre posée dessus. */
export const BLEU = "#3f7dff", VIF = "linear-gradient(100deg,#1f5bff,#3f7dff)", CHOISI = choix("linear-gradient(100deg,#6157f6,#6f66ff)", VIF), AMBRE = choix("linear-gradient(180deg,#f6ad3c,#dd8d17)", VIF), ENCRE = choix("#1d1203", "#fff");
/** La seule écriture des cartes. */
export const Gros: React.FC<{ t: number; c?: string; style?: React.CSSProperties; children?: React.ReactNode }> = ({ t, c = teint("#fff"), style, children }) => <div style={{ ...texte, fontFamily: GEIST, fontSize: t, letterSpacing: "-0.035em", lineHeight: 1.2, color: c, ...style }}>{children}</div>;
export const lin = (t: number) => t;
/** Ce qui paraît : d'un coup, puis doux. */
export const vient = (t: number, a: number, d = 7) => p(t, a, d, E.jet);
/** Un passage sans coupe : la caméra accélère pendant `av` images, passe au plus vite à `pic`, puis freine. Aucune cassure de vitesse. */
export const va = (f: number, pic: number, av = 9, tau = 4) => { const A = av / (av + 2.4 * tau); return f <= pic - av ? 0 : f < pic ? A * ((f - pic + av) / av) ** 2.4 : 1 - (1 - A) * Math.exp(-(f - pic) / tau); };

export type Geste = { s?: number; x?: number; y?: number; rx?: number; ry?: number; rz?: number };
/**
 * UN PLAN. Il arrive lancé (`e` : d'où) et freine ; il repart en accélérant (`v` : vers où) et la coupe tombe au plus vite.
 * Chez Evey : le plan sortant recule de quelques images, coupe, le suivant arrive trop grand et recule dans le même sens.
 */
export const Scene: React.FC<{ de: number; a: number; e?: Geste; v?: Geste; tau?: number; d?: number; repos?: Geste; origine?: string; derive?: number; style?: React.CSSProperties; children: React.ReactNode }> = ({ de, a, e = {}, v = {}, tau = 3.6, d = 9, repos = {}, origine = "50% 50%", derive = 0.0004, style, children }) => {
  const f = useF(); if (f < de || f >= a) return null;
  const k = freine(f + 0.5, de, tau), q = part(f + 0.5, a, d), g = (n: keyof Geste) => (repos[n] ?? 0) + (e[n] ?? 0) * k + (v[n] ?? 0) * q;
  const s = (e.s ?? 1) ** k * (v.s ?? 1) ** q * (1 - derive * (f - de)), r = g("rx") || g("ry") || g("rz");
  return <AbsoluteFill style={{ transformOrigin: origine, transform: `translate(${g("x")}px,${g("y")}px) scale(${s})${r ? ` perspective(2500px) rotateX(${g("rx")}deg) rotateY(${g("ry")}deg) rotateZ(${g("rz")}deg)` : ""}`, ...style }}>{children}</AbsoluteFill>;
};

/** LA PHRASE. Un mot toutes les `cad` images, gris puis blanc, à sa place finale : rien ne se recale. */
export type Mot = string | { el: React.ReactNode; colle?: boolean };
export const Phrase: React.FC<{ m: Mot[]; de: number; cad?: number; y: number; x?: number; taille?: number; couleur?: string; style?: React.CSSProperties }> = ({ m, de, cad = 5, y, x, taille = 84, couleur = teint("#fff"), style }) => {
  const f = useF();
  return <div style={{ position: "absolute", left: x ?? 0, right: x === undefined ? 0 : undefined, top: y, textAlign: x === undefined ? "center" : "left", fontFamily: GEIST, fontSize: taille, fontWeight: 500, letterSpacing: "-0.045em", lineHeight: 1.2, whiteSpace: "pre", color: couleur, ...style }}>
    {m.map((w, i) => { if (w === "\n") return <br key={i} />; const t = f - de - i * cad, o = t < 0 ? 0 : mix(0.34, 1, p(t, 0, 7, lin)), y0 = (1 - vient(t, 0, 7)) * 0.1 * taille; return <React.Fragment key={i}><span style={{ display: "inline-block", opacity: o, transform: y0 ? `translateY(${y0}px)` : undefined }}>{typeof w === "string" ? w : w.el}</span>{typeof w === "string" || !w.colle ? " " : null}</React.Fragment>; })}</div>;
};

/** LA MAIN. Elle suit ses clés, s'appuie aux images `clics`. */
export const Doigt: React.FC<{ cles: Cle<{ x: number; y: number; o: number }>[]; clics?: number[]; t?: number; saisit?: boolean; teinte?: string }> = ({ cles, clics = [], t = 176, saisit, teinte }) => {
  const f = useF(), { x, y, o } = suivre(f, cles, E.recul), c = clics.reduce((m, a) => Math.max(m, p(f, a - 3, 3, lin) * (1 - p(f, a, 6, E.jet))), 0);
  return o <= 0.01 ? null : <div style={{ position: "absolute", inset: 0, opacity: o, transformOrigin: `${x}px ${y}px`, transform: c ? `scale(${1 - 0.14 * c})` : undefined }}><Main x={x} y={y} t={t} saisit={saisit} teinte={teinte} /></div>;
};

/**
 * LA LUMIÈRE. Une seule onde du début à la fin : elle change d'angle, de hauteur et de couleur pendant les passages, sans jamais s'arrêter
 * ni laisser le noir nu. Deux clés à la même image : la lumière change avec la coupe (vers le blanc, puis vers la nuit).
 */
type Lumiere = { f: number; r: keyof typeof RAMPES; an?: number; am?: number; de?: number; lo?: number; pan?: number };
const L: Lumiere[] = [
  { f: 0, r: "violet", am: 0.05, de: -0.13 }, { f: D.deux - 10, r: "violet", am: 0.05, de: -0.1 }, { f: D.deux + 9, r: "ouverture", am: 0.035, de: -0.09 }, { f: D.deux + 21, r: "ouverture", am: 0.035, de: 0 }, { f: D.trois - 10, r: "ouverture", am: 0.035, de: 0.02 }, { f: D.trois, r: "ouverture", am: 0.05, de: 0.34 },
  { f: D.trois, r: "matin", am: 0.045, de: -0.05 }, { f: D.trois + 14, r: "matin", am: 0.03, de: 0.0 }, { f: D.quatre - 8, r: "matin", am: 0.03, de: 0.02 }, { f: D.quatre + 10, r: "matin", am: 0.03, de: 0.3 }, { f: D.six - 12, r: "matin", am: 0.03, de: 0.3 }, { f: D.six, r: "matin", am: 0.05, de: -0.3 },
  { f: D.six, r: "coin", an: 152, am: 0.06, de: 0.12, pan: -0.5 }, { f: D.six + 16, r: "coin", an: 128, am: 0.045 }, { f: D.sept - 9, r: "coin", an: 124, am: 0.045 }, { f: D.sept + 8, r: "nuit2", an: 12, am: 0.075, de: 0.1 }, { f: D.sept + 22, r: "nuit2", am: 0.075, de: 0.16 }, { f: D.huit - 9, r: "nuit2", am: 0.075, de: 0.16 },
  { f: D.huit + 12, r: "nuit", an: 13, am: 0.045, de: 0.05, pan: 0.5 }, { f: D.neuf - 9, r: "nuit", an: 13, am: 0.045, de: 0.05, pan: 0.5 }, { f: D.neuf + 10, r: "ouverture", am: 0.02, de: -0.03, pan: 0.5 }, { f: D.dix - 9, r: "ouverture", am: 0.02, de: -0.03, pan: 0.5 }, { f: D.dix + 14, r: "flanc", an: 64, am: 0.03, pan: 0.9 }, { f: D.onze - 9, r: "flanc", an: 64, am: 0.03, pan: 0.9 },
  { f: D.onze + 10, r: "nuit", an: 4, am: 0.03, de: 0.04, pan: 0.9 }, { f: D.douze - 9, r: "nuit", am: 0.03, de: 0.02, pan: 0.9 }, { f: D.douze + 12, r: "nuit", an: -8, am: 0.05, pan: 1.6 }, { f: D.treize - 9, r: "nuit", an: -8, am: 0.05, pan: 1.6 }, { f: D.treize + 12, r: "nuit", an: -22, am: 0.06, de: 0.06, pan: 2.3 }, { f: D.quatorze - 9, r: "nuit", an: -22, am: 0.06, de: 0.06, pan: 2.3 },
  { f: D.quatorze + 12, r: "nuit2", am: 0.07, de: 0.01, pan: 3 }, { f: D.quinze - 9, r: "nuit2", am: 0.06, de: 0, pan: 3 }, { f: D.quinze + 10, r: "nuit2", am: 0.055, de: 0.02, pan: 3 }, { f: D.seize - 9, r: "nuit2", am: 0.055, de: 0.02, pan: 3 }, { f: D.seize + 10, r: "nuit2", am: 0.085, de: 0.1, lo: 0.85, pan: 3 }, { f: D.dixsept - 9, r: "nuit2", am: 0.085, de: 0.1, lo: 0.85, pan: 3 },
  { f: D.dixsept + 10, r: "nuit2", am: 0.085, de: 0.02, lo: 0.85, pan: 3.7 }, { f: D.dixhuit - 12, r: "nuit2", am: 0.085, de: 0.02, lo: 0.85, pan: 3.7 }, { f: D.dixhuit + 8, r: "nuit2", am: 0.085, de: 0.3, lo: 0.85, pan: 3 }, { f: D.vingt - 9, r: "nuit2", am: 0.085, de: 0.24, lo: 0.85, pan: 3 }, { f: D.vingt + 14, r: "nuit2", am: 0.085, de: 0.04, lo: 0.85, pan: 3 }, { f: D.vingtdeux - 9, r: "nuit2", am: 0.085, de: 0.12, lo: 0.85, pan: 3 },
  { f: D.vingtdeux + 12, r: "violet", am: 0.03, de: 0.06, pan: 3 }, { f: D.vingttrois, r: "violet", am: 0.04, de: 0.04, pan: 3 }, { f: D.vingtquatre, r: "violet", am: 0.04, de: 0.02, pan: 3 }, { f: D.vingtsix - 8, r: "violet", am: 0.035, de: 0, pan: 3 }, { f: D.vingtsix + 12, r: "violet", am: 0.045, de: 0.04, pan: 3 }, { f: D.vingtsept - 9, r: "violet", am: 0.045, de: 0.03, pan: 3 },
  { f: D.vingtsept + 14, r: "violet", am: 0.045, de: -0.06, pan: 3 }, { f: D.fin, r: "violet", am: 0.045, de: -0.06, pan: 3 },
];
export const Fond: React.FC = () => {
  const f = useF(); let i = 0; while (i < L.length - 2 && f >= L[i + 1].f) i++;
  const a = L[i], b = L[i + 1], q = b.f > a.f ? E.milieu(Math.min(1, Math.max(0, (f - a.f) / (b.f - a.f)))) : 0, m = (n: "an" | "am" | "de" | "lo" | "pan", d = 0) => mix(a[n] ?? d, b[n] ?? d, q);
  return <Onde rampe={a.r} vers={b.r} q={q} angle={m("an")} amp={m("am", 0.05)} decale={m("de")} longueur={m("lo", 1)} pan={m("pan")} phase={0.6} />;
};
