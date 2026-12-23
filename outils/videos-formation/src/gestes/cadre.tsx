import React, { createContext, useContext } from "react";
import { A, Boite, borne, C, E, Filet, melange, mesure, mix, pr, Soir, Tx } from "../base";
import { ICONES } from "./icones";

export type Langue = "fr" | "en";
const Lg = createContext<Langue>("fr");
export const AvecLangue: React.FC<{ l: Langue; children: React.ReactNode }> = ({ l, children }) => <Lg.Provider value={l}>{children}</Lg.Provider>;
/** L("texte français", "English text") */
export const useL = () => { const l = useContext(Lg); return (fr: string, en: string) => (l === "fr" ? fr : en); };
/** Un montant : « 1 840,00 € » ou « €1,840.00 ». */
export const useEuro = () => { const l = useContext(Lg); return (n: number, dec = 2) => { const [e, d] = Math.abs(n).toFixed(dec).split("."); return l === "fr" ? `${n < 0 ? "− " : ""}${e.replace(/\B(?=(\d{3})+$)/g, " ")}${d ? "," + d : ""} €` : `${n < 0 ? "− " : ""}€${e.replace(/\B(?=(\d{3})+$)/g, ",")}${d ? "." + d : ""}`; }; };

/** Dans le film, une vidéo peut devenir le logiciel : `u` efface le soir autour. `exo` : c'est un exercice. */
export const Reel = createContext<{ u: number; exo: boolean }>({ u: 0, exo: false });
/* Un extrait fait 1600 × 900. Dedans, la fenêtre est celle du tableau de bord de la page d'accueil d'Omega (components/accueil-sx/gen/SxFiche.tsx),
   à ses vraies mesures : menu de 216, barre de 44, bandeau de titre de 66, texte de 12 à 14 px, filets de 1 px, puis le tout agrandi de Z.
   Repère du contenu : le menu finit à x = 164, le bandeau à y = 62 ; la fenêtre va de (GAU, HAU) à (FW, FH).
   Teo, 23/12 : « trop grossier et zoomé », puis « pourquoi le dashboard n'est pas celui d'Omega ? ». */
export const L = 1600, H = 900, Z = 1.3, GAU = -52, HAU = -48, FW = 930, FH = 530, LARG = FW - GAU, HAUT = FH - HAU, CX = (FW + GAU) / 2, CY = (FH + HAU) / 2, MENU = 164, X0 = 192, X1 = 902, W = X1 - X0, K0 = X0 - 12, KW = W + 24, K1 = K0 + KW;
export const Plan: React.FC<{ z?: number; w?: number; h?: number; ox?: number; oy?: number; children: React.ReactNode }> = ({ z = Z, w = LARG, h = HAUT, ox = GAU, oy = HAU, children }) => {
  const { u } = useContext(Reel);
  return <div style={{ position: "absolute", inset: 0, width: L, height: H, overflow: u > 0 ? "visible" : "hidden", background: u > 0 ? "transparent" : "#e9c9c9" }}>
    <div style={{ position: "absolute", inset: 0, opacity: 1 - u, borderRadius: u > 0 ? 34 : undefined, overflow: "hidden" }}><Soir w={L} h={H} /></div>
    <div style={{ position: "absolute", left: (L - w * z) / 2 - ox * z, top: (H - h * z) / 2 - oy * z, width: w, height: h, transform: `scale(${z})`, transformOrigin: "0 0" }}>{children}</div></div>;
};

