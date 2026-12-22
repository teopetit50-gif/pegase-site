import React from "react";
import { ArrowDownLeft, Banknote, BookOpen, Boxes, DraftingCompass, FolderKanban, Landmark, ListChecks, Percent, ShoppingCart, TrendingUp, ReceiptEuro } from "lucide-react";
import { Bande, Bouton, Courbe, Etat, Fantome, Initiales, Montant, OMBRE, Puce, TITRE, Ton, TONS } from "../../kit/Cartes";
import { FlouMouvement } from "../../kit/Transitions";
import { amorti } from "../../kit/theme";
import { alpha, C, E, melange, mix, q, ROUGE, useIm, useT } from "./base5";
import { Coupe, Facade, PlanMaison } from "./Plans";

/**
 * Toutes les cartes du logiciel, à la taille de la fenêtre (1640 × 980), au niveau de FINITIONS.md : titre 32, contenu 20 à 24, mentions 18.
 * La fenêtre est filmée entre 1 et 1,9 : rien ne descend sous 18 px à l'écran. Données publiées sur omegaai.fr.
 */
export const am = (t: number, de: number, tau = 0.12) => amorti(t * 30, de * 30, tau * 30);
const FILET = "inset 0 1.5px 0 #eeeef1", BLEU = "#2b62c9";
/** Vitesse d'une progression, en part de course par image à 60 i/s : elle étire ce qui glisse. */
const elan = (g: (t: number) => number, t: number) => g(t + 1 / 120) - g(t - 1 / 120);
/** Ce qui se pose dans une carte : flou puis net, un peu plus bas. */
export const Pose: React.FC<{ d: number; dy?: number; dx?: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ d, dy = 16, dx = 0, children, style }) => { const t = useT(), k = q(t, d, 0.42); return <div style={{ ...style, opacity: Math.min(1, k * 1.6), transform: k < 1 ? `translate(${(1 - k) * dx}px,${(1 - k) * dy}px)` : undefined, filter: k < 0.97 ? `blur(${(1 - k) * 8}px)` : undefined }}>{children}</div>; };
const Tete: React.FC<{ I: typeof BookOpen; ton: Ton; titre: string; sous?: React.ReactNode; droite?: React.ReactNode; petit?: boolean }> = ({ I, ton, titre, sous, droite, petit }) => (
  <div style={{ display: "flex", alignItems: "center", gap: petit ? 14 : 17, height: petit ? 48 : 58 }}>
    <Puce taille={petit ? 46 : 56} ton={ton}><I size={petit ? 25 : 30} strokeWidth={2.1} /></Puce>
    <span style={{ flex: 1, minWidth: 0 }}><span style={{ display: "block", fontSize: petit ? 28 : 33, ...TITRE }}>{titre}</span>{sous ? <span style={{ display: "block", fontSize: 20, color: C.gris, marginTop: 3, whiteSpace: "nowrap" }}>{sous}</span> : null}</span>{droite}
  </div>);
/** Petite étiquette grise à droite d'un titre. */
const Compte: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ fontSize: 19, fontWeight: 600, lineHeight: 1, letterSpacing: "-0.015em", color: C.gris2, background: "#f0f0f3", borderRadius: 99, padding: "9px 14px", whiteSpace: "nowrap" }}>{children}</span>;

/** Un grand chiffre et son mot, sur la même ligne de base (0,905 em dans `Montant`). */
const Mot: React.FC<{ grand: number; taille?: number; children: React.ReactNode }> = ({ grand, taille = 22, children }) => <span style={{ fontSize: taille, lineHeight: 1.14, fontWeight: 500, color: C.gris, alignSelf: "flex-start", position: "relative", top: 0.905 * (grand - taille), whiteSpace: "nowrap" }}>{children}</span>;
/** Filet au-dessus d'une ligne : droit, même si la ligne a un fond arrondi. */
const Filet: React.FC<{ x?: number }> = ({ x = 0 }) => <span style={{ position: "absolute", left: x, right: x, top: 0, height: 1.5, background: "#eeeef1" }} />;

