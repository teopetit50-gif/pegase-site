import { Sparkles } from "lucide-react";
import React from "react";
import { AbsoluteFill } from "remotion";
import { freine, part, Saisie } from "../../kit/Mouvement";
import { Bouton, Cam, choix, Ligne, teint, Verre } from "../../kit/Nuit";
import { E, GEIST, mix, p, useF } from "../../kit/theme";
import { abs, AMBRE, BLEU, CHOISI, D, Doigt, ENCRE, Gros, lin, Phrase, Scene, va, vient } from "./monde";

/* ═══ 14 · Evey 709 à 751 ═══ l'onde seule, puis les mots */
export const Quatorze: React.FC = () => (<Scene de={D.quatorze} a={D.quinze} v={{ s: 0.74 }}><Phrase de={D.quatorze - 1} cad={4} y={488} m={["Puis", "vous", "voyez", "tout."]} /></Scene>);

/* ═══ 15 · Evey 752 à 828 ═══ le tableau arrive trop grand et recule, grises ; une seule ligne est en blanc, celle du devis. Le reste devient flou, elle passe au bleu, sort, et la main la prend.
   Colonnes de 21st.dev 25157 : le nom clair, le détail pâle, le montant à droite en chiffres de même largeur */
const RANGS = [["Livraison BL-0871", "Lemaire SAS", "38 articles"], ["Facture F-2053", "Roux Conseil", "1 920,00 €"], ["Commande BC-0119", "Papeteries Dumas", "2 496,00 €"], ["Devis D-0314", "Bertin & Cie", "1 384,32 €"], ["Facture F-2048", "Bertin & Cie", "1 240,00 €"], ["Facture F-2049", "Roux Conseil", "3 860,40 €"], ["Facture F-2044", "Lemaire SAS", "684,00 €"]];
export const Quinze: React.FC = () => {
  const f = useF(), t = f - D.quinze, c = p(t, 21, 10, E.recul), b = 3.5 * p(t, 20, 9, lin);
  return <Scene de={D.quinze} a={D.seize} e={{ s: 1.5 }} v={{ s: 0.74 }}><div style={{ position: "absolute", inset: 0, filter: b > 0.2 ? `blur(${b}px)` : undefined }}><Verre x={210} y={-90} w={1500} h={1260} r={64} cadre={20} style={{ backdropFilter: undefined }}>
    {RANGS.map((r, i) => { const a = -5 + Math.abs(i - 3) * 1.8, ici = i === 3; return <div key={i} style={{ opacity: ici && c > 0.05 ? 0 : p(t, a, 5, lin), transform: `translateY(${(1 - vient(t, a, 9)) * 36}px)` }}><div style={abs(0, 60 + i * 164, 1460, 2, { background: teint("rgba(255,255,255,.07)") })} />{r.map((v, j) => <Gros key={j} t={46} c={ici ? teint("#fff") : GRIS} style={{ ...abs([70, 640, 1010][j], 112 + i * 164, j === 2 ? 380 : undefined), textAlign: j === 2 ? "right" : "left", fontVariantNumeric: "tabular-nums" }}>{v}</Gros>)}</div>; })}</Verre></div>
    {c > 0.05 ? <div style={abs(mix(230, 110, c), mix(482, 466, c), mix(1460, 1700, c), mix(164, 184, c), { borderRadius: 40, overflow: "hidden", boxShadow: teint(`0 44px 100px rgba(60,46,240,${0.55 * c})`) })}><div style={{ position: "absolute", inset: 0, opacity: p(c, 0.05, 0.4, lin), background: CHOISI, boxShadow: teint("inset 0 2px 0 rgba(255,255,255,.24)"), borderRadius: 40 }} />{RANGS[3].map((v, j) => <Gros key={v} t={mix(46, 66, c)} style={{ ...abs(mix([70, 640, 1010][j], [84, 740, 1200][j], c), 52, j === 2 ? mix(380, 416, c) : undefined), textAlign: j === 2 ? "right" : "left", color: j === 1 ? teint("rgba(255,255,255,.76)") : teint("#fff") }}>{v}</Gros>)}</div> : null}
    <Doigt clics={[D.quinze + 45]} teinte={teint("#f1efff")} cles={[{ f: D.quinze + 27, x: 760, y: 1130, o: 0 }, { f: D.quinze + 29, x: 750, y: 1080, o: 1 }, { f: D.quinze + 42, x: 620, y: 594, o: 1, ease: E.arrivee }]} /></Scene>;
};
/** Les lignes qu'on ne lit pas : grises dès leur arrivée. */
const GRIS = teint("#666c80");

