import { Check } from "lucide-react";
import React from "react";
import demandez from "../../../public/ecrans/demandez.json";
import details from "../../../public/ecrans/demandez-v/details.json";
import { arrive, borne, GRIS, Rond, T } from "../extrait/base";
import { TITRE } from "../extrait/Extrait";
import { clic, voyage } from "../travail/base";
import { BOITES, cadre, CL, CP, frappe, geo, HA, J, LA, lie, mesure, milieu, Morceau, Mots, MX, NOIR, ORANGE, Photo, places, Q1, Q1R, Q2, Q3, Tape, UNE, va, Vue, X0, YO } from "./base";
import type { Case, Geo, Vue3 } from "./base";
import { CQ, GRANDE, HAUTQ, LT, PASQ, PIED, TRAIT, XQ } from "./avant";

const DEGRADE = "linear-gradient(97deg,#5a12d8 0,#c80f5a 24%,#f21a00 46%,#ee6a10 100%)";
/** L'icône du bouton « Demander à l'IA » de l'accueil. */
const Bulle: React.FC<{ x: number; y: number; c: number; k?: number }> = ({ x, y, c, k = 1 }) => k <= 0 ? null : <svg viewBox="0 0 24 24" fill="none" width={c} height={c} color="#3c3a38" style={{ position: "absolute", left: x - c / 2, top: y - c / 2, transform: `scale(${k})` }} dangerouslySetInnerHTML={{ __html: demandez.icone }} />;

/** Le bas de la barre `g` : l'icône et le nom du bouton de l'accueil. */
const Pied: React.FC<{ o: number; g: Geo; k: number }> = ({ o, g, k }) => { const y = g.y + g.h - PIED; return o <= 0 ? null : <div style={{ opacity: o }}><i style={{ position: "absolute", left: g.x, top: g.y + g.h - TRAIT, width: g.l, height: 1, background: "#efedea" }} /><Bulle x={XQ + 17} y={y} c={36} k={k} /><div style={{ position: "absolute", left: XQ + 46, top: y, transform: "translateY(-50%)", fontSize: 26, fontWeight: 600, letterSpacing: "-.035em", lineHeight: 1.3, whiteSpace: "nowrap", color: "transparent", background: DEGRADE, WebkitBackgroundClip: "text", backgroundClip: "text" }}>Demander à Omega</div></div>; };

/* ── 6 · La même question, à la même place, dans la barre d'Omega ── */
export const Question: React.FC<{ t: number }> = ({ t }) => {
  const R = J.retour, O = J.oui; if (t < R + 6 || t > O + 9) return null; const f = borne((t - O + 4) / 4), o = borne((t - R - 9) / 4) * (1 - f);
  return <><div style={{ position: "absolute", left: 0, top: 0, transform: `translateY(${-40 * f * f}px)`, opacity: 1 - f }}><Tape x={XQ} y={GRANDE.y + HAUTQ} c={CQ} pas={PASQ} lignes={Q1} n={frappe(t, R + 18, 42, LT)} barre={t > R + 14 && t < O} /></div>
    <Pied o={o} g={GRANDE} k={arrive(t, R + 10, 10)} /></>;
};
/* ── 7 et 8 · « Oui. », seul ; puis il monte et devient le premier mot de la phrase ── */
export const REPONSE: Case[] = [[["Oui.", J.calcul + 17, undefined, true], ["La réserve ne bouge pas.", J.reserve + 2, undefined, false, J.reserve - J.loyers + 11]], [["Voici le calcul.", J.calcul + 11], ["", J.loyers + 3, undefined, false, 12]]];
/** Les deux phrases longues, coupées en deux lignes entre deux groupes de mots. */
export const REPONSE_1: Case[] = [[["Les abonnements", J.loyers + 3], ["Les acomptes et les factures", J.salaires + 3, undefined, false, 12]]], REPONSE_2: Case[] = [[["paient les loyers.", J.loyers + 6], ["paient les salaires.", J.salaires + 10, undefined, false, 18]]];
/** « Oui. » tout seul : le milieu de la partie visible. */
export const MOT: Geo = geo(MX - 170, 485, 340, 190, 95);
export const Oui: React.FC<{ t: number; y: number }> = ({ t, y }) => { const O = J.oui + 9, C = J.calcul; if (t < O - 1 || t >= C + 17) return null; const p = va(t, C - 3, 0.95), c = 112, l = mesure("Oui.", c), k = lie(1, CP / c, p); return <div style={{ position: "absolute", left: 0, top: 0, fontSize: c, ...TITRE, color: NOIR, transformOrigin: "0 0", transform: `translate(${lie(MX - l / 2, places(C, REPONSE, CP)[0], p)}px,${lie(MOT.y + MOT.h / 2 - 2, y, p)}px) scale(${k})` }}><div style={{ transform: "translateY(-50%)" }}><Mots texte="Oui." de={O} /></div></div>; };

