import React from "react";
import { staticFile } from "remotion";
import { appui, Carte, chemin, Defile, Ecran, Etat, Etiquette, Fil, Forme, Guide, mele, passe, plonge, Pose, Rangs, Titres, trajet } from "../../kit/Suite";
import { BOITES } from "../../kit/omega";
import { arrive, borne, Curseur, O, Plan, Rond } from "../extrait/base";
import { useT } from "../travail/base";

/**
 * LE MODÈLE DE RYTHME (REGLES.md, § 0) : une facture, de l'arrivée au paiement, sans jamais vider la page.
 * Une seule carte pour tout l'extrait ; elle devient tour à tour pièce jointe, facture, fenêtre d'Omega, nom, puis mot.
 */
export const IMAGES = 472;
const N = 9999, F = (x: number, y: number, l: number, h: number, r: number): Forme => ({ x, y, l, h, r });
const PIECE = F(350, 318, 580, 103, 51), HAUT = F(350, -60, 580, 103, 51), FEUILLE = F(372, 136, 536, 709.6, 12), FACT = F(186.5, 138, 907, 551.3, 12), PAIE = F(222, 134, 800, 566.2, 11.5), NOM = F(530, 364, 220, 76, 38), DEM = F(178, 138, 924, 539.4, 12);
/* les instants */
const OUVRE = 26, LIT = 50, ENTRE = 102, FONCE = 136, CLIC = 152, SORT = 160, COCHE = [178, 187, 196], PAYE = 214, REPLIE = 282, GRANDIT = 352, MOT = 418;
const LIGNES: [string, string][] = [["Fournisseur", "Papeteries Dumas"], ["Commande", "BC-0418"], ["Échéance", "12 déc. 2026"]], LY = [96, 150, 204], ARR = [377, 433, 461], ZF = 536 / 420, ly = (k: number) => 136 + LY[k] * ZF;
const lu = (k: number) => LIT + 8 + k * 11;

const Papier: React.FC<{ t: number }> = ({ t }) => <div style={{ position: "relative", width: 420, height: 556, letterSpacing: "-.02em" }}>
  <div style={{ position: "absolute", left: 34, top: 28, right: 34, display: "flex", justifyContent: "space-between", alignItems: "baseline" }}><b style={{ fontSize: 23, fontWeight: 600 }}>Facture</b><span style={{ fontSize: 14.5, color: "#8b8d90" }}>12 nov. 2026</span></div>
  {LIGNES.map(([a, b], k) => { const e = arrive(t, OUVRE + 9 + k * 3, 9), s = arrive(t, lu(k), 7); return <div key={a} style={{ position: "absolute", left: 34, right: 34, top: LY[k] - 22, height: 44, display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: "1px solid #eceae7", opacity: borne((t - OUVRE - 9 - k * 3) / 3), transform: `translateY(${(1 - e) * 14}px)` }}><span style={{ fontSize: 16.5, color: "#7d8084" }}>{a}</span><span style={{ position: "relative", fontSize: 17.5, fontWeight: 520, padding: "4px 8px", marginRight: -8 }}><i style={{ position: "absolute", inset: 0, borderRadius: 7, background: "rgba(247,115,50,.2)", transformOrigin: "0 50%", transform: `scaleX(${s})` }} /><span style={{ position: "relative" }}>{b}</span></span></div>; })}
  {[0, 1, 2, 3, 4, 5].map((k) => { const e = arrive(t, OUVRE + 17 + k * 2, 9); return <div key={k} style={{ position: "absolute", left: 34, right: 34, top: 262 + k * 38, height: 1, background: "#f0eeeb", opacity: e }}><i style={{ position: "absolute", left: 0, top: 14, height: 9, width: [168, 132, 190, 150, 118, 174][k] * e, borderRadius: 5, background: "#e6e3df" }} /><i style={{ position: "absolute", right: 0, top: 14, height: 9, width: [44, 52, 38, 48, 56, 42][k] * e, borderRadius: 5, background: "#e6e3df" }} /></div>; })}
  <div style={{ position: "absolute", right: 34, bottom: 26, width: 112 * arrive(t, OUVRE + 30, 9), height: 14, borderRadius: 7, background: "#cfcbc6" }} />