/* ---------- Les pièces du tableau de bord ---------- */
export const NOIR = "#262626", TXT = "#202020", SEC = "#525252", BORD = "#e5e5e5", LIGNE = "#efefef";
export const FEU = "linear-gradient(110deg,#2d00f7,#f4001d,#f21a00,#dd3700,#f06a00,#f28900)";
export const Ic: React.FC<{ n: string; x: number; y: number; t?: number; c?: string; o?: number }> = ({ n, x, y, t = 16, c = "#171717", o = 1 }) => <svg viewBox={ICONES[n][0]} fill="none" style={{ position: "absolute", left: x - t / 2, top: y - t / 2, width: t, height: t, color: c, opacity: o, overflow: "visible" }} dangerouslySetInnerHTML={{ __html: ICONES[n][1] }} />;
const TEINTES: Record<string, string> = { "Adam Benali": "#5b6b53", "Alice Morel": "#7a5c4a", "Anne-Marie Roux": "#4a6078", "Fanny Estève": "#8a6a3c", "Gabriel Meyer": "#5d5876", "Maya Martin": "#3f6f68", "Paul Girard": "#6b6b6b", "Rémi Lambert": "#7b4f5c", "Comptoir du Midi": "#8a6a3c", "Transports du Plateau": "#4a6078", "Menuiserie des Deux Rives": "#7a5c4a", "Atelier des Tilleuls": "#5b6b53", "Serres du Vallon": "#3f6f68", "Garage du Lac": "#5d5876", "Imprimerie du Parc": "#6b6b6b", "Fournitures du Canal": "#4a6078", "Aciers du Plateau": "#6b6b6b", "Papeteries Dumas": "#7b4f5c", "Location du Port": "#3f6f68" };
/** Les initiales dans leur rond, comme partout dans Omega. */
export const Pastille: React.FC<{ nom: string; x: number; y: number; t?: number; o?: number; anneau?: string }> = ({ nom, x, y, t = 22, o = 1, anneau }) => { const m = nom.split(/[ -]/).filter((s) => !/^(du|des|de|la|le)$/i.test(s)), i = (nom.includes("-") ? nom.split(/[- ]/)[0][0] + nom.split(" ").at(-1)![0] : m[0][0] + (m.at(-1) === m[0] ? "" : m.at(-1)![0])).toUpperCase();
  return <div style={{ position: "absolute", left: x - t / 2, top: y - t / 2, width: t, height: t, borderRadius: t, background: TEINTES[nom] ?? "#6b6b6b", color: "#fff", opacity: o, boxShadow: anneau, fontFamily: "'Google Sans', sans-serif", fontSize: t * 0.39, fontWeight: 700, letterSpacing: "-0.01em", lineHeight: `${t}px`, textAlign: "center" }}>{i}</div>; };
/** La tuile noire vernie des fiches. */
export const Tuile: React.FC<{ n: string; x: number; y: number; t?: number }> = ({ n, x, y, t = 30 }) => <><div style={{ position: "absolute", left: x - t / 2, top: y - t / 2, width: t, height: t, boxSizing: "border-box", borderRadius: t * 0.24, background: "linear-gradient(rgba(255,255,255,.2) 4%, rgba(255,255,255,0) 44%), #292929", border: "1px solid rgba(255,255,255,.15)", boxShadow: "inset 0 1px 1px rgba(255,255,255,.3), 0 5px 7px rgba(8,8,8,.1), 0 12px 12px rgba(8,8,8,.05)" }} /><Ic n={n} x={x} y={y} t={t * 0.54} c="#fff" /></>;
/** Une carte blanche à filet gris. */
export const Carte: React.FC<{ x: number; y: number; w: number; h: number; r?: number; fond?: string; bord?: string; o?: number; style?: React.CSSProperties; children?: React.ReactNode }> = ({ bord = BORD, r = 8, style, ...p }) => <Boite r={r} {...p} style={{ boxShadow: `inset 0 0 0 1px ${bord}`, ...style }} />;
/** Le cadre au filet de feu : ce que l'IA a préparé. `f` : la force du filet. */
export const CadreIA: React.FC<{ x: number; y: number; w: number; h: number; r?: number; f?: number; fond?: string; style?: React.CSSProperties; children?: React.ReactNode }> = ({ x, y, w, h, r = 8, f = 1, fond = "#fff", style, children }) => <div style={{ position: "absolute", left: x, top: y, width: w, height: h, ...style }}>
  <div style={{ position: "absolute", inset: 0, borderRadius: r, background: BORD }} /><div style={{ position: "absolute", inset: 0, borderRadius: r, background: FEU, opacity: f }} /><div style={{ position: "absolute", inset: mix(1, 1.3, f), borderRadius: r - 1.2, background: fond }} />{children}</div>;
