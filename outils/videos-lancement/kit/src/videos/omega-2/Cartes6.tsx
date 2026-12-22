import { BookOpenCheck, Boxes, Check, FileText, Landmark, PackageCheck, ReceiptEuro, ShoppingCart, Store, TriangleAlert, Truck } from "lucide-react";
import React from "react";
import { base, Coche, Etat, Initiales, MENTION, Montant, Puce, TITRE, Ton } from "../../kit/Cartes";
import { Rouleau } from "../../kit/Objets";
import { alpha, C, CARTE, E, melange, mix } from "../../kit/theme";
import { CH, CW, instant, Nom, PASSAGE } from "./fil";
import { im, q, useT } from "./outils";

/**
 * LES SIX CARTES du voyage. Même format, six dessins différents : un devis à signer, des rayons, une route de commande, un total, un rapprochement, une écriture.
 * `dessus` : ce qui passe par-dessus le trait (le reste est dessous). Données de la démonstration publiée ; HT et TVA se déduisent du total de 2 150,00 €.
 */
const A = "#dc1230", FILET = "#ececef";
export const Coque: React.FC<{ children: React.ReactNode; dessus?: boolean }> = ({ children, dessus }) => (
  <div style={{ ...base, position: "absolute", width: CW, height: CH, borderRadius: 34, ...(dessus ? {} : { background: "linear-gradient(180deg,#ffffff 70%,#fcfcfd)", boxShadow: "0 0 0 1px rgba(28,36,48,.06), 0 2px 4px rgba(28,36,48,.05), 0 18px 34px -14px rgba(28,44,48,.16), 0 60px 100px -36px rgba(28,44,48,.34), inset 0 1.5px 0 #fff, inset 0 -2px 0 rgba(28,36,48,.035)" }) }}>{children}</div>
);
/** Le contenu se révèle quand la caméra approche : flou puis net, une ligne après l'autre. */
const Vient: React.FC<{ de: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ de, children, style }) => { const t = useT(), u = q(t, de, de + 0.42); return <div style={{ ...style, opacity: Math.min(1, u * 1.5), filter: u < 0.97 ? `blur(${(1 - u) * 9}px)` : undefined, transform: `translateY(${(1 - u) * 16}px)` }}>{children}</div>; };
const Tete: React.FC<{ de: number; puce: React.ReactNode; ton: Ton; titre: string; sous: React.ReactNode; droite?: React.ReactNode }> = ({ de, puce, ton, titre, sous, droite }) => (
  <Vient de={de} style={{ position: "absolute", left: 44, right: 44, top: 34, height: 72, display: "flex", alignItems: "center", gap: 20 }}><Puce taille={64} ton={ton}>{puce}</Puce><div style={{ flex: 1 }}><div style={{ ...TITRE, fontSize: 42 }}>{titre}</div><div style={{ fontSize: 24, color: C.gris2, marginTop: 4 }}>{sous}</div></div>{droite}</Vient>
);
const Pied: React.FC<{ de: number; children: React.ReactNode; h?: number }> = ({ de, children, h = 72 }) => <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: h, padding: "0 44px", display: "flex", alignItems: "center", boxShadow: `inset 0 1.5px 0 ${FILET}`, background: "#fbfbfc", borderRadius: "0 0 34px 34px", fontSize: 25, color: C.gris2 }}><Vient de={de} style={{ display: "flex", alignItems: "center", gap: 14, width: "100%" }}>{children}</Vient></div>;
/** Un état remplace l'autre à l'instant `t0` : le nouveau pousse l'ancien vers le haut. */
const Bascule: React.FC<{ t0: number; avant: [string, "vert" | "ambre" | "bleu" | "gris"]; apres: [string, "vert" | "bleu"]; w: number }> = ({ t0, avant, apres, w }) => { const t = useT(), u = q(t, t0, t0 + 0.36), v = q(t, t0 - 0.02, t0 + 0.2, E.doux); return <div style={{ position: "relative", width: w, height: 48 }}>{v < 1 ? <div style={{ position: "absolute", right: 0, opacity: 1 - v, transform: `translateY(${-v * 20}px)` }}><Etat ton={avant[1]} taille={24}>{avant[0]}</Etat></div> : null}{u > 0 ? <div style={{ position: "absolute", right: 0, opacity: Math.min(1, u * 1.6), transform: `translateY(${(1 - u) * 22}px)` }}><Etat ton={apres[1]} taille={24}>{apres[0]}</Etat></div> : null}</div>; };
const Colonnes: React.FC<{ y: number; g: string; noms: string[]; droite?: number }> = ({ y, g, noms, droite = 1 }) => <div style={{ position: "absolute", left: 0, right: 0, top: y, height: 46, padding: "0 44px", display: "grid", gridTemplateColumns: g, alignItems: "center", background: "#f8f8fa", boxShadow: `inset 0 1.5px 0 ${FILET}, inset 0 -1.5px 0 ${FILET}`, fontSize: 19, ...MENTION }}>{noms.map((n, i) => <span key={n} style={{ textAlign: i >= droite ? "right" : "left" }}>{n}</span>)}</div>;