/**
 * 16 À 21 · Evey 829 à 1130. UN SEUL MONDE, SANS COUPE : la carte du devis, ce qu'il a compris en bas à droite, les barres du stock en dessous.
 * La caméra va de l'un à l'autre ; les deux fenêtres naissent sous la main.
 */
const CX = 1840, CY = 900, BY = 1340;
type Vue = [number, number, number];
const VUES: { v: Vue; pic: number; av: number; tau: number }[] = [
  { v: [960, 540, 1], pic: 0, av: 0, tau: 1 }, { v: [960 + CX, 540 + CY, 1], pic: D.dixsept, av: 10, tau: 3 }, { v: [985, 452, 1.42], pic: D.dixhuit, av: 14, tau: 4 },
  { v: [960, 540, 1.3], pic: D.dixneuf + 3, av: 6, tau: 3.4 }, { v: [960, 540 + BY, 1], pic: D.vingt, av: 9, tau: 4.2 }, { v: [1010, 560 + BY, 1.24], pic: D.vingtun, av: 9, tau: 3 },
];
const Fiche: React.FC<{ t: number; survol: number }> = ({ t, survol }) => { const m = 1384.32 * p(t, -6, 21, E.arrivee), [e, c] = m.toFixed(2).split("."); return (<Verre x={290} y={150} w={1340} h={780} r={62} cadre={22} fond={teint("linear-gradient(180deg,#111015 0%,#131217 36%,rgba(17,21,40,.95) 60%,rgba(24,38,80,.86) 82%,rgba(58,54,60,.76) 100%)")} style={{ backdropFilter: undefined, background: teint("linear-gradient(180deg,rgba(214,172,92,.62),rgba(170,196,214,.44) 34%,rgba(120,132,160,.2) 66%,rgba(180,140,70,.32))") }}>
  <Gros t={48} c={teint("#a2a3b1")} style={abs(64, 66)}>Bertin & Cie</Gros><Bouton t={44} h={98} fond={teint("rgba(255,255,255,.09)")} couleur={survol > 0.5 ? ENCRE : teint("#dcdde8")} style={{ ...abs(1032, 46, 204, 98), fontFamily: GEIST, letterSpacing: "-0.03em", borderRadius: 30, overflow: "hidden" }}><span style={{ position: "absolute", inset: 0, background: AMBRE, opacity: survol }} /><span style={{ position: "relative" }}>Relire</span></Bouton>
  <Gros t={190} style={{ ...abs(56, 212), fontWeight: 500, letterSpacing: "-0.06em", fontVariantNumeric: t < 18 ? "tabular-nums" : undefined }}>{e.replace(/\B(?=(\d{3})+$)/g, " ")},{c} €</Gros>
  {["Devis", "Stock", "Facture", "Paiement"].map((n, i) => <div key={n} style={abs(64 + i * 298, 540, 274)}><div style={{ height: 20, borderRadius: 20, overflow: "hidden", background: teint("rgba(255,255,255,.13)") }}>{i === 0 ? <div style={{ width: `${100 * p(t, 3, 9, E.jet)}%`, height: 20, borderRadius: 20, background: teint("rgba(255,255,255,.82)") }} /> : i === 1 ? <div style={{ width: `${50 * p(t, 11, 12, E.jet)}%`, height: 20, borderRadius: 20, background: survol > 0.5 ? teint("rgba(255,255,255,.4)") : choix("#f5a92f", BLEU) }} /> : null}</div>{i === 1 ? <Gros t={46} c={survol > 0.5 ? teint("#c9cad6") : teint("#f9bf62")} style={{ marginTop: 26, opacity: p(t, 6, 6, lin) }}>{n}</Gros> : null}</div>)}</Verre>); };

