import { FileText, Mail, MessageSquare, Moon, UserRoundCheck } from "lucide-react";
import React from "react";
import { AbsoluteFill, random } from "remotion";
import { freine, part, Plongee, Saisie } from "../../kit/Mouvement";
import { amorti, AvecCharte, E, GEANT, INTER, melange, mix, p, PIXEL, Plan, suivre, useF } from "../../kit/theme";
import { Accord, Agents, Avis, Bouton15, Bulles, Fiche, Phrase15, Prepare, Registre, RELIEF, SORT, Total } from "./Cartes";
import { Atelier, Brume, Ciel, Depot, Feuille, Lumiere, Lune, MOTS, Relief, ZoneMots } from "./Exemples";
import { Balaye, Cadre, chute, Dites, elan, LeJour, lin, Maree, Ondes, Part, Relais, serie, TuileVol, Vient } from "./Passages";
import { abs, Badge, Clairiere, Dans, Fleche, Grain, HAUT, Mot, N, Nu, Onde, Paysage, Points, Titre, titre, Tuile } from "./Pieces";

/**
 * FILM 10, « Du travail en moins », EN MOUVEMENT. À ne rendre qu'après l'accord de Teo sur les images fixes (Cadres.tsx).
 * Chaque plan posé est l'image fixe validée ; les passages viennent de Passages.tsx. Tout est en base 30.
 * Huit scènes ; à l'intérieur d'une scène, aucune coupe. Entre deux scènes, l'écran est déjà de la couleur de la suivante.
 */
/** Une durée par plan. Le plan 19 est retiré (il redisait le 8) ; les autres gardent leur numéro. */
export const DUREES = [72, 64, 96, 54, 36, 72, 46, 54, 27, 54, 60, 60, 36, 60, 45, 39, 54, 57, 0, 51, 63, 54, 42, 33, 63, 81, 75];
export const DEBUTS = serie(DUREES), DUREE_FILM10 = DUREES.reduce((a, b) => a + b, 0);
/** Début du plan n, compté depuis le début de la scène qui commence au plan s. */
const dans = (n: number, s: number) => (n > DUREES.length ? DUREE_FILM10 : DEBUTS[n - 1]) - DEBUTS[s - 1];
const blanc = "#ffffff", clair = "#a9c9ff", ombre = "0 3px 16px rgba(20,32,52,.28)";
const Voile: React.FC<{ c: string; o?: number }> = ({ c, o = 1 }) => (o > 0 ? <AbsoluteFill style={{ background: c, opacity: o }} /> : null);
/** Le clic : la pression, puis deux ondes. */
const appui = (f: number, c: number) => p(f, c - 2, 2, lin) * (1 - p(f, c, 5, E.jet));
const Ondes2: React.FC<{ x: number; y: number; r: number; c: number; fort?: boolean }> = ({ x, y, r, c, fort }) => { const f = useF(); return <>{[0, 4].map((k) => { const q = p(f, c + k, 11, E.jet), o = 1 - p(f, c + k + 7, 8, lin); return q > 0 && o > 0 ? <AbsoluteFill key={k} style={{ opacity: o }}><Onde x={x} y={y} r={r * mix(0.3, 1 - k * 0.07, q)} fort={fort && !k} /></AbsoluteFill> : null; })}</>; };

/* ───────── 1 et 2 : la nuit tombe sur la phrase · 2 → 3 : la pilule grossit et devient la lumière bleue (Spark, 1,85 s) ───────── */
const COURBE = "M-10,752 C520,742 1160,716 1500,596 C1690,528 1826,392 1930,206";
const S1: React.FC = () => {
  const f = useF(), a = dans(2, 1), z = dans(3, 1), k = p(f, a, 12, E.doux), g = p(f, z - 9, 9, (t) => t ** 2.4), gq = p(f, z - 9, 4, lin), tr = p(f, 6, 40, E.doux), h = freine(f, 3, 5);
  const pilule = <span style={{ width: 336, height: 122, borderRadius: 61, border: "9px solid #fff", boxSizing: "border-box", overflow: "hidden", margin: "0 20px 0 22px", display: "flex", alignItems: "center", background: "#dfe4ec", boxShadow: "0 10px 26px rgba(20,32,52,.28)", position: "relative" }}><span style={{ display: "flex", gap: 12, filter: "url(#file)", transform: `translateX(${-60 - ((f - a) * 9) % 654}px)` }}>{[0, 2, 3, 0, 2, 3].map((n, i) => <Fiche key={i} n={n} w={206} nu />)}</span><AbsoluteFill style={{ borderRadius: 52, boxShadow: "inset 0 5px 14px rgba(20,32,52,.35)" }} /></span>;
  return (<><Paysage nom="nuit" flou={Math.max(0.01, 9 * k)} zoom={1 + 0.06 * k} dy={150 * k + 0.12 * f} /><AbsoluteFill style={{ opacity: 1 - p(f, a - 1, 9, lin) }}>{f < a + 8 ? <Paysage nom="nuit" trame zoom={1 + 0.06 * k} dy={150 * k + 0.12 * f} /> : null}</AbsoluteFill><Points o={0.4 * k} />
    <Part a={a - 1}><svg width="1920" height="1080" style={{ position: "absolute" }}>{([[9, 0.18], [2.6, 0.92]] as const).map(([w, o]) => <path key={w} d={COURBE} pathLength={1} fill="none" stroke="#fff" strokeWidth={w} opacity={o} strokeDasharray={`${tr} 2`} />)}<g opacity={p(f, 34, 6, lin)}><circle cx="1500" cy="596" r="26" fill="#fff" opacity=".2" /><circle cx="1500" cy="596" r="9" fill="#fff" /></g></svg>
      <Dites lignes={[["Vos équipes sont rentrées. Il est"]]} de={3} cad={3} y={174} t={58} pas={1} c={blanc} teinte={clair} bloc={false} ombre={ombre} />
      <div style={{ ...GEANT, position: "absolute", left: 0, right: 0, top: 218, textAlign: "center", fontSize: 346, color: blanc, whiteSpace: "nowrap", textShadow: "0 6px 26px rgba(20,32,52,.25)", opacity: p(f, 18, 7, lin), filter: f < 30 ? `blur(${22 * freine(f, 18, 3)}px)` : undefined, transform: `scale(${1 + 0.16 * freine(f, 18, 5) - 0.0002 * f})` }}>22 h 00</div></Part>
    {f >= a + 3 ? <AbsoluteFill style={g > 0 ? { opacity: 1 - gq, filter: `blur(${12 * gq}px)`, transform: `scale(${1 + 0.07 * gq})` } : undefined}><Dites lignes={[["Et il reste encore"], ["tout ça", pilule, "à traiter."]]} de={a + 2} cad={2.7} y={360} t={84} pas={1.27} c={blanc} teinte={clair} ombre={ombre} /></AbsoluteFill> : null}
    <svg width="0" height="0"><filter id="file" x="-10%" width="120%"><feGaussianBlur stdDeviation="3.4 0" /></filter></svg>
    {g > 0 ? <div style={{ ...abs(mix(777, -40, g), mix(459, -40, g), mix(336, 2000, g), mix(122, 1160, g)), borderRadius: mix(61, 0, g), overflow: "hidden", opacity: p(f, z - 9, 3, lin), boxShadow: `inset 0 0 0 ${9 * (1 - g)}px #fff`, background: melange("#dfe4ec", "#4a86ee", Math.min(1, g * 4)) }}><div style={{ position: "absolute", left: -mix(777, -40, g), top: -mix(459, -40, g), width: 1920, height: 1080, opacity: Math.min(1, g * 3), transform: `scale(${mix(0.5, 1.25, g)})` }}><Lumiere /></div></div> : null}
    <Voile c="#0b1a3e" o={h * 0.5} /></>);
};

