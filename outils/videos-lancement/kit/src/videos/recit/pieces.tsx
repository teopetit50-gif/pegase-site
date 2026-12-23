import React from "react";
import { Img, staticFile } from "remotion";
import { Boxes, Mic } from "lucide-react";
import { BOITES, Vue as Photo } from "../../kit/omega";
import { Rond } from "../extrait/base";
import { borne, C, F, melange, MONO, net, TITRE, useT, va } from "./feuille";

const bruit = (k: number) => { const v = Math.sin(k * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };
/** La hauteur d'une barre : une voix, avec ses respirations. */
export const voix = (k: number) => { const mot = Math.sin(k * 0.61) * 0.5 + Math.sin(k * 0.23 + 1.3) * 0.5, s = borne(0.42 + 0.55 * mot); return 0.1 + 0.9 * s * (0.45 + 0.55 * bruit(k)); };
/** Une voix : `n` barres, les `q` premières sont dites. Les barres ne bougent pas : elles se remplissent. */
export const Voix: React.FC<{ x: number; y: number; n: number; q: number; h: number; pas: number }> = ({ x, y, n, q, h, pas }) => <>{Array.from({ length: n }, (_, k) => { const l = Math.max(3, voix(k) * h); return <i key={k} style={{ position: "absolute", left: x + k * pas, top: y - l / 2, width: pas * 0.5, height: l, borderRadius: pas, background: melange("#dcd6d1", C.encre, q - k) }} />; })}</>;

/* ── Le message vocal ── */
export const Vocal: React.FC<{ x: number; y: number }> = ({ x, y }) => {
  const t = useT(), dit = Math.min(t, F.croyez - 6), q = dit / 2.26, s = Math.floor(dit / 30) + 1, coupe = net(t, F.croyez - 4);
  return <div style={{ position: "absolute", left: x, top: y, width: 520, height: 64, background: "#fff", boxShadow: `inset 0 0 0 1px ${C.filet}` }}>
    <span style={{ position: "absolute", left: 0, top: 0, width: 64, height: 64, background: melange(C.orange, C.peche, coupe), display: "grid", placeItems: "center" }}><Mic size={25} strokeWidth={2} color={melange("#ffffff", C.encre, coupe)} /></span>
    <Voix x={86} y={32} n={52} q={q} h={36} pas={6.7} />
    <span style={{ position: "absolute", right: 20, top: 20, fontFamily: MONO, fontSize: 19, lineHeight: "24px", color: C.gris }}>0:0{s}</span>
  </div>;
};

/* ── Une heure ── */
export const Ecoute: React.FC<{ x: number; y: number }> = ({ x, y }) => {
  const t = useT(), q = va(t, F.heure + 24, 40), sec = Math.round(3600 * q), deux = (v: number) => String(v).padStart(2, "0");
  return <><div style={{ position: "absolute", left: x, top: y, width: 1120, height: 104, background: "#fff", boxShadow: `inset 0 0 0 1px ${C.filet}` }}>
    <Rond r={29} signe="#fff" fond={C.orange} style={{ position: "absolute", left: 23, top: 23 }} />
    <Voix x={106} y={52} n={116} q={117 * q} h={62} pas={7.1} />
    <span style={{ position: "absolute", right: 26, top: 34, fontFamily: MONO, fontSize: 28, lineHeight: "36px", color: C.encre }}>{Math.floor(sec / 3600)}:{deux(Math.floor(sec / 60) % 60)}:{deux(sec % 60)}</span>
  </div></>;
};

/* ── Le récapitulatif : quatorze sujets, deux seulement se lisent ── */
export const SUJETS = ["Modèle de devis", "Validation des achats", "Frais bancaires", "Balance client", "Réception des livraisons", "Commandes en ligne", "Factures entre sociétés", "Numéros de facture", "Tableau du matin", "Droits par service", "Alerte de stock", "Classement des documents", "Inventaire", "Modèles de courrier"];
/** `x`, `y` : sa place sur la feuille. La dernière vue (plan 15) a la sienne, resserrée : la coupe du plan 14 cache le changement. */
export const LISTE = { x: 1450, y: 300, l: 600, tete: 66, pas: 40, h: 66 + 14 * 40 + 14 };
export const ligneY = (n: number) => LISTE.y + LISTE.tete + (n - 1) * LISTE.pas;
/** L’opacité ne va jamais jusqu’à 1 : à 1 pile, le navigateur redessine la ligne et ses lettres bougent d’un quart de pixel. */
const Etiquette: React.FC<{ creux?: boolean; o: number; children: React.ReactNode }> = ({ creux, o, children }) => <span style={{ position: "absolute", right: 16, top: 7, height: 26, padding: "0 10px", fontSize: 15.5, lineHeight: "25px", fontWeight: 540, letterSpacing: "-.02em", color: creux ? "#d9571a" : C.encre, background: creux ? "#fff" : C.peche, boxShadow: creux ? `inset 0 0 0 1.3px ${C.orange}` : undefined, opacity: Math.min(o, 0.999) }}>{children}</span>;
export const VINGT = F.vingt + 24, FAUX = F.onze + 26, BATI = F.construit + 20, MENU_A = F.construit + 140;
/** Une ligne, avec tout ce qui lui arrive. */
const Ligne: React.FC<{ n: number; nue?: boolean }> = ({ n, nue }) => {
  const t = useT(), lu = n === 9 || n === 11, ici = n === 11 ? net(t, F.regle + 2) * (1 - net(t, F.construit + 2)) : n === 9 ? net(t, F.construit + 2) : 0, vingt = net(t, VINGT);
  return <div style={{ position: "absolute", left: 0, top: 0, width: LISTE.l, height: LISTE.pas, background: nue ? "#fff" : melange("#ffffff", C.clair, ici), fontSize: 20.5, lineHeight: `${LISTE.pas - 1}px`, letterSpacing: "-.025em", fontWeight: 480, whiteSpace: "nowrap" }}>
    <span style={{ position: "absolute", left: 22, width: 26, textAlign: "right", fontFamily: MONO, fontSize: 16.5, fontWeight: 500, letterSpacing: 0, color: lu ? C.orange : C.pale }}>{n}</span>
    <span style={{ position: "absolute", left: 68, color: lu ? C.encre : C.pale }}>{SUJETS[n - 1]}</span>
    {n === 9 && <span style={{ position: "absolute", left: 238, color: C.gris }}>prêt à 7 h 30</span>}
    {n === 11 && <span style={{ position: "absolute", left: 222, color: C.gris }}>prévenir à <span style={{ fontVariantNumeric: "tabular-nums", fontWeight: 600, color: vingt >= 0.5 ? melange("#e2560f", C.encre, (t - VINGT - 26) / 12) : C.gris }}>{vingt >= 0.5 ? "20" : "10"}</span> cartons</span>}
    {n === 11 && (t < VINGT + 1 ? <Etiquette creux o={net(t, FAUX)}>À corriger</Etiquette> : <Etiquette o={1}>Se règle</Etiquette>)}
    {n === 9 && t >= BATI && <Etiquette o={net(t, BATI)}>Se construit</Etiquette>}
  </div>;
};
export const Liste: React.FC<{ de: number; x: number; y: number }> = ({ de, x, y }) => {
  const t = useT(); if (t < de - 13) return null;
  return <div style={{ position: "absolute", left: x, top: y, width: LISTE.l, height: LISTE.h, background: "#fff", boxShadow: `inset 0 0 0 1.2px ${C.filet}`, overflow: "hidden" }}>
    <span style={{ position: "absolute", left: 22, top: 0, fontSize: 23, lineHeight: `${LISTE.tete - 2}px`, fontWeight: 560, letterSpacing: "-.035em", color: C.encre }}>Votre récapitulatif</span><span style={{ position: "absolute", right: 22, top: 1, fontSize: 17.5, lineHeight: `${LISTE.tete - 2}px`, letterSpacing: "-.02em", color: C.gris }}>14 sujets</span>
    <i style={{ position: "absolute", left: 0, top: LISTE.tete - 7, width: LISTE.l, height: 1.2, background: C.filet }} />
    {SUJETS.map((_, k) => { const q = borne((t - de - k * 2.6) / 5); return q > 0 && <div key={k} style={{ position: "absolute", left: 1.2, top: LISTE.tete + k * LISTE.pas, opacity: q }}><div style={{ position: "relative", width: LISTE.l - 2.4, height: LISTE.pas, overflow: "hidden" }}><Ligne n={k + 1} /></div></div>; })}
  </div>;
};
/** La ligne 11, seule : tout le reste est passé au blanc. */
export const Onze: React.FC<{ o: number }> = ({ o }) => <div style={{ position: "absolute", left: LISTE.x + 1.2, top: ligneY(11), width: LISTE.l - 2.4, height: LISTE.pas }}><Ligne n={11} nue /><i style={{ position: "absolute", left: 0, top: -0.5, width: "100%", height: 1, background: C.filet, opacity: o }} /><i style={{ position: "absolute", left: 0, bottom: 0, width: "100%", height: 1, background: C.filet, opacity: o }} /></div>;

/* ── La vraie fenêtre de l'accueil ── */
export type Place = { x: number; y: number; s: number };
export const FENETRE: Place = { x: 2263, y: 295, s: 0.92 };
const LG = BOITES["recit-ligne"];
/** Le point du menu où arrive le trait. */
export const menu = (p: Place) => ({ x: p.x + LG.x * p.s, y: p.y + (LG.y + LG.h / 2) * p.s });
export const Logiciel: React.FC<{ p: Place }> = ({ p }) => {
  const t = useT(), b = BOITES["groupe-tous"], k = b.l / 994, q = t < MENU_A ? 0 : 1;
  return <div style={{ position: "absolute", left: p.x, top: p.y, width: b.l, height: b.h, transformOrigin: "0 0", transform: `scale(${p.s})` }}>
    <Img src={staticFile("decor/ombre-994x650.png")} style={{ position: "absolute", left: -120 * k, top: -120 * k, width: 1234 * k, height: 890 * k }} />
    <div style={{ position: "absolute", inset: 0, borderRadius: 11, background: "#fff", boxShadow: "0 0 0 1.1px rgba(20,18,16,.1)" }}><Photo nom="groupe-tous" /><Photo nom="recit-tableau" o={q} style={{ clipPath: `inset(455px ${b.l - 192}px 2px 1px round 0 0 0 10px)` }} />
      <i style={{ position: "absolute", left: LG.x - 2, top: LG.y - 1, width: LG.l + 4, height: LG.h + 2, borderRadius: 8, boxShadow: `inset 0 0 0 1.8px ${C.orange}`, opacity: q }} /></div></div>;
};

/* ── L'alerte ── */
export const Alerte: React.FC<{ x: number; y: number; de: number }> = ({ x, y, de }) => {
  const t = useT(), o = va(t, de - 1, 9); if (o <= 0) return null;
  return <div style={{ position: "absolute", left: x, top: y, width: 800, height: 136, background: "#fff", clipPath: `inset(0 ${(1 - o) * 100}% 0 0)` }}><i style={{ position: "absolute", inset: 0, boxShadow: `inset 0 0 0 1.3px ${C.filet}` }} />
    <span style={{ position: "absolute", left: 0, top: 0, width: 136, height: 136, background: C.orange, display: "grid", placeItems: "center" }}><Boxes size={54} strokeWidth={1.7} color="#fff" /></span>
    <span style={{ position: "absolute", left: 166, top: 26, fontSize: 31, ...TITRE, fontWeight: 560 }}>Alerte de stock</span><span style={{ position: "absolute", left: 166, top: 74, fontSize: 26, ...TITRE, letterSpacing: "-.03em", color: C.gris }}>Cartons : 19 restants, votre seuil est à 20.</span>
    <span style={{ position: "absolute", right: 28, top: 31, fontSize: 23, ...TITRE, letterSpacing: "-.02em", color: C.gris }}>6 h 00</span>
  </div>;
};
