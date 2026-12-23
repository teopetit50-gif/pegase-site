import React from "react";
import { Img, staticFile } from "remotion";
import { Mic, Table2 } from "lucide-react";
import { BOITES, Vue as Photo } from "../../kit/omega";
import { Curseur, Rond } from "../extrait/base";
import { borne, C, melange, MONO, net, TITRE, va } from "../recit/feuille";
import { FENETRE, LISTE, ligneY, menu, Place, Voix, voix } from "../recit/pieces";
import { useT } from "../recit/feuille";
import { court, F, file, mosaique, part, pose } from "./passages";

/** Les ventes d'hier. Les mêmes quatre nombres au début, recopiés à la main, et à la fin, déjà là. */
export const VENTES: [string, string][] = [["Papeterie", "412"], ["Emballage", "268"], ["Mobilier", "57"], ["Entretien", "130"]];

/* ── Le message vocal ── */
export const Vocal: React.FC<{ x: number; y: number }> = ({ x, y }) => {
  const t = useT(), dit = Math.min(t, F.croyez - 12), q = (dit + 6) / 1.58, parti = t >= F.heure - 6;
  return <div style={{ position: "absolute", left: x, top: y, width: 520, height: 64, background: "#fff", boxShadow: `inset 0 0 0 1px ${C.filet}` }}>
    <span style={{ position: "absolute", left: 0, top: 0, width: 64, height: 64, background: parti ? C.peche : C.orange, display: "grid", placeItems: "center" }}><Mic size={25} strokeWidth={2} color={parti ? C.encre : "#fff"} /></span>
    <Voix x={86} y={32} n={52} q={q} h={36} pas={6.7} />
    <span style={{ position: "absolute", right: 20, top: 20, fontFamily: MONO, fontSize: 19, lineHeight: "24px", color: C.gris }}>0:0{Math.floor(dit / 30) + 1}</span>
  </div>;
};

/* ── Recopier : deux tableurs, un nombre à la fois ── */
const L = 500, TETE = 36, H = 52, NOM = 300;
const COPIES = [4, 25, 46, 66], VOL = 7;
export const FINI = COPIES[3] + VOL;
const Feuille: React.FC<{ x: number; titre: string; valeurs: number }> = ({ x, titre, valeurs }) => <div style={{ position: "absolute", left: x, top: 0, width: L, height: 40 + TETE + 4 * H }}>
  <span style={{ position: "absolute", left: 2, top: 0, fontSize: 21, lineHeight: "30px", letterSpacing: "-.02em", fontWeight: 520, color: C.encre }}>{titre}</span>
  <div style={{ position: "absolute", left: 0, top: 40, width: L, height: TETE, background: "#f5f3f1", fontFamily: MONO, fontSize: 15, lineHeight: `${TETE}px`, color: C.gris, textAlign: "center" }}><span style={{ position: "absolute", left: 0, width: NOM }}>A</span><span style={{ position: "absolute", left: NOM, width: L - NOM }}>B</span></div>
  {VENTES.map(([n, v], k) => <div key={n} style={{ position: "absolute", left: 0, top: 40 + TETE + k * H, width: L, height: H, fontSize: 24, lineHeight: `${H - 1}px`, letterSpacing: "-.025em", color: C.encre }}><span style={{ position: "absolute", left: 18 }}>{n}</span>{k < valeurs && <span style={{ position: "absolute", right: 20, fontVariantNumeric: "tabular-nums" }}>{v}</span>}</div>)}
  <svg width={L} height={TETE + 4 * H} style={{ position: "absolute", left: 0, top: 40, overflow: "visible" }}><path d={`M0 0H${L}V${TETE + 4 * H}H0Z M${NOM} 0V${TETE + 4 * H} ${VENTES.map((_, k) => `M0 ${TETE + k * H}H${L}`).join(" ")}`} fill="none" stroke="#dcd7d2" strokeWidth={1.2} /></svg>
