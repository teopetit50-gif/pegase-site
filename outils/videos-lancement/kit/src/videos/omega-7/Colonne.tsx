import { Bell, Check, FileText, Folder } from "lucide-react";
import React from "react";
import { BLANC, Boite, CLAIR, ENCRE, GRIS, GRISNUIT, NOIR, NUIT, NUIT2, Scene, Symbole, T, arrive, borne, fondu, piste, useS } from "./base";
import { Fiche } from "./Dossier";

/**
 * 76,5 à 88,0 s · deux mots à droite, la colonne d'écrans à gauche qui avance d'un cran (images 77,6, 79,25, 81,0, 82,6 et 84,3),
 * puis « Omega travaille. » (85,6 et 86,5). Les cinq écrans sont ceux d'Omega : facture lue, assistant, devis, pièces classées, stock.
 * Contenus publiés sur omegaai.fr/gestion ; les fonds sombres sont ceux du produit. Départs, 21st.dev :
 * facture lue 15585 (zone encadrée sur la pièce, champs à côté), assistant 45495, devis 48046 (en-tête et état), pièces classées 29394, stock 23620.
 */
const G = 66, LARG = 636;
const Paire: React.FC<{ y: number; a: string; b: string; g?: number; x?: number; l?: number }> = ({ y, a, b, g = 400, x = 318, l = 278 }) => <><T x={x} y={y} t={21.4} c={GRISNUIT}>{a}</T><T x={x + l} y={y} t={22} a="d" c={BLANC} g={g}>{b}</T></>;

const Lit: React.FC = () => <>
  <Boite x={0} y={0} l={LARG} h={385} f={NUIT} />
  <Boite x={44} y={42} l={228} h={400} r={6} f="#f4f2ee" />
  {[[72, 92, 9, "#26251e"], [72, 54, 6, "#c4c0ba"], [72, 70, 6, "#c4c0ba"]].map(([x, l, h, f], i) => <Boite key={i} x={Number(x)} y={[72, 92, 105][i]} l={Number(l)} h={Number(h)} r={3} f={String(f)} />)}
  {[0, 1, 2, 3].map((i) => <React.Fragment key={i}><Boite x={72} y={150 + i * 27} l={[96, 78, 104, 66][i]} h={6} r={3} f="#d3cfc9" /><Boite x={214} y={150 + i * 27} l={30} h={6} r={3} f="#d3cfc9" /></React.Fragment>)}
  <Boite x={62} y={268} l={192} h={44} r={7} f={CLAIR} style={{ boxShadow: "inset 0 0 0 1.5px #2fb0a8" }} /><T x={244} y={297} t={21.4} a="d" g={560} c="#0f5f5a">1 032,48 €</T>
  <T x={318} y={84} t={28} g={540} c={BLANC} e={-0.01}>Facture 8841</T><T x={318} y={117} t={21.4} c={GRISNUIT}>Papeteries Dumas</T>
  <Boite x={318} y={150} l={278} h={1} f="#2c2c2b" /><Paire y={192} a="Montant" b="1 032,48 €" g={540} /><Boite x={318} y={214} l={278} h={1} f="#2c2c2b" /><Paire y={256} a="Classée dans" b="Achats" /><Boite x={318} y={278} l={278} h={1} f="#2c2c2b" />
  <div style={{ position: "absolute", left: 318, top: 306, display: "flex", alignItems: "center", gap: 10, fontSize: 21.5, color: "#7fd3cd" }}><Check size={22} strokeWidth={2.4} />Lue</div>
</>;
const Repond: React.FC = () => <>
  <Boite x={0} y={0} l={LARG} h={378} f="#fdfdfc" />
  <Boite x={172} y={42} l={424} h={60} r={22} f="#efedea" /><T x={384} y={79} t={21.5} a="c">Où en est la commande de Lemaire ?</T>
  <Symbole l={28} style={{ position: "absolute", left: 40, top: 142 }} />
  <T x={84} y={164} t={26} serif c={ENCRE}>Elle est livrée. La facture est prête.</T>
  <Boite x={84} y={192} l={340} h={66} r={13} f="#fff" style={{ boxShadow: "0 0 0 1.2px #e4e1dc, 0 5px 14px rgba(80,70,60,.05)" }} /><FileText size={25} strokeWidth={2} color="#1c1c1a" style={{ position: "absolute", left: 103, top: 212 }} /><T x={142} y={232.5} t={21.5} c={GRIS}>Dossier Lemaire SAS</T>
  <Boite x={40} y={300} l={556} h={52} r={26} f="#f7f6f3" style={{ boxShadow: "0 0 0 1.2px #e4e1dc" }} /><T x={66} y={333} t={21.4} c="#a5a19b">Demandez à Omega</T>