/* ───────── les commandes : elles ont un poids ───────── */
/** Interrupteur : le pouce s'étire en route, ralentit et se cale. */
export const Interrupteur: React.FC<{ d: number; appui?: number }> = ({ d, appui = 0 }) => {
  const t = useT(), g = (x: number) => { const u = Math.max(0, x - d) / 0.55; return u >= 1 ? 1 : 1 - (1 - u) ** 4; }, k = t < d ? 0 : g(t), v = t < d ? 0 : Math.min(1, Math.abs(elan(g, t)) * 7), c = Math.min(1, Math.max(0, k)), e = q(t, d, 0.1, E.doux) * (1 - q(t, d + 0.26, 0.5, E.doux)), L = 36 + 12 * v + 5 * appui;
  return <span style={{ width: 82, height: 46, borderRadius: 30, background: `linear-gradient(180deg,${melange("#dcdce1", "#b80027", c)},${melange("#e6e6ea", "#dc0a35", c)})`, position: "relative", flexShrink: 0, boxShadow: `inset 0 2px 4px rgba(24,24,32,${mix(0.13, 0.2, c)}), inset 0 0 0 1px ${alpha("#181820", 0.05)}, 0 0 0 ${7 * e}px ${alpha(ROUGE, 0.1 * e)}, 0 8px 18px -5px ${alpha(ROUGE, 0.5 * c)}` }}>
    <span style={{ position: "absolute", top: 5 + v, bottom: 5 + v, left: Math.max(4, mix(5, 41, k) - (L - 36) * mix(0.2, 0.8, c)), width: L, borderRadius: 30, background: "linear-gradient(180deg,#ffffff,#f4f4f6)", boxShadow: "0 1px 1px rgba(24,24,32,.14), 0 4px 9px -1px rgba(24,24,32,.3), inset 0 -1px 0 rgba(24,24,32,.06)" }} /></span>;
};
/** Sélecteur : le pouce traverse, s'étire dans son élan, et prend la couleur du choix. */
const Choix: React.FC<{ noms: string[]; de: number; a: number; d: number; w: number }> = ({ noms, de, a, d, w }) => {
  const t = useT(), L = (w - 12) / noms.length, g = (x: number) => am(x, d, 0.13), k = g(t), v = Math.min(1, Math.abs(elan(g, t)) * 7), pos = mix(de, a, k), e = q(t, d, 0.1, E.doux) * (1 - q(t, d + 0.35, 0.5, E.doux)), x = 6 + pos * L, dl = 46 * v;
  return <div style={{ position: "relative", display: "flex", width: w, height: 58, padding: 6, boxSizing: "border-box", borderRadius: 18, background: "#ededf0", boxShadow: "inset 0 1.5px 3px rgba(24,24,32,.07)" }}>
    <span style={{ position: "absolute", top: 6 + 2 * v, bottom: 6 + 2 * v, left: x - dl * 0.7, width: L + dl, borderRadius: 13, background: `linear-gradient(180deg,${melange("#ffffff", "#e1123c", k)},${melange("#ffffff", "#c40029", k)})`, boxShadow: `inset 0 1.5px 0 rgba(255,255,255,${mix(0.9, 0.26, k)}), 0 0 0 ${6 * e}px ${alpha(ROUGE, 0.08 * e)}, 0 2px 4px rgba(24,24,32,.13), 0 9px 18px -7px ${alpha(melange("#181820", ROUGE, k), 0.24 + 0.36 * k)}` }} />
    {noms.map((n, i) => { const on = Math.max(0, 1 - Math.abs(pos - i)); return <span key={n} style={{ position: "relative", width: L, display: "grid", placeItems: "center", fontSize: 23, fontWeight: 600, letterSpacing: "-0.022em", color: i === a && k > 0.5 ? melange(C.encre, "#ffffff", Math.min(1, (k - 0.5) * 3)) : melange("#75747b", C.encre, on) }}>{n}</span>; })}
  </div>;
};
/** Réglette : la valeur voyage avec le pouce dans une bulle, puis la bulle se retire. */
const Reglette: React.FC<{ w: number; v: number; max: number; prise: number; niveau?: number }> = ({ w, v, max, prise, niveau }) => { const x = (v / max) * w; return (
  <div style={{ position: "relative", width: w, height: 34, flexShrink: 0 }}>
    <span style={{ position: "absolute", left: 0, right: 0, top: 13, height: 8, borderRadius: 8, background: "#e9e9ed", boxShadow: "inset 0 1px 2px rgba(24,24,32,.1)" }} />
    {Array.from({ length: 11 }, (_, i) => <span key={i} style={{ position: "absolute", left: (i / 10) * (w - 4) + 1, top: 27, width: 2, height: i % 5 ? 5 : 8, borderRadius: 2, background: "#d3d3d9" }} />)}
    <span style={{ position: "absolute", left: 0, top: 13, height: 8, width: Math.max(8, x), borderRadius: 8, background: `linear-gradient(90deg,#e8375a,${ROUGE})`, boxShadow: "inset 0 1px 0 rgba(255,255,255,.3)" }} />
    {niveau !== undefined ? <span style={{ position: "absolute", left: (niveau / max) * w - 2, top: 7, width: 4, height: 20, borderRadius: 3, background: C.encre, boxShadow: "0 0 0 2.5px #fff" }} /> : null}
    <span style={{ position: "absolute", left: x - 15, top: 2, width: 30, height: 30, borderRadius: 30, background: "linear-gradient(180deg,#fff,#f5f5f7)", boxShadow: `0 1px 1px rgba(24,24,32,.16), 0 5px 11px -1px rgba(24,24,32,.3), 0 0 0 1px rgba(24,24,32,.05), 0 0 0 ${10 * prise}px ${alpha(ROUGE, 0.13 * prise)}`, transform: `scale(${1 + 0.14 * prise})` }}><span style={{ position: "absolute", inset: 10, borderRadius: 9, background: ROUGE }} /></span>
    {prise > 0.02 ? <span style={{ position: "absolute", left: x - 33, top: -50, width: 66, height: 42, borderRadius: 13, background: C.encre, color: "#fff", display: "grid", placeItems: "center", fontSize: 23, fontWeight: 600, letterSpacing: "-0.02em", opacity: prise, transform: `translateY(${(1 - prise) * 12}px) scale(${0.8 + 0.2 * prise})`, transformOrigin: "50% 120%", boxShadow: "0 10px 20px -8px rgba(0,0,0,.5)" }}>{Math.round(v)}<span style={{ position: "absolute", left: 27, bottom: -4, width: 12, height: 12, borderRadius: 3, background: C.encre, transform: "rotate(45deg)" }} /></span> : null}
  </div>); };

