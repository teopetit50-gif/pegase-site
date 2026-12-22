import type { LucideIcon } from "lucide-react";
import React, { useLayoutEffect, useRef } from "react";
import { AbsoluteFill, getInputProps, staticFile } from "remotion";
import { Mots, type Morceau } from "./Mots";
import { GEIST, INTER, useF } from "./theme";

/**
 * LA LUMIÈRE DE NUIT. Fond noir, une onde de lumière floue qui monte du bas, des panneaux de verre sombre qui la laissent passer,
 * et une boule de lumière qui revient à chaque étape. Tout est dessiné par le code : aucune image extérieure.
 */
/**
 * LA PALETTE. Par défaut, une seule teinte du premier au dernier plan : le bleu nuit et ses clairs (FINITIONS.md, « Une seule couleur
 * par film »). Chaque couleur du code est écrite comme dans la vidéo suivie ; `teint` garde sa clarté et change sa teinte.
 * Les couleurs de la vidéo suivie reviennent avec `--props='{"palette":"evey"}'`.
 */
export const EVEY = (getInputProps() as { palette?: string }).palette === "evey";
const TEINTE = (262 * Math.PI) / 180;
const lin = (v: number) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4), srgb = (v: number) => (v <= 0.0031308 ? v * 12.92 : 1.055 * v ** (1 / 2.4) - 0.055);
/** Une couleur ramenée à la teinte du film, à clarté égale (OKLCH) ; si l'écran ne peut pas la montrer, elle pâlit. */
export const bleuir = ([r, g, b]: number[]): number[] => {
  if (EVEY) return [r, g, b];
  const [R, G, B] = [r, g, b].map((v) => lin(v / 255));
  const l = Math.cbrt(0.4122214708 * R + 0.5363325363 * G + 0.0514459929 * B), m = Math.cbrt(0.2119034982 * R + 0.6806995451 * G + 0.1073969566 * B), s = Math.cbrt(0.0883024619 * R + 0.2817188376 * G + 0.6299787005 * B);
  const L = 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s, C = Math.hypot(1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s, 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s);
  for (let c = Math.max(C, L < 0.55 ? 0.03 : 0.014); ; c *= 0.94) {
    const x = c * Math.cos(TEINTE), y = c * Math.sin(TEINTE), p = (L + 0.3963377774 * x + 0.2158037573 * y) ** 3, q = (L - 0.1055613458 * x - 0.0638541728 * y) ** 3, u = (L - 0.0894841775 * x - 1.291485548 * y) ** 3;
    const v = [4.0767416621 * p - 3.3077115913 * q + 0.2309699292 * u, -1.2684380046 * p + 2.6097574011 * q - 0.3413193965 * u, -0.0041960863 * p - 0.7034186147 * q + 1.707614701 * u];
    if (c < 0.002 || v.every((e) => e > -0.002 && e < 1.002)) return v.map((e) => Math.round(255 * srgb(Math.min(1, Math.max(0, e)))));
  }
};
/** Toutes les couleurs d'un style, à la teinte du film. */
export const teint = (css: string): string => EVEY ? css : css.replace(/#([0-9a-f]{6}|[0-9a-f]{3})\b/gi, (_, h: string) => `rgb(${bleuir((h.length === 3 ? [...h].map((e) => e + e) : [h.slice(0, 2), h.slice(2, 4), h.slice(4)]).map((e) => parseInt(e, 16))).join(",")})`).replace(/rgba\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)\s*,/g, (_, r, g, b) => `rgba(${bleuir([+r, +g, +b]).join(",")},`);
/** Quand garder la clarté ne suffit pas : la valeur de la vidéo suivie, et la nôtre. */
export const choix = <A,>(evey: A, bleu: A): A => (EVEY ? evey : bleu);
export const N = { encre: teint("#f4f4f8"), gris: teint("#a3a5b3"), sourd: teint("#6f7283"), filet: teint("rgba(255,255,255,.09)"), champ: teint("rgba(6,6,10,.62)"), accent: teint("#5f55f3"), violet: teint("#7a45f6"), vert: teint("#1f9d3f"), clair: teint("#3ddc7a"), ambre: teint("#cf8a14"), orange: teint("#f2a93a"), rouge: teint("#c0152f") };
export const texte: React.CSSProperties = { fontFamily: INTER, color: N.encre, letterSpacing: "-0.014em", whiteSpace: "nowrap" };

/** Du départ de l'onde (0) à son pied (1) : la couleur à chaque hauteur. */
const RAMPES_EVEY = {
  ouverture: "0 060608, .47 060608, .56 0b0711, .63 210b2b, .70 45185a, .765 7d37a4, .83 a968d8, .89 b69df0, .94 93cff0, 1 6bf0e8",
  matin: "0 a452da, .06 b27fe8, .13 b3a8f2, .20 9edcec, .28 9ff3ec, .36 c9fbf6, .44 f1fffd, .50 fcfcfe, 1 fdfdff",
  nuit: "0 020204, .40 020204, .48 070a17, .56 0e1a38, .64 1a2748, .70 3b3a45, .77 8a6322, .84 c98a1c, .90 d6a23a, .95 b5b486, 1 8cb9bd",
  nuit2: "0 020204, .47 020204, .56 0c1833, .63 233658, .69 6d6a5a, .75 b08f4a, .81 b9ab7d, .87 87a9bd, .92 7ea0b4, .96 b09c62, 1 b88a2c",
  coin: "0 8fc0d2, .10 b9b888, .19 d8951f, .30 a06a16, .40 1f2c52, .52 0a1022, .66 16264e, .78 243a6c, .88 7a5a20, .96 bf7d0c, 1 c98408",
  flanc: "0 020204, .30 04060e, .43 14254c, .53 2a4376, .60 6f6038, .67 c07f0f, .78 d99514, .88 b9b07a, .94 9cc4d4, 1 cf9320",
  violet: "0 05060b, .50 05060b, .60 161229, .69 352b5a, .78 57478f, .87 7560bf, .95 8a73e2, 1 9880f2",
};
/** Les mêmes hauteurs, en bleu nuit : le clair n'est qu'à la crête, pour que la ligne choisie reste la plus vive. */
const RAMPES_BLEU: typeof RAMPES_EVEY = {
  ouverture: "0 060608, .47 060608, .56 080c1a, .63 0c1a42, .70 122d74, .765 1c47ab, .83 3a6ed6, .89 7aa1ec, .94 b5cdf7, 1 dfeafd",
  matin: "0 2a60d2, .06 4f83e3, .13 84aaf0, .20 b1caf7, .28 cedefb, .36 e4edfd, .44 f4f8ff, .50 fcfcfe, 1 fdfdff",
  nuit: "0 020204, .40 020204, .48 050a18, .56 081430, .64 0d2150, .70 123070, .77 1a4290, .84 2959ae, .90 4676c6, .95 7499da, 1 9db8e6",
  nuit2: "0 020204, .47 020204, .56 071230, .63 0f2454, .69 18387a, .75 3059a4, .81 789ad2, .87 4169b2, .92 21458c, .96 183676, 1 1e4188",
  coin: "0 8fb0e2, .10 5079c4, .19 254b98, .30 122b60, .40 091735, .52 050a18, .66 0b1b42, .78 143068, .88 214a92, .96 3b68b8, 1 5480cc",
  flanc: "0 020204, .30 04060e, .43 0a1a3e, .53 112c62, .60 183c80, .67 234e9c, .78 3363b6, .88 6f95d6, .94 a6c0ec, 1 4a77c4",
  violet: "0 05060b, .50 05060b, .60 08132b, .69 102654, .78 1a3c82, .87 2854a8, .95 3f70c8, 1 5a88da",
};
export const RAMPES = EVEY ? RAMPES_EVEY : RAMPES_BLEU;
const lut = new Map<string, Uint8ClampedArray>();
const table = (r: string) => {
  const deja = lut.get(r); if (deja) return deja;
  const s = r.split(", ").map((e) => { const [p, c] = e.split(" "); return [+p, parseInt(c.slice(0, 2), 16), parseInt(c.slice(2, 4), 16), parseInt(c.slice(4), 16)]; });
  const t = new Uint8ClampedArray(2048 * 3);
  for (let i = 0; i < 2048; i++) { const v = i / 2047; let k = 0; while (k < s.length - 2 && v > s[k + 1][0]) k++; const a = s[k], b = s[k + 1], q = Math.min(1, Math.max(0, (v - a[0]) / (b[0] - a[0]))), u = q * q * (3 - 2 * q) * 0.5 + q * 0.5; for (let c = 0; c < 3; c++) t[i * 3 + c] = a[c + 1] + (b[c + 1] - a[c + 1]) * u; }
  lut.set(r, t); return t;
};

/** L'onde : une rampe de couleurs dont la crête ondule. `angle` la couche, `amp` règle la vague, `phase` choisit l'instant. */
export const Onde: React.FC<{ rampe: keyof typeof RAMPES; angle?: number; amp?: number; phase?: number; decale?: number; longueur?: number }> = ({ rampe, angle = 0, amp = 0.05, phase = 0, decale = 0, longueur = 1 }) => {
  const ref = useRef<HTMLCanvasElement>(null), t = useF() / 60 + phase;
  useLayoutEffect(() => {
    const W = 384, H = 216, x2 = ref.current?.getContext("2d"); if (!x2) return;
    const im = x2.createImageData(W, H), T = table(RAMPES[rampe]), A = (angle * Math.PI) / 180, sa = Math.sin(A), ca = Math.cos(A), etendue = Math.abs(sa) * (16 / 9) + Math.abs(ca);
    let g = 7;
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const X = (x / W - 0.5) * (16 / 9), Y = y / H - 0.5, u = (X * ca - Y * sa) * longueur, d = (X * sa + Y * ca) / etendue + 0.5;
      const e = u + 0.16 * Math.sin(d * 5.2 + u * 1.7 + t), v = d + decale + amp * (Math.sin(e * 3.1 + t * 1.3) + 0.6 * Math.sin(e * 5.3 - t * 1.9 + 1.4 + d * 2.6) + 0.34 * Math.sin(e * 8.3 + t * 2.3 + d * 7)) + amp * 0.9 * Math.max(0, d - 0.55) * Math.sin(e * 2.3 - t + d * 9);
      g = (g * 16807) % 2147483647; const i = Math.min(2047, Math.max(0, Math.round(v * 2047))) * 3, o = (y * W + x) * 4, b = g / 2147483647 - 0.5;
      for (let c = 0; c < 3; c++) im.data[o + c] = T[i + c] + b; im.data[o + 3] = 255;
    }
    x2.putImageData(im, 0, 0);
  });
  return <canvas ref={ref} width={384} height={216} style={{ position: "absolute", left: -20, top: -12, width: 1960, height: 1104, filter: "blur(9px)" }} />;
};

