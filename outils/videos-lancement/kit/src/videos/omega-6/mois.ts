import { Easing } from "remotion";
import { Cam, Feuille, M, M4, RVB, rvb, Scene } from "../../kit/Verre";
import { ESC, marche, N, ton } from "./final";
import { av, doux, dur, flotte, LOIN, mel, ombre, PAPIER, part, pose, soleil } from "./outils";
import { FIN, pageDuJour, X } from "./journee";
/**
 * Plans 4 à 7, sans coupe : la page se couche, les trente autres jours glissent dessous, la pile se resserre, se relève et devient un solde ;
 * on la tranche en douze lignes, neuf se rangent en bas, trois restent ; on valide ; tout ce qui est rangé s'ouvre en escalier.
 */
/** calé sur la musique : 124 à la minute, soit un temps toutes les 14,5 images */
export const T = { couche: 0, arrive: 9, serre: 81, leve: 93, solde: 102, crans: 118, tranche: 182, range: 196, macro: 295, prop: 305, clic: 349, deux: 392, trois: 407, ouvre: 431, monte: 441, fin: 711 };
/** un éclat de soleil monte les marches, une à une */
const vague = (x: number) => Math.exp(-((x / 5.5) ** 2));
/** on s'approche d'une ligne : départ souple, longue arrivée */
const approche = Easing.bezier(0.42, 0, 0.16, 1);
const SOL = -486, or = rvb("#fc6428");
const arrivee = (j: number) => T.arrive + 50 * Math.pow(j / 30, 0.74);
const RESTE = [2, 6, 9], NOMS = ["lemaire", "carburant", "loyer"], RANGS = [236, 44, -148];
/** hauteur, dans la pile rangée, de la couche n (0 = en bas) */
const couche = (n: number) => SOL + n * 15;
/** cadrage du dégradé du solde pour une tranche dont le centre est à `y` du centre de la feuille : les douze tranches se raccordent */
const aube = (y: number): [number, number, number, number] => [0.04, -0.02 - (y / 1190 / 1.35) * 1.6, 1.35, 0];
export const mois = (f: number): Scene => {
  const feuilles: Feuille[] = [], leve = av(f, T.leve, T.leve + 18, dur), couche0 = av(f, T.couche, T.couche + 18, dur), couchee = couche0 * (1 - leve), serre = av(f, T.serre, T.serre + 13, dur), nb = Array.from({ length: 30 }, (_, j) => av(f, arrivee(j + 1), arrivee(j + 1) + 12, pose)).reduce((a, b) => a + b, 0);
  const ecart = mel(mel(24, 5.5, serre), 3.2, leve), hPile = nb * ecart;
  // ——— la pile, dans son propre repère : la feuille 0 est dessus, les autres derrière (ou dessous, une fois couchée)
  const B: M4 = M.x(M.t(0, mel(0, 14, 1 - couche0) + 14 * leve + (hPile / 2) * couchee, 0), M.rx(-90 * couchee));
  // les coins se resserrent juste avant la coupe : les tranches gardent la silhouette de la feuille
  const coin = (r: number) => mel(r, 4, av(f, T.tranche - 9, T.tranche, doux));
  if (f < T.tranche) {
    for (let j = 30; j >= 1; j--) {
      const a = av(f, arrivee(j), arrivee(j) + 10, pose); if (f < arrivee(j)) continue; // trajet court : jamais plus de quelques images de flou à droite
      feuilles.push({ m: M.x(B, M.t((1 - a) * 520, (1 - a) * 90, -26 - j * ecart * Math.min(1, nb / j)), M.rz((1 - a) * -7)), l: 1190, h: 960, r: coin(30), e: mel(9, 4, serre), art: j % 12, artA: mel(0.72, 1, a), teinte: ton(30 - j), teinteA: 0.42, voile: 0.08, corps: mel(0.72, 1, a), givre: a >= 1 ? 0 : 7, plein: a >= 1, lisere: 1, ombre: j % 3 === 0 || a < 1 ? ombre(0.16 * (1 - serre * 0.7), 0.4) : undefined, opac: Math.min(1, a * 4) });
    }
    const s = av(f, T.leve + 6, T.leve + 20, doux), vide = av(f, T.leve - 1, T.leve + 9, doux); // la page garde ses écritures jusqu'à ce qu'elle se relève
    pageDuJour(B, 1 - vide, av(f, 0, T.arrive, doux)).forEach((x) => feuilles.push(x));
    // la couleur du matin monte dans la feuille avant que le chiffre s'y pose
    const teint = av(f, T.leve + 2, T.leve + 22, doux); if (teint > 0) feuilles.push({ m: M.x(B, M.t(0, 0, -25.5)), l: 1190, h: 960, r: coin(34), e: 0, art: 16, artA: 1, artCadre: aube(0), voile: 0.14, corps: 1, lisere: 1, opac: teint });
    if (s > 0) feuilles.push({ m: M.x(B, M.t(0, 0, -20)), l: 1190, h: 960, r: 34, e: 0, corps: 0, lisere: 0, contenu: "solde", contenuA: s, contenuFlou: (1 - s) * 5 });
    // les neuf crans se posent un à un dans la jauge
    if (s > 0) for (let i = 0; i < 9; i++) { const k = av(f, T.crans + i * 3.625, T.crans + i * 3.625 + 9, pose); if (k > 0) feuilles.push({ m: M.x(B, M.t(-486.75 + i * 88.5, -311, -18 + (1 - k) * 120), M.s(mel(1.25, 1, k))), l: 76.8, h: 58, r: 15, e: 6, art: 12, artA: 0.5, artCadre: [i * 0.03, 0, 1, 0], teinte: or, teinteA: 0.72, corps: 1, lisere: 0.9, opac: Math.min(1, k * 1.6), ombre: { a: 0.42 * k, d: [3, -9 - (1 - k) * 40, -6], flou: 16 + (1 - k) * 30, c: rvb("#e2531a") } }); }
  }
  // ——— les douze tranches
  const ouvre = av(f, T.tranche, T.tranche + 13, dur), zoom = av(f, T.macro, T.macro + 30, approche) * (1 - av(f, T.deux - 12, T.deux + 6, dur));
  // les écritures se dissolvent avant que la feuille se sépare : aucune coupe ne traverse un montant
  const efface = av(f, T.tranche, T.tranche + 7, doux);
  if (f >= T.tranche && f < T.ouvre + 2) {
    const ranges: Feuille[] = [], restent: Feuille[] = []; let n = 0;
    for (let i = 11; i >= 0; i--) {
      const y0 = 14 + 480 - 40 - i * 80 + (5.5 - i) * 15 * ouvre, r = RESTE.indexOf(i), cadre: [number, number, number, number] = [0, i / 12, 1, (i + 1) / 12];
      const ferme = [T.clic + 28, T.deux + 12, T.trois + 12][r] ?? 0;
      const zz = -26 * (1 - ouvre), base: Partial<Feuille> = { r: mel(4, 18, ouvre), e: 12, voile: mel(0.14, 0, ouvre), givre: 10, lisere: 1, contenu: "solde-plein", contenuCadre: cadre };
      if (r < 0) {
        const k = n++, t = T.range + k * 1.7, a = av(f, t, t + 17, dur);
        ranges.push({ ...base, m: M.x(M.t(0, mel(y0, couche(k) - 320 * zoom, a), zz + Math.sin(a * Math.PI) * 220), M.rx(-90 * a)), l: mel(1190, 1060, a), h: mel(80, 300, a), art: 16, artA: 1, artCadre: aube(440 - i * 80), teinte: ton(k * 2.6), teinteA: Math.min(0.92, ouvre * 0.4 + a * 0.6), corps: mel(1, 0.86, ouvre), contenuA: 1 - efface, contenuFlou: efface * 5, ombre: ombre(0.14, 0.3) } as Feuille);
      } else {
        const v = av(f, T.range + 6 + r * 3, T.range + 28 + r * 3, dur), txt = av(f, T.tranche + 3, T.tranche + 11, doux), ok = av(f, [T.clic + 3, T.deux, T.trois][r], [T.clic + 14, T.deux + 10, T.trois + 10][r], doux), g = av(f, ferme, ferme + 17, dur), loin = r > 0 ? zoom : 0;
        const y = mel(mel(y0, RANGS[r], v) - loin * (r === 1 ? 236 : 372), couche(9 + r) - 320 * zoom, g), m = M.x(M.t(0, y, zz + Math.sin(g * Math.PI) * 160), M.rx(-90 * g)), l = mel(1190, 1060, v), h = mel(mel(80, 152, v), 300, g), op = 1 - loin * (r === 1 ? 0.5 : 0.72);
        const q: Feuille = { ...base, m, l, h, r: mel(mel(4, 18, ouvre), 24, v), art: v < 0.5 ? 16 : [14, 12, 13][r], artA: 1, artCadre: v < 0.5 ? aube(440 - i * 80) : undefined, artT: f / 60, teinte: r === 0 ? rvb("#eef1ff") : r === 1 ? rvb("#ffeade") : rvb("#f3e6fa"), teinteA: v < 0.5 ? v * 2 : mel(1, 0.66, v * 2 - 1), corps: mel(1, 0.9, ouvre), contenuA: 1 - efface, contenuFlou: efface * 5, filet: [7, or, v * (1 - g)], opac: op, ombre: ombre(0.24 * (1 - g * 0.6), 0.5), reflet: [(ok * 1.15 - 0.075) * 0.8 + 0.175, 0.6 * Math.min(1, ok * 6, (1 - ok) * 6)] }; // le reflet porte le passage d'un état à l'autre
        if (g > 0) { q.teinte = [0, 1, 2].map((c) => mel(q.teinte![c], ton(24 + r * 3)[c], g)) as RVB; q.teinteA = mel(0.66, 0.95, g); }
        const vu = txt * op * (1 - av(f, ferme, ferme + 10, part)), ecrit: Partial<Feuille> = { r: 0, e: 0, corps: 0, lisere: 0, contenu: `l-${NOMS[r]}`, contenuFlou: (1 - txt) * 5 + loin * 1.6 };
        // le nom et le montant sont là dès la coupe, à leur taille ; la ligne s'épaissit, le nom monte et la mention se découvre dessous
        const bout = (u0: number, v0: number, u1: number, v1: number, dx: number, y: number, a: number) => ({ ...ecrit, m: M.x(m, M.t(((u0 + u1) / 2 - 0.5) * 1060 + (dx * (l - 1060)) / 2, y, 1)), l: (u1 - u0) * 1060, h: (v1 - v0) * 152, contenuCadre: [u0, v0, u1, v1], contenuA: vu * a }) as Feuille;
        const ecrits = v < 1 ? [bout(0, 0.12, 0.58, 0.52, -1, mel(0, 27.4, v), 1), bout(0.58, 0.24, 1, 0.76, 1, 0, 1), bout(0, 0.52, 0.58, 0.88, -1, -30.4, av(v, 0.72, 1))] : [{ ...ecrit, m: M.x(m, M.t(0, 0, 1)), l: 1060, h: 152, contenu2: `l-${NOMS[r]}-ok`, mix2: ok, contenuA: vu } as Feuille];
        restent.push(q, ...ecrits);
        if (r === 0) {
          // la pièce proposée glisse sous la ligne, on valide, elle rentre dedans
          const p = av(f, T.prop, T.prop + 18, pose), rentre = av(f, T.clic + 14, T.clic + 28, dur), py = RANGS[0] - mel(20, 206, p) + rentre * 190, pm = M.t(0, py, -30 - (1 - p) * 60), clic = av(f, T.clic - 2, T.clic + 2, doux) * (1 - av(f, T.clic + 2, T.clic + 9, pose)), okb = av(f, T.clic + 1.5, T.clic + 3, doux);
          if (p > 0 && rentre < 1) restent.unshift({ m: pm, l: mel(1000, 1060, p) - rentre * 60, h: 214, r: 28, e: 14, art: 12, artA: 0.5, artT: f / 60, teinte: rvb("#fff6f0"), teinteA: 0.7, voile: 0.12, corps: 0.86, givre: 20, lisere: 1, opac: Math.min(1, p * 3) * (1 - av(rentre, 0.7, 1)), contenu: "prop", contenuA: av(f, T.prop + 6, T.prop + 20, doux), ombre: ombre(0.26 * p, 0.7) },
            { m: M.x(pm, M.t(1060 / 2 - 44 - 145, 0, 4), M.s(1 - clic * 0.07)), l: 290, h: 104, r: 52, e: 0, corps: 0, lisere: 0, contenu: "btn", contenu2: "btn-ok", mix2: okb, contenuA: av(f, T.prop + 10, T.prop + 22, doux), contenuFlou: (1 - av(f, T.prop + 10, T.prop + 22, doux)) * 4, opac: 1 - av(rentre, 0.5, 0.9), ombre: { a: 0.4 * p * (1 - rentre), d: [6, -14, -4], flou: 26, c: okb > 0.5 ? rvb("#1f8f4c") : rvb("#e0480f") } });
        }
      }
    }
    ranges.forEach((x) => feuilles.push(x)); restent.forEach((x) => feuilles.push(x));
    const c = av(f, T.clic - 22, T.clic - 4, dur), s = av(f, T.clic + 12, T.clic + 26, part), cl = av(f, T.clic - 2, T.clic + 1, doux) * (1 - av(f, T.clic + 1, T.clic + 8, pose));
    if (c > 0 && s < 1) feuilles.push({ m: M.x(M.t(mel(800, 442, c) + s * 60, mel(-420, RANGS[0] - 206 - 62, c) + Math.sin(c * Math.PI) * 60 - s * 320, 30), M.rz((1 - c) * 14), M.s(1 - cl * 0.14)), l: 84, h: 96, r: 0, e: 0, corps: 0, lisere: 0, contenu: "curseur", opac: Math.min(1, c * 6) });
  }
  // ——— l'escalier : la pile rangée en contient le mois entier
  const cam: Cam = { x: 0, y: 0, dist: LOIN, focale: 2150, dx: 300, lacet: 0, site: 0 };
  cam.lacet = 30 * couchee; cam.site = 24 * couchee; cam.dist = mel(LOIN, 3500, couchee); cam.y = -20 * couchee;
  cam.y! += zoom * (RANGS[0] - 96); cam.dist -= zoom * 560;
  const o = flotte(f + FIN, (1 - 0.7 * couchee) * (1 - av(f, T.ouvre - 20, T.ouvre + 20, doux))); cam.dist += o.dist; cam.lacet += o.lacet; cam.site += o.site;
  // la feuille du solde finit de se tourner vers nous, sans jamais s'arrêter : on voit l'épaisseur du mois sur sa tranche
  cam.lacet += 11 * leve * (1 - av(f, T.leve + 14, T.tranche + 4, (x) => 1 - (1 - x) ** 1.6)); cam.site += 5 * leve * (1 - av(f, T.leve + 14, T.tranche + 4, doux));
  // il ne reste presque rien : la caméra descend vers la pile et s'en approche
  const pres = av(f, T.deux - 4, T.ouvre + 6, doux); cam.y! -= 150 * pres; cam.dist -= 300 * pres; cam.dx = cam.dx! - 120 * pres;
  if (f >= T.ouvre - 2) {
    const m = av(f, T.ouvre, T.ouvre + 56, doux), lent = Math.max(0, f - T.monte) * 0.115;
    if (f >= T.ouvre + 2) for (let i = 0; i < N; i++) {
      const k = av(f, T.ouvre + 2 + i * 0.36, T.ouvre + 33 + i * 0.72, pose), q = marche(i, k, ESC, 1060, 300, SOL - 6, 5.8);
      feuilles.push({ ...q, r: mel(18, 14, k), e: mel(4.1, ESC.e, k), art: 16, artA: 1 - k, artCadre: [0.1, 0.05, 1.1, 0], teinte: ton(i), teinteA: mel(0.62, 0.86, k), voile: mel(0.14, 0.05, k), reflet: [av(f, T.ouvre - 2, T.ouvre + 26, doux) * 1.6 - 0.3, 0.45 * (1 - k)], corps: mel(0.95, 0.72, k), givre: 10, lisere: 1, ombre: ombre(0.24 * k, 0.8), jour: 1.03 + mel(0.035, 0.13, Math.min(1, i / 20)) * k * (vague(f - T.ouvre - 57 - i * 0.7) + vague(f - T.ouvre - 128 - i * 0.7) + vague(f - T.ouvre - 214 - i * 0.7)), lum: mel(1, 0.7, k) });
    }
    cam.site = mel(cam.site!, 14, m); cam.y = mel(cam.y!, 150 + lent * 7.1, m); cam.dist = mel(cam.dist, 3350 - lent * 4, m); cam.lacet = mel(cam.lacet!, 2 - lent, m); cam.dx = mel(cam.dx!, 60, m);
  }
  const large = av(f, T.tranche - 4, T.tranche + 14, dur) * (1 - av(f, T.range + 12, T.range + 40, dur)); cam.dist += large * 520;
  cam.x += X; // même monde que la journée : le soleil ne saute pas
  const ciel = av(f, T.ouvre - 10, T.ouvre + 40, doux), jour = 0.34 * Math.max(couchee, 0);
  return { cam, fond: { papier: PAPIER, ciel: [f < T.trois ? 2 : 16, Math.max(jour, 0.94 * ciel), 0.52], lum: 0.8 }, soleil: soleil(f + FIN), feuilles: feuilles.map((a) => ({ ...a, m: M.x(M.t(X, 0, 0), a.m) })) };
};