</div>;
export const Recopie: React.FC<{ x: number; y: number }> = ({ x, y }) => {
  const t = useT(), D = 620, cy = (k: number) => 40 + TETE + k * H; let sx = NOM, sy = cy(0), n = 0, tient = false;
  COPIES.forEach((c, k) => { if (k && t >= COPIES[k - 1] + VOL + 3) { const r = va(t, COPIES[k - 1] + VOL + 3, Math.min(7, c - COPIES[k - 1] - VOL - 4)); sx = NOM + D * (1 - r); sy = cy(k - 1) + H * r; } if (t >= c) { const q = va(t, c, VOL); sx = NOM + D * q; sy = cy(k); tient = q < 1; if (q >= 1) n = k + 1; } });
  const k = Math.min(3, COPIES.filter((c) => t >= c).length - 1);
  return <div style={{ position: "absolute", left: x, top: y }}><Feuille x={0} titre="Les ventes d’hier" valeurs={4} /><Feuille x={D} titre="Le tableau de la réunion" valeurs={n} />
    <div style={{ position: "absolute", left: 0, top: 0, width: L - NOM, height: H, transform: `translate(${sx}px,${sy}px)`, background: tient ? C.peche : "transparent", boxShadow: `inset 0 0 0 2.4px ${C.orange}`, fontSize: 24, lineHeight: `${H - 1}px`, letterSpacing: "-.025em", color: C.encre, textAlign: "right" }}>{tient && k >= 0 && <span style={{ paddingRight: 20, fontVariantNumeric: "tabular-nums" }}>{VENTES[k][1]}</span>}</div>
  </div>;
};

/* ── Les mots dits deviennent les briques du logiciel ── */
/** Le début et la largeur de chaque morceau dans la plaque (mesurés), et sa place au-dessus de la phrase. */
const MORCEAUX: [string, number, number, number][] = [["Chaque matin", 136.5, 249, 80], ["avant la réunion", 400.5, 281, 357], ["les ventes", 877, 180, 666]];
/** Ils voyagent ensuite avec la caméra et entrent dans la voix qu'Omega écoute. `reste` : le dernier plan, où ils sont à leur place. */
export const Briques: React.FC<{ reste?: boolean }> = ({ reste }) => { const t = useT(); return <>{MORCEAUX.map(([m, x, l, X], k) => { const de = F.croyez + 24 + k * 6, vol = F.ecrivez + 4 + k * 5; if (t < de) return null; const o = va(t, de, 5), q = file(t, vol, 16), w = reste ? 0 : file(t, F.heure - 5 + k * 0.8, 17), part = 1 - borne((w - 0.86) / 0.1); if (part <= 0) return null; return <div key={m} style={{ position: "absolute", left: 0, top: 0, width: l + 14, height: 62, transformOrigin: "0 50%", opacity: Math.min(part, 0.999), transform: `translate(${x - 7 + (X - x + 7) * q + (190 + k * 150 - X) * w}px,${-685.7 + 133.7 * q + 653 * w}px) scale(${1 - 0.5 * w})`, background: melange(C.orange, C.peche, (t - vol - 9) / 6), clipPath: `inset(0 ${(1 - o) * 100}% 0 0)`, fontSize: 42, ...TITRE, color: t < vol + 11 ? "#fff" : C.encre, padding: "7.5px 7px" }}>{m}</div>; })}</>; };
/** Le dernier plan : le carré refait tout le chemin, de la plainte au logiciel. */
export const Revient: React.FC<{ P: [number, number][]; de: number; duree: number }> = ({ P, de, duree }) => { const t = useT(); if (t < de || t > de + duree) return null; const [x, y] = court(P, va(t, de, duree)); return <i style={{ position: "absolute", left: x - 32, top: y - 32, width: 64, height: 64, background: C.orange }} />; };

