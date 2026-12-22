import React from "react";
import { C, E, melange, p, useCharte, useF } from "./theme";

/** Un morceau de phrase : du texte, du texte en accent, ou un élément (pilule, icône). */
export type Morceau = string | { t: string; accent?: boolean; couleur?: string } | { el: React.ReactNode; poids?: number };

type Props = {
  morceaux: Morceau[];
  /** image de départ, image de sortie (facultative) */ de: number; a?: number;
  taille?: number; graisse?: number; couleur?: string; police?: string; chasse?: number;
  /** images entre deux lettres */ cadence?: number; duree?: number;
  /** "monte" : les lettres montent sous un masque (titres). "tape" : saisie avec bloc curseur, lettres colorées qui se posent. */
  mode?: "monte" | "tape"; bloc?: boolean; interligne?: number; style?: React.CSSProperties; aligne?: "center" | "left";
};

/**
 * Le titre de la DA. Chaque lettre monte de sous la ligne de base, floue puis nette, en vague.
 * Sauts de ligne : "\n" dans une chaîne. Les éléments (pilules) entrent à leur tour dans la même vague.
 */
export const Mots: React.FC<Props> = ({ morceaux, de, a, taille = 84, graisse = 600, couleur = C.encre, police, chasse = -0.045, cadence, duree = 13, mode = "monte", bloc = true, interligne = 1.16, style, aligne = "center" }) => {
  const f = useF(), charte = useCharte();
  const cad = cadence ?? (mode === "tape" ? 1.05 : 0.62);
  let n = 0;
  const total = morceaux.reduce((s, m) => s + (typeof m === "string" ? m.length : "t" in m ? m.t.length : m.poids ?? 3), 0);
  const sortie = (i: number) => (a === undefined ? 0 : p(f, a + i * 0.22, 9, E.sortie));
  const lignes: React.ReactNode[][] = [[]];
  const curseurVisible = mode === "tape" && bloc && f >= de && (f < de + total * cad + 4 || Math.floor((f - de) / 9) % 2 === 0) && (a === undefined || f < a);
  const tapee = Math.min(total - 1, Math.floor((f - de) / cad));
  const Bloc = <span style={{ position: "absolute", left: "100%", top: "50%", width: 0.4 * taille, height: 0.92 * taille, marginLeft: 0.07 * taille, marginTop: -0.46 * taille, background: couleur }} />;

  const lettre = (ch: string, i: number, coul: string, cle: string) => {
    const d = de + i * cad;
    const s = sortie(i);
    if (mode === "tape") {
      const v = f >= d ? 1 : 0;
      const pose = p(f, d + 1, 15, E.doux);
      return <span key={cle} style={{ position: "relative", display: "inline-block", whiteSpace: "pre" }}><span style={{ opacity: v * (0.35 + 0.65 * p(f, d, 4)) * (1 - s), color: melange(couleur === C.blanc ? "#ff6a5c" : charte.accent, coul.startsWith("#") ? coul : couleur, pose), filter: s ? `blur(${s * 8}px)` : undefined }}>{ch}</span>{curseurVisible && i === tapee ? Bloc : null}</span>;
    }
    const t = p(f, d, duree);
    const flou = (1 - t) * 0.1 * taille + s * 0.14 * taille;
    return (
      <span key={cle} style={{ display: "inline-block", whiteSpace: "pre", color: coul, opacity: Math.min(1, t * 2.2) * (1 - s), transform: `translateY(${(1 - t) * 0.95 * taille + s * 0.3 * taille}px)`, filter: flou > 0.25 ? `blur(${flou * 0.55}px)` : undefined }}>{ch}</span>
    );
  };

  morceaux.forEach((m, im) => {
    if (typeof m !== "string" && "el" in m) {
      const i = n; n += m.poids ?? 3;
      const t = p(f, de + i * cad, duree + 3), s = sortie(i);
      lignes[lignes.length - 1].push(
        <span key={`e${im}`} style={{ display: "inline-flex", verticalAlign: "middle", margin: `0 ${0.14 * taille}px`, opacity: Math.min(1, t * 1.8) * (1 - s), transform: `translateY(${-0.05 * taille + (1 - t) * 0.35 * taille}px) scale(${0.72 + 0.28 * t})`, filter: 1 - t + s > 0.02 ? `blur(${(1 - t + s) * 12}px)` : undefined }}>{m.el}</span>,
      );
      return;
    }
    const txt = typeof m === "string" ? m : m.t;
    let mot: React.ReactNode[] = [];
    const vider = (k: string) => { if (mot.length) lignes[lignes.length - 1].push(<span key={k} style={{ display: "inline-block", whiteSpace: "nowrap", clipPath: mode === "monte" ? "inset(-60% -30% -3% -30%)" : undefined }}>{mot}</span>); mot = []; };
    [...txt].forEach((ch, j) => {
      const i = n++;
      if (ch === "\n") { vider(`m${im}-${j}`); lignes.push([]); return; }
      const coul = typeof m === "string" ? couleur : m.couleur ?? (m.accent ? charte.accent : couleur);
      mot.push(lettre(ch, i, coul, `${im}-${j}`));
      if (ch === " ") vider(`m${im}-${j}`);
    });
    vider(`m${im}-fin`);
  });

  return (
    <div style={{ fontFamily: police ?? charte.titre, fontSize: taille, fontWeight: graisse, letterSpacing: `${chasse}em`, lineHeight: interligne, color: couleur, textAlign: aligne, whiteSpace: "nowrap", ...style }}>
      {lignes.map((l, i) => (
        <div key={i}>
          {l}
        </div>
      ))}
    </div>
  );
};
