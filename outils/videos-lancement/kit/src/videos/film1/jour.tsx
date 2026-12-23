import { BellRing, Calculator, Check, Landmark, LucideIcon, Package, ReceiptText, Search, ShoppingCart } from "lucide-react";
import React from "react";
import { AbsoluteFill, Easing, Img, staticFile } from "remotion";
import { Blanc, Case, Courbe, ENCRE, fonte, GRIS, O, PALE, TRAIT, VENTES } from "../../kit/Braise";
import { monte } from "../../kit/Mouvement";
import { Boite, forme, va } from "../../kit/Passages";
import { E, GEIST, melange, mix, useF } from "../../kit/theme";
import { Agir, Caret, Carte, Change, Couche, Fleche, flotte, fuite, lin, Lueur, masque, naitre, PALI, Phr, Rangee, Vue } from "./outils";

const img = (n: string) => staticFile(`decor/${n}.webp`), b = (x: number, y: number, l: number, h: number, r = 48): Boite => ({ x, y, l, h, r });

/** PLANS 9 ET 10 (spark 10,67 à 13,57 s) : la carte garde sa taille, elle glisse à gauche et son contenu défile. Cartes 21st.dev 6611 et 29394. */
export const D_REUNIT = 92;
export const Reunit: React.FC = () => {
  const f = useF(), q = va(f, 39, 59, E.recul), g = forme(f, b(390, 252, 1140, 720), [{ de: 39, a: 59, vers: b(96, 174, 1130, 732), ease: E.recul }]), vif = va(f, 58, 66, lin);
  return <Blanc><Vue entre="R" sort="R" z={1.43} fin={D_REUNIT}><Lueur x={mix(50, 24, q)} force={0.78} />
    <Phr y={136} taille={76} de={2} l={[["Il réunit", { p: "toute votre gestion" }]]} sort={[39, 0, -330]} />
    <Carte g={g}>
      <Couche y={-732 * q}><div style={{ height: 716, position: "relative" }}><div style={{ padding: "58px 68px 0" }}><div style={{ fontSize: 42, color: GRIS }}>Ventes du mois</div><div style={{ fontSize: 136, fontWeight: 500, letterSpacing: "-0.06em", lineHeight: 1.1, marginTop: 4, fontFeatureSettings: "'tnum'" }}>{monte("128 400 €", va(f, 0, 15))}</div></div>
        <div style={{ position: "absolute", left: -4, bottom: -4, clipPath: `inset(-20px ${(1 - va(f, 1, 34, E.doux)) * 100}% 0 0)` }}><Courbe id="gestion" v={VENTES} w={1148} h={400} ep={6} aire /></div></div></Couche>
      {q > 0 ? <Couche y={732 * (1 - q)} p="0 64px" style={{ borderTop: `2px solid ${q < 1 ? TRAIT : "transparent"}` }}><Rangee h={243} i={ReceiptText} nom="Facture F-2053" sous="Roux Conseil" v="1 920,00 €" vif={vif} /><Rangee h={243} filet i={ShoppingCart} nom="Commande BC-0119" sous="Papeteries Dumas" v="2 496,00 €" /><Rangee h={243} filet i={Landmark} nom="Virement reçu" sous="Lemaire SAS" v="684,00 €" /></Couche> : null}
    </Carte>
    <Phr x={1336} y={536} de={49} dx={300} ligne={1.08} l={[["dans un seul"], [{ v: "logiciel." }]]} />
  </Vue></Blanc>;
};

/** Un jalon : la coche se pose quand la ligne l'atteint. `e` : le dernier, en orange. */
const Jalon: React.FC<{ n: string; a: number; e?: boolean }> = ({ n, a, e }) => { const f = useF(), t = va(f, a, a + 7, E.jet), v = va(f, a, a + 5, lin); return <span style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 34, color: melange(PALI, e ? ENCRE : GRIS, v), fontWeight: e ? 600 : 400 }}><span style={{ width: 46, height: 46, borderRadius: 23, display: "grid", placeItems: "center", background: e ? melange("#f0f0ee", O, v) : "#f0f0ee" }}><Check size={27} strokeWidth={3} color={e ? "#fff" : "#8b8d91"} style={{ transform: `scale(${t})` }} /></span>{n}</span>; };
const Trait: React.FC<{ a: number; vif?: boolean }> = ({ a, vif }) => { const f = useF(); return <span style={{ flex: 1, height: 3, background: "#efefec", position: "relative" }}><span style={{ position: "absolute", inset: 0, width: `${va(f, a, a + 9, E.doux) * 100}%`, background: vif ? `linear-gradient(90deg,#dcdcd8,${O})` : "#dcdcd8" }} /></span>; };
const Module: React.FC<{ x: number; y: number; k: number; i: LucideIcon; nom: string; w: number; vif?: number }> = ({ x, y, k, i: I, nom, w, vif = 0 }) => <div style={{ ...fonte, position: "absolute", left: 0, top: 0, transform: `translate(${x}px,${y - 74}px) scale(${k})`, width: w, height: 148, boxSizing: "border-box", borderRadius: 74, background: "#fff", border: `2px solid ${TRAIT}`, boxShadow: "0 16px 40px rgba(120,60,20,.07)", display: "flex", alignItems: "center", gap: 28, padding: "0 20px", fontSize: 46, fontWeight: 500, letterSpacing: "-0.035em" }}><span style={{ width: 106, height: 106, borderRadius: 53, background: melange("#f6f6f4", PALE, vif), display: "grid", placeItems: "center" }}><I size={48} strokeWidth={1.7} color={melange(ENCRE, O, vif)} /></span>{nom}</div>;
const GESTION: [LucideIcon, string][] = [[ReceiptText, "Ventes"], [ShoppingCart, "Achats"], [Package, "Stock"], [Landmark, "Banque"]];