/* ───────── 3 : un mot change (tables, 0,4 à 4,6 s) · 3 → 4 : la marée blanche ───────── */
const LARG = [211.9, 344.7, 287.2, 245.5];
const S2: React.FC = () => {
  const f = useF(), z = dans(4, 3), ech = [46, 62], n = ech.filter((e) => f >= e).length, e = n ? ech[n - 1] : 0, q = n ? p(f, e, 3.5, E.jet) : 1, w = 16 + (n ? mix(LARG[n - 1], LARG[n], p(f, e - 1.5, 5, E.jet)) : LARG[0]), b = p(f, 31, 5, E.doux), dep = part(f, z, 10);
  const mot = (t: string, i: number) => { const d = i * 3.6 - 2, v = p(f, d, 4, lin); return <span key={i} style={{ display: "inline-block", opacity: v, filter: v < 1 ? `blur(${7 * (1 - v)}px)` : undefined }}>{t}</span>; };
  const dit = (t: string, i: number) => <span style={{ whiteSpace: "pre" }}>{t.split(" ").map((m, j) => <React.Fragment key={j}>{j ? " " : ""}{mot(m, i + j)}</React.Fragment>)}</span>;
  return (<><AbsoluteFill style={{ transform: `translateX(${32 - 0.66 * f - 260 * dep}px) scale(${(1.05 + 0.2 * freine(f, 0, 5)) * (1 + 0.12 * dep)})` }}><Lumiere /></AbsoluteFill>
    <div style={{ ...titre, position: "absolute", left: 0, right: 0, top: 490, height: 100, display: "flex", alignItems: "center", justifyContent: "center", gap: 17, fontSize: 72, fontWeight: 500, letterSpacing: "-0.028em", color: blanc, transform: `translateX(${-420 * dep}px)` }}>{dit("Vous traitez chaque", 0)}
      <span style={{ position: "relative", width: w, height: 76, flex: "none", overflow: "hidden" }}><span style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: `${b * 100}%`, background: "rgba(232,240,255,.9)" }} />
        {[n - 1, n].map((i) => i < 0 || (i < n && q >= 1) ? null : <span key={i} style={{ position: "absolute", left: 8, top: 0, height: 72, display: "flex", alignItems: "center", color: melange("#ffffff", "#0d1220", b), transform: `translateY(${n ? (i === n ? 76 * (1 - q) : -76 * q) : 0}px)` }}>{n ? MOTS[i] : mot(MOTS[0], 3)}</span>)}</span>{dit("à la main.", 4)}</div>
    <Maree a={z - 11} d={11} c="247,248,250" /></>);
};

/* ───────── 4 et 5 : le bloc couvre la phrase, puis ne laisse que les mots utiles (tables, 4,7 à 7,8 s) · 5 → 6 : on plonge dans la lune ───────── */
const S3: React.FC = () => {
  const f = useF(), a = dans(5, 4), z = dans(6, 4), q = p(f, a, 8, elan), b = p(f, 32, 10, E.doux), l = p(f, 27, 9, E.arrivee);
  const m = (t: string, i: number) => { const v = p(f, i * 3.4 - 2, 4, lin); return <span key={i} style={{ display: "inline-block", opacity: v, filter: v < 1 ? `blur(${7 * (1 - v)}px)` : undefined, color: melange(N.vif, N.encre, p(f, 1 + i * 3.4, 6, lin)) }}>{t}</span>; };
  return (<AbsoluteFill style={{ background: "#f7f8fa" }}><Plongee fin={z} d={12} x={1133} y={555} s={78} flou={0}><div style={{ ...abs(300, 180, 1320, 700), opacity: p(f, 0, 8, lin), background: "radial-gradient(50% 50% at 50% 46%, rgba(205,219,243,.72) 0%, rgba(218,230,250,.55) 38%, rgba(230,238,252,.3) 68%, rgba(247,248,250,0) 100%)" }} /><Grain o={0.04} />
    <div style={{ ...titre, position: "absolute", left: 0, right: 0, top: 480, height: 121, display: "flex", alignItems: "center", justifyContent: "center", gap: 29, fontSize: 84, fontWeight: 450, letterSpacing: "-0.035em" }}><span style={{ position: "relative", height: 99, display: "flex", alignItems: "center", padding: "0 10px 4px 8px", whiteSpace: "pre" }}>
      <span style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: `${b * 100}%`, background: "linear-gradient(90deg,#d5e4fe 0%,#a9c7fc 26%,#c3d8fd 52%,#dce8fe 78%,#eaf1ff 100%)" }}><AbsoluteFill style={{ opacity: q, background: "linear-gradient(90deg,#bdd4fd 0%,#cfe0fe 40%,#e7effe 100%)" }} /></span>
      <span style={{ position: "relative", width: 371.8 * (1 - q), overflow: "hidden", display: "flex", justifyContent: "flex-end", lineHeight: "95px" }}><span style={{ flex: "none" }}>{m("Et", 0)} {m("si", 1)} {m("c’était", 2)} </span></span>
      <span style={{ position: "relative", width: mix(23.7, 44, q), flex: "none" }}><span style={{ opacity: 1 - q }}>{m("f", 3)}</span><span style={{ position: "absolute", left: 0, opacity: q }}>F</span></span><span style={{ position: "relative" }}>{m("ait", 3)} {m("la", 4)} {m("nuit", 5)}</span><span style={{ position: "relative", width: 59.3 * (1 - q), overflow: "hidden", opacity: 1 - q, lineHeight: "95px" }}> {m("?", 6)}</span></span>
      <span style={{ opacity: Math.min(1, l * 2), transform: `scale(${mix(0.5, 1, l)}) rotate(${-50 * (1 - l)}deg)`, display: "flex" }}><Lune t={80} /></span></div></Plongee><Voile c={N.vif} o={p(f, z - 2.5, 2, lin)} /></AbsoluteFill>);
};

