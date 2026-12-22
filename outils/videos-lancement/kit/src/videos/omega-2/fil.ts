import { E, mix } from "../../kit/theme";
import { fluide, q, Vue } from "./outils";

/**
 * LE FIL. La signature du client sort du devis et devient la ligne qu'on suit jusqu'à la comptabilité.
 * Six cartes de 900 × 640, trois en haut, trois en bas. Écartées pendant le voyage, serrées à la fin : c'était une seule fenêtre.
 */
export const CW = 900, CH = 640, JEU = 28, Y0 = 482;
export type Nom = "devis" | "stock" | "commande" | "facture" | "banque" | "compta";
export const ORDRE: Nom[] = ["devis", "stock", "commande", "facture", "banque", "compta"];
/** colonne, ligne, puis décalage (x, y) pendant le voyage */
const CASES: Record<Nom, [number, number, number, number]> = { devis: [0, 0, 0, 0], stock: [1, 0, 0, 150], commande: [2, 0, 0, -40], facture: [2, 1, 150, 120], banque: [1, 1, 60, 250], compta: [0, 1, 0, 90] };

/** Instants (secondes) où le trait arrive dans la carte, puis en sort. */
export const PASSAGE: Record<Nom, [number, number]> = { devis: [17.6, 18.34], stock: [18.95, 20.45], commande: [21.12, 22.72], facture: [23.28, 24.72], banque: [25.45, 26.93], compta: [27.61, 28.8] };
export const RECUL: [number, number] = [29.5, 30.9];
/** 1 : cartes écartées ; 0 : une seule fenêtre. */
export const ecart = (t: number) => 1 - q(t, RECUL[0], RECUL[1], E.milieu);
export const origine = (n: Nom, e: number) => { const [c, l, dx, dy] = CASES[n]; return { x: c * (CW + JEU + e * 700) + e * dx, y: l * (CH + JEU + e * 560) + e * dy }; };

type P = [number, number];
/** Ligne brisée aux angles arrondis, échantillonnée tous les 6 px environ. */
const arrondie = (pts: P[], r: number): P[] => {
  const out: P[] = [pts[0]];
  const droite = (a: P, b: P) => { const d = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(d / 6)); for (let i = 1; i <= n; i++) out.push([mix(a[0], b[0], i / n), mix(a[1], b[1], i / n)]); };
  for (let i = 1; i < pts.length; i++) {
    const a = out[out.length - 1], b = pts[i], c = pts[i + 1]; if (!c) { droite(a, b); break; }
    const u = Math.hypot(b[0] - a[0], b[1] - a[1]), v = Math.hypot(c[0] - b[0], c[1] - b[1]), k = Math.min(r, u * 0.5, v * 0.5), e: P = [b[0] + ((a[0] - b[0]) / u) * k, b[1] + ((a[1] - b[1]) / u) * k], s: P = [b[0] + ((c[0] - b[0]) / v) * k, b[1] + ((c[1] - b[1]) / v) * k];
    droite(a, e); for (let j = 1; j <= 8; j++) { const w = j / 8; out.push([(1 - w) ** 2 * e[0] + 2 * w * (1 - w) * b[0] + w * w * s[0], (1 - w) ** 2 * e[1] + 2 * w * (1 - w) * b[1] + w * w * s[1]]); }
  }
  return out;
};
const souple = (k: P[], n = 12): P[] => { const o: P[] = []; for (let i = 0; i < k.length - 1; i++) for (let j = 0; j < n; j++) { const G = (m: number) => k[Math.max(0, Math.min(k.length - 1, m))], u = j / n, f = (c: 0 | 1) => { const a = G(i - 1)[c], b = G(i)[c], d = G(i + 1)[c], e = G(i + 2)[c]; return 0.5 * (2 * b + (d - a) * u + (2 * a - 5 * b + 4 * d - e) * u * u + (3 * b - a - 3 * d + e) * u ** 3); }; o.push([f(0), f(1)]); } o.push(k[k.length - 1]); return o; };

