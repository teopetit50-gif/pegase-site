import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { Tuile } from "../../kit/Objets";
import { alpha, C, E, Main5, melange, Phrase, q, ROUGE, useT } from "./base5";

/** Le mur de fenêtres identiques, calculé en 3D (decor/mur.py), à 60 images par seconde. */
const Suite: React.FC<{ nom: string; n: number; max: number }> = ({ nom, n, max }) => <Img src={staticFile(`decor/omega5/${nom}/${String(Math.max(0, Math.min(max, Math.round(n)))).padStart(4, "0")}.webp`)} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />;
export const N_OUV = 472, N_FIN = 320, FIN0 = 30.95;

/** 0 → 7,8 s. Une lumière de matin sur le logiciel standard ; la plaque rouge qui n'y entre pas ; le mur s'écarte et la laisse seule. */
export const Ouverture: React.FC = () => {
  const t = useT(), jour = q(t, 5.4, 0.9, E.doux), o = 1 - q(t, 7.74, 0.12, (x) => x), L1 = ["Un ", "logiciel ", "standard ", "est ", "fait ", "pour ", "tout ", "le ", "monde."], ombre = "0 0 26px rgba(249,247,245,.95), 0 0 60px rgba(249,247,245,.8)";
  if (o <= 0) return null;
  return (<AbsoluteFill style={{ opacity: o }}>
    <Suite nom="ouverture" n={t * 60} max={N_OUV} />
    <AbsoluteFill style={{ opacity: 1 - jour, background: t < 2.7 ? "linear-gradient(225deg,#fdfcfb 0%,#fdfcfb 16%,rgba(252,251,250,.9) 21%,rgba(252,251,250,.34) 29%,rgba(252,251,250,0) 40%), linear-gradient(0deg,rgba(248,246,244,.96) 0%,rgba(248,246,244,.86) 20%,rgba(248,246,244,0) 50%)" : "linear-gradient(90deg,rgba(248,246,244,.95) 0%,rgba(248,246,244,.84) 30%,rgba(248,246,244,0) 58%)" }} />
    {t < 2.7 ? <Phrase x={960} cap={884} taille={58} ombre={ombre} mots={L1.map((m, i) => ({ t: m, de: 0.35 + i * 0.133 }))} /> : <>
      <Phrase x={120} cap={404} taille={104} aligne="left" ombre={ombre} mots={[{ t: "Donc ", de: 2.84, a: 4.98 }, { t: "jamais", de: 2.97, a: 5.01 }]} />
      <Phrase x={120} cap={520} taille={104} aligne="left" ombre={ombre} mots={[{ t: "vraiment ", de: 3.42, a: 5.04 }]} />
      <Phrase x={120} cap={636} taille={104} aligne="left" ombre={ombre} mots={[{ t: "pour ", de: 3.62, a: 5.07 }, { t: "vous.", de: 3.76, a: 5.1 }]} /></>}
  </AbsoluteFill>);
};

/** 30,95 → 36,2 s. La tuile entre exactement. */
export const Fin: React.FC = () => {
  const t = useT(), feuille = 1 - q(t, FIN0, 0.36, E.doux), b = q(t, 32.75, 0.55), clic = 34.35, app = q(t, clic - 0.05, 0.05, E.jet) * (1 - q(t, clic + 0.02, 0.12, E.doux)), plein = q(t, clic + 0.02, 0.42, E.jet), of = q(t, 33.0, 0.4), u = q(t, 33.3, 0.4), ombre = "0 0 26px rgba(249,247,245,.95), 0 0 60px rgba(249,247,245,.8)";
  return (<AbsoluteFill style={{ background: "#f4f2f0" }}>
    <Suite nom="fin" n={(t - FIN0) * 60} max={N_FIN} />
    <AbsoluteFill style={{ background: "linear-gradient(90deg,rgba(248,246,244,.95) 0%,rgba(248,246,244,.86) 34%,rgba(248,246,244,0) 62%)" }} />
    <AbsoluteFill style={{ opacity: feuille, background: "linear-gradient(180deg,#ffffff,#f4f2f0)" }} />
    <Phrase x={120} cap={338} taille={100} aligne="left" ombre={ombre} mots={[{ t: "L’ERX ", de: 32.0 }, { t: "réglé", de: 32.12 }]} />
    <Phrase x={120} cap={450} taille={100} aligne="left" ombre={ombre} mots={[{ t: "sur ", de: 32.24 }, { t: "votre", de: 32.36 }]} />
    <Phrase x={120} cap={562} taille={100} aligne="left" ombre={ombre} mots={[{ t: "entreprise.", de: 32.48 }]} />
    <div style={{ position: "absolute", left: 120, top: 706, height: 96, display: "flex", alignItems: "center", gap: 20, padding: "0 14px 0 20px", borderRadius: 60, overflow: "hidden", background: "#fff", fontFamily: "'Inter', sans-serif", fontWeight: 600, fontSize: 37, letterSpacing: "-0.04em", color: melange(C.encre, "#ffffff", q(plein, 0.3, 0.4, E.doux)), opacity: Math.min(1, b * 1.6), transform: `translateY(${(1 - b) * 40}px) scale(${1 - 0.04 * app})`, filter: b < 0.96 ? `blur(${(1 - b) * 9}px)` : undefined, boxShadow: `0 0 0 1px rgba(24,24,32,.05), 0 3px 8px rgba(40,20,26,.08), 0 30px 54px -18px rgba(40,20,26,${0.34 * (1 - plein)}), 0 26px 50px -16px ${alpha(ROUGE, 0.45 * plein)}` }}>
      <div style={{ position: "absolute", left: 330, top: 60, width: 0, height: 0 }}><div style={{ position: "absolute", left: -560 * plein, top: -560 * plein, width: 1120 * plein, height: 1120 * plein, borderRadius: 999, background: ROUGE }} /></div>
      <span style={{ position: "relative" }}><Tuile taille={56} eclat={0} /></span><span style={{ position: "relative" }}>Réserver un appel</span>
      <span style={{ position: "relative", height: 68, borderRadius: 50, display: "inline-flex", alignItems: "center", padding: "0 26px", fontSize: 33, color: melange(ROUGE, "#ffffff", q(plein, 0.3, 0.4, E.doux)), background: plein > 0.5 ? "rgba(255,255,255,.2)" : alpha(ROUGE, 0.1), opacity: of, transform: `scale(${0.7 + 0.3 * of})` }}>Offert</span>
    </div>
    <div style={{ position: "absolute", left: 146, top: 834, fontFamily: "'Inter', sans-serif", fontWeight: 500, fontSize: 40, letterSpacing: "-0.03em", color: C.gris2, opacity: u, transform: `translateY(${(1 - u) * 16}px)`, filter: u < 0.96 ? `blur(${(1 - u) * 6}px)` : undefined }}>omegaai.fr</div>
    <Main5 cle={[[33.6, 860, 1120], [34.2, 442, 762], [34.6, 442, 760], [35.6, 470, 800]]} clics={[clic]} de={33.65} a={35.3} taille={62} />
  </AbsoluteFill>);
};