</div>;

/** Ce qu'il lit sort de la feuille, attend à côté, puis entre dans la fenêtre à sa vraie place. */
const Lu: React.FC<{ t: number; k: number }> = ({ t, k }) => { const a = lu(k) + 3, p = passe(t, a), q = passe(t, ENTRE + k * 1.5); if (t < a || q > 0.93) return null; const y = ly(k), f = mele(mele(F(708, y - 20, 164, 40, 20), F(930, y - 29, 322, 58, 29), p), F(1043 - 118, ARR[k] - 14, 118, 28, 14), q); return <Carte f={f} o={borne((t - a) / 2) * (1 - borne((q - 0.7) / 0.22))}><div style={{ position: "absolute", left: 0, top: 0, transform: `translate(${f.x}px,${f.y}px)`, width: f.l, height: f.h, display: "flex", alignItems: "center", gap: 9 * p, justifyContent: "center", whiteSpace: "nowrap", fontSize: 20.5 - 6 * q, letterSpacing: "-.02em" }}><span style={{ color: "#8b8d90", opacity: p * (1 - q), maxWidth: 110 * p, overflow: "hidden", display: q > 0.5 ? "none" : undefined }}>{LIGNES[k][0]}</span><b style={{ fontWeight: 540 }}>{LIGNES[k][1]}</b></div></Carte>; };

const CASES: [string, number, number, string][] = [["Factures", 152, 218, "à jour"], ["Paiements", 152, 402, "prêts"], ["Trésorerie", 152, 586, "du mois"], ["Clients", 928, 218, "suivis"], ["Demandes", 928, 402, "traitées"], ["Agenda", 928, 586, "vérifié"]];
const Autour: React.FC<{ t: number }> = ({ t }) => { const d = (k: number) => REPLIE + 14 + [0, 8, 16, 4, 12, 20][k], fin = GRANDIT; return <>{CASES.map(([n, x, y], k) => { const g = x < 640, p = passe(t, d(k)), r = borne((t - fin + 2) / 5), X = g ? x + 200 : x; return <Fil key={n} x1={g ? 530 : 750} y1={402} x2={X} y2={y} p={p * (1 - r)} q={borne((t - d(k) - 13 - (k % 3) * 2) / 17)} />; })}
  {CASES.map(([n, x, y, s], k) => { const e = passe(t, d(k) + 5), r = k === 4 ? 0 : borne((t - fin) / 5), g = x < 640; if (e <= 0 || r >= 1 || (k === 4 && t >= GRANDIT)) return null; const f = F(x + (1 - e) * (g ? 60 : -60) , y - 31, 200, 62, 31); return <Carte key={n} f={f} o={borne(e * 3) * (1 - r)}><div style={{ position: "absolute", left: 0, top: 0, transform: `translate(${f.x}px,${f.y}px)`, width: 200, height: 62, display: "flex", alignItems: "center", gap: 9, paddingLeft: 24, whiteSpace: "nowrap", fontSize: 19, letterSpacing: "-.025em", fontWeight: 540 }}>{n}<span style={{ color: "#8b8d90", fontWeight: 400, fontSize: 16.5, opacity: borne((t - d(k) - 14) / 4) }}>{s}</span></div></Carte>; })}</>; };

