import React from "react";
import { arrive, borne } from "../extrait/base";
import { useI } from "../film/pieces";
import { F, LA } from "./base";

/* La phrase. Elle change mot par mot, en roulant, comme dans la version large. L'orange est réservé aux personnes : Adam, vous.
   Au-dessus d'une fenêtre, elle est à 224. Au-dessus d'un objet plus petit, elle descend et forme un seul bloc avec lui. La plus longue tient sur deux lignes. */
const HAUTE = 224, BOUTON = 428, PANNEAU = 332, C = 44, PAS = 2.4;
const PHRASES: [number, string[], number][] = [[1, ["Il lit la facture."], HAUTE], [F.retrouve, ["Il retrouve la commande."], HAUTE], [F.compare, ["Il compare les montants."], HAUTE], [F.arrete, ["Et il s’arrête."], BOUTON], [F.panne, ["Ce n’est pas une panne."], BOUTON], [F.adam, ["Il attend *Adam.*"], BOUTON], [F.lire, ["*Adam* lit d’abord."], PANNEAU], [F.confirme, ["Il confirme."], BOUTON], [F.reprend, ["Omega reprend."], HAUTE],
  [F.compta, ["La comptabilité attend", "toujours votre accord."], PANNEAU], [F.seuil, ["Pour le reste, vous fixez un seuil."], HAUTE], [F.dessous, ["En dessous, il agit."], HAUTE], [F.dessus, ["Au-dessus, il attend."], HAUTE], [F.journal, ["Le journal garde qui a dit oui."], HAUTE], [F.vous, ["Quand il s’arrête, c’est à *vous.*"], HAUTE], [F.logo - 9, [], HAUTE]];
export const Phrases: React.FC = () => { const t = useI(); return <>{PHRASES.map(([de, lignes, y], k) => {
  const fin = PHRASES[k + 1]?.[0] ?? 1e6; if (t < de - 1 || t > fin + 7) return null; let i = -1;
  return lignes.map((texte, n) => <div key={k + "-" + n} style={{ position: "absolute", left: 0, width: LA, top: y - 57 * (lignes.length - 1 - n) - C * 0.72, height: C * 1.44, display: "flex", alignItems: "center", justifyContent: "center", gap: C * 0.235, fontSize: C, fontWeight: 520, letterSpacing: "-.045em", whiteSpace: "nowrap", color: "#111214", clipPath: "inset(-6% 0 -6% 0)" }}>{texte.split(" ").map((m) => {
    i++; const a = arrive(t, de + i * PAS, 9), q = borne((t - fin + 5 - i * 0.5) / 6), s = q * q, or = m.startsWith("*"); return <span key={i} style={{ display: "inline-block", color: or ? "#ee6f26" : undefined, transform: `translateY(${((1 - a) * 1.25 - s * 1.35) * C}px) rotate(${(1 - a) * 5}deg)`, opacity: Math.min(borne((t - de - i * PAS + 0.5) / 2), 1 - borne((q - 0.55) / 0.45)) }}>{m.replace(/\*/g, "")}</span>; })}</div>); })}</>; };
