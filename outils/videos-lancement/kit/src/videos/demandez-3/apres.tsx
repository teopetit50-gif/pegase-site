import { Check } from "lucide-react";
import React from "react";
import demandez from "../../../public/ecrans/demandez.json";
import { BOITES, Morceau, Vue } from "../../kit/omega";
import { arrive, borne, GRIS, Rond, T } from "../extrait/base";
import { TITRE } from "../extrait/Extrait";
import { clic, voyage } from "../travail/base";
import { cadre, CP, frappe, geo, J, L1, L2, lie, mesure, Mots, NOIR, ORANGE, Photo, places, Q2, Q3, Tape, va, YO, YP } from "./base";
import type { Case, Geo, Vue3 } from "./base";
import { CQ, LT, XQ, YP1, YQ, YT as YTRAIT } from "./avant";

const DEGRADE = "linear-gradient(97deg,#5a12d8 0,#c80f5a 24%,#f21a00 46%,#ee6a10 100%)";
/** L'icône du bouton « Demander à l'IA » de l'accueil. */
const Bulle: React.FC<{ x: number; y: number; c: number; k?: number }> = ({ x, y, c, k = 1 }) => k <= 0 ? null : <svg viewBox="0 0 24 24" fill="none" width={c} height={c} color="#3c3a38" style={{ position: "absolute", left: x - c / 2, top: y - c / 2, transform: `scale(${k})` }} dangerouslySetInnerHTML={{ __html: demandez.icone }} />;

/** Le bas de la barre : l'icône et le nom du bouton de l'accueil. */
const Pied: React.FC<{ o: number; trait: number; y: number; k: number }> = ({ o, trait, y, k }) => o <= 0 ? null : <div style={{ opacity: o }}><i style={{ position: "absolute", left: 90, top: trait, width: 1100, height: 1, background: "#efedea" }} /><Bulle x={166} y={y} c={40} k={k} /><div style={{ position: "absolute", left: 200, top: y, transform: "translateY(-50%)", fontSize: 27, fontWeight: 600, letterSpacing: "-.035em", lineHeight: 1.3, whiteSpace: "nowrap", color: "transparent", background: DEGRADE, WebkitBackgroundClip: "text", backgroundClip: "text" }}>Demander à Omega</div></div>;

/* ── 6 · La même question, à la même place, dans la barre d'Omega ── */
export const Question: React.FC<{ t: number }> = ({ t }) => {
  const R = J.retour, O = J.oui; if (t < R + 6 || t > O + 9) return null; const f = borne((t - O + 4) / 4), o = borne((t - R - 9) / 4) * (1 - f);
  return <><div style={{ position: "absolute", left: 0, top: 0, transform: `translateY(${-40 * f * f}px)`, opacity: 1 - f }}><Tape x={XQ} y={YQ} c={CQ} lignes={[L1, L2]} n={frappe(t, R + 18, 42, LT)} barre={t > R + 14 && t < O} /></div>
    <Pied o={o} trait={YTRAIT} y={YP1} k={arrive(t, R + 10, 10)} /></>;
};
/* ── 7 et 8 · « Oui. », seul ; puis il monte et devient le premier mot de la phrase ── */
export const REPONSE: Case[] = [[["Oui.", J.calcul + 17, undefined, true], ["Les abonnements paient les loyers.", J.loyers + 3, undefined, false, 12], ["Les acomptes et les factures paient les salaires.", J.salaires + 3, undefined, false, 12], ["La réserve ne bouge pas.", J.reserve + 2, undefined, false, 12]], [["Voici le calcul.", J.calcul + 11], ["", J.loyers + 3, undefined, false, 12]]];
export const Oui: React.FC<{ t: number }> = ({ t }) => { const O = J.oui + 9, C = J.calcul; if (t < O - 1 || t >= C + 17) return null; const p = va(t, C - 3, 0.95), c = 90, l = mesure("Oui.", c), k = lie(1, CP / c, p); return <div style={{ position: "absolute", left: 0, top: 0, fontSize: c, ...TITRE, color: NOIR, transformOrigin: "0 0", transform: `translate(${lie(640 - l / 2, places(C, REPONSE, CP)[0], p)}px,${lie(357, YP, p)}px) scale(${k})` }}><div style={{ transform: "translateY(-50%)" }}><Mots texte="Oui." de={O} /></div></div>; };