/* ── Le carré orange quitte le message, court le long du trait et devient Omega ── */
export const CHEMIN: [number, number][] = [[112, -748], [40, -748], [40, 132], [132, 132]];
export const Coureur: React.FC = () => {
  const t = useT(), de = F.heure - 6; if (t < de) return null; const q = file(t, de, 23), [x, y] = court(CHEMIN, q), r = 32 - 3 * q, b = va(t, de + 11, 7);
  return <div style={{ position: "absolute", left: x - r, top: y - r, width: 2 * r, height: 2 * r, borderRadius: `${b * 50}%`, background: C.orange }}><Rond r={29} signe="#fff" fond="transparent" style={{ position: "absolute", left: r - 29, top: r - 29, opacity: borne((b - 0.4) / 0.5) }} /></div>;
};
/** Ce qu'Omega entend pendant l'heure : chaque mot sort de la voix, puis rejoint sa ligne du récapitulatif. [mot, place, largeur, ligne] */
const ENTENDUS: [string, number, number, number][] = [["les devis", 80, 110, 1], ["les achats", 230, 129, 2], ["les livraisons", 399, 162, 5], ["les ventes", 601, 129, 9], ["le stock", 770, 101, 10], ["les courriers", 911, 154, 14]];
const Mot: React.FC<{ m: string; l: number; style: React.CSSProperties; fort: number }> = ({ m, l, style, fort }) => <div style={{ position: "absolute", left: 0, top: 0, width: l + 28, height: 50, transformOrigin: "0 0", fontSize: 30, ...TITRE, lineHeight: "48px", textAlign: "center", background: melange(C.peche, C.orange, fort), color: fort > 0.6 ? "#fff" : C.encre, ...style }}>{m}</div>;
export const Entendus: React.FC<{ y: number; fini?: boolean }> = ({ y, fini }) => { const t = useT(); return <>{ENTENDUS.map(([m, x, l, n], k) => { const de = F.heure + 19 + k * 5, e = fini ? 0 : pose(t, de, 1.2); return fini || t >= de ? <Mot key={m} m={m} l={l} fort={n === 9 || fini ? (n === 9 ? 1 : 0) : 1 - (t - de - 4) / 7} style={{ transform: `translate(${x}px,${y - 64 * e}px)`, clipPath: `inset(${Math.max(0, 64 * e - 24)}px 0 0 0)` }} /> : null; })}</>; };
/** Une heure : la bande se déroule derrière le rond, puis se remplit. */
export const Ecoute: React.FC<{ x: number; y: number; finie?: boolean }> = ({ x, y, finie }) => {
  const t = useT(), o = finie ? 1 : 1 - pose(t, F.heure + 4, 1.2), q = finie ? 1 : va(t, F.heure + 14, 36), sec = Math.round(3600 * q), deux = (v: number) => String(v).padStart(2, "0"); if (t < F.heure + 4) return null;
  return <div style={{ position: "absolute", left: x, top: y, width: 1120, height: 104, background: "#fff", clipPath: `inset(0 ${(1 - o) * 1016}px 0 0)` }}>
    <i style={{ position: "absolute", left: 0, top: 0, height: 104, width: 104 + 1016 * o, boxShadow: `inset 0 0 0 1px ${C.filet}` }} />
    <Voix x={106} y={52} n={116} q={117 * q} h={62} pas={7.1} />
    <span style={{ position: "absolute", right: 26, top: 34, fontFamily: MONO, fontSize: 28, lineHeight: "36px", color: C.encre }}>{Math.floor(sec / 3600)}:{deux(Math.floor(sec / 60) % 60)}:{deux(sec % 60)}</span>
  </div>;
};
/** La voix devient la liste : chaque barre quitte l'onde, se couche et prend sa place dans une des quatorze lignes. `x`, `y` : où était la bande. */
export const Devient: React.FC<{ x: number; y: number }> = ({ x, y }) => {
  const t = useT(), de = F.ecrit; if (t < de || t > de + 41) return null; const g = 1 - pose(t, de + 2, 1.05), m = (a: number, b: number, k: number) => a + (b - a) * k, r = m(29, 13, g);
  return <><svg width={10} height={10} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}><rect x={m(x, LISTE.x, g) + 0.5} y={m(y, LISTE.y, g) + 0.5} width={m(1120, LISTE.l, g) - 1} height={m(104, LISTE.h, g) - 1} fill={melange("#ffffff", C.clair, Math.min((t - de) / 2, (de + 26 - t) / 9))} stroke={C.filet} strokeWidth={1.2} />
    {Array.from({ length: 116 }, (_, k) => { const l = (k * 5) % 14, j = Math.floor(k / 14), w = (SUJETS[l].length * 9.6) / 8.4, q = 1 - pose(t, de + 1 + l * 0.7 + j * 0.5, 1.1), h = Math.max(3, voix(k) * 62), o = 1 - borne((t - de - 17 - l * 1.1 - j * 0.4) / 2), L = m(3.55, w - 2.5, q), H = m(h, 7, q); return o > 0 && <rect key={k} x={m(x + 106 + k * 7.1 + 1.8, LISTE.x + 69 + j * w + w / 2, q) - L / 2} y={m(y + 52, ligneY(l + 1) + 19.5, q) - H / 2} width={L} height={H} rx={Math.min(L, H) / 2} fill={melange(C.encre, l === 8 ? C.orange : "#d5cfca", q)} opacity={o} />; })}</svg>
    <span style={{ position: "absolute", right: "auto", left: x + 1120 - 26 - 118, top: y + 34, fontFamily: MONO, fontSize: 28, lineHeight: "36px", color: C.encre, opacity: 1 - borne((t - de) / 3) }}>1:00:00</span>
    <div style={{ position: "absolute", left: 0, top: 0, transform: `translate(${m(x + 52, LISTE.x + 35, g)}px,${m(y + 52, LISTE.y + 31, g)}px) scale(${r / 29})`, transformOrigin: "0 0" }}><Rond r={29} signe="#fff" fond={C.orange} style={{ position: "absolute", left: -29, top: -29 }} /></div>
    {ENTENDUS.map(([n, X, l, k], j) => { const q = 1 - pose(t, de + 1 + j * 0.9, 1.1), o = 1 - borne((q - 0.86) / 0.12); return o > 0 && <Mot key={n} m={n} l={l} fort={k === 9 ? 1 : 0} style={{ transform: `translate(${m(x - 80 + X, LISTE.x + 58, q)}px,${m(y + 128, ligneY(k) + 3, q)}px) scale(${m(1, 0.68, q)})`, opacity: o }} />; })}</>;
};