/* ───────── le négoce ───────── */
const GENRE = { Achats: { ton: "ambre", I: ShoppingCart }, Ventes: { ton: "rouge", I: ReceiptEuro }, TVA: { ton: "bleu", I: Percent } } as const;
type Compte5 = [string, string, keyof typeof GENRE];
const AVANT: Compte5[] = [["706000", "Prestations de services", "Ventes"], ["604000", "Achats d’études", "Achats"], ["411000", "Clients", "Ventes"], ["445710", "TVA collectée", "TVA"]];
const APRES: Compte5[] = [["607000", "Achats de marchandises", "Achats"], ["707000", "Ventes de marchandises", "Ventes"], ["445660", "TVA déductible", "TVA"], ["445710", "TVA collectée", "TVA"]];
/** Plan comptable (652 × 476). `d` : l'impulsion arrive, le sélecteur passe à « Négoce », les lignes basculent l'une après l'autre, le compte roule jusqu'à 42. */
export const Comptes: React.FC<{ d: number }> = ({ d }) => {
  const t = useT(), im = useIm(), k = am(t, d + 0.05, 0.1);
  return (<div style={{ padding: "26px 30px 0" }}>
    <Tete I={BookOpen} ton="noir" titre="Plan comptable" sous={<span style={{ position: "relative", display: "block", height: 24 }}><span style={{ opacity: 1 - q(t, d + 0.3, 0.16, E.doux) }}>À régler</span><span style={{ position: "absolute", left: 0, top: 0, opacity: q(t, d + 0.4, 0.25, E.doux), transform: `translateY(${10 * (1 - q(t, d + 0.4, 0.4))}px)` }}>Réglé pour un négoce</span></span>}
      droite={<span style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>{t < d + 0.56 ? <span style={{ width: 62, height: 16, borderRadius: 8, background: "#e9e9ed", alignSelf: "center" }} /> : <Montant valeur="42" taille={64} de={im(d + 0.58)} />}<span style={{ display: "flex", opacity: q(t, d + 0.56, 0.25, E.doux) }}><Mot grand={64}>comptes</Mot></span></span>} />
    <div style={{ marginTop: 20 }}><Choix noms={["Services", "Artisanat", "Négoce", "Industrie"]} de={0} a={2} d={d} w={592} /></div>
    <div style={{ marginTop: 14 }}>{APRES.map((l, i) => { const u = i === 3 ? 1 : q(t, d + 0.32 + i * 0.12, 0.52, E.recul), v = u < 1 ? Math.sin(u * Math.PI) : 0, [num, nom, g] = u < 0.5 ? AVANT[i] : l, G = GENRE[g]; return (
      <div key={i} style={{ height: 71, margin: "0 -14px", padding: "0 14px", borderRadius: 16, position: "relative", overflow: "hidden", perspective: 700 }}>{i ? <Filet x={14} /> : null}<div style={{ height: 71, display: "flex", alignItems: "center", gap: 16, transformOrigin: `50% 50% -30px`, transform: u < 1 ? `rotateX(${(u < 0.5 ? -u : 1 - u) * 170}deg)` : undefined, filter: v > 0.05 ? `blur(${v * 3}px)` : undefined }}>
        <Puce taille={42} ton={G.ton}><G.I size={22} strokeWidth={2.3} /></Puce>
        <span style={{ flex: 1, fontSize: 24, fontWeight: 600, letterSpacing: "-0.024em" }}>{nom}</span><span style={{ fontSize: 20, color: C.gris }}>{g}</span>
        <span style={{ fontSize: 22, fontWeight: 600, color: C.gris2, background: "#f3f3f6", borderRadius: 11, padding: "7px 12px", lineHeight: 1.1, boxShadow: "inset 0 0 0 1px #e9e9ed" }}>{num}</span></div></div>); })}</div>
  </div>);
};