/* ── 8 à 11 · La trésorerie : le compte, les chemins, puis la réserve de tout près ── */
const BT = BOITES["compte-vide"], fen = (s: number): Geo => geo(MX - (BT.l * s) / 2, YO, BT.l * s, BT.h * s, 11 * s);
export const ST0 = 1.36, ST = CL / BT.l, GT: Geo = fen(ST0), GT2: Geo = fen(ST);
/** Un peu plus petite d'abord ; elle s'approche quand on suit les chemins, et ses étiquettes se posent sur sa légende. */
export const cote = (t: number) => va(t, J.loyers - 3, 0.85), vueT = (t: number): Vue3 => { const s = lie(ST0, ST, cote(t)); return { s, x: MX - (BT.l * s) / 2, y: YO }; };
/** La place d'une étiquette sur la légende : 3 loyers, 4 fournisseurs, 5 salaires. */
export const surLegende = (k: number): [number, number] => { const b = BOITES[`legende-${k}`]; return [GT2.x + (b.x - 9) * ST, YO + (b.y + b.h / 2) * ST]; };
const vers = (s: number, cx: number, cy: number, X: number, Y: number): Vue3 => ({ s, x: X - cx * s, y: Y - cy * s });
/** La réserve : le chiffre grossit dans la carte, qui garde ses bords. */
export const GRES: Geo = geo(X0, milieu(390), CL, 390, 30);
const RB0 = BOITES.reserve, CXR = RB0.x + RB0.l / 2, CYR = RB0.y + RB0.h / 2, VR = vers(4.7, CXR, CYR, MX, GRES.y + 158), VM = vers(2.6, CXR, CYR, 230, GRES.y + 130);
const GR0 = BOITES.graphique;
const ETATS: [string, number][] = [["tous", 0], ["loyers", J.loyers + 2], ["acomptes", J.salaires + 1], ["factures", J.salaires + 20], ["salaires", J.salaires + 35], ["tous", J.salaires + 45]];
/** Les trois étiquettes : leur ligne de légende, leur instant. */
export const COUVERTS: [number, number, string][] = [[3, J.loyers + 24, "Loyers couverts"], [5, J.salaires + 38, "Salaires couverts"], [4, J.salaires + 46, "Fournisseurs couverts"]];
export const Tresorerie: React.FC<{ t: number }> = ({ t }) => {
  const C = J.calcul, r = J.reserve, B = J.barre2; if (t < C || t > B + 16) return null;
  const z = va(t, r - 3, 0.95), f = va(t, B - 3, 0.9), v = f > 0 ? voyage(f, VR, VM) : voyage(z, vueT(t), VR), n = Math.floor((t - C - 12) / 1.9), trace = va(t, C + 13, 1.5), fini = trace >= 1 && n > 12;
  const k = ETATS.reduce((q, [, de], i) => (t >= de ? i : q), 0), o = k ? borne((t - ETATS[k][1]) / 3) : 1, seule = borne((t - r + 7) / 5), haut = borne((t - B + 4) / 5);
  return <Photo v={{ ...v, y: v.y - 40 * haut * haut }} nom="compte-vide" o={borne((t - C - 11) / 4) * (1 - haut)}>
    {seule < 1 && (!fini ? <><Vue nom="compte-vide" /><Vue nom="chemin-tous" style={cadre("chemin-tous", GR0.x - 2, GR0.y - 6, (GR0.l + 4) * trace, GR0.h + 12)} />{n >= 0 && (n > 12 ? <Vue nom="chemin-tous" style={cadre("chemin-tous", 14, 92, 108, 36)} /> : <Morceau nom={`compte-${n}`} />)}</> : <>{o < 1 && <Vue nom={`chemin-${ETATS[k - 1][0]}`} />}<Vue nom={`chemin-${ETATS[k][0]}`} o={o} /></>)}
    {/* une étiquette posée remplace la ligne de légende : en s'effaçant, elle ne doit pas la laisser voir au travers */}
    {COUVERTS.map(([l, de]) => { const b = BOITES[`legende-${l}`]; return t < de + 9 ? null : <i key={l} style={{ position: "absolute", left: b.x - 4, top: b.y - 3, width: 130, height: b.h + 6, background: "#fff" }} />; })}
    {seule > 0 && <>{seule < 1 && <i style={{ position: "absolute", inset: 0, background: "#fff", opacity: seule }} />}<Morceau nom="reserve" /></>}
  </Photo>;
};
/** L'étiquette qui sort à droite et dit ce qu'il faut voir. */
export const Etiquette: React.FC<{ t: number; de: number; a: number; x: number; y: number; c?: number; l?: number; texte: string }> = ({ t, de, a, x, y, c = 22, l, texte }) => { const e = arrive(t, de, 11), f = borne((t - a) / 5); return t < de || f >= 1 ? null : <div style={{ position: "absolute", left: 0, top: 0, transformOrigin: "0 50%", transform: `translate(${x - 12 * (1 - e) + 24 * f * f}px,${y}px) translateY(-50%) scale(${0.72 + 0.28 * e})`, opacity: borne((t - de) / 2.5) * (1 - f), height: c * 2.1, width: l, boxSizing: "border-box", padding: `0 ${c * 0.8}px 0 ${c * 0.5}px`, borderRadius: c * 1.05, background: "#fff", boxShadow: "0 0 0 1px rgba(40,30,20,.12), 0 10px 22px -8px rgba(60,46,34,.28)", display: "flex", alignItems: "center", gap: c * 0.42, fontSize: c, fontWeight: 550, letterSpacing: "-.035em", whiteSpace: "nowrap", color: NOIR }}><Coche t={t} de={de + 5} c={c * 1.16} />{texte}</div>; };
export const Coche: React.FC<{ t: number; de: number; c: number }> = ({ t, de, c }) => { const e = arrive(t, de, 8); return <span style={{ width: c, height: c, borderRadius: c / 2, flex: "none", display: "grid", placeItems: "center", background: ORANGE, transform: `scale(${e})` }}><Check size={c * 0.66} color="#fff" strokeWidth={3} style={{ clipPath: `inset(0 ${100 - 100 * arrive(t, de + 3, 7)}% 0 0)` }} /></span>; };

