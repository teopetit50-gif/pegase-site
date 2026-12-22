import React from "react";
import { AbsoluteFill, Easing, Img, staticFile } from "remotion";
import { AvecCharte, Plan, useF } from "../kit/theme";
import { Toile } from "../kit/Toile";
import { Scene } from "../kit/Verre";
import { bureau, FIN_B, PAPIER_A, PLONGE } from "./omega-6/bureau";
import { FIN, journee, OUVRE, PAS, PLI } from "./omega-6/journee";
import { mois, T } from "./omega-6/mois";
import { Phrase } from "./omega-6/Phrase";
/**
 * Vidéo 6 : « La clôture ». Réf. 6. Une seule prise du début à la fin : le bureau, la journée, le mois, l'escalier partagent le même soleil et le même papier.
 * J et M : instants où commencent la journée et le mois (base 30).
 */
export const J = FIN_B - 8, MO = J + FIN, DUREE_6 = MO + T.fin;
const film = (f: number): Scene => { if (f < J) return bureau(f); if (f >= MO) return mois(f - MO); const s = journee(f - J); return f < FIN_B ? { ...s, fond: bureau(f).fond } : s; };
const m = (a: number, b: number, k: number): [number, number, number] => [MO + a, MO + b, k];
const RAPIDE: [number, number, number][] = [[PLONGE + 4, PLONGE + 7, 12], [PLONGE + 7, PAPIER_A - 1, 40], ...[0, 1, 2, 3].map((i): [number, number, number] => [J + i * PAS - 1, J + i * PAS + 10, 16]), [J + PLI, J + OUVRE + 14, 12], m(0, 18, 12), m(18, 26, 6), m(26, 74, 4), m(74, 116, 10), m(T.tranche, T.range + 36, 6), m(T.macro, T.macro + 22, 6), m(T.clic - 24, T.trois + 32, 4), m(T.ouvre, T.ouvre + 34, 16), m(T.ouvre + 34, T.ouvre + 56, 6)];
const G = 128; // marge gauche du texte
const arr = Easing.bezier(0.16, 1, 0.3, 1), k01 = (f: number, a: number, d: number) => arr(Math.min(1, Math.max(0, (f - a) / d)));
/** La signature : symbole, nom, ce que ça fait, où aller. */
const Signature: React.FC<{ de: number }> = ({ de }) => {
  const f = useF(), a = k01(f, de, 26), b = k01(f, de + 13, 24), c = k01(f, de + 24, 24), net = (k: number, n = 14) => ({ opacity: k, filter: k < 1 ? `blur(${(1 - k) * n}px)` : undefined });
  return (
    <div style={{ position: "absolute", left: G - 6, top: 470, transform: "translateY(-50%)", fontFamily: "Figtree", color: "#2a2422" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 30, ...net(a, 18) }}><Img src={staticFile("logo/omega-noir.png")} style={{ width: 132, height: 132 }} /><span style={{ fontSize: 148, fontWeight: 600, letterSpacing: "-0.055em", lineHeight: 1 }}>Omega</span></div>
      <div style={{ fontSize: 46, fontWeight: 500, letterSpacing: "-0.028em", lineHeight: 1.28, margin: "38px 0 0 8px", color: "#4d423d", ...net(b) }}>Les agents font le travail.<br />Vous gardez la main.</div>
      <div style={{ display: "flex", alignItems: "center", gap: 34, margin: "50px 0 0 6px", ...net(c) }}>
        <div style={{ height: 92, padding: "0 44px", borderRadius: 46, display: "flex", alignItems: "center", color: "#fff", fontSize: 38, fontWeight: 600, letterSpacing: "-0.022em", background: "linear-gradient(180deg, rgb(255 255 255 / .2), transparent 80%), linear-gradient(180deg, #ff8a4c, #fb5a1c 70%)", boxShadow: "inset 0 2px 1.5px rgb(255 255 255 / .65), inset 0 -3px 6px rgb(130 30 0 / .18), 0 24px 44px -18px rgb(240 80 20 / .75)" }}>Réserver un appel</div>
        <span style={{ fontSize: 40, fontWeight: 560, letterSpacing: "-0.025em" }}>omegaai.fr</span>
      </div>
    </div>
  );
};
const Textes: React.FC = () => (
  <>
    <Phrase x={G} y={318} a={PLONGE - 1} taille={88} inter={1.12} couleur="#fffaf5" ombre="0 2px 30px rgb(60 20 8 / .35)" lignes={[{ t: "La fin du mois", de: 16 }, { t: "commence le premier.", de: 34 }]} />
    <Plan de={J} duree={FIN} nom="mots de la journée">
      <Phrase x={G} y={540} a={PLI + 2} lignes={["Une vente.", "Un achat.", "Un virement.", "Une livraison."].map((t, i) => ({ t, de: i * PAS + 5, palit: i < 3 ? (i + 1) * PAS + 4 : undefined }))} />
      <Phrase x={G} y={540} taille={58} attente={OUVRE + 2} a={FIN - 5} lignes={[{ t: "Votre journée", de: OUVRE }, { t: "devient une page.", de: OUVRE + 29 }]} />
    </Plan>
    <Plan de={MO} duree={T.fin} nom="mots du mois">
      <Phrase x={G} y={540} taille={58} attente={18} a={T.tranche - 6} lignes={[{ t: "Votre mois", de: 16 }, { t: "devient un solde.", de: T.solde + 8 }]} />
      <Phrase x={G} y={540} taille={58} a={T.macro - 3} lignes={[{ t: "Neuf lignes sur", de: T.range + 6 }, { t: "douze sont déjà", de: T.range + 14 }, { t: "rapprochées.", de: T.range + 22 }]} />
      <Phrase x={212} y={150} a={T.deux - 14} lignes={[{ t: "Les trois autres vous attendent.", de: T.macro + 14 }]} />
      <Phrase x={G} y={400} taille={112} inter={1.08} a={T.ouvre + 118} lignes={[{ t: "Le mois est prêt.", de: T.ouvre + 32 }, { t: "Vous aussi.", de: T.ouvre + 61 }]} />
      <Signature de={T.ouvre + 126} />
    </Plan>
  </>
);
export const Omega6: React.FC = () => <AvecCharte charte="ref6"><AbsoluteFill style={{ background: "#f8f6f4" }}><Toile scene={film} rapide={RAPIDE} /><Textes /></AbsoluteFill></AvecCharte>;
