import React, { useId } from "react";
import { AbsoluteFill } from "remotion";
import { SYMBOLE } from "./symbole";
import { E, GEIST, melange, mix, p, useF } from "./theme";

/**
 * LE MOUVEMENT DE COMMAS, relevé image par image (30 i/s) sur la vidéo validée par Teo.
 * 1. Chaque plan entre trop grand et freine : 63 % du chemin en 4 images, puis une dérive très lente. On coupe en plein mouvement.
 * 2. Les mots montent un par un : pâles, un quart de lettre plus bas, posés en 6 images, un mot toutes les 4 images.
 * 3. Un panneau n'apparaît jamais vide : la lumière bleue le remplit de gauche à droite, le contenu se lit derrière elle.
 * 4. LA COUPE. Tout le plan accélère pendant ses 8 dernières images, sans pâlir ni se flouter (Commas reste net), et le suivant arrive déjà lancé, dans le même sens. On ne coupe jamais sur un plan arrêté.
 */
export const part = (f: number, fin: number, d = 8) => p(f, fin - d, d, (t) => t ** 2.4);
export const freine = (f: number, de: number, tau = 4) => (f <= de ? 1 : Math.exp(-(f - de) / tau));

/** L'entrée d'un plan : trop grand, il freine, puis recule à peine. `fin` : image de la coupe, il accélère vers `vers` pendant les 8 qui précèdent. */
export const Entree: React.FC<{ s0?: number; tau?: number; x0?: number; y0?: number; origine?: string; derive?: number; fin?: number; vers?: { s?: number; x?: number; y?: number; o?: number; flou?: number }; flou0?: number; style?: React.CSSProperties; children: React.ReactNode }> = ({ s0 = 1.35, tau = 4, x0 = 0, y0 = 0, origine = "50% 50%", derive = 0.0005, fin = 1e9, vers = {}, flou0 = 0, style, children }) => {
  const f = useF(), k = freine(f, 0, tau), q = part(f, fin), s = (1 + (s0 - 1) * k) * (1 - derive * f) * mix(1, vers.s ?? 1, q), b = flou0 * k * k + (vers.flou ?? 0) * q * q;
  return <AbsoluteFill style={{ transformOrigin: origine, transform: `translate(${x0 * k + (vers.x ?? 0) * q}px,${y0 * k + (vers.y ?? 0) * q}px) scale(${s})`, opacity: mix(1, vers.o ?? 1, q), filter: b > 0.4 ? `blur(${b}px)` : undefined, ...style }}>{children}</AbsoluteFill>;
};

/** LA PLONGÉE. La caméra fonce sur un élément (x, y à l'écran), l'amène au centre et l'agrandit `s` fois ; on coupe dedans, et il est devenu le plan suivant. `fin` : image de la coupe. */
export const Plongee: React.FC<{ fin: number; d?: number; x: number; y: number; s: number; flou?: number; children: React.ReactNode }> = ({ fin, d = 11, x, y, s, flou = 9, children }) => {
  const f = useF(), q = part(f, fin + 0.5, d), k = s ** q, b = flou * q ** 3;
  return <AbsoluteFill style={q > 0 ? { transformOrigin: "0 0", transform: `translate(${mix(x, 960, q) - x * k}px,${mix(y, 540, q) - y * k}px) scale(${k})`, filter: b > 0.4 ? `blur(${b}px)` : undefined } : undefined}>{children}</AbsoluteFill>;
};
/** Le coup de caméra : flou dans le sens du mouvement seulement. `b` : force en px. */
export const File: React.FC<{ b: number; children: React.ReactNode }> = ({ b, children }) => { const id = `f${useId().replace(/[^a-z0-9]/gi, "")}`; return b < 0.6 ? <AbsoluteFill>{children}</AbsoluteFill> : <><svg width={0} height={0} style={{ position: "absolute" }}><filter id={id} x="-10%" y="0" width="120%" height="100%"><feGaussianBlur stdDeviation={`${b} 0`} /></filter></svg><AbsoluteFill style={{ filter: `url(#${id})` }}>{children}</AbsoluteFill></>; };