/** Un carton : dessus, face, ruban, étiquette. 64 × 50. */
const Carton: React.FC<{ x: number; y: number }> = ({ x, y }) => (<g transform={`translate(${x},${y})`}><rect x={3} y={46} width={58} height={7} rx={3} fill="#181820" opacity={0.16} /><rect width={64} height={50} rx={5} fill="url(#kraft)" /><path d="M0 9.500a5 5 0 0 1 5-9.500h54a5 5 0 0 1 5 9.500z" fill="#f6dfc0" opacity={0.85} /><rect x={26} width={12} height={50} fill="#c18f5b" opacity={0.42} /><rect x={8} y={29} width={15} height={12} rx={2} fill="#fff" opacity={0.95} /><path d="M10.500 33h10M10.500 36.500h6" stroke="#9b9aa2" strokeWidth={1.500} /><rect x={0.6} y={0.6} width={62.8} height={48.8} rx={4.500} fill="none" stroke="#a87541" strokeOpacity={0.4} strokeWidth={1.200} /></g>);
/** Stock (652 × 476). `d` : l'interrupteur bascule. Le rayonnage se partage en deux dépôts, puis le seuil monte à 40 : la commande est à faire. */
export const Stock: React.FC<{ d: number; appui?: number }> = ({ d, appui = 0 }) => {
  const t = useT(), im = useIm(), F = d + 0.5, g = am(t, F, 0.13), s = q(t, d + 1.05, 0.78, E.recul), nom = q(t, F + 0.32, 0.35), prise = q(t, d + 0.98, 0.14, E.doux) * (1 - q(t, d + 1.95, 0.3, E.doux)), bas = q(t, d + 1.37, 0.16, E.doux);
  const W = 592, wN = mix(394, 380, g), G = 18 * g, xS = wN + G, wS = W - xS, H = 246, rayon = (x: number, w: number) => <g>{[72, 144].map((y) => <g key={y}><rect x={x} y={y} width={w} height={9} rx={2.500} fill="url(#acier)" /><rect x={x} y={y} width={w} height={2} rx={1} fill="#fff" opacity={0.25} /></g>)}</g>, montant = (x: number) => <rect x={x} y={8} width={7} height={156} rx={2} fill="url(#acier2)" />;
  const cartons = Array.from({ length: 12 }, (_, i) => { const c = i % 6, r = Math.floor(i / 6), sud = c > 3, k = am(t, F + (sud ? 0.02 * (c - 4) : 0.02 * (3 - c)), 0.12), av = 30 + 90 * c, ap = sud ? 380 + 18 + 24 + 82 * (c - 4) : 28 + 86 * c, saut = Math.sin(Math.min(1, Math.max(0, (t - F - 0.02 * c - 0.03 * r) / 0.34)) * Math.PI) * (sud ? 7 : 0); return <Carton key={i} x={mix(av, ap, k)} y={22 + r * 72 - saut} />; });
  return (<div style={{ padding: "26px 30px 0" }}>
    <Tete I={Boxes} ton="ambre" titre="Stock" sous="Cartouche d’encre noire" droite={<span style={{ display: "flex", alignItems: "center", gap: 16 }}><span style={{ fontSize: 22, fontWeight: 600, letterSpacing: "-0.02em", color: melange("#75747b", C.encre, q(t, d, 0.25, E.doux)) }}>Un stock par dépôt</span><Interrupteur d={d} appui={appui} /></span>} />
    <div style={{ position: "relative", height: H, marginTop: 20 }}>
      {[[0, wN, `20px ${20 * g}px ${20 * g}px 20px`], [xS, wS, `${20 * g}px 20px 20px ${20 * g}px`]].map(([x, w, r], i) => <span key={i} style={{ position: "absolute", left: x as number, top: 0, width: w as number, height: H, borderRadius: r as string, background: "linear-gradient(180deg,#f6f6f8,#fbfbfc)", boxShadow: `inset 0 0 0 1.5px ${alpha("#282a42", 0.075)}, 0 ${10 * g}px ${20 * g}px -12px rgba(40,42,66,.22)` }} />)}
      {g < 0.02 ? <span style={{ position: "absolute", left: 390, top: 2, width: 8, height: H - 4, background: "#f8f8fa" }} /> : null}
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
        <defs><linearGradient id="kraft" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ecd0a8" /><stop offset="1" stopColor="#d6ad7c" /></linearGradient><linearGradient id="acier" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5a5b63" /><stop offset="1" stopColor="#303138" /></linearGradient><linearGradient id="acier2" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#6b6c75" /><stop offset="1" stopColor="#3a3b43" /></linearGradient></defs>
        {cartons}{rayon(16, wN - 16 + (1 - g) * 10 - 14 * g)}{rayon(xS + 12 * g - (1 - g) * 10, wS - 16 + (1 - g) * 10 - 10 * g)}{montant(14)}{montant(mix(wN - 4, wN - 19, g))}{g > 0.03 ? montant(xS + mix(-4, 12, g)) : null}{montant(W - 21)}
      </svg>
      <span style={{ position: "absolute", left: 24, right: 24, bottom: 17, display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 23, fontWeight: 600, letterSpacing: "-0.022em", opacity: 1 - q(t, F, 0.14, E.doux) }}><span style={{ color: C.gris2 }}>Un seul stock</span><Montant valeur="12" taille={36} /></span>
      {([["Dépôt nord", "8", 0, wN], ["Dépôt sud", "4", xS, wS]] as const).map(([n, v, x, w], i) => <span key={n} style={{ position: "absolute", left: x + 22, width: w - 44, bottom: 15, height: 42, display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 23, fontWeight: 600, letterSpacing: "-0.022em", opacity: nom, transform: `translateY(${(1 - nom) * 14}px)`, whiteSpace: "nowrap" }}><span>{n}</span>{t > F + 0.3 ? <Montant valeur={v} taille={38} couleur={ROUGE} de={im(F + 0.32 + i * 0.07)} /> : null}</span>)}
    </div>
    <div style={{ display: "flex", alignItems: "center", gap: 20, height: 82, marginTop: 20, padding: "0 20px", borderRadius: 20, boxShadow: `inset 0 0 0 1.5px #ececef`, whiteSpace: "nowrap" }}>
      <span style={{ fontSize: 21, fontWeight: 500, letterSpacing: "-0.02em", color: C.gris2 }}>Seuil d’alerte</span><span style={{ width: 0 }} /><Reglette w={200} v={40 * s} max={60} prise={prise} niveau={12} />
      <span style={{ position: "relative", flex: 1, height: 42 }}><span style={{ position: "absolute", right: 0, top: 2, opacity: 1 - q(t, d + 1.27, 0.1, E.doux) }}><Etat ton="gris" taille={21}>En stock</Etat></span>{bas > 0 ? <span style={{ position: "absolute", right: 0, top: 2, opacity: bas, transform: `scale(${mix(0.7, 1, am(t, d + 1.37, 0.07))})`, transformOrigin: "100% 50%" }}><Etat ton="ambre" taille={21}>À commander</Etat></span> : null}</span>
    </div>
  </div>);
};