/* ───────── 6 : la barre s'ouvre (référence, 5,0 à 5,3 s) · 6 → 7 : elle se ramasse en zone de dépôt · 7 → 8 : la feuille jaillit (ramp, 3,3 à 3,9 s) · 8 → 9 : on plonge dans la bande bleue ───────── */
const ZONE: Cadre = { x: 620, y: 231, w: 680, h: 622, r: 9 };
const S4: React.FC = () => {
  const f = useF(), a = dans(7, 6), F = dans(8, 6), z = dans(9, 6), o = amorti(f, 2, 3), dx = 720 * (1 - p(f, 17, 25, E.doux)), cl = 64, m = p(f, a - 4, 10, E.milieu), net = 1 - p(f, a - 4, 5, lin);
  const barre: Cadre = { x: mix(720, -400 + dx, o), y: mix(500, 368, o), w: mix(480, 2070, o), h: mix(120, 378, o), r: mix(60, 86, o) }, c = (k: "x" | "y" | "w" | "h" | "r") => mix(barre[k], ZONE[k], m);
  const vol = p(f, a + 9, 14, E.arrivee), lache = p(f, F - 9, 4, E.chute), serre = 1 - 0.14 * p(f, F - 7, 8, (t) => t * t), s8 = 1 + 0.245 * freine(f, F, 4), k6 = freine(f, 0, 5);
  return (<Plongee fin={z} d={12} x={1040} y={771} s={16} flou={0}><Paysage nom="nuit" flou={13 + 14 * m} zoom={1.12 + 0.22 * k6} dy={190} /><Points o={0.36 * (1 - m)} />{m > 0 ? <AbsoluteFill style={{ opacity: p(f, a - 4, 9, lin) }}><Brume /></AbsoluteFill> : null}
    {f > 2 && m < 1 ? <div style={{ ...abs(c("x"), c("y"), c("w"), c("h")), borderRadius: c("r"), opacity: p(f, 2, 3, lin), background: `rgba(${[mix(255, 206, m), mix(255, 216, m), mix(255, 232, m)].map(Math.round).join(",")},${mix(0.47, 0.7, m)})`, boxShadow: `inset 0 0 0 1.5px rgba(255,255,255,${0.55 * (1 - m)}), 0 30px 70px rgba(20,32,52,${0.2 * (1 - m)})`, backdropFilter: m < 0.6 ? "blur(20px)" : undefined }}><div style={{ position: "absolute", left: 33 * o, right: 33 * o, top: 32 * o, height: mix(120, 218, o), borderRadius: 60, background: "#fafbfe", opacity: net }} /></div> : null}
    {m > 0 && m < 1 ? <ZoneMots cx={c("x") + c("w") / 2} cy={c("y") + c("h") / 2} o={p(f, a - 1, 6, lin)} /> : null}
    {net > 0 && f > 6 ? <AbsoluteFill style={m > 0 ? { clipPath: `inset(${c("y")}px ${1920 - c("x") - c("w")}px ${1080 - c("y") - c("h")}px ${c("x")}px round ${c("r")}px)` } : undefined}><AbsoluteFill style={net < 1 ? { opacity: net, filter: `blur(${10 * (1 - net)}px)`, transform: `translateX(${c("x") + c("w") - barre.x - barre.w}px)` } : undefined}>
      <div style={{ ...titre, position: "absolute", left: -85.3 + dx, top: 468, fontSize: 79, fontWeight: 500 }}><Saisie de={8} cad={0.95}>Préparez le travail de demain matin</Saisie></div>
      <div style={{ ...titre, ...abs(1196 + dx, 437, 396, 145), borderRadius: 34, background: "linear-gradient(180deg,#33343b,#25262b)", color: "#fff", display: "grid", placeItems: "center", fontSize: 55, boxShadow: "0 10px 22px rgba(20,24,34,.25)", transform: `scale(${1 - 0.05 * appui(f, cl)})` }}>Confier</div>
      <div style={{ ...titre, position: "absolute", right: 1920 - 1452 - dx, top: 660, display: "flex", gap: 58, fontSize: 42, fontWeight: 500, color: "#4a4e55" }}>{([[MessageSquare, "Demandes"], [FileText, "Factures"], [UserRoundCheck, "Clients"]] as const).map(([I, t]) => <span key={t} style={{ display: "flex", alignItems: "center", gap: 14 }}><I size={38} strokeWidth={2} />{t}</span>)}</div>
      <Ondes2 x={1394} y={510} r={120} c={cl} /><Fleche {...suivre(f, [{ f: 24, x: 1770, y: 1120 }, { f: 44, x: 1440, y: 534 }], E.recul)} t={86} /></AbsoluteFill></AbsoluteFill> : null}
    {m >= 1 && f < F ? <AbsoluteFill><Depot nu z={serre} o={p(f, a + 5, 6, lin)} bleu={p(f, a + 18, 4, lin)} fx={(1 - vol) * 60} fy={(1 - vol) * 520} fs={1 - lache} /></AbsoluteFill> : null}
    {f >= F ? <AbsoluteFill style={{ opacity: p(f, F - 0.8, 3, lin), transform: `scale(${s8})`, transformOrigin: "967px 430px" }}><Feuille nu lu={p(f, F + 13, 8, E.doux)} note={p(f, F + 22, 8, E.arrivee)} /></AbsoluteFill> : null}
    <Voile c={N.vif} o={1 - p(f, -1, 5, lin)} /></Plongee>);
};

