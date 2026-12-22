import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { Mots } from "../../kit/Mots";
import { FlouMouvement, vitesse } from "../../kit/Transitions";
import { amorti, Cle, E, INTER, mix, ms, p, suivre, useF } from "../../kit/theme";
import { im, lin, q, T } from "./temps";

/** Le bureau, en calques rendus en 3D (decor/rame.py). Repère : les pixels du calque `bureau`, 2560 × 1600. Le fond, flou, bouge moins. */
export const BUREAU = { w: 2560, h: 1600 }, MUR = { w: 2160, h: 2386 };
type Cadre = { x: number; y: number; s: number };
const pose = (c: Cadre, dim: { w: number; h: number }, k: number, sx = 0, sy = 0): React.CSSProperties => {
  const s = mix(1, c.s, k > 1 ? k : 0.55 + 0.45 * k), x = mix(dim.w / 2, c.x, k), y = mix(dim.h / 2, c.y, k), m = k < 1 ? 1.06 : 1;
  return { position: "absolute", left: 0, top: 0, width: dim.w, height: dim.h, transformOrigin: "0 0", transform: `translate(${960 + sx * k}px,${540 + sy * k}px) scale(${s * m}) translate(${-x}px,${-y}px)` };
};
export const Calque: React.FC<{ nom: string; cadre: Cadre; dim?: { w: number; h: number }; k?: number; dy?: number; sx?: number; sy?: number; filtre?: string; opacite?: number }> = ({ nom, cadre, dim = BUREAU, k = 1, dy = 0, sx = 0, sy = 0, filtre, opacite = 1 }) => {
  const st = pose(cadre, dim, k, sx, sy);
  return <div style={{ ...st, filter: filtre, opacity: opacite }}><Img src={staticFile(`decor/${nom}.webp`)} style={{ width: dim.w, height: dim.h, transform: dy ? `translateY(${dy}px)` : undefined, display: "block" }} /></div>;
};

const TOMBE = ms(330);
/** Secousse : la caméra descend de `a` pixels au choc et revient, sans rebond. */
const secousse = (f: number, chocs: readonly number[], a: number) => chocs.reduce((s, c) => { const d = f - im(c); return d < 0 ? s : s + a * Math.exp(-d / ms(70)) * Math.min(1, d / 0.6); }, 0);
/** Un calque qui tombe : il accélère jusqu'au choc, flou dans le sens de la chute, s'arrête net. */
const Tombe: React.FC<{ nom: string; choc: number; cadre: Cadre; dim?: { w: number; h: number }; h: number; duree?: number; sy?: number }> = ({ nom, choc, cadre, dim, h, duree = TOMBE, sy }) => {
  const f = useF(), de = im(choc) - duree, g = (x: number) => -h * (1 - p(x, de, duree, (t) => t * t * (0.45 + 0.55 * t)));
  if (f < de) return null;
  return <FlouMouvement vy={f < im(choc) ? vitesse(g, f) * cadre.s * 1.3 : 0} style={{ position: "absolute", inset: 0 }}><Calque nom={nom} cadre={cadre} dim={dim} dy={g(f)} sy={sy} /></FlouMouvement>;
};

/** 0 → 5,5 s : le carnet, puis les quatre rames. Le mot est imprimé sur la tranche : la 3D l'a écrit. */
export const Soir: React.FC = () => {
  const f = useF(), n = T.rames.filter((c) => f >= im(c)).length, fuite = q(f, 5.02, 5.62, E.chute);
  const c = suivre<Cadre>(f, [{ f: 0, x: 1622, y: 930, s: 1.045 }, { f: im(2.3), x: 1612, y: 928, s: 1.075, ease: lin }, { f: im(3.2), x: 1292, y: 992, s: 1.13, ease: E.doux }, { f: im(4.5), x: 1284, y: 860, s: 1.11, ease: E.doux }, { f: im(5.1), x: 1282, y: 838, s: 1.13, ease: lin }], E.doux);
  const cadre = { x: c.x, y: mix(c.y, 800, fuite), s: c.s * (1 + 0.95 * fuite) }, sy = secousse(f, T.rames, 9), v = fuite > 0 ? 0.25 + fuite * 5 : 0;
  return (
    <AbsoluteFill style={{ overflow: "hidden", background: "#d9b08a" }}>
      <AbsoluteFill style={{ filter: v ? `blur(${v}px)` : undefined }}>
        <Calque nom="soir-fond" cadre={cadre} k={0.55} sy={sy} />
        <Calque nom={`soir-e${n}`} cadre={cadre} sy={sy} />
        {T.rames.map((choc, i) => (f < im(choc) ? <Tombe key={i} nom={`soir-r${i + 1}`} choc={choc} cadre={cadre} h={1150} sy={sy} /> : null))}
      </AbsoluteFill>
      <div style={{ position: "absolute", left: 1040, top: 196, transform: `translate(${(1612 - c.x) * -0.05}px,${-14 * q(f, 0, 2.6, lin)}px)` }}>
        <Mots morceaux={["Vos équipes\nont un métier."]} de={im(T.titre)} a={im(2.22)} taille={122} interligne={1.1} aligne="left" couleur="#25130b" />
      </div>
    </AbsoluteFill>
  );
};

