import React from "react";
import { M, rvb, Scene } from "../../kit/Verre";
import { Toile } from "../../kit/Toile";
import { essais } from "./final";
import { useF } from "../../kit/theme";
/** Essai de la matière seule, plein écran : une composition de contrôle, hors de la vidéo. */
const papier: Scene["fond"]["papier"] = [rvb("#f7f5f3"), rvb("#fbeee8"), rvb("#eaf0f8"), rvb("#fae6da"), rvb("#f3f3f7")];
export const essai = (f: number): Scene => {
  if (f >= 100) return essais[Math.floor((f - 100) / 4) % 4];
  const t = f / 30, n = Math.floor(f / 30) % 4;
  const soleil = { force: 1, x: .52, y: .62, t, k: 1.5 };
  if (n === 0) return { cam: { x: 0, y: 0, dist: 2400, lacet: -34, site: 16 }, fond: { papier, lum: .8 }, soleil, feuilles: Array.from({ length: 6 }, (_, i) => ({ m: M.t(-120 + i * 34, -60 + i * 20, -900 + i * 330), l: 1150, h: 720, r: 14, e: 16, art: i, artA: .9, corps: .55, voile: .1, givre: 22, lisere: .9, ombre: { a: .22, d: [26, -46, -60] as [number, number, number], flou: 60 } })) };
  if (n === 1) return { cam: { x: 0, y: 0, dist: 2000, site: 62 }, fond: { papier, lum: .8 }, soleil, feuilles: Array.from({ length: 7 }, (_, i) => ({ m: M.t(0, -330 + i * 110, 0), l: 1100, h: 640, r: 10, e: 5, art: i + 2, artA: 1, corps: .8, givre: 14, lisere: .9, ombre: { a: .3, d: [14, -26, -20] as [number, number, number], flou: 34 } })).map((a, i) => ({ ...a, m: M.x(M.t(0, 0, -300 + i * 105), M.id()) })) };
  if (n === 2) return { cam: { x: 0, y: 0, dist: 2000 }, fond: { papier, lum: 1 }, soleil, feuilles: [{ m: M.t(0, 0, 0), l: 1500, h: 860, r: 22, e: 10, art: 1, artA: 1, corps: .9, givre: 20, lisere: 1, ombre: { a: .35, d: [30, -44, -40], flou: 70 } }] };
  return { cam: { x: 0, y: 0, dist: 2000, lacet: 28, site: 20 }, fond: { papier, ciel: [2, .9, .5], lum: .6 }, soleil, feuilles: Array.from({ length: 31 }, (_, i) => ({ m: M.x(M.t(0, -300 + i * 17, 0), M.rx(-90)), l: 900, h: 620, r: 10, e: 9, art: i % 12, artA: .9, corps: .6, givre: 8, lisere: .7, voile: .1, ombre: { a: .1, d: [6, -10, 0] as [number, number, number], flou: 20 } })) };
};
export const Matiere: React.FC = () => { useF(); return <Toile scene={essai} />; };
