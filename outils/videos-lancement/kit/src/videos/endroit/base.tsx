import React from "react";
import { TITRE } from "../extrait/Extrait";
import { borne } from "../extrait/base";
import { M, useI } from "../film/pieces";
import { Cle } from "../film/produit";
import { useT } from "../travail/base";

/**
 * FILM 2, « TOUT AU MÊME ENDROIT ». Même langage que le film modèle (travail/) : ses trajets, ses phrases, ses fenêtres. Seuls l'histoire et les écrans changent.
 * Une seule horloge, `t`, en images à 30 i/s depuis le début. RÈGLE DU REPOS : posé = zéro pixel de mouvement.
 * Le fil : « Combien doit-on payer ce mois-ci ? ». 32 000 + 24 400 + 12 000 = 68 400 €, cherchés à la main, puis lus dans la fenêtre.
 */
export const F = { dirigez: 0, question: 56, demandez: 142, outils: 268, somme: 402, mois: 500, meme: 562, voici: 624, groupe: 705, reponse: 889, personne: 1077, logo: 1137, fin: 1301 };

/** Ce qu'on tape : lettre par lettre, avec la barre qui attend. `fin` : l'instant où l'outil remplace la saisie par son résultat. */
export const Saisie: React.FC<{ x: number; y: number; t: number; c?: string; de: number; v: string; pas?: number; g?: number; a?: "g" | "d"; fin?: number }> = ({ x, y, t: c, c: teinte = "#2a1f18", de, v, pas = 0.8, g = 500, a = "g", fin = 1e9 }) => {
  const t = useT(), n = Math.max(0, Math.min(v.length, Math.floor((t - de) / pas) + 1)), ecrit = t > de - 3 && t < Math.min(fin, de + (v.length + 4) * pas);
  return <div style={{ position: "absolute", left: x, top: y, transform: `translate(${a === "g" ? "0" : "-100%"},-50%)`, fontSize: c, fontWeight: g, letterSpacing: "-.015em", lineHeight: 1.25, whiteSpace: "pre", color: teinte, display: "flex", alignItems: "center" }}>{t >= fin ? "" : v.slice(0, n)}{ecrit && <i style={{ width: Math.max(1.2, c * 0.11), height: c * 1.16, marginLeft: c * 0.12, borderRadius: 1, background: "#f07a42" }} />}</div>;
};
/** Un titre au-dessus d'une fenêtre, remplacé par le suivant en cinq images. */
export const Haut: React.FC<{ de: number; a: number; mots: string[]; pas?: number; cle: string; q: number }> = ({ de, a, mots, pas = 3.2, cle, q }) => {
  const t = useI(), s = borne((t - a) / 5); if (t < de - 1 || t > a + 5) return null;
  return <div style={{ position: "absolute", left: 0, width: 1280, top: 44, height: 64, display: "flex", alignItems: "center", justifyContent: "center", gap: 12, fontSize: 46, ...TITRE, color: "#111214", opacity: 1 - s, transform: `translateY(${-18 * s * s}px)` }}><span style={{ display: "flex", gap: 9.5 }}>{mots.map((m, k) => <M key={m} de={de + k * pas} dy={20}>{m}</M>)}</span><Cle de={de + q} t={46}>{cle}</Cle></div>;
};
