import { ArrowUp, Calendar, Check, Clock, FileText, Inbox, Mail, MessageCircle, MessageCircleWarning, Paperclip, Phone, Tag } from "lucide-react";
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { Morceau, Mots } from "../kit/Mots";
import { Curseur, Tuile } from "../kit/Objets";
import { Liste, Roue, S } from "../kit/Sobre";
import { Chute, Iris } from "../kit/Transitions";
import { AvecCharte, C, E, GEIST, melange, mix, p, useF } from "../kit/theme";

/**
 * FILM 3, « LES DEMANDES CLIENTS », calqué sur la référence 2. Elle n'a qu'une coupe franche : tout le reste se transforme.
 * Une seule carte blanche traverse le film et change de taille ; la pastille du titre glisse et change de contenu ; le fond se fond ou s'ouvre.
 * Le temps est celui du film entier (base 30, `useF`) : aucun plan n'est monté à part. Les passages sont écrits dans decoupages/3.md.
 * Teo, 22/12 au soir, devant le logiciel entier : « y a trop d'infos dessus, c'est compliqué, et la finition est nulle ». D'où la règle de ce fichier :
 * une carte blanche par image, une seule chose à lire, trois lignes au plus, un noir, deux gris, une seule touche de rouge, un seul bouton, noir.
 * Chaque carte part d'un composant 21st.dev, son numéro est écrit devant. Pas de menu, pas de pastille d'état, pas de tuile de couleur, pas de fenêtre en miniature.
 * Tout ce qui s'affiche vient de la démonstration publiée sur omegaai.fr (Atelier Bertin, dix demandes).
 */
const MONO: React.CSSProperties = { fontFamily: "Geist Mono", fontWeight: 500, letterSpacing: ".16em" };
/** Une seule police dans le film. Les pièces communes du kit écrivent leurs cartes en Fira : ici elles passent en Geist, comme les titres. Les légendes `mono` gardent la chasse fixe de la même famille. */
const UNE_POLICE = `.une *:not(.mono){font-family:${GEIST} !important}`;
const ROUGE = "#ee3d33", geist: React.CSSProperties = { fontFamily: GEIST, letterSpacing: "-0.035em", color: C.encre };
const A: React.FC<{ x: number; y: number; w?: number; h?: number; mono?: boolean; style?: React.CSSProperties; children?: React.ReactNode }> = ({ x, y, w, h, mono, style, children }) => <div className={mono ? "mono" : undefined} style={{ position: "absolute", left: x, top: y, width: w, height: h, ...style }}>{children}</div>;

/* ————— les fonds : trois en tout ————— */
/** La butte, son bureau vide et le téléphone rouge. `bas` descend la butte sous l'image. */
const Butte: React.FC<{ bas?: number; flou?: number; dx?: number; zoom?: number }> = ({ bas = 0, flou = 0, dx = 0, zoom = 1 }) => {
  const st: React.CSSProperties = { position: "absolute", inset: "-9%", width: "118%", height: "118%" };
  return <AbsoluteFill style={{ background: "#6f9fb0", overflow: "hidden" }}><Img src={staticFile("decor/accueil-ciel.webp")} style={st} /><Img src={staticFile("decor/accueil-sol.webp")} style={{ ...st, transform: `translate(${dx}px,${bas}px) scale(${zoom})`, transformOrigin: "50% 92%", filter: `saturate(.78) brightness(1.08)${flou ? ` blur(${flou}px)` : ""}` }} /></AbsoluteFill>;
};
/** Nuages et herbe. Net et tramé pour la révélation, très flou derrière les cartes. Le ciel est agrandi : de gros nuages, comme la référence. */
const Nuages: React.FC<{ flou?: number; trame?: boolean; ciel?: string; sol?: number }> = ({ flou = 0, trame, ciel = "none", sol = 0 }) => {
  const st: React.CSSProperties = { position: "absolute", inset: "-9%", width: "118%", height: "118%" };
  return (<AbsoluteFill style={{ background: "#7fa3b4", overflow: "hidden" }}><AbsoluteFill style={{ filter: flou ? `blur(${flou}px)` : undefined, transform: flou ? `scale(${1 + 0.0025 * flou})` : undefined }}>
    <Img src={staticFile("decor/cumulus-ciel.webp")} style={{ ...st, transform: ciel }} />{trame ? <Img src={staticFile("decor/cumulus-ciel-trame.webp")} style={{ ...st, transform: ciel }} /> : null}
    <Img src={staticFile("decor/nuages-sol.webp")} style={{ ...st, transform: `translateY(${sol}px)`, filter: trame ? "saturate(.66) sepia(.12) brightness(1.4) contrast(.92) drop-shadow(0 -4px 1px rgba(255,255,255,.92)) drop-shadow(0 -3px 1px rgba(255,255,255,.75))" : "saturate(.56) sepia(.1) brightness(1.3) contrast(.84)" }} />
  </AbsoluteFill></AbsoluteFill>);
};
const Papier: React.FC = () => <AbsoluteFill style={{ background: "#f3f2ee" }} />;

/* ————— la phrase ————— */
const Phrase: React.FC<{ m: Morceau[]; y: number; de: number; a?: number; taille?: number; clair?: boolean; opacite?: number; graisse?: number; mode?: "monte" | "balaye"; sortie?: "vague" | "flou" }> = ({ m, y, de, a, taille = 57, clair, opacite = 1, graisse = 600, mode, sortie }) => {
  const f = useF(); if (f < de || (a !== undefined && f > a + 14)) return null;
  return <div style={{ position: "absolute", left: 0, right: 0, top: y - taille * 0.58, display: "flex", justifyContent: "center", opacity: opacite, filter: clair ? "drop-shadow(0 2px 12px rgba(10,40,60,.26))" : undefined }}><Mots de={de} a={a} mode={mode} sortie={sortie} taille={taille} graisse={graisse} couleur={clair ? "#ffffff" : C.encre} morceaux={m} /></div>;
};
/** La place de la pastille dans la phrase : elle se dessine à part (<Pastille>), parce qu'elle survit à la phrase. */
const trou = (n: React.ReactNode, poids = 4): Morceau => ({ el: <span style={{ visibility: "hidden", display: "inline-flex" }}>{n}</span>, poids });
/** Le mot en pastille. */
const Past: React.FC<{ h?: number; children: React.ReactNode; w?: number; verre?: boolean; style?: React.CSSProperties }> = ({ h = 76, children, w, verre, style }) => (
  <span style={{ ...geist, height: h, width: w, padding: w ? 0 : `0 ${h * 0.34}px 0 ${h * 0.2}px`, borderRadius: h, display: "inline-flex", alignItems: "center", justifyContent: "center", gap: h * 0.17, margin: `0 ${h * 0.13}px`, fontSize: h * 0.52, fontWeight: 600, lineHeight: 1, whiteSpace: "nowrap", boxSizing: "border-box",
    ...(verre ? { color: "#fff", background: "linear-gradient(180deg,rgba(255,255,255,.26),rgba(255,255,255,.17))", boxShadow: "inset 0 0 0 1.5px rgba(255,255,255,.42), 0 12px 30px rgba(12,44,60,.14)", backdropFilter: "blur(10px)" } : { background: "#fff", boxShadow: "0 8px 24px rgba(20,24,30,.13), 0 1px 3px rgba(20,24,30,.07)" }), ...style }}>{children}</span>
);
/** Un canal : une icône au trait, grise. Jamais de carré de couleur. */
const Canal: React.FC<{ t: number; genre: "courriel" | "message" | "formulaire" | "appel"; c?: string }> = ({ t, genre, c = S.gris }) => { const I = { courriel: Mail, message: MessageCircle, formulaire: FileText, appel: Phone }[genre]; return <I size={t} color={c} strokeWidth={2} style={{ flex: "none" }} />; };
/** Des initiales, grises. */
const Rond: React.FC<{ nom: string; t: number }> = ({ nom, t }) => <span style={{ width: t, height: t, borderRadius: t, background: "#f0f0f0", color: S.gris, display: "grid", placeItems: "center", fontSize: t * 0.36, fontWeight: 600, letterSpacing: "-.02em", flex: "none" }}>{nom.split(" ").map((m) => m[0]).join("").slice(0, 2)}</span>;
/** Petite courbe rouge, la même du premier plan à la pastille. */
const COURBE = "M0 259 L210 242 L380 229 L500 210 L610 183 L800 160 L910 122 L1100 76 L1290 14 L1330 4";
const Trait: React.FC<{ w: number; e: number; point?: boolean }> = ({ w, e, point }) => <svg width={w} height={w * 0.2} viewBox="-10 -10 1360 280" style={{ overflow: "visible" }}><path d={COURBE} fill="none" stroke={ROUGE} strokeWidth={e} strokeLinecap="round" strokeLinejoin="round" />{point ? <circle cx={1330} cy={4} r={e * 1.15} fill={ROUGE} /> : null}</svg>;
const Coins: React.FC<{ g: string; d?: string }> = ({ g, d }) => (<><A mono x={63} y={1003} style={{ ...MONO, fontSize: 21, color: "#fff" }}>{g}</A>{d ? <div className="mono" style={{ position: "absolute", right: 63, top: 1003, ...MONO, fontSize: 21, color: "#fff" }}>{d}</div> : null}</>);

