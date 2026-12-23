import React from "react";
import { Img, staticFile } from "remotion";
import { Carte, Defile, Forme, passe, Pose } from "../../kit/Suite";
import { BOITES } from "../../kit/omega";
import { arrive, borne, O, T } from "../extrait/base";

/* Ce que la carte contient, plan par plan. Chaque dessin est fait à une largeur fixe, puis suit la carte. */
export const COTE = "#fafafa", TEXTE = "#2b2927", DOUX = "#85827d";
const src = (n: string) => staticFile(`ecrans/${n}.webp`);

/* ── La vraie colonne de gauche du tableau de bord, découpée : le nom de l'entreprise (`h` : 36) ou une ligne du menu « Sociétés ».
      Une étiquette et sa ligne du menu sont donc la même image : l'une devient l'autre sans changer de lettre. ── */
const BANDES = { nom: [53.9, 36], l1: [496.25, 30.75], l2: [528, 30.75], l3: [559.75, 30.75] } as const;
export const Bande: React.FC<{ f: Forme; quoi: keyof typeof BANDES; etat: 1 | 2 | 3; l?: number; dx?: number; max?: number; o?: number }> = ({ f, quoi, etat, l = 146, dx = 0, max = 116, o = 1 }) => { const [y, h] = BANDES[quoi], H = Math.min(f.h, max), z = H / h; return (
  <div style={{ position: "absolute", left: 0, top: 0, width: l, height: h, opacity: o, overflow: "hidden", transformOrigin: "0 0", transform: `translate(${f.x + dx * H}px,${f.y + (f.h - H) / 2}px) scale(${z})` }}><Img src={src(`colonne-${etat}`)} style={{ position: "absolute", left: -10, top: 44 - y, width: BOITES["colonne-1"].l, height: 662 }} /></div>); };
/** « 4 personnes », « 3 sociétés » : à droite dans l'étiquette, le nombre défile. */
export const Compte: React.FC<{ f: Forme; t: number; de: number; vers: number; mot: string; o?: number }> = ({ f, t, de, vers, mot, o = 1 }) => (
  <div style={{ position: "absolute", left: 0, top: 0, width: f.l - 56, height: f.h, transform: `translate(${f.x}px,${f.y}px)`, display: "flex", alignItems: "center", justifyContent: "flex-end", gap: 11, fontSize: 36, letterSpacing: "-.03em", color: DOUX, whiteSpace: "nowrap", opacity: o }}><Defile t={t} de={de} depuis={2} vers={vers} duree={20} />{mot}</div>);

/** Un nombre de 1 à 99 qui monte : le chiffre des dizaines n'apparaît qu'à dix. */
const Nombre: React.FC<{ v: number }> = ({ v }) => { const roule = (u: number) => { const e = Math.floor(u + 0.012), r = Math.max(0, u - e); return <span style={{ display: "inline-block", height: "1.2em", overflow: "hidden" }}>{[e % 10, (e + 1) % 10].map((x, k) => <span key={k} style={{ display: "block", height: "1.2em", lineHeight: "1.2em", transform: `translateY(${-r * 1.2}em)` }}>{x}</span>)}</span>; }, d = borne(v - 9); return <span style={{ display: "inline-flex", fontVariantNumeric: "tabular-nums" }}>{d > 0 && <span style={{ opacity: d, height: "1.2em", lineHeight: "1.2em" }}>1</span>}{roule(v)}</span>; };

/** Le bouton passe du gris au noir en trois images. */
const bouton = (p: number) => `rgb(${185 - 154 * p},${182 - 153 * p},${177 - 150 * p})`;