/** La signature : un paraphe, pas un nom. */
const SIGNATURE: P[] = [[508, 484], [528, 452], [549, 416], [560, 402], [563, 412], [553, 446], [542, 484], [546, 492], [562, 474], [580, 452], [592, 446], [592, 462], [590, 478], [600, 480], [618, 460], [632, 449], [634, 462], [633, 476], [643, 481], [662, 462], [684, 430], [699, 410], [702, 420], [692, 452], [689, 476], [702, 483], [728, 470], [752, 466], [776, 474], [806, 481], [844, 482], [CW, Y0]];
/** Le trait à l'intérieur de chaque carte, en coordonnées de la carte. */
const DEDANS: Record<Nom, P[]> = {
  devis: souple(SIGNATURE),
  stock: arrondie([[0, Y0], [481, Y0], [481, 248], [879, 248], [879, Y0], [CW, Y0]], 26),
  commande: arrondie([[0, Y0], [856, Y0], [856, CH]], 30),
  facture: arrondie([[856, 0], [856, Y0], [0, Y0]], 30),
  banque: [...arrondie([[CW, Y0], [600, Y0]], 1), ...souple([[600, Y0], [578, Y0 - 3], [560, Y0 - 24], [548, 422], [536, 378], [518, 362], [496, 360]], 10), ...arrondie([[496, 360], [22, 360], [22, Y0], [0, Y0]], 20)],
  compta: arrondie([[CW, Y0], [44, Y0]], 1),
};
/** Raccord entre deux cartes : une courbe en S, tangente aux bords. */
const raccord = (a: P, b: P, vertical: boolean): P[] => { const d = Math.max(10, (vertical ? Math.abs(b[1] - a[1]) : Math.abs(b[0] - a[0])) * 0.5), s = Math.sign(vertical ? b[1] - a[1] : b[0] - a[0]) || 1, c1: P = vertical ? [a[0], a[1] + s * d] : [a[0] + s * d, a[1]], c2: P = vertical ? [b[0], b[1] - s * d] : [b[0] - s * d, b[1]], o: P[] = []; for (let i = 1; i < 60; i++) { const u = i / 60, v = 1 - u; o.push([v ** 3 * a[0] + 3 * v * v * u * c1[0] + 3 * v * u * u * c2[0] + u ** 3 * b[0], v ** 3 * a[1] + 3 * v * v * u * c1[1] + 3 * v * u * u * c2[1] + u ** 3 * b[1]]); } return o; };