/* ── 12 et 14 · La barre, sa question sur deux lignes ; la réponse d'avant est rangée dessous ── */
const HB = 294, HL = 190, ECART = 18;
/** La place de la barre : au milieu avec une réponse dessous, tout en haut avec deux. */
export const GB2: Geo = geo(X0, milieu(HB + ECART + HL), CL, HB, 34), GB3: Geo = geo(X0, YO, CL, HB, 34);
/** Le bouton rond, dans le coin d'une barre. */
export const RB = 28, boutonDe = (g: Geo): [number, number] => [606, g.y + g.h - PIED];
export const Barre: React.FC<{ t: number; g: Geo; de: number; a: number; texte: string[]; tape: number; duree: number }> = ({ t, g, de, a, texte, tape, duree }) => { const f = borne((t - a) / 4), o = 1 - f; return t < de || f >= 1 ? null : <><div style={{ position: "absolute", left: 0, top: 0, opacity: o, transform: `translateY(${-70 * f * f}px)` }}><Tape x={XQ} y={g.y + HAUTQ} c={CQ} pas={PASQ} lignes={texte} n={frappe(t, tape, duree, texte.reduce((n, l) => n + l.length, 0))} barre={t > de + 13 && t < a} /></div><Pied o={o * borne((t - de - 9) / 4)} g={g} k={arrive(t, de + 9, 10)} /></>; };
/** Le bouton rond, et l'onde du clic. */
export const Bouton: React.FC<{ x: number; y: number; r: number; t: number; k: number; o?: number }> = ({ x, y, r, t, k, o = 1 }) => o <= 0 || r <= 0.5 ? null : <><i style={{ position: "absolute", left: x - 60, top: y - 60, width: 120, height: 120, borderRadius: 60, boxShadow: `inset 0 0 0 ${3 / Math.max(0.3, r / 60)}px ${ORANGE}`, opacity: t < k ? 0 : o * 0.75 * (1 - borne((t - k) / 9)), transform: `scale(${(r / 60) * (1 + 1.1 * arrive(t, k, 10))})` }} /><span style={{ position: "absolute", left: x - 60, top: y - 60, opacity: o, transform: `scale(${(r / 60) * (1 - 0.12 * clic(t, k))})` }}><Rond r={60} signe="#fff" /></span></>;

