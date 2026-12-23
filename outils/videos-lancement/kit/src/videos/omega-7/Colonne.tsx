import { Bell, Check, FileText } from "lucide-react";
import React from "react";
import { BORD, Bande, Boite, CANARD, CANARD2, CLAIR, CREME, ENCRE, GRIS, GRISE, NOIR, Scene, Symbole, T, TRAIT, arrive, borne, fondu, piste, useS } from "./base";
import { Fiche } from "./Dossier";

/**
 * 76,5 à 88,0 s · deux mots à droite, la colonne d'écrans à gauche qui avance d'un cran (images 77,6, 79,25, 81,0, 82,6 et 84,3),
 * puis « Omega travaille. » (85,6 et 86,5). Les cinq écrans sont pris de près dans la fenêtre d'Omega (extrait/logiciel.tsx) : bande aux trois
 * points, filets, cases blanches au coin de 12, « Dernières pièces », « Stock à surveiller ». Tout est clair : aucun pavé sombre.
 * Contenus publiés sur omegaai.fr/gestion. Départs, 21st.dev : facture lue 15585 (zone encadrée sur la pièce, champs à côté), assistant 45495,
 * devis 48046 (en-tête et état), pièces classées 29394, stock 23620.
 */
const G = 66, LARG = 636, HB = 33;
/** Un écran : la fenêtre, son fond, et ce qu'on y lit. */
const Ecran: React.FC<{ h: number; f?: string; children: React.ReactNode }> = ({ h, f = "#fff", children }) => <><Boite x={0} y={0} l={LARG} h={h} f={f} /><Bande l={LARG} h={HB} k={0.94} />{children}</>;
const Filet: React.FC<{ x: number; y: number; l: number }> = (p) => <Boite {...p} h={1} f={TRAIT} />;
/** Une petite page de texte, comme les vignettes de la fenêtre. */
const Traits: React.FC<{ x: number; y: number; k: number; n: number; prix?: boolean }> = ({ x, y, k, n, prix }) => <><Boite x={x} y={y} l={34 * k} h={5 * k} r={3} f={CANARD} />{Array.from({ length: n }, (_, i) => <React.Fragment key={i}><Boite x={x} y={y + (13 + i * 9) * k} l={[40, 31, 44, 27][i % 4] * k} h={2.6 * k} r={2} f="#dcdedd" />{prix && <Boite x={x + 62 * k} y={y + (13 + i * 9) * k} l={12 * k} h={2.6 * k} r={2} f="#dcdedd" />}</React.Fragment>)}</>;

const Lit: React.FC = () => <Ecran h={385} f={CREME}>
  <Boite x={44} y={64} l={228} h={400} r={9} f="#fff" style={{ boxShadow: `0 0 0 1px ${BORD}, 0 14px 30px -10px rgba(20,30,30,.13)` }} />
  <Traits x={70} y={92} k={2.2} n={5} prix />
  <Boite x={62} y={278} l={192} h={44} r={7} f={CLAIR} style={{ boxShadow: "inset 0 0 0 1.5px #2fb0a8" }} /><T x={244} y={307.5} t={21.4} a="d" g={560} c={CANARD2}>1 032,48 €</T>
  <T x={318} y={97} t={28} g={600} e={-0.02}>Facture 8841</T><T x={318} y={129} t={21.4} c={GRIS}>Papeteries Dumas</T>
  {[["Montant", "1 032,48 €"], ["Classée dans", "Achats"]].map(([a, b], i) => <React.Fragment key={a}><Filet x={318} y={157 + i * 60} l={278} /><T x={318} y={195 + i * 60} t={21.4} c={GRIS}>{a}</T><T x={596} y={195 + i * 60} t={22} a="d" g={i ? 450 : 560}>{b}</T></React.Fragment>)}
  <Filet x={318} y={277} l={278} />
  <div style={{ position: "absolute", left: 318, top: 299, display: "flex", alignItems: "center", gap: 10, fontSize: 21.5, fontWeight: 500, color: CANARD }}><Check size={22} strokeWidth={2.5} />Lue</div>