/** « Résumé de l'IA » : le dégradé d'Omega, son étiquette et sa phrase. `u` 0 → 1 : le feu monte. */
export const Bande: React.FC<{ y: number; h: number; x?: number; w?: number; titre: string; txt: React.ReactNode; lt: number; ltxt: number; u?: number; children?: React.ReactNode }> = ({ y, h, x = K0, w = KW, titre, txt, lt, ltxt, u = 1, children }) => u <= 0 ? null : <div style={{ position: "absolute", left: x, top: y, width: w, height: h, borderRadius: 7, overflow: "hidden", clipPath: u < 1 ? `inset(${(1 - u) * 100}% 0 0 0)` : undefined }}>
  <div style={{ position: "absolute", inset: 0, background: "repeating-linear-gradient(23deg,rgba(255,255,255,.07) 0,rgba(0,0,0,0) .8px,rgba(38,14,44,.06) 1.4px,rgba(255,255,255,.07) 2.1px), linear-gradient(90deg,#2d00f7,#f4001d 26%,#f21a00 44%,#dd3700 62%,#f06a00 81%,#f28900)", WebkitMaskImage: "linear-gradient(rgba(0,0,0,0),rgba(0,0,0,.72))", maskImage: "linear-gradient(rgba(0,0,0,0),rgba(0,0,0,.72))" }} />
  <Boite x={14} y={14} w={lt + 44} h={28} r={4} fond="rgba(32,16,29,.77)"><Ic n="eclat" x={17} y={14} t={16} c="#fff" /><Tx x={31} y={14} t={13} g={550} c="#fff" ch={-0.01}>{titre}</Tx></Boite>
  <Boite x={14} y={45} w={ltxt + 20} h={28} r={4} fond="rgba(32,16,29,.77)"><Tx x={10} y={14} t={12.5} c="#fff" ch={-0.005}>{txt}</Tx></Boite>{children}</div>;