/* ── 8 à 11 · La trésorerie : le compte, les chemins, puis la réserve de tout près ── */
export const ST = 1.25, XT0 = 640 - 401 * ST, XT = 10, GT: Geo = geo(XT0, YO, 802 * ST, 449 * ST, 13.5), GT2: Geo = { ...GT, x: XT };
/** Au centre d'abord ; elle se pousse quand les étiquettes arrivent. */
export const cote = (t: number) => va(t, J.loyers - 3, 0.85);
const vers = (s: number, cx: number, cy: number, X: number, Y: number): Vue3 => ({ s, x: X - cx * s, y: Y - cy * s });
/** La réserve : le chiffre grossit dans la carte, qui garde ses bords. */
export const GRES: Geo = geo(230, YO, 820, 470, 30);
const VR = vers(4.4, 95, 201.5, 640, 330), VM = vers(2.3, 95, 201.5, 330, 321);
const ETATS: [string, number][] = [["tous", 0], ["loyers", J.loyers + 2], ["acomptes", J.salaires + 1], ["factures", J.salaires + 20], ["salaires", J.salaires + 35], ["tous", J.salaires + 45]];
export const Tresorerie: React.FC<{ t: number }> = ({ t }) => {
  const C = J.calcul, r = J.reserve, B = J.barre2; if (t < C || t > B + 16) return null;
  const z = va(t, r - 3, 0.95), f = va(t, B - 3, 0.9), v = f > 0 ? voyage(f, VR, VM) : voyage(z, { s: ST, x: lie(XT0, XT, cote(t)), y: YO }, VR), n = Math.floor((t - C - 12) / 1.9), trace = va(t, C + 13, 1.5), fini = trace >= 1 && n > 12;
  const k = ETATS.reduce((q, [, de], i) => (t >= de ? i : q), 0), o = k ? borne((t - ETATS[k][1]) / 3) : 1, seule = borne((t - r + 7) / 5), haut = borne((t - B + 4) / 5);
  return <Photo v={{ ...v, y: v.y - 40 * haut * haut }} nom="compte-vide" o={borne((t - C - 11) / 4) * (1 - haut)}>
    {seule < 1 && (!fini ? <><Vue nom="compte-vide" /><Vue nom="chemin-tous" style={cadre("chemin-tous", 262, 62, 450 * trace, 380)} />{n >= 0 && (n > 12 ? <Vue nom="chemin-tous" style={cadre("chemin-tous", 14, 114, 220, 44)} /> : <Morceau nom={`compte-${n}`} />)}</> : <>{o < 1 && <Vue nom={`chemin-${ETATS[k - 1][0]}`} />}<Vue nom={`chemin-${ETATS[k][0]}`} o={o} /></>)}
    {seule > 0 && <>{seule < 1 && <i style={{ position: "absolute", inset: 0, background: "#fff", opacity: seule }} />}<Morceau nom="tresorerie-m2" /></>}
  </Photo>;
};
/** L'étiquette qui sort à droite et dit ce qu'il faut voir. */
export const Etiquette: React.FC<{ t: number; de: number; a: number; x: number; y: number; c?: number; l?: number; texte: string }> = ({ t, de, a, x, y, c = 22, l, texte }) => { const e = arrive(t, de, 11), f = borne((t - a) / 5); return t < de || f >= 1 ? null : <div style={{ position: "absolute", left: 0, top: 0, transformOrigin: "0 50%", transform: `translate(${x - 12 * (1 - e) + 24 * f * f}px,${y}px) translateY(-50%) scale(${0.72 + 0.28 * e})`, opacity: borne((t - de) / 2.5) * (1 - f), height: c * 2.1, width: l, boxSizing: "border-box", padding: `0 ${c * 0.8}px 0 ${c * 0.5}px`, borderRadius: c * 1.05, background: "#fff", boxShadow: "0 0 0 1px rgba(40,30,20,.12), 0 10px 22px -8px rgba(60,46,34,.28)", display: "flex", alignItems: "center", gap: c * 0.42, fontSize: c, fontWeight: 550, letterSpacing: "-.035em", whiteSpace: "nowrap", color: NOIR }}><Coche t={t} de={de + 5} c={c * 1.16} />{texte}</div>; };
export const Coche: React.FC<{ t: number; de: number; c: number }> = ({ t, de, c }) => { const e = arrive(t, de, 8); return <span style={{ width: c, height: c, borderRadius: c / 2, flex: "none", display: "grid", placeItems: "center", background: ORANGE, transform: `scale(${e})` }}><Check size={c * 0.66} color="#fff" strokeWidth={3} style={{ clipPath: `inset(0 ${100 - 100 * arrive(t, de + 3, 7)}% 0 0)` }} /></span>; };