/** Un grain à peine visible : il casse les paliers des dégradés sombres. */
export const Grain: React.FC<{ force?: number }> = ({ force = 0.026 }) => {
  const ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const x = ref.current?.getContext("2d"); if (!x) return; const im = x.createImageData(960, 540); let g = 11; for (let i = 0; i < im.data.length; i += 4) { g = (g * 16807) % 2147483647; const v = (g / 2147483647) * 255; im.data[i] = im.data[i + 1] = im.data[i + 2] = v; im.data[i + 3] = 255; } x.putImageData(im, 0, 0); }, []);
  return <canvas ref={ref} width={960} height={540} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: force, mixBlendMode: "overlay" }} />;
};

/** Ses teintes : cœur (3), éclat, flanc (2), croissant (2). */
const BOULE = choix([[248, 62, 238], [222, 92, 242], [232, 164, 252], [252, 232, 255], [132, 148, 252], [128, 196, 250], [92, 246, 230], [150, 232, 246]], [[22, 96, 248], [48, 120, 255], [122, 166, 255], [236, 243, 255], [24, 84, 212], [70, 132, 242], [150, 190, 255], [204, 224, 255]]);
/** La boule de lumière : un cœur rose, un flanc bleu, un croissant turquoise. `tour` la fait pivoter, `net` durcit son bord, `clair` la pâlit quand une phrase noire passe dessus. */
export const Boule: React.FC<{ x: number; y: number; d: number; tour?: number; net?: boolean; symbole?: boolean; sombre?: boolean; clair?: number }> = ({ x, y, d, tour = 0, net, symbole, sombre, clair = 0 }) => {
  const ref = useRef<HTMLCanvasElement>(null), t = useF() / 90, C = 440, R = C / 2.6;
  useLayoutEffect(() => {
    const c = ref.current?.getContext("2d"); if (!c) return; const im = c.createImageData(C, C), s = net ? 0.016 : 0.105, A = (tour * Math.PI) / 180 + t;
    const pas = (a: number, b: number, v: number) => { const q = Math.min(1, Math.max(0, (v - a) / (b - a))); return q * q * (3 - 2 * q); };
    const mel = (a: number[], b: number[], q: number) => a.map((e, i) => e + (b[i] - e) * q);
    for (let j = 0; j < C; j++) for (let i = 0; i < C; i++) {
      const px = (i + 0.5 - C / 2) / R, py = (j + 0.5 - C / 2) / R, X = px * Math.cos(A) + py * Math.sin(A), Y = -px * Math.sin(A) + py * Math.cos(A);
      const th = Math.atan2(Y, X), r = Math.hypot(X, Y) / (1 + 0.018 * Math.sin(2 * th + 0.6) + 0.012 * Math.sin(3 * th));
      const bord = 1 - pas(1 - s, 1 + s * 0.6, r), cx = X + 0.075, cy = Y - 0.055, corps = 1 - pas(0.9 - s, 0.9 + s, Math.hypot(cx, cy)), k = Math.hypot(X + 0.1, Y + 0.02);
      let q = mel(BOULE[0], BOULE[1], pas(0.08, 0.46, k)); q = mel(q, BOULE[2], pas(0.4, 0.98, k));
      q = mel(q, BOULE[3], pas(0.16, 0.86, X * 0.95 - Y * 0.12) * 0.94); q = mel(q, BOULE[4], pas(0.26, 0.86, -X + Y * 0.1) * 0.92); q = mel(q, BOULE[5], pas(0.62, 0.98, -X - 0.1 * Y) * 0.7);
      const tq = mel(BOULE[6], BOULE[7], pas(0.2, 1, -X)), absent = 1 - pas(0.45, 0.95, Math.cos(th - 1.95)) * 0.95;
      const f = mel(tq, q, corps), al = bord * Math.max(corps, absent), o = (j * C + i) * 4; for (let e = 0; e < 3; e++) im.data[o + e] = f[e] + (255 - f[e]) * clair; im.data[o + 3] = 255 * al;
    }
    c.putImageData(im, 0, 0);
  });
  const T = d * 1.3;
  return (<div style={{ position: "absolute", left: x - T / 2, top: y - T / 2, width: T, height: T, filter: sombre ? teint(`drop-shadow(0 0 ${d * 0.16}px rgba(120,90,255,.35))`) : undefined }}>
    <canvas ref={ref} width={C} height={C} style={{ width: "100%", height: "100%" }} />
    {symbole ? <div style={{ position: "absolute", left: "31%", top: "31%", width: "38%", height: "38%", background: teint("#fff"), WebkitMaskImage: `url(${staticFile("logo/omega-noir.png")})`, WebkitMaskSize: "contain", filter: teint("drop-shadow(0 4px 10px rgba(120,20,140,.35))") }} /> : null}
  </div>);
};

