import React from "react";
import { Img, staticFile } from "remotion";
import { Mic, Table2 } from "lucide-react";
import { Ombre } from "../../kit/ombre";
import { Curseur, Rond } from "../extrait/base";
import { borne, C, Coins, melange, MONO, net, TITRE, useT, va } from "../recit/feuille";
import { Voix, voix } from "../recit/pieces";
import { court, F, file, mosaique, part, pose } from "../journee/passages";
import { SUJETS, VENTES } from "../journee/pieces";
import { BAS, BRIQUES, cadreLigne, CARTE, ECRANS, ENTIERE, FENETRE, FERMEE, HA, HEURE, LA, LC, LISTE, ligneY, MOTS, OREILLE, Place, PLAQUE, RECAP, SOUS, TABLEURS, VOCAL, X } from "./place";

const m = (a: number, b: number, k: number) => a + (b - a) * k;

/* ── Les phrases ── */
/** La `Phrase` du film large, pour deux lignes : les deux lignes repartent ensemble, pour que l'ancienne phrase soit partie quand la nouvelle monte. */
export const Phrase: React.FC<{ x: number; y: number; t: number; texte: string; de: number; a?: number; pas?: number; garde?: number; reste?: number }> = ({ x, y, t: c, texte, de, a = 1e9, pas = 2.2, garde = 0, reste = 0 }) => {
  const t = useT(); if (t < de - 0.01 || t > a + 14) return null; let n = -1;
  return <div style={{ position: "absolute", left: x, top: y, fontSize: c, ...TITRE }}>{texte.split("\n").map((l, k) => <div key={k} style={{ clipPath: "inset(.05em -.2em -.1em)" }}>{l.split(" ").map((mot, j) => { n++;
    const la = n < garde, d = de + (n - garde) * pas, e = la ? 0 : pose(t, d), s = n < reste ? 0 : part(t, a + (k ? j : j - reste) * 1.1), vu = la || t >= d;
    return <span key={j}>{j ? " " : ""}<span style={{ display: "inline-block", transform: `translateY(${e * 1.3 - s * 1.3}em)`, opacity: vu && s < 1 ? 1 : 0, color: la ? C.encre : melange(C.orange, C.encre, (t - d - 5) / 7) }}>{mot}</span></span>; })}</div>)}</div>;
};