/* ── 12 et 14 · La barre, sur une ligne ── */
export const GB: Geo = geo(90, 150, 1100, 270, 38), XR = 1112, YR = 369, RB = 36;
export const Barre: React.FC<{ t: number; de: number; a: number; texte: string; tape: number; duree: number }> = ({ t, de, a, texte, tape, duree }) => { const f = borne((t - a) / 4), o = 1 - f; return t < de || f >= 1 ? null : <><div style={{ position: "absolute", left: 0, top: 0, opacity: o, transform: `translateY(${-70 * f * f}px)` }}><Tape x={XQ} y={236} c={CQ} lignes={[texte]} n={frappe(t, tape, duree, texte.length)} barre={t > de + 13 && t < a} /></div><Pied o={o * borne((t - de - 9) / 4)} trait={318} y={YR} k={arrive(t, de + 9, 10)} /></>; };
/** Le bouton rond, et l'onde du clic. */
export const Bouton: React.FC<{ x: number; y: number; r: number; t: number; k: number; o?: number }> = ({ x, y, r, t, k, o = 1 }) => o <= 0 || r <= 0.5 ? null : <><i style={{ position: "absolute", left: x - 60, top: y - 60, width: 120, height: 120, borderRadius: 60, boxShadow: `inset 0 0 0 ${3 / Math.max(0.3, r / 60)}px ${ORANGE}`, opacity: t < k ? 0 : o * 0.75 * (1 - borne((t - k) / 9)), transform: `scale(${(r / 60) * (1 + 1.1 * arrive(t, k, 10))})` }} /><span style={{ position: "absolute", left: x - 60, top: y - 60, opacity: o, transform: `scale(${(r / 60) * (1 - 0.12 * clic(t, k))})` }}><Rond r={60} signe="#fff" /></span></>;

/* ── 13 · Les paiements des trois sociétés : toutes les lignes, puis les trois qui attendent ── */
const LG = (k: number) => BOITES[`accord-l${k}`], YT = 109.5, SW = 0.84;
export const SG = 1.28;
export const GA: Geo = geo(640 - 540 * SW, YO, 1080 * SW, 706 * SW, 12.5), VA: Vue3 = { s: SW, x: 640 - 540 * SW, y: YO }, GZ: Geo = geo(640 - 442.8 * SG, YO, 885.6 * SG, (461.5 - YT) * SG, 16), VZ: Vue3 = { s: SG, x: 640 - (442.8 + 194.4) * SG, y: YO - YT * SG };
export const ZOOM_A = J.accord + 42, ATTEND: [number, number][] = [[4, ZOOM_A + 14], [5, ZOOM_A + 23], [7, ZOOM_A + 33]];
export const Accord: React.FC<{ t: number }> = ({ t }) => {
  const A = J.accord, f = borne((t - J.barre3 + 5) / 5); if (t < A || f >= 1) return null; const v = voyage(va(t, ZOOM_A - 3, 0.95), VA, VZ), pale = borne((t - ZOOM_A - 9) / 4), P = BOITES["accord-plein"];
  return <Photo v={{ ...v, y: v.y - 60 * f * f }} nom="accord-plein" o={borne((t - A - 8) / 4) * (1 - f)}><Vue nom="accord-vide" />
    {pale < 1 && Array.from({ length: 7 }, (_, k) => { const b = LG(k + 1), e = arrive(t, A + 11 + k * 2.3, 9); return e <= 0 ? null : <Vue key={k} nom="accord-plein" style={{ ...cadre("accord-plein", b.x, b.y, b.l * e, b.h) }} />; })}
    {pale > 0 && <Vue nom="accord-pale" o={pale} style={cadre("accord-pale", 194.4, 153.5, P.l - 194.4, 308)} />}
    <Efface o={borne((t - ZOOM_A + 2) / 5)} l={P.l} h={P.h} x={194.4} y={YT} L={P.l - 194.4} H={461.5 - YT} />
    {ATTEND.map(([k, d]) => { const b = LG(k), e = arrive(t, d, 9); return e <= 0 ? null : <React.Fragment key={k}><Vue nom="accord-plein" style={cadre("accord-plein", b.x, b.y, b.l * e, b.h)} /><i style={{ position: "absolute", left: b.x, top: b.y, width: b.l, height: b.h, background: "#f5823c", opacity: 0.11, mixBlendMode: "multiply", clipPath: `inset(0 ${100 - 100 * e}% 0 0)` }} /></React.Fragment>; })}
  </Photo>;
};

