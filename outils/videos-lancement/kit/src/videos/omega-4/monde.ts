import { random } from "remotion";
import { Banknote, Box, CalendarClock, FileText, Inbox, Landmark, LucideIcon, MessageSquare, Package, Percent, Phone, ReceiptText, ShoppingCart, Tag, Truck, UserRound, Wallet } from "lucide-react";
import { Cam } from "./Mer";

/** Courbe lisse par points, sans dépassement (cubique monotone) : une caméra qui ne s'arrête pas à chaque clé. */
export const fil = <T extends Record<string, number>>(f: number, cles: ({ f: number } & T)[]): T => {
  const n = cles.length, out: Record<string, number> = {}; if (f <= cles[0].f) return cles[0]; if (f >= cles[n - 1].f) return cles[n - 1];
  let i = 0; while (f > cles[i + 1].f) i++;
  for (const k of Object.keys(cles[0])) { if (k === "f") continue; const v = cles.map((c) => c[k]), t = cles.map((c) => c.f), d = v.slice(1).map((x, j) => (x - v[j]) / (t[j + 1] - t[j]));
    const m = v.map((_, j) => (j === 0 || j === n - 1 ? 0 : d[j - 1] * d[j] <= 0 ? 0 : (2 * d[j - 1] * d[j]) / (d[j - 1] + d[j])));
    const h = t[i + 1] - t[i], u = (f - t[i]) / h, u2 = u * u, u3 = u2 * u; out[k] = (2 * u3 - 3 * u2 + 1) * v[i] + (u3 - 2 * u2 + u) * h * m[i] + (-2 * u3 + 3 * u2) * v[i + 1] + (u3 - u2) * h * m[i + 1]; }
  return out as T;
};

/** Caméra des trois premiers plans (images base 30). */
export const camLarge = (f: number): Cam => fil(f, [
  { f: -10, x: 0.0, y: 1.15, z: 0.4, h: 210, F: 2300 }, { f: 16, x: 0.0, y: 1.3, z: 0.1, h: 262, F: 2300 }, { f: 84, x: 0.1, y: 3.5, z: -3.6, h: 652, F: 2300 }, { f: 136, x: 0.2, y: 3.7, z: -3.4, h: 668, F: 2300 },
  // la caméra ralentit devant chaque mot, puis bondit au suivant
  { f: 148, x: 0.1, y: 3.2, z: 7.4, h: 628, F: 2240 }, { f: 159, x: 0.1, y: 2.95, z: 10, h: 612, F: 2200 }, { f: 166, x: 0, y: 2.8, z: 21.2, h: 606, F: 2190 }, { f: 177, x: 0, y: 2.7, z: 24.2, h: 600, F: 2180 }, { f: 184, x: 0, y: 2.6, z: 36.6, h: 596, F: 2170 }, { f: 195, x: 0, y: 2.55, z: 39.8, h: 592, F: 2170 }, { f: 202, x: 0, y: 2.55, z: 51.6, h: 589, F: 2180 }, { f: 218, x: 0, y: 2.7, z: 53.8, h: 586, F: 2200 }, { f: 262, x: 0, y: 7.6, z: 56, h: 440, F: 2300 }, { f: 306, x: 0, y: 8.6, z: 58, h: 428, F: 2300 },
  { f: 342, x: 0, y: 5.4, z: 60, h: 560, F: 2300 }, { f: 380, x: 0, y: 4.6, z: 62, h: 600, F: 2300 }, { f: 420, x: 0, y: 4.2, z: 66, h: 615, F: 2300 },
]);