/* ── Le récapitulatif ── */
export const SUJETS = ["Modèle de devis", "Validation des achats", "Frais bancaires", "Balance client", "Réception des livraisons", "Commandes en ligne", "Factures entre sociétés", "Numéros de facture", "Tableau du matin", "Alerte de stock", "Droits par service", "Codes des articles", "Inventaire", "Modèles de courrier"];
const REGLES = [1, 2, 3, 4, 5, 6, 7, 8, 10, 11, 12, 13, 14];
export const HEURE = F.huit + 27, BATI = F.pas + 18;
const etiq: React.CSSProperties = { position: "absolute", right: 16, top: 7, height: 26, padding: "0 10px", fontSize: 15.5, lineHeight: "25px", fontWeight: 540, letterSpacing: "-.02em" };
/** 10 h devient 7 h 30 : l'ancienne heure sort par le haut, la bonne monte à sa place. */
const Heures: React.FC = () => { const t = useT(), s = part(t, HEURE, 5), e = pose(t, HEURE + 3, 1.5), b = va(t, F.faux + 20, 9); return <span style={{ position: "absolute", left: 238, top: 0, height: LISTE.pas, color: C.gris }}>prêt à <span style={{ position: "relative", display: "inline-block", clipPath: "inset(.32em -4px .3em)", width: 90, height: LISTE.pas, verticalAlign: "top" }}><span style={{ position: "absolute", left: 0, transform: `translateY(${-s * 1.5}em)`, opacity: s < 1 ? 1 : 0 }}>10 h<i style={{ position: "absolute", left: -1, top: 19, width: 45, height: 2.2, background: C.orange, transformOrigin: "0 50%", transform: `scaleX(${b})` }} /></span><span style={{ position: "absolute", left: 0, fontWeight: 600, transform: `translateY(${e * 1.5}em)`, opacity: t >= HEURE + 3 ? 1 : 0, color: melange("#e2560f", C.encre, (t - F.existe) / 10) }}>7 h 30</span></span></span>; };
/** Une ligne, avec tout ce qui lui arrive. */
const Ligne: React.FC<{ n: number }> = ({ n }) => {
  const t = useT(), lu = n === 9, r = REGLES.indexOf(n), dr = F.existe + 13 + r * 1.7, ici = n === 9 ? net(t, F.pas + 2) : 0;
  return <div style={{ position: "absolute", left: 0, top: 0, width: LISTE.l - 2.4, height: LISTE.pas, background: melange("#ffffff", C.clair, ici), fontSize: 20.5, lineHeight: `${LISTE.pas - 1}px`, letterSpacing: "-.025em", fontWeight: 480, whiteSpace: "nowrap" }}>
    <span style={{ position: "absolute", left: 22, width: 26, textAlign: "right", fontFamily: MONO, fontSize: 16.5, fontWeight: 500, letterSpacing: 0, color: lu ? C.orange : C.pale }}>{n}</span>
    <span style={{ position: "absolute", left: 68, color: lu ? C.encre : C.pale }}>{SUJETS[n - 1]}</span>
    {n === 9 && <Heures />}
    {r >= 0 && t >= dr && <span style={{ ...etiq, background: "#f3f1ef", color: "#8d8782", transform: `scale(${1 + 0.35 * pose(t, dr, 2)})`, opacity: Math.min(0.999, (t - dr) / 1.5) }}>Se règle</span>}
    {n === 9 && t >= BATI && <span style={{ ...etiq, background: C.orange, color: "#fff", transform: `scale(${1 + 0.6 * pose(t, BATI, 1.7)})`, opacity: Math.min(0.999, (t - BATI) / 1.5) }}>Se construit</span>}
  </div>;
};
/** Le repère orange : il descend jusqu'à la ligne 9, repart du haut avec chaque réglage, puis revient à la 9. */
const repere = (t: number, de: number) => 1 + 8 * va(t, de + 36, 22) - 8 * va(t, F.existe + 5, 8) + 13 * borne((t - F.existe - 14) / 21) - 5 * va(t, F.pas - 3, 10);
/** `ouvre` : 0, la liste ; 1, la ligne 9 seule, les autres écartées. `nette` : la liste du dernier plan, sans arrivée. */
export const Liste: React.FC<{ de: number; x: number; y: number; ouvre?: number; nette?: boolean }> = ({ de, x, y, ouvre = 0, nette }) => {
  const t = useT(); if (t < de + 14) return null; const o = borne(1 - ouvre * 1.6);
  return <div style={{ position: "absolute", left: x, top: y, width: LISTE.l, height: LISTE.h, background: ouvre > 0 || (!nette && t < de + 41) ? undefined : "#fff" }}>
    {(nette || t >= de + 41) && <div style={{ position: "absolute", inset: 0, boxShadow: `inset 0 0 0 1.2px ${C.filet}`, opacity: o }} />}
    <div style={{ position: "absolute", left: 0, top: 0, width: LISTE.l, opacity: o, transform: `translateY(${-ouvre * 330}px)` }}>{(nette || t >= de + 41) && <Rond r={13} signe="#fff" fond={C.orange} style={{ position: "absolute", left: 22, top: 18 }} />}<span style={{ position: "absolute", left: 58, top: 0, clipPath: nette ? undefined : `inset(0 ${(1 - va(t, de + 14, 10)) * 100}% 0 0)`, fontSize: 23, lineHeight: `${LISTE.tete - 2}px`, fontWeight: 560, letterSpacing: "-.035em", color: C.encre, whiteSpace: "nowrap" }}>Votre récapitulatif</span><span style={{ position: "absolute", right: 22, top: 1, fontSize: 17.5, lineHeight: `${LISTE.tete - 2}px`, letterSpacing: "-.02em", color: C.gris, whiteSpace: "nowrap", opacity: nette ? 1 : Math.min(0.999, borne((t - de - 22) / 4)) }}>14 sujets</span>
      <i style={{ position: "absolute", left: 0, top: LISTE.tete - 7, width: LISTE.l, height: 1.2, background: C.filet }} /></div>
    {SUJETS.map((_, k) => { const n = k + 1, d = de + 17 + k * 1.1, e = nette ? 1 : va(t, d, 8), vu = nette || t >= d, loin = n === 9 ? 0 : (n < 9 ? -1 : 1) * ouvre * (210 + Math.abs(n - 9) * 26); return vu && (n === 9 || o > 0) && <div key={k} style={{ position: "absolute", left: 1.2, top: LISTE.tete + k * LISTE.pas, width: LISTE.l - 2.4, height: LISTE.pas, transform: `translateY(${loin}px)`, clipPath: e < 1 ? `inset(0 ${(1 - e) * 100}% 0 0)` : undefined, opacity: n === 9 ? 1 : o }}><Ligne n={n} />{n === 9 && ouvre > 0 && <><i style={{ position: "absolute", left: 0, top: -0.5, width: "100%", height: 1, background: C.filet, opacity: ouvre }} /><i style={{ position: "absolute", left: 0, bottom: 0, width: "100%", height: 1, background: C.filet, opacity: ouvre }} /></>}</div>; })}
    {(nette || t >= de + 34) && <i style={{ position: "absolute", left: 0, top: LISTE.tete, width: 5, height: LISTE.pas - 1, background: C.orange, transformOrigin: "0 50%", transform: `translateY(${((nette ? 9 : repere(t, de)) - 1) * LISTE.pas}px) scaleY(${nette ? 1 : va(t, de + 34, 5)})` }} />}
  </div>;
};