/** PLANS 11 ET 13 (spark 13,60 à 14,9 s, puis 17,23 à 18,3 s) : la case du paiement remplit la carte, la carte devient le signe d'Omega, les modules sortent de derrière lui. Carte 21st.dev 46789, liens 47169. */
export const D_DEVIS = 118;
export const DuDevis: React.FC = () => {
  const f = useF(), S = 50, q = va(f, S, S + 15, E.recul), g = forme(f, b(500, 336, 920, 398), [{ de: S, a: S + 15, vers: b(906, 408, 264, 264, 66), ease: E.recul }]), r = mix(23, 1100, va(f, S - 2, S + 13, (t) => t ** 1.7)), cx = mix(672, g.l / 2, q), cy = mix(323, g.h / 2, q), logo = va(f, S + 8, S + 17), Y = (i: number) => 162 + i * 252;
  const M = GESTION.map((_, i) => { const t = va(f, S + 9 + i * 2, S + 26 + i * 2); return { x: mix(860, 124, t), y: mix(540, Y(i), t), k: mix(0.3, 1, t), t }; }), tc = va(f, S + 16, S + 32), xc = mix(960, 1376, tc), kc = mix(0.3, 1, tc);
  const lien = (i: number) => { const x = M[i].x + 188 + 188 * M[i].k, y = M[i].y, u = 906 - x; return `M${x},${y} C${x + u * 0.54},${y} ${x + u * 0.47},540 906,540`; }, d1 = va(f, S + 30, S + 42, E.doux), d2 = va(f, S + 41, S + 48, E.jet), arrive = va(f, S + 46, S + 52, lin);
  return <Blanc><Vue entre="R" sort="R" z={1.36} y={250} fin={D_DEVIS}><Lueur x={50} force={0.64} />
    <Phr x={76} y={540} taille={52} de={3} dx={-280} l={[["Du premier devis"]]} sort={[S - 2, -760, 0]} /><Phr x={1494} y={540} taille={52} de={14} dx={280} l={[["au paiement."]]} sort={[S - 2, 760, 0]} />
    {f > S + 9 ? <><svg style={{ position: "absolute", inset: 0 }} width="1920" height="1080" fill="none" strokeWidth="3.5">{GESTION.map((_, i) => M[i].t > 0.05 ? <path key={i} d={lien(i)} stroke="#dcdcd8" /> : null)}{tc > 0.05 ? <path d={`M1170,540 H${xc + 20}`} stroke="#dcdcd8" /> : null}{d1 > 0 ? <path d={lien(0)} stroke={O} strokeWidth="7" strokeLinecap="round" pathLength={1} strokeDasharray={`${d1} 2`} /> : null}{d2 > 0 ? <path d={`M1170,540 H${1170 + 206 * d2}`} stroke={O} strokeWidth="7" /> : null}</svg>
      {GESTION.map(([I, n], i) => M[i].t > 0 ? <Module key={n} x={M[i].x} y={M[i].y} k={M[i].k} w={376} i={I} nom={n} vif={i ? 0 : va(f, S + 28, S + 32, lin)} /> : null)}{tc > 0 ? <Module x={xc} y={540} k={kc} w={474} i={Calculator} nom="Comptabilité" vif={arrive} /> : null}</> : null}
    <Carte g={g} style={{ boxShadow: `0 ${mix(36, 30, q)}px ${mix(90, 70, q)}px ${q > 0.4 ? "rgba(255,122,43,.35)" : "rgba(120,60,20,.1)"}`, borderColor: q > 0.3 ? O : TRAIT }}>
      <Couche l={916} p="50px 58px"><div style={{ fontSize: 38, color: GRIS }}>Bertin & Cie</div><div style={{ fontSize: 124, fontWeight: 500, letterSpacing: "-0.06em", lineHeight: 1.12, marginTop: 4, fontFeatureSettings: "'tnum'" }}>{monte("1 240,00 €", va(f, 0, 14))}</div>
        <div style={{ display: "flex", alignItems: "center", gap: 22, marginTop: 52 }}><Jalon n="Devis" a={12} /><Trait a={14} /><Jalon n="Facture" a={22} /><Trait a={24} vif /><Jalon n="Paiement" a={32} e /></div></Couche>
      {f > S - 2 ? <><span style={{ position: "absolute", left: cx - 2 - r, top: cy - 2 - r, width: 2 * r, height: 2 * r, borderRadius: r, background: O }} />
        <span style={{ position: "absolute", left: cx - 82, top: cy - 82, width: 160, height: 160, display: "grid", placeItems: "center", transform: `scale(${mix(0.169, 1, q)})`, ...{ opacity: 1 - logo * 1.6 } }}><Check size={160} strokeWidth={2.6} color="#fff" /></span>
        {logo > 0 ? <Img src={staticFile("logo/omega-blanc.png")} style={{ position: "absolute", left: g.l / 2 - 2 - 97.7, top: g.h / 2 - 2 - 97.7, width: 195.4, height: 195.4, transform: `scale(${mix(0.6, 1, logo)})`, opacity: Math.min(1, logo * 1.5), filter: logo < 0.97 ? `blur(${(1 - logo) * 10}px)` : undefined }} /> : null}</> : null}
    </Carte>
  </Vue></Blanc>;
};