export type Signal = { I: LucideIcon; t: string; s: string };
export const SIGNAUX: Signal[] = [
  { I: ShoppingCart, t: "Commande reçue", s: "Bertin & Cie" }, { I: FileText, t: "Devis D-0314", s: "1 384,32 €" }, { I: Landmark, t: "Relevé bancaire", s: "Novembre" }, { I: Truck, t: "Livraison", s: "Jeudi 26 novembre" },
  { I: ReceiptText, t: "Facture 8841", s: "Papeteries Dumas" }, { I: MessageSquare, t: "Message client", s: "Hier, 21 h 04" }, { I: Package, t: "Stock bas", s: "12 cartouches" }, { I: Banknote, t: "Règlement", s: "Roux Conseil" },
  { I: CalendarClock, t: "Retard", s: "32 jours" }, { I: Tag, t: "Prix d’achat", s: "Ramette A4" }, { I: Phone, t: "Appel manqué", s: "Dépôt nord" }, { I: Percent, t: "TVA à déclarer", s: "Novembre" },
  { I: Wallet, t: "Facture F-2031", s: "2 150,00 €" }, { I: Inbox, t: "Mail non lu", s: "Papeteries Dumas" }, { I: UserRound, t: "Nouveau contact", s: "Dépôt nord" }, { I: Box, t: "Commande BC-0119", s: "2 496,00 €" },
];

/** Une lumière posée sur l'eau. n = image où elle s'allume ; sig = son étiquette ; o = image où l'étiquette s'ouvre. */
export type Lum = { x: number; z: number; n: number; sig?: number; o?: number; tige?: number; cote?: -1 | 0 | 1; i: number };
const R = { y: 3.6, z: -3.5, h: 660, F: 2300, x: 0.15 };
const place = (sx: number, sy: number) => { const e = (sy - R.h) / (R.y - 0.28); return { x: R.x + (sx - 960) / e, z: R.z + R.F / e }; };

export const LUMIERES: Lum[] = [
  { x: 1.12, z: 8.0, n: 4, sig: 0, o: 13, tige: 120, cote: 0, i: 1 },
  { ...place(1330, 946), n: 38, sig: 1, o: 46, tige: 110, i: 1 }, { ...place(470, 905), n: 52, sig: 3, o: 60, tige: 104, i: 1 }, { ...place(1700, 852), n: 62, sig: 2, o: 69, tige: 120, i: 1 }, { ...place(880, 838), n: 71, sig: 4, o: 78, tige: 118, i: 1 },
  { ...place(150, 806), n: 79, sig: 5, o: 86, tige: 116, i: 1 }, { ...place(1395, 782), n: 86, sig: 6, o: 93, tige: 150, i: 1 }, { ...place(640, 768), n: 92, sig: 7, o: 99, tige: 160, i: 1 }, { ...place(1130, 748), n: 98, sig: 9, o: 105, tige: 190, i: 1 },
  ...Array.from({ length: 15 }, (_, k): Lum => ({ ...place(60 + 1800 * random(`a${k}`), 694 + 66 * random(`b${k}`)), n: 66 + 58 * Math.sqrt(random(`c${k}`)), i: 0.75 + 0.4 * random(`d${k}`) })),
  // le champ de la traversée et de la foule
  ...Array.from({ length: 74 }, (_, k): Lum => { const z = 26 + 215 * Math.pow((k + 0.5) / 74, 1.25), l = Math.max(9, (z - 52) * 0.44 + 4); return { x: (random(`x${k}`) * 2 - 1) * l, z, n: 96 + 74 * random(`n${k}`), i: 0.75 + 0.5 * random(`i${k}`), sig: (k * 7 + 3) % 16, o: 226 + 66 * Math.pow(random(`o${k}`), 0.75), tige: 64 + 80 * random(`t${k}`) }; }),
];
/** Les quatre mots posés sur l'eau, avec leur lumière. */
export const MOTS4 = [
  { t: "Une commande.", de: 143, x: -0.15, z: 22.3 }, { t: "Un prix.", de: 161, x: 1.7, z: 35.5 }, { t: "Un retard.", de: 179, x: -1.5, z: 51 }, { t: "Un silence.", de: 197, x: 0, z: 66.5 },
];