/** Le gros plan : ce qui n'y sera pas s'efface avant que la fenêtre ne grandisse. (x, y, L, H) : ce qui reste. */
const Efface: React.FC<{ o: number; l: number; h: number; x: number; y: number; L: number; H: number }> = ({ o, l, h, x, y, L, H }) => o <= 0 ? null : <>{[[0, 0, x, h], [x + L, 0, l - x - L, h], [x, 0, L, y], [x, y + H, L, h - y - H]].map(([a, b, c, d], k) => c <= 0 || d <= 0 ? null : <i key={k} style={{ position: "absolute", left: a, top: b, width: c, height: d, background: "#fff", opacity: o }} />)}</>;

/* ── 15 · La fiche du client : la réponse s'écrit, l'activité s'ajoute ── */
const RE = (demandez as unknown as { reponse: { mots: number[][]; lignes: number[][] } }).reponse, SA = 2.3, XA = 880, LA = 340, YA = 430, HA = 219, PASL = 51.84;
export const SF = 0.76, GF: Geo = geo(640 - 613 * SF, YO, 1226 * SF, 786.95 * SF, 12), VF: Vue3 = { s: SF, x: 640 - 613 * SF, y: YO }, GV: Geo = geo(640 - (LA * SA) / 2, YO, LA * SA, HA * SA, 20), VV: Vue3 = { s: SA, x: 640 - (LA * SA) / 2 - XA * SA, y: YO - YA * SA };
export const ZOOM_F = J.fiche + 46, LIGNE_F = (k: number) => ZOOM_F + [-11, -5, 13, 19, 25][k];
/** De tout près il n'y a que trois lignes à la fois : la liste monte d'un cran quand la quatrième arrive, puis la cinquième. */
export const defile = (t: number) => SA * (40 * va(t, LIGNE_F(3) - 3, 0.5) + 44 * va(t, LIGNE_F(4) - 3, 0.5));
const DERNIERE = LIGNE_F(4) + 7;
/** Le centre d'une ligne de l'activité, sur la scène. */
export const yLigne = (k: number) => VV.y + (RE.lignes[k][1] + 22) * SA;
export const Fiche: React.FC<{ t: number }> = ({ t }) => {
  const A = J.fiche, f = borne((t - J.trois + 4) / 4); if (t < A || f >= 1) return null; const v = voyage(va(t, ZOOM_F - 3, 0.95), VF, VV), nb = Math.floor((t - A - 14) / 0.75), M = RE.mots.slice(0, Math.max(0, nb)), rangs = [...new Set(RE.mots.map((m) => m[1]))];
  return <Photo v={{ ...v, y: v.y - defile(t) }} nom="reponse-plein" o={borne((t - A - 11) / 4) * (1 - f)}><Vue nom="reponse-vide" />
    {rangs.map((y) => { const m = M.filter((w) => w[1] === y), d = m[m.length - 1]; return d ? <Vue key={y} nom="reponse-plein" style={cadre("reponse-plein", 250, y - 2, d[0] + d[2] + 2 - 250, 19.4)} /> : null; })}
    <Efface o={borne((t - ZOOM_F + 5) / 5)} l={BOITES["reponse-plein"].l} h={BOITES["reponse-plein"].h} x={XA} y={YA} L={LA} H={BOITES["reponse-plein"].h - YA} />
    {RE.lignes.map(([x, y, l, h], k) => { const e = arrive(t, LIGNE_F(k), 9); return e <= 0 ? null : <Vue key={k} nom="reponse-plein" style={cadre("reponse-plein", x - 6, y - 1, (l + 6) * e, h)} />; })}
    {t > DERNIERE && <i style={{ position: "absolute", left: XA, top: RE.lignes[4][1] - 6, width: LA, height: PASL + 4, background: "#f5823c", opacity: 0.13, mixBlendMode: "multiply", clipPath: `inset(0 ${100 - 100 * arrive(t, DERNIERE, 10)}% 0 0)` }} />}
  </Photo>;
};