/* ───────── 9 et 10 : la carte arrive nette sur « 0 », le compte part sept images après (northline, 1,1 à 2,8 s) · 10 → 11 : elle se tasse en une fiche, les autres en jaillissent (bond, 6,7 s) ───────── */
const CARTE_NUIT: Cadre = { x: 560, y: 200, w: 800, h: 680, r: 52, o: "0 0 0 3px #4f86f3, 0 44px 90px rgba(30,64,140,.26)" }, FICHE: Cadre = { x: 1010, y: 372, w: 560, h: 224, r: 43, bleu: true, o: SORT };
const AUTRES = [[1470, -96, 540, 7, 3], [1250, 128, 520, 0, 1], [760, 634, 540, 0, 4], [430, 900, 600, 7, 2]] as const;
const S5: React.FC = () => {
  const f = useF(), a = 9, M = dans(11, 9), z = dans(12, 9), e = p(f, a - 2, 30, E.jet), s = mix(0.8 - 0.1 * freine(f, 2, 4), 1, p(f, a, 28, E.doux)), t = p(f, M - 3, 10, E.milieu), d = Math.max(0, f - (M + 5)), gx = 26 - 1.05 * d, gy = -44 + 1.75 * d;
  const cible: Cadre = { ...FICHE, x: FICHE.x + gx, y: FICHE.y + gy }, lune = p(f, a + 11, 11, E.arrivee), nuit = p(f, M - 3, 9, lin);
  return (<><Ciel /><Voile c="#cfe0fe" o={1 - p(f, -2, 5, lin)} />{nuit > 0 ? <AbsoluteFill style={{ opacity: nuit }}><Paysage nom="nuit" flou={26} zoom={1.3} dy={230 - 0.3 * d} /><Points o={0.24} /></AbsoluteFill> : null}
    {t <= 0 ? <Vient de={-1.5} d={3}><Atelier nu e={e} s={s} /></Vient> : null}
    {t > 0 ? AUTRES.map(([x, y, w, fl, n], i) => { const u = amorti(f, M + 2 + [1, 0, 0, 1][i] * 1.5, 3.2); return u <= 0 ? null : <Fiche key={n} n={n} x={mix(1290 - w / 2, x, u) + gx} y={mix(484 - w * 0.2, y, u) + gy} w={w} o={Math.min(1, u * 3)} flou={mix(10, fl, u)} />; }) : null}
    {t > 0 ? <Relais a={CARTE_NUIT} b={cible} t={t} ca cb A={<Atelier nu e={1} s={1} />} B={<Fiche n={0} x={FICHE.x + gx} y={FICHE.y + gy} w={560} bleu />} /> : null}
    {f < M + 2 && lune > 0 ? <AbsoluteFill style={{ opacity: Math.min(1, lune * 2) * (1 - t), filter: t > 0 ? `blur(${14 * t}px)` : undefined, transform: `scale(${s})` }}><div style={{ position: "absolute", left: 1188, top: 250, transform: `translateY(${46 * (1 - lune)}px) scale(${0.62 + 0.38 * lune}) rotate(${-24 * (1 - lune)}deg)` }}><Relief t={350} /></div></AbsoluteFill> : null}
    {f >= M ? <><Dites lignes={[["Vous dormez,"]]} de={M + 6} y={150} t={84} pas={1} c={blanc} teinte={clair} bloc={false} ombre={ombre} style={{ left: 122, right: "auto", textAlign: "left" }} /><div style={{ ...titre, position: "absolute", left: 122, top: 260, fontFamily: PIXEL, fontWeight: 400, fontSize: 66, letterSpacing: "-0.045em", color: blanc, textShadow: ombre }}><Saisie de={M + 15} cad={0.9}>le travail avance</Saisie></div></> : null}
    <Maree a={z - 13} /></>);
};