/* ── La petite fenêtre des personnes : un objet, pas un tableau de bord. Pas de menu, pas de colonnes, pas de visages. Largeur 540. ── */
export const RANG = 47, LISTE = 166, HP = LISTE + 4 * RANG + 28;
const EQUIPE: [string, string, string][] = [["AM", "Alice", "Administration"], ["AB", "Adam", "Achats"], ["PG", "Paul", "Livraisons"], ["RL", "Rémi", "Entretien"], ["MM", "Maya", "Comptabilité"], ["IB", "Inès", "Ventes"], ["HD", "Hugo", "Stock"], ["LP", "Léa", "Accueil"], ["NK", "Nora", "Chantiers"], ["KS", "Karim", "Livraisons"], ["JV", "Julie", "Ventes"], ["TC", "Tom", "Achats"]];
export const Avatar: React.FC<{ i: string; vif?: boolean; d?: number }> = ({ i, vif, d = 28 }) => <span style={{ width: d, height: d, borderRadius: d / 2, background: vif ? O : "#efedea", color: vif ? "#fff" : "#6b6863", display: "grid", placeItems: "center", fontSize: d * 0.4, fontWeight: 600, letterSpacing: ".01em", flex: "none" }}>{i}</span>;
const Rang: React.FC<{ k: number; y: number; t: number; de: number; trait?: boolean; l?: number }> = ({ k, y, t, de, trait, l = 460 }) => { const [i, nom, role] = EQUIPE[k], e = arrive(t, de, 10), o = borne((t - de + 0.5) / 3.5); return o <= 0 ? null : <div style={{ position: "absolute", left: 40, top: y, width: l, height: RANG, opacity: o, transform: `translateY(${(1 - e) * 26}px)`, display: "flex", alignItems: "center", gap: 12, fontSize: 17, letterSpacing: "-.012em", whiteSpace: "nowrap", color: TEXTE, fontWeight: 480 }}>{trait && <i style={{ position: "absolute", left: 0, top: 0, width: l, height: 1, background: "#f0eeeb" }} />}<Avatar i={i} vif={k === 4} />{nom}<span style={{ color: DOUX, fontWeight: 400, fontSize: 15.8, marginLeft: -3 }}>{role}</span></div>; };
export const NOM = "Maya Martin";
/** `large` : la largeur utile. À 540, la fenêtre entière ; plus petite, le contenu grossit dans la même carte et se resserre, sans être coupé.
    `de` : l'arrivée du premier prénom ; `nom` : le champ est rempli ; `indice` : « Prénom et nom », effacé avant que l'étiquette de Maya ne s'y pose ; `maya` : l'arrivée de sa ligne. */
export const Ajouter: React.FC<{ f: Forme; t: number; de: number; nom: boolean; indice: number; barre: boolean; pret: number; ajoute: boolean; appui: number; maya: number; large?: number }> = ({ large: L = 540, f, t, de, nom, indice, barre, pret, ajoute, appui, maya }) => <Pose f={f} l={L}>
  <T x={26} y={33} t={17.8} g={550} c={TEXTE} e={-0.015}>Ajouter une personne</T><T x={L - 26} y={33.4} t={15} c={DOUX} a="d" e={-0.01} style={{ opacity: borne((L - 440) / 60) }}>Maison Laurent SAS</T>
  <span style={{ position: "absolute", left: 26, top: 62, width: L - 164, height: 44, borderRadius: 8, background: "#f6f5f3" }}>{!nom && <T x={15} y={22} t={16.8} c="#aeaba6" e={-0.01} style={{ opacity: indice }}>Prénom et nom</T>}
    <span style={{ position: "absolute", left: 15, top: 0, height: 44, display: "flex", alignItems: "center", fontSize: 16.8, fontWeight: 480, letterSpacing: "-.01em", whiteSpace: "pre", color: TEXTE }}>{nom && NOM}{barre && <i style={{ width: 1.6, height: 21, marginLeft: 1.5, background: TEXTE }} />}</span></span>
  <span style={{ position: "absolute", left: L - 126, top: 62, width: 100, height: 44, borderRadius: 22, background: bouton(pret), transform: `scale(${1 - 0.05 * appui})` }}><T x={50} y={22} t={16.2} g={550} c="#fff" a="c" e={-0.01}>{ajoute ? "Ajouté" : "Ajouter"}</T></span>
  <T x={26} y={134} t={15} c={DOUX} e={-0.008}>Son compte est ouvert le jour même.</T>
  <svg width={540} height={600} style={{ position: "absolute", left: 0, top: 0 }}><rect x={26.5} y={LISTE - 0.5} width={L - 53} height={Math.max(20, f.h / (f.l / 540) - LISTE - 27)} rx={9} fill="none" stroke="#e9e7e3" /></svg>
  {[0, 1, 2, 3].map((k) => <Rang key={k} k={k} y={LISTE + k * RANG} t={t} de={de + k * 6} trait={k > 0} l={L - 80} />)}<Rang k={4} y={LISTE + 4 * RANG} t={t} de={maya} trait l={L - 80} />
</Pose>;
/** La même fenêtre, qui ne montre plus que la liste. Une personne de plus toutes les `pas` images ; au-delà de sept, la liste remonte d'un rang. */
export const Toutes: React.FC<{ f: Forme; t: number; de: number; pas: number }> = ({ f, t, de, pas }) => { const q = (k: number) => de + (k - 5) * pas, haut = [7, 8, 9, 10, 11].reduce((s, k) => s + arrive(t, q(k), 7), 0), n = 5 + [5, 6, 7, 8, 9, 10, 11].reduce((s, k) => s + arrive(t, q(k), 7), 0); return <Pose f={f} l={540}>
  <div style={{ position: "absolute", left: 0, top: 82, width: 540, height: 7 * RANG, overflow: "hidden" }}><div style={{ position: "absolute", left: 0, top: 0, transform: `translateY(${-haut * RANG}px)` }}>{EQUIPE.map((_, k) => <Rang key={k} k={k} y={k * RANG} t={t} de={k < 5 ? de - 20 : q(k)} trait={k > 0} />)}</div></div>
  <T x={26} y={42} t={19} g={550} c={TEXTE} e={-0.015}>Maison Laurent SAS</T><div style={{ position: "absolute", right: 28, top: 24, height: 36, display: "flex", alignItems: "center", gap: 7, fontSize: 20, fontWeight: 520, letterSpacing: "-.02em", color: TEXTE }}><Nombre v={n} /> personnes</div>
</Pose>; };

