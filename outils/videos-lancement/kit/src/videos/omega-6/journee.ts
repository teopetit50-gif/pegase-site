import { Feuille, M, M4, rvb, Scene } from "../../kit/Verre";
import { av, doux, dur, flotte, LOIN, mel, ombre, PAPIER, pose, pousse, soleil } from "./outils";
/**
 * Plans 2 et 3 : une journée. Quatre pièces de verre arrivent l'une devant l'autre (une par temps), la caméra recule,
 * le paquet bascule sur la tranche, puis chaque tranche se rouvre en ligne d'une seule page.
 */
export const PAS = 43.5; // une pièce tous les trois temps, 1,45 s : elle arrive, se pose, et on la lit
/** la case du 1, qu'on vient d'atteindre en plein écran, se décolle du calendrier et devient la première pièce */ export const AVANT = 14;
export const PLI = 4 * PAS + 20, OUVRE = PLI + 14, FIN = PLI + 115;
type P = { n: string; art: number; cadre: [number, number, number, number]; teinte: string; tA: number; corps: number; voile: number; filet: string; bArt: number; bCadre: [number, number, number, number]; bT: string };
export const PIECES: P[] = [
  { n: "vente", art: 12, cadre: [0.1, 0.05, 1.1, 0], teinte: "#ffe3d3", tA: 0.5, corps: 0.86, voile: 0.1, filet: "#fc6428", bArt: 12, bCadre: [0.1, 0.2, 1, 0], bT: "#ffe9de" },
  { n: "achat", art: 13, cadre: [0, 0, 1.2, 0], teinte: "#ffe9ee", tA: 0.5, corps: 0.86, voile: 0.1, filet: "#ee6684", bArt: 13, bCadre: [0.1, 0, 1, 0], bT: "#ffe6ec" },
  { n: "virement", art: 14, cadre: [0, 0, 1.2, 0], teinte: "#eef2ff", tA: 0.62, corps: 0.86, voile: 0.1, filet: "#4f6bea", bArt: 14, bCadre: [0, 0.1, 1, 0], bT: "#e4eaff" },
  { n: "livraison", art: 15, cadre: [0, 0, 1.2, 0], teinte: "#e8f4ff", tA: 0.62, corps: 0.86, voile: 0.1, filet: "#3d9fe2", bArt: 15, bCadre: [0, 0.1, 1, 0], bT: "#e0f0fd" },
];
const Y = [212, 44, -124, -292]; // centres des quatre lignes de la page
export const X = 300; // la page se tient à droite du texte
export const journee = (f: number): Scene => {
  const recul = av(f, 3 * PAS + 4, PLI + 6, doux), bascule = av(f, PLI, PLI + 14, (x) => x * x * (2.2 - 1.2 * x)), ouvre = (i: number) => av(f, OUVRE - 1 + i * 2.5, OUVRE + 15 + i * 2.5, pose);
  const feuilles: Feuille[] = [], page = av(f, OUVRE, OUVRE + 20, pose), replie = av(f, PLI - 3, PLI + 14, dur);
  const lacet = mel(-30, 0, replie) + Math.sin(f / 70) * 1.2 * (1 - replie), site = mel(9, 0, replie), rad = Math.PI / 180;
  // la page, derrière
  if (page > 0) feuilles.push({ m: M.x(M.t(X, 14 - (1 - page) * 26, -26), M.s(1, 1)), l: 1190, h: mel(30, 960, page), r: 34, e: 10, art: 3, artA: 0.24, artCadre: [0, 0, 1.3, 0], teinte: rvb("#fffdfb"), teinteA: 0.7, voile: 0.4, corps: 0.9, givre: 26, lisere: 1, opac: Math.min(1, page * 4), ombre: ombre(0.3 * page, 1.1) });
  PIECES.forEach((p, i) => {
    const t = f - i * PAS; if (t < (i ? -6 : -AVANT)) return;
    const a = i ? av(t, -6, 20, pousse) : 1, c = i ? 1 : av(t, -AVANT, 16, pousse); // les suivantes arrivent depuis l'avant, par la droite
    let rang = 0; for (let j = i + 1; j < 4; j++) rang += av(f - j * PAS, -5, 20, pousse);
    const derive = Math.sin(f / 40 + i) * 5, x0 = X + 40 + rang * mel(150, 236, recul) - recul * 190 + (1 - a) * 1000, y0 = -30 + rang * mel(96, 122, recul) - (1 - a) * 260 + derive - recul * 120, z0 = -rang * mel(230, 300, recul) + (1 - a) * 760;
    if (bascule < 1) {
      // couchée, la pièce a exactement l'épaisseur, la profondeur et la couleur de la ligne qui va se rouvrir à sa place
      const fine = av(f, PLI + 4, PLI + 14, doux), y = mel(y0, Y[i], replie), x = mel(x0, X, replie), z = mel(z0, 0, replie);
      // la première part face à la caméra, si près qu'elle remplit l'écran, et recule jusqu'à sa place
      const pres = 1640 * (1 - c), pose0 = M.x(M.t(x * c + pres * Math.sin(lacet * rad) * Math.cos(site * rad), y * c + pres * Math.sin(site * rad), z * c + pres * Math.cos(lacet * rad) * Math.cos(site * rad)), M.ry(lacet * (1 - c)), M.rx(-site * (1 - c)));
      feuilles.push({ m: M.x(pose0, M.rx(-90 * bascule)), l: mel(1200, 1060, replie), h: mel(mel(800, 700, replie), 152, fine), r: mel(30, 24, fine), e: mel(26, 12, fine), art: p.art, artA: mel(0.9, 1, fine) * mel(0.4, 1, c), artCadre: p.cadre, artT: f / 60, teinte: rvb(p.teinte), teinteA: mel(p.tA, 0.1, fine), voile: mel(p.voile, 0.12, fine), corps: mel(p.corps, 0.92, fine), givre: 24, lisere: 1, jour: 1.05, contenu: p.n, contenuFlou: Math.max(0, bascule * 5 - 0.6) + (i ? 0 : 5 * (1 - av(t, -4, 14, doux))), contenuA: (1 - fine) * (i ? 1 : av(t, -6, 10, doux)), ombre: ombre(0.26 * a * c), opac: i ? Math.min(1, a * 5) : av(t, -AVANT, -AVANT + 9, doux), reflet: [av(t, 4, 30, doux) * 1.6 - 0.3, 0.28 * (1 - fine)] });
    }
    const o = ouvre(i);
    if (bascule >= 1) feuilles.push({ m: M.x(M.t(X, Y[i], 0), M.rx(90 * (1 - o))), l: 1060, h: 152, r: 24, e: 12, art: p.bArt, artA: 1, artCadre: p.bCadre, artT: f / 60, artFlou: 1, teinte: rvb(p.bT), teinteA: mel(0.1, 0.66, av(f, OUVRE + 8 + i * 2.5, OUVRE + 30 + i * 2.5, doux)), voile: 0.12, corps: 0.92, givre: 12, lisere: 1, jour: 1.05, filet: [7, rvb(p.filet), o], contenu: `b-${p.n}`, contenuFlou: (1 - av(f, OUVRE + 6 + i * 2.5, OUVRE + 24 + i * 2.5, doux)) * 5, contenuA: av(f, OUVRE + 5 + i * 2.5, OUVRE + 18 + i * 2.5, doux), ombre: ombre(0.2 * o, 0.4) });
  });
  if (page > 0) {
    const t = av(f, OUVRE + 10, OUVRE + 30, pose), c = av(f, OUVRE + 26, OUVRE + 42, pose);
    feuilles.push({ m: M.t(X, 14 + 382 - (1 - t) * 40, 2), l: 1060, h: 120, r: 0, e: 0, corps: 0, lisere: 0, contenu: "p-tete", contenuA: t, contenuFlou: (1 - t) * 4 });
    feuilles.push({ m: M.t(X + 530 - 115, 14 + 382 - (1 - t) * 40, 3), l: 230, h: 64, r: 0, e: 0, corps: 0, lisere: 0, contenu: "p-classee", contenuA: c, contenuFlou: (1 - c) * 4 });
  }
  const o = flotte(f, av(f, PLI + 4, PLI + 40, doux));
  return { cam: { x: mel(60 * recul, X, replie), dx: X * replie, y: 0, dist: mel(mel(LOIN, 3020, recul), LOIN, replie) + Math.sin(replie * Math.PI) * 460 - f * 0.5 * (1 - replie) + o.dist, focale: 2150, lacet: lacet + o.lacet, site: site + o.site }, fond: { papier: PAPIER, lum: 0.8 }, soleil: soleil(f), feuilles };
};
/** La page finie, posée dans un repère quelconque (elle va se coucher). `v` : ce qu'il reste de ses lignes. */
export const pageDuJour = (B: M4, v: number, plein = 0): Feuille[] => [
  { m: M.x(B, M.t(0, 0, -26)), l: 1190, h: 960, r: 34, e: 10, art: 3, artA: mel(0.24, 1, plein), artCadre: [0, 0, 1.3, 0], teinte: rvb("#fffdfb"), teinteA: mel(0.7, 0.9, plein), voile: 0.4, corps: mel(0.9, 1, plein), givre: plein < 1 ? 26 : 0, plein: plein >= 1, lisere: 1, ombre: ombre(0.3, 1.1) },
  ...(v > 0 ? [...PIECES.map((p, i): Feuille => ({ m: M.x(B, M.t(0, Y[i] - 14, -26 + 26 * v)), l: 1060, h: 152, r: 24, e: 12 * v, art: p.bArt, artA: 1, artCadre: p.bCadre, artT: 4, artFlou: 1, teinte: rvb(p.bT), teinteA: 0.66, voile: 0.12, corps: 0.92, givre: 12, lisere: 1, jour: 1.05, filet: [7, rvb(p.filet), 1], contenu: `b-${p.n}`, contenuA: v, contenuFlou: (1 - v) * 4, opac: v, ombre: ombre(0.2 * v, 0.4) })),
    { m: M.x(B, M.t(0, 382, 2)), l: 1060, h: 120, r: 0, e: 0, corps: 0, lisere: 0, contenu: "p-tete", contenuA: v } as Feuille, { m: M.x(B, M.t(415, 382, 3)), l: 230, h: 64, r: 0, e: 0, corps: 0, lisere: 0, contenu: "p-classee", contenuA: v } as Feuille] : []),
];
