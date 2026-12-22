import React, { useId } from "react";
import { AbsoluteFill, Easing, Img, staticFile } from "remotion";
import { CREME, Feuille, Mot, NUIT, Prise, Repere, ROSE, VERT } from "../kit/Craie";
import { freine, Main, part } from "../kit/Mouvement";
import { E, INTER, mix, MONO, p, Plan, suivre, useF } from "../kit/theme";

/**
 * FILM 6 · LA COMPTABILITÉ QUI SE TIENT À JOUR, d'après T0, plan par plan, à son rythme : départs et arrêts secs, image nette, pas de fondu.
 * L'instant écrit devant chaque plan est celui de la référence. Découpage et passages : decoupages/6-comptabilite.md. Images fixes d'origine : commit 13afaa3.
 * K règle d'un coup la taille de tous les mots : 1 = la taille mesurée sur la référence.
 * Tout se compte en images à 30 i/s. Les largeurs de mots (en em) sont mesurées dans la police : un mot qui entre ne déplace jamais les autres.
 */
const K = 0.92, ENCRE = "#04130c", N = "#0b0b0b", GR = "#8b8b8b";
const lin = (t: number) => t, SEC = Easing.bezier(0.42, 0, 0.12, 1);
const petit: React.CSSProperties = { fontFamily: INTER, fontWeight: 450, letterSpacing: "-0.01em" };
type Boite = [number, number, number, number];
const boite = (a: Boite, b: Boite, t: number) => a.map((v, i) => mix(v, b[i], t)) as Boite;

const Fond: React.FC<{ c: string }> = ({ c }) => <AbsoluteFill style={{ background: c }} />;
const Note: React.FC<{ x: number; y: number; ancre?: "start" | "middle" | "end"; c?: string; g?: number; o?: number; children: string }> = ({ x, y, ancre = "middle", c = CREME, g = 450, o = 1, children }) => o <= 0 ? null : <text x={x} y={y} textAnchor={ancre} fill={c} fillOpacity={o} style={{ ...petit, fontSize: 36, fontWeight: g }}>{children}</text>;
const Texte: React.FC<{ x: number; y: number; t: number; g?: number; c?: string; ancre?: "start" | "middle" | "end"; children: string }> = ({ x, y, t, g = 560, c = N, ancre = "start", children }) => <text x={x} y={y} textAnchor={ancre} fill={c} style={{ ...petit, fontSize: t, fontWeight: g, letterSpacing: "-0.025em" }}>{children}</text>;
/** `mercury` 20,9 à 22,3 s : le montant arrive chiffre par chiffre, d'en haut, de gauche à droite, dans sa ligne. Une fois posé, c'est un `Texte` ordinaire. */
const Roule: React.FC<{ x: number; y: number; t: number; g: number; de: number; children: string }> = ({ x, y, t, g, de, children }) => {
  const f = useF(), h = [...children].map((_, i) => -1.12 * t * (1 - p(f, de + i * 0.9, 5, E.arrivee)));
  if (f <= de) return null;
  if (h[h.length - 1] === 0) return <Texte x={x} y={y} t={t} g={g}>{children}</Texte>;
  return <Dans b={[x - 20, y - 0.86 * t, x + 7 * t, y + 0.24 * t]}><text x={x} y={y} dy={h.map((v, i) => v - (i ? h[i - 1] : 0)).join(" ")} fill={N} style={{ ...petit, fontSize: t, fontWeight: g, letterSpacing: "-0.025em" }}>{children}</text></Dans>;
};
const Filets: React.FC<{ d: string; jour?: boolean }> = ({ d, jour }) => <path d={d} fill="none" stroke={jour ? "#3c3c3c" : "#cfcfcf"} strokeWidth={2} />;
/** Les poignées d'un cadre qu'on redimensionne. */
const Poignees: React.FC<{ pts: [number, number][]; t?: number }> = ({ pts, t = 1 }) => t <= 0 ? null : <>{pts.map(([x, y], i) => <rect key={i} x={x - 13 * t} y={y - 13 * t} width={26 * t} height={26 * t} fill={VERT} />)}</>;
const coins = ([a, b, c, d]: Boite): [number, number][] => [[a, b], [c, b], [a, d], [c, d]];
/** Les quatre tirets d'un cadre, qui traversent l'image. */
const trait = ([a, b, c, d]: Boite) => `M${a} -200V1280M${c} -200V1280M-200 ${b}H2120M-200 ${d}H2120`;
/** Ne montrer que l'intérieur d'une boîte. */
const Dans: React.FC<{ b: Boite; children: React.ReactNode }> = ({ b: [x0, y0, x1, y1], children }) => { const id = `d${useId().replace(/[^a-z0-9]/gi, "")}`; return x1 <= x0 || y1 <= y0 ? null : <><clipPath id={id}><rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} /></clipPath><g clipPath={`url(#${id})`}>{children}</g></>; };
/** Un mot monte et se pose en six images. `a` : image où il est sorti par le haut, de `haut` pixels. */
const Monte: React.FC<{ de: number; a?: number; haut?: number; dy?: number; nuit?: boolean; children: React.ReactNode }> = ({ de, a = 1e9, haut = 460, dy = 48, nuit, children }) => { const f = useF(), t = p(f, de, 6, E.jet), q = part(f, a, 7); return f < de || q >= 1 ? null : <g transform={`translate(0 ${dy * (1 - t) - haut * q})`} opacity={nuit ? 1 : Math.min(1, 0.4 + 0.6 * p(f, de, 4, lin))}>{children}</g>; };

/* ------------------------------------------------------------------ 0 à 0,77 s */
/* Geste d'après granola 1,2 à 2,4 s : le cadre se referme sur le mot, le bloc se remplit, puis le mot grandit dans sa case. Les repères pâles sont ses largeurs d'avant. */
const Un = () => {
  const f = useF(), c = p(f, -1, 10, E.arrivee), g1 = p(f, 15, 4, SEC), g2 = p(f, 20, 5, SEC), v = p(f, 9, 6, E.recul), q = part(f, 32.5, 11);
  const b: Boite = [mix(-60, 642, c), mix(-60, 412, c), mix(mix(mix(1980, 1500, c), 1610, g1), 1740, g2), mix(1140, 712, c)], l = b[2] - b[0], m = (b[0] + b[2]) / 2, ta = 236 * K * Math.min(1, mix(858, 1098, (g1 + g2 * 1.2) / 2.2) / 1098);
  const mot = (couleur: string) => <Mot x={m} y={562 + ta * 0.258} taille={ta} couleur={couleur} ancre="middle">grandissez</Mot>;
  return <><Fond c={CREME} /><Feuille><g transform={`translate(${-231 * q} ${-22 * q})`}><Repere jour force={0.8} d={trait(b)} />
    {g1 > 0 ? <Repere jour force={0.18} d="M1500 -200V1280" /> : null}{g2 > 0 ? <Repere jour force={0.34} d="M1610 -200V1280" /> : null}
    <Mot x={181 + 60 * freine(f, -1, 3) - 260 * q} y={618} taille={218 * K} couleur="#1a1a1a">Vous</Mot>
    <Monte de={2}>{v < 1 ? mot("#1a1a1a") : null}</Monte>{v > 0 ? <Dans b={[b[0], b[1], b[0] + l * v, b[3]]}><rect x={b[0]} y={b[1]} width={l} height={b[3] - b[1]} fill={VERT} />{mot(ENCRE)}</Dans> : null}</g></Feuille></>;
};