const MOIS = ["juin", "juil.", "août", "sept.", "oct.", "nov."], VENTES = [64, 69, 47, 75, 81, 86];
/** Ventes (428 × 304) : la courbe prend la hauteur qui reste. */
export const Ventes: React.FC<{ d: number }> = ({ d }) => { const im = useIm(), t = useT(); return (<div style={{ padding: "24px 26px 0" }}>
  <Tete petit I={TrendingUp} ton="rouge" titre="Ventes" droite={<Compte>Ce mois</Compte>} />
  <div style={{ marginTop: 12, height: 68 }}><Montant valeur="128 400" unite="€" taille={60} de={im(d)} /></div>
  <Fantome t={q(t, d + 0.25, 0.3)} formes={[[26, 176, 376, 14], [26, 262, 376, 18]]} />
  <div style={{ marginTop: 6 }}><Courbe w={376} h={128} points={VENTES} min={34} max={88} de={im(d + 0.12)} duree={26} epais={5} xs={MOIS} taille={18} couleur={ROUGE} /></div>
</div>); };
/** Banque : elle reste d'un métier à l'autre, et s'élargit. `w` : sa largeur du moment. */
export const Banque: React.FC<{ d: number; w: number }> = ({ d, w }) => { const im = useIm(), t = useT(), L = w - 52; return (<div style={{ padding: "24px 26px 0" }}>
  <Tete petit I={Landmark} ton="vert" titre="Banque" droite={<Etat ton="vert" taille={20}>À jour</Etat>} />
  <div style={{ marginTop: 12, height: 68 }}><Montant valeur="54 210" unite="€" taille={60} de={im(d)} /></div>
  <div style={{ display: "flex", alignItems: "center", gap: 14, marginTop: 12 }}><span style={{ display: "flex", gap: 4, width: L - 148 }}>{Array.from({ length: 12 }, (_, i) => <span key={i} style={{ flex: 1, height: 12, borderRadius: 4, background: i < 9 ? melange("#e9e9ed", i < 3 ? "#58b98d" : i < 6 ? "#35a877" : "#1c8558", q(t, d + 0.25 + i * 0.05, 0.12, E.doux)) : "#e9e9ed" }} />)}</span><span style={{ fontSize: 20, fontWeight: 500, color: C.gris2, whiteSpace: "nowrap" }}><b style={{ color: C.encre, fontWeight: 600 }}>9</b> lignes sur 12</span></div>
  <Fantome t={q(t, d + 0.4, 0.3)} formes={[[26, 224, 44, 44], [86, 228, 150, 16], [86, 254, 80, 12], [-26, 236, 120, 20]]} />
  <Pose d={d + 0.36} style={{ display: "flex", alignItems: "center", gap: 14, height: 82, marginTop: 12, boxShadow: FILET }}><Puce taille={44} ton="vert"><ArrowDownLeft size={24} strokeWidth={2.4} /></Puce><span style={{ flex: 1 }}><span style={{ display: "block", fontSize: 21, fontWeight: 600, letterSpacing: "-0.022em", lineHeight: 1.15, whiteSpace: "nowrap" }}>Bertin & Cie</span><span style={{ fontSize: 18, color: C.gris }}>Facture F-2048</span></span><Montant valeur="+1 240,00" unite="€" taille={24} couleur="#157a49" doux="#7bb597" /></Pose>
</div>); };
const AFAIRE = [["Factures", 12, "#3f82f0"], ["Clients", 8, "#22a06b"], ["Relances", 6, ROUGE], ["Demandes", 3, "#f0a63c"]] as const;
/** À valider (428 × 304) : la bande se remplit, chaque part a sa case. */
export const AValider: React.FC<{ d: number }> = ({ d }) => { const im = useIm(), t = useT(); return (<div style={{ padding: "24px 26px 0" }}>
  <Tete petit I={ListChecks} ton="noir" titre="À valider" droite={<Compte>cette nuit</Compte>} />
  <div style={{ marginTop: 12, height: 68, display: "flex", alignItems: "flex-start", gap: 12 }}><Montant valeur="29" taille={60} de={im(d)} /><Mot grand={60}>éléments préparés</Mot></div>
  <div style={{ marginTop: 10 }}><Bande w={376} h={12} de={im(d + 0.15)} parts={AFAIRE.map(([, v, c]) => ({ v, c }))} /></div>
  <Fantome t={q(t, d + 0.4, 0.3)} formes={[[26, 202, 180, 34], [222, 202, 180, 34], [26, 248, 180, 34], [222, 248, 180, 34]]} />
  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", columnGap: 26, marginTop: 14 }}>{AFAIRE.map(([n, v, c], i) => <Pose key={n} d={d + 0.28 + i * 0.05} style={{ display: "flex", alignItems: "center", gap: 11, height: 47, boxShadow: i > 1 ? FILET : undefined }}><span style={{ width: 13, height: 13, borderRadius: 9, background: c }} /><span style={{ flex: 1, fontSize: 21, fontWeight: 500, color: C.gris2, letterSpacing: "-0.018em" }}>{n}</span><span style={{ fontSize: 23, fontWeight: 600 }}>{v}</span></Pose>)}</div>
</div>); };

