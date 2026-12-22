import React from "react";
import { Easing } from "remotion";
import { useCharte, useF } from "../../kit/theme";
/**
 * Le texte de la vidéo : chaque mot se met au point sur place (flou puis net), sans monter. `eteint` : le mot est déjà là, en gris très clair, et s'éclaire à son tour.
 * `lignes` : un tableau de lignes, chacune avec son image d'arrivée.
 */
export type Ligne = { t: string; de: number; /** image où la ligne repasse au second plan */ palit?: number; serif?: boolean };
const lim = (x: number) => Math.min(1, Math.max(0, x)), vers = Easing.bezier(0.2, 0.7, 0.2, 1);
export const Phrase: React.FC<{ lignes: Ligne[]; x: number; y: number; a?: number; taille?: number; couleur?: string; inter?: number; ombre?: string; ancre?: "haut" | "milieu"; attente?: number; centre?: boolean }> = ({ lignes, x, y, a = 9999, taille = 68, couleur = "#2a2422", inter = 1.2, ombre, ancre = "milieu", attente, centre }) => {
  const f = useF(), ch = useCharte(), s = vers(lim((f - a) / 7)); if (s >= 1) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(${centre ? "-50%" : "0"}, ${ancre === "milieu" ? "-50%" : "0"})`, textAlign: centre ? "center" : "left", fontFamily: ch.titre, fontWeight: 600, fontSize: taille, letterSpacing: "-0.04em", lineHeight: inter, color: couleur, textShadow: ombre, whiteSpace: "nowrap", opacity: 1 - s, filter: s > 0 ? `blur(${s * 12}px)` : undefined }}>
      {lignes.map((l, j) => (
        <div key={j} style={l.serif ? { fontFamily: "'Instrument Serif', serif", fontWeight: 400, letterSpacing: "-0.03em" } : undefined}>
          {l.t.split(" ").map((m, i) => {
            const k = vers(lim((f - l.de - i * 2.6) / 11)), pre = attente !== undefined ? vers(lim((f - attente - i * 1.5) / 12)) * 0.2 : 0, p = l.palit === undefined ? 1 : 1 - 0.62 * vers(lim((f - l.palit) / 10));
            return <span key={i} style={{ display: "inline-block", whiteSpace: "pre", opacity: Math.max(pre, k * p), filter: k < 1 && pre === 0 ? `blur(${(1 - k) * taille * 0.12}px)` : undefined, transform: k < 1 && pre === 0 ? `translateX(${(1 - k) * taille * 0.1}px)` : undefined }}>{m}{i < l.t.split(" ").length - 1 ? " " : ""}</span>;
          })}
        </div>
      ))}
    </div>
  );
};