/* 17 : les phrases montent et s'effacent, la dernière est nette (Lovable, 38,1 s). 21st.dev 19160 (un titre avec son signe, le texte dessous, fondu en haut), texte 14 × 5,1 puis × 7,4 */
const COMPRIS: [number, React.ReactNode][] = [[-4, "Le devis demande 24 cartouches."], [16, "Il en reste 12 en stock."], [34, <>200 arrivent <span style={{ color: teint("#4be08a") }}>jeudi.</span></>]];
const Compris: React.FC<{ t: number }> = ({ t }) => (<Verre x={250 + CX} y={-90 + CY} w={1420} h={1030} r={74} cadre={22} fond={teint("linear-gradient(180deg,#111015 0%,#131217 46%,rgba(17,21,40,.95) 70%,rgba(24,38,80,.86) 100%)")} style={{ backdropFilter: undefined, background: teint("linear-gradient(180deg,rgba(214,172,92,.62),rgba(170,196,214,.44) 50%,rgba(180,140,70,.4))") }}>
  <Ligne g={24} style={abs(84, 172)}><Sparkles size={50} color={teint("#8d8ea2")} strokeWidth={1.6} /><Gros t={48} c={teint("#8d8ea2")}>Ce que l’agent a compris</Gros></Ligne>
  {COMPRIS.map(([a, m], i) => { const r = p(t, a, 9, E.jet), un = i < 2 ? p(t, COMPRIS[i + 1][0] - 6, 9, E.doux) : 0, deux = i < 1 ? p(t, COMPRIS[2][0] - 6, 9, E.doux) : 0, dernier = i === 2, h = mix(mix(650, 484, un), 344, deux), taille = dernier ? 104 : 84; return t < a ? null : <Gros key={i} t={taille} c={gris(1 - 0.52 * un - 0.2 * deux)} style={{ ...abs(dernier ? 80 : 84, h + (1 - r) * 70), fontWeight: 500, letterSpacing: "-0.045em", opacity: p(t, a, 5, lin), transformOrigin: "0 50%", transform: `scale(${mix(1, 72 / 84, un)})` }}>{m}</Gros>; })}</Verre>);
const gris = (q: number) => `rgb(${[mix(20, 255, q), mix(24, 255, q), mix(38, 255, q)].map((v) => Math.round(Math.max(0, v))).join(",")})`;

/* 20 : la main sur une barre, la bulle avec le chiffre (Lovable, 35,6 s). Bulle et barres de 21st.dev 47763 (texte 12, angle 8), × 4,3 et × 6,5 */
const Stock: React.FC<{ t: number }> = ({ t }) => { const a = p(t, -3, 13, E.arrivee), b = p(t, 2, 13, E.arrivee), bulle = vient(t, 21, 8); return (<div style={{ position: "absolute", left: 0, top: BY }}><Verre x={230} y={-100} w={1460} h={1050} r={74} cadre={22} style={{ backdropFilter: undefined }} fond={teint("linear-gradient(180deg,#111015 0%,#131217 46%,rgba(17,21,40,.95) 70%,rgba(24,38,80,.86) 100%)")}>
  <Gros t={48} c={teint("#8d8ea2")} style={abs(80, 160)}>Cartouche d’encre noire</Gros><div style={abs(80, 868, 1256, 2, { background: teint("rgba(255,255,255,.1)") })} />
  <div style={abs(210, 868 - 580 * a, 400, 580 * a, { borderRadius: "44px 44px 0 0", background: teint("linear-gradient(180deg,rgba(255,255,255,.15),rgba(255,255,255,.07))"), display: "grid", justifyItems: "center", paddingTop: 34, overflow: "hidden" })}><Gros t={96} c={teint("#9b9cad")} style={{ fontWeight: 500, opacity: p(t, 2, 6, lin) }}>24</Gros></div><div style={abs(806, 868 - 290 * b, 400, 290 * b, { borderRadius: "44px 44px 0 0", background: choix("linear-gradient(180deg,#f8b244,#e08d12)", "linear-gradient(180deg,#4a86ff,#1f5bff)"), boxShadow: teint("0 0 90px rgba(226,150,34,.35)") })} />
  <Gros t={48} c={teint("#8d8ea2")} style={{ ...abs(210, 896, 400), textAlign: "center" }}>Demandées</Gros><Gros t={48} style={{ ...abs(806, 896, 400), textAlign: "center" }}>En stock</Gros></Verre>
  {bulle ? <div style={abs(1010, 236, 500, 196, { transformOrigin: "50% 140%", opacity: p(t, 21, 3, lin), transform: `translateY(${(1 - bulle) * 60}px) scale(${mix(0.6, 1, bulle)})`, borderRadius: 52, background: teint("#fff"), boxShadow: teint("0 40px 90px rgba(0,0,0,.5)"), display: "flex", alignItems: "baseline", justifyContent: "center", gap: 20, paddingTop: 24 })}><Gros t={124} c={teint("#17151d")} style={{ fontWeight: 500, letterSpacing: "-0.06em" }}>12</Gros><Gros t={52} c={teint("#6d6a77")}>cartouches</Gros></div> : null}</div>); };

