import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { Tuile } from "../../kit/Objets";
import { alpha, C, E, Main5, melange, mix, Pellicule, Phrase, q, ROUGE, useT } from "./base5";

/** Le mur de fenêtres identiques, calculé en 3D (decor/mur.py), à 60 images par seconde. */
const Suite: React.FC<{ nom: string; n: number; max: number }> = ({ nom, n, max }) => <Img src={staticFile(`decor/omega5/${nom}/${String(Math.max(0, Math.min(max, Math.round(n)))).padStart(4, "0")}.webp`)} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />;
export const N_OUV = 401, N_FIN = 320, FIN0 = 30.95;

/** 0 → 6,7 s. Le logiciel standard ; la plaque rouge qui n'y entre pas ; le mur s'écarte. */
export const Ouverture: React.FC = () => {
  const t = useT(), jour = q(t, 5.4, 0.9, E.doux), o = 1 - q(t, 6.46, 0.12, (x) => x), L1 = ["Un ", "logiciel ", "standard ", "est ", "fait ", "pour ", "tout ", "le ", "monde."], ombre = "0 2px 30px rgba(0,0,0,.55)";
  return (<AbsoluteFill style={{ opacity: o }}>
    <Suite nom="ouverture" n={t * 60} max={N_OUV} />
    <AbsoluteFill style={{ opacity: 1 - jour, background: t < 2.7 ? "linear-gradient(0deg,rgba(3,6,8,.78) 0%,rgba(3,6,8,.4) 22%,rgba(3,6,8,0) 48%)" : "linear-gradient(90deg,rgba(3,6,8,.82) 0%,rgba(3,6,8,.62) 30%,rgba(3,6,8,0) 62%)" }} />
    <AbsoluteFill style={{ opacity: 1 - jour, background: "radial-gradient(75% 80% at 50% 50%, rgba(0,0,0,0) 50%, rgba(0,0,0,.5) 100%)" }} />
    <Pellicule force={0.13 * (1 - jour)} />
    {t < 2.7 ? <Phrase x={960} cap={884} taille={58} couleur="#fff" ombre={ombre} mots={L1.map((m, i) => ({ t: m, de: 0.35 + i * 0.133 }))} /> : <>
      <Phrase x={120} cap={404} taille={104} aligne="left" couleur="#fff" ombre={ombre} mots={[{ t: "Donc ", de: 2.84, a: 4.98 }, { t: "jamais", de: 2.97, a: 5.01 }]} />
      <Phrase x={120} cap={520} taille={104} aligne="left" couleur="#fff" ombre={ombre} mots={[{ t: "vraiment ", de: 3.42, a: 5.04 }]} />
      <Phrase x={120} cap={636} taille={104} aligne="left" couleur="#fff" ombre={ombre} mots={[{ t: "pour ", de: 3.62, a: 5.07 }, { t: "vous.", de: 3.76, a: 5.1 }]} /></>}
  </AbsoluteFill>);
};

/** 30,95 → 36,2 s. La tuile entre exactement. */
export const Fin: React.FC = () => {
  const t = useT(), nuit = 1 - q(t, FIN0, 0.5, E.doux), noir = q(t, 35.55, 0.55, E.doux), b = q(t, 32.75, 0.55), clic = 34.35, app = q(t, clic - 0.05, 0.05, E.jet) * (1 - q(t, clic + 0.02, 0.12, E.doux)), plein = q(t, clic + 0.02, 0.42, E.jet), of = q(t, 33.0, 0.4), u = q(t, 33.3, 0.4), ombre = "0 2px 34px rgba(0,0,0,.6)";
  return (<AbsoluteFill style={{ background: "#080709" }}>
    <Suite nom="fin" n={(t - FIN0) * 60} max={N_FIN} />
    <AbsoluteFill style={{ background: "linear-gradient(90deg,rgba(4,5,7,.9) 0%,rgba(4,5,7,.74) 34%,rgba(4,5,7,0) 66%)" }} />
    <AbsoluteFill style={{ background: "radial-gradient(70% 80% at 62% 48%, rgba(0,0,0,0) 50%, rgba(0,0,0,.55) 100%)" }} />
    <Pellicule force={0.12} />
    <AbsoluteFill style={{ opacity: nuit, background: "radial-gradient(38% 62% at 90% 40%, #a00a22 0%, #4a0410 44%, rgba(8,7,9,0) 100%), #080709" }} />
    <Phrase x={120} cap={338} taille={100} aligne="left" couleur="#fff" ombre={ombre} mots={[{ t: "L’ERX ", de: 31.86 }, { t: "réglé", de: 31.99 }]} />
    <Phrase x={120} cap={450} taille={100} aligne="left" couleur="#fff" ombre={ombre} mots={[{ t: "sur ", de: 32.12 }, { t: "votre", de: 32.25 }]} />
    <Phrase x={120} cap={562} taille={100} aligne="left" couleur="#fff" ombre={ombre} mots={[{ t: "entreprise.", de: 32.38 }]} />
    <div style={{ position: "absolute", left: 120, top: 706, height: 96, display: "flex", alignItems: "center", gap: 20, padding: "0 14px 0 20px", borderRadius: 60, overflow: "hidden", background: "#fff", fontFamily: "'Inter', sans-serif", fontWeight: 600, fontSize: 37, letterSpacing: "-0.04em", color: melange(C.encre, "#ffffff", q(plein, 0.3, 0.4, E.doux)), opacity: Math.min(1, b * 1.6), transform: `translateY(${(1 - b) * 40}px) scale(${1 - 0.04 * app})`, filter: b < 0.96 ? `blur(${(1 - b) * 9}px)` : undefined, boxShadow: `0 20px 60px rgba(0,0,0,.45), 0 10px 60px ${alpha(ROUGE, 0.5 * plein)}` }}>
      <div style={{ position: "absolute", left: 330, top: 60, width: 0, height: 0 }}><div style={{ position: "absolute", left: -560 * plein, top: -560 * plein, width: 1120 * plein, height: 1120 * plein, borderRadius: 999, background: ROUGE }} /></div>
      <span style={{ position: "relative" }}><Tuile taille={56} eclat={0} /></span><span style={{ position: "relative" }}>Réserver un appel</span>
      <span style={{ position: "relative", height: 68, borderRadius: 50, display: "inline-flex", alignItems: "center", padding: "0 26px", fontSize: 33, color: melange(ROUGE, "#ffffff", q(plein, 0.3, 0.4, E.doux)), background: plein > 0.5 ? "rgba(255,255,255,.2)" : alpha(ROUGE, 0.1), opacity: of, transform: `scale(${0.7 + 0.3 * of})` }}>Offert</span>
    </div>
    <div style={{ position: "absolute", left: 146, top: 838, fontFamily: "'Inter', sans-serif", fontWeight: 500, fontSize: 33, letterSpacing: "-0.03em", color: "rgba(255,255,255,.78)", opacity: u, transform: `translateY(${(1 - u) * 16}px)`, filter: u < 0.96 ? `blur(${(1 - u) * 6}px)` : undefined }}>omegaai.fr</div>
    <Main5 cle={[[33.6, 860, 1120], [34.2, 442, 762], [34.6, 442, 760], [35.6, 470, 800]]} clics={[clic]} de={33.65} a={35.3} taille={62} blanc />
    <AbsoluteFill style={{ background: "#000", opacity: noir }} />
  </AbsoluteFill>);
};