/* 1. LE DEVIS ------------------------------------------------------------------------------------------- */
const ARTICLES = [{ nom: "Cartouche d’encre noire", ref: "CE-N01", c: ["#4a4a50", "#17171a"] as const }, { nom: "Ramette A4, carton de 5", ref: "Papier", c: ["#f6c56c", "#e79a2c"] as const }, { nom: "Classeur à levier", ref: "Classement", c: ["#5b98f3", "#2a68d8"] as const }];
/** Case de la signature, et du bouton qui la précède. */ export const CASE = { x: 476, y: 392, w: 380, h: 150 };
const Devis: React.FC<{ dessus: boolean; signe: number }> = ({ dessus, signe }) => {
  const t = useT(), D = 16.35, s = q(t, signe, signe + 0.3); if (dessus) return null;
  return (<>
    <Tete de={D} ton="noir" puce={<FileText size={34} strokeWidth={2.2} />} titre="Devis D-0312" sous={<>Lemaire SAS<span style={{ color: "#c3c3c9" }}> · </span>20 novembre 2026</>} droite={<Bascule t0={signe + 0.75} avant={["Envoyé", "bleu"]} apres={["Accepté", "vert"]} w={170} />} />
    <Colonnes y={134} g="1fr 210px" noms={["Désignation", "Livré depuis"]} />
    {ARTICLES.map((a, i) => <Vient key={a.nom} de={D + 0.06 + i * 0.05} style={{ position: "absolute", left: 44, right: 44, top: 180 + i * 62, height: 62, display: "flex", alignItems: "center", gap: 18, boxShadow: i ? `inset 0 1.5px 0 #f1f1f4` : undefined }}><Puce taille={40} couleurs={a.c}><PackageCheck size={22} strokeWidth={2.2} /></Puce><span style={{ fontSize: 27, fontWeight: 600, letterSpacing: "-0.02em" }}>{a.nom}</span><span style={{ fontSize: 23, color: C.gris }}>{a.ref}</span><span style={{ marginLeft: "auto", fontSize: 24, color: C.gris2 }}>{i === 1 ? "Dépôt nord" : "Nord et sud"}</span></Vient>)}
    <div style={{ position: "absolute", left: 44, right: 44, top: 372, height: 1.5, background: FILET }} />
    <Vient de={D + 0.1} style={{ position: "absolute", left: 44, top: 392 }}><div style={{ fontSize: 21, ...MENTION }}>Total TTC</div><Montant valeur="2 150,00" unite="€" taille={72} style={{ marginTop: 2 }} /><div style={{ fontSize: 23, color: C.gris2, marginTop: 6 }}>dont 358,33 € de TVA</div></Vient>
    <div style={{ position: "absolute", left: CASE.x, top: CASE.y, width: CASE.w, height: CASE.h, borderRadius: 22, background: "#fafafb", boxShadow: `inset 0 0 0 1.5px #e6e6ea, inset 0 3px 8px rgba(28,36,48,.035)`, opacity: s }}><span style={{ position: "absolute", left: 24, top: 114, fontSize: 20, fontWeight: 500, color: C.gris }}>Bon pour accord, Lemaire SAS</span></div>
    <Pied de={D + 0.14}><b style={{ color: C.encre, fontWeight: 600 }}>38 articles</b><span style={{ color: "#c3c3c9" }}>·</span>valable 30 jours</Pied>
  </>);
};