/* ───────── le cabinet d'architectes ───────── */
const feuille: React.CSSProperties = { borderRadius: 14, background: "linear-gradient(180deg,#ffffff,#fcfcfd)", boxShadow: OMBRE.case, boxSizing: "border-box" };
/** Planches (790 × 476) : le plan se trace, puis la coupe et la façade. */
export const Planches: React.FC<{ d: number }> = ({ d }) => {
  const t = useT(), im = useIm(), l = (x: number) => x, k = q(t, d + 0.3, 3.1, l), relu = q(t, d + 2.55, 0.3, E.doux);
  const Vig: React.FC<{ nom: string; de: number; children: React.ReactNode }> = ({ nom, de, children }) => <Pose d={de} dy={22}><div style={{ ...feuille, height: 128, padding: "10px 12px" }}>{children}</div><div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", height: 42, fontSize: 20, fontWeight: 600, letterSpacing: "-0.02em", padding: "0 4px" }}><span>{nom}</span><span style={{ color: C.gris, fontWeight: 500, fontSize: 18 }}>ind. C</span></div></Pose>;
  return (<div style={{ padding: "26px 28px 0" }}>
    <Tete I={DraftingCompass} ton="noir" titre="Planches" sous="Maison Lemoine · permis déposé" droite={<span style={{ position: "relative", height: 40, width: 180 }}><span style={{ position: "absolute", right: 0, top: 0, opacity: 1 - relu, filter: relu > 0 ? `blur(${relu * 5}px)` : undefined }}><Compte>Indice C</Compte></span>{relu > 0 ? <span style={{ position: "absolute", right: 0, top: 0, opacity: relu, transform: `scale(${mix(0.86, 1, am(t, d + 2.55, 0.1))})`, transformOrigin: "100% 50%" }}><Etat ton="vert" taille={22}>Toutes relues</Etat></span> : null}</span>} />
    <div style={{ display: "flex", gap: 22, marginTop: 18 }}>
      <div style={{ ...feuille, width: 504, height: 348, padding: 12, position: "relative", overflow: "hidden" }}><span style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(#f1f1f5 1px,transparent 1px),linear-gradient(90deg,#f1f1f5 1px,transparent 1px)", backgroundSize: "24px 24px", backgroundPosition: "-1px -1px", maskImage: "radial-gradient(75% 80% at 50% 50%,#000 40%,transparent 100%)" }} /><div style={{ position: "relative", height: "100%" }}><PlanMaison k={k} coupe={q(t, d + 1.7, 1.3, l)} /></div></div>
      <div style={{ flex: 1 }}><Vig nom="Coupe AA" de={d + 0.34}><Coupe k={q(t, d + 0.5, 2.1, l)} /></Vig><div style={{ height: 8 }} /><Vig nom="Façade sud" de={d + 0.46}><Facade k={q(t, d + 0.75, 2.3, l)} /></Vig></div>
    </div></div>);
};
const HONO: [string, string, string, number][] = [["Pôle enfance", "APD validée", "12 400", 0], ["Maison Lemoine", "Permis déposé", "6 800", 1], ["Villa Bellevue", "APS validée", "4 200", 2], ["Les Alizés", "Esquisse validée", "3 900", 3], ["Extension Rolland", "APS validée", "2 700", 5]];
/** Honoraires (514 × 476). `clic` : on valide, les cinq factures se cochent en cascade. */
export const Honoraires: React.FC<{ d: number; clic: number }> = ({ d, clic }) => { const t = useT(), im = useIm(), app = q(t, clic - 0.08, 0.08, E.doux) * (1 - q(t, clic, 0.2)), parti = q(t, clic + 0.5, 0.2, E.doux); return (<div style={{ padding: "26px 28px 0" }}>
  <Tete I={Banknote} ton="vert" titre="Honoraires" sous="Décembre 2026" />
  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: 64, marginTop: 14 }}><Montant valeur="30 000" unite="€" taille={56} de={im(d)} /><span style={{ position: "relative", width: 230, height: 56 }}><span style={{ position: "absolute", right: 0, top: 0, opacity: 1 - parti }}><Bouton h={56} principal appui={app}>Valider les cinq</Bouton></span>{parti > 0 ? <span style={{ position: "absolute", right: 0, top: 7, opacity: parti, transform: `scale(${mix(0.8, 1, am(t, clic + 0.5, 0.07))})`, transformOrigin: "100% 50%" }}><Etat ton="vert" taille={22}>Factures envoyées</Etat></span> : null}</span></div>
  <Fantome t={q(t, d + 0.3, 0.3)} formes={HONO.flatMap((_, i) => [[28, 180 + i * 57, 42, 42], [86, 184 + i * 57, 170 - i * 9, 16], [-28, 192 + i * 57, 110, 20]] as [number, number, number, number][])} />
  <div style={{ marginTop: 10 }}>{HONO.map(([n, p, v, c], i) => { const k = q(t, clic + 0.08 + i * 0.085, 0.34, (x) => x), lu = q(k, 0, 0.3, E.doux) * (1 - q(t, clic + 0.4 + i * 0.085, 0.7, E.doux)); return <Pose key={n} d={d + 0.12 + i * 0.07} style={{ display: "flex", alignItems: "center", height: 57, gap: 15, margin: "0 -12px", padding: "0 12px", borderRadius: 15, position: "relative", background: `rgba(21,122,73,${0.075 * lu})` }}>{i ? <Filet x={12} /> : null}<Initiales nom={n} k={c} taille={42} /><span style={{ flex: 1 }}><span style={{ display: "block", fontSize: 22, fontWeight: 600, letterSpacing: "-0.022em", lineHeight: 1.1, whiteSpace: "nowrap" }}>{n}</span><span style={{ fontSize: 18, color: C.gris }}>{p}</span></span><Montant valeur={v} unite="€" taille={25} />
    <span style={{ width: 30, height: 30, borderRadius: 30, boxShadow: "inset 0 0 0 2px #dddde2", position: "relative", marginLeft: 2 }}>{k > 0 ? <span style={{ position: "absolute", inset: 0, borderRadius: 30, background: "linear-gradient(180deg,#2f9e6d,#157a49)", display: "grid", placeItems: "center", transform: `scale(${mix(0.4, 1, am(t, clic + 0.08 + i * 0.085, 0.06))})`, boxShadow: "inset 0 1px 0 rgba(255,255,255,.3), 0 4px 9px -3px rgba(21,122,73,.6)" }}><svg width={18} height={18} viewBox="0 0 24 24"><path d="M4.500 12.800l5 5L19.500 7" pathLength={1} fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" strokeDasharray={`${Math.max(0, (k - 0.3) / 0.7)} 2`} /></svg></span> : null}</span></Pose>; })}</div></div>); };
const PHASES = ["ESQ", "APS", "APD", "PC", "PRO", "DCE"];
const DOSSIERS: [string, number, Ton][] = [["Pôle enfance", 3, "bleu"], ["Maison Lemoine", 4, "rouge"], ["Groupe scolaire", 5.5, "violet"], ["Villa Bellevue", 2, "ambre"]];
/** Dossiers (790 × 304) : chaque projet avance dans ses phases. `avance` : une ligne s'allume et dit où en est le projet. */
export const Dossiers: React.FC<{ d: number; avance?: number }> = ({ d, avance = 0 }) => { const t = useT(), X = 226, L = 508 / 6; return (<div style={{ padding: "22px 28px 0", position: "relative" }}>
  <Tete I={FolderKanban} ton="violet" titre="Dossiers" droite={<Compte>Cabinet d’architectes</Compte>} />
  <div style={{ position: "relative", height: 30, marginTop: 8 }}>{PHASES.map((p, j) => <span key={p} style={{ position: "absolute", left: X + j * L, width: L, textAlign: "center", fontSize: 18, fontWeight: 500, letterSpacing: "0.05em", color: C.gris }}>{p}</span>)}</div>
  <Fantome t={q(t, d + 0.25, 0.3)} formes={[0, 1, 2, 3].flatMap((i) => [[28, 134 + i * 43, 150 - i * 8, 18], [X + 28, 130 + i * 43, 508, 26]] as [number, number, number, number][])} />
  <svg width={734} height={176} style={{ position: "absolute", left: 28, top: 118 }}>{Array.from({ length: 7 }, (_, j) => <line key={j} x1={X + j * L} x2={X + j * L} y1={0} y2={172} stroke={j % 6 ? "#f3f3f6" : "#ececf0"} strokeWidth={1.500} />)}</svg>
  <div>{DOSSIERS.map(([n, v, ton], i) => { const [a, b] = TONS[ton], u = q(t, d + 0.3 + i * 0.08, 0.7, E.recul), on = i === 1 ? avance : 0, w = u * v * L; return <Pose key={n} d={d + 0.1 + i * 0.07} dx={-20} dy={0} style={{ position: "relative", height: 43, display: "flex", alignItems: "center", zIndex: on > 0 ? 2 : undefined }}><span style={{ position: "absolute", left: -14, right: -14, top: 1, bottom: 1, borderRadius: 14, background: "#fff", opacity: on, boxShadow: `0 0 0 1.5px ${alpha(ROUGE, 0.22)}, 0 14px 24px -10px rgba(40,20,26,.3)` }} /><span style={{ position: "relative", width: 12, height: 12, borderRadius: 4, background: b, marginRight: 12 }} /><span style={{ position: "relative", fontSize: 22, fontWeight: 600, letterSpacing: "-0.022em", whiteSpace: "nowrap" }}>{n}</span>
    <span style={{ position: "absolute", left: X + 4, top: 9, width: 500, height: 25, borderRadius: 9, background: alpha(a, 0.12), boxShadow: `inset 0 0 0 1px ${alpha(b, 0.1)}` }} /><span style={{ position: "absolute", left: X + 4, top: 9, width: Math.max(12, w - 8), height: 25, borderRadius: 9, background: `linear-gradient(180deg,${a},${b})`, boxShadow: `inset 0 1.5px 0 rgba(255,255,255,.32), 0 6px 12px -6px ${alpha(b, 0.7)}`, opacity: Math.min(1, u * 4) }}><span style={{ position: "absolute", right: 8, top: 7, width: 3, height: 11, borderRadius: 3, background: "rgba(255,255,255,.75)" }} /></span>{on > 0 ? <span style={{ position: "absolute", left: X + w + 10, top: 3, opacity: on, transform: `translateX(${(1 - on) * -26}px) scale(${mix(0.8, 1, on)})`, transformOrigin: "0 50%" }}><Etat ton="vert" taille={19}>Permis déposé</Etat></span> : null}</Pose>; })}</div></div>); };
export { BLEU, FlouMouvement };
