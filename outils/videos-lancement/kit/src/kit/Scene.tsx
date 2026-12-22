import React from "react";
import { AbsoluteFill, Img, random, staticFile, useVideoConfig } from "remotion";
import { Cle, E, mix, p, suivre, useCharte, useF } from "./theme";

/** Caméra en coordonnées monde : (x,y) est le point du monde au centre de l'écran, s le zoom. */
export type Vue = { x: number; y: number; s: number };
export const Camera: React.FC<{ cles: Cle<Vue>[]; ease?: (t: number) => number; children: React.ReactNode }> = ({ cles, ease, children }) => {
  const f = useF(), { width, height } = useVideoConfig(), v = suivre<Vue>(f, cles, ease);
  return <AbsoluteFill style={{ transformOrigin: "0 0", transform: `translate(${width / 2 - v.x * v.s}px, ${height / 2 - v.y * v.s}px) scale(${v.s})` }}>{children}</AbsoluteFill>;
};
/** La poussée lente : aucun plan posé n'est immobile. ~0,16 % par image. */
export const Poussee: React.FC<{ de?: number; duree: number; s0?: number; s1?: number; y?: number; children: React.ReactNode }> = ({ de = 0, duree, s0 = 1, s1 = 1.06, y = 0, children }) => {
  const f = useF(), t = p(f, de, duree, (x) => x);
  return <AbsoluteFill style={{ transform: `translateY(${mix(0, y, t)}px) scale(${mix(s0, s1, t)})` }}>{children}</AbsoluteFill>;
};

/**
 * Paysage en deux calques (ciel, sol) + leurs versions tramées. Parallaxe : le sol bouge plus que le ciel.
 * trame 0→1 : fondu net → tramé. flou en px. voile : couche claire pour poser une carte et un titre dessus.
 */
export const Paysage: React.FC<{ nom: string; flou?: number; zoom?: number; dx?: number; dy?: number; trame?: number; voile?: number; couleurVoile?: string; nuance?: string; teinte?: string }> = ({ nom, flou = 0, zoom = 1, dx = 0, dy = 0, trame = 0, voile = 0, couleurVoile = "#eef2ef", nuance, teinte }) => {
  const couche = (c: "ciel" | "sol", k: number) => {
    const st: React.CSSProperties = { position: "absolute", inset: "-9%", width: "118%", height: "118%", objectFit: "cover", transform: `translate(${dx * k}px,${dy * k}px) scale(${1 + (zoom - 1) * k})` };
    return (<React.Fragment key={c}>
      <Img src={staticFile(`decor/${nom}-${c}.webp`)} style={st} />
      {trame > 0 ? <Img src={staticFile(`decor/${nom}-${c}-trame.webp`)} style={{ ...st, opacity: trame }} /> : null}
    </React.Fragment>);
  };
  return (
    <AbsoluteFill style={{ overflow: "hidden", background: "#9fb6c2" }}>
      <AbsoluteFill style={{ filter: [flou > 0.2 ? `blur(${flou}px)` : "", nuance ?? ""].join(" ").trim() || undefined, transform: flou > 0.2 ? `scale(${1 + flou / 500})` : undefined }}>
        {couche("ciel", 0.45)}{couche("sol", 1)}
      </AbsoluteFill>
      {teinte ? <AbsoluteFill style={{ background: teinte }} /> : null}
      {voile > 0 ? <AbsoluteFill style={{ background: couleurVoile, opacity: voile }} /> : null}
    </AbsoluteFill>
  );
};

/** Papier : le fond clair, jamais un aplat (lumière en haut, bords un peu plus sourds). */
export const Papier: React.FC<{ fond?: string; children?: React.ReactNode }> = ({ fond, children }) => {
  const c = useCharte();
  return <AbsoluteFill style={{ background: `radial-gradient(120% 95% at 50% 30%, ${c.haut} 0%, ${fond ?? c.papier} 60%, ${c.bord} 100%)` }}>{children}</AbsoluteFill>;
};