/* ── 13 · Les paiements des trois sociétés : toutes les lignes, puis les trois qui attendent ── */
const LG = (k: number) => BOITES[`accord-l${k}`], BA = BOITES["accord-vide"], YT = 46.5, HT = 8 * 44, SW = 1.4;
export const SG = CL / BA.l;
/** Toute la fenêtre ; puis son tableau seul, plus près. */
export const GA: Geo = geo(MX - (BA.l * SW) / 2, YO, BA.l * SW, BA.h * SW, 11 * SW), VA: Vue3 = { s: SW, x: GA.x, y: YO }, GZ: Geo = geo(X0, YO, CL, HT * SG, 20), VZ: Vue3 = { s: SG, x: X0, y: YO - YT * SG };
export const ZOOM_A = J.accord + 42, ATTEND: [number, number][] = [[4, ZOOM_A + 14], [5, ZOOM_A + 23], [7, ZOOM_A + 33]];
export const Accord: React.FC<{ t: number }> = ({ t }) => {
  const A = J.accord, f = borne((t - J.barre3 + 5) / 5); if (t < A || f >= 1) return null; const v = voyage(va(t, ZOOM_A - 3, 0.95), VA, VZ), pale = borne((t - ZOOM_A - 9) / 4), P = BOITES["accord-plein"];
  return <Photo v={{ ...v, y: v.y - 60 * f * f }} nom="accord-plein" o={borne((t - A - 8) / 4) * (1 - f)}><Vue nom="accord-vide" style={t >= ZOOM_A + 3 ? cadre("accord-vide", 0, YT, P.l, HT) : undefined} />
    {pale < 1 && Array.from({ length: 7 }, (_, k) => { const b = LG(k + 1), e = arrive(t, A + 11 + k * 2.3, 9); return e <= 0 ? null : <Vue key={k} nom="accord-plein" style={{ ...cadre("accord-plein", b.x, b.y, b.l * e, b.h) }} />; })}
    {pale > 0 && <Vue nom="accord-pale" o={pale} style={cadre("accord-pale", 0, YT + 44, P.l, 308)} />}
    <Efface o={borne((t - ZOOM_A + 2) / 5)} x={0} y={YT} L={P.l} H={HT} />
    {ATTEND.map(([k, d]) => { const b = LG(k), e = arrive(t, d, 9); return e <= 0 ? null : <React.Fragment key={k}><Vue nom="accord-plein" style={cadre("accord-plein", b.x, b.y, b.l * e, b.h)} /><i style={{ position: "absolute", left: b.x, top: b.y, width: b.l, height: b.h, background: "#f5823c", opacity: 0.11, mixBlendMode: "multiply", clipPath: `inset(0 ${100 - 100 * e}% 0 0)` }} /></React.Fragment>; })}
  </Photo>;
};

/** Le gros plan : ce qui n'y sera pas s'efface avant que la fenêtre ne grandisse. (x, y, L, H) : ce qui reste. */
const Efface: React.FC<{ o: number; x: number; y: number; L: number; H: number }> = ({ o, x, y, L, H }) => o <= 0 ? null : <i style={{ position: "absolute", left: x, top: y, width: L, height: H, boxShadow: "0 0 0 900px #fff", opacity: o }} />; // d'un seul tenant : quatre bandes laissaient voir leurs joints

