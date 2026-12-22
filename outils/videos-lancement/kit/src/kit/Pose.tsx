import React from "react";
import { AbsoluteFill, useVideoConfig } from "remotion";
import { Mots } from "./Mots";
import { useCharte, useF } from "./theme";

/**
 * LE CALME. Ce fichier répond au refus du 22/12 : un fond, un objet, une phrase, et le temps de lire.
 * Règles complètes : haut de FINITIONS.md.
 */

/** Quatre teintes voisines par ambiance : ciel, clarté, reflet, sol. L'objet se colore avec les mêmes. */
export const LUMIERES = {
  /** papier chaud (réf. 1) */ papier: ["#f1efe9", "#fdfcf9", "#f7e9e4", "#ebe8df"],
  /** ciel très flou au-dessus d'une prairie (réf. 2 et 3) */ matin: ["#e2ebef", "#fbfcfb", "#c3d7e2", "#d3dfc6"],
  /** fin de journée, pêche et lilas (réf. 4) */ soir: ["#f5d9c6", "#fdf3ea", "#e3cbd3", "#eec3a6"],
  /** papier rosé (réf. 5) */ rose: ["#f3ebe8", "#fdfaf8", "#eed9d5", "#e8dcd8"],
  /** bleu pâle, crème, rose (réf. 6) */ aube: ["#dde8f1", "#f8f3ea", "#f3e0df", "#c9dcec"],
} as const;

/**
 * Fond lumineux et uni à l'œil : quatre nappes très larges, aucun détail, aucune strie. Il dérive d'une
 * trentaine de pixels en dix secondes : assez pour vivre, trop peu pour se remarquer.
 */
export const Lumiere: React.FC<{ nom?: keyof typeof LUMIERES; children?: React.ReactNode }> = ({ nom = "matin", children }) => {
  const f = useF(), [ciel, clair, reflet, sol] = LUMIERES[nom], a = f / 300, dx = Math.sin(a * 1.1) * 1.6, dy = Math.cos(a * 0.8) * 1.2;
  const nappe = (x: number, y: number, rx: number, ry: number, c: string) => `radial-gradient(${rx}% ${ry}% at ${x + dx}% ${y + dy}%, ${c} 0%, ${c}e6 18%, ${c}b0 36%, ${c}66 56%, ${c}24 78%, ${c}00 100%)`;
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <AbsoluteFill style={{ background: [nappe(56, 40, 96, 78, clair), nappe(2 - dx, 4, 82, 70, reflet), nappe(12, 116, 96, 58, sol), nappe(104, 108 - dy, 78, 58, sol), ciel].join(", ") }} />
      {/* poussière fixe, invisible : elle évite les paliers de couleur dans la vidéo compressée */}
      <AbsoluteFill style={{ opacity: 0.035, mixBlendMode: "multiply" }}><svg width="100%" height="100%"><filter id="poussiere"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="1" seed="4" /><feColorMatrix type="saturate" values="0" /></filter><rect width="100%" height="100%" filter="url(#poussiere)" /></svg></AbsoluteFill>
      {children}
    </AbsoluteFill>
  );
};

/** Durée d'affichage d'une phrase, en images base 30 : assez pour la lire deux fois (quatre mots par seconde), 1,6 s au moins. */
export const tempsDeLecture = (phrase: string) => Math.max(48, Math.round((phrase.trim().split(/\s+/).length / 4) * 2 * 30));

/**
 * La phrase du film. Toujours au même endroit, toujours la même entrée : c'est l'objet qui change, pas elle.
 * place : "bas" (sous l'objet), "gauche" ou "droite" (à côté), "centre" (seule à l'écran).
 */
export const Phrase: React.FC<{ texte: string; de: number; a?: number; place?: "bas" | "gauche" | "droite" | "centre"; taille?: number }> = ({ texte, de, a, place = "bas", taille }) => {
  const { width, height } = useVideoConfig(), charte = useCharte(), t = taille ?? (place === "centre" ? 84 : 52);
  const pos: React.CSSProperties = place === "bas" ? { left: 0, width, bottom: 96, display: "flex", justifyContent: "center" }
    : place === "centre" ? { left: 0, top: 0, width, height, display: "flex", alignItems: "center", justifyContent: "center" }
    : { top: 0, height, display: "flex", alignItems: "center", ...(place === "gauche" ? { left: 140 } : { right: 140 }) };
  return <div style={{ position: "absolute", ...pos }}><Mots de={de} a={a ?? de + tempsDeLecture(texte) + 12} taille={t} police={charte.titre} aligne={place === "droite" || place === "gauche" ? "left" : "center"} couleur="#1b1b1d" graisse={550} morceaux={[texte]} mode="mot" sortie="flou" chasse={-0.03} /></div>;
};