/* ───────── 12 : la roue tourne et s'arrête · 12 → 13 : le signe se détache et devient la tuile (référence, 11,63 à 11,93 s) · 13 → 14 : LE JOUR SE LÈVE ───────── */
const ROUE = [UserRoundCheck, MessageSquare, FileText, Mail], NOMS = ["Clients", "Demandes", "Factures lues", "Messages"], OMEGA = [..."Omega"];
const S6: React.FC = () => {
  const f = useF(), g = dans(13, 12) - 9, T = dans(13, 12), I = dans(14, 12), z = dans(15, 12), t = f - I;
  const tour = 5 * (1 - p(f, 5, 25, E.arrivee)), v = p(f, 24, 6, lin), sort = p(f, g + 3.5, 4.5, lin), sortT = p(f, g, 4, lin), nuit = p(f, g + 1, 8, lin), d = p(f, g, 9, E.doux), u = (f - T) / (I - T), k = p(f, T - 4, I - T + 4, E.doux);
  const r = p(t, 3, 10, E.doux), w = mix(228, 808, amorti(t, 4, 2.8)), h = mix(228, 194, p(t, 4, 5, E.jet)), ty = f < T ? mix(598, 214, d) : mix(214, 540, chute(u)), tt = f < T ? mix(114, 228, d) : mix(228, 120, r), bal = Math.max(0, 1 - Math.max(0, u)) * d;
  const vol = f < T ? d : 1 - r, posee = t >= 13;
  return (<>
    {nuit > 0 && t < 18 ? <><Paysage nom="nuit" flou={mix(34, 9, k)} zoom={mix(1.25, 1, k)} dy={mix(215, 0, k)} /><Voile c="linear-gradient(180deg,rgba(9,28,82,.55),rgba(9,28,82,.36))" o={mix(1, 0.5, k)} /></> : null}
    <LeJour t={t}><Paysage nom="matin" trame /></LeJour><Ondes t={t} />
    {nuit < 1 ? <AbsoluteFill style={{ background: "#fcfcfe", opacity: 1 - nuit }}><AbsoluteFill style={{ opacity: p(f, 0, 8, lin) }}><div style={{ ...abs(420, 400, 560, 420), borderRadius: "50%", background: "rgba(80,150,250,.13)", filter: "blur(90px)" }} /><div style={{ ...abs(1000, 300, 640, 460), borderRadius: "50%", background: "rgba(80,150,250,.1)", filter: "blur(100px)" }} /></AbsoluteFill><Grain /></AbsoluteFill> : null}
    {sortT < 1 ? <AbsoluteFill style={sortT > 0 ? { opacity: 1 - sortT, filter: `blur(${12 * sortT}px)`, transform: `translateY(${-16 * sortT}px)` } : undefined}><Dites lignes={[["Tout sera prêt"], [{ mot: "à votre arrivée.", c: N.accent }]]} de={-1.5} cad={4} y={64} t={70} pas={1.11} c={N.encre} blocReste /></AbsoluteFill> : null}
    {sort < 1 ? <AbsoluteFill style={sort > 0 ? { opacity: 1 - sort, filter: `blur(${12 * sort}px)`, transform: `translateY(${34 * sort}px)` } : undefined}>
      <AbsoluteFill style={{ opacity: p(f, 1, 6, lin) }}><div style={{ ...abs(672, 520, 756, 158), borderRadius: 46, background: "linear-gradient(90deg,rgba(236,243,255,.95),rgba(248,250,255,.96) 40%,rgba(236,243,255,.95))", boxShadow: "inset 0 0 0 1.5px #fff, 0 26px 56px rgba(60,80,140,.18), 0 3px 10px rgba(60,80,140,.08)" }}><span style={{ ...abs(163, 0, 2, 158), background: "rgba(255,255,255,.9)" }} /><Moon size={60} strokeWidth={1.7} color="#8b929c" style={{ position: "absolute", left: 52, top: 49 }} /><span style={{ ...abs(134, 76, 92, 5), backgroundImage: "radial-gradient(circle at 2.500px 2.500px,#7aa6f5 0 1.700px,transparent 2.200px)", backgroundSize: "9px 5px" }} /><span style={{ ...abs(134 + ((f * 2.6) % 82), 73, 11, 11), borderRadius: 9, background: N.vif, boxShadow: "0 0 12px rgba(47,116,245,.7)" }} /><div style={{ ...abs(376, 0, 372, 158), overflow: "hidden" }}>{Array.from({ length: 11 }, (_, i) => { const e = i - 2 - tour; return Math.abs(e) >= 1 ? null : <div key={i} style={{ ...titre, ...abs(6, 52 + e * 120), fontSize: 54, fontWeight: 600, opacity: 1 - Math.abs(e), color: melange("#8b929c", N.encre, i === 2 ? v : 0) }}>{NOMS[i % 4]}</div>; })}</div></div>
        {Array.from({ length: 11 }, (_, i) => { const e = i - 2 - tour, q = Math.min(4, Math.abs(e)), J = ROUE[i % 4], s = mix(114, 104, Math.min(1, q)), b = Math.floor(q), y = (l: number[]) => mix(l[b], l[Math.min(4, b + 1)], q - b); return q >= 4 || (i === 2 && f >= g) ? null : <span key={i} style={{ ...abs(960 - s / 2, 598 - s / 2 + e * 149, s, s), borderRadius: s, background: "#fff", display: "grid", placeItems: "center", opacity: y([1, 0.86, 0.5, 0.25, 0]) * (i < 2 ? 1 - p(f, g - 1, 3, lin) : 1), filter: q > 0.05 ? `blur(${y([0, 0.8, 2.4, 4, 6])}px)` : undefined, boxShadow: "0 12px 28px rgba(50,70,120,.18)" }}><J size={s * 0.47} strokeWidth={2.1} color={melange("#8b929c", N.vif, i === 2 ? v : 0)} /></span>; })}</AbsoluteFill></AbsoluteFill> : null}
    {f >= T - 3 && t < 2 ? <AbsoluteFill style={{ opacity: p(f, T - 3, 8, lin) * (1 - p(t, 0, 2, lin)), transform: `translateY(${ty - 376}px)` }}>{Array.from({ length: 70 }, (_, i) => { const y = 252 - 200 * random(`y${i}`) ** 1.5, e = 1 - (252 - y) / 235, x = 960 + 62 * (random(`x${i}`) - 0.5) * e; return <span key={i} style={{ ...abs(Math.round(x / 7) * 7, Math.round(y / 7) * 7, 6, 6), background: i % 3 ? "#5b97ff" : "#a9c9ff", opacity: 0.9 * e * e * (0.55 + 0.45 * random(`s${i}-${Math.floor(f / 2)}`)) }} />; })}</AbsoluteFill> : null}
    {u > 0.45 && t < 5 ? <div style={{ ...abs(960 - 230 * u, 616, 460 * u, 66), borderRadius: "50%", background: "rgba(150,190,255,.42)", filter: "blur(26px)", opacity: p(u, 0.45, 0.5, lin) * (1 - p(t, 0, 5, lin)) }} /> : null}
    {t > 3 ? <Part a={z - 6} d={5} s={1.05}><AbsoluteFill style={{ opacity: p(t, 10, 7, lin) }}><AnneauxPoses /></AbsoluteFill></Part> : null}
    {f >= z - 6 ? <Eveil u={f - z + 6} /> : t > 3 ? <>
      <div style={{ ...abs(960 - w / 2, 539 - h / 2, w, h), borderRadius: h / 2, opacity: p(t, 4, 2, lin), background: "linear-gradient(180deg,rgba(255,255,255,.68),rgba(248,250,244,.56))", backdropFilter: "blur(20px) saturate(1.2)", boxShadow: "inset 0 0 0 1.5px rgba(255,255,255,.75), 0 26px 60px rgba(40,60,50,.2)" }} />
      <div style={{ ...titre, ...abs(556, 442, 808, 194), display: "flex", alignItems: "center", justifyContent: "center", gap: 32, fontSize: 122 }}><span style={{ display: "flex", opacity: posee ? 1 : 0 }}><Tuile t={120} /></span><span>{OMEGA.map((c, i) => { const q = p(t, 11 + i * 1.6, 3, lin); return <span key={i} style={{ opacity: q }}>{c}</span>; })}</span><span style={{ display: "flex", opacity: p(t, 20, 3, lin), transform: `scale(${mix(0.6, 1, p(t, 20, 8, E.arrivee))})` }}><Badge t={54}>6 h</Badge></span></div></> : null}
    {f >= g && !posee ? <TuileVol x={mix(960, 669, r)} y={ty} t={tt} r={mix(f < T ? mix(0.5, 0.22, d) : 0.22, 0.2, r)} rx={22 * bal * Math.cos(u * 4.2)} ry={-15 * bal * Math.cos(u * 5)} rz={-7 * bal * Math.cos(u * 6)} volume={vol} halo={vol} face={f < T ? <AbsoluteFill style={{ background: "#fff", display: "grid", placeItems: "center", opacity: 1 - p(f, g + 1, 4, lin) }}><FileText size={tt * 0.47} strokeWidth={2.1} color={N.vif} /></AbsoluteFill> : undefined} /> : null}</>);
};
const AnneauxPoses: React.FC = React.memo(() => { const o: React.ReactNode[] = []; for (let j = 0; j < 40; j++) for (let i = 0; i < 100; i++) { const x = 252 + i * 14.16, y = 262 + j * 14.16, dx = (x - 960) / 640, dy = (y - 540) / 252, r = Math.hypot(dx, dy), a = Math.abs(dx) / Math.max(r, 0.01), v = Math.exp(-(((r - 0.9) / 0.13) ** 2)) * Math.min(1, Math.max(0, (a - 0.22) / 0.5)); if (v > 0.07) o.push(<circle key={`${i}-${j}`} cx={x} cy={y} r={5.7 * Math.sqrt(v)} fill="#2a6cf0" opacity={0.22 + 0.6 * v} />); } return <svg width="1920" height="1080" style={{ position: "absolute" }}>{o}</svg>; });