const MARCHES: [number, number, number, string, string, string, string, number][] = [[606, 672, 0.62, "Facture F-2044", "Lemaire SAS", "684,00 €", "#fffefd", 0.4], [930, 744, 0.76, "Facture F-2048", "Bertin & Cie", "1 240,00 €", "#fefaf6", 0.55], [1276, 830, 0.9, "Facture F-2049", "Roux Conseil", "3 860,40 €", "#fdf3eb", 0.7], [1640, 912, 1.62, "Facture F-2053", "Roux Conseil", "1 920,00 €", "#fbe9dc", 1]];
/** PLANS 14 ET 15 (attio 10,6 à 12,6 s, puis 15,7 à 16,3 s) : la phrase ne bouge pas, l'escalier monte puis redescend, un seul mot change ; le signe des achats pousse entre les deux. */
export const D_CHAQUE = 74;
export const Chaque: React.FC = () => {
  const f = useF(), S = 38, e = va(f, S + 8, S + 18), quad = va(f, S + 3, S + 24, E.jet), chasse = va(f, S - 1, S + 4, E.chute), vient = va(f, S + 4, S + 12, E.jet), ecart = mix(17, 38 + 122 + 38, e);
  const mot = (d: number): React.CSSProperties => { const t = va(f, d, d + 8, E.jet); return { display: "inline-block", visibility: f < d ? "hidden" : undefined, color: melange("#b6b8bb", ENCRE, va(f, d, d + 6, lin)), transform: `translateY(${(1 - t) * 0.24}em)` }; };
  return <Blanc>{f > S + 3 ? <AbsoluteFill style={{ background: "linear-gradient(90deg,#e9e8e4 2px,transparent 2px) 12px 0/83px 100%,linear-gradient(180deg,#e9e8e4 2px,transparent 2px) 0 24px/100% 86px", ...masque(`radial-gradient(circle at 50% 50%,#000 ${quad * 130 - 26}%,transparent ${quad * 130}%)`) }} /> : null}
    <Vue entre="R" sort="M" z={1.28} fin={D_CHAQUE}>
      {MARCHES.map(([w, y, k, a, c, m, fond, o], i) => { const h = (1 - va(f, 3 + i * 2.4, 22 + i * 2.4)) * (1180 - y) + va(f, S - 2 + (3 - i) * 1.4, S + 8 + (3 - i) * 1.4, fuite) * (1180 - y); return h > 1170 - y ? null : <React.Fragment key={a}><div style={{ position: "absolute", left: 960 - w / 2, width: w, top: 0, height: y + 20, transform: `translateY(${h}px)`, boxSizing: "border-box", borderLeft: "2px dashed #ecebe7", borderRight: "2px dashed #ecebe7" }} /><div style={{ ...fonte, position: "absolute", left: 960 - w / 2, top: y, transform: `translateY(${h}px)`, width: w, height: 420, boxSizing: "border-box", borderRadius: 26 * k, border: "2px solid #eee4db", background: fond }}><div style={{ display: "flex", alignItems: "center", gap: 20 * k, padding: `${15 * k}px ${30 * k}px`, opacity: o, filter: o < 1 ? `blur(${5 - 3 * o}px)` : undefined }}><Case i={ReceiptText} t={62 * k} /><div><div style={{ fontSize: 26 * k, fontWeight: 600 }}>{a}</div><div style={{ fontSize: 21 * k, color: GRIS }}>{c}</div></div><span style={{ marginLeft: "auto", fontSize: 30 * k, fontWeight: 500 }}>{m}</span></div></div></React.Fragment>; })}
      <div style={{ position: "absolute", left: 0, right: 0, top: 533, transform: "translateY(-50%)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: GEIST, fontSize: 76, fontWeight: 500, letterSpacing: "-0.05em", lineHeight: 1.12, whiteSpace: "nowrap", color: ENCRE }}><span style={mot(0)}>Chaque</span>
        <span style={{ width: ecart, height: 122, flex: "none", display: "grid", placeItems: "center" }}>{e > 0 ? <span style={{ position: "relative", width: 122, height: 122, transform: `scale(${e})`, flex: "none" }}><span style={{ position: "absolute", left: 11, right: 11, top: -10, height: 60, borderRadius: 24, background: "#9b9793" }} /><span style={{ position: "absolute", inset: 0, borderRadius: 28, background: "linear-gradient(160deg,#4a4643,#1b1a1a 46%,#0f0e0e)", boxShadow: "0 14px 26px rgba(50,35,20,.2)", display: "grid", placeItems: "center" }}><ShoppingCart size={58} color="#ff8a45" strokeWidth={2} /></span></span> : null}</span>
        <span style={{ display: "inline-grid" }}><span style={{ gridArea: "1/1", ...(chasse > 0 ? { opacity: 1 - chasse, transform: `translateY(${chasse * 0.9}em)`, filter: `blur(${chasse * 8}px)` } : mot(4)) }}>vente</span><span style={{ gridArea: "1/1", visibility: vient ? undefined : "hidden", opacity: Math.min(1, vient * 1.4), transform: `translateY(${(vient - 1) * 0.8}em)`, filter: vient < 0.98 ? `blur(${(1 - vient) * 8}px)` : undefined }}>achat</span></span></div>
    </Vue></Blanc>;
};

/** PLAN 16 (spark 19,93 à 21,1 s) : le devis arrive d'en bas, la quantité se tape, le montant suit. Lignes 21st.dev 25157. */
export const D_SAISIE = 58;
export const Saisie: React.FC = () => {
  const f = useF(), n = f < 15 ? 0 : f < 19 ? 1 : f < 23 ? 2 : 3, L: [string, string, string][] = [["Ramette A4, carton de 5", "6", "372,00 €"], ["Cartouche d’encre noire", "24", "213,60 €"], ["Classeur à levier", ["", "1", "12", "120"][n], ["0,00 €", "3,45 €", "41,40 €", "414,00 €"][n]]];
  return <Blanc><Vue entre="M" sort="R" zf={0.89} fin={D_SAISIE}><Lueur x={30} force={0.7} /><Phr y={136} taille={76} de={1} l={[["se saisit une seule fois."]]} />
    <Carte g={b(270, 262, 1380, 690)}><div style={{ display: "flex", alignItems: "center", height: 168, padding: "0 68px", fontSize: 50, fontWeight: 600 }}>Devis D-0314<span style={{ marginLeft: "auto", fontSize: 38, fontWeight: 400, color: GRIS }}>Bertin & Cie</span></div>
      {L.map(([a, k, t], i) => <div key={a} style={{ height: 173, boxSizing: "border-box", display: "flex", alignItems: "center", padding: "0 68px", borderTop: `2px solid ${TRAIT}`, fontSize: 46, color: i === 2 ? ENCRE : PALI, fontWeight: i === 2 ? 600 : 400 }}><span style={{ width: 720 }}>{a}</span><span>{k}{i === 2 ? <Caret /> : null}</span><span style={{ marginLeft: "auto", color: i === 2 && !n ? PALI : undefined }}>{t}</span></div>)}</Carte>
  </Vue></Blanc>;
};

/** PLAN 17 (spark 21,13 à 23,5 s) : « Arrêtez » seul, puis le mot qui roule dans sa pastille (hercules 0,7 s) et s'arrête sur « recopier. » */
export const D_RECOPIER = 68, ROUE: [string, number][] = [["revérifier.", 326], ["rechercher.", 352], ["ressaisir.", 286.6], ["recompter.", 351.1], ["recopier.", 279.7], ["revérifier.", 326], ["rechercher.", 352]];
export const Recopier: React.FC = () => {
  const f = useF(), pos = 2 + va(f, 22, 29, E.recul) + va(f, 31, 39, E.recul), i = Math.min(3, Math.floor(pos)), w = mix(ROUE[i][1], ROUE[i + 1][1], pos - i) + 54.1, t = va(f, 12, 20, E.jet);
  const col = (blanc: boolean) => ROUE.map(([m], k) => { const d = Math.abs(k - pos); return d > 2.6 || (blanc && d > 1) ? null : <div key={k} style={{ position: "absolute", left: 27, top: 49.7 + (k - pos) * 132, transform: "translateY(-50%)", lineHeight: 1.2, color: blanc ? "#fff" : ENCRE, opacity: blanc ? 1 : Math.max(0, mix(0.3, 0.13, d - 1)) * (d > 2 ? Math.max(0, 1 - (d - 2) * 2) : 1), filter: blanc ? undefined : `blur(${Math.max(1.5, 2 + (d - 1) * 3)}px)` }}>{m}</div>; });
  return <Blanc><Vue entre="R" sort="M" z={1.28} fin={D_RECOPIER}><Phr x={464.4} y={540} de={0} cad={5} l={[["Arrêtez de tout"]]} />
    {f >= 12 ? <div style={{ position: "absolute", left: 1013, top: 490.3, fontFamily: GEIST, fontSize: 73.08, fontWeight: 600, letterSpacing: "-0.035em", whiteSpace: "nowrap" }}><div style={{ opacity: va(f, 16, 24, lin) }}>{col(false)}</div>
      <div style={{ position: "absolute", left: 0, top: 0, width: w, height: 99.4, borderRadius: 14.6, overflow: "hidden", background: `linear-gradient(180deg,#ff8437,${O} 60%,#f8722a)`, transform: `scale(${0.6 + 0.4 * t})`, transformOrigin: "0 50%" }}>{col(true)}</div></div> : null}
  </Vue></Blanc>;
};

const TABLEAU: [string, string, string][] = [["BC-0119", "Papeteries Dumas", "2 496,00 €"], ["D-0314", "Bertin & Cie", "1 384,32 €"], ["F-2053", "Roux Conseil", "1 920,00 €"], ["F-2049", "Roux Conseil", "3 860,40 €"], ["F-2048", "Bertin & Cie", "1 240,00 €"], ["F-2044", "Lemaire SAS", "684,00 €"], ["8841", "Facture reçue", "1 032,48 €"]];
/** PLANS 18 ET 19 (spark 23,57 à 26,53 s) : la ligne trouvée passe à l'orange, sort de la recherche et devient la ligne pleine du tableau gris (film de présentation, 31,7 à 34,1 s). Champ 21st.dev 29951, lignes 29394. */
export const D_PIECE = 100;
export const Piece: React.FC = () => {
  const f = useF(), S = 40, q = va(f, S, S + 17, E.recul), g = forme(f, b(690, 170, 1134, 740), [{ de: S, a: S + 17, vers: b(250, 256, 1420, 1000), ease: E.recul }]), o = forme(f, b(692, 348, 1130, 187, 4), [{ de: S, a: S + 17, vers: b(160, 616, 1600, 152, 30), ease: E.recul }]), feu = va(f, S - 5, S + 1, E.jet), n = Math.min(5, Math.max(0, Math.floor((f - 7) / 1.8) + 1)), blanc = va(f, S - 4, S, lin), ici = o.y + o.h / 2 - g.y - 434;
  const ligne = (i: number, a: string, c: string, a0: string, c0: string) => <div key={a} style={{ visibility: i === 0 && feu >= 1 ? "hidden" : undefined, height: 187, boxSizing: "border-box", borderTop: `2px solid ${TRAIT}`, display: "flex", alignItems: "center", fontSize: 50, color: i ? PALI : melange(PALI, ENCRE, va(f, 17, 22, lin)), fontWeight: 400 + (i ? 0 : 200 * va(f, 17, 22, lin)) }}><Change de={10 + i * 1.6} avant={a0} apres={a} /><Change de={11 + i * 1.6} avant={c0} apres={c} style={{ marginLeft: "auto", justifyItems: "end" }} /></div>;
  return <Blanc><Vue entre="M" sort="R" fin={D_PIECE}><Lueur x={mix(78, 50, q)} force={0.7 - 0.3 * q} />
    <Phr x={96} y={536} taille={76} de={0} l={[["Retrouvez"], [{ v: "chaque pièce" }]]} sort={[S - 1, -900, 0]} /><Phr y={136} taille={76} de={S + 10} cad={3} l={[["avec son client et", { v: "son montant." }]]} style={{ marginTop: 0 }} />
    <Carte g={g}>{q < 1 ? <Couche l={1130} style={flotte(va(f, S, S + 9, lin), -120)}><div style={{ height: 176, display: "flex", alignItems: "center", gap: 30, padding: "0 60px", fontSize: 54, fontWeight: 500 }}><Search size={52} strokeWidth={1.8} color={GRIS} /><span>{"F-204".slice(0, n)}<Caret h={60} /></span></div>
        <div style={{ padding: "0 60px" }}>{ligne(0, "F-2049", "Roux Conseil", "BC-0119", "Papeteries Dumas")}{ligne(1, "F-2048", "Bertin & Cie", "D-0314", "Bertin & Cie")}{ligne(2, "F-2044", "Lemaire SAS", "F-2053", "Roux Conseil")}</div></Couche> : null}
      {f > S + 2 ? <Couche y={ici}>{TABLEAU.map(([a, c, m], i) => { const loin = Math.abs(i - 3), v = va(f, S + 2 + loin * 1.6, S + 12 + loin * 1.6, E.jet), fl = Math.max(0, loin - 1) * 2.4 + (1 - v) * 14; return <div key={a} style={{ height: 124, boxSizing: "border-box", borderTop: i ? `2px solid ${TRAIT}` : undefined, display: "flex", alignItems: "center", padding: "0 80px", fontSize: 40, color: PALI, filter: fl > 0.3 ? `blur(${fl}px)` : undefined, opacity: loin === 0 ? 0 : v * (1 - loin * 0.2) }}><span style={{ width: 380 }}>{a}</span>{c}<span style={{ marginLeft: "auto" }}>{m}</span></div>; })}</Couche> : null}</Carte>
    {feu > 0 ? <div style={{ ...fonte, position: "absolute", left: 0, top: 0, transform: `translate(${o.x}px,${o.y}px)`, width: o.l, height: o.h, borderRadius: o.r, overflow: q > 0 ? undefined : "hidden", clipPath: feu < 1 ? `inset(0 ${(1 - feu) * 100}% 0 0)` : undefined, background: `linear-gradient(180deg,#ff8c44,${O} 55%,#f56d22)`, boxShadow: `0 30px 70px rgba(255,110,30,${0.38 * q}),inset 0 2px 0 rgba(255,255,255,.35)`, color: melange(ENCRE, "#ffffff", blanc), fontSize: mix(50, 54, q), fontWeight: 600, letterSpacing: "-0.04em" }}>
      <span style={{ position: "absolute", left: mix(60, 170, q), top: "50%", transform: "translateY(-50%)" }}>F-2049</span><span style={{ position: "absolute", left: mix(776, 550, q), top: "50%", transform: "translateY(-50%)" }}>Roux Conseil</span><span style={{ position: "absolute", right: 170, top: "50%", marginTop: "-0.65em", ...naitre(va(f, S + 8, S + 17, E.jet), 0) }}>3 860,40 €</span></div> : null}
    <Fleche x={1620} y={1060} pas={[[16, 32, 1010, 474], [S + 1, S + 13, 1330, 1180]]} clics={[S - 6]} t={88} />
  </Vue></Blanc>;
};

/* Le relevé publié, ligne par ligne ; en couleur, le virement de la facture F-2049. */
const RELEVE = [1240, 3860.4, -1032.48, 684, -86.4, -2300];
/** PLANS 20 ET 21 (spark 26,57 à 28,73 s) : la ligne seule, en grand ; la caméra recule et elle se range parmi les grises (mercury 14,6 à 18,1 s) ; elle monte et devient l'en-tête du relevé. Lignes 21st.dev 29394, carte 30660. */
export const D_BANQUE = 100;
export const EnBanque: React.FC = () => {
  const f = useF(), a = va(f, 11, 27, E.recul), S = 50, q = va(f, S, S + 17, E.recul), g = forme(f, b(440, 440, 1040, 200), [{ de: 11, a: 27, vers: b(690, 204, 1134, 672), ease: E.recul }, { de: S, a: S + 17, vers: b(96, 158, 1180, 764), ease: E.recul }]), mil = 540 - g.y, bord = va(f, 11, 18, lin);
  const qn = va(f, S - 1, S + 12, E.recul), qy = va(f, S + 4, S + 19, E.recul);
  const nom = { x: q > 0 ? g.x + mix(66, 70, q) : mix(547.5, 756, a), y: mix(540, 247, qn), t: mix(76, 42, qn) }, val = { x: q > 0 ? g.x + mix(661.9, 70, q) : mix(966.4, 1351.9, a), y: mix(540, 349, qy), t: mix(76, 128, qy) }, libre: React.CSSProperties = { ...fonte, position: "absolute", left: 0, top: 0, lineHeight: 1.1 };
  const bas = va(f, S + 6, S + 17);
  return <Blanc><Vue entre="R" sort="M" z={1.7} tau={6} fin={D_BANQUE}><Lueur x={mix(72, 26, q)} force={0.7 * va(f, 3, 18, lin)} />
    <Phr x={96} y={536} taille={76} de={17} dx={-160} l={[["Et voyez"], [{ v: "tout de suite" }]]} sort={[S - 2, -900, 0]} />
    <Carte g={g} style={{ borderColor: `rgba(235,235,232,${bord})`, boxShadow: `0 36px 90px rgba(120,60,20,${0.1 * bord})`, background: bord > 0 ? "#fff" : "transparent" }}>{bord > 0 ? <>
        <div style={{ position: "absolute", left: 64, right: 64, top: mil - 142, borderTop: `2px solid ${TRAIT}`, opacity: 1 - va(f, S, S + 6, lin) }} /><div style={{ position: "absolute", left: 64, right: 64, top: mil + 138, borderTop: `2px solid ${TRAIT}`, opacity: 1 - va(f, S, S + 6, lin) }} />
        <div style={{ position: "absolute", left: 64, right: 64, top: mil - 142 - 196, transform: `translateY(${-430 * q}px)`, opacity: 0.8 }}><Rangee h={196} nom="À payer" v="14 870,40 €" /></div><div style={{ position: "absolute", left: 64, right: 64, top: mil + 138, transform: `translateY(${430 * q}px)`, opacity: 0.8 }}><Rangee h={196} nom="À encaisser" v="39 293,12 €" /></div>
        {bas > 0 ? <><span style={{ position: "absolute", left: 66, width: 1044 * bas, top: 596, borderTop: `2px solid ${TRAIT}` }} />{RELEVE.map((v, i) => { const h = Math.max(6, Math.abs(v) * 0.048) * va(f, S + 8 + (i === 1 ? 12 : i * 1.8), S + 24 + (i === 1 ? 12 : i * 1.8)); return <span key={i} style={{ position: "absolute", left: 66 + i * 176, width: 164, height: h, top: v > 0 ? 596 - h : 598, borderRadius: v > 0 ? "16px 16px 0 0" : "0 0 16px 16px", background: i === 1 ? O : "#ecebe7" }} />; })}<span style={{ position: "absolute", left: 426, top: 416, fontSize: 40, fontWeight: 600, color: ENCRE, ...naitre(va(f, S + 24, S + 33, E.jet), 26) }}>+ 3 860,40 €</span></> : null}</> : null}</Carte>
    <span style={{ ...libre, transform: `translate(${nom.x}px,${nom.y - nom.t * 0.55}px)`, fontSize: nom.t, fontWeight: 600 - 200 * qn, letterSpacing: "-0.035em", color: melange(ENCRE, GRIS, qn) }}>En banque</span>
    <span style={{ ...libre, transform: `translate(${val.x}px,${val.y - val.t * 0.55}px)`, fontSize: val.t, fontWeight: 600 - 100 * qy, letterSpacing: `${mix(-0.035, -0.06, qy)}em`, fontFeatureSettings: f < 14 ? "'tnum'" : undefined }}>{monte("54 210,36 €", va(f, 0, 14))}</span>
    <Phr x={1384} y={536} de={S + 11} dx={280} ligne={1.08} l={[["où vous"], [{ v: "en êtes." }]]} />
    <Fleche x={1560} y={1180} pas={[[30, 44, 1160, 584], [S + 1, S + 12, 900, 1200]]} clics={[S - 3]} />
  </Vue></Blanc>;
};

const Tuile: React.FC<{ i: LucideIcon; t: number; r: number; k: number }> = ({ i: I, t, r, k }) => <span style={{ width: t, height: t, borderRadius: r, background: "#f6f6f4", display: "grid", placeItems: "center", flex: "none" }}><I size={k} strokeWidth={1.7} /></span>;
const SUITES: [string, string][] = [["Le stock se met à jour.", "38 articles"], ["La facture se prépare.", "Facture F-2054"], ["La comptabilité suit.", "Écriture de vente"]];
const QUADRI = "linear-gradient(90deg,#efebe4 2px,transparent 2px) 52px 0/96px 100%,linear-gradient(180deg,#efebe4 2px,transparent 2px) 0 12px/100% 96px,#faf7f1";
/**
 * PLANS 22, 23, 24, 29 ET 30 (spark 28,77 à 45,27 s ; northline 5,8 à 7,7 s ; hercules 7,4 s) : une seule carte, cinq métiers.
 * L'avis s'allonge et devient la fiche du stock ; la fiche glisse et ses lignes deviennent les étapes ; l'étape orange s'élargit et devient le bouton ; au clic, une vague orange laisse la facture derrière elle.
 * Avis 21st.dev 31788, étapes 43785, cartes 54099 et 46789.
 */
const S1 = 50, S2 = 106, S3 = 175, S4 = 212; export const D_CARTE = 265;
export const UneCarte: React.FC = () => {
  const f = useF(), q1 = va(f, S1, S1 + 17, E.recul), q2 = va(f, S2, S2 + 19, E.recul), q3 = va(f, S3, S3 + 18, E.recul), q4 = va(f, S4, S4 + 17, Easing.bezier(0.3, 0.05, 0.7, 0.95)), arr = va(f, 9, 25);
  const g = forme(f, b(400, 452, 1120, 264, 52), [{ de: S1, a: S1 + 17, vers: b(420, 234, 960, 612, 56), ease: E.recul }, { de: S2, a: S2 + 19, vers: b(684, 164, 1152, 752, 56), ease: E.recul }, { de: S3, a: S3 + 18, vers: b(460, 282, 1000, 550), ease: E.recul }, { de: S4 + 1, a: S4 + 19, vers: b(460, 272, 1000, 626), ease: E.recul }]);
  const maree = va(f, 7, 26, E.doux), toile = va(f, S1 - 2, S1 + 14, E.recul), retrait = va(f, S2 - 1, S2 + 17, E.recul), coin = va(f, S2 - 8, S2 + 10) * (1 - va(f, S3, S3 + 14, E.doux)), stock = va(f, S1 + 3, S1 + 9, lin) * (1 - va(f, S2, S2 + 8, lin));
  const etape = f < S2 + 34 ? 0 : f < S2 + 50 ? 1 : 2, act = (i: number) => va(f, i ? S2 + 18 + 16 * i : S2, (i ? S2 + 18 + 16 * i : S2) + 6, lin) * (i < 2 ? 1 - va(f, S2 + 34 + 16 * i, S2 + 40 + 16 * i, lin) : 1);
  const clic1 = S4 - 1, clic2 = D_CARTE - 14, bt = va(f, S3 + 2, S3 + 17, E.recul), av = mix(-34, 150, q4);
  const jour = (<><AbsoluteFill style={{ background: "#fdfefe" }} />
    {f < S1 + 16 ? <div style={{ position: "absolute", inset: "-14%", transform: `translateY(${(1 - maree) * 74}%)`, opacity: Math.min(1, maree * 3) }}><AbsoluteFill style={{ background: "linear-gradient(180deg,rgba(255,255,255,0) 34%,rgba(255,178,128,.5) 56%,rgba(255,142,76,.86) 74%,#ff8b4c 92%)" }} /><div style={{ position: "absolute", inset: 0, filter: "blur(60px)", background: "radial-gradient(30% 26% at 10% 62%,rgba(255,176,124,.7),transparent),radial-gradient(26% 24% at 90% 56%,rgba(255,196,156,.75),transparent),radial-gradient(34% 18% at 50% 74%,rgba(255,122,43,.45),transparent)" }} /></div> : null}
    {coin > 0 ? <div style={{ position: "absolute", inset: "-14%", filter: "blur(50px)", transform: `translate(${(1 - coin) * 34}%,${(1 - coin) * 46}%)`, background: "radial-gradient(62% 66% at 88% 94%,#ff7626 0%,rgba(255,130,60,.95) 34%,rgba(255,176,128,.6) 62%,transparent 92%)" }} /> : null}
    {toile > 0 && retrait < 1 ? <AbsoluteFill style={{ background: "radial-gradient(rgba(190,96,36,.2) 2px,transparent 2.8px) 0 0/27px 27px,linear-gradient(180deg,#ffb383,#ffd6ba 48%,#fff0e4)", ...masque(retrait > 0 ? `radial-gradient(circle at 96% 104%,#000 ${120 - 150 * retrait}%,transparent ${150 - 150 * retrait}%)` : `linear-gradient(0deg,#000 ${toile * 140 - 40}%,transparent ${toile * 140}%)`) }} /> : null}
    {f > S3 ? <Lueur x={70} force={0.8 * va(f, S3 + 2, S3 + 14, lin)} /> : null}</>);
  const etiq = 814.6;
  const dedans = (<>
    {f < S1 + 10 ? <Couche style={flotte(va(f, S1 - 1, S1 + 4, lin), -50)}><div style={{ height: 260, display: "flex", alignItems: "center", gap: 44, padding: "0 58px" }}><Tuile i={BellRing} t={132} r={34} k={62} /><div style={{ flex: 1 }}><div style={{ display: "flex", alignItems: "baseline", fontSize: 52, fontWeight: 600 }}><span>Il reste <span style={{ visibility: "hidden" }}>12</span> cartouches.</span><span style={{ marginLeft: "auto", fontSize: 34, fontWeight: 400, color: PALI }}>maintenant</span></div><div style={{ fontSize: 42, color: GRIS, marginTop: 6 }}>Votre seuil est de 40.</div></div></div></Couche> : null}
    {f > S1 + 2 && q2 < 1 ? <Couche y={-752 * q2} l={956} p="58px 62px"><div style={{ fontSize: 42, color: GRIS, ...naitre(va(f, S1 + 5, S1 + 15)) }}>Cartouche d’encre noire</div><div style={{ display: "flex", alignItems: "baseline", gap: 26 }}><span style={{ fontSize: 220, fontWeight: 600, letterSpacing: "-0.065em", lineHeight: 1.1, visibility: q1 < 1 ? "hidden" : undefined }}>12</span><span style={{ fontSize: 46, color: GRIS, ...naitre(va(f, S1 + 6, S1 + 17), 60) }}>en stock</span></div>
      <div style={{ height: 16, borderRadius: 8, background: "#f1f0ed", marginTop: 40, width: 610, ...naitre(va(f, S1 + 5, S1 + 15), 60) }}><div style={{ width: `${30 * va(f, S1 + 12, S1 + 32)}%`, height: 16, borderRadius: 8, background: O }} /></div><div style={{ fontSize: 46, fontWeight: 600, marginTop: 56, ...naitre(va(f, S1 + 20, S1 + 30, E.jet), 40) }}>200 arrivent jeudi.</div></Couche> : null}
    {q2 > 0 ? <Couche y={752 * (1 - q2)} l={1148}>{SUITES.map(([t, d], i) => { const y = 92 + 228 * i, a = act(i), faite = i < 2 ? va(f, S2 + 34 + 16 * i, S2 + 40 + 16 * i, lin) : 0, fil = va(f, S2 + 28 + 16 * i, S2 + 36 + 16 * i, E.doux), part = i === 1 ? va(f, S3 - 1, S3 + 5, lin) : i === 2 ? va(f, S3 - 1, S3 + 4, lin) : 0, m = i === 0 ? q3 : 0; return part >= 1 && i === 1 ? null : <React.Fragment key={t}>
        {i < 2 ? <span style={{ position: "absolute", left: 133, top: y + 122, height: 90, width: 6, borderRadius: 3, background: "#ecebe7", opacity: 1 - va(f, S3, S3 + 5, lin), overflow: "hidden" }}><span style={{ position: "absolute", left: 0, top: 0, width: 6, height: 90 * fil, background: O }} /></span> : null}
        {i === 2 && f > S3 ? null : <span style={{ position: "absolute", left: mix(82, 72, m), top: mix(y, 68, m), width: mix(108, 144, m), height: mix(108, 144, m), borderRadius: mix(54, 36, m), display: "grid", placeItems: "center", background: m > 0 ? melange("#ffefe3", "#f6f6f4", m) : a > 0 ? melange(faite ? "#ffefe3" : "#f3f3f0", O, a) : faite ? PALE : "#f3f3f0", boxShadow: a > 0 ? `0 0 0 ${14 * a}px rgba(255,122,43,.18)` : undefined, fontSize: 46, fontWeight: 600, color: melange(PALI, "#ffffff", a), ...(i === 1 ? { opacity: 1 - part, filter: part ? `blur(${part * 14}px)` : undefined } : {}) }}>
          {i === 0 && m > 0 ? <Change de={S3 + 3} avant={<Check size={54} strokeWidth={2.4} color={O} />} apres={<Package size={72} strokeWidth={1.5} color={ENCRE} />} h={0} style={{ placeItems: "center" }} /> : i <= etape ? <Check size={54} strokeWidth={2.4} color={melange(O, "#ffffff", a)} style={{ transform: `scale(${va(f, S2 + 19 + 16 * i, S2 + 27 + 16 * i, E.jet)})` }} /> : i + 1}</span>}
        <div style={{ position: "absolute", left: mix(238, 256, m), top: mix(y - 4, 80, m), ...(part ? flotte(part, i === 1 ? -60 : 40) : {}) }}><div style={{ fontSize: mix(60, 62, m), fontWeight: 600, letterSpacing: "-0.045em", lineHeight: 1.15, color: i === 0 && q3 > 0 ? melange(PALI, ENCRE, q3) : melange(PALI, ENCRE, a) }}>{i === 0 ? <Change de={S3 + 2} avant={t} apres="200 cartouches" /> : t}</div><div style={{ fontSize: 42, color: melange(PALI, GRIS, i === 0 ? Math.max(a, q3) : a), marginTop: 4 }}>{i === 0 ? <Change de={S3 + 3} avant={d} apres="Papeteries Dumas" /> : d}</div></div></React.Fragment>; })}</Couche> : null}
    {f > S3 ? <><div style={{ position: "absolute", left: 70, width: 856 * va(f, S3 + 7, S3 + 18), top: 274, borderTop: `2px solid ${TRAIT}` }} />
      <div style={{ position: "absolute", left: mix(82, 70, bt), top: mix(548, 338, bt), width: mix(108, 856, bt), height: mix(108, 140, bt), borderRadius: mix(54, 30, bt), overflow: "hidden" }}><Agir clics={[clic1]} style={{ height: "100%", borderRadius: mix(54, 30, bt) }}>{bt < 0.35 ? <Check size={54} strokeWidth={2.4} color="#fff" style={{ opacity: 1 - bt * 2.8 }} /> : <span style={naitre(va(f, S3 + 9, S3 + 17, E.jet), 20)}>Réceptionner</span>}</Agir></div></> : null}</>);
  return <Blanc><Vue entre="M" sort="R" fin={D_CARTE}>
    <div style={{ position: "absolute", inset: 0, ...(q4 > 0 ? masque(`linear-gradient(62deg,transparent ${av - 2}%,#000 ${av + 14}%)`) : {}) }}>{jour}
      <Phr y={236} de={0} l={[[{ p: "Suivez" }, "votre stock."]]} sort={[S1 - 4, 0, -420]} />
      {f < S1 + 2 && arr > 0 ? <div style={{ position: "absolute", left: 470, top: 652, width: 980, height: 100, borderRadius: 44, background: "rgba(255,255,255,.45)", transform: `translateY(${(1 - arr) * 520 - 60 * va(f, S1 - 3, S1 + 2, lin)}px)` }} /> : null}
      {arr > 0 ? <div style={{ position: "absolute", inset: 0, transform: `translateY(${(1 - arr) * 420}px) scale(${1 + 0.12 * (1 - arr)})` }}>
        <Carte g={g} style={{ borderColor: stock > 0.5 ? "transparent" : TRAIT, boxShadow: "0 40px 100px rgba(150,70,20,.18)" }}>{dedans}</Carte>
        {stock > 0 ? <div style={{ position: "absolute", left: 0, top: 0, transform: `translate(${g.x}px,${g.y}px)`, width: g.l, height: g.h, borderRadius: g.r, boxSizing: "border-box", border: `5px solid ${O}`, boxShadow: "0 0 0 12px rgba(255,122,43,.16)", opacity: stock }} /> : null}
        {q1 < 1 ? <span style={{ ...fonte, position: "absolute", left: 0, top: 0, lineHeight: 1.1, fontWeight: 600, fontSize: mix(52, 220, q1), letterSpacing: `${mix(-0.0108, -0.065, q1)}em`, transform: `translate(${mix(etiq, 484, q1)}px,${mix(554, 474.6, q1) - mix(52, 220, q1) * 0.55}px)` }}>12</span> : null}</div> : null}
      {f > S1 + 14 && q2 < 0.98 ? <Img src={img("carton")} style={{ position: "absolute", left: 1150, top: 286, width: 520, transform: `translate(${900 * va(f, S2 - 2, S2 + 9, fuite)}px,${-820 * (1 - va(f, S1 + 14, S1 + 32))}px)`, filter: "drop-shadow(0 36px 34px rgba(140,60,14,.3))" }} /> : null}
      <Phr x={92} y={540} taille={78} de={S2 + 9} cad={3.4} dx={-260} l={[["Une vente met"], [{ v: "tout le reste" }], ["à jour."]]} sort={[S3 - 2, -900, 0]} />
      <Phr y={136} taille={76} de={S3 + 9} cad={3} l={[["Recevez vos commandes."]]} /></div>
    {q4 > 0 ? <div style={{ position: "absolute", inset: 0, ...(q4 < 1 ? masque(`linear-gradient(62deg,#000 ${av - 26}%,transparent ${av - 4}%)`) : {}) }}><div style={{ position: "absolute", inset: "-9.6% -10%", background: QUADRI }} />
      <Phr y={136} taille={76} de={-60} l={[["Envoyez vos factures."]]} /><Carte g={g}><Couche p="62px 70px"><div style={{ display: "flex", fontSize: 42, color: GRIS }}>Roux Conseil<span style={{ marginLeft: "auto" }}>F-2053</span></div><div style={{ fontSize: 168, fontWeight: 600, letterSpacing: "-0.065em", lineHeight: 1.1, marginTop: 26, fontFeatureSettings: "'tnum'" }}>{monte("1 920,00 €", va(f, S4 + 5, S4 + 24))}</div><Agir clics={[clic2]} style={{ marginTop: 84 }}>Envoyer</Agir></Couche></Carte></div> : null}
    {q4 > 0 && q4 < 1 ? <div style={{ position: "absolute", inset: "-4%", filter: "blur(34px)", background: `linear-gradient(62deg,transparent ${av - 50}%,rgba(255,206,176,.6) ${av - 30}%,rgba(255,140,74,.96) ${av - 10}%,rgba(255,122,43,1) ${av + 2}%,rgba(255,170,116,.8) ${av + 16}%,transparent ${av + 38}%)` }} /> : null}
    <Fleche x={1640} y={1180} pas={[[S3 + 16, S3 + 32, 1190, 708], [S4 + 12, S4 + 26, 1190, 776]]} clics={[clic1, clic2]} t={96} />
  </Vue></Blanc>;
};

/** PLAN 31 (spark 45,30 à 46,5 s) : l'avis et la phrase arrivent ensemble, très grands. Avis 21st.dev 31788. */
export const D_VIREMENT = 54;
export const Virement: React.FC = () => <Blanc><Vue entre="R" sort="R" z={1.7} y={230} zf={0.84} fin={D_VIREMENT}><Lueur x={72} force={0.7} /><Phr x={120} y={540} taille={80} de={-2} cad={3.4} dx={485} l={[["La banque suit aussi."]]} />
  <Carte g={b(940, 418, 880, 244, 50)}><div style={{ height: 240, display: "flex", alignItems: "center", gap: 40, padding: "0 54px" }}><Tuile i={Landmark} t={124} r={32} k={58} /><div><div style={{ fontSize: 50, fontWeight: 600 }}>Virement reçu</div><div style={{ fontSize: 40, color: GRIS, marginTop: 6 }}>Lemaire SAS a versé 684,00 €.</div></div></div></Carte></Vue></Blanc>;