/* ---------- La fenêtre ---------- */
type Module = "accueil" | "valider" | "ventes" | "achats" | "stock" | "banque" | "compta" | "documents" | "reglages";
const ROLES: Record<string, [string, string]> = { "Alice Morel": ["Administration", "Administration"], "Paul Girard": ["Direction", "Management"], "Rémi Lambert": ["Ventes", "Sales"] };
/** La fenêtre d'Omega. `ici` : le module ; `onglets` : ceux du module, `actif` : le numéro de l'onglet ; `icone` ou `nom` : ce qui précède le titre ; `droite` remplace les onglets. */
export const Fenetre: React.FC<{ ici: Module; titre: string; sous?: string; onglets?: string[]; actif?: number; icone?: string; nom?: string; droite?: React.ReactNode; qui?: string; badge?: number }> = ({ ici, titre, sous, onglets = [], actif = 0, icone, nom, droite, qui = "Alice Morel", badge = 3 }) => {
  const d = useL(), nav: [Module, string, number][] = [["accueil", d("Accueil", "Home"), 104.4], ["valider", d("À valider", "To approve"), 136.2], ["ventes", d("Ventes", "Sales"), 236.4], ["achats", d("Achats", "Purchases"), 268.1], ["stock", d("Stock", "Stock"), 299.9], ["banque", d("Banque", "Bank"), 331.6], ["compta", d("Comptabilité", "Accounting"), 363.4], ["documents", d("Documents", "Documents"), 395.1], ["reglages", d("Réglages", "Settings"), 450]];
  const gx = GAU, hy = HAU, m = nav.find((n) => n[0] === ici)!, ang = 11, tb = hy + 22, rx = FW - 12, wa = d("Demander à l'IA", "Ask AI"), la = d("Partager", "Share");
  const onX: number[] = []; { let x = X1 + 8; for (let i = onglets.length - 1; i >= 0; i--) { onX[i] = x; x -= larg(onglets[i], 12, i === actif ? 550 : 400) + 18; } }
  return <>
    <Boite x={gx - 5} y={hy - 5} w={LARG + 10} h={HAUT + 10} r={ang + 5} fond="linear-gradient(160deg,rgba(255,255,255,.62),rgba(255,255,255,.24) 55%,rgba(255,255,255,.42))" style={{ boxShadow: "inset 0 0 0 1px rgba(255,255,255,.5), 0 0 0 1px rgba(32,35,34,.05), 0 24px 60px -18px rgba(40,24,48,.32)" }} />
    <Boite x={gx} y={hy} w={LARG} h={HAUT} r={ang} style={{ boxShadow: "0 0 0 1px rgba(32,35,34,.05), 0 1px 3px rgba(32,35,34,.06)" }} />
    {/* le menu */}
    <Boite x={gx} y={hy} w={216} h={HAUT} fond="#fafafa" r={0} style={{ borderRadius: `${ang}px 0 0 ${ang}px`, boxShadow: `inset -1px 0 0 ${BORD}` }} />
    {["#ff5f57", "#febc2e", "#28c840"].map((c, i) => <Boite key={c} x={gx + 14 + i * 20} y={tb - 6} w={12} h={12} r={6} fond={c} style={{ boxShadow: "inset 0 0 0 .5px rgba(0,0,0,.18)" }} />)}
    <Ic n="volet" x={gx + 145} y={tb} c="#737373" /><Ic n="gauche" x={gx + 174} y={tb} t={15} c="#404040" /><Ic n="droite" x={gx + 195} y={tb} t={15} c="#d4d4d4" /><Filet x={gx} y={hy + 44} w={LARG} c={BORD} />
    <Boite x={gx + 16} y={hy + 60} w={22} h={22} r={6} fond="linear-gradient(135deg,#2d00f7,#f4001d 55%,#f28900)"><Tx x={11} y={11} t={11} g={700} c="#fff" a="c">L</Tx></Boite><Tx x={gx + 46} y={hy + 71} t={13} g={600} ch={-0.01} c="#171717">Holding Laurent</Tx><Ic n="tri" x={gx + 192} y={hy + 71} t={14} c="#a3a3a3" />
    <Carte x={gx + 10} y={hy + 94} w={195} h={33} r={7} /><Ic n="loupe" x={gx + 26} y={hy + 110.5} t={14} c="#8f8f8f" /><Tx x={gx + 40} y={hy + 110.5} t={12} ch={0} c="#a3a3a3">{d("Rechercher", "Search")}</Tx><Carte x={gx + 167.5} y={hy + 101} w={28.5} h={19} r={4} fond="#fafafa" /><Tx x={gx + 181.7} y={hy + 110.5} t={10} ch={0} a="c" c="#737373">⌘K</Tx>
    <Boite x={gx + 10} y={m[2] - 15.4} w={195} h={30.8} r={6} style={{ boxShadow: "0 0 0 1px #e9e9e9, 0 1px 2px rgba(0,0,0,.05)" }} />
    {nav.map(([k, n, y]) => { const on = k === ici; return <React.Fragment key={k}><Ic n={k} x={gx + 26} y={y} /><Tx x={gx + 43} y={y} t={12.5} ch={0} g={on ? 550 : 400} c={on ? "#171717" : SEC}>{n}</Tx></React.Fragment>; })}
    <Boite x={gx + 179} y={127.7} w={18} h={17} r={9} fond={C.bleu}><Tx x={9} y={8.6} t={10} g={600} a="c" ch={0} c="#fff">{badge}</Tx></Boite><Tx x={gx + 197} y={236.4} t={11} g={550} a="d" ch={0} c="#a3a3a3">42</Tx>
    <Ic n="eclat" x={gx + 26} y={168} /><Tx x={gx + 43} y={168} t={12.5} g={550} ch={0} c="transparent" style={{ background: "linear-gradient(90deg,#2d00f7,#f4001d 60%,#f06a00)", WebkitBackgroundClip: "text", backgroundClip: "text" }}>{d("Demander à Omega", "Ask Omega")}</Tx>
    <Tx x={gx + 18} y={207} t={10.5} g={550} ch={0.02} c="#a3a3a3">{d("Gestion", "Management")}</Tx>
    <Filet x={gx + 10} y={479} w={195} c={BORD} /><Pastille nom={qui} x={gx + 29} y={504} t={26} /><Tx x={gx + 50} y={496} t={12} g={550} ch={0} c="#171717">{qui}</Tx><Tx x={gx + 50} y={512} t={10.5} ch={0} c="#a3a3a3">{d(...ROLES[qui])}</Tx>
    {/* la barre du haut */}
    {(() => { const f = [m[1], ...(onglets[actif] ? [onglets[actif]] : [])]; let x = MENU + 16; return f.map((s, i) => { const x0 = x, l = larg(s, 12, i === f.length - 1 ? 550 : 400); x += l + 24; return <React.Fragment key={s}><Tx x={x0} y={tb} t={12} ch={0} g={i === f.length - 1 ? 550 : 400} c={i === f.length - 1 ? "#171717" : TXT}>{s}</Tx>{i < f.length - 1 ? <Ic n="droite" x={x0 + l + 12} y={tb} t={12} c="#a3a3a3" /> : null}</React.Fragment>; }); })()}
    <CadreIA x={rx - larg(wa, 12) - 38} y={tb - 14.5} w={larg(wa, 12) + 38} h={29} r={6}><Ic n="demander" x={16.5} y={14.5} t={17} c="#404040" /><Tx x={30} y={14.5} t={12} ch={0} c="#404040">{wa}</Tx></CadreIA>
    {(() => { const x = rx - larg(wa, 12) - 53, f = "#737373"; return <><Boite x={x} y={tb - 9} w={1} h={18} r={0} fond={BORD} /><Ic n="points" x={x - 23} y={tb} t={18} c={f} /><Ic n="aide" x={x - 51} y={tb} t={18} c={f} /><Ic n="bulles" x={x - 79} y={tb} t={18} c={f} /><Boite x={x - 103} y={tb - 9} w={1} h={18} r={0} fond={BORD} />
      <Tx x={x - 118} y={tb} t={12} ch={0} a="d" c={f}>{la}</Tx><Ic n="partager" x={x - 131 - larg(la, 12)} y={tb} t={17} c={f} />
      {(() => { const p = x - 152 - larg(la, 12); return <><Boite x={p - 24} y={tb - 12} w={24} h={24} r={12} fond="#f1f1f1" style={{ boxShadow: "inset 0 0 0 2px #d4d4d4" }}><Tx x={12} y={12} t={9} a="c" ch={0} c={f}>+1</Tx></Boite>{([["Rémi Lambert", "#ef4444"], ["Maya Martin", "#16a34a"], ["Paul Girard", "#3b82f6"]] as const).map(([n, c], i) => <Pastille key={n} nom={n} x={p - 31 - i * 19} y={tb} t={19} anneau={`0 0 0 .8px #fff, 0 0 0 2.6px ${c}`} />)}</>; })()}</>; })()}
    {/* le bandeau de titre */}
    {nom ? <Pastille nom={nom} x={MENU + 34} y={29} t={34} anneau={`0 0 0 2px #fff, 0 0 0 3px ${BORD}`} /> : <Tuile n={icone ?? "odoc"} x={MENU + 34} y={29} t={34} />}
    <Tx x={MENU + 62} y={20.5} t={15} g={600} ch={-0.02} c={TXT}>{titre}</Tx><Tx x={MENU + 62} y={40.5} t={11.5} ch={0} c={C.gris}>{sous ?? d("Maison Laurent SAS · Données d'exemple", "Maison Laurent SAS · Sample data")}</Tx>
    {droite ?? onglets.map((o, i) => <React.Fragment key={o}><Tx x={onX[i]} y={29} t={12} a="d" ch={0} g={i === actif ? 550 : 400} c={i === actif ? "#171717" : "#737373"}>{o}</Tx>{i === actif ? <Boite x={onX[i] - larg(o, 12, 550)} y={60.5} w={larg(o, 12, 550)} h={1.5} r={0} fond="#171717" /> : null}</React.Fragment>)}
    <Filet x={MENU} y={62} w={FW - MENU} c={BORD} /></>;
};
export const larg = (s: string, t: number, g = 400) => mesure(s, t, g, 0);