/* ── Un logiciel de plus, c'est une porte de plus : une carte de connexion par société. Largeur 500. ── */
export const Porte: React.FC<{ f: Forme; t: number; quoi: "l1" | "l2"; qui: string; ouvre: number; de: number }> = ({ f, t, quoi, qui, ouvre, de }) => { const n = Math.floor(borne((t - de) / 9) * qui.length), p = Math.floor(borne((t - de - 11) / 9) * 9), pret = t >= de + 21, actif = t < de - 3 || pret ? -1 : t < de + 10 ? 0 : 1, barre = <i style={{ display: "inline-block", width: 2, height: 26, marginLeft: 2, background: TEXTE, verticalAlign: "-5px" }} />, tour = (k: number): React.CSSProperties => ({ boxShadow: actif === k ? "inset 0 0 0 2px #1f1d1b" : undefined }), e = (k: number) => ({ opacity: borne((t - ouvre - k * 3) / 3), transform: `translateY(${(1 - arrive(t, ouvre + k * 3, 9)) * 18}px)` }), champ: React.CSSProperties = { position: "absolute", left: 40, width: 420, height: 58, borderRadius: 11, background: "#f6f5f3" }; return <Pose f={f} l={500}>
  <div style={{ position: "absolute", left: 0, top: 0, width: 500, height: 120, filter: "brightness(1.021)", ...e(0) }}><Bande f={{ x: 22, y: 30, l: 0, h: 66, r: 0 }} quoi={quoi} etat={2} /></div>
  <div style={{ ...champ, top: 158, ...tour(0), ...e(1) }}><T x={0} y={-19} t={17} c={DOUX} e={-0.01}>Identifiant</T><T x={19} y={29} t={21} c={TEXTE} e={-0.015}>{qui.slice(0, n)}{actif === 0 && barre}</T></div>
  <div style={{ ...champ, top: 262, ...tour(1), ...e(2) }}><T x={0} y={-19} t={17} c={DOUX} e={-0.01}>Mot de passe</T>{Array.from({ length: p }, (_, k) => <i key={k} style={{ position: "absolute", left: 20 + k * 17, top: 24, width: 10, height: 10, borderRadius: 5, background: TEXTE }} />)}{actif === 1 && <i style={{ position: "absolute", left: 21 + p * 17, top: 16, width: 2, height: 26, background: TEXTE }} />}</div>
  <div style={{ ...champ, top: 366, height: 62, borderRadius: 31, background: bouton(borne((t - de - 20) / 3)), ...e(3) }}><T x={210} y={31} t={21} g={540} c="#fff" a="c" e={-0.015}>Se connecter</T></div>
</Pose>; };

/* ── La fenêtre de la page d'accueil. Sa colonne de gauche est photographiée à 6 points par pixel (outils/ecrans.cjs, `societes`) : elle reste nette de très près. ── */
const RANGS = [0, 109, 154, 198, 242, 286, 330, 374, 418, 470, 706];
export const Accueil: React.FC<{ f: Forme; t: number; groupe: boolean; colonne: 1 | 2 | 3; de: number; blanc?: number; children?: React.ReactNode }> = ({ f, t, groupe, colonne, de, blanc = 0, children }) => { const nom = groupe ? "societes-3" : "societes-1", image: React.CSSProperties = { position: "absolute", left: 0, top: 0, width: 1080, height: 706 }, plein = t >= de + 10 * 2.6 + 12; return <Pose f={f} l={1080}>
  {plein ? <Img src={src(nom)} style={{ ...image, clipPath: "inset(.7px round 11px)" }} /> : <><Img src={src(nom)} style={{ ...image, clipPath: "inset(.7px 885.6px 660px .7px round 11px 0 0 0)" }} />{RANGS.slice(0, -1).map((y, k) => { const o = borne((t - de - k * 2.6 + 0.6) / 3); return o <= 0 ? null : <Img key={y} src={src(nom)} style={{ ...image, clipPath: `inset(${y || 0.7}px .7px ${Math.max(0.7, 706 - RANGS[k + 1])}px 194px)`, opacity: o, transform: `translateY(${(1 - arrive(t, de + k * 2.6, 9)) * 22}px)` }} />; })}</>}
  {blanc > 0 && <i style={{ position: "absolute", left: 194.4, top: 0.7, width: 884.9, height: 704.6, borderRadius: "0 11px 11px 0", background: "#fff", opacity: blanc }} />}
  <Img src={src(`colonne-${colonne}`)} style={{ position: "absolute", left: 0, top: 44, width: BOITES["colonne-1"].l, height: 662, clipPath: "inset(0 0 .7px .7px round 0 0 0 11px)" }} />
  {children}</Pose>; };