/* 2. LE STOCK ------------------------------------------------------------------------------------------- */
type Carton = { x: number; y: number; t: number; d: number };
const CARTONS: Carton[] = (() => { const o: Carton[] = []; for (const y of [172, 274, 340, 406, 508]) for (let i = 0; i < 13; i++) { const x = i < 7 ? 44 + i * 60 : 508 + (i - 7) * 59.500, k = instant("stock", x + 25, y + 25); o.push({ x, y, t: k.t, d: k.d + (i % 3) * 0.4 }); } return o; })();
const RESERVES = [...CARTONS].sort((a, b) => a.d - b.d).slice(0, 38).sort((a, b) => a.t - b.t);
const Stock: React.FC<{ dessus: boolean }> = ({ dessus }) => {
  const t = useT(), D = PASSAGE.stock[0] - 0.45; if (dessus) return null;
  return (<>
    <Tete de={D} ton="ambre" puce={<Boxes size={35} strokeWidth={2.2} />} titre="Stock" sous={<>Livraison BL-0871<span style={{ color: "#c3c3c9" }}> · </span>Lemaire SAS</>} droite={<div style={{ display: "flex", alignItems: "center", gap: 14 }}><Rouleau valeur={(f) => RESERVES.filter((r) => r.t <= f / 30).length + 0.0} chiffres={2} taille={70} police={CARTE} graisse={600} largeur={0.54} /><span style={{ fontSize: 23, lineHeight: 1.12, fontWeight: 500, color: C.gris2 }}>articles<br />réservés</span></div>} />
    {[["Dépôt nord", 44], ["Dépôt sud", 508]].map(([n, x]) => <Vient key={n} de={D + 0.05} style={{ position: "absolute", left: Number(x), top: 132, fontSize: 21, fontWeight: 600, color: C.gris2 }}>{n}</Vient>)}
    {CARTONS.map((c, i) => { const r = RESERVES.includes(c), u = r ? q(t, c.t, c.t + 0.34) : 0, v = q(t, D + 0.03 + (i % 13) * 0.012, D + 0.4 + (i % 13) * 0.012), saut = u > 0 && u < 1 ? Math.sin(u * Math.PI) * 5 : 0; return (
      <div key={i} style={{ position: "absolute", left: c.x, top: c.y - saut, width: 50, height: 50, borderRadius: 11, opacity: v, background: `linear-gradient(180deg,${melange("#f4f3f1", "#f5d49b", u)},${melange("#eae8e5", "#e5b25e", u)})`, boxShadow: `inset 0 1.5px 0 rgba(255,255,255,.75), inset 0 -2px 0 rgba(90,60,10,${mix(0.04, 0.1, u)}), 0 ${mix(1, 5, u)}px ${mix(2, 9, u)}px -2px rgba(90,60,10,${mix(0.1, 0.34, u)})` }}><span style={{ position: "absolute", left: 20, top: 0, width: 10, height: 17, borderRadius: "0 0 2px 2px", background: `rgba(255,255,255,${mix(0.75, 0.62, u)})` }} />{u > 0.05 ? <Check size={24} strokeWidth={3.4} color="#7a4b06" style={{ position: "absolute", left: 13, top: 20, opacity: u, transform: `scale(${mix(0.5, 1, u)})` }} /> : null}</div>); })}
    <Pied de={D + 0.12} h={68}><TriangleAlert size={25} strokeWidth={2.4} color="#c2740c" /><span><b style={{ color: C.encre, fontWeight: 600 }}>Cartouche d’encre noire</b> : 12 en stock, seuil à 40</span><span style={{ marginLeft: "auto" }}><Bascule t0={PASSAGE.stock[1] - 0.35} avant={["Sous le seuil", "ambre"]} apres={["À commander", "bleu"]} w={210} /></span></Pied>
  </>);
};