/* ————— les cartes ————— */
const OMBRE = "0 2px 6px rgba(10,20,30,.07), 0 44px 90px -30px rgba(10,24,30,.42)";
/** Un message (31788, « Notification Stack ») : un rond, un nom, une phrase, et rien d'autre. `k` : l'échelle. */
const Avis: React.FC<{ nom: string; children: React.ReactNode; k?: number; droite?: React.ReactNode }> = ({ nom, children, k = 1, droite }) => <div style={{ display: "flex", alignItems: "center", gap: 30 * k, height: 176 * k, padding: `0 ${44 * k}px`, boxSizing: "border-box" }}><Rond nom={nom} t={92 * k} /><div style={{ flex: 1, minWidth: 0 }}><div style={{ fontSize: 42 * k, fontWeight: 600, letterSpacing: "-.04em", lineHeight: 1.2 }}>{nom}</div><div style={{ fontSize: 37 * k, color: S.gris, marginTop: 5 * k, lineHeight: 1.25, whiteSpace: "nowrap" }}>{children}</div></div>{droite}</div>;
/** Le bouton : noir, un seul par image. */
const Noir: React.FC<{ h?: number; children: React.ReactNode }> = ({ h = 104, children }) => <span style={{ height: h, padding: `0 ${h * 0.46}px`, borderRadius: h * 0.27, background: S.noir, color: "#fafafa", display: "inline-flex", alignItems: "center", fontSize: h * 0.38, fontWeight: 600, letterSpacing: "-.03em", flex: "none" }}>{children}</span>;

/* ═════════════ LE MOUVEMENT ═════════════ */
const lin = (t: number) => t;
/** Apparaît en montant un peu, flou puis net ; repart en fondu. Rien n'est rendu hors de [de, a]. */
const Vue: React.FC<{ de: number; a?: number; d?: number; ds?: number; dy?: number; flou?: number; s0?: number; style?: React.CSSProperties; children?: React.ReactNode }> = ({ de, a = 1e9, d = 10, ds = 5, dy = 16, flou = 7, s0 = 1, style, children }) => {
  const f = useF(); if (f < de || f >= a + ds) return null;
  const t = p(f, de, d), o = p(f, de, d * 0.6, lin), q = p(f, a, ds, lin), b = flou * (1 - t) + flou * q;
  return <div style={{ position: "absolute", opacity: o * (1 - q), transform: `translateY(${(1 - t) * dy - q * dy * 0.5}px) scale(${mix(s0, 1, t)})`, filter: b > 0.3 ? `blur(${b}px)` : undefined, ...style }}>{children}</div>;
};
/** L'état de la forme blanche. o : blanc, v : verre, k : rouge de la tuile ; sy, sb, ss, sa : son ombre. */
type R = { x: number; y: number; w: number; h: number; r: number; o: number; v: number; k: number; sy: number; sb: number; ss: number; sa: number };
const R0: R = { x: 0, y: 0, w: 0, h: 0, r: 44, o: 1, v: 0, k: 0, sy: 44, sb: 90, ss: -30, sa: 0.42 };
const PETITE = { sy: 26, sb: 50, ss: 0, sa: 0.18 }, GRANDE = { sy: 44, sb: 90, ss: -30, sa: 0.42 };
/** Une suite d'étapes [départ, durée, arrivée] ; chacune part de là où en est la précédente. */
function etape<T extends Record<string, number>>(f: number, depart: T, pas: [number, number, Partial<T>, ((t: number) => number)?][]): T {
  let c = depart; for (const [de, d, v, e] of pas) { if (f < de) break; const t = p(f, de, d, e ?? E.recul), n: Record<string, number> = { ...c }; for (const q of Object.keys(v)) n[q] = mix(c[q], v[q] as number, t); c = n as T; } return c;
}
const Boite: React.FC<{ g: R; fond?: string; style?: React.CSSProperties; children?: React.ReactNode }> = ({ g, fond = "#fff", style, children }) => (
  <div style={{ ...geist, letterSpacing: "-.03em", color: S.encre, position: "absolute", left: g.x, top: g.y, width: g.w, height: g.h, borderRadius: g.r, boxShadow: `0 2px 6px rgba(10,20,30,${0.17 * g.sa}), 0 ${g.sy}px ${g.sb}px ${g.ss}px rgba(12,26,32,${g.sa})`, ...style }}>
    {g.v > 0.01 ? <div style={{ position: "absolute", inset: 0, borderRadius: g.r, opacity: g.v, background: "linear-gradient(180deg,rgba(255,255,255,.26),rgba(255,255,255,.17))", boxShadow: "inset 0 0 0 1.5px rgba(255,255,255,.42)", backdropFilter: "blur(14px)" }} /> : null}
    {g.o > 0.01 ? <div style={{ position: "absolute", inset: 0, borderRadius: g.r, opacity: g.o, background: fond }} /> : null}
    {g.k > 0.01 ? <div style={{ position: "absolute", inset: 0, borderRadius: g.r, opacity: g.k, background: "linear-gradient(180deg,#ff411f 0%,#ff2700 34%)" }} /> : null}
    <div style={{ position: "absolute", inset: 0, borderRadius: g.r, overflow: "hidden" }}>{children}</div>
  </div>
);
/** Une saisie : chaque lettre se pose rouge puis passe au noir, un trait rouge la suit (référence, 3,6 s). La place finale est réservée : rien ne se recale. */
const Tape: React.FC<{ t: Morceau[]; de: number; cad?: number; fin?: number; clair?: boolean; trait?: number }> = ({ t, de, cad = 1.15, fin = 1e9, clair, trait = 4 }) => {
  const f = useF(), base = clair ? "#ffffff" : C.encre; let n = 0; const i = Math.floor((f - de) / cad);
  const L = t.flatMap((m) => { const q = typeof m === "string" ? { t: m, c: base } : "t" in m ? { t: m.t, c: m.couleur ?? base } : { t: "", c: base }; return [...q.t].map((c) => ({ c, k: q.c })); }), der = L.length - 1, ici = Math.min(der, i);
  const vu = f >= de && f < fin && (i <= der + 6 || Math.floor((i - der) / 11) % 2 === 1);
  return <>{L.map(({ c, k }) => { const j = n++; if (c === "\n") return <br key={j} />; const d = de + j * cad; return <span key={j} style={{ position: "relative", whiteSpace: "pre", opacity: f >= d ? 1 : 0, color: melange(clair ? "#ffd2cc" : ROUGE, k, p(f, d + 1, 9, lin)) }}>{c}{vu && j === ici ? <span style={{ position: "absolute", left: "100%", top: "6%", bottom: "2%", width: trait, marginLeft: 3, background: ROUGE }} /> : null}</span>; })}</>;
};

