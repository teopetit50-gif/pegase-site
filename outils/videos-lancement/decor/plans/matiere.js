// La matière commune des plans : nappes de couleur, verre dépoli, feuilles en perspective. Tout est fonction du temps `t`, pour pouvoir s'animer plus tard.
const hexa = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), lin = v => (v / 255) ** 2.2, sor = v => 255 * v ** (1 / 2.2);
/** Une nappe : des foyers de couleur [x, y, rayon, couleur, force, étirement en largeur] mêlés en lumière linéaire, la grille tordue par trois ondes. Calculée petite, agrandie lisse, tramée. */
export function nappe(w, h, { foyers, fond, torsion = .1, graine = 0, exposant = 1.5 }, t = 0) {
  const W = Math.max(48, Math.round(w / 8)), H = Math.max(27, Math.round(h / 8)), c = document.createElement("canvas"); c.width = W; c.height = H; const x = c.getContext("2d"), im = x.createImageData(W, H), a = w / h;
  const F = foyers.map(([fx, fy, r, k, p = 1, e = 1]) => [fx * a, fy, r * e, r, hexa(k).map(lin), p]), B = hexa(fond).map(lin);
  for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) {
    let u = (i + .5) / W * a, v = (j + .5) / H; const g = graine;
    const du = Math.sin(v * 5.1 + g + t) + .5 * Math.sin(u * 7.3 - v * 3.1 + g * 2.1 - t * .7), dv = Math.sin(u * 4.3 + g * 1.7 - t * .8) + .5 * Math.sin(v * 8.2 + u * 2.7 + g * .6 + t * .6); u += du * torsion; v += dv * torsion;
    let s = .0001 + .035, r = B[0] * s, ve = B[1] * s, b = B[2] * s;
    for (const [fx, fy, rx, ry, k, p] of F) { const q = Math.exp(-1.6 * (((u - fx) / rx) ** 2 + ((v - fy) / ry) ** 2) ** (exposant / 2)) * p; s += q; r += k[0] * q; ve += k[1] * q; b += k[2] * q; }
    const o = (j * W + i) * 4; im.data[o] = sor(r / s); im.data[o + 1] = sor(ve / s); im.data[o + 2] = sor(b / s); im.data[o + 3] = 255;
  }
  x.putImageData(im, 0, 0); const C = document.createElement("canvas"); C.width = w; C.height = h; const X = C.getContext("2d"); X.imageSmoothingEnabled = true; X.imageSmoothingQuality = "high"; X.filter = "blur(5px)"; X.drawImage(c, -12, -12, w + 24, h + 24); X.filter = "none"; trame(X, w, h); return C;
}
/** un grain d'un niveau, contre les bandes des dégradés */
export function trame(X, w, h) { const d = X.getImageData(0, 0, w, h); let s = 1; for (let i = 0; i < d.data.length; i += 4) { s = (s * 16807) % 2147483647; const n = s / 2147483647 * 2.2 - 1.1; d.data[i] += n; d.data[i + 1] += n; d.data[i + 2] += n; } X.putImageData(d, 0, 0); }
const O = "#e8532b", OC = "#f2875c", A = "#f7bd8d", R = "#f6cedb", B = "#a5c9e6", BC = "#cfe2f3", J = "#f3b13c";
export const NAPPES = {
  flamme: { fond: O, graine: 1, foyers: [[.2, .1, .5, R], [.8, .35, .55, O, 1.3], [.1, .7, .5, A], [.9, .95, .4, B], [.45, .5, .3, OC]] },
  braise: { fond: "#5a2a1e", graine: 3, foyers: [[.1, .5, .5, "#7d3a24"], [.5, .3, .5, "#d9743c"], [.85, .7, .5, "#e8a75c"], [.3, 1, .4, "#40201b"]] },
  a: { fond: OC, graine: .4, torsion: .13, exposant: 2, foyers: [[.05, .25, .3, B, 1.5, 1.5], [.22, .75, .16, "#f3b9a4", 1, 1.6], [.3, 1, .22, O, 1.8, 2.4], [.55, .5, .24, O, 1.7, 1.6], [.75, .62, .1, "#f39a5c", 1.4, 3], [.95, .12, .3, R, 1.5, 1.7], [.98, .85, .2, R, 1.5, 1.6], [.45, .05, .2, R, 1.2, 1.8]] },
  b: { fond: OC, graine: 2.2, torsion: .1, exposant: 2, foyers: [[.05, .45, .42, R, 1.8, .9], [.52, .4, .32, O, 1.6, 1], [.85, .6, .36, O, 1.4, 1.1], [.4, .95, .16, "#f3a184", 1.1, 1.4], [1, .02, .2, A, 1.1, 1.5]] },
  c: { fond: R, graine: 4.1, torsion: .13, exposant: 2, foyers: [[.2, .45, .26, O, 1.7, 1], [.05, .95, .24, O, 1.5, 1.2], [.4, .85, .22, A, 1.4, 1.3], [.5, .2, .2, B, 1.4, 1.6], [.85, .9, .3, B, 1.7, 1.6], [.82, .3, .24, R, 1.6, 1.8], [.08, .05, .22, R, 1.3, 1.4], [.62, .55, .14, BC, 1.2, 1.8]] },
  d: { fond: R, graine: 5.3, torsion: .1, exposant: 2, foyers: [[.12, .85, .3, OC, 1.4], [.36, .4, .3, A, 1.4, .9], [.62, .3, .26, BC, 1.7, 1], [.72, .85, .2, "#e9dfeb", 1.2, 1.3], [.95, .6, .3, R, 1.6], [.05, .1, .26, R, 1.3]] },
  ciel: { fond: "#f5f0ea", graine: .9, torsion: .045, exposant: 1.9, foyers: [[.01, .06, .2, "#a6cbea", 1.6], [.1, .3, .16, "#d9dbe2", .9, 1.6], [.35, .2, .15, "#b9d6ee", 1.3, 1.5], [.3, .02, .14, "#dcdce4", 1, 2.2], [.62, .06, .2, "#d6dee9", 1.1, 2.2], [.93, .1, .2, "#ecdfe8", 1.1, 1.5], [.72, .3, .15, "#f3e0e3", 1.2, 2.4], [.98, .42, .16, "#f9e9e2", 1, 1.6], [.06, .46, .13, "#fbe6d6", 1.3, 2.4], [.48, .44, .12, "#f9e9e0", 1.1, 2.4], [.2, .64, .16, "#f3f1e3", 1.2, 2], [.62, .66, .2, "#f8f3ea", 1.3, 2.4], [.95, .7, .2, "#f8f1ec", 1.1, 1.6], [.1, .95, .18, "#f5ddd3", 1.3, 1.7], [.42, .9, .15, "#f7f0e4", 1, 1.6], [.7, .96, .15, "#efe1e0", 1.2, 1.5], [1, 1, .15, "#f8efe9", 1, 1.3]] },
  porte: { fond: "#f7f0e8", graine: 2.6, torsion: .07, exposant: 2, foyers: [[.2, .12, .14, "#84c0ef", 1.8, 1.3], [.8, .08, .12, "#9acbf0", 1.6, 1.4], [.5, .24, .08, "#eadfe8", 1.3, 1.8], [.3, .36, .09, "#8fc3ea", 1.4, 1.7], [.85, .33, .1, "#dbe0ee", 1.2, 1.4], [.4, .52, .08, "#f9e6da", 1.5, 3], [.6, .64, .09, "#fbf5e6", 1.6, 3], [.75, .8, .08, "#f5ddd6", 1.3, 2], [.12, .97, .07, "#8aa3a6", 1.6, 1.4], [.5, .98, .06, "#a7b3b8", 1.4, 1.2], [.98, .95, .08, "#7f9cba", 1.5, 1.2]] },
  cube: { fond: "#4f63e6", graine: 1.4, torsion: .05, exposant: 1.7, foyers: [[.12, .28, .3, "#6a5fe0", 1.1], [.22, .45, .3, "#3f5bee", 1.4], [.5, .12, .32, "#5f73dd", 1.1], [.86, .2, .34, "#6db4ea", 1.5], [.96, .55, .3, "#66a9f2", 1.3], [.62, .72, .34, "#4460ee", 1.5], [.3, .86, .2, "#eaa1a0", 1.5], [.4, .74, .16, "#b88fd0", 1], [.75, .95, .25, "#5b6bf0", 1.2]] },
};
/** matrice d'un rectangle w×h posé sur quatre points (haut-gauche, haut-droite, bas-droite, bas-gauche) */
export function surQuad(w, h, [[x0, y0], [x1, y1], [x2, y2], [x3, y3]]) {
  const dx1 = x1 - x2, dx2 = x3 - x2, sx = x0 - x1 + x2 - x3, dy1 = y1 - y2, dy2 = y3 - y2, sy = y0 - y1 + y2 - y3, D = dx1 * dy2 - dx2 * dy1, g = (sx * dy2 - dx2 * sy) / D, k = (dx1 * sy - sx * dy1) / D;
  const a = x1 - x0 + g * x1, b = x3 - x0 + k * x3, d = y1 - y0 + g * y1, e = y3 - y0 + k * y3;
  return `matrix3d(${a / w},${d / w},0,${g / w},${b / h},${e / h},0,${k / h},0,0,1,0,${x0},${y0},0,1)`;
}
/** Une pile de vitres dépolies, de la plus lointaine à la plus proche, en projection parallèle : chaque vitre floute ce qui est derrière elle, puis porte sa face.
    vitres : [{ img, x, y, teinte, clair (0 opaque → 1 claire) }], x,y = coin haut-gauche ; w,h taille à l'écran ; pente = chute du bord vers la droite ; ep = épaisseur. */