/* 3. LA COMMANDE ---------------------------------------------------------------------------------------- */
const LIGNES: [string, string, string, string][] = [["Cartouche d’encre noire", "200", "6,20", "1 240,00"], ["Ramette A4, carton de 5", "10", "48,00", "480,00"], ["Classeur à levier", "150", "2,40", "360,00"]];
const N1 = 104, N2 = 640, DEP = instant("commande", N1, 482).t, ARR = instant("commande", N2, 482).t;
/** Pendant ce temps, c'est le bon de commande qui avance à la tête du trait. */ export const ROUTE: [number, number] = [DEP, ARR];
const Commande: React.FC<{ dessus: boolean }> = ({ dessus }) => {
  const t = useT(), D = PASSAGE.commande[0] - 0.45, G = "1fr 100px 130px 170px", u = q(t, DEP + 0.05, ARR + 0.05, (x) => x);
  if (dessus) return (<>
    {[[N1, "vert", <Boxes key="b" size={30} strokeWidth={2.2} />], [N2, "bleu", <Store key="s" size={30} strokeWidth={2.2} />]].map(([x, ton, ic]) => <Vient key={String(x)} de={D + 0.1} style={{ position: "absolute", left: Number(x) - 29, top: 453 }}><Puce taille={58} ton={ton as Ton} style={{ outline: "6px solid #f6f6f8" }}>{ic as React.ReactNode}</Puce></Vient>)}
    {u > 0 && u < 1 ? <div style={{ position: "absolute", left: mix(N1 + 60, N2 - 60, E.doux(u)) - 27, top: 482 - 34 - 26 * Math.sin(u * Math.PI), width: 54, height: 68, borderRadius: 10, background: "#fff", boxShadow: "0 0 0 1.5px rgba(28,36,48,.08), 0 16px 26px -8px rgba(28,36,48,.34)", opacity: Math.min(1, Math.min(u, 1 - u) * 9), padding: 9, boxSizing: "border-box", transform: `rotate(${mix(-5, 4, u)}deg)` }}>{[26, 36, 31, 36].map((w, i) => <div key={i} style={{ width: w, height: i ? 5 : 8, borderRadius: 3, background: i ? "#dcdce1" : A, marginBottom: 6 }} />)}</div> : null}
  </>);
  return (<>
    <Tete de={D} ton="bleu" puce={<ShoppingCart size={33} strokeWidth={2.2} />} titre="Commande BC-0119" sous="Réassort du dépôt nord" droite={<Bascule t0={ARR + 0.02} avant={["À envoyer", "gris"]} apres={["Envoyée", "vert"]} w={180} />} />
    <Colonnes y={130} g={G} noms={["Article", "Qté", "Prix", "Total"]} />
    {LIGNES.map((l, i) => <Vient key={l[0]} de={D + 0.05 + i * 0.05} style={{ position: "absolute", left: 44, right: 44, top: 176 + i * 56, height: 56, display: "grid", gridTemplateColumns: G, alignItems: "center", fontSize: 26, boxShadow: i ? "inset 0 1.5px 0 #f1f1f4" : undefined }}><b style={{ fontWeight: 600, letterSpacing: "-0.02em" }}>{l[0]}</b><span style={{ textAlign: "right", color: C.gris2 }}>{l[1]}</span><span style={{ textAlign: "right", color: C.gris2 }}>{l[2]}</span><b style={{ textAlign: "right", fontWeight: 600 }}>{l[3]}</b></Vient>)}
    <Vient de={D + 0.18} style={{ position: "absolute", left: 44, right: 44, top: 344, height: 60, display: "flex", alignItems: "center", boxShadow: `inset 0 2px 0 #dedee3`, fontSize: 25, color: C.gris2 }}>Total TTC<Montant valeur="2 496,00" unite="€" taille={38} style={{ marginLeft: "auto" }} /></Vient>
    <div style={{ position: "absolute", left: 30, right: 30, top: 418, height: 136, borderRadius: 24, background: "#f6f6f8", boxShadow: "inset 0 0 0 1.5px #ededf0" }} />
    <div style={{ position: "absolute", left: 60, top: 479, width: 580, height: 7, borderRadius: 7, background: "#e4e4e9" }} />
    <Vient de={D + 0.12} style={{ position: "absolute", left: 60, top: 519, fontSize: 21, fontWeight: 500, color: C.gris2 }}>Votre dépôt</Vient><Vient de={D + 0.12} style={{ position: "absolute", left: N2 - 100, width: 200, textAlign: "center", top: 519, fontSize: 21, fontWeight: 500, color: C.gris2 }}>Papeteries Dumas</Vient>
    <Pied de={D + 0.2}><Truck size={27} strokeWidth={2.2} color={C.encre} /><span>Livraison attendue <b style={{ color: C.encre, fontWeight: 600 }}>jeudi 26 novembre</b></span></Pied>
  </>);
};