/* ───────── 15 à 25 : le matin. Une seule carte, qui change de taille d'un plan à l'autre ───────── */
const HALO = "0 24px 60px rgba(47,116,245,.30), 0 2px 8px rgba(47,116,245,.12)";
const R15: Cadre = { x: 370, y: 400, w: 1180, h: 206, r: 54, o: "0 7px 18px rgba(30,48,80,.13)" }, R17: Cadre = { x: 500, y: 320, w: 920, h: 388, r: 46 }, R18: Cadre = { x: 480, y: 236, w: 960, h: 640, r: 44 }, R20: Cadre = { x: 548, y: 214, w: 824, h: 824, r: 412, o: "0 40px 110px -10px rgba(30,48,80,.24)" };
const R21: Cadre = { x: 204, y: 420, w: 989, h: 169, r: 89, o: "0 27px 68px -19px rgba(30,48,80,.2)" }, R21R: Cadre = { x: 753, y: 635, w: 963, h: 169, r: 89, bleu: true, o: SORT }, R22: Cadre = { x: 420, y: 344, w: 1080, h: 372, r: 50 }, R23: Cadre = { x: 134, y: 512, w: 1866, h: 216, r: 34, bleu: true, o: SORT }, R24: Cadre = { x: -1881, y: 326, w: 3695, h: 428, r: 67, bleu: true, o: SORT }, R25: Cadre = { x: 656, y: 455, w: 608, h: 170, r: 85, o: HALO };
const NOEUDS: [string, number, 1 | -1][] = [["12 factures", 76, -1], ["17 messages", 1454, 1]];
/** Le paysage du jour monte et se met au point pendant que la carte sort par le haut (référence, 31,55 à 31,95 s). Le geste enjambe la coupe. */
const Leve: React.FC<{ u: number }> = ({ u }) => { const o = 1 - p(u, 0.15, 0.6, lin); return <><Paysage nom="jour" flou={Math.max(0.01, 56 * (1 - u))} zoom={mix(1.3, 1, u)} dx={mix(46, 0, u)} dy={mix(225, 0, u)} />{u > 0.72 ? <AbsoluteFill style={{ opacity: p(u, 0.72, 0.24, lin) }}><Paysage nom="jour" trame zoom={mix(1.3, 1, u)} dx={mix(46, 0, u)} dy={mix(225, 0, u)} /></AbsoluteFill> : null}<AbsoluteFill style={{ opacity: o, background: `linear-gradient(180deg,${HAUT} 0%,rgba(241,245,252,.98) 36%,rgba(241,246,252,.58) 66%,rgba(240,246,248,.34) 100%)` }} /></>; };
const S7: React.FC = () => {
  const f = useF(), [a16, a17, a18, a20, a21, a22, a23, a24, a25, z] = [16, 17, 18, 20, 21, 22, 23, 24, 25, 26].map((n) => dans(n, 15));
  const k1 = p(f, a16 - 9, 22, elan) - p(f, a17 - 5, 24, E.milieu), s1 = 3.1 ** k1, k2 = p(f, a24 - 9, 22, elan), s2 = 1.98 ** k2, c16 = a16 + 25, c22 = a23 - 9, pres = f >= a16 && f < a17 + 4;
  const r = (a: number, d = 10) => p(f, a - 2, d, E.milieu), t17 = p(f, a17 + 1, 13, E.milieu), t18 = r(a18), t20 = r(a20), t21 = r(a21), t22 = r(a22), t23 = r(a23), t25 = p(f, a25 - 3, 11, E.milieu), leve = p(f, z - 9, 18, E.milieu), monte = part(f, z + 1, 11);
  const fle = suivre(f, [{ f: 12, x: 1720, y: 1130, t: 64 }, { f: 34, x: 1424, y: 524, t: 64 }], E.recul), X = (x: number) => 1500 + (x - 1500) * s1, Y = (y: number) => 470 + (y - 470) * s1, va = p(f, a17 + 2, 16, E.recul);
  const fl2 = suivre(f, [{ f: a22 + 14, x: 1690, y: 1120 }, { f: c22 - 4, x: 1396, y: 634 }], E.recul);
  return (<>{leve > 0 ? <Leve u={leve} /> : <Clairiere dx={mix(-46, 46, Math.min(1, f / (z - 9)))} />}{f < 9 ? <Vers15 /> : null}
    {/* 15, 16, 17 : on entre dans le bouton, on clique, on ressort sur la liste. Même zoom, aucune coupe. */}
    {f < 5 ? <Eveil u={f + 6} /> : t18 <= 0 ? <AbsoluteFill style={{ transform: s1 === 1 ? undefined : `scale(${s1})`, transformOrigin: "1500px 470px" }}><Relais a={R15} b={R17} t={t17} A={<Avis x={370} y={400} pres={pres} pile={1 - p(f, a17 - 4, 5, lin)} tire={p(f, 5, 7, E.arrivee)} appui={appui(f, c16)} />} B={<Prepare x={500} y={320} t={f - a17 + 2} />} /></AbsoluteFill> : null}
    <Voile c={`linear-gradient(180deg,${HAUT} 0,${HAUT} 186px,rgba(241,245,252,0) 224px)`} o={Math.min(1, k1 * 3)} />
    <Balaye de={3} a={a16 - 4}><Titre>Le matin, vous ouvrez Omega</Titre></Balaye><Balaye de={a16 - 2} a={a17 - 1}><Titre>Un clic suffit</Titre></Balaye>
    <Balaye de={a17 + 1} a={a18 - 3}><Titre><Dans icone={<Tuile t={50} style={{ boxShadow: "none" }} />}>Omega</Dans>a préparé <Mot>29 éléments</Mot></Titre></Balaye>
    <Ondes2 x={1180} y={572} r={196} c={c16} fort />{f > 12 && va < 1 ? <AbsoluteFill style={{ opacity: 1 - p(va, 0.5, 0.5, lin) }}><Fleche x={X(fle.x) + 190 * va} y={Y(fle.y) + 330 * va} t={mix(64, 120, Math.max(0, k1))} /></AbsoluteFill> : null}
    {/* 18 à 22 : la même carte, quatre contenus. Aucun moment vide : seul le chiffre, la courbe ou le bouton bouge encore quand elle s'arrête. */}
    {t18 > 0 && t20 <= 0 ? <Relais a={R17} b={R18} t={t18} A={<Prepare x={500} y={320} />} B={<Total x={480} y={236} t={f - a18} />} /> : null}
    {t20 > 0 && t21 <= 0 ? <Relais a={R18} b={R20} t={t20} cb A={<Total x={480} y={236} />} B={<Roue20 choix={-0.5 * (1 - p(f, a20 + 1, 13, E.recul))} />} /> : null}
    {t21 > 0 && t22 <= 0 ? <Relais a={R20} b={R21} t={t21} ca cb A={<Roue20 choix={0} />} B={<Reponses t={f - a21 - 1} />} /> : null}
    {t22 > 0 && t23 <= 0 ? <>{t22 < 1 ? <AbsoluteFill style={{ opacity: 1 - Math.min(1, t22 * 2.2), filter: `blur(${14 * t22}px)` }}><div style={{ clipPath: "inset(0 0 470px 0)", position: "absolute", inset: 0 }}><Reponses t={99} /></div></AbsoluteFill> : null}<Relais a={R21R} b={R22} t={t22} ca cb A={<Reponses t={99} />} B={<Accord x={420} y={344} t={f - a22 + 4} appui={appui(f, c22)} />} /></> : null}
    <Balaye de={a18 - 1} a={a20 - 3}><Titre>Le travail, heure par heure</Titre></Balaye><Balaye de={a20 - 1} a={a21 - 3}><Titre>Chacun a fait sa part</Titre></Balaye>
    <Balaye de={a21 - 1} a={a22 - 3}><Titre>Chaque réponse est rédigée</Titre></Balaye><Balaye de={a22 - 1} a={a23 - 3}><Titre>Rien ne part <Mot>sans vous</Mot></Titre></Balaye>
    <Ondes2 x={1311} y={611} r={92} c={c22} />{f > a22 + 14 && f < a23 + 3 ? <AbsoluteFill style={{ opacity: 1 - p(f, a23 - 3, 5, lin) }}><Fleche x={fl2.x} y={fl2.y} t={64} /></AbsoluteFill> : null}
    {/* 23, 24 : la carte validée devient une ligne, le tableau s'ouvre autour d'elle, puis on entre dedans */}
    {t23 > 0 && f < a25 + 2 ? <AbsoluteFill style={{ opacity: 1 - p(f, a25 - 3, 4, lin), filter: f > a25 - 3 ? `blur(${7 * p(f, a25 - 3, 4, lin)}px)` : undefined, transform: s2 === 1 ? undefined : `scale(${s2})`, transformOrigin: "2190px 702px" }}>{t23 < 1 ? <Relais a={R22} b={R23} t={t23} ca cb A={<Accord x={420} y={344} />} B={<Registre />} /> : <Ouvre q={p(f, a23 + 7, 13, E.doux)} seule={t25 <= 0} />}</AbsoluteFill> : null}
    {/* 25 : la ligne se referme sur le nom, les deux pilules sortent de derrière ; puis tout monte */}
    {t25 > 0 ? <AbsoluteFill style={monte > 0 ? { transform: `translateY(${-980 * monte}px)` } : undefined}><Liens f={f - a25 - 10} fin={z - a25 - 10 - 15} />{t25 < 1 ? <Relais a={R24} b={R25} t={t25} ca cb A={<div style={{ position: "absolute", inset: 0, transform: "scale(1.98)", transformOrigin: "2190px 702px" }}><Registre /></div>} B={<Coeur />} /> : <Coeur />}
      <div style={{ position: "absolute", inset: 0 }}><Balaye de={a25 + 1}><Titre y={114} t={62}><span>Tout est prêt. Vous <Mot>validez.</Mot></span></Titre></Balaye></div></AbsoluteFill> : null}</>);
};
/** Le matin blanchit derrière l'avis, pendant la seconde moitié de son mouvement (référence, 15,22 à 15,55 s). */
const Vers15: React.FC = () => { const f = useF(); return <AbsoluteFill style={{ opacity: 1 - p(f, 0, 7, lin) }}><Paysage nom="matin" trame flou={12 * p(f, 0, 6, lin)} /></AbsoluteFill>; };
/** 14 → 15 : la pastille devient l'avis. Un seul cadre et un seul logo, qui glisse à gauche ; « Omega » laisse sa place à la phrase, « 6 h » au bouton. 11 images à cheval sur la coupe. */
const Eveil: React.FC<{ u: number }> = ({ u }) => { const t = p(u, 0, 11, E.milieu), x = mix(556, 370, t), w = mix(808, 1180, t), h = mix(194, 206, t), y = mix(539, 503, t) - h / 2, T = mix(120, 112, t), tx = mix(53, 48, t), b = Math.min(1, t * 1.5);
  const part = Math.max(0, 1 - t / 0.5), vient = p(t, 0.3, 0.5, lin), sort: React.CSSProperties = { opacity: part, filter: part < 1 ? `blur(${12 * (1 - part)}px)` : undefined }, entre: React.CSSProperties = { opacity: vient, filter: vient < 1 ? `blur(${12 * (1 - vient)}px)` : undefined }, milieu: React.CSSProperties = { position: "absolute", top: 0, height: h, display: "flex", alignItems: "center" };
  return (<div style={{ ...abs(x, y, w, h), borderRadius: mix(97, 54, t), background: `linear-gradient(180deg,rgba(255,255,255,${mix(0.68, 1, b)}),rgba(${mix(248, 255, b)},${mix(250, 255, b)},${mix(244, 255, b)},${mix(0.56, 1, b)}))`, backdropFilter: b < 1 ? "blur(20px) saturate(1.2)" : undefined, boxShadow: `inset 0 0 0 1.5px rgba(255,255,255,.75), 0 26px 60px rgba(40,60,50,${0.2 * (1 - t)}), 0 6px 20px -4px rgba(30,48,80,${0.12 * t})` }}>
    <Tuile t={T} style={{ position: "absolute", left: tx, top: (h - T) / 2, boxShadow: `0 7px 26px rgba(47,116,245,${0.28 * (1 - t)})` }} />
    {part > 0 ? <><div style={{ ...titre, ...milieu, ...sort, left: tx + T + 32, fontSize: 122 }}>Omega</div><div style={{ ...milieu, ...sort, right: 53 }}><Badge t={54}>6 h</Badge></div></> : null}
    {vient > 0 ? <><div style={{ ...milieu, ...entre, left: tx + T + 34 }}><Phrase15 /></div><div style={{ ...milieu, ...entre, right: 54 }}><Bouton15 /></div></> : null}</div>); };
