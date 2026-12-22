"use client";

/* ══════════════════════════════════════════════════════════════════════
   /tarifs — la trame de points autour de la feuille (22/12/2026)

   Reprise du `DotField` de 21st.dev : kedhareswer ·
   dot-matrix-feature-accordion. Même dessin : des grappes de points
   posées sur une grille, près des bords, qui se dispersent puis se
   recomposent quand on change de ligne.
   Écarts : la boucle s'arrête dès que les points sont en place (l'original
   dessine en continu : trop lourd pour un petit ordinateur) ; ni ondes, ni
   réaction au curseur ; la grille garde des cases carrées quelle que soit
   la hauteur de la carte ; les points sont à l'encre de la charte.
   ══════════════════════════════════════════════════════════════════════ */
import { useCallback, useEffect, useLayoutEffect, useRef, type RefObject } from "react";

const COLONNES = 41;
const BANDE = 8;
const DUREE = 460;

type Point = { x: number; y: number; a: number };
type Grain = { x0: number; y0: number; a0: number; x1: number; y1: number; a1: number; jx: number; jy: number; x: number; y: number; a: number };

function hasard(graine: number) {
  let t = graine >>> 0;
  return () => {
    t = (t + 0x6d2b79f5) >>> 0;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r = (r + Math.imul(r ^ (r >>> 7), 61 | r)) ^ r;
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

function motif(graine: number, rangs: number): Point[] {
  const h = hasard(graine * 9973 + 17);
  const pris = new Set<string>();
  const points: Point[] = [];
  const grappes = 10 + Math.floor(h() * 3);
  for (let g = 0; g < grappes; g++) {
    const t = (g + h() * 0.7) / grappes;
    const cote = Math.floor(t * 4);
    const part = (t * 4) % 1;
    const enX = 2 + Math.floor(part * (COLONNES - 4));
    const enY = 2 + Math.floor(part * (rangs - 4));
    const bord = 1 + Math.floor(h() * 3);
    let cx = bord;
    let cy = rangs - 1 - enY;
    if (cote === 0) [cx, cy] = [enX, bord];
    else if (cote === 1) [cx, cy] = [COLONNES - 1 - bord, enY];
    else if (cote === 2) [cx, cy] = [COLONNES - 1 - enX, rangs - 1 - bord];
    const rx = 1.6 + h() * 2.6;
    const ry = 1.6 + h() * 2.6;
    for (let y = Math.floor(cy - ry); y <= Math.ceil(cy + ry); y++) {
      for (let x = Math.floor(cx - rx); x <= Math.ceil(cx + rx); x++) {
        if (x < 1 || y < 1 || x > COLONNES - 2 || y > rangs - 2) continue;
        if (Math.min(x, y, COLONNES - 1 - x, rangs - 1 - y) > BANDE) continue;
        const d = Math.hypot((x - cx) / rx, (y - cy) / ry);
        if (d > 1.05 || h() > 0.92 - d * 0.55) continue;
        const cle = `${x},${y}`;
        if (pris.has(cle)) continue;
        pris.add(cle);
        points.push({ x, y, a: h() < 0.3 ? 0.5 : 1 });
      }
    }
  }
  return points;
}

/** Les points en place rejoignent le motif suivant en tournant autour de la carte. */
function relier(avant: Grain[], apres: Point[], graine: number, rangs: number): Grain[] {
  const h = hasard(graine + 404);
  const angle = (p: { x: number; y: number }) => Math.atan2(p.y - (rangs - 1) / 2, p.x - (COLONNES - 1) / 2);
  const de = avant.filter((p) => p.a > 0.02).sort((a, b) => angle(a) - angle(b));
  const vers = [...apres].sort((a, b) => angle(a) - angle(b));
  const n = Math.max(de.length, vers.length);
  const dejaDe = new Set<number>();
  const dejaVers = new Set<number>();
  return Array.from({ length: n }, (_, k) => {
    const i = de.length ? Math.floor((k * de.length) / n) : -1;
    const j = Math.floor((k * vers.length) / n);
    const f = i >= 0 ? de[i] : null;
    const t = vers[j];
    const sens = h() * Math.PI * 2;
    const ecart = 0.4 + h() * 1.2;
    const a0 = f && !dejaDe.has(i) ? f.a : 0;
    const a1 = dejaVers.has(j) ? 0 : t.a;
    dejaDe.add(i);
    dejaVers.add(j);
    const x0 = f ? f.x : t.x;
    const y0 = f ? f.y : t.y;
    return { x0, y0, a0, x1: t.x, y1: t.y, a1, jx: Math.cos(sens) * ecart, jy: Math.sin(sens) * ecart, x: x0, y: y0, a: a0 };
  });
}

const adouci = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

export default function TramePoints({ index, reduit, autour }: { index: number; reduit: boolean; autour: RefObject<HTMLElement | null> }) {
  const toile = useRef<HTMLCanvasElement>(null);
  const grains = useRef<Grain[]>([]);
  const image = useRef(0);
  const montre = useRef<{ index: number; rangs: number } | null>(null);
  const taille = useRef({ w: 0, h: 0, dpr: 1 });

  const dessiner = useCallback(() => {
    const cv = toile.current;
    const ctx = cv?.getContext("2d");
    if (!cv || !ctx) return;
    const { w, dpr } = taille.current;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, cv.width, cv.height);
    if (w < 1) return;
    const pas = (w / COLONNES) * dpr;
    const rayon = pas * 0.24;
    const el = autour.current;
    const libre = pas * 1.4;
    ctx.fillStyle = "#121212";
    for (const p of grains.current) {
      if (p.a <= 0.01) continue;
      const x = (p.x + 0.5) * pas;
      const y = (p.y + 0.5) * pas;
      let a = p.a;
      if (el) {
        const dx = Math.max(el.offsetLeft * dpr - x, 0, x - (el.offsetLeft + el.offsetWidth) * dpr);
        const dy = Math.max(el.offsetTop * dpr - y, 0, y - (el.offsetTop + el.offsetHeight) * dpr);
        const d = Math.hypot(dx, dy) - libre;
        if (d <= 0) continue;
        if (d < pas) a *= d / pas;
      }
      ctx.globalAlpha = a * 0.32;
      ctx.beginPath();
      ctx.arc(x, y, rayon, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }, [autour]);

  const poser = useCallback(
    (i: number, rangs: number) => {
      cancelAnimationFrame(image.current);
      const avant = montre.current;
      montre.current = { index: i, rangs };
      const suite = motif(i + 3, rangs);
      if (reduit || !avant || avant.rangs !== rangs) {
        grains.current = suite.map((p) => ({ x0: p.x, y0: p.y, a0: p.a, x1: p.x, y1: p.y, a1: p.a, jx: 0, jy: 0, x: p.x, y: p.y, a: p.a }));
        dessiner();
        return;
      }
      grains.current = relier(grains.current, suite, i + 3, rangs);
      const depart = performance.now();
      const pas = (now: number) => {
        const t = Math.min(1, Math.max(0, (now - depart) / DUREE));
        const e = adouci(t);
        const bosse = Math.sin(Math.PI * t);
        for (const p of grains.current) {
          p.x = p.x0 + (p.x1 - p.x0) * e + p.jx * bosse;
          p.y = p.y0 + (p.y1 - p.y0) * e + p.jy * bosse;
          p.a = p.a0 + (p.a1 - p.a0) * e;
        }
        dessiner();
        if (t < 1) image.current = requestAnimationFrame(pas);
        else grains.current = grains.current.filter((p) => p.a > 0.01);
      };
      image.current = requestAnimationFrame(pas);
    },
    [dessiner, reduit],
  );

  const courant = useRef(index);
  useLayoutEffect(() => {
    const cv = toile.current;
    if (!cv) return;
    const ajuster = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = cv.offsetWidth;
      const h = cv.offsetHeight;
      taille.current = { w, h, dpr };
      cv.width = Math.max(1, Math.round(w * dpr));
      cv.height = Math.max(1, Math.round(h * dpr));
      if (w < 1) return;
      const rangs = Math.max(12, Math.floor((h / w) * COLONNES));
      if (montre.current?.rangs !== rangs) poser(courant.current, rangs);
      else dessiner();
    };
    ajuster();
    const ro = new ResizeObserver(ajuster);
    ro.observe(cv);
    return () => ro.disconnect();
  }, [dessiner, poser]);

  useEffect(() => {
    courant.current = index;
    const m = montre.current;
    if (m && m.index !== index) poser(index, m.rangs);
  }, [index, poser]);

  useEffect(() => () => cancelAnimationFrame(image.current), []);

  return <canvas ref={toile} aria-hidden="true" className="pointer-events-none absolute inset-0 block h-full w-full" />;
}
