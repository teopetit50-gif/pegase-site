import React from "react";
import { arrive, borne } from "../extrait/base";
import { TITRE } from "../extrait/Extrait";
import { M, useI } from "../film/pieces";
import { Cle } from "../film/produit";

/**
 * « DEMANDEZ. » Une seule horloge, `t`, en images à 30 i/s depuis le début du film (useI la donne). Trajets, titres et fin : ceux du film modèle (travail/).
 * RÈGLE DU REPOS : posé veut dire immobile. Seul bouge ce qui travaille : une lettre, un mot de la réponse, un curseur.
 */
export const G = { pose: 0, collegue: 56, cherche: 172, crois: 320, si: 418, voici: 484, demande: 565, reponse: 725, combien: 984, solde: 1068, arrete: 1210, logo: 1274, appel: 1368, fin: 1462 };

/** Un titre au centre, au-dessus d'une fenêtre. */
export const Haut: React.FC<{ de: number; a: number; mots: [string, number][]; cle?: string; q?: number; y?: number }> = ({ de, a, mots, cle, q = 0, y = 44 }) => { const t = useI(), s = borne((t - a) / 5); return t < de - 1 || t > a + 5 ? null : <div style={{ position: "absolute", left: 0, width: 1280, top: y, height: 64, display: "flex", alignItems: "center", justifyContent: "center", gap: 12, fontSize: 46, ...TITRE, color: "#111214", opacity: 1 - s, transform: `translateY(${-18 * s * s}px)` }}><span style={{ display: "flex", gap: 9.5 }}>{mots.map(([m, d]) => <M key={m} de={de + d} dy={20}>{m}</M>)}</span>{cle && <Cle de={de + q} t={46}>{cle}</Cle>}</div>; };
/** Ce qu'on tape : lettre par lettre, avec la barre qui attend. */
export const Saisie: React.FC<{ x: number; y: number; t: number; c?: string; de: number; v: string; pas?: number; g?: number }> = ({ x, y, t: c, c: teinte = "#2a1f18", de, v, pas = 0.9, g = 500 }) => {
  const t = useI(), n = Math.max(0, Math.min(v.length, Math.floor((t - de) / pas) + 1)), ecrit = t > de - 4 && t < de + (v.length + 4) * pas;
  return <div style={{ position: "absolute", left: x, top: y, transform: "translateY(-50%)", fontSize: c, fontWeight: g, letterSpacing: "-.02em", lineHeight: 1.25, whiteSpace: "pre", color: teinte, display: "flex", alignItems: "center" }}>{v.slice(0, n)}{ecrit && <i style={{ width: Math.max(1.2, c * 0.11), height: c * 1.16, marginLeft: c * 0.12, borderRadius: 1, background: "#f07a42" }} />}</div>;
};
/** Une bulle arrive d'un coup, puis ne bouge plus. */
export const surgit = (t: number, de: number) => ({ o: borne((t - de + 0.4) / 2), e: arrive(t, de, 9) });
