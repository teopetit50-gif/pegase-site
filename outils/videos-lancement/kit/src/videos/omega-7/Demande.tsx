import { ArrowUp, FileText, Plus, X } from "lucide-react";
import React from "react";
import { Boite, Bulle, Curseur, ENCRE, Loupe, SARCELLE, Scene, T, VIF, arrive, balayage, borne, fondu, lueur, mix, piste, useS } from "./base";

/* ——— 0,0 à 1,9 s · « Voici », puis le nom découvert de gauche à droite (exemple : image 1,75) ——— */
const Titre: React.FC = () => {
  const s = useS(), nom = borne((s - 0.75) / 1.12), sort = fondu(s, 1.84, 0.12);
  return <div style={{ opacity: 1 - sort, transform: `scale(${1 + 0.05 * sort})`, transformOrigin: "640px 360px" }}>
    <T x={640} y={303} t={45.5} a="c" c={SARCELLE} style={{ opacity: fondu(s, 0.28, 0.3) }}>Voici</T>
    <T x={640} y={403} t={89} g={470} a="c" e={-0.005} style={{ ...balayage(nom, "rgba(19,52,59,0)", SARCELLE, VIF, 30) }}>Omega</T>
  </div>;
};

/* ——— 1,9 à 4,7 s · la bascule à deux choix (images 2,75, 3,75 et 4,5). Départ : 21st.dev 34763, « Segmented Control ». ——— */
const Bascule: React.FC = () => {
  const s = useS(), e = arrive(s, 1.9, 0.6);
  const k = piste(s, [[1.9, 0.94], [2.45, 0.998], [2.75, 1], [3.75, 1.0225], [4.3, 1.02], [4.5, 0.8366], [4.7, 0.66]]), cy = piste(s, [[4.3, 358], [4.4, 296], [4.5, 176], [4.6, 20], [4.7, -160]]);
  const v = arrive(s, 3.22, 0.36), gauche = mix(13, 533, v);
  const mot = (txt: string, actif: number, signe: React.ReactNode) => <div style={{ width: 517, height: 162, display: "flex", alignItems: "center", justifyContent: "center" }}><span style={{ width: mix(0, 114, actif), opacity: borne(actif * 1.6 - 0.6), overflow: "visible", flex: "none" }}>{signe}</span><span style={{ fontSize: 62, position: "relative", top: -3, letterSpacing: "0.002em", color: actif > 0.5 ? "#1c1c1a" : "#7a7470" }}>{txt}</span></div>;
  return <div style={{ position: "absolute", left: 648 - 532.5, top: cy - 96, width: 1065, height: 192, transform: `scale(${k})`, opacity: e }}>
    <Boite x={0} y={0} l={1065} h={192} r={48} f="linear-gradient(180deg,#f3eeeb,#f6f1ee)" style={{ boxShadow: "0 0 0 1px rgba(255,255,255,.7), 0 0 74px rgba(90,75,65,.11), 0 10px 26px rgba(90,75,65,.05), inset 0 2px 5px rgba(90,75,65,.09)" }} />
    <Boite x={gauche} y={15} l={517} h={162} r={36} f="#fff" style={{ boxShadow: "0 8px 22px rgba(70,60,50,.09), 0 1px 3px rgba(70,60,50,.08)" }} />
    <div style={{ position: "absolute", left: 13, top: 15 }}>{mot("Chercher", 1 - v, <Loupe l={72} trait={8.5} c="#1c1c1a" />)}</div>
    <div style={{ position: "absolute", left: 533, top: 15 }}>{mot("Demander", v, <Bulle l={92} trait={8.7} c="#1c1c1a" style={{ marginTop: 5 }} />)}</div>
    <Curseur x={piste(s, [[2.2, 960], [2.75, 803], [3.2, 832], [3.75, 840], [4.3, 850], [4.5, 992]])} y={piste(s, [[2.2, 330], [2.75, 96], [3.2, 74], [3.75, 63], [4.3, 60], [4.5, -23]])} k={1} appui={borne(1 - Math.abs(s - 3.2) / 0.1)} />
  </div>;
};