/* 19 et 21 : les deux fenêtres. 21st.dev 34745 (marge 24, largeur 480 au plus), × 2,6 : un titre, une phrase ou un champ, un bouton */
const Boite: React.FC<{ y: number; h: number; bord: string; halo: string; titre: string; bouton: string; fond: string; encre?: string; presse?: number; style?: React.CSSProperties; children: React.ReactNode }> = ({ y, h, bord, halo, titre, bouton, fond, encre, presse = 0, style, children }) => <div style={abs(400, y, 1120, h, { borderRadius: 56, padding: "62px 66px", background: teint("linear-gradient(180deg,#1a181e,#17171f 60%,#1a1d2e)"), boxShadow: teint(`0 0 0 3px ${bord}, 0 0 90px ${halo}, 0 60px 120px rgba(0,0,0,.6)`), ...style })}><Gros t={68} style={{ fontWeight: 500 }}>{titre}</Gros>{children}<Bouton t={46} h={116} fond={fond} couleur={encre} style={{ position: "absolute", right: 60, bottom: 56, padding: "0 56px", borderRadius: 36, fontFamily: GEIST, letterSpacing: "-0.03em", transform: `scale(${1 - 0.06 * presse})` }}>{bouton}</Bouton></div>;
const appui = (f: number, a: number) => p(f, a - 3, 3, lin) * (1 - p(f, a, 6, E.jet));