const Roue20: React.FC<{ choix: number }> = ({ choix }) => <div style={{ position: "absolute", left: 0, right: 0, top: 206, display: "grid", placeItems: "center" }}><Agents R={368} choix={choix} /></div>;
const Reponses: React.FC<{ t: number }> = ({ t }) => <Bulles x={204} y={420} k={1.35} q="Pouvez-vous m’envoyer un devis ?" r="Bonjour, voici notre devis D-0314." t={t} />;
/** Le tableau s'ouvre vers le haut et le bas à partir de la ligne bleue (y 512 à 728). */
const Ouvre: React.FC<{ q: number; seule: boolean }> = ({ q, seule }) => { const h = mix(512, 190, q), b = mix(728, 928, q); return (<>
  {q < 1 ? <><div style={{ ...abs(214, h, 1960, b - h), borderRadius: "48px 0 0 48px", boxShadow: RELIEF }} /><AbsoluteFill style={{ clipPath: `inset(${h}px 0 ${1080 - b}px 214px round 48px 0 0 48px)` }}><Registre trou /></AbsoluteFill></> : <Registre trou />}{seule ? <Registre seule /> : null}</>); };
const Coeur: React.FC = () => <div style={{ ...titre, ...abs(656, 455, 608, 170), borderRadius: 85, ...(React.useContext(Nu) ? null : { background: "#fff", boxShadow: HALO }), display: "flex", alignItems: "center", justifyContent: "center", gap: 26, fontSize: 78 }}><Tuile t={106} />Omega<Badge t={38}>29</Badge></div>;
const Liens: React.FC<{ f: number; fin: number }> = ({ f, fin }) => { const u = NOEUDS.map((_, i) => amorti(f, i * 5, 3.6) * (1 - p(f, fin + i * 1.5, 7, E.sortie))); return (<>
  <svg width="1920" height="1080" style={{ position: "absolute" }}><defs><filter id="lu" filterUnits="userSpaceOnUse" x="0" y="300" width="1920" height="480"><feGaussianBlur stdDeviation="9" /></filter></defs>{NOEUDS.map(([n, x, s], i) => { const px = mix(765, x, u[i]), x1 = s < 0 ? px + 384 : px + 6, x0 = 960 + s * 300; if (u[i] < 0.6 || (s < 0 ? x1 >= x0 : x1 <= x0)) return null; const d = `M${x0},540 L${x1},540`; return <g key={n} fill="none" opacity={p(u[i], 0.6, 0.35, lin)}><path d={d} stroke="#8ea6d4" strokeWidth="2.6" opacity=".8" />{[0, 0.42].map((b) => { const v = 1 - ((f * 0.022 + b + i * 0.1) % 1); return <g key={b} opacity={Math.min(1, 6 * v, 6 * (1 - v))}><path d={d} pathLength={1} stroke="#2f74f5" strokeWidth="6.5" strokeLinecap="round" strokeDasharray=".22 2" strokeDashoffset={-v} opacity=".5" /><path d={d} pathLength={1} stroke="#5b93fa" strokeWidth="36" strokeLinecap="round" strokeDasharray=".001 2" strokeDashoffset={-v} filter="url(#lu)" opacity=".5" /><path d={d} pathLength={1} stroke="#2263e6" strokeWidth="16" strokeLinecap="round" strokeDasharray=".001 2" strokeDashoffset={-v} /><path d={d} pathLength={1} stroke="#fff" strokeWidth="6" strokeLinecap="round" strokeDasharray=".001 2" strokeDashoffset={-v} /></g>; })}</g>; })}</svg>
  {NOEUDS.map(([n, x], i) => u[i] <= 0 ? null : <div key={n} style={{ ...titre, ...abs(mix(765, x, u[i]), 469, 390, 142), borderRadius: 71, background: "linear-gradient(180deg,#fff,#fafbfc)", boxShadow: "0 14px 34px rgba(40,52,70,.13), 0 1px 4px rgba(40,52,70,.08)", display: "grid", placeItems: "center", fontSize: 56, color: "#5d626b", transform: `scale(${mix(0.8, 1, u[i])})` }}>{n}</div>)}</>); };

