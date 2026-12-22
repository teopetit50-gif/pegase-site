import { noise3D } from "@remotion/noise";
import React, { useLayoutEffect, useRef } from "react";
import { AbsoluteFill, Easing, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";

/**
 * LES PASSAGES. Ce que font les six films validés par Teo le 22/12/2026, en composants réutilisables.
 * La règle : UN objet traverse tout le film. Chaque plan est une forme de cet objet, jamais une nouvelle scène posée à côté.
 * Tout se règle en images à 30 i/s ; la sortie est à 60 i/s.
 */
export const useT = () => (useCurrentFrame() * 30) / useVideoConfig().fps;
const borne = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const COURBE = {
  /** l'objet change de forme : départ franc, freinage long, aucun rebond */ passage: Easing.bezier(0.6, 0, 0.12, 1),
  /** quelque chose arrive */ arrivee: Easing.bezier(0.16, 1, 0.3, 1),
  /** quelque chose part : il accélère et quitte l'image à pleine vitesse */ depart: Easing.bezier(0.7, 0, 0.9, 0.4),
  /** dérive de caméra */ derive: Easing.bezier(0.37, 0, 0.63, 1),
  /** montée puis descente douces */ doux: Easing.bezier(0.45, 0, 0.25, 1),
};
/** Progression de 0 à 1 entre deux images. */
export const va = (f: number, de: number, a: number, ease: (t: number) => number = COURBE.arrivee) => interpolate(f, [de, a], [0, 1], { ...borne, easing: ease });
export const entre = (a: number, b: number, t: number) => a + (b - a) * t;

/** Clés d'une forme : la valeur est tenue jusqu'à `de`, puis va vers la clé et l'atteint à `a`. */
export type Etape<T> = { de: number; a: number; vers: Partial<T>; ease?: (t: number) => number };
export function forme<T extends Record<string, number>>(f: number, depart: T, etapes: Etape<T>[]): T {
  const v: Record<string, number> = { ...depart };
  for (const e of etapes) {
    if (f <= e.de) continue;
    const t = va(f, e.de, e.a, e.ease ?? COURBE.passage);
    for (const k of Object.keys(e.vers)) v[k] = entre(v[k], (e.vers as Record<string, number>)[k], t);
  }
  return v as T;
}
export type Boite = { x: number; y: number; l: number; h: number; r: number };

type Rvb = [number, number, number];
const RAMPES: Record<string, [number, Rvb][]> = {
  /** la nuit : noir, braise, orange, presque blanc */
  nuit: [[0, [5, 5, 6]], [0.3, [22, 5, 3]], [0.5, [104, 18, 4]], [0.68, [232, 52, 12]], [0.86, [255, 104, 40]], [1, [255, 166, 104]]],
  /** le jour : blanc, une lueur orange en bas */
  jour: [[0, [255, 255, 255]], [0.35, [255, 252, 249]], [0.55, [255, 232, 216]], [0.75, [255, 178, 132]], [1, [255, 98, 38]]],
  /** l'intérieur de l'objet quand il remplit l'écran */
  braise: [[0, [236, 40, 6]], [0.4, [255, 58, 16]], [0.65, [255, 92, 38]], [0.85, [255, 140, 82]], [1, [255, 186, 136]]],
};
/** Une nappe calculée une fois par image, déjà floutée : les seize instants d'un flou de caméra se la partagent. */
const NAPPES = new Map<string, HTMLCanvasElement>();
const nappe = (rampe: string, niveau: number, graine: number, t: number): HTMLCanvasElement => {
  const cle = [rampe, niveau.toFixed(4), graine, t.toFixed(5)].join("|"), deja = NAPPES.get(cle), L = 192, H = 108;
  if (deja) return deja;
  const petit = document.createElement("canvas"), grand = document.createElement("canvas"), c = petit.getContext("2d")!, g = grand.getContext("2d")!;
  petit.width = L; petit.height = H; grand.width = 1018; grand.height = 572;
  const im = c.createImageData(L, H), R = RAMPES[rampe];
  for (let y = 0; y < H; y++) for (let x = 0; x < L; x++) {
    const u = x / L, v = y / H;
    const n = noise3D(`a${graine}`, u * 1.5 + t * 0.35, v * 0.9, t) * 0.62 + noise3D(`b${graine}`, u * 3.1 - t * 0.5, v * 1.7, t * 1.3) * 0.26;
    let k = rampe === "braise" ? 0.36 + n * 0.62 + (v - 0.5) * 0.34 : (v - (1 - niveau * 1.25)) / 0.62 + n * 0.42 * Math.min(1, niveau * 2.2);
    k = Math.max(0, Math.min(1, k));
    let i = 1;
    while (i < R.length - 1 && k > R[i][0]) i++;
    const [a, A] = R[i - 1], [b, B] = R[i], q = (k - a) / (b - a), s = q * q * (3 - 2 * q) * 0.5 + q * 0.5, o = (y * L + x) * 4;
    for (let j = 0; j < 3; j++) im.data[o + j] = A[j] + (B[j] - A[j]) * s;
    im.data[o + 3] = 255;
  }
  c.putImageData(im, 0, 0);
  g.imageSmoothingQuality = "high"; g.filter = "blur(7px)"; g.drawImage(petit, -14, -8, 1046, 588);
  if (NAPPES.size > 5) NAPPES.delete(NAPPES.keys().next().value as string);
  NAPPES.set(cle, grand);
  return grand;
};
/** Lumière vivante : un dégradé qui respire, calculé point par point, jamais une image fixe. `niveau` = hauteur de la lueur, de 0 à 1. */
export const Lumiere: React.FC<{ rampe: keyof typeof RAMPES; niveau?: number; graine?: number; vitesse?: number; opacite?: number }> = ({ rampe, niveau = 0.4, graine = 0, vitesse = 1, opacite = 1 }) => {
  const f = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { ref.current?.getContext("2d")?.drawImage(nappe(rampe, niveau, graine, (f * vitesse) / 190), 0, 0); });
  return <canvas ref={ref} width={1018} height={572} style={{ position: "absolute", left: "-3%", top: "-3%", width: "106%", height: "106%", opacity: opacite }} />;
};
/** Grain très fin, qui change à chaque image : il évite les bandes dans les dégradés. */
export const Grain: React.FC<{ force?: number }> = ({ force = 0.07 }) => {
  const i = useCurrentFrame();
  return <AbsoluteFill style={{ backgroundImage: `url(${staticFile("decor/grain.png")})`, backgroundPosition: `${(i * 377) % 960}px ${(i * 211) % 540}px`, mixBlendMode: "overlay", opacity: force * 4 }} />;
};