/* ------------------------------------------------------------------ 0,77 à 3,07 s */
/** Un repère bombé, prolongé hors de l'image : `a` au bord, `c` son point de contrôle au milieu. */
const arcH = (a: number, c: number) => { const m = (a + c) / 2, e = m + (a - m) * 2.78; return `M-640 ${e}Q960 ${2 * m - e} 2560 ${e}`; };
const arcV = (a: number, c: number) => { const m = (a + c) / 2, e = m + (a - m) * 3.43; return `M${e} -460Q${2 * m - e} 540 ${e} 1540`; };
const GH = [[356, 288, 455], [728, 796, 640], [206, 128, 308], [878, 956, 786], [108, 52, 175], [976, 1032, 920]], GV = [[282, 216, 630], [1638, 1704, 1290], [150, 84, 316], [1770, 1836, 1604], [64, 18, -80], [1856, 1902, 2000]];
const RANG = [[330, 0, 288, 498, 1392], [447, 300, 436, 436, 1474], [600, 440, 660, 354, 1556], [760, 660, 790, 436, 1474], [858, 806, 912, 498, 1392]];
const LEGENDES: [number, number, string][] = [[760, 142, "412 clients"], [392, 292, "ventes"], [226, 378, "42 factures"], [160, 506, "128 400 €"], [128, 626, "ce mois-ci"], [1764, 506, "à payer"], [1770, 626, "14 870,40 €"], [1700, 764, "9 factures"], [1530, 842, "achats"], [1160, 966, "86 fournisseurs"]];
/* 0,77 s : le cadre part des coins du bloc vert et s'écarte. 1,65 s : la grille se redresse, le mot recule. 1,8 s : ses copies sortent. 2,85 s : on plonge dans la case du milieu, qui devient la touche. */
const Deux = () => {
  const f = useF(), s = mix(0.777, 1, 1 - freine(f, -0.5, 3)) * (1 + 0.0014 * f), u = p(f, 25, 6, SEC), q = part(f, 69.5, 11), z = 5.2 ** q, plein = p(f, 61, 5, E.recul);
  const ta = 181 * K * 1.02, l = (3.089 * ta) / 2, sr = (r: number) => s ** (1 + 0.3 * r), pos = (a: number, c0: number, r: number) => c0 + (a - c0) * sr(r);
  const mot = (couleur?: string) => <Mot x={960} y={mix(540 + 166 * s, 600, u)} taille={mix(466 * K * s, ta, u)} ancre="middle" couleur={couleur}>Grandir</Mot>;
  const sort = (de: number) => p(f, de, 8, E.arrivee);
  return <><Fond c={NUIT} /><Feuille><g transform={`translate(960 547.5) scale(${z}) translate(-960 -547.5)`}>
    {GH.map(([a, c, v], i) => { const r = i >> 1; return <Repere key={i} force={mix([0.5, 0.3, 0.18][r], 0.24, u)} d={arcH(mix(pos(a, 540, r), v, u), mix(pos(c, 540, r), v, u))} />; })}
    {GV.map(([a, c, v], i) => { const r = i >> 1; return <Repere key={i} force={mix([0.5, 0.3, 0.18][r], 0.24, u)} d={arcV(mix(pos(a, 960, r), v, u), mix(pos(c, 960, r), v, u))} />; })}
    <Poignees t={1 - p(f, 24, 5, E.recul)} pts={coins([960 - 706.5 * s, 540 - 199.6 * s, 960 + 706.5 * s, 540 + 203.6 * s])} />
    {f > 28 ? RANG.map(([y, a, b, g, d], i) => { const k = sort(28 + Math.abs(i - 2) * 2.5), c = sort(28.4 + Math.abs(i - 2) * 2.5), Y = mix(600, y, k); return <Dans key={i} b={[0, a, 1920, b]}>
      {i === 2 ? null : <Dans b={[632, 0, 1288, 1080]}><Mot x={960} y={Y} taille={ta} ancre="middle">Grandir</Mot></Dans>}
      <Dans b={[0, 0, 608, 1080]}><Mot x={mix(960 - l, g, c)} y={Y} taille={ta}>Grandir</Mot></Dans><Dans b={[1312, 0, 1920, 1080]}><Mot x={mix(960 + l, d, c)} y={Y} taille={ta} ancre="end">Grandir</Mot></Dans></Dans>; }) : null}
    {LEGENDES.map(([x, y, t], i) => <Note key={t} x={x} y={y} o={p(f, 35 + i * 1.4, 2, lin)}>{t}</Note>)}
    {u < 1 ? mot() : <Dans b={[632, mix(440, 456, plein), 1288, mix(660, 639, plein)]}><g transform={`translate(960 547.5) scale(${1 + 0.6 * q}) translate(-960 -547.5)`}>{mot()}</g>{plein > 0 ? <Dans b={[631, 456, 631 + 658 * plein, 639]}><rect x={631} y={456} width={658} height={183} fill="#e7e5e3" /><g transform={`translate(960 547.5) scale(${1 + 0.6 * q}) translate(-960 -547.5)`}>{mot("#4b4844")}</g></Dans> : null}</Dans>}
  </g></Feuille></>;
};