export function verre(X, W, H, vitres, { w, h, pente, ep = 9, flou = 9 }) {
  const chemin = (x, y, r = 9, C = X) => { C.save(); C.transform(1, pente, 0, 1, x, y); C.beginPath(); C.roundRect(0, 0, w, h, r); C.restore(); };
  for (const v of vitres) {
    const { x, y } = v; // l'ombre, sur ce qui est derrière
    X.save(); X.filter = "blur(16px)"; X.globalAlpha = .13; X.fillStyle = v.ombre ?? "#5a3f6e"; chemin(x + 16, y + 6); X.fill(); X.restore();
    // le verre : ce qui est derrière, flou, teinté
    const copie = document.createElement("canvas"); copie.width = W; copie.height = H; copie.getContext("2d").drawImage(X.canvas, 0, 0);
    // la tranche de droite et du dessus, derrière la face
    for (let e = ep; e > 0; e -= 1) { chemin(x + e, y - e * .62); X.save(); X.globalAlpha = .55; X.fillStyle = v.tranche; X.fill(); X.restore(); }
    chemin(x + ep, y - ep * .62); X.lineWidth = 1.2; X.strokeStyle = "rgba(255,255,255,.75)"; X.stroke();
    X.save(); chemin(x, y); X.clip(); X.filter = `blur(${flou}px) saturate(1.25)`; X.drawImage(copie, 0, 0); X.filter = "none"; X.globalAlpha = v.voile ?? .5; X.fillStyle = v.teinte; X.fillRect(0, 0, W, H); X.restore();
    // la face, à peine transparente
    X.save(); X.globalAlpha = v.face ?? .8; X.transform(w / v.img.width, pente * w / v.img.width, 0, h / v.img.height, x, y); X.imageSmoothingQuality = "high"; X.drawImage(v.img, 0, 0); X.restore();
    // le bord : clair en haut à gauche, un fil de couleur ailleurs
    const g = X.createLinearGradient(x, y, x + w, y + h); g.addColorStop(0, "rgba(255,255,255,.95)"); g.addColorStop(.5, v.tranche); g.addColorStop(1, "rgba(255,255,255,.8)"); chemin(x, y); X.lineWidth = 2.4; X.strokeStyle = g; X.stroke();
  }
}