/* ── 15 · La fiche du client : la réponse s'écrit, l'activité s'ajoute ── */
const RE = details.reponse, BF = BOITES["reponse-plein"], SF = CL / BF.l, SA = 2.08, XA = 4, YA = 282, LGA = CL / SA, HGA = 299, PASL = 51.84;
/** La fiche, coupée sous la deuxième ligne de l'activité ; puis l'activité seule, plus près : ses cinq lignes tiennent. */
export const GF: Geo = geo(X0, YO, CL, 424 * SF, 11 * SF), VF: Vue3 = { s: SF, x: X0, y: YO }, GV: Geo = geo(X0, YO, CL, HGA * SA, 24), VV: Vue3 = { s: SA, x: X0 - XA * SA, y: YO - YA * SA };
/** L'étincelle de « Réponse de l'IA » : c'est là que le rond d'Omega entre. */
export const ETINCELLE: [number, number] = [X0 + 52.5 * SF, YO + 160 * SF];
export const ZOOM_F = J.fiche + 46, LIGNE_F = (k: number) => ZOOM_F + [-11, -5, 13, 19, 25][k];
const DERNIERE = LIGNE_F(4) + 7;
/** La hauteur de l'icône d'une ligne de l'activité, sur la scène. */
export const yLigne = (k: number) => VV.y + (RE.points[k][1] + 12.5) * SA;
export const Fiche: React.FC<{ t: number }> = ({ t }) => {
  const A = J.fiche, f = borne((t - J.trois + 4) / 4); if (t < A || f >= 1) return null; const v = voyage(va(t, ZOOM_F - 3, 0.95), VF, VV), nb = Math.floor((t - A - 14) / 0.75), M = RE.mots.slice(0, Math.max(0, nb)), rangs = [...new Set(RE.mots.map((m) => m[1]))];
  return <Photo v={{ ...v, y: v.y }} nom="reponse-plein" o={borne((t - A - 11) / 4) * (1 - f)}><Vue nom="reponse-vide" style={t >= ZOOM_F ? cadre("reponse-vide", XA, YA, LGA, HGA) : undefined} />{/* ce qui est effacé est coupé, pas recouvert : sinon il borde la carte d'un filet de couleur */}
    {t < ZOOM_F && rangs.map((y) => { const m = M.filter((w) => w[1] === y), d = m[m.length - 1]; return d ? <Vue key={y} nom="reponse-plein" style={cadre("reponse-plein", 36, y - 2, d[0] + d[2] + 2 - 36, 19.4)} /> : null; })}
    <Efface o={borne((t - ZOOM_F + 5) / 5)} x={XA} y={YA} L={LGA} H={HGA} />
    {RE.lignes.map(([x, y, l, h], k) => { const e = arrive(t, LIGNE_F(k), 9); return e <= 0 ? null : <Vue key={k} nom="reponse-plein" style={cadre("reponse-plein", x - 6, y - 1, (l + 6) * e, h)} />; })}
    {t > DERNIERE && <i style={{ position: "absolute", left: XA, top: RE.lignes[4][1] - 1, width: LGA, height: PASL + 14, background: "#f5823c", opacity: 0.13, mixBlendMode: "multiply", clipPath: `inset(0 ${100 - 100 * arrive(t, DERNIERE, 10)}% 0 0)` }} />}
  </Photo>;
};

/* ── 12, 14 et 16 · Chaque réponse se range : d'abord sous la barre suivante, puis les trois ensemble. La question, et sa réponse juste dessous, comme sur un téléphone. ── */
/** La place d'une demande rangée sous la barre `b` ; sa place quand les trois sont là ; d'où elle sort. */
export const GR = (k: number, b: Geo): Geo => geo(X0, b.y + HB + ECART + k * (HL + ECART), CL, HL, 30), GL = (k: number): Geo => geo(X0, YO + k * (HL + 20), CL, HL, 30), DEDANS = (b: Geo): Geo => geo(X0 + 60, b.y + 80, CL - 120, 150, 30);
const TROIS: [string[], string, string][] = [[Q1R, "Oui.", "8 h 42"], [[Q2.join(" ")], "Trois.", "8 h 43"], [[Q3.join(" ")], "Le 26.", "8 h 44"]];
export const HEURES = [0, 1, 2].map((k) => J.trois + 25 + k * 8), COCHES = [0, 1, 2].map((k) => J.arrete + 7 + k * 9);
/** Le contenu suit sa carte `g`. `de` : la première fois qu'on la voit. */
export const Demande: React.FC<{ t: number; k: number; g: Geo; de: number }> = ({ t, k, g, de }) => { const [q, r, h] = TROIS[k], c = 26, pas = 33, cr = 54, haut = g.y + g.h / 2 - (q.length * pas + 6 + cr) / 2, yq = haut + pas / 2, yr = haut + q.length * pas + 6 + cr / 2, o = (1 - borne((t - J.logo + 5) / 4)) * (t < J.trois ? 1 - borne((t - J.fiche + 3) / 4) : 1); return t < de || o <= 0 ? null : <div style={{ position: "absolute", left: 0, top: 0, width: LA, height: HA, opacity: o }}>
  {q.map((l, i) => <div key={i} style={{ position: "absolute", left: g.x + 82, top: yq + i * pas, transform: "translateY(-50%)", fontSize: c, fontWeight: 450, letterSpacing: "-.035em", lineHeight: 1.26, color: "#4a4744", display: "flex" }}><Mots texte={l} de={de + i * 2} pas={0.7} /></div>)}
  <Bulle x={g.x + 46} y={yq} c={34} k={arrive(t, de, 8) * (1 - borne((t - COCHES[k]) / 3))} /><span style={{ position: "absolute", left: g.x + 28, top: yq - 18 }}><Coche t={t} de={COCHES[k]} c={36} /></span>
  <div style={{ position: "absolute", left: g.x + 81, top: yr, transform: "translateY(-50%)", fontSize: cr, ...TITRE, color: NOIR, display: "flex" }}><Mots texte={r} de={de + 4} /></div>
  <div style={{ position: "absolute", right: LA - g.x - g.l + 36, top: yr + 9, transform: "translateY(-50%)", fontSize: 24, letterSpacing: "-.02em", color: GRIS, display: "flex" }}><Mots texte={h} de={HEURES[k]} /></div></div>; };