/* ---------- Le tableau ---------- */
/** Une colonne : [x du texte, titre, pictogramme, "d" si calée à droite, x du filet qui la précède]. */
export type Col = [number, string, (string | null)?, ("g" | "d")?, number?];
/** Une cellule : [x, contenu, alignement, couleur, graisse]. */
export type Cel = [number, React.ReactNode, ("g" | "d")?, string?, number?];
export const TH = 35;
/** Le tableau d'Omega : filet gris, titres à pictogrammes, colonnes séparées. `n` lignes de `h`. La ligne i est centrée sur ligne(y, h, i). */
export const ligne = (y: number, h: number, i: number) => y + TH + h * (i + 0.5);
export const Tableau: React.FC<{ y?: number; n: number; h: number; c: Col[]; x?: number; w?: number; o?: number; bas?: number }> = ({ y = 78, n, h, c, x = K0, w = KW, o = 1, bas = 0 }) => <div style={{ opacity: o }}>
  <Carte x={x} y={y} w={w} h={TH + n * h + bas} />{c.map(([cx, t, ic, a, f], i) => <React.Fragment key={i}>{f !== undefined || (i && a !== "d") ? <Boite x={(f ?? cx - 13) - 0.5} y={y + 1} w={1} h={TH + n * h - 1} r={0} fond={BORD} /> : null}{ic ? <Ic n={ic} x={a === "d" ? cx - larg(t, 12.5, 500) - 13 : cx + 7} y={y + TH / 2} t={14} c="#737373" /> : null}<Tx x={a === "d" ? cx : cx + (ic ? 20 : 0)} y={y + TH / 2} t={12.5} g={500} a={a} ch={-0.005} c="#737373">{t}</Tx></React.Fragment>)}<Filet x={x} y={y + TH} w={w} c={BORD} /></div>;