</>;
const Prepare: React.FC = () => <>
  <Boite x={0} y={0} l={LARG} h={334} f={NUIT} />
  <T x={44} y={68} t={28} g={540} c={BLANC} e={-0.01}>Devis D-0314</T><T x={44} y={100} t={21.4} c={GRISNUIT}>Bertin &amp; Cie</T>
  <Boite x={470} y={40} l={122} h={38} r={19} f={NUIT2} /><T x={531} y={66.5} t={21.4} a="c" c={GRISNUIT}>Brouillon</T>
  {[["Total HT", "1 153,60 €"], ["TVA 20 %", "230,72 €"]].map(([a, b], i) => <React.Fragment key={a}><Boite x={44} y={128 + i * 52} l={548} h={1} f="#2c2c2b" /><T x={44} y={161 + i * 52} t={21.5} c={GRISNUIT}>{a}</T><T x={592} y={161 + i * 52} t={21.5} a="d" c={GRISNUIT}>{b}</T></React.Fragment>)}
  <Boite x={44} y={232} l={548} h={1} f="#3a3a39" /><T x={44} y={281} t={23} c={BLANC}>Total TTC</T><T x={592} y={281} t={29} g={560} a="d" c={BLANC}>1 384,32 €</T>
</>;
const Range: React.FC = () => <>
  <Boite x={0} y={0} l={LARG} h={379} f="#e6e5df" />
  {([["Lemaire SAS", "BL-0871", 1], ["Roux Conseil", "F-2053", 0], ["Papeteries Dumas", "BC-0119", 0]] as [string, string, number][]).map(([a, b, v], i) => <React.Fragment key={a}>
    <Boite x={44} y={35 + i * 104} l={548} h={90} r={14} f={v ? "#fff" : "#f1f0eb"} style={{ boxShadow: v ? "0 8px 22px rgba(70,60,50,.09)" : undefined }} />
    <Folder size={29} strokeWidth={1.9} color={v ? "#17837d" : "#8b8782"} fill={v ? CLAIR : "none"} style={{ position: "absolute", left: 70, top: 65 + i * 104 }} />
    <T x={116} y={88 + i * 104} t={23.5} g={v ? 540 : 400} c={v ? ENCRE : "#6b6762"}>{a}</T>
    <Boite x={446} y={61 + i * 104} l={120} h={38} r={9} f={v ? CLAIR : "#e6e4de"} /><T x={506} y={87.5 + i * 104} t={21.4} a="c" c={v ? "#0f5f5a" : "#6b6762"}>{b}</T></React.Fragment>)}
</>;
const Previent: React.FC = () => <>
  <Boite x={0} y={0} l={LARG} h={372} f="linear-gradient(150deg,#2a9690,#1c7a77)" />
  <Boite x={78} y={92} l={480} h={188} r={22} f="#fff" style={{ boxShadow: "0 26px 60px rgba(5,50,50,.28)" }} />
  <Boite x={106} y={122} l={50} h={50} r={14} f={CLAIR} style={{ display: "grid", placeItems: "center" }}><Bell size={26} strokeWidth={2} color="#17837d" /></Boite>
  <T x={176} y={142} t={24} g={550}>Cartouche d&apos;encre noire</T><T x={176} y={171} t={21.4} c={GRIS}>12 en stock, seuil à 40</T>
  <Boite x={106} y={202} l={424} h={52} r={13} f={ENCRE} /><T x={318} y={235} t={21.5} a="c" c="#fff" g={500}>Commander</T>
</>;
const Avant: React.FC = () => <div style={{ position: "absolute", left: 0, top: 0, transform: "scale(.7055)", transformOrigin: "0 0" }}><Fiche /></div>;

