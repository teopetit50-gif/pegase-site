import { loadFont } from "@remotion/fonts";
import { createContext, createElement, ReactNode, useContext } from "react";
import { Easing, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";

/**
 * LA CHARTE EST CELLE DES VIDÉOS DE RÉFÉRENCE, relevée au pixel (sources 1080p). Ce n'est PAS celle du site d'Omega.
 * D'Omega, il ne reste que le nom, le symbole et le contenu.
 */
const police = (family: string, fichier: string, weight: string, plus: object = {}) => loadFont({ family, url: staticFile(`polices/${fichier}.woff2`), weight, ...plus });
police("Inter", "Inter", "100 900");
police("Geist", "Geist", "100 900");
police("Geist Mono", "GeistMono", "100 900");
police("Noto Serif Display", "NotoSerifDisplay-Italic", "100 900", { style: "italic", stretch: "62.5% 100%" });
police("Baskervville", "Baskervville", "400 700");
police("Bodoni Moda", "BodoniModa", "400 900");
police("Departure Mono", "DepartureMono", "400");
for (const w of ["400", "500", "600", "700"]) police("Fira Sans", `FiraSans-${w}`, w);
for (const w of ["500", "700"]) police("Fira Mono", `FiraMono-${w}`, w);

export const INTER = "'Inter', sans-serif";
export const GEIST = "'Geist', sans-serif";
/** Texte à l'intérieur des cartes et des écrans (références 1 à 4). */ export const CARTE = "'Fira Sans', sans-serif";
/** Chiffres des cartes. */ export const CHIFFRE = "'Fira Mono', monospace";
/** Compteurs de l'ouverture (référence 2), mentions en petites capitales espacées. */ export const MONO = "'Geist Mono', monospace";
/** Le mot géant de la référence 3 : style={GEANT}. */
export const SERIF = "'Noto Serif Display', serif";
export const GEANT = { fontFamily: SERIF, fontStyle: "italic", fontWeight: 600, fontStretch: "62.5%", letterSpacing: "-0.01em", lineHeight: 0.95 } as const;
/** La phrase lumineuse sur l'aurore (référence 10). */ export const LUMIERE = "'Baskervville', serif";
/** Les titres imprimés à l'intérieur des documents (référence 10). */ export const IMPRIME = "'Bodoni Moda', serif";
/** Quelques mots en pixels (références 3 et 5). */ export const PIXEL = "'Departure Mono', monospace";

/** Couleurs communes aux cinq références. */
export const C = { encre: "#0f0f10", blanc: "#ffffff", gris: "#8a8a8f", gris2: "#5f5f66", filet: "#e8e7e5", champ: "#f3f2ee", vert: "#1f8a4c", vertFond: "#e6f4ea", noir: "#080709", bordeaux: "#36020b" };

export type Charte = { titre: string; accent: string; papier: string; haut: string; bord: string; tuile: string; badge: string; clic: string };
/** Une charte par vidéo : celle de SA référence. */
export const CHARTES = {
  /** réf. 1 : papier blanc cassé, touches en relief, cramoisi */ ref1: { titre: INTER, accent: "#d5132a", papier: "#f9f9f6", haut: "#fdfdfa", bord: "#f4f4f0", tuile: "#ff2700", badge: "#d5132a", clic: "#d5132a" },
  /** réf. 2 : ciel bleu canard, papier #f4f2ef, corail */ ref2: { titre: GEIST, accent: "#ee3d33", papier: "#f4f2ef", haut: "#f5f3f0", bord: "#f2f0ec", tuile: "#ff2700", badge: "#ee3d33", clic: "#ee3d33" },
  /** réf. 3 : collines tramées, papier froid, rose cramoisi */ ref3: { titre: INTER, accent: "#dc1230", papier: "#f7f7f9", haut: "#fafafb", bord: "#f3f3f6", tuile: "#ec1100", badge: "#ec1846", clic: "#dc1230" },
  /** réf. 4 : mer au couchant, blanc pur, orange */ ref4: { titre: GEIST, accent: "#f0702c", papier: "#ffffff", haut: "#ffffff", bord: "#ffffff", tuile: "#ff2700", badge: "#f0702c", clic: "#e5484d" },
  /** réf. 10 : aurore rouge puis turquoise, sérif lumineuse, cartes de verre */ ref10: { titre: LUMIERE, accent: "#0cb3b0", papier: "#f9f8f6", haut: "#fbfaf8", bord: "#f7f6f3", tuile: "#ffffff", badge: "#c95c0a", clic: "#0cb3b0" },
  /** réf. 5 : papier rosé, touches serrées, laque rouge sombre */ ref5: { titre: INTER, accent: "#d0002c", papier: "#f6f4f2", haut: "#f8f6f4", bord: "#f0ebea", tuile: "#ec1000", badge: "#d0002c", clic: "#d0002c" },
  /** film 10 : les collines de la réf. 3, le bleu d'Omega */ nuit: { titre: INTER, accent: "#2f74f5", papier: "#f7f8fa", haut: "#fafbfc", bord: "#f1f3f7", tuile: "#2f74f5", badge: "#2f74f5", clic: "#2f74f5" },
} satisfies Record<string, Charte>;
const Ctx = createContext<Charte>(CHARTES.ref1);
export const useCharte = () => useContext(Ctx);
/** À poser une seule fois, autour de toute la vidéo : <AvecCharte charte="ref3">. */
export const AvecCharte = ({ charte, children }: { charte: keyof typeof CHARTES; children: ReactNode }) => createElement(Ctx.Provider, { value: CHARTES[charte] }, children);

/**
 * Tout se règle en images à 30 i/s, mais la vidéo sort à 60 i/s comme les références (fluidité).
 * useF() rend l'image courante en base 30 (12,5 est possible) ; <Plan de duree> remplace <Sequence from durationInFrames>.
 */
export const useF = () => (useCurrentFrame() * 30) / useVideoConfig().fps;
export const Plan = ({ de = 0, duree, nom, children }: { de?: number; duree: number; nom?: string; children: ReactNode }) => {
  const k = useVideoConfig().fps / 30;
  return createElement(Sequence, { from: Math.round(de * k), durationInFrames: Math.round(duree * k), name: nom, premountFor: 0, children });
};

export const E = {
  /** arrivée : rapide puis très douce */ arrivee: Easing.bezier(0.16, 1, 0.3, 1),
  /** changement de cadre, recul, transformation d'un objet */ recul: Easing.bezier(0.5, 0, 0.15, 1),
  /** sortie */ sortie: Easing.bezier(0.7, 0, 0.84, 0),
  /** balancement de caméra */ doux: Easing.bezier(0.37, 0, 0.63, 1),
  /** ce qui s'ouvre d'un coup : tache, iris (mesuré : départ immédiat) */ jet: Easing.bezier(0.33, 1, 0.68, 1),
  /** ce qui tombe ou part : accélère jusqu'au bout, s'arrête net */ chute: Easing.bezier(0.32, 0, 0.67, 0),
  /** ce qui se transforme sans quitter l'écran : nombre → pilule, fond → papier */ milieu: Easing.bezier(0.65, 0, 0.35, 1),
};
/** Millisecondes → images en base 30. Les transitions se règlent en millisecondes : ms(117). */
export const ms = (m: number) => (m * 30) / 1000;
/** Arrivée amortie : 63 % du chemin en `tau` images, puis une fin très longue. C'est la courbe des cartes de la référence (tau = 120 ms). */
export const amorti = (f: number, de: number, tau = ms(120)) => (f <= de ? 0 : 1 - Math.exp(-(f - de) / tau));
export const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** Progression 0→1 entre deux images (base 30). */
export const p = (f: number, debut: number, duree: number, ease: (t: number) => number = E.arrivee) =>
  interpolate(f, [debut, debut + duree], [0, 1], { ...clamp, easing: ease });
export const mix = (a: number, b: number, t: number) => a + (b - a) * t;

const hex = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
/** Couleur hexadécimale rendue translucide. */
export const alpha = (h: string, a: number) => `rgba(${hex(h).join(",")},${a})`;
export const melange = (a: string, b: string, t: number) => {
  const A = hex(a), B = hex(b);
  return `rgb(${A.map((v, i) => Math.round(mix(v, B[i], Math.min(1, Math.max(0, t))))).join(",")})`;
};

/** Clés d'animation : [{f, ...valeurs}] interpolées deux à deux, avec la courbe de la clé d'arrivée. */
export type Cle<T> = { f: number; ease?: (t: number) => number } & T;
export function suivre<T extends Record<string, number>>(f: number, cles: Cle<T>[], ease = E.recul): T {
  const der = cles[cles.length - 1];
  if (f <= cles[0].f) return cles[0] as unknown as T;
  if (f >= der.f) return der as unknown as T;
  const i = cles.findIndex((c, k) => f >= c.f && f < cles[k + 1].f);
  const a = cles[i], b = cles[i + 1], t = (b.ease ?? ease)((f - a.f) / (b.f - a.f));
  const out: Record<string, number> = {};
  for (const k of Object.keys(a)) if (k !== "f" && k !== "ease") out[k] = mix((a as Record<string, number>)[k], (b as Record<string, number>)[k], t);
  return out as T;
}
