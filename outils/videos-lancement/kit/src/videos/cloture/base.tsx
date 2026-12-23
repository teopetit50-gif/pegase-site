import { Check } from "lucide-react";
import React from "react";
import { borne } from "../extrait/base";
import { TITRE } from "../extrait/Extrait";
import { M, useI } from "../film/pieces";
import { Cle } from "../film/produit";

/**
 * FILM 6, « LA CLÔTURE ». Le langage est celui du film modèle (../travail) : mêmes trajets, même repos, tout sur blanc.
 * L'histoire est dans decoupages/6.md. Une seule horloge, en images à 30 i/s depuis le début du film.
 */
export const F = { mois: 0, banque: 66, cherche: 200, recule: 352, attend: 452, voici: 530, facture: 611, suite: 863, rien: 979, sait: 1041, aussi: 1143, logo: 1205, appel: 1299, fin: 1369 };

/** Le titre au-dessus d'un écran : des mots, puis le bloc orange ; remplacé par le suivant. */
export const Haut: React.FC<{ de: number; a: number; mots: [string, number][]; cle?: string; q?: number }> = ({ de, a, mots, cle, q = 0 }) => {
  const t = useI(), s = borne((t - a) / 5);
  return t < de - 1 || t > a + 5 ? null : <div style={{ position: "absolute", left: 0, width: 1280, top: 44, height: 64, display: "flex", alignItems: "center", justifyContent: "center", gap: 12, fontSize: 46, ...TITRE, color: "#111214", opacity: 1 - s, transform: `translateY(${-18 * s * s}px)` }}>
    <span style={{ display: "flex", gap: 9.5 }}>{mots.map(([m, d]) => <M key={m} de={de + d} dy={20}>{m}</M>)}</span>{cle && <Cle de={de + q} t={46}>{cle}</Cle>}</div>;
};
/** Ce qu'on tape, lettre par lettre ; la barre n'existe que pendant la frappe. */
export const Saisie: React.FC<{ x: number; y: number; t: number; c: string; de: number; v: string; g?: number; pas?: number }> = ({ x, y, t: c, c: teinte, de, v, g = 500, pas = 0.62 }) => {
  const t = useI(), n = Math.max(0, Math.min(v.length, Math.floor((t - de) / pas) + 1)), ecrit = t > de - 2 && t < de + (v.length + 2) * pas;
  return <div style={{ position: "absolute", left: x, top: y, transform: "translateY(-50%)", fontSize: c, fontWeight: g, letterSpacing: "-.02em", lineHeight: 1.25, whiteSpace: "pre", color: teinte, display: "flex", alignItems: "center" }}>{v.slice(0, n)}{ecrit && <i style={{ width: 1.6, height: c * 1.16, marginLeft: 2, borderRadius: 1, background: teinte }} />}</div>;
};
/** Une coche faite à la main dans un tableur : elle est là, ou elle n'y est pas. */
export const Coche: React.FC<{ x: number; y: number; de: number }> = ({ x, y, de }) => { const t = useI(); return <Check size={19} strokeWidth={2.6} color="#ef7a3c" style={{ position: "absolute", left: x - 9.5, top: y - 9.5, opacity: borne((t - de) / 1.2) }} />; };
/** L'écran d'un autre outil, dessiné : il n'a pas l'air d'Omega. */
export const Ecran: React.FC<{ x: number; y: number; l: number; h: number; children: React.ReactNode; dessus?: React.ReactNode }> = ({ x, y, l, h, children, dessus }) => (
  <div style={{ position: "absolute", left: x, top: y, width: l, height: h }}>
    <i style={{ position: "absolute", inset: 0, borderRadius: 24, boxShadow: "0 0 0 1px rgba(60,40,25,.1), 0 2px 6px rgba(70,45,25,.05), 0 44px 90px -40px rgba(70,45,25,.36)" }} />
    <div style={{ position: "absolute", inset: 0, clipPath: "inset(0 round 24px)", background: "#fdfbf9" }}>{children}</div>{dessus}
  </div>
);