/* ————— les fonds, du début à la fin ————— */
/** Les nuages que la caméra traverse : elle descend au début, elle remonte à la fin. */
const Voile: React.FC<{ y: number; flou: number; bas: number }> = ({ y, flou, bas }) => { const m = `linear-gradient(180deg,#000 ${bas}%,transparent ${bas + 40}%)`; return <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1176, overflow: "hidden", transform: `translateY(${y}px)`, ...(bas < 100 ? { maskImage: m, WebkitMaskImage: m } : {}) }}><Img src={staticFile("decor/cumulus-fin.webp")} style={{ position: "absolute", left: -172.8, top: -97.2, width: 2265.6, height: 1274.4, filter: `blur(${flou}px) brightness(1.09)` }} /></div>; };
const Fond = () => {
  const f = useF();
  const g = etape(f, { bas: 620, flou: 0, dx: 0 }, [[34, 34, { bas: 0 }, E.arrivee], [87, 18, { bas: 620 }, E.recul], [190, 0.01, { bas: 20, flou: 17 }], [1170, 0.01, { bas: 0, flou: 20 }], [1187, 20, { flou: 0 }, E.doux], [1244, 16, { bas: 64, dx: -6 }], [1294, 23, { bas: 1100 }, E.chute]]);
  const papier = etape(f, { o: 0 }, [[96, 9, { o: 1 }, lin], [206, 16, { o: 0 }, E.doux], [262, 12, { o: 1 }, E.doux], [388, 0.01, { o: 0 }]]).o;
  const nuages = f >= 361 && f < 1198, flou = 24 * p(f, 394, 20, E.doux), net = p(f, 396, 18, E.doux);
  return (<>
    {!nuages || f < 388 || f > 1180 ? <Butte bas={g.bas} flou={g.flou} dx={g.dx} /> : null}
    {f < 26 ? <Voile y={-1290 * p(f, 0, 26, E.jet)} flou={13} bas={62} /> : null}
    {papier > 0 ? <AbsoluteFill style={{ background: "#f3f2ee", opacity: papier }} /> : null}
    {nuages ? <AbsoluteFill style={{ opacity: 1 - p(f, 1182, 15, E.doux) }}>
      {f < 414 ? <Iris de={361} x={1000} y={548}><Nuages trame flou={flou} /></Iris> : null}
      {net > 0 ? <AbsoluteFill style={{ opacity: net, overflow: "hidden" }}><Img src={staticFile("decor/cumulus-flou.webp")} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", transform: `scale(${1 + 0.05 * p(f, 414, 770, lin)})` }} /></AbsoluteFill> : null}</AbsoluteFill> : null}
    {f >= 1298 ? <Voile y={-1290 * (1 - p(f, 1298, 34, E.arrivee))} flou={1.2 + 10 * (1 - p(f, 1304, 20, E.doux))} bas={60 + 41 * p(f, 1306, 22, E.doux)} /> : null}
  </>);
};

/* ————— 0 à 106 : l'heure, puis la phrase ————— */
/** De 18 h 05 à 21 h 47 : très vite, puis de plus en plus lentement. */
const minute = (f: number) => (f > 40 ? 1307 : 1307 - 222 * Math.exp(-f / 5.6));
const crans = (f: number) => { const m = minute(f), h = m / 60, u = (m % 60) / 10, mu = m % 10, porte = (x: number, n: number) => Math.max(0, x - (n - 1)); const hh = Math.floor(h) + porte(m % 60, 60); return [Math.floor(hh / 10) + porte(hh % 10, 10), hh, Math.floor(u) + porte(mu, 10), m]; };
const Rouleau: React.FC<{ x: number; i: number; mod: number }> = ({ x, i, mod }) => {
  const f = useF(), H = 330, v = crans(f)[i], vit = Math.min(1.2, Math.abs(v - crans(f - 0.5)[i])), b = Math.min(36, vit * H * 0.2), n = Math.floor(v), t = Math.min(1, vit * 4);
  return <A x={x} y={262} w={232} h={360} style={{ overflow: "hidden", maskImage: "linear-gradient(180deg,transparent 1%,#000 13%,#000 87%,transparent 99%)" }}>{b > 0.6 ? <svg width={0} height={0} style={{ position: "absolute" }}><filter id={`rl${i}`} x="-10%" y="-20%" width="120%" height="140%"><feGaussianBlur stdDeviation={`${b / 9} ${b}`} /></filter></svg> : null}
    <div style={{ position: "absolute", left: 0, right: 0, top: 15 - (v - n + 1) * H, filter: b > 0.6 ? `url(#rl${i})` : undefined, color: melange("#ffffff", "#ff8f84", i > 1 ? t : 0) }}>{[-1, 0, 1, 2].map((d) => <div key={d} style={{ height: H, lineHeight: `${H}px`, textAlign: "center" }}>{(((n + d) % mod) + mod) % mod}</div>)}</div></A>;
};
const PTS = COURBE.slice(1).split("L").map((q) => q.trim().split(" ").map(Number));
/** La courbe se trace, puis suit l'heure dans la pastille. */
const CourbeQuiSuit = () => {
  const f = useF(), t = p(f, 3, 26, E.jet), q = p(f, 29, 13, E.recul), X = 1330 * mix(0.05, 1, t), k = PTS.findIndex(([x]) => x >= X), [a, b] = [PTS[Math.max(0, k - 1)], PTS[k]], Y = mix(a[1], b[1], (X - a[0]) / Math.max(1, b[0] - a[0]));
  if (f < 3 || f > 43) return null;
  const w = mix(1390, 100, q), e = mix(12.5, 52, q), d = `M${PTS.filter(([x]) => x < X).concat([[X, Y]]).map((z) => z.join(" ")).join("L")}`;
  return <A x={mix(226, 838, q)} y={mix(664, 331, q)} style={{ opacity: p(f, 3, 4, lin) * (1 - p(f, 41, 2, lin)) }}><svg width={w} height={w * 0.2} viewBox="-10 -10 1360 280" style={{ overflow: "visible" }}><path d={d} fill="none" stroke={ROUGE} strokeWidth={e} strokeLinecap="round" strokeLinejoin="round" /><circle cx={X} cy={Y} r={e * 1.15} fill={ROUGE} /></svg></A>;
};
const Heure = () => {
  const f = useF(), q = p(f, 29, 13, E.recul); if (f > 43) return null;
  return <div style={{ position: "absolute", inset: 0, transformOrigin: "955px 442px", transform: `translate(${mix(0, 757 - 955, q)}px,${mix(0, 340 - 442, q)}px) scale(${mix(mix(0.9, 1.03, p(f, 0, 29, E.doux)), 0.112, q)})`, opacity: 1 - p(f, 40, 3, lin) }}>
    <div style={{ ...geist, fontSize: 344, fontWeight: 600, letterSpacing: "-0.05em", color: "#fff", filter: "drop-shadow(0 12px 26px rgba(12,48,66,.24))" }}><Rouleau x={372} i={0} mod={10} /><Rouleau x={572} i={1} mod={10} /><A x={822} y={262} h={360} style={{ lineHeight: "360px" }}>h</A><Rouleau x={1078} i={2} mod={6} /><Rouleau x={1306} i={3} mod={10} /></div></div>;
};
const Ouverture = () => {
  const f = useF(); if (f > 116) return null; const y = 213 * p(f, 87, 16, E.recul), v = p(f, 96, 6, lin), pose = p(f, 34, 10, E.arrivee);
  const past = <Past verre h={78}><span style={{ width: 38, height: 38, opacity: p(f, 42, 6, lin) }}><Canal t={38} genre="courriel" c="#fff" /></span><span className="mono" style={{ ...MONO, fontSize: 32, fontWeight: 600, letterSpacing: "0", opacity: p(f, 40, 3, lin) }}>21 h 47</span><span style={{ marginTop: -6, opacity: p(f, 41, 2, lin) }}><Trait w={100} e={52} point /></span></Past>;
  return (<>
    <Vue de={6} a={44} dy={0} style={{ inset: 0 }}><Coins g="DEMANDES · EN DIRECT" /></Vue><Vue de={48} a={94} dy={0} style={{ inset: 0 }}><Coins g="ATELIER BERTIN · FERMÉ" d="RÉOUVERTURE À 8 h 30" /></Vue>
    <AbsoluteFill style={{ transform: `translate(${290 * p(f, 91, 15, E.recul)}px,${y}px)` }}>
      <Phrase clair de={37} a={97} y={327} taille={42} m={["À", trou(<Past h={78}><span style={{ width: 38 }} /><span className="mono" style={{ ...MONO, fontSize: 32, fontWeight: 600, letterSpacing: "0" }}>21 h 47</span><span style={{ width: 100 }} /></Past>, 2), "un client vous écrit."]} />
      {f >= 34 && v < 1 ? <A x={0} y={301} w={1920} style={{ opacity: Math.min(1, pose * 1.4) * (1 - v), filter: v > 0 ? `blur(${v * 10}px)` : undefined }}><div style={{ position: "absolute", left: 618, transform: `scale(${mix(1.5, 1, pose)})` }}>{past}</div></A> : null}
      <Phrase clair de={54} a={90} y={411} taille={40} opacite={0.6} m={["L’atelier est fermé."]} />
    </AbsoluteFill>
    <Vue de={66} a={90} style={{ left: 1207, top: 628 + 1.6 * y }}><Past verre h={56} style={{ margin: 0, fontSize: 25, gap: 10 }}><span style={{ width: 12, height: 12, borderRadius: 9, background: ROUGE }} />Personne à l’accueil</Past></Vue>
    <Vue de={64} a={90} dy={0} style={{ left: 1340, top: 692 + 1.6 * y }}><svg width={6} height={170}><line x1={3} y1={148 * (1 - p(f, 62, 10, E.jet))} x2={3} y2={148} stroke="#fff" strokeWidth={2.5} strokeDasharray="1 8" strokeLinecap="round" /><circle cx={3} cy={160} r={3} fill="#fff" /></svg></Vue>
  </>);
};

/* ————— 100 à 216 : « demain… », puis les dix demandes ————— */
/** Les messages entrent tous de la droite et freinent, les proches plus vite que les lointains. */
const glisse = (f: number, loin: number) => loin * (1050 * Math.exp(-(f - 150) / 4.6) + 330 * Math.exp(-(f - 150) / 14));
type V = { x: number; y: number; k: number; w: number; nom: string; t: string; flou?: number; o?: number };
const VOLS: V[] = [
  { x: 760, y: 40, k: 0.5, w: 880, nom: "James Whitfield", t: "Opening hours on Saturday?", flou: 5, o: 0.6 }, { x: -150, y: 470, k: 0.56, w: 800, nom: "Paul Girard", t: "Rappelez-moi.", flou: 5, o: 0.6 }, { x: 1650, y: 452, k: 0.56, w: 800, nom: "Nouveau message", t: "J’ai pris les mesures.", flou: 5, o: 0.6 }, { x: 1560, y: -30, k: 0.5, w: 760, nom: "Sophie Garnier", t: "Le volet est tombé.", flou: 6, o: 0.5 }, { x: 40, y: 985, k: 0.5, w: 700, nom: "Karim B.", t: "C’est combien ?", flou: 6, o: 0.5 }, { x: 800, y: 950, k: 0.5, w: 760, nom: "Bernard", t: "Un rendez-vous ?", flou: 5, o: 0.6 },
  { x: 1140, y: 176, k: 0.9, w: 740, nom: "Karim B.", t: "Un devis pour les deux ?" }, { x: 104, y: 752, k: 0.9, w: 690, nom: "Hélène Roux", t: "Pose non terminée" }, { x: 1090, y: 786, k: 0.9, w: 780, nom: "Luc Martin", t: "Un devis pour ma cuisine ?" }, { x: 130, y: 112, k: 0.9, w: 690, nom: "Marie Durand", t: "Ouverts samedi ?" }];
const Demain = () => {
  const f = useF(); if (f < 96 || f > 224) return null;
  const vole = (v: V, i: number) => { const marie = i === 9; if (marie && f >= 198) return null; const s = p(f, 196 + i * 0.7, 14, E.recul), h = 176 * v.k, w = v.w * v.k, x = mix(v.x + glisse(f, v.flou ? 0.78 : 1), 960 - w / 2, s), y = mix(v.y, 539 - h / 2, s); return s >= 1 ? null : <A key={i} x={x} y={y} w={w} style={{ ...geist, letterSpacing: "-.03em", borderRadius: 40 * v.k, background: "#fff", opacity: (v.o ?? 1) * p(f, 150, 4, lin) * (1 - p(s, 0.72, 0.28, lin)), transform: `scale(${mix(1, 0.45, s)})`, filter: v.flou ? `blur(${v.flou}px)` : s > 0.05 ? `blur(${5 * s}px)` : undefined, boxShadow: "0 24px 50px -16px rgba(40,38,30,.2), 0 2px 6px rgba(40,38,30,.05)" }}><Avis nom={v.nom} k={v.k}>{v.t}</Avis></A>; };
  return (<>
    {([[474, 377], [1446, 377], [474, 704], [1446, 704]] as const).map(([x, y], i) => <Vue key={i} de={104 + 2 * i} a={148} dy={0} flou={0} s0={0} style={{ left: x - 6, top: y - 6, width: 12, height: 12, borderRadius: 9, background: "#111" }} />)}
    {f >= 96 ? <Vue de={96} a={147} d={2} dy={0} flou={0} style={{ left: 0, right: 0, top: 540 - 61 * 0.58, ...geist, letterSpacing: "-0.045em", fontSize: 61, fontWeight: 600, lineHeight: 1.16, textAlign: "center", whiteSpace: "nowrap" }}><Tape de={96} cad={1.2} t={["Et vous le lirez ", { t: "{ ", couleur: "#aba9a4" }, "demain…", { t: " }", couleur: "#aba9a4" }]} /></Vue> : null}
    {f >= 150 ? VOLS.slice(0, 6).map(vole) : null}{f >= 150 ? VOLS.slice(6).map((v, i) => vole(v, i + 6)) : null}
    <Phrase y={538} taille={78} de={152} a={197} m={["Dix demandes plus tard…"]} />
  </>);
};

/** Les deux phrases sur papier, de part et d'autre de la pastille, et la légende de la barre. */
const CREUX: React.CSSProperties = { gap: 30, padding: "0 42px", margin: "0 12px" };
const Milieu = () => { const f = useF(); if (f < 218 || f > 372) return null; return (<>
  <Vue de={222} a={258} ds={4} dy={0} flou={0} style={{ left: 204, top: 374 }}><div className="mono" style={{ ...MONO, fontSize: 30, letterSpacing: ".12em", color: "#fff", whiteSpace: "pre" }}>{[..."21 h 47 · COURRIEL DE MARIE DURAND"].map((c, i) => <span key={i} className="mono" style={{ opacity: p(f, 222 + 0.55 * i, 3, lin) }}>{c}</span>)}</div></Vue>
  <Phrase y={532} taille={44} de={268} a={318} m={["Voilà votre", trou(<Past h={98} style={CREUX}><span style={{ width: 186 }} /></Past>, 2), "matinée."]} />
  <Phrase y={641} taille={29} graisse={500} opacite={0.5} de={281} a={317} m={["Entre-temps, le client a écrit ailleurs."]} />
  <Phrase y={532} taille={51} de={323} a={353} sortie="flou" m={["Et si tout tenait dans", trou(<Past h={98} w={162}>.</Past>, 2), "un seul logiciel ?"]} /></>); };

/* ————— 198 à 456 : le message de Marie devient la barre, la pastille, le nom, puis la carte ————— */
const Marie = () => {
  const f = useF(); if (f < 198 || f >= 456) return null;
  const g = etape<R>(f, { ...R0, x: 130 + glisse(198, 1), y: 112, w: 621, h: 158.4, r: 36, sy: 24, sb: 50, ss: -16, sa: 0.2 }, [
    [198, 14, { x: 560, y: 436, w: 800, h: 206, r: 103 }], [211, 20, { x: 32, w: 1820, o: 0.9, sy: 30, sb: 70, ss: -12, sa: 0.34 }],
    [259, 15, { x: 847, y: 500, w: 270, h: 98, r: 49, o: 1, ...PETITE }], [324, 14, { x: 927, w: 162 }],
    [361, 13, { x: 699, y: 465, w: 522, h: 150, r: 44, sy: 14, sb: 30 }], [370, 8, { o: 0, v: 1 }, lin],
    [394, 20, { x: 380, y: 388, w: 1160, h: 356, ...GRANDE }], [396, 8, { o: 1, v: 0 }, lin]]);
  const k = g.w / 1820, tuile = etape(f, { x: 1033, y: 548, t: 66 }, [[363, 14, { x: 773, y: 540, t: 92 }]]), boite = etape(f, { x: 968, y: 548, t: 36 }, [[362, 14, { x: 1154, y: 541, t: 56 }]]), clic = p(f, 447, 3) * (1 - p(f, 450, 5));
  const q = p(f, 449, 7, E.chute), zoom = 1 + 0.1 * q;
  const ligne: React.CSSProperties = { whiteSpace: "nowrap", display: "flex", alignItems: "center" };
  return (<AbsoluteFill style={{ transformOrigin: "1450px 654px", transform: q > 0 ? `scale(${zoom})` : undefined }}>
    <Boite g={g}>
      <Vue de={-100} a={198} dy={0} style={{ left: 0, top: 0, width: 690 * 0.9 }}><Avis nom="Marie Durand" k={0.9}>Ouverts samedi ?</Avis></Vue>
      {f >= 203 && f < 272 ? <div style={{ position: "absolute", left: 0, top: "50%", transformOrigin: "0 50%", transform: `translateY(-50%) scale(${f < 259 ? 1 : k})`, opacity: p(f, 203, 4, lin) * (1 - p(f, 266, 5, lin)), ...ligne, gap: 30, paddingLeft: 78, fontSize: 84, fontWeight: 500, letterSpacing: "-0.045em", lineHeight: 1.16 }}><Canal t={70} genre="courriel" /><span><Tape de={206} cad={1.15} t={["Êtes-vous ouverts samedi matin ?"]} trait={5} /></span></div> : null}
      {(["courriel", "message", "appel"] as const).map((c, i) => <Vue key={c} de={268 + 2.5 * i} a={322} style={{ left: 42 + i * 72, top: 28 }}><Canal t={42} genre={c} /></Vue>)}
      <Vue de={330} a={361} ds={2} s0={0.7} dy={0} style={{ left: 73, top: 16, width: 66, height: 66, borderRadius: 17, background: "#fdeae8", border: "2.5px dashed #f0a29c", boxSizing: "border-box" }} />
      {f >= 366 && f < 402 ? <div style={{ position: "absolute", left: 147, top: 75 - 76 * 0.58, fontSize: 76, opacity: 1 - p(f, 394, 5, lin) }}><Mots de={367} taille={76} graisse={600} chasse={-0.05} couleur="#ffffff" morceaux={["Omega"]} aligne="left" cadence={1.3} /></div> : null}
      <Vue de={401} dy={10} style={{ left: 60, top: 54, ...ligne, fontSize: 60, fontWeight: 500, letterSpacing: "-.045em", lineHeight: 1.2 }}><span><Tape de={402} cad={1.05} t={["Êtes-vous ouverts samedi matin ?"]} trait={3.5} /></span></Vue>
      <Vue de={400} style={{ left: 60, bottom: 62, height: 46 }}><Paperclip size={46} color={S.clair} strokeWidth={2} /></Vue>
      <Vue de={400} s0={0.8} style={{ right: 44, bottom: 44 }}><span style={{ width: 92, height: 92, borderRadius: 28, background: S.noir, display: "grid", placeItems: "center", transform: `scale(${1 - 0.1 * clic})` }}><ArrowUp size={48} color="#fff" strokeWidth={2.4} /></span></Vue>
    </Boite>
    {f >= 329 && f < 402 ? <div style={{ position: "absolute", left: boite.x - boite.t / 2, top: boite.y - boite.t / 2, height: boite.t, opacity: p(f, 329, 6, lin) * (1 - p(f, 394, 5, lin)) }}><Inbox size={boite.t} strokeWidth={1.8} color={melange("#77757b", "#e4ecf0", p(f, 370, 8, lin))} /></div> : null}
    {f >= 350 && f < 402 ? <div style={{ position: "absolute", left: tuile.x - tuile.t / 2, top: tuile.y - tuile.t / 2, opacity: 1 - p(f, 394, 5, lin), transform: `scale(${mix(1, 0.7, p(f, 394, 7, E.jet))})` }}><Chute de={350}><Tuile taille={tuile.t} eclat={0.2} /></Chute></div> : null}
    <Curseur taille={76} de={429} cles={[{ f: 429, x: 1780, y: 980 }, { f: 445, x: 1448, y: 672 }]} />
  </AbsoluteFill>);
};

const OMEGA = <Past><Tuile taille={53} eclat={0} />Omega</Past>, ic = (I: typeof Mail) => (c: string, t: number) => <I size={t} color={c} strokeWidth={1.7} />;

/* ————— 456 à 512 : très près de la barre ————— */
const Macro = () => {
  const f = useF(); if (f < 456 || f > 512) return null;
  const s = 0.8 + 0.2 * (1 - Math.exp(-(f - 456) / 11)), q = p(f, 492, 14, E.recul), o = 1 - p(f, 495, 6, lin), clic = p(f, 484, 3) * (1 - p(f, 487, 5)), onde = p(f, 487, 13, E.jet);
  return (<><AbsoluteFill style={{ opacity: o, transform: `translateY(${60 * q}px) scale(${mix(1, 0.6, q)})`, borderRadius: 60 * q, overflow: "hidden", filter: q > 0.05 ? `blur(${9 * q}px)` : undefined, boxShadow: OMBRE, background: "#fafafb" }}>
      <AbsoluteFill style={{ transformOrigin: "1049px 551px", transform: `scale(${s * (1 + 0.012 * p(f, 480, 12, lin))})` }}>
        <A x={-700} y={-400} w={3300} h={1261} style={{ background: "radial-gradient(1100px 760px at 1756px 918px,#ffffff 30%,#f3f3f5 100%)" }} /><A x={-700} y={-400} w={3300} h={615} style={{ background: "linear-gradient(180deg,#dadae2 60%,#e2e2e9)" }} /><A x={-700} y={850} w={3300} h={11} style={{ background: "#dcdce5" }} /><A x={-700} y={861} w={3300} h={619} style={{ background: "#f4f4f3" }} />
        <A x={-500} y={296} w={1121} h={486} style={{ borderRadius: 243, background: "#efeff2" }} /><A x={280} y={436}><Mail size={206} color="#5b5b62" strokeWidth={1.75} /></A>
        <A x={791} y={292} w={517} h={517} style={{ borderRadius: 142, background: "#f0f0f2" }} />{[457, 538, 620].map((y) => <A key={y} x={1628} y={y - 12} w={24} h={24} style={{ borderRadius: 99, background: "#5b5b62" }} />)}
        {onde > 0 && onde < 1 ? <A x={1049 - 480 * onde} y={551 - 480 * onde} w={960 * onde} h={960 * onde} style={{ borderRadius: 999, border: `4px solid rgba(238,61,51,${0.7 * (1 - onde)})`, boxSizing: "border-box" }} /> : null}
        {f < 492.5 ? <A x={891} y={393} style={{ transform: `scale(${1 - 0.16 * clic})` }}><Tuile taille={316} eclat={0.3} /></A> : null}
        <Vue de={472} a={490} dy={0} flou={0} s0={0.3} d={12} style={{ ...geist, left: 1146, top: 352, width: 104, height: 104, borderRadius: 99, background: "#17181b", color: "#fff", display: "grid", placeItems: "center", fontSize: 62, fontWeight: 600, boxShadow: "0 0 0 11px #f0f0f2" }}>1</Vue>
      </AbsoluteFill></AbsoluteFill>
    <Phrase y={126} de={461} a={489} m={["Sa demande arrive dans", trou(OMEGA)]} />
    <Curseur taille={164} de={400} a={497} cles={[{ f: 456, x: 1236, y: 742 }, { f: 480, x: 1152, y: 672 }]} /></>);
};

/* ————— 492 à 646 : la tuile devient la liste, la dernière ligne devient la réponse ————— */
const TACHES = [{ nom: "Lire la question", debut: 502, fin: 518 }, { nom: "Trouver la fiche des horaires", debut: 518, fin: 535 }, { nom: "Rédiger la réponse", debut: 535, fin: 1e9 }];
const LaListe = () => {
  const f = useF(); if (f < 492 || f > 576) return null; const q = p(f, 561, 11, E.doux);
  const g = etape<R>(f, { ...R0, x: 891, y: 393, w: 316, h: 316, r: 71, k: 1, sa: 0.2 }, [[492, 17, { x: 410, y: 318, w: 1100, h: 537.6, r: 51, sa: 0.42 }], [496, 0.01, { k: 0 }]]);
  const reste = 1 - p(f, 497, 13, E.doux), m = `linear-gradient(180deg,#000 ${125 * reste - 25}%,transparent ${125 * reste}%)`;
  return <AbsoluteFill style={{ opacity: 1 - q, filter: q > 0.02 ? `blur(${18 * q}px)` : undefined, transform: q > 0 ? `scale(${1 - 0.04 * q})` : undefined }}><Boite g={g}>
    <Vue de={0} a={493} ds={4} dy={0} style={{ left: g.w / 2 - 104, top: g.h / 2 - 104 }}><Img src={staticFile("logo/omega-blanc.png")} style={{ width: 208, height: 208 }} /></Vue>
    {f >= 496 ? <div style={{ position: "absolute", left: 0, top: 0, transformOrigin: "0 0", transform: `scale(${g.w / 1100})` }}><Liste w={1100} k={3.2} titre="La question de Marie" taches={TACHES} /></div> : null}
    {f >= 496 && reste > 0 ? <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg,#ff411f 0%,#ff2700 34%)", maskImage: m, WebkitMaskImage: m }} /> : null}
  </Boite></AbsoluteFill>;
};

/** Les 41 traits : une demande chacun. Ils poussent avec le chiffre, puis s'envolent et font le cadran de la roue. */
const compte = (f: number) => Math.round(41 * p(f, 657, 26, E.doux));
const TRAITS = Array.from({ length: 41 }, (_, i) => i);
const Traits = () => {
  const f = useF(); if (f < 658 || f > 737) return null; const n = 41 * p(f, 657, 26, E.doux), dep = p(f, 712, 4, lin);
  /* un arc qui se courbe de 0 à 352° : le milieu devient le bas, les deux bouts remontent chacun de leur côté, le rouge finit en haut */
  const t = p(f, 712, 16, E.recul), tour = 352 * t, L = mix(910, 2113, t * t), bas = mix(723, 947.9, t);
  return <>{TRAITS.map((i) => { const h = p(n, i, 1.5, E.jet); if (h <= 0) return null; const s = i / 40 - 0.5, a = s * tour + 4 * t * t, q = (a * Math.PI) / 180, R = tour > 0.01 ? (L * 180) / (Math.PI * tour) : 0, w = mix(10, 2.9, t), l = mix(130 * h, 16.5, t), x = R ? 960 + R * Math.sin(q) : 960 + L * s, y = (R ? bas - R * (1 - Math.cos(q)) : bas) + 65 * (1 - h); return <div key={i} style={{ position: "absolute", left: x - w / 2, top: y - l / 2, width: w, height: l, borderRadius: 9, background: i === 40 ? ROUGE : melange("#dedede", "#d1d1d1", dep), transform: `rotate(${-a}deg)` }} />; })}</>;
};
const Coche: React.FC<{ de: number; t: number; c: string; e?: number }> = ({ de, t, c, e = 2.2 }) => { const f = useF(), k = p(f, de, 7, E.jet); return <svg width={t} height={t} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth={e} strokeLinecap="round" strokeLinejoin="round" style={{ flex: "none", opacity: k > 0 ? 1 : 0 }}><path d="M4 12 L9 17 L20 6" pathLength={1} strokeDasharray={`${k} 1.2`} /></svg>; };

/* ————— 560 à 926 : la carte ————— */
const SECTEURS = [{ icone: ic(Clock), nom: "Horaires", sous: "" }, { icone: ic(FileText), nom: "Devis", sous: "" }, { icone: ic(Tag), nom: "Tarifs", sous: "" }, { icone: ic(Calendar), nom: "Rendez-vous", sous: "" }, { icone: ic(MessageCircleWarning), nom: "Réclamation", sous: "" }];
/** La netteté descend de ligne en ligne et s'arrête sur la question (exemple `ramp`, 15,6 s). */
const LETTRE = [{ y: 96, t: 72, g: 400, s: "Bonjour," }, { y: 226, t: 72, g: 400, s: "Je voudrais passer voir les échantillons de plans de travail." }, { y: 384, t: 84, g: 600, s: "Êtes-vous ouverts samedi matin ?" }, { y: 560, t: 72, g: 400, s: "Merci," }, { y: 690, t: 72, g: 400, s: "Marie" }];
const Carte = () => {
  const f = useF(); if (f < 560 || f > 926) return null;
  const g = etape<R>(f, { ...R0, x: 410, y: 708.4, w: 1100, h: 118.4, r: 26, sa: 0 }, [
    [560, 18, { x: 340, y: 196, w: 1240, h: 688, r: 44, sa: 0.42 }], [646, 17, { x: 430, y: 284, w: 1060, h: 572 }], [712, 17, { x: 560, y: 204, w: 800, h: 800, r: 60 }],
    [778, 18, { x: 150, y: 206, w: 1900, h: 1000, r: 44 }], [844, 18, { x: 400, y: 342, w: 1120, h: 190 }]]);
  const luc = etape<R>(f, { ...R0, x: 400, y: 342, w: 1120, h: 190, sa: 0 }, [[857, 15, { y: 564, sa: 0.42 }]]);
  const zoom = p(f, 777, 11, E.chute), lu = etape(f, { i: 0 }, [[802, 9, { i: 1 }, E.doux], [815, 11, { i: 2 }, E.doux]]).i, n = compte(f);
  return (<>
    {f >= 857 ? <Boite g={luc}><Avis nom="Luc Martin" k={1.08} droite={<Coche de={884} t={50} c={S.clair} />}>Un devis pour ma cuisine en chêne ?</Avis></Boite> : null}
    <Boite g={g}>
      {f < 572 ? <div style={{ position: "absolute", left: 0, top: 0, display: "flex", alignItems: "center", gap: 32, height: 118.4, padding: "0 48px", fontSize: 44.8, fontWeight: 500, letterSpacing: "-0.02em", opacity: 1 - p(f, 563, 5, lin), whiteSpace: "nowrap" }}><svg width={64} height={64} viewBox="0 0 24 24" fill="none" style={{ flex: "none" }}><circle cx="12" cy="12" r="9" stroke={S.filet} strokeWidth="1.5" /><circle cx="12" cy="12" r="9" stroke={ROUGE} strokeWidth="2" strokeLinecap="round" strokeDasharray={`${2 * Math.PI * 9 * 0.68} 60`} transform="rotate(-90 12 12)" /></svg>Rédiger la réponse</div> : null}
      <Vue de={569} a={646} style={{ left: 66, top: 50, whiteSpace: "nowrap" }}><div style={{ fontSize: 52, fontWeight: 600, letterSpacing: "-.045em" }}>Ouverts samedi ?</div></Vue><Vue de={573} a={646} style={{ left: 66, top: 50 + 66 + 8, fontSize: 36, color: S.gris, whiteSpace: "nowrap" }}>À Marie Durand</Vue>
      {f >= 572 && f < 652 ? <div style={{ position: "absolute", left: 0, top: 212, height: 2, width: `${100 * p(f, 573, 12, E.jet)}%`, background: S.filet, opacity: 1 - p(f, 646, 5, lin) }} /> : null}
      <Vue de={578} a={646} dy={0} flou={4} style={{ left: 66, top: 258, fontSize: 44, lineHeight: 1.42, whiteSpace: "nowrap" }}><Tape de={579} cad={0.46} fin={616} t={["Bonjour,\nOui, l’atelier vous accueille le samedi\nde 9 h à 12 h."]} trait={3} /></Vue>
      <Vue de={608} a={646} s0={0.9} style={{ right: 48, bottom: 46 }}><Noir>Valider</Noir></Vue>
      <Vue de={647} a={714} style={{ left: 70, top: 52, display: "flex", alignItems: "baseline", gap: 30, whiteSpace: "nowrap" }}><span style={{ fontSize: 230, fontWeight: 600, letterSpacing: "-.065em", lineHeight: 1, position: "relative" }}><span style={{ visibility: "hidden" }}>41</span><span style={{ position: "absolute", left: 0, top: 0 }}>{n}</span></span><span style={{ fontSize: 46, color: S.gris, opacity: p(f, 681, 7, lin) }}>demandes reçues</span></Vue>
      {f >= 720 && f < 792 ? <div style={{ position: "absolute", left: g.w / 2 - 355.7, top: g.h / 2 - 355.7, opacity: p(f, 721, 8, lin) * (1 - p(f, 780, 7, lin)), transform: `scale(${mix(mix(0.94, 1, p(f, 721, 12)), 2.4, zoom)})`, transformOrigin: "50% 20%", filter: zoom > 0.03 ? `blur(${16 * zoom}px)` : undefined }}><Roue R={312} choix={4 + p(f, 742, 15, E.recul)} secteurs={SECTEURS} /><div style={{ position: "absolute", left: 0, right: 0, top: 385.7, textAlign: "center", fontSize: 36, color: S.gris, opacity: p(f, 753, 7, lin) }}>2 demandes</div></div> : null}
      {f >= 781 && f < 854 ? LETTRE.map((l, i) => { const d = Math.abs(i - lu), b = d < 1 ? 4.6 * d : Math.min(8, 4.6 + 2.7 * (d - 1)); return <Vue key={i} de={781 + 2 * i} a={845} flou={0} style={{ left: 164, top: l.y }}><div style={{ ...geist, fontSize: l.t, lineHeight: 1, fontWeight: l.g, letterSpacing: "-.04em", whiteSpace: "nowrap", opacity: mix(1, 0.52, Math.min(1, d)), filter: b > 0.2 ? `blur(${b}px)` : undefined }}>{l.s}</div></Vue>; }) : null}
      <Vue de={846} style={{ left: 0, top: 0, width: 1120 }}><Avis nom="Karim B." k={1.08} droite={<Coche de={876} t={50} c={S.clair} />}>Un devis pour la porte et la serrure ?</Avis></Vue>
    </Boite>
    <Traits />
    <Curseur taille={70} de={614} a={640} cles={[{ f: 614, x: 1760, y: 1010 }, { f: 631, x: 1518, y: 818 }]} />
  </>);
};

/* ————— 902 à 1076 : les quatre comptes, puis la pile ————— */
const COMPTES = [["courriel", "3 courriels", 330, 291], ["message", "4 messages", 649, 317], ["formulaire", "2 formulaires", 994, 334], ["appel", "1 appel", 1356, 233]] as const;
const DEVANT = { x: 412, y: 368, w: 1096, h: 197, r: 48, o: 1 }, SECOND = { x: 438, y: 400, w: 1044, h: 194, r: 46, o: 0.8 }, TROIS = { x: 464, y: 432, w: 992, h: 190, r: 44, o: 0.55 };
const Pile = () => {
  const f = useF(); if (f < 926 || f > 1072) return null;
  const q = p(f, 1060, 10, E.doux), base = { sy: 6, sb: 18, ss: 0, sa: 0.1 };
  const suite: [number, number, Partial<R>, ((t: number) => number)?][][] = [[[989, 17, TROIS], [1034, 14, SECOND]], [[987, 17, DEVANT], [1032, 9, { x: 438, y: 196, w: 1044, h: 194 }, E.doux], [1041, 13, TROIS, E.doux]], [[990, 17, SECOND], [1034, 14, DEVANT]], [[992, 17, { x: 426, y: 668, w: 84, h: 84, r: 42 }]]];
  const G = COMPTES.map(([, , x, w], i) => etape<R>(f, { ...R0, x, y: 624, w, h: 88, r: 44, ...base }, suite[i])), ordre = f < 1041 ? [0, 2, 1, 3] : [1, 0, 2, 3], fond = p(f, 994, 14, E.recul);
  return <AbsoluteFill style={{ opacity: 1 - q, filter: q > 0.02 ? `blur(${16 * q}px)` : undefined, transform: q > 0 ? `scale(${1 - 0.04 * q})` : undefined }}>
    {fond > 0 ? <Boite fond="#f1f1f1" g={{ ...R0, x: 380, y: 336 + 60 * (1 - fond), w: 1160, h: 462, r: 72, o: fond, sa: 0.42 * fond }} /> : null}
    {ordre.map((i) => { const [genre, t] = COMPTES[i], a = 932 + 5 * i, n = p(f, a, 11), g = G[i], rouge = i === 3 ? p(f, 996, 9, lin) : 0; if (n <= 0 || (i === 2 && f >= 1060)) return null; return <div key={i} style={{ position: "absolute", inset: 0, opacity: p(f, a, 5, lin), transform: n < 1 ? `translateY(${22 * (1 - n)}px)` : undefined, filter: n < 0.97 ? `blur(${8 * (1 - n)}px)` : undefined }}><Boite g={g} fond={i === 3 ? melange("#ffffff", ROUGE, rouge) : "#fff"}>
      <Vue de={0} a={[1004, 990, 1004, 992][i]} ds={5} dy={0} style={{ left: 26, top: 0, height: 88, display: "flex", alignItems: "center", gap: 16, fontSize: 38, fontWeight: 500, letterSpacing: "-.035em", whiteSpace: "nowrap" }}><Canal t={42} genre={genre} />{t}</Vue>
      {i === 1 ? <Vue de={991} a={1047} style={{ left: 0, top: 0, width: 1096 }}><Avis nom="Luc Martin" k={1.12}>Notre agenceur revient vers vous.</Avis></Vue> : null}
      {i === 2 ? <Vue de={1022} d={1} dy={0} flou={0} style={{ left: 0, top: 0, width: 1096 }}><Avis nom="Marie Durand" k={1.12}>Oui, le samedi de 9 h à 12 h.</Avis></Vue> : null}
      {i === 3 ? <Vue de={998} dy={8} style={{ inset: 0, display: "grid", placeItems: "center", color: "#fff", fontSize: 44, fontWeight: 600 }}>4</Vue> : null}
    </Boite></div>; })}
    <Vue de={1006} style={{ left: 536, top: 710 - 46 * 0.6, ...geist, fontSize: 46, fontWeight: 600, letterSpacing: "-.04em", lineHeight: 1.2, whiteSpace: "nowrap" }}>réponses à valider</Vue>
  </AbsoluteFill>;
};

/* ————— 1060 à 1196 : la carte à valider, puis l'anneau ————— */
const Valide = () => {
  const f = useF(); if (f < 1060 || f > 1196) return null;
  const g = etape<R>(f, { ...R0, ...DEVANT, sy: 6, sb: 18, ss: 0, sa: 0.1 }, [[1060, 16, { x: 330, y: 452, w: 1260, h: 236, r: 66, ...GRANDE }], [1118, 17, { x: 580, y: 222, w: 760, h: 760, r: 60 }]]);
  const k = mix(1.12, 1.16, p(f, 1060, 16, E.recul)), clic = p(f, 1099, 3) * (1 - p(f, 1102, 6)), N = 2 * Math.PI * 246, v = etape(f, { v: 0 }, [[1129, 24, { v: 32 }, E.doux], [1160, 8, { v: 33 }, E.recul]]).v;
  return (<><Boite g={g}>
      <Vue de={0} a={1117} style={{ left: 0, top: (g.h - 176 * k) / 2, width: Math.max(1096, g.w) }}><Avis nom="Marie Durand" k={k} droite={f >= 1068 ? <span style={{ opacity: p(f, 1068, 6, lin), transform: `scale(${mix(0.9, 1, p(f, 1068, 11)) * (1 - 0.06 * clic)})`, position: "relative", display: "inline-flex" }}><Noir h={122}><span style={{ opacity: 1 - p(f, 1103, 3, lin) }}>Valider</span></Noir><span style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center" }}><Coche de={1105} t={60} c="#fff" e={2.6} /></span></span> : null}>Oui, le samedi de 9 h à 12 h.</Avis></Vue>
      <Vue de={1118} dy={0} s0={0.94} style={{ left: g.w / 2 - 300, top: g.h / 2 - 300, width: 600, height: 600 }}><svg width={600} height={600} viewBox="-300 -300 600 600"><circle r={246} fill="none" stroke="#efefef" strokeWidth={40} />{v > 0 ? <circle r={246} fill="none" stroke={ROUGE} strokeWidth={40} strokeLinecap="round" strokeDasharray={`${(N * v) / 41} ${N}`} transform="rotate(-90)" /> : null}</svg>
        <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}><span style={{ fontSize: 190, fontWeight: 600, letterSpacing: "-.065em", lineHeight: 1 }}>{Math.round(v)}</span><span style={{ fontSize: 46, color: S.gris, marginTop: 6 }}>sur 41</span></div></Vue>
    </Boite>
    <Curseur taille={78} de={1078} a={1112} clics={[1102]} cles={[{ f: 1078, x: 1790, y: 960 }, { f: 1096, x: 1508, y: 616 }]} /></>);
};

/* ————— la pastille du titre : une seule, de 472 à la fin des cartes ————— */
const PAST: { de: number; a: number; g?: number; n: React.ReactNode }[] = [
  { de: 474, a: 562, n: <><Tuile taille={53} eclat={0} />Omega</> }, { de: 570, a: 646, g: 17, n: <span style={{ display: "flex", alignItems: "center", gap: 17, fontSize: 38, letterSpacing: "-.035em" }}><Tuile taille={49.4} eclat={0} />Préparée par Omega</span> },
  { de: 650, a: 712, n: <><Calendar size={40} color={S.gris} strokeWidth={2} />semaine.</> }, { de: 716, a: 778, n: <><Tuile taille={53} eclat={0} />Omega</> }, { de: 782, a: 844, n: <><Rond nom="Marie Durand" t={52} />Marie.</> }, { de: 848, a: 1e9, n: <><Rond nom="Karim B." t={52} />Karim</> }];
const PAST2: typeof PAST = [
  { de: 921, a: 987, g: 38, n: <span style={{ display: "flex", alignItems: "center", gap: 20, fontSize: 61, letterSpacing: "-.04em" }}><Canal t={56} genre="courriel" /><Canal t={56} genre="message" /><Canal t={56} genre="appel" /><span style={{ marginLeft: 12 }}>demandes clients</span></span> },
  { de: 993, a: 1060, n: <><Check size={44} color={S.encre} strokeWidth={2.8} />prêtes.</> }, { de: 1064, a: 1118, n: <><Tuile taille={50} eclat={0} />valider.</> }, { de: 1122, a: 1e9, n: <><Check size={44} color={S.encre} strokeWidth={2.8} />répondu.</> }];
const Pastille: React.FC<{ g: R; de: number; vues: typeof PAST }> = ({ g, de, vues }) => { const f = useF(), t = p(f, de, 11), o = p(f, de, 5, lin); return <div style={{ position: "absolute", inset: 0, opacity: o, transformOrigin: `${g.x + g.w / 2}px ${g.y + g.h / 2}px`, transform: t < 1 ? `scale(${mix(0.7, 1, t)})` : undefined }}><Boite g={g} style={{ letterSpacing: "-.035em" }}>{vues.map((v, i) => <Vue key={i} de={v.de} a={v.a} ds={4} dy={10} style={{ left: v.g ?? 15, top: 0, height: g.h, display: "flex", alignItems: "center", gap: 13, fontSize: 39.5, fontWeight: 600, letterSpacing: "-.035em", lineHeight: 1, whiteSpace: "nowrap" }}>{v.n}</Vue>)}</Boite></div>; };
const PO = { sy: 8, sb: 24, ss: 0, sa: 0.14 };
const Titres = () => {
  const f = useF(); if (f < 404 || f > 926) return null;
  const g = etape<R>(f, { ...R0, x: 1146, y: 90, w: 235, h: 76, r: 38, ...PO }, [[492, 14, { x: 600, y: 103 }], [562, 18, { x: 1246, y: 469.6, w: 463, h: 83.6, r: 22.8, sy: 22, sb: 44, ss: -12, sa: 0.36 }], [646, 16, { x: 1145, y: 103, w: 250, h: 76, r: 38, ...PO }], [712, 14, { x: 565, y: 81, w: 235 }], [778, 14, { x: 1080, w: 212 }], [844, 14, { x: 735, y: 103, w: 208 }]]);
  const luc = etape<R>(f, { ...R0, x: 735, y: 103, w: 208, h: 76, r: 38, ...PO }, [[854, 14, { x: 1106, w: 169 }]]);
  return (<>
    <Phrase clair y={139} de={404} a={447} mode="balaye" m={["Un client vous écrit."]} />
    <Phrase clair y={139} de={496} a={560} m={[trou(OMEGA), "prépare la réponse."]} />
    <Phrase clair y={139} de={648} a={711} m={["Voici les demandes de la", trou(<Past><Calendar size={40} />semaine.</Past>)]} />
    <Phrase clair y={117} de={715} a={777} m={[trou(OMEGA), "les trie sujet par sujet."]} />
    <Phrase clair y={117} de={781} a={843} m={["Il lit la question de", trou(<Past><Rond nom="Marie Durand" t={52} />Marie.</Past>)]} />
    <Phrase clair y={139} de={847} m={["Celles de", trou(<Past><Rond nom="Karim B." t={52} />Karim</Past>), "et de", trou(<Past><Rond nom="Luc Martin" t={52} />Luc</Past>), "aussi."]} />
    {f >= 854 ? <Pastille g={luc} de={852} vues={[{ de: 861, a: 1e9, n: <><Rond nom="Luc Martin" t={52} />Luc</> }]} /> : null}
    {f >= 472 ? <Pastille g={g} de={472} vues={PAST} /> : null}
  </>);
};
const Titres2 = () => {
  const f = useF(); if (f < 904 || f > 1196) return null;
  const g = etape<R>(f, { ...R0, x: 760, y: 402, w: 470, h: 122, r: 61, ...PO }, [[916, 14, { w: 797 }], [988, 18, { x: 1083, y: 103, w: 218, h: 76, r: 38 }], [1060, 14, { x: 1094, w: 228 }], [1118, 14, { x: 1109, y: 81, w: 250 }]]);
  return (<>
    <Phrase y={349} taille={84} de={905} a={985} m={["Vous retrouvez"]} />
    <Phrase y={455} taille={84} de={911} a={985} m={["toutes vos", trou(<Past h={122} style={{ fontSize: 61, letterSpacing: "-0.04em", gap: 20, padding: "0 42px 0 38px" }}><Canal t={56} genre="courriel" /><Canal t={56} genre="message" /><Canal t={56} genre="appel" /><span style={{ marginLeft: 12 }}>demandes clients</span></Past>, 8)]} />
    <Phrase clair y={139} de={999} a={1059} mode="balaye" m={["Les réponses sont", trou(<Past><Check size={44} />prêtes.</Past>)]} />
    <Phrase clair y={139} de={1063} a={1117} m={["Il ne vous reste qu’à", trou(<Past><Tuile taille={50} eclat={0} />valider.</Past>)]} />
    <Phrase clair y={117} de={1121} m={["Vous voyez ce qui est", trou(<Past><Check size={44} />répondu.</Past>)]} />
    {f >= 915 ? <Pastille g={g} de={915} vues={PAST2} /> : null}
  </>);
};
/** Le papier du milieu : il monte par-dessus les cartes floues, puis le paysage revient par le haut. */
const PapierDuMilieu = () => { const f = useF(); if (f < 904 || f > 1012) return null; const t = p(f, 988, 22, E.doux), m = `linear-gradient(180deg,transparent ${mix(-60, 100, t)}%,#000 ${mix(0, 160, t)}%)`; return <AbsoluteFill style={{ background: "#f3f2ee", opacity: p(f, 904, 20, E.doux), ...(t > 0 ? { maskImage: m, WebkitMaskImage: m } : {}) }} />; };
/** Tout se floute d'un coup : un groupe laisse la place au fond suivant (référence, 23,9 s et 35,0 s). */
const Relais: React.FC<{ de: number; fondu?: boolean; children: React.ReactNode }> = ({ de, fondu, children }) => { const f = useF(), t = p(f, de, 7, E.doux); return <AbsoluteFill style={t > 0.01 ? { filter: `blur(${22 * t}px)`, transform: `scale(${1 - 0.025 * t})`, opacity: fondu ? 1 - p(f, de + 3, 9, lin) : 1 } : undefined}>{children}</AbsoluteFill>; };

/* ————— 1196 à la fin ————— */
const FIN = 1392;
const Fin = () => {
  const f = useF(); if (f < 1192) return null; const bas = etape(f, { y: 0 }, [[1294, 21, { y: 1050 }, E.chute]]).y, clic = p(f, 1287, 3) * (1 - p(f, 1290, 6)), ouvre = p(f, 1260, 15, E.recul);
  const t = etape(f, { x: 663, y: 467, t: 64 }, [[1291, 11, { x: 482, y: 292, t: 132 }, E.jet], [1300, 25, { x: 816, y: 281.5, t: 288 }, E.recul]]), ecrin = p(f, 1327, 12), reflet = p(f, 1344, 20, E.doux);
  return (<>
    <AbsoluteFill style={{ transform: `translateX(${190 * p(f, 1242, 12, E.recul)}px)` }}><Phrase clair y={308} taille={43} de={1193} a={1244} m={["Reçue à 21 h."]} /><Phrase clair y={364} taille={43} de={1207} a={1246} m={["Prête à 21 h."]} /></AbsoluteFill>
    {f < 1322 ? <AbsoluteFill style={{ transform: `translateY(${bas}px)`, filter: bas > 60 && bas < 1050 ? "blur(3px)" : undefined }}>
      <Phrase clair y={280} taille={43} de={1243} m={["Répondez à vos clients"]} /><Phrase clair y={338} taille={43} de={1249} opacite={0.6} m={["même après la fermeture."]} />
      {f >= 1257 ? <div style={{ position: "absolute", left: 0, top: 429, width: 1920, display: "flex", justifyContent: "center" }}><Past verre h={140} w={mix(150, 730, ouvre)} style={{ padding: `0 0 0 ${mix(43, 68, ouvre)}px`, gap: 28, margin: 0, fontSize: 43, letterSpacing: "-0.045em", justifyContent: "flex-start", overflow: "hidden", opacity: 1, transform: `scale(${(1 - 0.03 * clic) * mix(0.5, 1, p(f, 1257, 9, E.jet))})` }}>
        <span style={{ position: "relative", display: "inline-flex", flex: "none", opacity: p(f, 1257, 3, lin) }}><Tuile taille={64} eclat={0.2} style={{ opacity: f < 1291 ? 1 : 0 }} />{f >= 1292 ? <span style={{ position: "absolute", inset: 4, borderRadius: 99, background: "#fff", display: "grid", placeItems: "center", transform: `scale(${p(f, 1292, 9)})` }}><Coche de={1294} t={34} c={ROUGE} e={3} /></span> : null}</span>
        <span style={{ flex: "none", whiteSpace: "nowrap", opacity: p(f, 1265, 7, lin) }}>Réserver un appel</span><span style={{ flex: "none", width: 2, height: 46, background: "rgba(255,255,255,.4)", marginLeft: -2, opacity: p(f, 1269, 6, lin) }} /><span style={{ flex: "none", color: "rgba(255,255,255,.72)", fontWeight: 500, opacity: p(f, 1269, 7, lin) }}>Offert</span></Past></div> : null}
      <Phrase clair y={641} taille={30} graisse={500} de={1270} m={["omegaai.fr"]} />
      <Curseur taille={54} de={1270} clics={[1290]} cles={[{ f: 1270, x: 1560, y: 860 }, { f: 1284, x: 1216, y: 536 }]} /></AbsoluteFill> : null}
    {ecrin > 0 ? <div style={{ position: "absolute", left: 751, top: 217, width: 418, height: 418, borderRadius: 116, opacity: Math.min(1, ecrin * 1.3), transform: `scale(${mix(0.86, 1, ecrin)})`, background: "linear-gradient(180deg,rgba(255,255,255,.42),rgba(255,255,255,.2))", border: "1.5px solid rgba(255,255,255,.55)", boxSizing: "border-box", backdropFilter: "blur(20px)", boxShadow: "0 30px 70px rgba(10,40,55,.25)" }} /> : null}
    {f >= 1291 ? <div style={{ position: "absolute", left: t.x, top: t.y, width: t.t, height: t.t, borderRadius: t.t * 0.225, overflow: "hidden", boxShadow: `0 ${t.t * 0.09}px ${t.t * 0.3}px rgba(255,39,0,.18), 0 ${t.t * 0.02}px ${t.t * 0.06}px rgba(255,39,0,.13)` }}><Tuile taille={t.t} eclat={0} />{reflet > 0 && reflet < 1 ? <div style={{ position: "absolute", top: "-30%", bottom: "-30%", width: "34%", left: `${mix(-50, 120, reflet)}%`, transform: "rotate(18deg)", background: "linear-gradient(90deg,transparent,rgba(255,255,255,.5),transparent)" }} /> : null}</div> : null}
    <Vue de={1336} dy={0} flou={0} style={{ left: 0, right: 0, top: 704 - 48 * 0.58, textAlign: "center", ...geist, letterSpacing: "-0.045em", fontSize: 48, fontWeight: 600, lineHeight: 1.16, filter: "drop-shadow(0 2px 12px rgba(10,40,60,.26))" }}><Tape clair de={1337} cad={1.5} trait={3} t={["omegaai.fr"]} /></Vue>
  </>);
};

export const DUREE_DEMANDES = FIN;
export const Demandes: React.FC = () => <AbsoluteFill className="une" style={{ background: "#6f9fb0", overflow: "hidden" }}><style>{UNE_POLICE}</style><AvecCharte charte="ref2">
  <Fond /><Heure /><Ouverture /><CourbeQuiSuit /><Demain /><Milieu /><Marie />
  <Relais de={902}><Macro /><LaListe /><Carte /><Titres /></Relais>
  <PapierDuMilieu /><Relais de={1182} fondu><Pile /><Valide /><Titres2 /></Relais>
  <Fin /></AvecCharte></AbsoluteFill>;