/* 4. LA FACTURE ------------------------------------------------------------------------------------------ */
const TRAIT = instant("facture", 640, 482).t;
const Facture: React.FC<{ dessus: boolean }> = ({ dessus }) => {
  const D = PASSAGE.facture[0] - 0.45; if (dessus) return null;
  return (<>
    <div style={{ position: "absolute", inset: 0, right: 66 }}><Tete de={D} ton="vert" puce={<ReceiptEuro size={34} strokeWidth={2.2} />} titre="Facture F-2054" sous={<>Devis D-0312<span style={{ color: "#c3c3c9" }}> · </span>livraison BL-0871</>} droite={<Bascule t0={TRAIT + 0.12} avant={["Brouillon", "gris"]} apres={["Prête", "vert"]} w={170} />} />
      <Vient de={D + 0.05} style={{ position: "absolute", left: 44, right: 0, top: 136, height: 96, borderRadius: 20, background: "linear-gradient(150deg,#ffffff 20%,#f4f5f8)", boxShadow: "inset 0 0 0 1.5px #e9e9ee", display: "flex", alignItems: "center", gap: 18, padding: "0 24px" }}><Initiales nom="Lemaire SAS" taille={52} k={1} /><div style={{ flex: 1 }}><div style={{ fontSize: 28, fontWeight: 600, letterSpacing: "-0.02em" }}>Lemaire SAS</div><div style={{ fontSize: 22, color: C.gris2 }}>38 articles livrés</div></div><div style={{ textAlign: "right" }}><div style={{ fontSize: 22, color: C.gris2 }}>Échéance</div><div style={{ fontSize: 26, fontWeight: 600 }}>22 décembre</div></div></Vient>
      {[["Montant hors taxes", "1 791,67"], ["TVA à 20 %", "358,33"]].map(([n, v], i) => <Vient key={n} de={D + 0.1 + i * 0.05} style={{ position: "absolute", left: 44, right: 0, top: 246 + i * 52, height: 52, display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: 26, color: C.gris2, boxShadow: i ? "inset 0 1.5px 0 #f1f1f4" : undefined }}>{n}<b style={{ fontWeight: 600, color: C.encre }}>{v} €</b></Vient>)}
      <Vient de={D + 0.2} style={{ position: "absolute", left: 44, top: 402, fontSize: 30, ...TITRE }}>Total TTC</Vient>
      <div style={{ position: "absolute", right: 0, top: 362 }}><Montant valeur="2 150,00" unite="€" taille={98} de={im(TRAIT - 0.5)} /></div></div>
    <Pied de={D + 0.2} h={96}><Coche t={q(useT(), TRAIT + 0.3, TRAIT + 0.7)} taille={36} couleur="#177a4b" rond /><span style={{ fontSize: 28 }}>Règlement attendu le <b style={{ color: C.encre, fontWeight: 600 }}>22 décembre</b></span></Pied>
  </>);
};