export const SeizeVingtUn: React.FC = () => {
  const f = useF(); if (f < D.seize || f >= D.vingtdeux) return null;
  let [cx, cy, s]: Vue = VUES[0].v; for (let i = 1; i < VUES.length; i++) { const { v, pic, av, tau } = VUES[i], w = VUES[i - 1].v, q = va(f, pic, av, tau); cx += (v[0] - w[0]) * q; cy += (v[1] - w[1]) * q; s += (v[2] - w[2]) * q; }
  const k = freine(f + 0.5, D.seize, 3.4), z = part(f + 0.5, D.vingtdeux, 9), g = 1.5 ** k * 0.74 ** z;
  const v20 = va(f, D.vingt, 9, 4.2), n19 = f < D.dixneuf + 1 ? 0 : 1 - Math.exp(-(f - D.dixneuf - 1) / 2.6), n21 = f < D.vingtun - 3 ? 0 : 1 - Math.exp(-(f - D.vingtun + 3) / 2.6);
  const voile = n19 * (1 - v20), flou19 = 16 * n19, flou21 = 16 * n21, survol = p(f, D.dixhuit + 5, 3, lin) * (1 - p(f, D.vingt, 1, lin));
  return <div style={{ position: "absolute", inset: 0, transform: `scale(${g})` }}>
    <Cam cx={cx} cy={cy} s={s}>
      {f < D.vingt + 14 && !(f > D.dixsept + 14 && f < D.dixhuit - 14) ? <div style={{ position: "absolute", inset: 0, width: 1920, height: 1080, filter: flou19 > 0.3 ? `blur(${flou19 / s}px)` : undefined }}><Fiche t={f - D.seize} survol={survol} /></div> : null}
      {f > D.dixsept - 11 && f < D.dixhuit + 14 ? <Compris t={f - D.dixsept} /> : null}
      {f > D.vingt - 10 ? <div style={{ position: "absolute", inset: 0, width: 1920, height: 2600, filter: flou21 > 0.3 ? `blur(${flou21 / s}px)` : undefined }}><Stock t={f - D.vingt} /></div> : null}
    </Cam>
    <AbsoluteFill style={{ opacity: 0.45 * (1 - 0.4 * voile), mixBlendMode: "screen", background: teint("linear-gradient(180deg,rgba(0,0,0,0) 30%,rgba(26,44,96,.5) 62%,rgba(60,58,70,.42) 82%,rgba(168,104,14,.62) 100%)") }} />
    <div style={{ position: "absolute", inset: -400, opacity: Math.max(voile, n21), background: teint("rgba(8,8,14,.5)") }} />
    {n19 > 0 && v20 < 0.999 ? <div style={{ position: "absolute", inset: 0, opacity: p(f, D.dixneuf + 1, 2.5, lin), transform: `translate(${mix(590, 0, n19)}px,${mix(-250, 0, n19) - 1500 * v20}px) scale(${mix(0.1, 1, n19) * mix(1, 0.6, v20)})` }}><Boite y={260} h={560} bord={choix("#e29a22", BLEU)} halo={teint("rgba(226,154,34,.3)")} titre="Relisez avant l’envoi." bouton="Valider" fond={AMBRE} encre={ENCRE} presse={appui(f, D.vingt - 9)}><Gros t={52} c={teint("#a4a3b0")} style={{ marginTop: 40, lineHeight: 1.4 }}>Le devis de Bertin & Cie est prêt.<br />Rien ne part sans vous.</Gros></Boite></div> : null}
    {n21 > 0 ? <div style={{ position: "absolute", inset: 0, opacity: p(f, D.vingtun - 3, 2.5, lin), transform: `translate(${mix(300, 0, n21)}px,${mix(-20, 0, n21)}px) scale(${mix(0.1, 1, n21)})` }}><Boite y={196} h={700} bord={teint("#8a7bff")} halo={teint("rgba(120,96,255,.55)")} titre="Donnez une consigne." bouton="Enregistrer" fond={CHOISI} presse={appui(f, D.vingtdeux - 10)}><div style={{ marginTop: 44, height: 264, borderRadius: 36, background: teint("rgba(255,255,255,.045)"), boxShadow: teint("inset 0 0 0 2px rgba(255,255,255,.14)"), padding: "46px 48px", boxSizing: "border-box" }}><Gros t={58} style={{ lineHeight: 1.38 }}><Saisie de={D.vingtun + 1} cad={0.82}>Prévenez-moi dès qu’un devis</Saisie><br /><Saisie de={D.vingtun + 1 + 28 * 0.82} cad={0.82}>dépasse le stock.</Saisie><span style={{ display: "inline-block", width: 5, height: 60, background: teint("#8a7bff"), verticalAlign: -12, marginLeft: 10, opacity: f > D.vingtun + 39 ? 1 : 0 }} /></Gros></div></Boite></div> : null}
    <Mains />
  </div>;
};
/** Une seule main, du bouton « Relire » à « Enregistrer ». */
const Mains: React.FC = () => <Doigt t={190} clics={[D.dixneuf, D.vingt - 9, D.vingtun - 4, D.vingtdeux - 10]} cles={[
  { f: D.dixhuit, x: 2010, y: 760, o: 1 }, { f: D.dixhuit + 11, x: 1686, y: 326, o: 1, ease: E.arrivee }, { f: D.dixneuf + 1, x: 1686, y: 326, o: 1 },
  { f: D.dixneuf + 18, x: 1400, y: 744, o: 1 }, { f: D.vingt - 8, x: 1400, y: 744, o: 1 }, { f: D.vingt + 6, x: 1480, y: 800, o: 1 }, { f: D.vingt + 19, x: 1270, y: 548, o: 1 }, { f: D.vingtun - 4, x: 1270, y: 548, o: 1 },
  { f: D.vingtun + 9, x: 1600, y: 930, o: 1, ease: E.arrivee }, { f: D.vingtun + 46, x: 1600, y: 930, o: 1 }, { f: D.vingtun + 60, x: 1376, y: 800, o: 1 }]} />;