/** Flou dans le sens du mouvement seulement. À calculer sur la vitesse, jamais à la main. */
export const Flou: React.FC<{ x?: number; y?: number; id: string; children: React.ReactNode; style?: React.CSSProperties }> = ({ x = 0, y = 0, id, children, style }) => {
  const actif = x > 0.4 || y > 0.4;
  return <>
    {actif ? <svg width={0} height={0} style={{ position: "absolute" }}><filter id={id} x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation={`${x.toFixed(2)} ${y.toFixed(2)}`} /></filter></svg> : null}
    <div style={{ ...style, filter: actif ? `url(#${id})` : undefined }}>{children}</div>
  </>;
};

/** La phrase : mot par mot, du gris vers la couleur, trois images d'écart. `part` : elle accélère et sort par la gauche. */
export const Phrase: React.FC<{ mots: string; de: number; part?: number; taille?: number; couleur?: string; gris?: string; ecart?: number; graisse?: number; style?: React.CSSProperties }> = ({ mots, de, part, taille = 96, couleur = "#0b0b0c", gris = "#b9b5b1", ecart = 3.4, graisse = 500, style }) => {
  const f = useT(), s = part === undefined ? 0 : va(f, part, part + 9, COURBE.depart);
  if (s >= 1) return null;
  return <div style={{ fontFamily: "'Geist', sans-serif", fontWeight: graisse, fontSize: taille, letterSpacing: "-0.045em", lineHeight: 1.06, whiteSpace: "nowrap", color: couleur, transform: `translateX(${-s * 260}px)`, opacity: 1 - s, filter: s > 0.02 ? `blur(${s * 10}px)` : undefined, ...style }}>
    {mots.split(" ").map((m, i, t) => {
      const d = de + i * ecart, a = va(f, d, d + 15), c = va(f, d + 5, d + 16, COURBE.doux);
      return <span key={i} style={{ display: "inline-block", opacity: Math.min(1, a * 1.5), transform: `translate(${(1 - a) * 0.28 * taille}px, 0)`, filter: a < 0.98 ? `blur(${(1 - a) * 9}px)` : undefined, color: `color-mix(in srgb, ${couleur} ${c * 100}%, ${gris})`, marginRight: i < t.length - 1 ? "0.235em" : 0 }}>{m}</span>;
    })}
  </div>;
};