/** Cadrage du mur : le recul, puis une avancée presque nulle. */
export const cadreMur = (f: number): Cadre => { const r = q(f, T.recul, T.recul + 1.15, E.recul); return { x: mix(1080, 1012, r), y: mix(1700, 566, r) - 10 * q(f, 6, 7.9, lin), s: mix(1.22 + 0.03 * q(f, 5.9, 7.9, lin), 0.955, r) + 0.02 * q(f, 9, 10.6, lin) }; };
/** 5,3 → 10,5 s : la pluie de papier remplit l'image, puis la caméra recule et monte jusqu'au sommet de la pile. */
export const Mur: React.FC = () => {
  const f = useF(), r = q(f, T.recul, T.recul + 1.15, E.recul), n = T.pluie.filter((c) => f >= im(c)).length;
  const cadre = cadreMur(f);
  const vy = vitesse((x) => mix(1700, 566, q(x, T.recul, T.recul + 1.15, E.recul)), f), sy = secousse(f, T.pluie, 7) + secousse(f, [T.tuile], 8);
  const plein = f >= im(T.pluie[4]), posee = f >= im(T.tuile), chute = im(T.tuile) - ms(367), g = (x: number) => -900 * (1 - p(x, chute, ms(367), E.chute));
  const sorti = q(f, T.recul - 0.12, T.recul + 0.2, E.doux);
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <FlouMouvement vy={vy * 1.1} style={{ position: "absolute", inset: 0 }}>
        {plein ? <Calque nom="mur-fond" cadre={cadre} dim={MUR} k={0.6} sy={sy} /> : null}
        {plein ? <Calque nom={f >= im(T.envol) ? "mur-e7" : posee ? "mur-e6" : "mur-e5"} cadre={cadre} dim={MUR} sy={sy} /> : null}
        {plein ? null : [1, 2, 3, 4, 5].map((i) => <Tombe key={i} nom={`mur-r${i}`} choc={T.pluie[i - 1]} cadre={cadre} dim={MUR} h={1500} duree={ms(170)} sy={i <= n ? sy : 0} />)}
      </FlouMouvement>
      {f > im(6.2) && f < im(T.recul + 0.3) ? <div style={{ position: "absolute", left: 0, right: 0, top: 0, transform: `translateY(${470 - 900 * r + sy}px) scale(${1 + 0.02 * q(f, 6.3, 7.9, lin)})`, mixBlendMode: "multiply" }}>
        <div style={{ opacity: 1 - sorti, filter: sorti > 0 ? `blur(${sorti * 10}px)` : undefined }}><Mots morceaux={["Ce n’est pas celui-là."]} de={im(T.constat)} taille={158} chasse={-0.05} couleur="#1a100b" mode="mot" /></div>
      </div> : null}
      {f >= chute && !posee ? <FlouMouvement vy={vitesse(g, f)} style={{ position: "absolute", inset: 0 }}><Calque nom="mur-r6" cadre={cadre} dim={MUR} dy={g(f)} /></FlouMouvement> : null}
      {f > im(T.phrase) ? <Phrase cadre={cadre} sy={sy} /> : null}
    </AbsoluteFill>
  );
};

/** « Confiez-le à [tuile] Omega. » : les mots sortent de derrière la tuile, à sa hauteur. La tuile est celle de la 3D. */
const Phrase: React.FC<{ cadre: Cadre; sy: number }> = ({ cadre, sy }) => {
  const f = useF(), X = 960 + (1080 - cadre.x) * cadre.s, Y = 540 + (612 - cadre.y) * cadre.s + sy, w = 392 * cadre.s;
  return (
    <div style={{ position: "absolute", left: X, top: Y, width: 0, height: 0, fontFamily: INTER, fontWeight: 600, fontSize: 126, letterSpacing: "-0.05em", color: "#25130b", lineHeight: 1, opacity: 1 - q(f, T.envol + 0.15, T.envol + 0.27, lin) /* les feuilles l'ont recouverte : aucune lettre ne reste dans un coin */ }}>
      <Bord de={im(T.tuile) + ms(30)} cote={-1} x={w / 2 + 34}>Confiez-le à</Bord>
      <Bord de={im(T.tuile) + ms(110)} cote={1} x={w / 2 + 30}>Omega.</Bord>
    </div>
  );
};
const Bord: React.FC<{ de: number; cote: 1 | -1; x: number; children: React.ReactNode }> = ({ de, cote, x, children }) => {
  const f = useF(), t = amorti(f, de, ms(110)), o = p(f, de, ms(140), lin), v = vitesse((z) => 240 * amorti(z, de, ms(110)), f);
  return <div style={{ position: "absolute", top: -76, [cote > 0 ? "left" : "right"]: x, whiteSpace: "nowrap", padding: "10px 0 26px", /* la découpe suit le bord de la tuile : les lettres sortent de derrière elle */ clipPath: cote > 0 ? "inset(-20% -30% -20% -43px)" : "inset(-20% -45px -20% -30%)" }}><FlouMouvement vx={v} style={{ opacity: o, transform: `translateX(${-cote * (1 - t) * 240}px)` }}>{children}</FlouMouvement></div>;
};