/** Grille de touches en relief, derrière une carte. `onde` : image où part l'onde colorée, depuis (ox, oy). */
export const Touches: React.FC<{ onde?: number; ox?: number; oy?: number; cote?: number; dx?: number; dy?: number }> = ({ onde = -999, ox = 960, oy = 540, cote = 238, dx = 0, dy = 0 }) => {
  const f = useF(), charte = useCharte(), pas = cote * 1.155, R = p(f, onde, 34, E.doux) * 2300, cols = Math.ceil(1920 / pas) + 2, ligs = Math.ceil(1080 / pas) + 2, out: React.ReactNode[] = [];
  for (let i = 0; i < cols; i++) for (let j = 0; j < ligs; j++) {
    const x = (i - 0.75) * pas + dx, y = (j - 0.62) * pas + dy, d = Math.hypot(x + cote / 2 - ox, y + cote / 2 - oy), o = f > onde && R > 0 && R < 2300 ? Math.exp(-(((d - R) / 170) ** 2)) : 0;
    const souffle = 0.5 + 0.5 * Math.sin(f / 22 + random(`t${i}-${j}`) * 6.28);
    out.push(<div key={`${i}-${j}`} style={{ position: "absolute", left: x, top: y, width: cote, height: cote, borderRadius: cote * 0.2, background: `linear-gradient(180deg,rgba(255,255,255,${0.72 + 0.24 * souffle}),rgba(255,255,255,.4))`, boxShadow: `0 ${cote * (0.022 - 0.014 * o)}px ${cote * 0.05}px rgba(80,72,60,${0.085 - 0.03 * o}), 0 0 0 1px rgba(90,80,66,.03), inset 0 2px 0 #fff`, transform: `translateY(${o * 9}px) scale(${1 - o * 0.03})` }}><div style={{ position: "absolute", inset: 0, borderRadius: "inherit", background: charte.accent, opacity: 0.13 * o }} /></div>);
  }
  return <AbsoluteFill style={{ overflow: "hidden", maskImage: "radial-gradient(75% 75% at 50% 50%, #000 40%, rgba(0,0,0,.35) 100%)" }}>{out}</AbsoluteFill>;
};

/**
 * Révèle ses enfants par une tache aux bords flous qui s'ouvre depuis (x,y). C'est l'entrée dans le paysage.
 * Mesuré : 10 % de l'écran après 33 ms, la moitié après 80 ms, tout après 230 ms. Départ immédiat, jamais lent.
 */
export const Tache: React.FC<{ de: number; duree?: number; x?: number; y?: number; ferme?: boolean; children: React.ReactNode }> = ({ de, duree = 9, x = 960, y = 540, ferme, children }) => {
  const f = useF(); let t = p(f, de, duree, E.jet); if (ferme) t = 1 - t;
  if (t <= 0) return null;
  const rx = mix(3, 118, t), g = `radial-gradient(ellipse ${rx}% ${rx * 1.05}% at ${x}px ${y}px, #000 ${mix(20, 64, t)}%, rgba(0,0,0,.82) ${mix(40, 73, t)}%, rgba(0,0,0,.45) ${mix(60, 83, t)}%, rgba(0,0,0,.14) ${mix(80, 92, t)}%, transparent 100%)`;
  return <AbsoluteFill style={t < 1 ? { maskImage: g, WebkitMaskImage: g } : undefined}>{children}</AbsoluteFill>;
};

/** Grain léger, par-dessus tout. */
export const Grain: React.FC<{ force?: number }> = ({ force = 0.055 }) => {
  const f = useF();
  return (<AbsoluteFill style={{ opacity: force, pointerEvents: "none" }}><svg width="100%" height="100%"><filter id="grain"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed={Math.floor(f) % 8} /><feColorMatrix type="saturate" values="0" /></filter><rect width="100%" height="100%" filter="url(#grain)" /></svg></AbsoluteFill>);
};