export type Fil = { pts: P[]; cumul: number[]; bornes: Record<Nom, [number, number]> };
const memo = new Map<string, Fil>();
export const fil = (e: number): Fil => {
  const c = e.toFixed(4), vu = memo.get(c); if (vu) return vu;
  const pts: P[] = [], idx = {} as Record<Nom, [number, number]>;
  ORDRE.forEach((n, i) => { const o = origine(n, e), L = DEDANS[n].map(([x, y]): P => [x + o.x, y + o.y]); if (i) pts.push(...raccord(pts[pts.length - 1], L[0], n === "facture")); idx[n] = [pts.length, pts.length + L.length - 1]; pts.push(...L); });
  const cumul = [0]; for (let i = 1; i < pts.length; i++) cumul.push(cumul[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  const f: Fil = { pts, cumul, bornes: Object.fromEntries(ORDRE.map((n) => [n, [cumul[idx[n][0]], cumul[idx[n][1]]]])) as Fil["bornes"] }; if (memo.size > 400) memo.clear(); memo.set(c, f); return f;
};
export const pointA = (f: Fil, s: number): P => { const c = f.cumul; if (s <= 0) return f.pts[0]; let a = 0, b = c.length - 1; if (s >= c[b]) return f.pts[b]; while (b - a > 1) { const m = (a + b) >> 1; if (c[m] <= s) a = m; else b = m; } const u = (s - c[a]) / (c[b] - c[a] || 1); return [mix(f.pts[a][0], f.pts[b][0], u), mix(f.pts[a][1], f.pts[b][1], u)]; };
/** Longueur parcourue par la tête du trait à l'instant t (sur le tracé écarté). Elle ralentit dans chaque carte. */
export const tete = (t: number) => {
  const f = fil(1), B = f.bornes, k: [number, number][] = [[PASSAGE.devis[0], 0]];
  ORDRE.forEach((n, i) => { const [a, b] = PASSAGE[n], [x, y] = B[n]; if (i) k.push([a, x + 24]); k.push([b, n === "compta" ? y : y - 24]); });
  return fluide(t, k);
};
/** Instant où la tête passe à la longueur s (à 10 ms près). */
export const quand = (s: number) => { let a = PASSAGE.devis[0], b = PASSAGE.compta[1]; for (let i = 0; i < 24; i++) { const m = (a + b) / 2; if (tete(m) < s) a = m; else b = m; } return (a + b) / 2; };

/** Fenêtre qui réunit les six cartes, en coordonnées du monde serré. */
export const FEN = { gauche: -470, haut: -196, droite: 3 * CW + 2 * JEU + 44, bas: 2 * CH + JEU + 44 };
/** Caméra : [instant, carte visée, point de la carte au centre de l'écran, zoom]. Deux clés par arrêt : elle ne s'immobilise jamais tout à fait. */
const PLANS: [number, Nom, number, number, number][] = [
  [16.35, "devis", 442, 467, 1.72], [17.3, "devis", 450, 467, 1.76], [18.12, "devis", 648, 446, 1.9],
  [19.15, "stock", 232, 326, 1.27], [20.35, "stock", 246, 328, 1.31],
  [21.35, "commande", 706, 316, 1.27], [22.65, "commande", 694, 318, 1.31],
  [23.6, "facture", 226, 326, 1.33], [24.7, "facture", 232, 330, 1.37],
  [25.65, "banque", 452, 250, 1.2], [26.8, "banque", 448, 252, 1.235],
  [27.7, "compta", 584, 498, 1.5], [29.5, "compta", 572, 490, 1.45],
];
const W2 = { x: (FEN.gauche + FEN.droite) / 2, y: (FEN.haut + FEN.bas) / 2, s: 0.53 };
export const camera = (t: number): Vue => {
  const K = PLANS.map(([a, n, x, y, s]) => { const o = origine(n, 1); return [a, o.x + x, o.y + y, Math.log(s)] as const; }), axe = (j: 1 | 2 | 3) => fluide(t, K.map((k) => [k[0], k[j]]));
  const v = { x: axe(1), y: axe(2), s: Math.exp(axe(3)) }; if (t <= RECUL[0]) return v;
  // Le recul vise la fenêtre pendant que les cartes se resserrent : la carte Comptabilité reste sous l'œil au départ.
  const u = q(t, RECUL[0], RECUL[1], E.milieu), o1 = origine("compta", 1), oe = origine("compta", 1 - u), s = Math.exp(mix(Math.log(v.s), Math.log(W2.s), u)), k = (1 / s - 1 / v.s) / (1 / W2.s - 1 / v.s);
  return { x: mix(v.x - o1.x + oe.x, W2.x, k), y: mix(v.y - o1.y + oe.y, W2.y, k), s: s * (1 + 0.006 * Math.max(0, t - RECUL[1])) };
};
/** Instant où la tête du trait passe au plus près d'un point d'une carte (coordonnées de la carte). */
export const instant = (n: Nom, x: number, y: number) => { const f = fil(1), o = origine(n, 1), [a, b] = f.bornes[n]; let m = 1e9, s = a; f.pts.forEach((p, i) => { const c = f.cumul[i]; if (c < a - 1 || c > b + 1) return; const d = Math.hypot(p[0] - o.x - x, p[1] - o.y - y); if (d < m) { m = d; s = c; } }); return { t: quand(s), d: m }; };