/* ── 12, 14 et 16 · Chaque réponse se range : d'abord sous la barre suivante, puis les trois ensemble ── */
const HL = 124;
/** La place d'une demande rangée sous la barre ; sa place quand les trois sont là. */
export const GR = (k: number): Geo => geo(90, 440 + k * 142, 1100, HL, 32), GL = (k: number): Geo => geo(90, YO + k * 160, 1100, HL + 6, 32);
const TROIS: [string[], string, string][] = [[[L1, L2], "Oui.", "8 h 42"], [[Q2], "Trois.", "8 h 43"], [[Q3], "Le 26.", "8 h 44"]];
export const HEURES = [0, 1, 2].map((k) => J.trois + 25 + k * 8), COCHES = [0, 1, 2].map((k) => J.arrete + 7 + k * 9);
/** Le contenu suit sa carte `g`. `de` : la première fois qu'on la voit. */
export const Demande: React.FC<{ t: number; k: number; g: Geo; de: number }> = ({ t, k, g, de }) => { const [q, r, h] = TROIS[k], y = g.y + g.h / 2, o = (1 - borne((t - J.logo + 5) / 4)) * (t < J.trois ? 1 - borne((t - J.fiche + 3) / 4) : 1), m = va(t, HEURES[k] - 2, 0.6); return t < de || o <= 0 ? null : <div style={{ position: "absolute", left: 0, top: 0, width: 1280, height: 720, opacity: o }}>
  <div style={{ position: "absolute", left: g.x + 88, top: y, transform: "translateY(-50%)", fontSize: 30, fontWeight: 450, letterSpacing: "-.035em", lineHeight: 1.26, color: "#4a4744" }}>{q.map((l, i) => <div key={i} style={{ display: "flex" }}><Mots texte={l} de={de + i * 2} pas={0.7} /></div>)}</div>
  <Bulle x={g.x + 48} y={y} c={34} k={arrive(t, de, 8) * (1 - borne((t - COCHES[k]) / 3))} /><span style={{ position: "absolute", left: g.x + 28, top: y - 20 }}><Coche t={t} de={COCHES[k]} c={40} /></span>
  <div style={{ position: "absolute", right: 1280 - g.x - g.l + 36, top: y - 17 * m, transform: "translateY(-50%)", fontSize: 54, ...TITRE, color: NOIR, display: "flex" }}><Mots texte={r} de={de + 4} /></div>
  <div style={{ position: "absolute", right: 1280 - g.x - g.l + 38, top: y + 33, transform: "translateY(-50%)", fontSize: 22, letterSpacing: "-.02em", color: GRIS, display: "flex" }}><Mots texte={h} de={HEURES[k]} /></div></div>; };

/* ── 17 · Le nom, et la barre qui devient le bouton ── */
export const GM: Geo = geo(250, 376, 780, 124, 42), CLIC_M = J.logo + 74, YM = 244, RM = 56, XM = 456, YB = GM.y + 62;
export const Marque: React.FC<{ t: number }> = ({ t }) => { const A = J.logo + 18; return t < A ? null : <div style={{ position: "absolute", left: 540, top: YM, fontSize: 108, fontWeight: 560, letterSpacing: "-.045em", lineHeight: 1, color: NOIR, whiteSpace: "nowrap", transform: "translateY(calc(-50% + 5px))" }}>{[..."Omega"].map((l, k) => { const e = arrive(t, A + k * 1.7, 10); return <span key={k} style={{ display: "inline-block", clipPath: "inset(-.1em -.1em -.2em -.1em)" }}><span style={{ display: "inline-block", transform: `translateY(${(1 - e) * 1.25}em)` }}>{l}</span></span>; })}</div>; };
export const Final: React.FC<{ t: number }> = ({ t }) => { const D = J.logo + 36, k = CLIC_M, e = arrive(t, k + 1, 12), n = frappe(t, D, 16, 9), R = 900 * e, f = borne((t - k) / 6), luit = borne((t - k - 32) / 18); return t < J.logo + 20 ? null : <>
  <div style={{ position: "absolute", left: 0, top: 0, transform: `translateY(${-120 * f * f}px)` }}>{f < 1 && <><Bulle x={320} y={YB} c={48} k={arrive(t, D - 8, 9)} /><Tape x={360} y={YB} c={57} lignes={["Demandez."]} n={n} barre={t < k} /></>}</div>
  {e > 0 && <><i style={{ position: "absolute", left: 0, top: 0, width: 1280, height: 720, background: ORANGE, clipPath: `circle(${R}px at 930px ${YB}px)` }} />{luit > 0 && luit < 1 && <i style={{ position: "absolute", left: 0, top: 362, width: 140, height: 150, background: "linear-gradient(100deg,transparent 18%,rgba(255,255,255,.32) 50%,transparent 82%)", transform: `translateX(${lie(100, 1040, luit)}px)` }} />}
    <div style={{ position: "absolute", left: GM.x, width: GM.l, top: YB, transform: "translateY(-50%)", display: "flex", justifyContent: "center", fontSize: 47, fontWeight: 600, letterSpacing: "-.045em", lineHeight: 1.2, color: "#fff" }}><Mots texte="Réservez votre appel offert" de={k + 4} /></div></>}</>; };
export const Adresse: React.FC<{ t: number }> = ({ t }) => t < CLIC_M + 12 ? null : <T x={640} y={566} t={42} g={500} a="c" e={-0.045}><Mots texte="omegaai.fr" de={CLIC_M + 14} /></T>;
export const QUESTION2 = Q2, QUESTION3 = Q3;