export type Bout = string | { t: string; couleur: string };
/** La phrase, mot par mot. Elle garde sa place finale : rien ne se recale. `a` : image où elle part vers le haut. */
export const Dit: React.FC<{ m: Bout[]; de?: number; a?: number; y?: number; x?: number; taille?: number; graisse?: number; couleur?: string; cad?: number; style?: React.CSSProperties }> = ({ m, de = 0, a = 1e9, y = 160, x, taille = 80, graisse = 600, couleur = "#1d2125", cad = 4, style }) => {
  const f = useF(); let n = 0;
  const q = p(f, a, 6, E.sortie), blanc = couleur === "#ffffff";
  const mots = m.flatMap((b) => { const t = typeof b === "string" ? b : b.t, c = typeof b === "string" ? couleur : b.couleur; return t.split(/(\n| )/).filter((w) => w !== "" ).map((w) => ({ w, c })); });
  return (
    <div style={{ position: "absolute", left: x ?? 0, right: x === undefined ? 0 : undefined, top: y, textAlign: x === undefined ? "center" : "left", fontFamily: GEIST, fontSize: taille, fontWeight: graisse, letterSpacing: "-0.045em", lineHeight: 1.14, whiteSpace: "pre", opacity: 1 - q, transform: `translateY(${-q * taille * 0.8}px)`, ...style }}>
      {mots.map(({ w, c }, i) => {
        if (w === "\n") return <br key={i} />; if (w === " ") return <span key={i}> </span>;
        const d = de + n++ * cad, t = p(f, d, 7, E.jet), v = p(f, d, 9, (z) => z);
        return <span key={i} style={{ display: "inline-block", opacity: f < d ? 0 : blanc ? 0.25 + 0.75 * v : Math.min(1, 0.35 + v), color: blanc ? c : c === couleur ? melange("#c3c9cf", c, v) : c, transform: `translateY(${(1 - t) * 0.26 * taille}px)` }}>{w}</span>;
      })}
    </div>
  );
};

/** Des lettres une à une, posées net (saisie). `cad` : images entre deux lettres. */
export const Saisie: React.FC<{ de?: number; cad?: number; children: string; style?: React.CSSProperties }> = ({ de = 0, cad = 1.2, children, style }) => { const f = useF(); return <span style={{ whiteSpace: "pre", ...style }}>{[...children].map((c, i) => <span key={i} style={{ opacity: p(f, de + i * cad, 2.5, (t) => t) }}>{c}</span>)}</span>; };

/** Les lettres tombées en désordre se rangent dans le mot. */
export const Vrac: React.FC<{ de: number; range: number; children: string; force?: number }> = ({ de, range, children, force = 1 }) => {
  const f = useF(), dy = [70, -150, 96, -96, 150, -60, 40], dx = [0, 26, -14, 40, 10, 54, 30];
  return <>{[...children].map((c, i) => { const a = de + i * 1.5, t = p(f, range + i * 1.1, 10, E.recul), n = p(f, a, 4, E.jet); return <span key={i} style={{ display: "inline-block", whiteSpace: "pre", opacity: n, transform: `translate(${dx[i % 7] * (1 - t) * force * 1.6}px,${dy[i % 7] * (1 - t) * force}px) rotate(${(i % 2 ? 9 : -7) * (1 - t)}deg) scale(${0.7 + 0.3 * n})` }}>{c}</span>; })}</>;
};