/** Un rang : ses cellules et son filet dessous. */
export const Rang: React.FC<{ y: number; h?: number; c: Cel[]; t?: number; x?: number; w?: number; filet?: string; o?: number }> = ({ y, h = 38, c, t = 13, x = K0, w = KW, filet = LIGNE, o = 1 }) => <div style={{ opacity: o, fontVariantNumeric: "tabular-nums" }}>
  {c.map(([cx, txt, a, k = TXT, g], i) => <Tx key={i} x={cx} y={y} t={t} a={a} c={k} g={g} ch={-0.008}>{txt}</Tx>)}{filet ? <Filet x={x + 1} y={y + h / 2} w={w - 2} c={filet} /> : null}</div>;
/** Un pilier du graphique : deux faces et un dessus, le pied s'efface. `q` : choisi. */
export const Pilier: React.FC<{ x: number; base: number; w: number; h: number; q: number }> = ({ x, base, w, h, q }) => { const e = w * 0.17, g = melange("#e6e6e6", "#f99a5b", q), dr = melange("#f1f1f1", "#fcb98b", q), ht = melange("#ececec", "#fdd3b4", q), id = React.useId();
  return <svg width={w} height={h + e} style={{ position: "absolute", left: x - w / 2, top: base - h - e, overflow: "visible" }}><defs>{[["g", g], ["d", dr]].map(([k, c]) => <linearGradient key={k} id={id + k} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={c} /><stop offset=".68" stopColor={c} stopOpacity=".88" /><stop offset="1" stopColor={c} stopOpacity=".06" /></linearGradient>)}</defs>
    <path d={`M0 ${e} L${w / 2} ${2 * e} V${h + e} H0Z`} fill={`url(#${id}g)`} /><path d={`M${w} ${e} L${w / 2} ${2 * e} V${h + e} H${w}Z`} fill={`url(#${id}d)`} /><path d={`M0 ${e} L${w / 2} 0 L${w} ${e} L${w / 2} ${2 * e}Z`} fill={ht} /></svg>; };
export { A, borne, E, mix, pr };