/* ── 17 · Le nom, et la barre qui devient le bouton ── */
export const GM: Geo = geo(80, 598, 560, 116, 38), CLIC_M = J.logo + 74, YM = 480, RM = 58, XM = 170, YB = GM.y + GM.h / 2, XC = 520;
export const Marque: React.FC<{ t: number }> = ({ t }) => { const A = J.logo + 18; return t < A ? null : <div style={{ position: "absolute", left: 254, top: YM, fontSize: 112, fontWeight: 560, letterSpacing: "-.045em", lineHeight: 1, color: NOIR, whiteSpace: "nowrap", transform: "translateY(calc(-50% + 5px))" }}>{[..."Omega"].map((l, k) => { const e = arrive(t, A + k * 1.7, 10); return <span key={k} style={{ display: "inline-block", clipPath: "inset(-.1em -.1em -.2em -.1em)" }}><span style={{ display: "inline-block", transform: `translateY(${(1 - e) * 1.25}em)` }}>{l}</span></span>; })}</div>; };
export const Final: React.FC<{ t: number }> = ({ t }) => { const D = J.logo + 36, k = CLIC_M, e = arrive(t, k + 1, 12), n = frappe(t, D, 16, 9), R = 700 * e, f = borne((t - k) / 6), luit = borne((t - k - 32) / 18); return t < J.logo + 20 ? null : <>
  <div style={{ position: "absolute", left: 0, top: 0, transform: `translateY(${-120 * f * f}px)` }}>{f < 1 && <><Bulle x={GM.x + 62} y={YB} c={46} k={arrive(t, D - 8, 9)} /><Tape x={GM.x + 98} y={YB} c={54} lignes={["Demandez."]} n={n} barre={t < k} /></>}</div>
  {e > 0 && <><i style={{ position: "absolute", left: 0, top: 0, width: LA, height: HA, background: ORANGE, clipPath: `circle(${R}px at ${XC}px ${YB}px)` }} />{luit > 0 && luit < 1 && <i style={{ position: "absolute", left: 0, top: GM.y - 14, width: 130, height: GM.h + 28, background: "linear-gradient(100deg,transparent 18%,rgba(255,255,255,.32) 50%,transparent 82%)", transform: `translateX(${lie(-60, 660, luit)}px)` }} />}
    <div style={{ position: "absolute", left: GM.x, width: GM.l, top: YB, transform: "translateY(-50%)", display: "flex", justifyContent: "center", fontSize: 39, fontWeight: 600, letterSpacing: "-.045em", lineHeight: 1.2, color: "#fff" }}><Mots texte="Réservez votre appel offert" de={k + 4} /></div></>}</>; };
export const Adresse: React.FC<{ t: number }> = ({ t }) => t < CLIC_M + 12 ? null : <T x={MX} y={778} t={42} g={500} a="c" e={-0.045}><Mots texte="omegaai.fr" de={CLIC_M + 14} /></T>;
export const QUESTION2 = Q2, QUESTION3 = Q3;