/** Le titre. Geist 500, serré, de 76 à 84 px. */
export const Titre: React.FC<{ m: Morceau[]; y: number; x?: number; taille?: number; couleur?: string; dx?: number }> = ({ m, y, x, taille = 84, couleur = teint("#fff"), dx = 0 }) => (
  <div style={{ position: "absolute", left: x ?? 0, right: x === undefined ? 0 : undefined, top: y, display: "flex", justifyContent: x === undefined ? "center" : "flex-start", transform: dx ? `translateX(${dx}px)` : undefined }}><Mots de={-30} taille={taille} police={GEIST} graisse={500} couleur={couleur} morceaux={m} aligne={x === undefined ? "center" : "left"} interligne={1.2} /></div>
);
/** Un mot rempli de la même lumière que l'onde. `plein` : épais, bombé, avec un halo. */
export const MotLumiere: React.FC<{ children: string; plein?: boolean }> = ({ children, plein }) => (<span style={{ position: "relative", display: "inline-block", fontWeight: plein ? 900 : 500, marginLeft: "-0.14em", letterSpacing: plein ? "0.004em" : undefined, filter: plein ? teint("url(#bombe) drop-shadow(0 0 22px rgba(70,226,226,.36))") : undefined }}>
  {plein ? <svg width={0} height={0} style={{ position: "absolute" }}><filter id="bombe" x="-10%" y="-20%" width="120%" height="140%"><feMorphology in="SourceGraphic" operator="dilate" radius="1.4" result="gros0" /><feGaussianBlur in="gros0" stdDeviation="0.7" result="gros" /><feColorMatrix in="gros" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1.500 0" result="a" /><feGaussianBlur in="a" stdDeviation="3.6" result="f" /><feSpecularLighting in="f" surfaceScale="5" specularConstant="0.75" specularExponent="16" lightingColor={teint("#ffffff")} result="l"><feDistantLight azimuth="245" elevation="42" /></feSpecularLighting><feComposite in="l" in2="a" operator="in" result="m" /><feComposite in="gros" in2="m" operator="arithmetic" k1="0" k2="1" k3="0.55" k4="0" /></filter></svg> : null}
  <span style={{ backgroundImage: plein ? teint("linear-gradient(96deg,#4fe8dd 4%,#7fc4ee 30%,#a493ee 56%,#c767e6 84%,#d85be6)") : teint("linear-gradient(96deg,#63c3f2 2%,#8f9df6 34%,#b77af2 66%,#d765ee)"), WebkitBackgroundClip: "text", color: "transparent", paddingRight: "0.06em", marginRight: "-0.06em", paddingBottom: "0.12em" }}>{children}</span></span>);

/** Un panneau de verre sombre dans son cadre clair. L'onde passe au travers, surtout en bas. */
export const Verre: React.FC<{ x: number; y: number; w: number; h: number; r?: number; cadre?: number; fond?: string; tourne?: string; style?: React.CSSProperties; children?: React.ReactNode }> = ({ x, y, w, h, r = 44, cadre = 16, fond, tourne, style, children }) => (
  <div style={{ position: "absolute", left: x, top: y, width: w, height: h, borderRadius: r, boxSizing: "border-box", padding: cadre, background: teint("linear-gradient(180deg,rgba(120,124,150,.13),rgba(190,200,225,.24))"), backdropFilter: "blur(16px) brightness(1.18)", transform: tourne, ...style }}>
    <div style={{ position: "relative", width: "100%", height: "100%", borderRadius: r - cadre * 0.72, overflow: "hidden", background: fond ?? teint("linear-gradient(180deg,#141216 0%,rgba(19,17,22,.985) 32%,rgba(17,20,36,.92) 56%,rgba(20,32,66,.84) 78%,rgba(30,38,62,.7) 100%)"), boxShadow: teint("inset 0 0 0 1px rgba(255,255,255,.05)") }}>{children}</div>
  </div>
);
/** La caméra : le point (cx, cy) de la scène vient au centre, grossi `s` fois. */
export const Cam: React.FC<{ cx: number; cy: number; s: number; children: React.ReactNode }> = ({ cx, cy, s, children }) => <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080, transformOrigin: "0 0", transform: `translate(${960 - cx * s}px,${540 - cy * s}px) scale(${s})` }}>{children}</div>;