/** Compteur à rouleaux. Les dizaines se referment quand il n'en reste plus : « 0 » finit seul, au centre. */
export const Rouleaux: React.FC<{ valeur: number; vitesse?: number; taille: number; couleur?: string; id: string }> = ({ valeur, vitesse = 0, taille, couleur = "#fff", id }) => {
  const H = taille * 0.98, W = taille * 0.6;
  const unite = ((valeur % 10) + 10) % 10, u = Math.floor(unite), fu = unite - u;
  const diz = Math.floor(valeur / 10), fd = u === 9 ? fu : 0, dizaines = diz + fd;
  const ouvert = Math.max(0, Math.min(1, dizaines));
  const col = (v: number, vide?: boolean) => {
    const b = Math.floor(v), q = v - b;
    return [b - 1, b, b + 1, b + 2].map((k) => <div key={k} style={{ position: "absolute", left: 0, right: 0, top: (k - b - q) * H * -1, height: H, lineHeight: `${H}px`, textAlign: "center" }}>{vide && k <= 0 ? "" : ((k % 10) + 10) % 10}</div>);
  };
  const voile = "linear-gradient(180deg, transparent 2%, #000 15%, #000 85%, transparent 98%)";
  return <div style={{ overflow: "hidden", height: H, WebkitMaskImage: voile, maskImage: voile }}><Flou id={id} x={Math.min(4, vitesse * taille * 0.008)} y={Math.min(22, vitesse * taille * 0.042)} style={{ display: "flex", justifyContent: "center", height: H, padding: `0 ${taille * 0.2}px`, fontFamily: "'Geist', sans-serif", fontWeight: 500, fontSize: taille, letterSpacing: "-0.05em", color: couleur, fontFeatureSettings: "'tnum'" }}>
    <div style={{ position: "relative", width: W * ouvert, opacity: ouvert, height: H }}>{col(dizaines, true)}</div>
    <div style={{ position: "relative", width: W, height: H }}>{col(u + fu)}</div>
  </Flou></div>;
};

/** Flèche noire à bord blanc. `appui` de 0 à 1 au moment du clic. */
export const Fleche: React.FC<{ x: number; y: number; appui?: number; opacite?: number }> = ({ x, y, appui = 0, opacite = 1 }) => (
  <svg width={64} height={64} viewBox="0 0 32 32" style={{ position: "absolute", left: x - 8, top: y - 6, opacity: opacite, transform: `scale(${1 - appui * 0.16})`, transformOrigin: "8px 6px", filter: "drop-shadow(0 6px 10px rgba(20,8,4,.28))" }}>
    <path d="M4 3.2 L4.6 24.4 C4.65 25.6 6 26.1 6.8 25.2 L12 19.6 L19.6 19.2 C20.8 19.1 21.3 17.7 20.4 16.9 L6 2.6 C5.2 1.9 4 2.2 4 3.2 Z" fill="#0b0b0c" stroke="#fff" strokeWidth={1.7} strokeLinejoin="round" />
  </svg>
);