/* ——— 4,6 à 12,3 s · le champ (images 6,0, 7,0 et 11,75). Départ : 21st.dev 45495, « Prompt Input ». ——— */
type Ligne = { r: number; m: [string, boolean][] };
const LIGNES: Ligne[] = [
  { r: 0, m: [["Où en est la commande de Lemaire SAS ?", false]] },
  { r: 2, m: [["Vérifiez le ", false], ["bon de livraison", true], [", le ", false], ["stock", true], [" des deux dépôts,", false]] },
  { r: 3, m: [["la ", false], ["facture", true], [" et la ", false], ["comptabilité", true], [".", false]] },
  { r: 5, m: [["Répondez en une phrase, avec un tableau court.", false]] },
  { r: 7, m: [["Puis ouvrez son ", false], ["dossier", true], [".", false]] },
];
const LONG = LIGNES.map((l) => l.m.reduce((a, m) => a + m[0].length, 0)), TOTAL = LONG.reduce((a, b) => a + b, 0);
const Champ: React.FC = () => {
  const s = useS(), k = piste(s, [[4.6, 1.06], [5.2, 1.005], [6, 1], [6.5, 0.985], [7, 0.953], [11, 0.845], [12, 0.843]]), h = piste(s, [[6.4, 266], [6.8, 309], [7, 314], [11, 549]]), cy = piste(s, [[4.6, 470], [5.2, 344], [6, 338], [7, 358.5], [11, 367.5]]);
  const n = piste(s, [[5.15, 0], [6, 21.5], [6.5, LONG[0]], [7.4, LONG[0]], [11, TOTAL]]), piece = arrive(s, 6.45, 0.35), pousse = 82 * piece, sort = fondu(s, 12.2, 0.16), clic = borne(1 - Math.abs(s - 12) / 0.1);
  let reste = Math.floor(n);
  const lignes = LIGNES.map((l, i) => { const vu = Math.min(reste, LONG[i]); reste -= vu; let r = vu; return { ...l, vu, m: l.m.map(([t, g]) => { const p = t.slice(0, Math.max(0, r)); r -= t.length; return [p, g] as [string, boolean]; }) }; });
  return <div style={{ position: "absolute", left: 642.5 - 425.5, top: cy - h / 2, width: 851, height: h, transform: `scale(${k * (1 - 0.04 * sort)})`, opacity: fondu(s, 4.6, 0.25) * (1 - sort) }}>
    <Boite x={0} y={0} l={851} h={h} r={27} f="linear-gradient(180deg,#f8f8f5,#fafaf7)" style={{ boxShadow: "0 0 0 1.5px rgba(255,255,255,.95), 0 0 0 2.5px rgba(80,70,60,.045), 0 0 70px rgba(80,70,60,.075), 0 6px 18px rgba(80,70,60,.035)" }} />
    <div style={{ opacity: piece, transform: `translateY(${(1 - piece) * 14}px)` }}>
      <Boite x={38} y={37} l={41} h={41} r={9} f="#efedea" style={{ display: "grid", placeItems: "center" }}><FileText size={19} strokeWidth={2.1} color="#1c1c1a" /></Boite>
      <T x={100} y={54} t={16.3} c="#716d69" e={0.01}>BL-0871.pdf</T><T x={100} y={73.5} t={14.3} c="#8c8884">Bon de livraison</T>
      <X size={17} strokeWidth={1.5} color="#716d69" style={{ position: "absolute", left: 236, top: 49 }} />
    </div>
    {lignes.map((l, i) => <T key={i} x={36.5} y={59 + pousse + l.r * 40.3} t={28}>{l.m.map(([t, g], j) => <span key={j} style={{ fontWeight: g ? 650 : 400, whiteSpace: "pre" }}>{t}</span>)}</T>)}
    <Boite x={29} y={h - 83} l={56} h={56} r={28} style={{ border: "1.5px solid #d9d6d2", display: "grid", placeItems: "center" }}><Plus size={31} strokeWidth={1.8} color="#1c1c1a" /></Boite>
    <Boite x={95} y={h - 83} l={196} h={57} r={29} f="#efedeb" style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 10 }}><Bulle l={31} trait={7.5} c="#1c1c1a" style={{ marginTop: 3 }} /><span style={{ fontSize: 24.5, position: "relative", top: -1.5 }}>Demander</span></Boite>
    <Boite x={767} y={h - 82} l={54} h={54} r={27} f={ENCRE} style={{ display: "grid", placeItems: "center", transform: `scale(${1 - 0.1 * clic})` }}><ArrowUp size={31} strokeWidth={1.9} color="#fff" /></Boite>
    {s > 11 ? <Curseur x={piste(s, [[11, 1010], [11.75, 795], [12.3, 795]])} y={piste(s, [[11, h + 120], [11.75, h - 55], [12.3, h - 55]])} k={0.62} appui={clic} /> : null}
  </div>;
};

/* ——— 12,35 à 13,8 s · deux mots seuls, le gris qui traverse les lettres (image 13,0) ——— */
const Cherche: React.FC = () => {
  const s = useS(), p = mix(-30, 62, fondu(s, 12.4, 1.05)), k = piste(s, [[12.35, 1.05], [13, 1], [13.4, 0.985], [13.85, 0.26]]), y = piste(s, [[13.4, 0], [13.85, -296]]), x = piste(s, [[13.4, 0], [13.85, -378]]);
  return <div style={{ position: "absolute", inset: 0, transform: `translate(${x}px,${y}px) scale(${k})`, transformOrigin: "640px 360px", opacity: fondu(s, 12.35, 0.12) * (1 - fondu(s, 13.75, 0.1)) }}>
    <T x={640} y={381} t={74} a="c" style={lueur(p, "#494743", "#cbc8c3")}>Omega cherche</T>
  </div>;
};
export const Demande: React.FC = () => <>
  <Scene de={0} a={1.96}><Titre /></Scene>
  <Scene de={1.9} a={4.7}><Bascule /></Scene>
  <Scene de={4.55} a={12.4}><Champ /></Scene>
  <Scene de={12.35} a={13.86}><Cherche /></Scene>
</>;