/* ------------------------------------------------------------------ 3,07 à 4,27 s */
/* Trait d'après zapier 16 à 17,3 s : droit, d'épaisseur constante, tiré d'un coup. À la coupe, « écriture » est à la place et à la taille de « comptes ». */
const Trois = () => {
  const f = useF(), s = 1 - 0.17 * freine(f, -0.5, 3), q = part(f, 36.5, 11), z = 1.1705 ** q, ta = 176 * K, m = (x: number, t: string) => <Mot x={x} y={600} taille={ta} couleur="#4b4844" graisse={450} chasse={-0.028}>{t}</Mot>;
  const a = 456 + 1236 * p(f, 24, 5, E.chute), b = 456 + 1236 * p(f, 11, 5, SEC);
  return <><Fond c={CREME} /><AbsoluteFill style={{ transformOrigin: "2046px 600px", transform: `scale(${z})` }}><AbsoluteFill style={{ transformOrigin: "960px 600px", transform: `scale(${s})` }}>
    <div style={{ position: "absolute", left: 318, top: 312, width: 2400, height: 1400, borderRadius: 236, background: "linear-gradient(180deg,#e9e7e5,#e5e3e1)", boxShadow: "inset 0 0 0 3px #dedcd8, inset 0 0 0 11px #f4f2ef, inset 0 0 0 13px #e2e0dc" }} />
    <Feuille><g transform={`translate(${-560 * q} 0)`}>{m(450, "Saisir")}<Monte de={1.5}>{m(450 + 2.43 * ta, "une")}</Monte></g><Monte de={3.5}>{m(450 + 4.21 * ta, "écriture")}</Monte>{b > a ? <rect x={a} y={548} width={b - a} height={11} fill={VERT} /> : null}</Feuille></AbsoluteFill></AbsoluteFill></>;
};

/* ------------------------------------------------------------------ 4,27 à 14,0 s : tout ce qui est noir, une seule caméra */
/** Le premier cercle, à l'écran : x de son centre, échelle. Les suivants sont à 1345 et 2690 pixels de lui. */
const SAUT = Easing.bezier(0.45, 0, 0.1, 1);
const cercles = (f: number) => suivre<{ x: number; s: number }>(f, [{ f: 24, x: 514, s: 0.651 }, { f: 37, x: 712, s: 1, ease: SAUT }, { f: 56, x: 690, s: 1, ease: lin }, { f: 69, x: -190, s: 1, ease: SAUT }, { f: 82, x: -222, s: 1, ease: lin }, { f: 95, x: -650, s: 1, ease: SAUT }, { f: 97, x: -660, s: 1, ease: lin }, { f: 117, x: -1262, s: 1, ease: SAUT }, { f: 130, x: -1280, s: 1, ease: lin }]);
const PAS = 1345, R = 462, DISQUE = 121;
const demi = (x: number, c: "g" | "d", r = R) => `M${x} ${540 - r}A${r} ${r} 0 0 ${c === "d" ? 1 : 0} ${x} ${540 + r}`;
const tour = (x: number, r = R) => `M${x - r} 540a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`;
/** Un trait blanc qui se trace. */
const Trace: React.FC<{ d: string; t: number }> = ({ d, t }) => t <= 0 ? null : <path d={d} fill="none" stroke="#fff" strokeWidth={6} pathLength={1} strokeDasharray={t >= 1 ? undefined : `${t} 2`} />;
/** Le demi-cercle se remplit avec son mot : le vert entre par la gauche, et sort par la droite quand on passe au suivant. */
const Demi: React.FC<{ x: number; cote: "g" | "d"; a: number; b: number; mot: (c?: string) => React.ReactNode }> = ({ x, cote, a, b, mot }) => { const o = cote === "g" ? x - R : x; return <>{mot()}<Dans b={[o + R * b, 0, o + R * a, 1080]}><path d={`${demi(x, cote)}Z`} fill={VERT} />{mot(ENCRE)}</Dans></>; };

/* 4,27 s, 5,37 s, 6,45 s, 7,2 s, 7,58 s */
const Cercles = () => {
  const f = useF(), { x, s } = cercles(f), v = 2900 * p(f, 118, 8.5, E.chute), ta = 206 * K, g = 960 - (7.541 * ta) / 2, parti = (de: number) => 1900 * p(f, de, 7, (t) => t ** 2.2);
  const phrase: [string, number, number, number][] = [["comptes", 3.853, -7, 22.5], ["vos", 2.181, 6, 23.5], ["mais", 0, 10, 24.5]];
  return <Feuille><g transform={`translate(${x - v} 540) scale(${s}) translate(0 -540)`}>
    <Repere d={`M0 ${540 - R}L-900 ${540 - R - 180}M0 ${540 + R}L-900 ${540 + R + 180}M0 ${540 - R}V${540 + R}`} /><Repere d={tour(0)} /><Repere d={tour(PAS)} /><Repere d={`M${PAS} -300V1380`} />{f > 60 ? <Repere d={`${tour(2 * PAS)}M${2 * PAS} ${540 - R}V${540 + R}M${2 * PAS} ${540 - R}L${2 * PAS + 900} ${540 - R - 180}M${2 * PAS} ${540 + R}L${2 * PAS + 900} ${540 + R + 180}`} /> : null}
    {f < 40 ? <g transform={`translate(${PAS} 540) scale(${1 / 0.651})`}><Note x={0} y={-326 - 260 * part(f, 34, 11)} o={p(f, 12, 2, lin)}>saisie</Note><Note x={0} y={356 + 260 * part(f, 34, 11)} o={p(f, 14, 2, lin)}>tableurs</Note></g> : null}
    <Demi x={0} cote="d" a={p(f, 37, 7, E.recul)} b={p(f, 60, 8, E.recul)} mot={(c) => <Monte de={31.5} nuit><Mot x={60} y={588} taille={200 * K} couleur={c}>sont</Mot></Monte>} />
    <Trace d={`M0 ${540 - R}V${540 + R}`} t={p(f, 35, 6, SEC)} /><Trace d={demi(0, "d")} t={p(f, 38, 9, SEC)} /><Trace d={demi(0, "g")} t={p(f, 60, 6, SEC)} />
    <Demi x={PAS} cote="g" a={p(f, 69, 7, E.recul)} b={p(f, 86, 8, E.recul)} mot={(c) => <Monte de={64} nuit><Mot x={PAS - 411} y={588} taille={166 * K} couleur={c}>tenus</Mot></Monte>} />
    <Trace d={`M${PAS} 1090V-20`} t={p(f, 63, 9, SEC)} /><Trace d={demi(PAS, "g")} t={p(f, 67, 9, SEC)} /><Trace d={demi(PAS, "d")} t={p(f, 100, 8, SEC)} />
    <Monte de={88} nuit><Mot x={PAS + 114} y={586} taille={192 * K}>par</Mot></Monte>
    <Trace d={`M${2 * PAS} ${540 - R}L${2 * PAS + 900} ${540 - R - 180}`} t={p(f, 110, 7, SEC)} /><Trace d={`M${2 * PAS} ${540 + R}L${2 * PAS + 900} ${540 + R + 180}`} t={p(f, 112, 7, SEC)} />
  </g>
  {f < 38 ? <g>{phrase.map(([t, o, de, a]) => { const e = t === "comptes" ? 0.97 + 0.03 * (1 - freine(f, -0.5, 3)) : 1, X = g + o * ta; return <Monte key={t} de={de} nuit><g transform={`translate(${parti(a)} 0) translate(960 600) scale(${e}) translate(-960 -600)`}><Mot x={X} y={600} taille={ta}>{t}</Mot></g></Monte>; })}</g> : null}</Feuille>;
};