/** La plaque pêche du film large ; sa largeur emplit déjà l'écran, alors elle claque en tombant plutôt qu'en rétrécissant. `elan` : ce qu'elle a de trop en arrivant. */
export const Claque: React.FC<{ x: number; y: number; t: number; texte: string; de: number; a: number; elan: number }> = ({ x, y, t: c, texte, de, a, elan }) => {
  const t = useT(); if (t < de || t >= a) return null; const e = pose(t, de, 1.6), s = va(t, a - 5, 5);
  return <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,${-1.6 * c * e}px) scale(${1 + elan * e})`, padding: `${c * 0.5}px ${c * 0.62}px ${c * 0.54}px`, clipPath: s > 0 ? `inset(0 0 ${s * 100}% 0)` : undefined, background: melange(C.orange, C.peche, (t - de) / 7), fontSize: c, ...TITRE }}>{texte}<Coins m={5} l={5.6} o={borne((t - de - 7) / 3)} /></div>;
};

/* ── Le message vocal ── */
export const Vocal: React.FC = () => {
  const t = useT(), dit = Math.min(t, F.croyez - 12), q = (dit + 6) / 1.58, parti = t >= F.heure - 6, h = VOCAL.h;
  return <div style={{ position: "absolute", left: VOCAL.x, top: VOCAL.y, width: PLAQUE.l, height: h, background: "#fff", boxShadow: `inset 0 0 0 1px ${C.filet}` }}>
    <span style={{ position: "absolute", left: 0, top: 0, width: h, height: h, background: parti ? C.peche : C.orange, display: "grid", placeItems: "center" }}><Mic size={26} strokeWidth={2} color={parti ? C.encre : "#fff"} /></span>
    <Voix x={84} y={h / 2} n={53} q={q} h={36} pas={8} />
    <span style={{ position: "absolute", right: 18, top: 14, fontFamily: MONO, fontSize: 30, lineHeight: "32px", color: C.gris }}>0:0{Math.floor(dit / 30) + 1}</span>
  </div>;
};
/** La phrase dite, sur trois lignes, comme on la dit : le mot en cours est surligné, les mots dits passent au noir. */
const DIT = ["«\u00a0Chaque matin,", "avant la réunion,", "je recopie les ventes.\u00a0»"], PAS = [8, 15, 25, 32, 36, 47, 52, 64, 69], FINDIT = 86;
/** `eteint` : de 0 à 1, la plaque pâlit quand ses trois morceaux la quittent. Elle reste pleine : rien du fond ne passe derrière ses mots. */
export const Plainte: React.FC<{ eteint: number }> = ({ eteint: z }) => {
  const t = useT() + 8, { c, px, py } = PLAQUE; let n = -1;
  return <div style={{ position: "absolute", left: PLAQUE.x, top: PLAQUE.y, width: PLAQUE.l, height: PLAQUE.h, background: melange(C.peche, "#fbefe8", z), fontSize: c, ...TITRE }}><div style={{ position: "absolute", left: px, top: py }}>{DIT.map((l, k) => <div key={k}>{l.split(" ").map((x, j) => { n++; const dit = t >= PAS[n], o = dit && t < (PAS[n + 1] ?? FINDIT) ? 1 : 0; return <span key={j}>{j ? " " : ""}<span style={{ position: "relative" }}>{o > 0 && <i style={{ position: "absolute", inset: "-.02em -.11em -.08em", background: C.orange }} />}<span style={{ position: "relative", color: o ? "#fff" : dit ? melange(C.encre, "#b3a59d", z) : "#e3ae93" }}>{x}</span></span></span>; })}</div>)}</div><Coins o={1 - 0.7 * z} /></div>;
};

/* ── Recopier : deux tableurs, l'un sous l'autre, un nombre à la fois ── */
const TITRE_H = 34, TETE = 30, H = 43, NOM = 390, FIN_B = LC - 40;
const COPIES = [4, 25, 46, 66], VOL = 7;
const Feuille: React.FC<{ y: number; titre: string; valeurs: number }> = ({ y, titre, valeurs }) => <div style={{ position: "absolute", left: 0, top: y, width: LC, height: TABLEURS.h }}>
  <span style={{ position: "absolute", left: 2, top: 0, fontSize: 22, lineHeight: "28px", letterSpacing: "-.02em", fontWeight: 520, color: C.encre }}>{titre}</span>
  <div style={{ position: "absolute", left: 0, top: TITRE_H, width: LC, height: TETE, background: "#f5f3f1", fontFamily: MONO, fontSize: 16, lineHeight: `${TETE}px`, color: C.gris, textAlign: "center" }}><span style={{ position: "absolute", left: 0, width: NOM }}>A</span><span style={{ position: "absolute", left: NOM, width: LC - NOM }}>B</span></div>
  {VENTES.map(([n, v], k) => <div key={n} style={{ position: "absolute", left: 0, top: TITRE_H + TETE + k * H, width: LC, height: H, fontSize: 25, lineHeight: `${H - 1}px`, letterSpacing: "-.025em", color: C.encre }}><span style={{ position: "absolute", left: 20 }}>{n}</span>{k < valeurs && <span style={{ position: "absolute", right: LC - FIN_B, fontVariantNumeric: "tabular-nums" }}>{v}</span>}</div>)}
  <svg width={LC} height={TETE + 4 * H} style={{ position: "absolute", left: 0, top: TITRE_H, overflow: "visible" }}><path d={`M0 0H${LC}V${TETE + 4 * H}H0Z M${NOM} 0V${TETE + 4 * H} ${VENTES.map((_, k) => `M0 ${TETE + k * H}H${LC}`).join(" ")}`} fill="none" stroke="#dcd7d2" strokeWidth={1.2} /></svg>
</div>;
export const Recopie: React.FC = () => {
  const t = useT(), D = TABLEURS.pas, cy = (k: number) => TITRE_H + TETE + k * H; let sy = cy(0), n = 0, tient = false, v = "";
  COPIES.forEach((c, k) => { if (k && t >= COPIES[k - 1] + VOL + 4) sy = cy(k); if (t >= c) { const q = va(t, c, VOL); sy = cy(k) + D * q; tient = q < 1; v = VENTES[k][1]; if (q >= 1) n = k + 1; } });
  const boite = <div style={{ position: "absolute", left: 0, top: 0, width: LC - NOM, height: H, transform: `translate(${NOM}px,${sy}px)`, background: tient ? C.peche : "transparent", boxShadow: `inset 0 0 0 2.6px ${C.orange}`, fontSize: 25, lineHeight: `${H - 1}px`, letterSpacing: "-.025em", color: C.encre }}>{tient && <span style={{ position: "absolute", right: LC - FIN_B, fontVariantNumeric: "tabular-nums" }}>{v}</span>}</div>;
  return <div style={{ position: "absolute", left: X, top: TABLEURS.y }}>{[0, D].map((y) => <i key={y} style={{ position: "absolute", left: 0, top: y + TITRE_H, width: LC, height: TETE + 4 * H, background: "#fff" }} />)}<Feuille y={0} titre="Les ventes d’hier" valeurs={4} /><Feuille y={D} titre="Le tableau de la réunion" valeurs={n} />{boite}</div>;
};

/* ── Les mots dits deviennent les briques du logiciel ── */
/** Le début et la largeur de chaque morceau dans la plaque, et sa ligne. Ils descendent s'empiler sous la plainte. */
const MORCEAUX: [string, number, number][] = [["Chaque matin", 125.5, 344], ["avant la réunion", 84, 388], ["les ventes", 333, 249]];
const DEBUT = (k: number) => PLAQUE.y + PLAQUE.py + k * PLAQUE.ligne - 2;
/** La phrase laisse sa place aux briques : elle descend d'un trait, pendant que ses mots changent. */
export const descend = (t: number) => (BAS - SOUS) * file(t, F.ecrivez - 4, 15);
export const Briques: React.FC<{ reste?: boolean }> = ({ reste }) => { const t = useT(), c = PLAQUE.c; return <>{MORCEAUX.map(([mot, x, l], k) => { const de = F.croyez + 24 + k * 6, vol = F.ecrivez + 4 + (2 - k) * 5; if (t < de) return null; const o = va(t, de, 5), q = file(t, vol, 16), w = reste ? 0 : file(t, F.heure - 5 + (2 - k) * 0.7, 17), fin = 1 - borne((w - 0.48) / 0.2); if (fin <= 0) return null;
  const y = m(DEBUT(k), BRIQUES.y + k * BRIQUES.pas, q); return <div key={mot} style={{ position: "absolute", left: 0, top: 0, width: l + 23, height: BRIQUES.h, transformOrigin: "0 50%", opacity: Math.min(fin, 0.999), transform: `translate(${m(m(x - 10, X, q), 130 + 70 * k, w)}px,${m(y, OREILLE.y + OREILLE.tete - 6 + k * 62, w)}px) scale(${1 - 0.36 * w})`, background: melange(C.orange, C.peche, (t - vol - 9) / 6), clipPath: `inset(0 ${(1 - o) * 100}% 0 0)`, fontSize: c, ...TITRE, color: t < vol + 11 ? "#fff" : C.encre, padding: "2px 10px" }}>{mot}</div>; })}</>; };
/** Le dernier plan : le carré refait tout le chemin, de la plainte au logiciel. */
export const Revient: React.FC<{ P: [number, number][]; de: number; duree: number }> = ({ P, de, duree }) => { const t = useT(); if (t < de || t > de + duree) return null; const [x, y] = court(P, va(t, de, duree)); return <i style={{ position: "absolute", left: x - 22, top: y - 22, width: 44, height: 44, background: C.orange }} />; };

/* ── Le carré orange quitte le message, court le long du trait et devient Omega ── */
const OX = OREILLE.x + 54, OY = OREILLE.y + 54, VY = VOCAL.y + VOCAL.h / 2;
export const BORDG = 26, CHEMIN: [number, number][] = [[VOCAL.x + VOCAL.h / 2, VY], [BORDG, VY], [BORDG, OY], [OX, OY]];
export const Coureur: React.FC = () => {
  const t = useT(), de = F.heure - 6; if (t < de) return null; const q = file(t, de, 23), [x, y] = court(CHEMIN, q), long = borne((x - 40) / 30), r = m(14, m(30, 32, q), long), b = va(t, de + 11, 7);
  return <div style={{ position: "absolute", left: x - r, top: y - r, width: 2 * r, height: 2 * r, borderRadius: `${b * 50}%`, background: C.orange }}><Rond r={32} signe="#fff" fond="transparent" style={{ position: "absolute", left: r - 32, top: r - 32, opacity: borne((b - 0.4) / 0.5) * long }} /></div>;
};
/** Ce qu'Omega entend pendant l'heure : six mots, deux par rang, qui sortent de la voix. [mot, ligne de la liste] */
const ENTENDUS: [string, number][] = [["les devis", 1], ["les achats", 2], ["les livraisons", 5], ["les ventes", 9], ["le stock", 10], ["les courriers", 14]];
const coin = (k: number): [number, number] => [MOTS.x + (k % 2) * MOTS.dx, MOTS.y + Math.floor(k / 2) * MOTS.dy];
const Mot: React.FC<{ m: string; style: React.CSSProperties; fort: number }> = ({ m: mot, style, fort }) => <div style={{ position: "absolute", left: 0, top: 0, width: MOTS.l, height: MOTS.h, transformOrigin: "0 0", fontSize: 38, ...TITRE, lineHeight: `${MOTS.h - 3}px`, paddingLeft: 24, boxSizing: "border-box", background: melange(C.peche, C.orange, fort), color: fort > 0.6 ? "#fff" : C.encre, ...style }}>{mot}</div>;
export const Entendus: React.FC = () => { const t = useT(); return <>{ENTENDUS.map(([mot, n], k) => { const de = F.heure + 19 + k * 5, e = pose(t, de, 1.2), [x, y] = coin(k); return t >= de ? <Mot key={mot} m={mot} fort={n === 9 ? 1 : 1 - (t - de - 4) / 7} style={{ transform: `translate(${x}px,${y - 72 * e}px)`, clipPath: `inset(${Math.max(0, 72 * e - 12)}px 0 0 0)` }} /> : null; })}</>; };
/** La barre `k` de l'heure : deux rangs, l'un sous l'autre, dans la bande. */
const barre = (k: number): [number, number] => [OREILLE.x0 + (k % OREILLE.n) * OREILLE.pas, OREILLE.tete + OREILLE.rang * (Math.floor(k / OREILLE.n) + 0.5)];
/** Une heure : la carte s'ouvre à partir du rond, puis ses deux rangs se remplissent, comme on lit. */
export const Ecoute: React.FC<{ finie?: boolean }> = ({ finie }) => {
  const t = useT(), { l, h, tete, n, pas, hb } = OREILLE, o = finie ? 0 : pose(t, F.heure + 4, 1.2), q = finie ? 1 : va(t, F.heure + 14, 36), sec = Math.round(3600 * q), deux = (v: number) => String(v).padStart(2, "0"); if (t < F.heure + 4) return null; const L = m(l, tete, o), K = m(h, tete, o);
  return <div style={{ position: "absolute", left: OREILLE.x, top: OREILLE.y, width: l, height: h, clipPath: o > 0 ? `inset(0 ${l - L}px ${h - K}px 0)` : undefined, background: "#fff" }}>
    <i style={{ position: "absolute", left: 0, top: 0, width: L, height: K, boxShadow: `inset 0 0 0 1px ${C.filet}` }} />
    {Array.from({ length: 2 * n }, (_, k) => { const b = Math.max(4, voix(k) * hb), [x, y] = barre(k); return <i key={k} style={{ position: "absolute", left: x, top: y - b / 2, width: pas * 0.5, height: b, borderRadius: pas, background: melange("#dcd6d1", C.encre, (2 * n + 1) * q - k) }} />; })}
    <span style={{ position: "absolute", left: 110, top: 29, fontFamily: MONO, fontSize: 44, lineHeight: "50px", letterSpacing: "-.02em", color: C.encre }}>{Math.floor(sec / 3600)}:{deux(Math.floor(sec / 60) % 60)}:{deux(sec % 60)}</span>
    {finie && <Rond r={32} signe="#fff" fond={C.orange} style={{ position: "absolute", left: 22, top: 22 }} />}
  </div>;
};
/** La voix devient la liste : chaque barre quitte l'onde, se couche et prend sa place dans une des quatorze lignes. Les mots s'effacent sur place, sauf « les ventes », qui rejoint la ligne 9. */
export const Devient: React.FC = () => {
  const t = useT(), de = F.ecrit; if (t < de || t > de + 41) return null; const g = 1 - pose(t, de + 2, 1.05), r = m(32, 14, g), dx = RECAP.x - HEURE.x, dy = RECAP.y - HEURE.y, x = OREILLE.x + dx, y = OREILLE.y + dy, N = 2 * OREILLE.n;
  return <><svg width={10} height={10} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}><rect x={m(x, LISTE.x, g) + 0.5} y={m(y, LISTE.y, g) + 0.5} width={LC - 1} height={m(OREILLE.h, LISTE.h, g) - 1} fill={melange("#ffffff", C.clair, Math.min((t - de) / 2, (de + 26 - t) / 9))} stroke={C.filet} strokeWidth={1.2} />
    {Array.from({ length: N }, (_, k) => { const l = (k * 5) % 14, j = Math.floor(k / 14), w = (SUJETS[l].length * 11) / (N / 14), q = 1 - pose(t, de + 1 + k * 0.085, 1.1), h = Math.max(4, voix(k) * OREILLE.hb), o = 1 - borne((t - de - 17 - l * 1.1 - j * 0.4) / 2), L = m(OREILLE.pas * 0.5, w - 3, q), K = m(h, 8, q), [bx, by] = barre(k); return o > 0 && <rect key={k} x={m(x + bx + OREILLE.pas * 0.25, LISTE.x + 67 + j * w + w / 2, q) - L / 2} y={m(y + by, ligneY(l + 1) + LISTE.pas / 2, q) - K / 2} width={L} height={K} rx={Math.min(L, K) / 2} fill={melange(C.encre, l === 8 ? C.orange : "#d5cfca", q)} opacity={o} />; })}</svg>
    <span style={{ position: "absolute", left: x + 110, top: y + 29, fontFamily: MONO, fontSize: 44, lineHeight: "50px", letterSpacing: "-.02em", color: C.encre, opacity: 1 - borne((t - de) / 3) }}>1:00:00</span>
    <div style={{ position: "absolute", left: 0, top: 0, transform: `translate(${m(x + 54, LISTE.x + 36, g)}px,${m(y + 54, LISTE.y + 29, g)}px) scale(${r / 32})`, transformOrigin: "0 0" }}><Rond r={32} signe="#fff" fond={C.orange} style={{ position: "absolute", left: -32, top: -32 }} /></div>
    {ENTENDUS.map(([n, k], j) => { const va9 = k === 9, q = va9 ? 1 - pose(t, de + 3, 1.1) : 0, o = va9 ? 1 - borne((q - 0.88) / 0.1) : 1 - borne((t - de) / 4), [cx, cy] = coin(j); return o > 0 && <Mot key={n} m={n} fort={va9 ? 1 : 0} style={{ transform: `translate(${m(cx + dx, LISTE.x + 52, q)}px,${m(cy + dy, ligneY(9) + 2, q)}px) scale(${m(1, 0.58, q)})`, opacity: Math.min(0.999, o) }} />; })}</>;
};

/* ── Le récapitulatif ── */
const REGLES = [1, 2, 3, 4, 5, 6, 7, 8, 10, 11, 12, 13, 14], CORPS = 23, NOMX = 66, HEUREX = 250;
const QUAND = F.huit + 27, BATI = F.pas + 18;
const etiq: React.CSSProperties = { position: "absolute", right: 36, top: 7, height: 30, padding: "0 12px", fontSize: 18, lineHeight: "29px", fontWeight: 540, letterSpacing: "-.02em" };
/** 10 h devient 7 h 30 : l'ancienne heure sort par le haut, la bonne monte à sa place. `ferme` : la ligne est seule, l'heure passe sous le nom et double de taille. */
const Heures: React.FC<{ ferme: number }> = ({ ferme }) => { const t = useT(), s = part(t, QUAND, 5), e = pose(t, QUAND + 3, 1.5), b = va(t, F.faux + 20, 9), bas = borne(ferme * 2.2), cote = borne(ferme * 2.2 - 1.2); return <span style={{ position: "absolute", left: 0, top: 0, transformOrigin: "0 0", transform: `translate(${m(HEUREX, NOMX, cote)}px,${m(0, 38, bas)}px) scale(${m(1, 1.56, cote)})`, height: LISTE.pas, color: C.gris }}>prêt à <span style={{ position: "relative", display: "inline-block", clipPath: "inset(.3em -4px .28em)", width: 100, height: LISTE.pas, verticalAlign: "top" }}><span style={{ position: "absolute", left: 0, transform: `translateY(${-s * 1.5}em)`, opacity: s < 1 ? 1 : 0 }}>10 h<i style={{ position: "absolute", left: -1, top: 22, width: 43, height: 2.4, background: C.orange, transformOrigin: "0 50%", transform: `scaleX(${b})` }} /></span><span style={{ position: "absolute", left: 0, fontWeight: 600, transform: `translateY(${e * 1.5}em)`, opacity: t >= QUAND + 3 ? 1 : 0, color: melange("#e2560f", C.encre, (t - F.existe) / 10) }}>7 h 30</span></span></span>; };
/** Une ligne, avec tout ce qui lui arrive. */
const Ligne: React.FC<{ n: number; ferme: number }> = ({ n, ferme }) => {
  const t = useT(), lu = n === 9, r = REGLES.indexOf(n), dr = F.existe + 13 + r * 1.7, fond = lu ? net(t, F.pas + 2) * (1 - ferme) : 0;
  return <div style={{ position: "absolute", left: 0, top: 0, width: LISTE.l - 2.4, height: LISTE.pas, background: fond > 0 ? melange("#ffffff", C.clair, fond) : undefined, fontSize: CORPS, lineHeight: `${LISTE.pas - 1}px`, letterSpacing: "-.025em", fontWeight: 480, whiteSpace: "nowrap" }}>
    <span style={{ position: "absolute", left: 18, width: 28, textAlign: "right", fontFamily: MONO, fontSize: 18, fontWeight: 500, letterSpacing: 0, color: lu ? C.orange : C.pale }}>{n}</span>
    <span style={{ position: "absolute", left: NOMX, color: lu ? C.encre : C.pale }}>{SUJETS[n - 1]}</span>
    {lu && <Heures ferme={ferme} />}
    {r >= 0 && t >= dr && <span style={{ ...etiq, background: "#f3f1ef", color: "#8d8782", transform: `scale(${1 + 0.35 * pose(t, dr, 2)})`, opacity: Math.min(0.999, (t - dr) / 1.5) }}>Se règle</span>}
    {lu && t >= BATI && <span style={{ ...etiq, background: C.orange, color: "#fff", transform: `scale(${1 + 0.6 * pose(t, BATI, 1.7)})`, opacity: Math.min(0.999, (t - BATI) / 1.5) }}>Se construit</span>}
  </div>;
};
/** Le repère orange : il descend jusqu'à la ligne 9, repart du haut avec chaque réglage, puis revient à la 9. */
const repere = (t: number, de: number) => 1 + 8 * va(t, de + 36, 22) - 8 * va(t, F.existe + 5, 8) + 13 * borne((t - F.existe - 14) / 21) - 5 * va(t, F.pas - 3, 10);
/** Le haut du panneau refermé, dans la liste. */
export const P0 = LISTE.tete + 8 * LISTE.pas;
/** `ferme` : 0, la liste ; 1, le panneau s'est refermé sur la ligne 9 (il prend une lumière pêche pendant qu'il change de taille). `nette` : la dernière vue, sans arrivée. */
export const Liste: React.FC<{ de: number; x: number; y: number; ferme?: number; nette?: boolean }> = ({ de, x, y, ferme = 0, nette }) => {
  const t = useT(); if (t < de + 14) return null; const o = borne(1 - ferme * 3), la = nette || t >= de + 41, haut = P0 * ferme, bas = (LISTE.h - P0 - LISTE.pas - FERMEE.plus) * ferme, dr = (LISTE.l - FERMEE.l) * ferme;
  return <div style={{ position: "absolute", left: x, top: y, width: LISTE.l, height: LISTE.h }}>
    {la && <div style={{ position: "absolute", left: 0, right: dr, top: haut, bottom: bas, background: melange("#ffffff", C.clair, ferme * (1 - ferme) * 7), boxShadow: `inset 0 0 0 1.2px ${C.filet}` }} />}
    <div style={{ position: "absolute", inset: 0, clipPath: ferme > 0 ? `inset(${haut}px ${dr}px ${bas}px 0)` : undefined }}>
    <div style={{ position: "absolute", left: 0, top: 0, width: LISTE.l, opacity: o }}>{la && <Rond r={14} signe="#fff" fond={C.orange} style={{ position: "absolute", left: 22, top: 15 }} />}<span style={{ position: "absolute", left: NOMX, top: 0, clipPath: nette ? undefined : `inset(0 ${(1 - va(t, de + 14, 10)) * 100}% 0 0)`, fontSize: 27, lineHeight: `${LISTE.tete - 5}px`, fontWeight: 560, letterSpacing: "-.035em", color: C.encre, whiteSpace: "nowrap" }}>Votre récapitulatif</span><span style={{ position: "absolute", right: 36, top: 1, fontSize: 21, lineHeight: `${LISTE.tete - 5}px`, letterSpacing: "-.02em", color: C.gris, whiteSpace: "nowrap", opacity: nette ? 1 : Math.min(0.999, borne((t - de - 22) / 4)) }}>14 sujets</span>
      <svg width={LISTE.l} height={2} style={{ position: "absolute", left: 0, top: LISTE.tete - 4, overflow: "visible" }}><path d={`M0 .8H${LISTE.l}`} stroke={C.filet} strokeWidth={1.2} /></svg></div>
    {SUJETS.map((_, k) => { const n = k + 1, d = de + 17 + k * 1.1, e = nette ? 1 : va(t, d, 8), vu = nette || t >= d; return vu && (n === 9 || o > 0) && <div key={k} style={{ position: "absolute", left: 1.2, top: LISTE.tete + k * LISTE.pas, width: LISTE.l - 2.4, height: LISTE.pas, clipPath: e < 1 ? `inset(0 ${(1 - e) * 100}% 0 0)` : undefined, opacity: n === 9 ? 1 : o }}><Ligne n={n} ferme={n === 9 ? ferme : 0} /></div>; })}</div>
    {(nette || t >= de + 34) && <i style={{ position: "absolute", left: 0, top: LISTE.tete, width: 5, height: LISTE.pas - 1 + FERMEE.plus * ferme, background: C.orange, transformOrigin: "0 50%", transform: `translateY(${((nette ? 9 : repere(t, de)) - 1) * LISTE.pas}px) scaleY(${nette ? 1 : va(t, de + 34, 5)})` }} />}
  </div>;
};

/* ── La vraie fenêtre de l'accueil, version téléphone : le carré orange la construit ── */
const W = ECRANS["journee-menu"], LG = ECRANS["journee-ligne"], BARRE = 44;
export const MENU_A = F.menu + 19;
const STATUTS = F.fenetre + 30, src = (n: string) => staticFile(`ecrans/journee-v/${n}.webp`);
const Photo: React.FC<{ nom: string; style?: React.CSSProperties }> = ({ nom, style }) => { const b = ECRANS[nom]; return <Img src={src(nom)} style={{ position: "absolute", left: b.x, top: b.y, width: b.l, height: b.h, ...style }} />; };
/** `menu` : 0, les paiements ; 1, le menu a pris leur place (il arrive par la gauche et les pousse vers la droite, sous la barre des trois ronds). `ligne` : « Tableau du matin », de 0 à 1. */
export const Fenetre: React.FC<{ p: Place; menu: number; statuts?: boolean; ligne: number; cadre?: number; h?: number }> = ({ p, menu, statuts, ligne, cadre = 1, h = W.h }) => {
  const t = useT();
  return <div style={{ position: "absolute", left: p.x, top: p.y, width: W.l, height: h, transformOrigin: "0 0", transform: `scale(${p.s})` }}>
    <Ombre l={W.l} h={h} dy={26} flou={52} retrait={24} c="48,38,28" o={0.26} />
    <div style={{ position: "absolute", inset: 0, borderRadius: 11, background: "#fff", boxShadow: "0 0 0 1px rgba(20,18,16,.1)" }}><div style={{ position: "absolute", inset: 0, borderRadius: 11, overflow: "hidden" }}>
      {menu < 1 && <div style={{ position: "absolute", inset: 0, transform: menu > 0 ? `translateX(${menu * W.l}px)` : undefined }}><Photo nom="journee-paiements" style={{ clipPath: `inset(${BARRE}px 0 0 0)` }} />{statuts && [1, 2, 3, 4, 5, 6, 7].map((k) => t >= STATUTS + k * 3 && <Photo key={k} nom={`journee-s${k}`} style={{ transform: `translateX(${pose(t, STATUTS + k * 3, 1.6) * 24}px)`, opacity: borne((t - STATUTS - k * 3) / 3) }} />)}</div>}
      {menu > 0 && <div style={{ position: "absolute", inset: 0, transform: menu < 1 ? `translateX(${(menu - 1) * W.l}px)` : undefined }}><Photo nom="journee-menu" style={{ clipPath: `inset(${BARRE}px 0 0 0)` }} />{ligne > 0 && <Photo nom="journee-ligne" style={{ clipPath: ligne < 1 ? `inset(0 ${(1 - ligne) * 100}% 0 0)` : undefined }} />}
        <i style={{ position: "absolute", left: LG.x - 2, top: LG.y - 1, width: LG.l + 4, height: LG.h + 2, borderRadius: 8, boxShadow: `inset 0 0 0 1.8px ${C.orange}`, opacity: ligne > 0 ? cadre : 0 }} /></div>}
      <Photo nom="journee-paiements" style={{ clipPath: `inset(0 0 ${W.h - BARRE}px 0)` }} />
    </div></div></div>;
};
const LARG = W.l * FENETRE.s, HAUT = W.h * FENETRE.s, Y9 = ligneY(9) + LISTE.pas / 2, CX = FENETRE.x + LARG / 2;
export const SORTIE = LISTE.x + LISTE.l - 36, ENTREE = CX;
/** Le chemin du carré : de « Se construit », à droite, puis tout droit vers le bas, jusqu'au bord de la fenêtre. */
const COURSE: [number, number][] = [[SORTIE + 20, Y9], [CX, Y9], [CX, FENETRE.y + 17]];
/** Le cadre de « Tableau du matin » à l'écran, une fois le menu ouvert. */
export const CADRE = (() => { const b = cadreLigne(FENETRE); return { ...b, x: b.x - ENTIERE.x, y: b.y - ENTIERE.y }; })();
const PART = F.fenetre - 2, ARRIVE = PART + 13;
/** Le carré part de « Se construit », suit le trait, s'ouvre en fenêtre, puis se défait en carrés. */
export const Construit: React.FC = () => {
  const t = useT(); if (t < PART) return null; const q = va(t, PART, 13), nait = va(t, PART, 3), g = 1 - pose(t, ARRIVE, 2.2), [x, y] = court(COURSE, q), c = mosaique(t, ARRIVE + 9, 11, 12, 17, LARG, HAUT);
  if (t < ARRIVE) return <i style={{ position: "absolute", left: x - 17, top: y - 17, width: 34, height: 34, background: C.orange, transform: `scale(${nait})` }} />;
  const cote = (LARG / 2 - 17) * (1 - g), bas = (HAUT - 34) * (1 - g);
  return <>{t >= ARRIVE + 9 && <Fenetre p={FENETRE} statuts menu={file(t, F.menu, 20)} ligne={t < MENU_A ? 0 : 1 - pose(t, MENU_A, 1.6)} />}{t < ARRIVE + 24 && <div style={{ position: "absolute", left: FENETRE.x, top: FENETRE.y, width: LARG, height: HAUT, clipPath: `inset(0 ${cote}px ${bas}px ${cote}px round ${15 * g}px)` }}><svg width={LARG} height={HAUT} style={{ position: "absolute", left: 0, top: 0 }}>{c.reste && <path d={c.reste} fill={C.orange} />}{c.neufs && <path d={c.neufs} fill="#f9ab82" />}</svg></div>}</>;
};

/** La main arrive par le bas, à droite, sur « Tableau du matin », et clique. À l'écran. Posée hors champ dès le voyage, comme dans la version large. */
export const Main: React.FC = () => { const t = useT(), d = CADRE, de = F.menu + 19, q = va(t, de, 20), c = va(t, F.sept - 5, 2.5) - va(t, F.sept - 2.5, 2.5); return t < F.menu + 4 || t > F.sept + 2 ? null : <Curseur x={(t < de ? -1500 : 0) + d.x + d.l * 0.56 + 250 * (1 - q)} y={d.y + d.h * 0.6 + 560 * (1 - q)} k={0.82 * (1 - 0.14 * c)} />; };

/* ── Le tableau du matin : la ligne du menu s'ouvre, puis trois matins de suite ── */
const JOURS: [string, string[]][] = [["Mardi", VENTES.map((v) => v[1])], ["Mercredi", ["398", "281", "64", "122"]], ["Jeudi", ["437", "259", "71", "148"]]];
const DEBUTS = [F.sept + 11, F.rien + 10, F.rien + 34];
/** Une case qui change toute seule : l'ancien sort par le bas, le nouveau tombe à sa place. */
const Tombe: React.FC<{ v: string[]; k: number; h: number }> = ({ v, k, h }) => { const t = useT(); return <>{v.map((x, j) => { const a = DEBUTS[j] + k * 2.2, z = (DEBUTS[j + 1] ?? 1e9) + k * 2.2 - 3; if (t < a || t > z + 5) return null; return <span key={j} style={{ position: "absolute", left: 0, top: 0, transform: `translateY(${-pose(t, a, 1.2) * h + part(t, z, 5) * h}px)`, color: melange(C.orange, C.encre, (t - a - 6) / 8) }}>{x}</span>; })}</>; };
/** La fenêtre pâlit d'abord, le cadre du menu grandit ensuite. Quatre cases, deux par rang. Quand le jour change, la carte prend une lumière pêche, derrière les nombres. */
export const Matin: React.FC = () => {
  const t = useT(), de = F.sept, d = CADRE; if (t < de - 1) return null; const g = 1 - pose(t, de + 1, 3), lueur = Math.max(...DEBUTS.slice(1).map((a) => borne((t - a + 3) / 2) * (1 - borne((t - a - 1) / 13)))), T = CARTE.tete, col = CARTE.l / 2, K = CARTE.case;
  return <><svg width={LA} height={HA} style={{ position: "absolute", left: 0, top: 0 }}><rect x={m(d.x, CARTE.x, g)} y={m(d.y, CARTE.y, g)} width={m(d.l, CARTE.l, g)} height={m(d.h, CARTE.h, g)} rx={m(11, 0, g)} fill={t < de + 3 ? "none" : melange("#ffffff", C.clair, lueur)} stroke={melange(C.orange, C.filet, (t - de - 9) / 6)} strokeWidth={m(2.4, 1, g)} /></svg>
    <div style={{ position: "absolute", left: CARTE.x, top: CARTE.y, width: CARTE.l, height: CARTE.h, opacity: Math.min(0.999, borne((t - de - 6.5) / 2.5)) }}>
      <span style={{ position: "absolute", left: 0, top: 0, width: T, height: T, background: C.orange, display: "grid", placeItems: "center" }}><Table2 size={40} strokeWidth={1.8} color="#fff" /></span>
      <span style={{ position: "absolute", left: T + 24, top: 25, fontSize: 34, ...TITRE, fontWeight: 560 }}>Tableau du matin</span><div style={{ position: "absolute", right: 28, top: 20, width: 190, height: 48, fontSize: 25, ...TITRE, letterSpacing: "-.02em", lineHeight: "48px", clipPath: "inset(0)" }}>{JOURS.map(([j], n) => { const a = n ? DEBUTS[n] - 2 : 0, z = (DEBUTS[n + 1] ?? 1e9) - 4; return t < a || t > z + 5 ? null : <span key={j} style={{ position: "absolute", right: 0, top: 0, color: C.gris, transform: `translateY(${(n ? pose(t, a, 1.4) : 0) * 48 - part(t, z, 5) * 48}px)` }}>{j}, 7 h 30</span>; })}</div>
      <i style={{ position: "absolute", left: 0, top: T, width: CARTE.l, height: 1, background: C.filet }} /><i style={{ position: "absolute", left: 0, top: T + K, width: CARTE.l, height: 1, background: C.filet }} /><i style={{ position: "absolute", left: col, top: T, width: 1, height: 2 * K, background: C.filet }} />
      {VENTES.map(([n], k) => <div key={n} style={{ position: "absolute", left: (k % 2) * col, top: T + 1 + Math.floor(k / 2) * K, width: col, height: K - 1, clipPath: "inset(0)" }}><span style={{ position: "absolute", left: 28, top: 26, fontSize: 28, ...TITRE, letterSpacing: "-.025em", color: C.gris }}>{n}</span><div style={{ position: "absolute", left: 24, top: 66, width: col - 32, height: 128, clipPath: "inset(0)", fontSize: 108, ...TITRE, lineHeight: "126px", fontVariantNumeric: "tabular-nums" }}><Tombe v={JOURS.map((j) => j[1][k])} k={k} h={130} /></div></div>)}
    </div></>;
};