/* ── La vraie fenêtre de l'accueil : le carré orange la construit ── */
const LG = BOITES["recit-ligne"], BF = BOITES["groupe-tous"];
export const MENU_A = F.menu + 19;
const STATUTS = F.fenetre + 30;
export const Fenetre: React.FC<{ p: Place; q?: number; cadre?: number }> = ({ p, q, cadre = 1 }) => {
  const t = useT(), k = BF.l / 994, o = q ?? (t < MENU_A ? 0 : 1);
  return <div style={{ position: "absolute", left: p.x, top: p.y, width: BF.l, height: BF.h, transformOrigin: "0 0", transform: `scale(${p.s})` }}>
    <Img src={staticFile("decor/ombre-994x650.png")} style={{ position: "absolute", left: -120 * k, top: -120 * k, width: 1234 * k, height: 890 * k }} />
    <div style={{ position: "absolute", inset: 0, borderRadius: 11, background: "#fff", boxShadow: "0 0 0 1.1px rgba(20,18,16,.1)" }}>{q === undefined && t < STATUTS + 30 ? <><Photo nom="regle-groupe" />{[1, 2, 3, 4, 5, 6, 7].map((k) => t >= STATUTS + k * 3 && ["regle-v", "regle-s"].map((n) => { const f = BOITES[n + k], e = pose(t, STATUTS + k * 3, 1.6); return <Img key={n} src={staticFile(`ecrans/${n + k}.webp`)} style={{ position: "absolute", left: f.x, top: f.y, width: f.l, height: f.h, transform: `translateX(${e * 26}px)`, opacity: borne((t - STATUTS - k * 3) / 3) }} />; }))}</> : <Photo nom="groupe-tous" />}<Photo nom="recit-tableau" o={o} style={{ clipPath: `inset(455px ${BF.l - 192}px 219px 1px)` }} /><Photo nom="recit-tableau" o={o} style={{ clipPath: `inset(495px ${BF.l - 192}px 86px 1px)`, transform: "translateY(-8px)" }} />
      <i style={{ position: "absolute", left: LG.x - 2, top: LG.y - 1, width: LG.l + 4, height: LG.h + 2, borderRadius: 8, boxShadow: `inset 0 0 0 1.8px ${C.orange}`, opacity: o * cadre }} /></div></div>;
};
const M = menu(FENETRE), Y9 = ligneY(9) + 20;
export const COURSE: [number, number][] = [[2008, Y9], [2154, Y9], [2154, M.y], [FENETRE.x, M.y]];
const PART = F.fenetre - 2, ARRIVE = PART + 13;
/** Le carré part de « Se construit », suit le trait, s'ouvre en fenêtre, puis se défait en carrés. */
export const Construit: React.FC = () => {
  const t = useT(); if (t < PART) return null; const w = BF.l * FENETRE.s, h = BF.h * FENETRE.s, q = va(t, PART, 13), g = 1 - pose(t, ARRIVE, 2.2), [x, y] = court(COURSE, q), m = mosaique(t, ARRIVE + 9, 11, 18, 12, w, h);
  if (t < ARRIVE) return <i style={{ position: "absolute", left: x - 17, top: y - 17, width: 34, height: 34, background: C.orange }} />;
  const haut = (M.y - FENETRE.y - 17) * (1 - g), bas = (h - (M.y - FENETRE.y) - 17) * (1 - g), droite = (w - 34) * (1 - g);
  return <>{t >= ARRIVE + 9 && <Fenetre p={FENETRE} />}{t < ARRIVE + 24 && <div style={{ position: "absolute", left: FENETRE.x, top: FENETRE.y, width: w, height: h, clipPath: `inset(${haut}px ${droite}px ${bas}px 0 round ${10 * g}px)` }}><svg width={w} height={h} style={{ position: "absolute", left: 0, top: 0 }}>{m.reste && <path d={m.reste} fill={C.orange} />}{m.neufs && <path d={m.neufs} fill="#f9ab82" />}</svg></div>}</>;
};