</Ecran>;
const Repond: React.FC = () => <Ecran h={378}>
  <Boite x={172} y={57} l={424} h={56} r={21} f={GRISE} /><T x={384} y={92.5} t={21.5} a="c">Où en est la commande de Lemaire ?</T>
  <Symbole l={28} style={{ position: "absolute", left: 40, top: 145 }} />
  <T x={84} y={167} t={26} serif c={ENCRE}>Elle est livrée. La facture est prête.</T>
  <Boite x={84} y={193} l={340} h={64} r={12} f="#fff" style={{ boxShadow: `0 0 0 1.2px ${BORD}, 0 8px 16px -8px rgba(20,30,30,.10)` }} /><FileText size={25} strokeWidth={2} color={CANARD} style={{ position: "absolute", left: 103, top: 212.5 }} /><T x={142} y={232.5} t={21.5} c="#55575b">Dossier Lemaire SAS</T>
  <Boite x={40} y={297} l={556} h={52} r={26} f={CREME} style={{ boxShadow: `0 0 0 1.2px ${BORD}` }} /><T x={66} y={330} t={21.4} c="#a3a5a6">Demandez à Omega</T>
</Ecran>;
const Prepare: React.FC = () => <Ecran h={334}>
  <T x={44} y={87} t={28} g={600} e={-0.02}>Devis D-0314</T><T x={44} y={118} t={21.4} c={GRIS}>Bertin &amp; Cie</T>
  <Boite x={470} y={62} l={122} h={38} r={19} f={GRISE} /><T x={531} y={88.5} t={21.4} a="c" c="#6b6e71">Brouillon</T>
  {[["Total HT", "1 153,60 €"], ["TVA 20 %", "230,72 €"]].map(([a, b], i) => <React.Fragment key={a}><Filet x={44} y={138 + i * 46} l={548} /><T x={44} y={169 + i * 46} t={21.5} c={GRIS}>{a}</T><T x={592} y={169 + i * 46} t={21.5} a="d" c={GRIS}>{b}</T></React.Fragment>)}
  <Boite x={24} y={240} l={588} h={68} r={12} f={CLAIR} /><T x={44} y={282} t={23} g={500} c={CANARD2}>Total TTC</T><T x={592} y={284} t={29} g={600} a="d" c={CANARD2} e={-0.02}>1 384,32 €</T>
</Ecran>;
const Range: React.FC = () => <Ecran h={379} f={GRISE}>
  {([["Lemaire SAS", "BL-0871", "Stock"], ["Papeteries Dumas", "BC-0119", "Achats"], ["Roux Conseil", "F-2053", "Ventes"]]).map(([nom, num, ou], i) => { const y = 55 + i * 102; return <React.Fragment key={num}>
    <Boite x={30} y={y} l={576} h={90} r={12} f="#fff" style={{ boxShadow: `0 0 0 1px ${BORD}${i ? "" : ", 0 12px 22px -12px rgba(20,30,30,.16)"}` }} />
    <Boite x={48} y={y + 17} l={84} h={56} r={9} f={["linear-gradient(140deg,#bfe3de,#7cc6bf)", "linear-gradient(140deg,#e4e9e8,#cbd3d2)", "linear-gradient(140deg,#d8eeea,#a9d9d3)"][i]} style={{ overflow: "hidden" }}><div style={{ position: "absolute", left: 21, top: 10, width: 42, height: 60, borderRadius: 4, background: "#fff", boxShadow: "0 3px 9px rgba(10,40,40,.18)", transform: `rotate(${[-6, 5, -4][i]}deg)` }}><Traits x={6} y={7} k={0.62} n={4} /></div></Boite>
    <T x={154} y={y + 42} t={22.5} g={560}>{nom}</T><T x={154} y={y + 70} t={21.4} c={GRIS}>{num}</T>
    <Boite x={478} y={y + 26} l={106} h={38} r={19} f={i ? GRISE : CLAIR} /><T x={531} y={y + 52.5} t={21.4} a="c" g={i ? 400 : 500} c={i ? "#6b6e71" : CANARD2}>{ou}</T></React.Fragment>; })}
</Ecran>;
const Previent: React.FC = () => <Ecran h={372} f="linear-gradient(150deg,#d9eeeb,#a8d9d3)">
  <Boite x={70} y={92} l={496} h={220} r={16} f="#fff" style={{ boxShadow: "0 24px 48px -18px rgba(10,70,66,.30)" }} />
  <Boite x={98} y={120} l={52} h={52} r={14} f={CLAIR} style={{ display: "grid", placeItems: "center" }}><Bell size={26} strokeWidth={2} color={CANARD} /></Boite>
  <T x={170} y={139} t={21.4} c={CANARD}>Stock à surveiller</T><T x={170} y={171} t={25} g={600} e={-0.015}>Cartouche d&apos;encre noire</T><T x={170} y={202} t={21.4} c={GRIS}>12 en stock, 24 demandés</T>
  <Boite x={170} y={230} l={150} h={52} r={12} f={CANARD} /><T x={245} y={263.5} t={21.5} a="c" c="#fff" g={500}>Commander</T>
</Ecran>;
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