/** Haut de chaque écran dans la colonne (repère immobile) et sa hauteur : relevés sur les intervalles de fond de l'exemple. */
const ECRANS: [React.FC, number, number][] = [[Avant, 606, 366], [Lit, 175, 385], [Repond, -265, 378], [Prepare, -656, 334], [Range, -1114, 379], [Previent, -1542, 372]];
const DEFILE: [number, number][] = [[76.2, -700], [76.35, -330], [76.5, -40], [76.6, 0], [77.42, 0], [77.5, 4], [77.6, 21], [77.7, 62], [77.8, 122], [77.9, 206], [78, 293], [78.1, 359], [78.2, 396], [78.3, 412], [78.42, 418], [79.32, 418], [79.4, 439], [79.5, 459], [79.6, 502], [79.7, 564], [79.8, 633], [79.9, 698], [80, 752], [80.1, 791], [80.2, 817], [80.3, 830], [80.42, 832], [81.32, 832], [81.4, 855], [81.5, 872], [81.6, 906], [81.7, 967], [81.8, 1056], [81.9, 1143], [82, 1216], [82.1, 1260], [82.2, 1281], [82.33, 1290], [83.33, 1290], [83.4, 1298], [83.5, 1322], [83.6, 1365], [83.7, 1432], [83.8, 1516], [83.9, 1597], [84, 1657], [84.1, 1693], [84.2, 1710], [84.32, 1715], [84.85, 1715], [84.9, 1722], [85, 1801], [85.1, 1935], [85.2, 2094], [85.3, 2258], [85.4, 2420]];
const MOTS: [string, number][] = [["lit", 76.5], ["répond", 78.02], ["prépare", 79.85], ["range", 81.85], ["prévient", 83.75]];
const Defilement: React.FC = () => {
  const s = useS(), y = piste(s, DEFILE), v = Math.abs(piste(s + 1 / 60, DEFILE) - y), a = fondu(s, 76.5, 0.2), sort = fondu(s, 85, 0.2), i = MOTS.reduce((r, m, k) => (s >= m[1] ? k : r), 0), e = arrive(s, MOTS[i][1], 0.3);
  return <>
    {ECRANS.map(([E, haut, h], k) => { const t = haut + y; return t > 740 || t + h < -20 ? null : <div key={k} style={{ position: "absolute", left: G, top: t, width: LARG, height: h, filter: v > 9 ? "url(#file7b)" : undefined }}><Boite x={-3} y={-3} l={LARG + 6} h={h + 6} r={10} f="rgba(110,100,90,.085)" /><div style={{ position: "absolute", inset: 0, borderRadius: 7, overflow: "hidden" }}><E /></div></div>; })}
    <div style={{ opacity: a * (1 - sort) }}><T x={1153} y={358.5} t={73.5} a="d" serif c={NOIR} e={-0.014}>Omega</T><T x={1153} y={444} t={73.5} a="d" serif c={NOIR} e={-0.014} style={{ opacity: borne(e * 1.5), marginTop: (1 - e) * -16 }}>{MOTS[i][0]}</T></div>
  </>;
};
/* 85,3 à 88,0 s · le premier mot seul, puis le second se pose sur la même ligne (images 85,6 et 86,5) */
const Travaille: React.FC = () => {
  const s = useS(), a = fondu(s, 85.38, 0.12), b = fondu(s, 85.92, 0.08), sort = fondu(s, 87.95, 0.08);
  return <div style={{ opacity: 1 - sort }}><T x={640} y={387} t={77} a="c" serif c={NOIR} e={0.008}><span style={{ opacity: a }}>Omega</span><span style={{ opacity: b, whiteSpace: "pre" }}> travaille.</span></T></div>;
};
export const Colonne: React.FC = () => <>
  <svg width={0} height={0} style={{ position: "absolute" }}><filter id="file7b" x="-2%" y="-8%" width="104%" height="116%"><feGaussianBlur stdDeviation="0 3.5" /></filter></svg>
  <Scene de={76.2} a={85.4}><Defilement /></Scene>
  <Scene de={85.38} a={88.04}><Travaille /></Scene>
</>;