/* ───────── 26 et 27 : le paysage finit de monter, la phrase s'écrit ; elle laisse la place au nom (référence, 34,2 à 35,0 s) ───────── */
const S8: React.FC = () => {
  const f = useF(), a = dans(27, 26), leve = p(f, -9, 18, E.milieu), q = p(f, a - 3, 6, lin) * (1 - p(f, a + 5, 9, lin)), dy = -26 * p(f, a - 2, 22, E.doux), b = p(f, a + 9, 10, E.arrivee);
  return (<>{leve < 1 ? <Leve u={leve} /> : <><Paysage nom="jour" trame dy={dy} />{q > 0 ? <AbsoluteFill style={{ opacity: Math.min(1, q * 1.6) }}><Paysage nom="jour" flou={9 * q + 0.01} dy={dy} /></AbsoluteFill> : null}</>}
    <Part a={a - 3}><Dites lignes={[["La nuit, Omega prépare."], ["Le matin, vous validez."]]} de={1} cad={5} y={196} t={84} pas={1.1} c={N.encre} blocReste /></Part>
    <Vient de={a + 1}><div style={{ ...titre, position: "absolute", left: 0, right: 0, top: 108, height: 110, display: "flex", alignItems: "center", justifyContent: "center", gap: 22, fontSize: 96 }}><Tuile t={92} />Omega</div></Vient>
    <Vient de={a + 6}><div style={{ ...titre, position: "absolute", left: 0, right: 0, top: 250, textAlign: "center", fontSize: 58, fontWeight: 500, letterSpacing: "-0.035em" }}>omegaai.fr</div></Vient>
    {b > 0 ? <div style={{ ...titre, ...abs(960 - 275 * mix(0.5, 1, b), 392, 550 * mix(0.5, 1, b), 138), overflow: "hidden", opacity: Math.min(1, b * 3), borderRadius: 69, background: "linear-gradient(180deg,#4585f8,#2a6cf0)", boxShadow: "inset 0 0 0 2px rgba(255,255,255,.4), inset 0 3px 10px rgba(255,255,255,.25), 0 22px 46px rgba(30,70,150,.3)", color: "#fff", display: "grid", placeItems: "center", fontSize: 52 }}><span style={{ opacity: p(f, a + 9, 4, lin) }}>Réserver un appel</span></div> : null}</>);
};

/** Les huit scènes : [premier plan, dernier plan, scène]. */
const SCENES: [number, number, React.FC][] = [[1, 2, S1], [3, 3, S2], [4, 5, S3], [6, 8, S4], [9, 11, S5], [12, 14, S6], [15, 25, S7], [26, 27, S8]];
export const Film10: React.FC = () => <AbsoluteFill style={{ fontFamily: INTER, letterSpacing: "-0.018em", color: N.encre, whiteSpace: "nowrap", lineHeight: 1.2, fontWeight: 500, background: "#0b1a3e" }}><AvecCharte charte="nuit">{SCENES.map(([a, b, X]) => <Plan key={a} de={DEBUTS[a - 1]} duree={dans(b + 1, a)} nom={`plans ${a} à ${b}`}><X /></Plan>)}</AvecCharte></AbsoluteFill>;