/** LA LUMIÈRE REMPLIT LE PANNEAU. Front clair, bleu plein derrière, puis le contenu se lit : 20 images en tout. À poser par-dessus le contenu, dans un cadre de même taille. */
export const Remplit: React.FC<{ de: number; duree?: number; r?: number; rapide?: boolean; children: React.ReactNode; style?: React.CSSProperties }> = ({ de, duree = 22, r = 30, children, style }) => {
  const f = useF(), t = (f - de) / duree;
  if (t <= 0) return <div style={{ ...style, visibility: "hidden" }}>{children}</div>;
  if (t >= 1) return <div style={style}>{children}</div>;
  const av = -20 + 165 * p(t, 0, 0.5, E.jet), ar = -45 + 190 * p(t, 0.22, 0.78, E.doux), nu = `linear-gradient(104deg,#000 ${av - 16}%,transparent ${av + 4}%)`;
  return (
    <div style={{ position: "relative", ...style }}>
      <div style={av < 140 ? { maskImage: nu, WebkitMaskImage: nu } : undefined}>{children}</div>
      <div style={{ position: "absolute", inset: -1, borderRadius: r, overflow: "hidden", maskImage: `linear-gradient(104deg,transparent ${ar - 6}%,rgba(0,0,0,.55) ${ar + 14}%,#000 ${ar + 40}%)`, WebkitMaskImage: `linear-gradient(104deg,transparent ${ar - 6}%,rgba(0,0,0,.55) ${ar + 14}%,#000 ${ar + 40}%)` }}>
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(115deg,#86b6f4,#4a86ea 38%,#2f6ae0 72%,#2b62d6)", maskImage: nu, WebkitMaskImage: nu }} />
        <div style={{ position: "absolute", left: `${av - 34}%`, top: "-60%", width: "46%", height: "220%", background: "radial-gradient(closest-side,rgba(240,255,255,.98),rgba(186,252,255,.9) 38%,rgba(120,206,255,.5) 68%,transparent)", filter: "blur(10px)" }} />
      </div>
    </div>
  );
};

/** Le symbole, en dégradé bleu ou en couleur pleine. */
export const Symbole: React.FC<{ taille: number; fond?: string; style?: React.CSSProperties }> = ({ taille, fond, style }) => { const id = `s${useId().replace(/[^a-z0-9]/gi, "")}`; return <svg width={taille} height={taille} viewBox="0 0 512 512" style={{ overflow: "visible", flex: "none", ...style }}><defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#93c5f8" /><stop offset="1" stopColor="#4a86ea" /></linearGradient></defs><path d={SYMBOLE} fill={fond ?? `url(#${id})`} fillRule="evenodd" /></svg>; };

/** LE PAYSAGE DEVIENT LE SYMBOLE. On part de l'intérieur de sa masse la plus pleine, on recule jusqu'à le voir entier ; trois filets parallèles le suivent. `s` : échelle, 1 = 512 px. */
export const DansLeSymbole: React.FC<{ s: number; centre: number; contours?: number; fond?: string; children: React.ReactNode }> = ({ s, centre, contours = 1, fond = "#fafcfc", children }) => {
  const id = `c${useId().replace(/[^a-z0-9]/gi, "")}`, cx = mix(362, 256, centre), cy = mix(372, 256, centre), tr = (k: number) => `translate(960 540) scale(${s}) translate(${-cx} ${-cy}) translate(256 256) scale(${k}) translate(-256 -256)`;
  return (<>
    <svg width={1920} height={1080} style={{ position: "absolute" }}><defs><clipPath id={id} clipPathUnits="userSpaceOnUse"><path d={SYMBOLE} transform={tr(1)} clipRule="evenodd" /></clipPath></defs>
      {contours > 0 ? [[88, "#dfe9fb"], [54, "#c3d7f8"], [24, "#97b8f3"]].map(([d, c]) => <g key={d} opacity={contours} fill="none" strokeLinejoin="round"><path d={SYMBOLE} transform={tr(1)} stroke={c as string} strokeWidth={2 * (d as number) + 4} vectorEffect="non-scaling-stroke" /><path d={SYMBOLE} transform={tr(1)} stroke={fond} strokeWidth={2 * (d as number)} vectorEffect="non-scaling-stroke" /></g>) : null}</svg>
    <AbsoluteFill style={{ clipPath: `url(#${id})` }}>{children}</AbsoluteFill>
  </>);
};

/** L'anneau de lumière qui s'ouvre autour du symbole. `d` : diamètre. */
export const Anneau: React.FC<{ x?: number; y?: number; d: number; o?: number; tour?: number }> = ({ x = 960, y = 540, d, o = 1, tour = 0 }) => o <= 0.01 ? null : (
  <div style={{ position: "absolute", left: x - d / 2, top: y - d / 2, width: d, height: d, opacity: o, transform: `rotate(${tour}deg)`, filter: `blur(${Math.min(60, d * 0.05)}px)`, borderRadius: "50%", background: "conic-gradient(#7fa3ea,#a9c4f6 14%,#dfe9fc 27%,#9db9f2 44%,#7fa0e4 56%,#cfdefa 74%,#9bbbf5 88%,#7fa3ea)", maskImage: "radial-gradient(closest-side,transparent 40%,rgba(0,0,0,.5) 52%,#000 66%,rgba(0,0,0,.6) 82%,transparent 98%)", WebkitMaskImage: "radial-gradient(closest-side,transparent 40%,rgba(0,0,0,.5) 52%,#000 66%,rgba(0,0,0,.6) 82%,transparent 98%)" }} />
);

/** LE MOT GÉANT SE REFERME. Une page blanche percée des lettres arrive de très près et recule : le paysage ne reste visible que dans le mot. */
export const MotPerce: React.FC<{ s: number; ax?: number; taille?: number; dy?: number; fond?: string; children: string }> = ({ s, ax = 960, taille = 200, dy = 0, fond = "#fafcfc", children }) => { const id = `m${useId().replace(/[^a-z0-9]/gi, "")}`; return (
  <svg width={1920} height={1080} style={{ position: "absolute" }}><defs><mask id={id} maskUnits="userSpaceOnUse" x="0" y="0" width="1920" height="1080"><rect width="1920" height="1080" fill="#fff" /><text x={960} y={540} dy="0.34em" textAnchor="middle" fontFamily="Geist" fontWeight={700} fontSize={taille} letterSpacing="-0.055em" fill="#000" transform={`translate(960 ${540 + dy}) scale(${s}) translate(${-ax} -540)`}>{children}</text></mask></defs><rect width="1920" height="1080" fill={fond} mask={`url(#${id})`} /></svg>); };

/** Un montant qui finit de monter : part de 93 % et s'arrête sur la valeur exacte. */
export const monte = (v: string, k: number) => { const m = v.match(/^([\d\s\u202f\u00a0]+)(?:,(\d+))?(.*)$/); if (!m || k >= 1) return v; const n = parseFloat(m[1].replace(/\D/g, "") + "." + (m[2] ?? "0")) * (0.93 + 0.07 * k), [e, d] = n.toFixed(m[2]?.length ?? 0).split("."); return e.replace(/\B(?=(\d{3})+$)/g, " ") + (d ? "," + d : /\D$/.test(m[1]) ? " " : "") + m[3]; };

/** La flèche ou la main du système, sans rond de clic. `serre` : la main se ferme. */
export const Main: React.FC<{ x: number; y: number; fleche?: boolean; serre?: boolean; appui?: number; taille?: number }> = ({ x, y, fleche, serre, appui = 0, taille = 60 }) => (
  <svg viewBox="0 0 24 24" width={taille} height={taille} style={{ position: "absolute", left: x, top: y, transform: `scale(${1 - 0.16 * appui})`, transformOrigin: "20% 15%", filter: "drop-shadow(0 6px 8px rgba(20,40,70,.24))" }}>
    {fleche ? <path d="M4 2.5 L4 19.2 L8.2 15.4 L11 21.6 L14.2 20.2 L11.4 14.2 L17.2 13.8 Z" fill="#fff" stroke="#14171a" strokeWidth="1.5" strokeLinejoin="round" />
      : serre ? <path d="M7 11.2c-.2-1.700 2-2.200 2.600-.7.1-1.700 2.600-1.800 2.900-.2.4-1.300 2.500-1.100 2.600.4.7-1 2.500-.5 2.500.9v3.800c0 2.400-1.200 4.600-2.600 5.900H9.200c-1.500-1.300-3-3.400-3.700-5.200-.5-1.300.4-2.500 1.500-2.200z" fill="#fff" stroke="#14171a" strokeWidth="1.3" strokeLinejoin="round" />
      : <path d="M8.200 21.400c-1.600-1.900-3.500-4.800-4.500-6.600-.7-1.300.9-2.600 2.100-1.600l1.900 1.700V4.600c0-2.100 3-2.100 3 0v5.300c.2-1.400 2.700-1.400 2.800.2.4-1.200 2.600-1 2.700.6.6-1 2.600-.7 2.600 1v4.100c0 2.300-.8 4-1.700 5.600z" fill="#fff" stroke="#14171a" strokeWidth="1.3" strokeLinejoin="round" />}
  </svg>
);