export const Suite: React.FC = () => {
  const t = useT(), f = trajet(t, [[0, HAUT], [-3, PIECE], [OUVRE + 2, FEUILLE], [ENTRE, FACT], [PAYE, PAIE], [REPLIE, NOM], [MOT, F(806, 325, 152, 80, 14)]]);
  const g = trajet(t, [[0, F(928, 371, 200, 62, 31)], [GRANDIT, DEM], [MOT, F(806, 325, 152, 80, 14)]]), dem = t >= GRANDIT, or = borne((t - MOT - 5) / 4), c = dem ? g : f;
  const [mx, my] = chemin(t, [[0, 0, 1040, 690], [5, 20, 800, 388], [OUVRE + 4, OUVRE + 16, 1120, 780], [ENTRE + 12, ENTRE + 13, 1180, 740], [ENTRE + 16, FONCE - 1, 880, 562], [SORT + 4, SORT + 18, 1200, 790], [GRANDIT + 20, GRANDIT + 21, 1200, 760], [GRANDIT + 24, GRANDIT + 42, 1012, 648], [MOT - 2, MOT + 10, 1200, 800]]);
  const cl = appui(t, 21) + appui(t, CLIC) + appui(t, GRANDIT + 46), pres = t >= FONCE + 5 && t < SORT + 7, b = BOITES["facture-pres-0"];
  return <Plan de={-N} a={N}>
    <div style={plonge(t, FONCE, SORT, 861, 556, 2.75)}>
      {t >= GRANDIT && t < GRANDIT + 8 && <Carte f={NOM} o={1 - borne((t - GRANDIT) / 5)}><Nom f={NOM} /></Carte>}
      <Autour t={t} />
      <Carte f={{ ...c, x: c.x + 0 }} fond={or > 0 ? `rgb(${255 - 8 * or},${255 - 140 * or},${255 - 205 * or})` : "#fff"} trait={1 - or} ombre={1 - or}>
        <Etat t={t} de={-9} a={OUVRE + 5}><div style={{ position: "absolute", left: 0, top: 0, transform: `translate(${f.x}px,${f.y}px) scale(${(1 - 0.03 * appui(t, 21)) * 1.436})`, transformOrigin: "0 0", width: 404, height: 72, display: "flex", alignItems: "center", gap: 14, paddingLeft: 24, letterSpacing: "-.025em", whiteSpace: "nowrap" }}><svg width={26} height={32} viewBox="0 0 26 32"><path d="M2 1h15l8 8v21a1 1 0 0 1-1 1H2a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1z" fill="#fff" stroke="#b9b5b0" strokeWidth={1.6} /><path d="M17 1v8h8M6 16h14M6 21h14M6 26h8" fill="none" stroke="#b9b5b0" strokeWidth={1.6} /></svg><b style={{ fontSize: 20.5, fontWeight: 560 }}>Papeteries Dumas</b><span style={{ fontSize: 17, color: "#8b8d90" }}>1 pièce jointe</span></div></Etat>
        <Etat t={t} de={OUVRE + 9} a={ENTRE + 5}><Pose f={f} l={420}><Papier t={t} /></Pose></Etat>
        <Etat t={t} de={ENTRE + 7} a={PAYE + 5}><Ecran f={f} t={t} etats={[[0, "facture-0"], [CLIC + 2, "facture-1"], [COCHE[0], "facture-2"], [COCHE[1], "facture-3"], [COCHE[2], "facture-4"]]} />{pres && <Pose f={f} l={840}><div style={{ position: "absolute", left: b.x, top: b.y, width: b.l, height: b.h, background: `url(${gros(t >= CLIC + 2 ? 1 : 0)}) 0 0 / 100% 100%` }} /></Pose>}</Etat>
        <Etat t={t} de={PAYE + 6} a={REPLIE + 5}><Rangs f={f} t={t} nom="paiements" coupes={[155, 199, 243, 287, 331, 374.5]} de={PAYE + 10} pas={3.4} /></Etat>
        <Etat t={t} de={REPLIE + 7} a={dem ? 0 : GRANDIT + 9}><Nom f={f} /></Etat>
        <Etat t={t} de={GRANDIT - 5} a={GRANDIT + 5}>{dem && <div style={{ position: "absolute", left: 0, top: 0, transform: `translate(${g.x}px,${g.y}px)`, height: 62, display: "flex", alignItems: "center", paddingLeft: 24, fontSize: 19, letterSpacing: "-.025em", fontWeight: 540 }}>Demandes</div>}</Etat>
        {dem && <Etat t={t} de={GRANDIT + 7} a={MOT + 5}><Rangs f={g} t={t} nom="demande" coupes={[62, 214, 269, 304.5, 340, 375.5, 419]} de={GRANDIT + 9} pas={3.6} /></Etat>}
        {t >= MOT && <Etat t={t} de={MOT + 7} a={N}><div style={{ position: "absolute", left: 0, top: 0, transform: `translate(${g.x}px,${g.y}px)`, width: g.l, height: g.h, display: "grid", placeItems: "center", fontSize: 60, fontWeight: 600, letterSpacing: "-.05em", color: "#fffaf4" }}>fait.</div></Etat>}
      </Carte>
      {LIGNES.map((_, k) => <Lu key={k} t={t} k={k} />)}
      <Guide t={t} de={LIT} a={ENTRE + 3} c={36} K={[[0, 0, 336, ly(0)], [lu(1) - 7, lu(1) - 1, 336, ly(1)], [lu(2) - 7, lu(2) - 1, 336, ly(2)]]} />
      <Guide t={t} de={SORT + 9} a={PAYE - 1} K={[[0, 0, 164, 138 + 385 * 1.08 - 18], [COCHE[1] - 8, COCHE[1] - 1, 164, 138 + 422 * 1.08 - 3], [COCHE[2] - 8, COCHE[2] - 1, 164, 138 + 473 * 1.08 - 3]]} />
      <Etiquette t={t} de={COCHE[0] - 6} a={PAYE - 1} x={1048} y={196} l={176}><span style={{ display: "flex", gap: 6, alignItems: "center" }}><Defile t={t} de={0} vers={6} v={COCHE.reduce((n, c) => n + arrive(t, c - 1, 7), 3)} /> étapes sur 6</span></Etiquette>
      <Guide t={t} de={PAYE + 16} a={REPLIE} K={[[0, 0, 200, 134 + 176 * 0.952], [PAYE + 26, PAYE + 33, 200, 134 + 220 * 0.952]]} />
      <Etiquette t={t} de={PAYE + 34} a={REPLIE + 2} x={1000} y={134 + 220 * 0.952} l={196}>Il reste à valider</Etiquette>
      <div style={{ position: "absolute", left: 0, top: 0, opacity: 1 }}><Curseur x={mx} y={my} k={(1 - 0.14 * cl) * 0.78 * (pres ? 0.62 : 1)} /></div>
    </div>
    <Titres t={t} liste={[[0, "Une facture arrive."], [LIT - 2, "Omega la lit."], [ENTRE + 2, "Il retrouve la *commande.*"], [FONCE + 1, null], [SORT + 7, "Vous confirmez, il fait le *reste.*"], [PAYE + 2, "Le paiement est *prêt.*"], [REPLIE + 2, "Vous n'avez rien *tapé.*"], [GRANDIT + 2, "Un client écrit, la réponse est *prête.*"], [MOT, null]]} />
    <Titres t={t} liste={[[MOT + 8, "Vous arrivez, c'est"]]} x={554} y={364} c={62} pas={2.4} />
  </Plan>;
};
const gros = (k: 0 | 1) => staticFile(`ecrans/facture-pres-${k}.webp`);
const Nom: React.FC<{ f: Forme }> = ({ f }) => <div style={{ position: "absolute", left: 0, top: 0, transform: `translate(${f.x + f.l / 2 - 110}px,${f.y + f.h / 2 - 38}px)`, width: 220, height: 76, display: "flex", alignItems: "center", justifyContent: "center", gap: 13, fontSize: 32, fontWeight: 580, letterSpacing: "-.045em" }}><Rond r={20} signe="#fff" fond={O} />Omega</div>;