/* 5. LA BANQUE ------------------------------------------------------------------------------------------- */
const VIR: [string, string, number, number][] = [["VIR ROUX CONSEIL", "+3 860,40", 176, 176], ["VIR BERTIN ET CIE", "+1 240,00", 268, 278], ["VIR LEMAIRE SAS", "+2 150,00", 360, 482], ["PRLV PAPETERIES DUMAS", "−1 032,48", 452, 380]];
const TICKETS: [string, string, number][] = [["F-2049", "3 860,40", 176], ["F-2048", "1 240,00", 278], ["Facture 8841", "1 032,48", 380], ["F-2054", "2 150,00", 482]];
const LIEN = instant("banque", 520, 362).t, DEPART = instant("banque", 600, 482).t;
const Ligne: React.FC<{ l: (typeof VIR)[number]; u: number }> = ({ l, u }) => { const moi = l[2] === 360; return <div style={{ position: "absolute", left: 44, top: l[2] - 40, width: 456, height: 80, borderRadius: 18, background: moi ? melange("#ffffff", "#f1faf5", u) : "#fff", boxShadow: moi ? `inset 0 0 0 1.5px ${melange("#e6e6ea", "#9fd6ba", u)}, 0 ${10 + 6 * u}px ${20 + 8 * u}px -10px rgba(28,36,48,.24)` : `inset 0 0 0 1.5px ${FILET}`, display: "flex", alignItems: "center", gap: 14, padding: "0 18px" }}><Coche t={moi ? u : 1} taille={30} couleur="#177a4b" rond /><span style={{ fontSize: 21.5, fontWeight: 600, letterSpacing: "-0.02em", color: moi ? C.encre : C.gris2, whiteSpace: "nowrap" }}>{l[0]}</span><b style={{ marginLeft: "auto", fontSize: 25, fontWeight: 600, color: l[1][0] === "+" ? "#177a4b" : C.gris2, whiteSpace: "nowrap" }}>{l[1]}</b></div>; };
const Ticket: React.FC<{ k: (typeof TICKETS)[number]; u: number }> = ({ k, u }) => { const moi = k[2] === 482; return <div style={{ position: "absolute", left: 600, top: k[2] - 40, width: 256, height: 80, borderRadius: 18, background: moi ? "#fff" : "#fafafb", boxShadow: moi ? `inset 0 0 0 1.5px ${melange("#e6e6ea", "#9fd6ba", u)}, 0 14px 24px -10px rgba(28,36,48,.26)` : `inset 0 0 0 1.5px ${FILET}`, display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 22px" }}><span style={{ fontSize: 21, color: C.gris2 }}>{k[0]}{moi ? " · Lemaire SAS" : ""}</span><b style={{ fontSize: 27, fontWeight: 600, letterSpacing: "-0.01em", color: moi ? C.encre : C.gris2 }}>{k[1]} €</b></div>; };
/** 9 devient 10 : l'ancien nombre monte, le nouveau le pousse. */
const Compte: React.FC<{ t0: number }> = ({ t0 }) => { const t = useT(), u = q(t, t0, t0 + 0.4); return <span style={{ position: "relative", width: 42, height: 42, overflow: "hidden", display: "inline-block" }}>{[["9", -u * 44], ["10", (1 - u) * 44]].map(([n, y]) => <span key={n} style={{ position: "absolute", right: 0, top: 0, lineHeight: "42px", transform: `translateY(${y}px)` }}>{n}</span>)}</span>; };
const Banque: React.FC<{ dessus: boolean }> = ({ dessus }) => {
  const t = useT(), D = PASSAGE.banque[0] - 0.45, u = q(t, LIEN, LIEN + 0.4);
  if (dessus) return <><Vient de={D + 0.1}><Ligne l={VIR[2]} u={u} /></Vient><Vient de={D + 0.15}><Ticket k={TICKETS[3]} u={q(t, DEPART, DEPART + 0.4)} /></Vient></>;
  return (<>
    <Tete de={D} ton="violet" puce={<Landmark size={34} strokeWidth={2.2} />} titre="Banque" sous="Compte courant" droite={<div style={{ textAlign: "right" }}><div style={{ fontSize: 21, color: C.gris2 }}>Lignes rapprochées</div><div style={{ display: "flex", justifyContent: "flex-end", alignItems: "center", gap: 6, fontSize: 32, fontWeight: 600 }}><Compte t0={LIEN + 0.1} /><span style={{ color: C.gris }}>sur 12</span></div></div>} />
    <svg width={CW} height={CH} style={{ position: "absolute", inset: 0 }}>{VIR.filter((v) => v[2] !== 360).map((v) => <path key={v[0]} d={`M500 ${v[2]} C 552 ${v[2]}, 548 ${v[3]}, 600 ${v[3]}`} fill="none" stroke="#cfcfd6" strokeWidth="3.5" opacity={q(t, D + 0.25, D + 0.6)} />)}</svg>
    {VIR.map((l, i) => (l[2] === 360 ? null : <Vient key={l[0]} de={D + 0.05 + i * 0.04}><Ligne l={l} u={1} /></Vient>))}{TICKETS.map((k, i) => (k[2] === 482 ? null : <Vient key={k[0]} de={D + 0.1 + i * 0.04}><Ticket k={k} u={1} /></Vient>))}
    <Pied de={D + 0.2} h={84}>Même client, même montant.<span style={{ marginLeft: "auto" }}><Bascule t0={LIEN + 0.1} avant={["Reçu", "bleu"]} apres={["Rapproché", "vert"]} w={190} /></span></Pied>
  </>);
};

/* 6. LA COMPTABILITÉ -------------------------------------------------------------------------------------- */
const ECRITURE: [string, string, string, string, string][] = [["411", "Clients", "Lemaire SAS", "2 150,00", ""], ["707", "Ventes de marchandises", "F-2054", "", "1 791,67"], ["4457", "TVA collectée", "20 %", "", "358,33"]];
const FIN = PASSAGE.compta[1], CRED = instant("compta", 770, 482).t, DEB = instant("compta", 560, 482).t;
const Compta: React.FC<{ dessus: boolean }> = ({ dessus }) => {
  const t = useT(), D = PASSAGE.compta[0] - 0.45, G = "92px minmax(0,1fr) 180px 180px", ok = q(t, FIN - 0.12, FIN + 0.3);
  if (dessus) return ok > 0 ? <div style={{ position: "absolute", left: 44, top: 459, width: 46, height: 46, borderRadius: 46, background: "linear-gradient(180deg,#e8283f,#c90f2b)", display: "grid", placeItems: "center", transform: `scale(${mix(0.3, 1, ok)})`, opacity: Math.min(1, ok * 3), boxShadow: `0 0 0 6px #fff, 0 10px 18px -4px ${alpha(A, 0.5)}` }}><Check size={27} color="#fff" strokeWidth={3.6} /></div> : null;
  return (<>
    <Tete de={D} ton="noir" puce={<BookOpenCheck size={34} strokeWidth={2.1} />} titre="Comptabilité" sous={<>Journal des ventes<span style={{ color: "#c3c3c9" }}> · </span>facture F-2054</>} droite={<Bascule t0={FIN - 0.05} avant={["En cours", "gris"]} apres={["Équilibrée", "vert"]} w={190} />} />
    <Colonnes y={134} g={G} noms={["Compte", "Libellé", "Débit", "Crédit"]} droite={2} />
    {ECRITURE.map((l, i) => { const r = D + 0.3 + i * 0.2; return <div key={l[0]} style={{ position: "absolute", left: 44, right: 44, top: 180 + i * 68, height: 68, display: "grid", gridTemplateColumns: G, alignItems: "center", fontSize: 27, boxShadow: i ? "inset 0 1.5px 0 #f1f1f4" : undefined }}><Vient de={r} style={{ fontWeight: 600, color: C.gris2 }}>{l[0]}</Vient><Vient de={r + 0.03} style={{ fontWeight: 600, letterSpacing: "-0.02em", whiteSpace: "nowrap" }}>{l[1]}<span style={{ fontWeight: 400, fontSize: 23, color: C.gris, marginLeft: 12, letterSpacing: 0 }}>{l[2]}</span></Vient>{[l[3], l[4]].map((v, j) => <span key={j} style={{ display: "flex", justifyContent: "flex-end" }}>{v ? <Montant valeur={v} taille={29} de={im(r + 0.05)} /> : null}</span>)}</div>; })}
    <div style={{ position: "absolute", left: 44, right: 44, top: 396, height: 78, display: "grid", gridTemplateColumns: G, alignItems: "center", boxShadow: "inset 0 2px 0 #dedee3" }}><span style={{ gridColumn: "1 / 3", fontSize: 30, ...TITRE }}>Totaux</span>{[DEB, CRED].map((r) => <span key={r} style={{ display: "flex", justifyContent: "flex-end" }}><Montant valeur="2 150,00" taille={40} de={im(r - 0.42)} /></span>)}</div>
    <div style={{ position: "absolute", right: 44, top: 494, height: 4, borderRadius: 4, width: 332 * q(t, FIN + 0.05, FIN + 0.5), background: A }} />
    <Pied de={D + 0.25} h={96}><span style={{ fontSize: 27 }}>Écriture passée avec la facture, <b style={{ color: C.encre, fontWeight: 600 }}>sans ressaisie</b>.</span></Pied>
  </>);
};

export const CARTES: Record<Nom, React.FC<{ dessus: boolean }>> = { devis: (p) => <Devis {...p} signe={17.62} />, stock: Stock, commande: Commande, facture: Facture, banque: Banque, compta: Compta };