/** Le tableur commence ici, 8,37 s dans la référence. La caméra avance de 1340 pixels jusqu'au second tableau. */
const S0 = 124, P2 = 1340;
const TEINTES = ["#f9c3d6", "#f7a4c1", "#f36b9b", "#f36b9b", "#f36b9b", "#f7a4c1"];
const Montant: React.FC<{ n?: number }> = ({ n = 10 }) => <text x={150} y={64} textAnchor="middle" fill={ENCRE} style={{ fontFamily: INTER, fontSize: 38, fontWeight: 480, letterSpacing: "-0.005em" }}>{[..."1 032,48 €"].map((c, i) => <tspan key={i} fillOpacity={i < n ? 1 : 0}>{c}</tspan>)}</text>;
/* 7,8 s le dernier disque ; 8,37 s la feuille ; 9,6 s la case est traînée ; 11,6 s l'erreur ; 12,9 s tout s'efface sauf elle */
const Tableur = () => {
  const n = useF(), f = n - S0, k = p(n, DISQUE, 8, SEC), cx = cercles(n).x + 2 * PAS, rempli = p(n, 105, 7, E.recul);
  const c = P2 * p(f, 44, 42, Easing.bezier(0.45, 0, 0.22, 1)), t = p(f, 41, 41, Easing.bezier(0.45, 0, 0.2, 1)), leve = p(f, 40, 11, E.doux) * (1 - p(f, 68, 14, E.doux)), glisse = (i: number) => p(f, 42 + i * 2.5, 36 - i, Easing.bezier(0.4, 0, 0.2, 1));
  const serre = p(f, 134, 9, SEC), cadre: Boite = boite([524, 420, 1378, 1200], [820, 852, 1100, 956], serre), der = 9 * serre, dey = 33.5 * serre;
  const cX = mix(764, 813 + P2, t), cY = mix(658, 822, t) - 26 * leve, ang = -21 * leve, rouge = f >= 94, seule = p(f, 143, 4, E.recul);
  const m0 = p(f, 4, 15, E.recul), pose = p(f, 27, 7, E.recul), ra = (ang * Math.PI) / 180, main = { x: mix(1300, 1010, m0) - 8 * pose, y: mix(1140, 724, m0) - 14 * pose }, prise = { x: cX - c + 150 + 118 * Math.cos(ra) - 30 * Math.sin(ra) - 30, y: cY + 51 + 118 * Math.sin(ra) + 30 * Math.cos(ra) - 30 }, lache = p(f, 101, 12, E.doux), sort = p(f, 119, 10, E.sortie);
  const hauts = [460, 558, 658, 760], bas = [420, 520, 620, 720];
  if (f < 0) return <Feuille><Dans b={rempli < 1 ? [cx - R, 0, cx - R + 2 * R * rempli, 1080] : [0, 0, 1920, 1080]}><rect x={mix(cx - R - 2, 764, k)} y={mix(76, 658, k)} width={mix(928, 300, k)} height={mix(928, 102, k)} rx={mix(464, 0, k)} fill={ROSE} /></Dans>
    <Monte de={103.5} nuit><g transform={`translate(${mix(cx, 914, k)} ${mix(540, 709, k)}) scale(${mix(1, 0.3, k)})`}><Mot x={0} y={54} taille={236 * K} ancre="middle" couleur="#fff">vous</Mot></g></Monte></Feuille>;
  const grille = <g transform={`translate(${-c} 0)`}>
    {/* le second tableau, qui attend à droite : ses filets sont ceux du premier, qui ont glissé */}
    <Filets d={hauts.map((y, i) => { const g = glisse(i), e = p(f, i * 1.3 - 1, 9, E.arrivee), a = mix(208, 532 + P2, g), b = mix(208 + 1682 * e, 1370 + P2, p(f, 40 + i * 3, 34, E.recul)); return `M${a} ${mix(y, bas[i], g)}H${b}`; }).join("")} />
    <Filets d={[208, 484, 764, 1064, 1396].map((x, i) => { const e = p(f, 1 + i * 1.4, 10, E.arrivee), q = p(f, 50 + i * 2, 9, E.recul); return q >= 1 ? "" : `M${x} ${460 + 640 * q}V${460 + 640 * e}`; }).join("")} />
    {f > 52 ? <Filets d={[532, 812, 1090, 1370].map((x, i) => `M${x + P2} 420V${420 + 680 * p(f, 54 + i * 5, 12, E.arrivee)}`).join("") + (f < 112 ? [820, 920, 1020].map((y, i) => `M${532 + P2} ${y}H${532 + P2 + 838 * p(f, 74 + i * 3, 9, E.arrivee)}`).join("") : "")} /> : null}
    {["A", "B", "C"].map((l, i) => <Note key={l} x={[624, 914, 1230][i]} y={522} o={p(f, 1 + i * 2, 1, lin)}>{l}</Note>)}{["1", "2", "3"].map((l, i) => <Note key={l} x={346} y={[622, 722, 824][i]} o={p(f, 6 + i * 2, 1, lin)}>{l}</Note>)}
    {["X", "Y", "Z"].map((l, i) => <Note key={l} x={672 + i * 280 + P2} y={484} o={p(f, 76 + i * 3, 1, lin)}>{l}</Note>)}
    {f >= 94 ? TEINTES.map((h, r) => [0, 1, 2].map((q) => { if (r === 3 && q === 1) return null; const de = 94.6 + 3.7 * (Math.abs(r - 3) + 0.8 * Math.abs(q - 1)), o = p(f, de, 4, E.arrivee), x = 534 + q * 279 + P2, y = 522 + r * 100; return o <= 0 ? null : <g key={`${r}${q}`}><rect x={x - 3} y={y - 3} width={282} height={102} fill={NUIT} /><rect x={x + 138 * (1 - o) * 0.5} y={y + 48 * (1 - o) * 0.5} width={276 * (0.5 + 0.5 * o)} height={97 * (0.5 + 0.5 * o)} fill={h} />{f > de + 3 ? <text x={x + 138} y={y + 61} textAnchor="middle" fill={`rgba(90,0,36,${[0.3, 0.45, 1, 1, 1, 0.45][r] * (q === 1 || r === 3 ? 1 : 0.36)})`} style={{ fontFamily: MONO, fontSize: 38, fontWeight: 480 }}>###</text> : null}</g>; })) : null}
    {/* la case : elle naît de « vous », se remplit de vert, se fait taper, traîner, puis rougit */}
    <g transform={`translate(${cX} ${cY}) rotate(${ang} 150 51)`}>{rouge ? <><rect x={-3} y={-3} width={282} height={102} fill={NUIT} /><rect x={0} y={0} width={276} height={97} fill={ROSE} />{f > 97 ? <text x={138} y={61} textAnchor="middle" fill="#3d0019" style={{ fontFamily: MONO, fontSize: 38, fontWeight: 480 }}>###</text> : null}</>
      : <><Dans b={[300 * p(f, 7, 4, E.recul), 0, 300, 102]}><rect width={300} height={102} fill={ROSE} /><g transform="translate(150 51) scale(.3)"><Mot x={0} y={54} taille={236 * K} ancre="middle" couleur="#fff">vous</Mot></g></Dans><rect width={300 * p(f, 7, 4, E.recul)} height={102} fill={VERT} /><Montant n={Math.floor((f - 11) / 0.9) + 1} /></>}</g>
  </g>;
  return <><Feuille>
    <Repere d={`M${208 - c} 0V${460 * p(f, 0, 8, E.arrivee)}M0 ${mix(360, 420, glisse(1))}H1920`} />{f > 44 && serre <= 0 ? <Repere d={`M${524 + P2 - c} -20V1100M${1378 + P2 - c} -20V1100`} /> : null}
    <g transform={`translate(${-c} 0)`}><Monte de={S0 - 1} nuit><Mot x={238} y={318} taille={204 * K}>chaque</Mot></Monte><Monte de={S0 + 2} nuit><Mot x={238 + 3.33 * 204 * K} y={318} taille={204 * K}>ligne</Mot></Monte></g>
    {["à", "la", "main"].map((m, i) => <Monte key={m} de={S0 + 47 + i * 3} a={S0 + 91.5 + i * 1.2} nuit><Mot x={mix(1705, 1949, p(f, 56, 30, E.recul)) - c + [0, 0.698, 1.587][i] * 204 * K} y={332} taille={204 * K}>{m}</Mot></Monte>)}
    <Monte de={S0 + 95.5} a={S0 + 130} nuit><Mot x={951} y={346} taille={232 * K} couleur="#fff" graisse={620} ancre="middle" chasse={0.02}>!!</Mot></Monte>
    {serre > 0 ? <><Dans b={cadre}><g transform={`translate(${der} ${dey})`}>{grille}</g></Dans>{n < 280 ? <Repere force={mix(0.24, 0.34, serre)} d={trait(cadre)} /> : null}{seule > 0 ? <rect x={820} y={852} width={280 * seule} height={104} fill={VERT} /> : null}</> : grille}</Feuille>
    {f < 35 ? <Main x={main.x} y={main.y} taille={58} /> : sort < 1 ? <Prise x={mix(prise.x, 1026, lache)} y={mix(prise.y, 1006, lache) + 140 * sort} /> : null}</>;
};
const Noir = () => { const f = useF(); return <><Fond c={NUIT} />{f < 128 ? <Cercles /> : null}{f > 100 ? <Tableur /> : null}</>; };

/* ------------------------------------------------------------------ 13,65 à 17,47 s : du fond vert au rapprochement, une seule image qui se transforme */
const Logo: React.FC<{ h: number; y: number }> = ({ h, y }) => <div style={{ position: "absolute", left: 0, right: 0, top: y, height: h, display: "flex", justifyContent: "center", alignItems: "center", gap: h * 0.12, fontFamily: INTER, fontWeight: 640, fontSize: h * 0.98, letterSpacing: "-0.055em", lineHeight: 1, color: "#050505" }}><Img src={staticFile("logo/omega-noir.png")} style={{ width: h * 1.06, height: h * 1.06 }} />Omega</div>;
const CASE: Boite = [820, 852, 1100, 956], TOUT: Boite = [-14, -14, 1934, 1094], CADRE: Boite = [624, 424, 1310, 656], FACTURE: Boite = [208, 460, 964, 1000];
/* 13,65 s la case remplit l'écran ; 14,0 s le logo ; 14,63 s le vert se retire et son bord devient le cadre (granola 1,15 à 1,9 s) */
const Voici = () => {
  const f = useF(), a = p(f, 0, 12, Easing.bezier(0.75, 0, 0.25, 1)), b = p(f, 29, 9, SEC), v = p(f, 39, 6, E.recul), g = p(f, 53, 10, SEC), haut = 760 * part(f, 58.5, 9);
  const vert = f < 20 ? boite(CASE, TOUT, a) : boite(TOUT, CADRE, b), cadre = f < 40 ? vert : boite(CADRE, FACTURE, g), e = mix(0.82 + 0.18 * p(f, 5, 12, E.arrivee), 0.44, b), x = 292 - 420 * (1 - p(f, 12, 6, E.arrivee)) - 760 * part(f, 32, 6);
  return <>{f > 14 ? <Fond c="#fff" /> : null}<Feuille>{v < 1 ? <rect x={vert[0] + (vert[2] - vert[0]) * v} y={vert[1]} width={(vert[2] - vert[0]) * (1 - v)} height={vert[3] - vert[1]} fill={VERT} /> : null}</Feuille>
    <AbsoluteFill style={{ clipPath: f < 14 ? `inset(${Math.max(0, vert[1])}px ${Math.max(0, 1920 - vert[2])}px ${Math.max(0, 1080 - vert[3])}px ${Math.max(0, vert[0])}px)` : undefined }}><AbsoluteFill style={{ transform: `translateY(${70 * (1 - p(f, 5, 12, E.arrivee)) - haut}px) scale(${e})` }}><Logo h={300} y={390} /></AbsoluteFill>
      {f > 11 && f < 33 ? <div style={{ ...petit, position: "absolute", left: x, top: 678, fontSize: 40, color: ENCRE }}>Voici</div> : null}</AbsoluteFill>
    {f < 14 || f > 28 ? <Feuille>{f > 33 && f < 58 ? [[500, 346, 1434, 734], [330, 238, 1604, 842]].map((w, i) => <Repere key={i} jour force={[0.3, 0.18][i] * p(f, 35 - i, 2, lin) * (1 - p(f, 47 + i * 2, 4, lin))} d={trait(w as Boite)} />) : null}
      {f < 63 ? <Repere jour={f > 14} force={f > 14 ? 0.8 : 0.34} d={`M${cadre[0]} -200V1280M${cadre[2]} ${mix(-200, 360, g)}V1280M-200 ${cadre[1]}H2120M-200 ${cadre[3]}H2120`} /> : null}<Poignees t={p(f, 37, 4, E.arrivee) * (1 - p(f, 51, 4, E.recul))} pts={coins(cadre)} /></Feuille> : null}</>;
};

/**
 * LE PLAN AJOUTÉ, après 15,45 s : une pièce est lue, puis rangée, puis rapprochée. T0 montre à cet endroit son logiciel entier ; ici, une seule chose à lire à la fois.
 * Les champs qui se remplissent : rampcompta 28,9 à 31,1 s. Le cadre en tirets : granola 1,6 s. Grille : T0 9,4 s, au jour. Composition du glissement : T0 10,5 s, sans main.
 */
const BANDE = [460, 640, 820], LU = [10, 20, 30], P3 = 1720, X = [208, 484, 904, 1124, 1444, 1712];
const LECTURES: Boite[] = [[0, 460, 756, 1000], [26, 498, 434, 562], [602, 688, 738, 772], [490, 868, 738, 952]];
const CHAMPS = [["Tiers", "Papeteries Dumas"], ["Pièce", "8841"], ["Montant", "1 032,48 €"]];
const LIGNES = [["F-2053", "Roux Conseil", "Ventes", "1 920,00 €", "Envoyée"], ["8841", "Papeteries Dumas", "Achats", "", "Payée"], ["BC-0119", "Papeteries Dumas", "Achats", "2 496,00 €", "Envoyée"], ["D-0314", "Bertin & Cie", "Ventes", "1 384,32 €", "Brouillon"]];
const croit = (f: number, de: number, a: number, b: number, d = 8) => mix(a, b, p(f, de, d, E.arrivee));
const Titre: React.FC<{ x: number; de: number; a?: number; mots: [string, number][] }> = ({ x, de, a, mots }) => <>{mots.map(([m, o], i) => <Monte key={m} de={de + i * 3} a={a === undefined ? undefined : a + i}><Mot x={x + o * 204 * K} y={318} taille={204 * K} couleur={N}>{m}</Mot></Monte>)}</>;

const Lue = () => {
  const f = useF(), c = P3 * p(f, 45, 17, SEC), g = p(f, -3, 10, SEC), mont = 260 * (1 - p(f, 0, 9, E.arrivee)), cadre = boite(CADRE, FACTURE, g), oeil = [5, 14.5, 24.5].reduce((b, de, i) => boite(b, LECTURES[i + 1], p(f, de, 5, SEC)), LECTURES[0]);
  const range = p(f, 46, 16, Easing.bezier(0.5, 0, 0.15, 1)), pris = f >= 45, vol = p(f, 81, 8, SEC), fente = p(f, 89, 8, SEC), vide = p(f, 81, 6, E.recul), fini = f >= 97;
  const bC = boite([1030, 848, 1786, 972], [1124, 658, 1444, 760], range), plat = p(f, 88, 9, SEC), trait0 = 134 + 90 * p(f, 99, 9, SEC);
  const z = p(f, 120, 13, SEC), sorti = part(f, 162.5, 11), zoom = 2.6 ** sorti * (1 + 0.0005 * Math.max(0, f - 133));
  const m1 = { x: mix(mix(1379.7, 1332.4, range), 465, vol), y: mix(mix(925, 722, range), 812, vol), t: mix(mix(44, 36, range), 92, vol) };
  const D = (de: number, o = 60) => ({ opacity: p(f, de, 3, lin), transform: `translateY(${o * (1 - p(f, de, 7, E.arrivee))}px)` });
  /* les deux pièces : du plan large (15,95 s) au plan serré (17,4 s) */
  const G: Boite = boite([208, 460, 848, 860], [-80, 250, 695, 830], z), Dr: Boite = boite([1072, 460, 1712, 860], [1165, 250, 2025, 830], z), mg = mix(48, 76, z), t = mix(44, 56, z), tm = mix(92, 110, z), fin = (l: number, corps: number) => mix(256 + l * corps, 619, z), ly = mix(660, 540, z), lh = mix(10, 12, z), droite = -112 * (1 - fente), l0 = mix(848, 695, z), l1 = mix(848 + trait0, 1165, z);
  return <>{f < 63 ? <Feuille><g transform={`translate(${-c} 0)`}>
      <Titre x={238} de={2.5} mots={[["chaque", 0], ["pièce,", 3.33], ["lue", 5.981]]} />
      <Repere jour d={`M208 -20V460M208 1000V1100M964 ${croit(f, -2, 0, 360)}V460M964 1000V1100M1030 360V${croit(f, 1, 360, 1100)}M1786 360V${croit(f, 3, 360, 1100)}M0 360H${croit(f, -1, 0, 1920)}M0 460H208M0 640H208M0 820H208M0 1000H208${[460, 640, 820, 1000].map((y, i) => `M964 ${y}H${croit(f, i * 1.3, 964, 1920)}`).join("")}`} />
      <Dans b={cadre}><g transform={`translate(${cadre[0]} ${mont})`}><rect x={0} y={460} width={756} height={540} fill="#fff" /><Filets jour d="M0 460H756V1000H0ZM40 640H716M40 820H716" />
        <Texte x={40} y={544} t={48} g={620}>Papeteries Dumas</Texte><g fill="#dcdcdc"><rect x={40} y={574} width={250} height={11} rx={5.5} /><rect x={40} y={598} width={176} height={11} rx={5.5} /></g>
        <Texte x={40} y={745} t={40} g={450}>Facture reçue</Texte><Texte x={716} y={745} t={44} ancre="end">8841</Texte><Texte x={40} y={925} t={40} g={450}>Total TTC</Texte><Texte x={716} y={925} t={44} ancre="end">1 032,48 €</Texte></g></Dans>
      {f > 4 ? <path d={`M${208 + oeil[0]} ${oeil[1]}H${208 + oeil[2]}V${oeil[3]}H${208 + oeil[0]}Z`} fill="none" stroke={N} strokeWidth={2.5} strokeDasharray="13 9" /> : null}
      <linearGradient id="lit"><stop offset="0" stopColor="#7ff0c0" /><stop offset="0.4" stopColor="#12d983" /><stop offset="1" stopColor="#b4f7da" /></linearGradient>
      {CHAMPS.map(([l, v], i) => { const o = p(f, 2 + i * 1.6, 6, E.recul), lu = p(f, LU[i], 5, E.recul), der = i === 2; return der && pris ? null : <g key={l} transform={`translate(1030 ${BANDE[i] + 28})`}><Dans b={[0, 0, 756 * o, 124]}><rect width={756} height={124} fill="#e0fbee" /><Texte x={40} y={76} t={40} g={450} c="#77746f">{l}</Texte><rect x={250} y={56} width={mix(210, 338, p(f, LU[i] - 8, 8, E.doux))} height={13} rx={6.5} fill="url(#lit)" opacity={mix(0.45, 1, p(f, LU[i] - 8, 4, lin))} /></Dans>
        <Dans b={[0, 0, 756 * lu, 124]}><rect width={756} height={124} fill={der ? VERT : "#f2f1ef"} /><Texte x={40} y={76} t={40} g={450} c={der ? ENCRE : "#77746f"}>{l}</Texte><Texte x={250} y={77} t={44} c={der ? ENCRE : N}>{v}</Texte></Dans></g>; })}
    </g></Feuille> : null}
    {/* le tableau arrive de droite, puis se fend en deux */}
    {f > 44 && f < 97 ? <Feuille><g transform={`translate(${P3 - c} 0)`}>
      <Titre x={238} de={44} a={92} mots={[["puis", 0], ["rangée", 1.932]]} /><Repere jour d="M208 -20V460M0 360H1920" />
      <Repere jour force={0.6} d={[658, 760].map((y) => `M${mix(208, 0, p(f, 62, 6, E.arrivee) * (1 - vide))} ${y}H208M1712 ${y}H${mix(1712, 1920, p(f, 62, 6, E.arrivee) * (1 - vide))}`).join("")} />
      <Filets jour d={[558, 658, 760, 960].map((y) => vide >= 1 ? "" : `M208 ${y}H${mix(1712, 208, vide)}`).join("") + X.slice(1, 5).map((x) => vide >= 1 ? "" : `M${x} 460V${mix(1100, 460, vide)}`).join("") + (fente > 0 ? "" : `M208 460H1712M208 860H1712`) + `M208 460V${mix(1100, 860, vide)}M1712 460V${mix(1100, 860, vide)}`} />
      <g opacity={1 - p(f, 81, 2.5, lin)} transform={`translate(0 ${-26 * p(f, 81, 4, E.chute)})`}>{["Pièce", "Tiers", "Module", "Montant", "État"].map((h, i) => <Note key={h} x={i === 3 ? X[4] - 30 : X[i] + 30} y={522} ancre={i === 3 ? "end" : "start"} c={GR}>{h}</Note>)}
        {LIGNES.map((l, r) => <Dans key={r} b={[208, 558 + r * 100, r === 1 ? 208 + 1504 * p(f, 59, 9, E.recul) : 1712, 662 + r * 100]}>{l.map((m, i) => r === 1 && i === 0 && f >= 81 ? null : <Note key={i} x={i === 3 ? X[4] - 30 : X[i] + 30} y={622 + r * 100} ancre={i === 3 ? "end" : "start"} c={r === 1 ? N : GR} g={r === 1 ? 560 : 430}>{m}</Note>)}</Dans>)}</g>
    </g></Feuille> : null}
    {/* 15,95 s : la moitié gauche est la facture, la moitié droite le relevé ; la case s'est aplatie en trait. 17,4 s : la caméra entre entre les deux. */}
    {f >= 81 ? <Feuille><g transform={`translate(960 540) scale(${zoom}) translate(-960 -540)`}>
      {f >= 97 ? <Repere jour d={`M208 -20V${G[1]}M0 ${mix(360, -260, z)}H1920`} /> : null}{fente > 0 ? <Repere jour d={[[G[0], -1], [G[2], 1], [Dr[0], -1], [Dr[2], 1]].map(([x], i) => `M${x} ${G[1]}V${mix(G[1], mix(360, -60, z), p(f, 91, 7, E.arrivee))}M${x} ${G[3]}V${mix(G[3], 1140, p(f, 91 + i, 7, E.arrivee))}`).join("") + [G[1], G[3]].map((y) => `M${G[0]} ${y}H${mix(G[0], -200, p(f, 91, 7, E.arrivee))}M${G[2]} ${y}H${Dr[0]}M${Dr[2]} ${y}H${mix(Dr[2], 2120, p(f, 91, 7, E.arrivee))}`).join("")} /> : null}
      {fente > 0 ? [[208, mix(960, G[2], fente)], [mix(960, Dr[0], fente), 1712]].map(([a, b], i) => { const x0 = i ? a : G[0], x1 = i ? Dr[2] : b; return <g key={i}><rect x={x0} y={G[1]} width={x1 - x0} height={G[3] - G[1]} fill="#fff" /><Filets jour d={`M${x0} ${G[1]}H${x1}V${G[3]}H${x0}Z`} /></g>; }) : null}
      {f >= 92 && z < 1 ? <g transform={`translate(0 ${-560 * z})`}><Titre x={238} de={92} mots={[["et", 0], ["rapprochée", 1.018]]} /></g> : null}
      <g style={D(88)}><Texte x={fin(5.735, 44)} y={G[1] + mg + t * 0.72} t={t} g={450} c="#77746f" ancre="end">Facture reçue</Texte></g>
      <Texte x={mix(238 + 2.068 * 36, fin(2.068, 44), vol)} y={mix(722, G[1] + mg + t * 2.02, vol)} t={mix(36, t, vol)} ancre="end">8841</Texte>
      <g transform={`translate(${droite} 0)`}><g style={D(91)}><Texte x={Dr[0] + mg} y={Dr[1] + mg + t * 0.72} t={t} g={450} c="#77746f">Relevé de novembre</Texte></g><g style={D(93)}><Texte x={Dr[0] + mg} y={Dr[1] + mg + t * 2.02} t={t}>Compte courant</Texte></g><Roule x={Dr[0] + mg} y={Dr[3] - mg} t={tm} g={580} de={96}>− 1 032,48 €</Roule></g>
      {fini ? <Texte x={fin(4.543, 92)} y={G[3] - mg} t={tm} g={580} ancre="end">1 032,48 €</Texte> : null}
      {f > 96 && z < 1 ? <Repere jour force={0.6} d={`M${l0} ${ly}H${Dr[0]}`} /> : null}{fini ? <><rect x={l0} y={ly - lh / 2} width={Math.max(0, l1 - l0)} height={lh} fill={VERT} /><Dans b={[752, 470, 752 + 356 * p(f, 131, 7, SEC), 610]}><rect x={752} y={478} width={356} height={124} fill={VERT} /><Texte x={930} y={559} t={56} c={ENCRE} ancre="middle">Rapprochée</Texte></Dans><Poignees t={p(f, 96, 4, E.arrivee)} pts={[[l0, ly], [l1, ly]]} /></> : null}
    </g></Feuille> : null}
    {/* la case verte, d'un bout à l'autre : le champ lu, la ligne du tableau, le trait */}
    {pris && !fini ? <Feuille>{(() => { const b = boite(bC, [848, 655, 982, 665], plat); return <><rect x={b[0]} y={b[1]} width={b[2] - b[0]} height={b[3] - b[1]} fill={VERT} />{range < 0.5 ? <g opacity={1 - p(f, 45, 3, lin)}><Texte x={b[0] + 40} y={b[1] + 76} t={40} g={450} c={ENCRE}>Montant</Texte></g> : null}<Texte x={m1.x} y={m1.y} t={m1.t} g={mix(560, 580, vol)} ancre="middle" c={ENCRE}>1 032,48 €</Texte></>; })()}</Feuille> : null}</>;
};
const Blanc = () => { return <><Voici /><Plan de={56} duree={162}><Lue /></Plan></>; };

/* ------------------------------------------------------------------ 17,47 à 22,8 s */
/* 17,47 s Tenez ; 17,8 s votre entreprise, (le geste du premier plan revient) ; 19,1 s pas vos comptes */
const Tenez = () => {
  const f = useF(), t2 = 216 * K, t3 = 232 * K, v = p(f, 22, 6, E.recul), c = p(f, 12, 10, E.arrivee), q = part(f, 53, 8), b = boite([-60, -60, 1980, 1140], [702, 412, 1690, 712], c), e = 0.68 ** part(f, 92.5, 9) * (1 - 0.0008 * Math.max(0, f - 62)), g3 = 960 - (7.075 * t3) / 2;
  const mot = (couleur: string) => <Mot x={1196} y={618} taille={t2} couleur={couleur} ancre="middle">entreprise,</Mot>;
  return <><Fond c="#fff" /><Feuille><Monte de={-9} a={14} haut={760}><g transform={`translate(960 540) scale(${1 - 0.2 * freine(f, -0.5, 3)}) translate(-960 -540)`}><Mot x={960} y={600} taille={222 * K} couleur="#141414" ancre="middle">Tenez</Mot></g></Monte>
    {f > 11 && q < 1 ? <g transform={`translate(0 ${-1300 * q})`}><Repere jour force={0.8} d={`M${b[0]} -200V1180M${b[2]} -200V1180M-200 ${b[1]}H2120M-200 ${b[3]}H2120`} />
      <Monte de={11} dy={90}><Mot x={658} y={618} taille={t2} couleur="#050505" ancre="end">votre</Mot></Monte><Monte de={15} dy={90}>{v < 1 ? mot("#050505") : null}</Monte>{v > 0 ? <Dans b={[702, 412, 702 + 988 * v, 712]}><rect x={702} y={412} width={988} height={300} fill={VERT} />{mot(ENCRE)}</Dans> : null}</g> : null}
    {f > 49 ? <g transform={`translate(960 540) scale(${e}) translate(-960 -540)`}>{["pas", "vos", "comptes"].map((m, i) => <Monte key={m} de={50 + i * 3.5} dy={90}><Mot x={g3 + [0, 1.715, 3.387][i] * t3} y={600} taille={t3} couleur="#050505">{m}</Mot></Monte>)}</g> : null}</Feuille></>;
};
/* 20,53 s le logo recule, le cadre se referme dessus ; 21,47 s le logo roule vers le haut, l'adresse monte lettre par lettre (granola : le contenu défile dans le cadre) */
const Fin = () => {
  const f = useF(), c = p(f, 0, 10, E.arrivee), o1 = p(f, 25, 8, SEC), o2 = p(f, 36, 12, E.recul), haut = 330 * part(f, 32, 8), LET = [0, 0.528, 1.353, 1.866, 2.412, 2.911, 3.41, 3.6, 3.796, 4.098], ta = 168 * K, x0 = 972 - (4.408 * ta) / 2;
  const b: Boite = [mix(mix(mix(-60, 612, c), 520, o1), -60, o2), mix(mix(-60, 416, c), -60, o2), mix(mix(mix(1980, 1322, c), 1414, o1), 1980, o2), mix(mix(1140, 664, c), 1140, o2)];
  const lettres = [..."omegaai.fr"].map((l, i) => <text key={i} x={x0 + LET[i] * ta} y={582 + 300 * (1 - p(f, 28 + i * 1.1, 9, E.arrivee))} fill="#050505" style={{ fontFamily: INTER, fontSize: ta, fontWeight: 540, letterSpacing: "-0.035em" }}>{l}</text>);
  return <><Fond c="#fff" /><Feuille><Repere jour force={0.24 * p(f, 14, 3, lin) * (1 - o2)} d="M520 -20V1100M1414 -20V1100" /><Repere jour force={0.14 * p(f, 16, 3, lin) * (1 - o2)} d="M424 -20V1100M1510 -20V1100" />{o2 < 1 ? <Repere jour force={0.8} d={trait(b)} /> : null}<Poignees t={p(f, 8, 4, E.arrivee) * (1 - p(f, 35, 5, E.recul))} pts={coins(b)} /></Feuille>
    {haut < 330 ? <AbsoluteFill style={{ clipPath: f > 20 ? `inset(${b[1]}px 0 ${1080 - b[3]}px 0)` : undefined }}><AbsoluteFill style={{ transform: `translateY(${-haut}px) scale(${1 + 1.1 * freine(f, -0.5, 2.6)})` }}><Logo h={138} y={466} /></AbsoluteFill></AbsoluteFill> : null}
    {f > 27 ? <Feuille><Dans b={[0, Math.min(416, b[1]), 1920, Math.max(664, b[3])]}>{lettres}</Dans><Monte de={42}><text x={560} y={446} fill="#050505" style={{ ...petit, fontSize: 40 }}>rendez-vous sur</text></Monte></Feuille> : null}</>;
};

/** [plan, départ, durée] en images à 30 i/s. Le blanc naît dans le noir : les deux se recouvrent. */
export const PLANS_6: [React.FC, number, number][] = [[Un, 0, 32], [Deux, 32, 69], [Trois, 101, 36], [Noir, 137, 296], [Blanc, 417, 218], [Tenez, 635, 92], [Fin, 727, 83]];
export const DUREE_COMPTA_6 = 810;
export const Compta6: React.FC = () => <AbsoluteFill style={{ background: NUIT }}>{PLANS_6.map(([C, de, duree], i) => <Plan key={i} de={de} duree={duree}><C /></Plan>)}</AbsoluteFill>;