/** Une bande orange passe sur ce qu'il faut voir, à l'intérieur de la fenêtre. */
export const Trait: React.FC<{ x: number; y: number; l: number; h: number; p: number; o?: number; r?: number }> = ({ x, y, l, h, p, o = 1, r = 7 }) => p <= 0 || o <= 0 ? null : <i style={{ position: "absolute", left: x, top: y, width: l, height: h, borderRadius: r, background: `rgba(247,115,50,${0.17 * o})`, transformOrigin: "0 50%", transform: `scaleX(${p})` }} />;

/* ── La facture d'Alpes Distribution : l'aperçu « Votre nom sur chaque document » de l'accueil, une photo par état, fondue en trois images. Largeur 336. ── */
const PLIS = [0, 86, 186, 286, 346, 440.8];
export const Facture: React.FC<{ f: Forme; t: number; de: number; etats: number[] }> = ({ f, t, de, etats }) => { const i: React.CSSProperties = { position: "absolute", left: 0, top: 0, width: 336, height: 440.8 }; return <Pose f={f} l={336}>
  {t >= de + 25 ? <Img src={src("entete-0")} style={i} /> : PLIS.slice(0, -1).map((y, k) => { const o = k ? borne((t - de - k * 3 + 0.6) / 3) : 1; return o <= 0 ? null : <Img key={y} src={src("entete-0")} style={{ ...i, clipPath: `inset(${y}px 0 ${440.8 - PLIS[k + 1]}px 0)`, opacity: o, transform: `translateY(${k ? (1 - arrive(t, de + k * 3, 9)) * 18 : 0}px)` }} />; })}
  {etats.map((d, k) => t < d || t > (etats[k + 1] ?? 1e6) + 4 ? null : <Img key={d} src={src(`entete-${k + 1}`)} style={{ ...i, clipPath: t < de + 25 ? "inset(0 0 354.8px 0)" : undefined, opacity: borne((t - d + 0.5) / 3) }} />)}</Pose>; };

/** Le fil qui descend du nom vers une société. `p` : la part tracée ; un point orange descend sans arrêt. */
export const Descend: React.FC<{ x1: number; y1: number; x2: number; y2: number; p: number; q: number }> = ({ x1, y1, x2, y2, p, q }) => { const m = (y1 + y2) / 2, u = 1 - q, X = u ** 3 * x1 + 3 * u * u * q * x1 + 3 * u * q * q * x2 + q ** 3 * x2, Y = u ** 3 * y1 + 3 * u * u * q * m + 3 * u * q * q * m + q ** 3 * y2; return p <= 0 ? null : <svg width={1280} height={720} style={{ position: "absolute", left: 0, top: 0 }}><path d={`M${x1},${y1} C${x1},${m} ${x2},${m} ${x2},${y2}`} fill="none" stroke="#f3a27a" strokeWidth={2} pathLength={1} strokeDasharray="1 1.2" strokeDashoffset={1 - p} />{q > 0 && q < 1 && p >= 1 && <circle cx={X} cy={Y} r={5.6} fill={O} />}</svg>; };
export { Carte };
/** Une étiquette : elle s'ouvre vide, son texte arrive ensuite ; elle s'efface sur place, sans se replier. `f` : sa forme ouverte, qui peut bouger. */
export const Pastille: React.FC<{ t: number; de: number; a: number; f: Forme; c: number; children: React.ReactNode }> = ({ t, de, a, f, c, children }) => { const e = passe(t, de), o = Math.min(borne(e * 5), 1 - borne((t - a + 5) / 5)); return e <= 0.01 || o <= 0 ? null : <Carte f={{ ...f, x: f.x - (1 - e) * 34, l: f.h + (f.l - f.h) * e }} o={o}>
  <div style={{ position: "absolute", left: 0, top: 0, transform: `translate(${f.x - (1 - e) * 34 + c * 0.9}px,${f.y}px)`, height: f.h, display: "flex", alignItems: "center", gap: c * 0.48, fontSize: c, fontWeight: 500, letterSpacing: "-.028em", color: TEXTE, whiteSpace: "nowrap", opacity: borne((t - de - 6) / 3) }}><i style={{ width: c * 0.42, height: c * 0.42, borderRadius: c, background: O }} />{children}</div></Carte>; };