/** La main : blanche, cernée de violet. `saisit` ferme les doigts. */
export const Main: React.FC<{ x: number; y: number; t?: number; saisit?: boolean; teinte?: string }> = ({ x, y, t = 116, saisit, teinte = teint("#fff") }) => (
  <svg viewBox="-1 0 26 25" width={t} height={t} style={{ position: "absolute", left: x - t * 0.32, top: y - t * 0.08, transform: "rotate(-7deg)", filter: teint("drop-shadow(0 10px 18px rgba(0,0,0,.42))"), overflow: "visible" }}>
    <path d={saisit ? "M6.2 9.500a2 2 0 0 1 3.800-.9a2 2 0 0 1 3.900-.3a2 2 0 0 1 3.900.4a2 2 0 0 1 3.900.9V14.500a8 8 0 0 1-8 8h-2.700c-2.800 0-4.500-.86-5.990-2.340l-3.200-3.300a2 2 0 0 1 2.830-2.820l1.560 1.500z" : "M8.200 1.900a2 2 0 0 0-2 2v11.100l-1.760-1.760a2 2 0 0 0-2.830 2.830l3.600 3.600c1.490 1.480 3.190 2.340 5.990 2.340h3a8 8 0 0 0 8-8v-3.200a2 2 0 0 0-3.900-.6v-.6a2 2 0 0 0-4 0v-.7a2 2 0 0 0-4.100-.2v-4.800a2 2 0 0 0-2-2z"} fill={teinte} stroke={teint("#5b52ea")} strokeWidth="1.15" strokeLinejoin="round" />
    <path d="M11.200 14.200v4.100M14.300 14.200v4.100M17.400 14.200v4.100" stroke={teint("#5b52ea")} strokeWidth="1.15" strokeLinecap="round" />
  </svg>
);