/** La main arrive sur « Tableau du matin » et clique. À l'écran. Elle est posée hors champ dès le voyage : si elle naissait pendant l'arrêt, le navigateur redessinerait tout le texte d'un quart de pixel. */
export const Main: React.FC<{ d: { x: number; y: number; l: number; h: number } }> = ({ d }) => { const t = useT(), de = F.menu + 19, q = va(t, de, 20), c = va(t, F.sept - 5, 2.5) - va(t, F.sept - 2.5, 2.5); return t < F.menu + 4 || t > F.sept + 2 ? null : <Curseur x={(t < de ? -900 : 0) + d.x + d.l * 0.62 + 420 * (1 - q)} y={d.y + d.h * 0.6 + 230 * (1 - q)} k={0.85 * (1 - 0.14 * c)} />; };

/* ── Le tableau du matin : la ligne du menu s'ouvre, puis trois matins de suite ── */
const JOURS: [string, string[]][] = [["Mardi", VENTES.map((v) => v[1])], ["Mercredi", ["398", "281", "64", "122"]], ["Jeudi", ["437", "259", "71", "148"]]];
const DEBUTS = [F.sept + 9, F.rien + 10, F.rien + 34];
/** Une case qui change toute seule : l'ancien sort par le bas, le nouveau tombe à sa place. */
const Tombe: React.FC<{ v: string[]; k: number; h: number }> = ({ v, k, h }) => { const t = useT(); return <>{v.map((x, j) => { const a = DEBUTS[j] + k * 2.2, z = (DEBUTS[j + 1] ?? 1e9) + k * 2.2 - 3; if (t < a || t > z + 5) return null; return <span key={j} style={{ position: "absolute", left: 0, top: 0, transform: `translateY(${-pose(t, a, 1.2) * h + part(t, z, 5) * h}px)`, color: melange(C.orange, C.encre, (t - a - 6) / 8) }}>{x}</span>; })}</>; };
export const CARTE = { x: 80, y: 300, l: 1120, h: 290 };
/** `d` : le cadre de la ligne du menu, à l'écran. */
export const Matin: React.FC<{ d: { x: number; y: number; l: number; h: number } }> = ({ d }) => {
  const t = useT(), de = F.sept; if (t < de) return null; const g = 1 - pose(t, de, 2), b = 1 - pose(t, de - 1.5, 1.9), m = (a: number, z: number, k: number) => a + (z - a) * k, X = m(d.x, CARTE.x, g), Y = m(d.y, CARTE.y, g), W = m(d.l, CARTE.l, g), H = m(d.h, CARTE.h, g), pose1 = borne((t - de - 5) / 3), col = CARTE.l / 4;
  return <><div style={{ position: "absolute", left: 0, top: 0, width: 1280, height: 720, background: "#fff", clipPath: `inset(${m(d.y, -2, b)}px ${m(1280 - d.x - d.l, -2, b)}px ${m(720 - d.y - d.h, -2, b)}px ${m(d.x, -2, b)}px)` }} />
    <svg width={1280} height={720} style={{ position: "absolute", left: 0, top: 0 }}><rect x={X} y={Y} width={W} height={H} rx={m(13, 0, g)} fill="#fff" stroke={melange(C.orange, C.filet, (t - de - 9) / 6)} strokeWidth={m(3.2, 1.3, g)} /></svg>
    <div style={{ position: "absolute", left: CARTE.x, top: CARTE.y, width: CARTE.l, height: CARTE.h, opacity: pose1 }}>
      <span style={{ position: "absolute", left: 0, top: 0, width: 92, height: 92, background: C.orange, display: "grid", placeItems: "center" }}><Table2 size={40} strokeWidth={1.8} color="#fff" /></span>
      <span style={{ position: "absolute", left: 120, top: 27, fontSize: 33, ...TITRE, fontWeight: 560 }}>Tableau du matin</span><div style={{ position: "absolute", right: 30, top: 22, width: 220, height: 48, fontSize: 26, ...TITRE, letterSpacing: "-.02em", lineHeight: "48px", clipPath: "inset(0)" }}>{JOURS.map(([j], n) => { const a = n ? DEBUTS[n] - 2 : 0, z = (DEBUTS[n + 1] ?? 1e9) - 4; return t < a || t > z + 5 ? null : <span key={j} style={{ position: "absolute", right: 0, top: 0, color: C.gris, transform: `translateY(${(n ? pose(t, a, 1.4) : 0) * 48 - part(t, z, 5) * 48}px)` }}>{j}, 7 h 30</span>; })}</div>
      <i style={{ position: "absolute", left: 0, top: 92, width: CARTE.l, height: 1.3, background: C.filet }} />
      {VENTES.map(([n], k) => <div key={n} style={{ position: "absolute", left: k * col, top: 93, width: col, height: 197, clipPath: "inset(0)" }}>{k > 0 && <i style={{ position: "absolute", left: 0, top: 0, width: 1.3, height: 197, background: C.filet }} />}<span style={{ position: "absolute", left: 30, top: 30, fontSize: 26, ...TITRE, letterSpacing: "-.025em", color: C.gris }}>{n}</span><div style={{ position: "absolute", left: 28, top: 72, width: col - 40, height: 110, paddingTop: 10, clipPath: "inset(0)", fontSize: 82, ...TITRE, lineHeight: "100px", fontVariantNumeric: "tabular-nums" }}><Tombe v={JOURS.map((j) => j[1][k])} k={k} h={112} /></div></div>)}
    </div></>;
};