/* ——— les pièces du logiciel ——— */
export const Ligne: React.FC<{ g?: number; style?: React.CSSProperties; children: React.ReactNode }> = ({ g = 14, style, children }) => <div style={{ display: "flex", alignItems: "center", gap: g, ...style }}>{children}</div>;
export const Bouton: React.FC<{ fond?: string; icone?: LucideIcon; t?: number; h?: number; couleur?: string; style?: React.CSSProperties; children: React.ReactNode }> = ({ fond, icone: I, t = 18, h = 40, couleur, style, children }) => (
  <div style={{ ...texte, height: h, boxSizing: "border-box", padding: `0 ${h * 0.4}px`, borderRadius: h * 0.24, display: "flex", alignItems: "center", justifyContent: "center", gap: h * 0.24, fontSize: t, fontWeight: 500, color: couleur ?? teint("#fff"), background: fond ?? teint("rgba(6,6,9,.5)"), boxShadow: fond ? teint("inset 0 1px 0 rgba(255,255,255,.18)") : `inset 0 0 0 1px ${N.filet}`, ...style }}>{I ? <I size={t * 1.12} strokeWidth={2} /> : null}{children}</div>
);
export const Etat: React.FC<{ ton: "vert" | "ambre" | "bleu" | "rouge"; t?: number; children: React.ReactNode }> = ({ ton, t = 18, children }) => { const [c, f] = { vert: [teint("#4be08a"), teint("rgba(24,150,80,.28)")], ambre: [teint("#f5b450"), teint("rgba(190,120,16,.28)")], bleu: [teint("#8db4ff"), teint("rgba(58,104,214,.3)")], rouge: [teint("#ff8b96"), teint("rgba(200,40,66,.28)")] }[ton]; return <span style={{ ...texte, fontSize: t, fontWeight: 500, color: c, background: f, padding: `${t * 0.32}px ${t * 0.62}px`, borderRadius: t * 0.5 }}>{children}</span>; };
export const Pastille: React.FC<{ icone: LucideIcon; d: number; clair?: boolean; style?: React.CSSProperties }> = ({ icone: I, d, clair, style }) => <span style={{ width: d, height: d, borderRadius: d, flex: "none", display: "grid", placeItems: "center", background: clair ? teint("radial-gradient(120% 120% at 32% 18%,#ffffff 30%,#e4e2f2 78%,#c9c5e6)") : teint("linear-gradient(180deg,#1b2036,#0b0d18)"), boxShadow: clair ? teint(`0 0 0 ${d * 0.045}px rgba(24,20,40,.72), 0 0 0 ${d * 0.058}px rgba(255,255,255,.28), 0 ${d * 0.1}px ${d * 0.24}px rgba(0,0,0,.35)`) : teint("0 0 0 2px rgba(255,226,160,.5)"), ...style }}><I size={d * 0.46} strokeWidth={clair ? 1.9 : 1.8} color={clair ? teint("#1c1830") : teint("#f6efe0")} /></span>;
