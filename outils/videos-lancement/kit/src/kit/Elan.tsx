import React, { useLayoutEffect, useRef } from "react";
import { AbsoluteFill, Freeze, useCurrentFrame, useVideoConfig } from "remotion";
import { COURBE, useT, va } from "./Passages";

/**
 * L'ÉLAN. Les transitions de Bienvenue (public/formation), Evey, Spark et Commas, mesurées image par image.
 * La règle commune : 1. tout l'écran accélère pendant 0,2 à 0,7 s ; 2. la coupe tombe à la vitesse maximale, dans le flou ;
 * 3. le plan suivant arrive déjà lancé (grossi, incliné ou décalé) et freine longtemps. Rien n'est immobile à la coupe.
 * Tout se règle en images à 30 i/s.
 */

/** Avant la coupe : part de 0, atteint `v` à l'image `c`, de plus en plus vite. `d` : durée. */
export const lance = (f: number, c: number, d: number, v: number, p = 3.2) => (f <= c - d ? 0 : v * Math.pow((Math.min(f, c) - (c - d)) / d, p));
/** Après la coupe : part de `v` et tend vers 0. `tau` : images pour perdre 63 % de l'écart. */
export const freine = (f: number, c: number, v: number, tau = 5.5) => (f <= c ? v : v * Math.exp(-(f - c) / tau));
/** Les mêmes, pour un grossissement (réglés en proportion : l'œil lit des rapports, pas des écarts). */
export const fonce = (f: number, c: number, d: number, z: number, p = 3.2) => Math.exp(lance(f, c, d, Math.log(z), p));
export const recule = (f: number, c: number, z: number, tau = 5.5) => Math.exp(freine(f, c, Math.log(z), tau));

/**
 * FLOU DE CAMÉRA. Superpose n instants très proches, comme un obturateur ouvert : zoom, bascule et glissement sont flous dans leur vrai sens.
 * `vifs` : fenêtres [début, fin, n] où il agit. `coupes` : aucun instant ne traverse une coupe. Le contenu doit être opaque : son fond compris.
 * Moyenne par empilement (opacités 1, 1/2, 1/3…) : contrairement à une addition, elle ne décale pas les couleurs sombres.
 */
export const FlouCamera: React.FC<{ coupes: number[]; vifs: [number, number, number][]; obturateur?: number; perte?: number; children: React.ReactNode }> = ({ coupes, vifs, obturateur = 340, perte = 3, children }) => {
  const i = useCurrentFrame(), { fps } = useVideoConfig(), f = (i * 30) / fps, w = vifs.find(([a, b]) => f >= a && f <= b);
  if (!w) return <AbsoluteFill>{children}</AbsoluteFill>;
  const n = w[2], bas = Math.max(0, ...coupes.filter((c) => c <= f).map((c) => Math.ceil((c * fps) / 30))), L = (obturateur / 360) * Math.min(1, Math.max(0.02, (w[1] - f) / 4)); // l'obturateur se referme sur les quatre dernières images : pas de retour brusque au net
  /* après une coupe, l'obturateur regarde devant lui jusqu'au bout de la fenêtre : sinon la 2e image refait l'instant de la 1re, et ça bloque */
  const debut = i - L < bas || coupes.some((c) => c >= w[0] && c <= f) ? i : i - L;
  /* en arbre, 4 par 4 : l'arrondi à 8 bits perd un demi-niveau par couche, un empilement droit de 16 couches éteindrait les noirs */
  const g = Math.ceil(n / 4), q = Array.from({ length: g }, (_, k) => k);
  return <AbsoluteFill style={{ isolation: "isolate" }}>{q.map((k) => <AbsoluteFill key={k} style={{ opacity: 1 / (k + 1) }}>{[0, 1, 2, 3].map((j) => (
    <AbsoluteFill key={j} style={{ opacity: 1 / (j + 1) }}><Freeze frame={debut + (L * (k * 4 + j)) / (g * 4)}>{children}</Freeze></AbsoluteFill>
  ))}</AbsoluteFill>)}<AbsoluteFill style={{ background: `rgb(${perte},${perte},${perte})`, mixBlendMode: "plus-lighter" }} /></AbsoluteFill>;
};

/** Flou d'appoint, en pixels, au plus fort de la vitesse : il lie les instants superposés. À passer dans `flou`. */
export const lie = (f: number, avant: number, apres: number, max = 7) => (f < avant - 8 && f > apres + 12 ? 0 : f >= apres && f < apres + 12 ? freine(f, apres, max, 3) : lance(f, avant, 8, max, 1.3));

/** Un plan et sa caméra. `ox, oy` : le point qui ne bouge pas quand on grossit. x, y : décalage en pixels. rx, ry, rz : bascule en degrés. */
export type Vue = { z?: number; x?: number; y?: number; rx?: number; ry?: number; rz?: number; ox?: number; oy?: number; flou?: number; o?: number };
export const Cam: React.FC<{ v: Vue; style?: React.CSSProperties; children: React.ReactNode }> = ({ v: { z = 1, x = 0, y = 0, rx = 0, ry = 0, rz = 0, ox = 960, oy = 540, flou = 0, o = 1 }, style, children }) => {
  const trois = Math.abs(rx) + Math.abs(ry) > 0.02;
  return <div style={{ position: "absolute", inset: 0, transformOrigin: `${ox}px ${oy}px`, transform: `${trois ? "perspective(1900px) " : ""}translate(${x}px,${y}px) scale(${z})${trois ? ` rotateX(${rx}deg) rotateY(${ry}deg)` : ""}${rz ? ` rotate(${rz}deg)` : ""}`, filter: flou > 0.3 ? `blur(${flou}px)` : undefined, opacity: o, ...style }}>{children}</div>;
};

/**
 * LES MOTS. Un par un, d'en dessous, flous puis nets, du gris vers leur couleur. Tant que la phrase n'est pas finie, elle glisse vers sa place :
 * le mot qui arrive est toujours près du centre. `vif` : les mots à partir de ce rang prennent `couleurVive`.
 */
export const Mots: React.FC<{ m: string; de: number; taille: number; ecart?: number; couleur?: string; gris?: string; vif?: number; couleurVive?: string; lueur?: string; graisse?: number; glisse?: number; style?: React.CSSProperties }> = ({ m, de, taille, ecart = 3.6, couleur = "#0b0b0c", gris = "#a9a4a0", vif = 99, couleurVive = "#ff4a16", lueur, graisse = 600, glisse = 0.9, style }) => {
  const f = useT(), L = m.split(" "), g = 1 - va(f, de, de + L.length * ecart + 13, COURBE.arrivee);
  return <div style={{ fontFamily: "'Geist', sans-serif", fontWeight: graisse, fontSize: taille, letterSpacing: "-0.05em", lineHeight: 1.08, whiteSpace: "nowrap", transform: `translateX(${g * glisse * taille}px)`, ...style }}>
    {L.map((w, i) => {
      const d = de + i * ecart, a = va(f, d, d + 13), c = va(f, d + 3, d + 12, COURBE.doux), coul = i >= vif ? couleurVive : couleur;
      return <span key={i} style={{ display: "inline-block", opacity: Math.min(1, a * 1.6), transform: `translateY(${(1 - a) * 0.42 * taille}px)`, filter: a < 0.985 ? `blur(${(1 - a) * taille * 0.11}px)` : undefined, color: `color-mix(in srgb, ${coul} ${c * 100}%, ${gris})`, textShadow: i >= vif && lueur ? lueur : undefined, marginRight: i < L.length - 1 ? "0.24em" : 0 }}>{w}</span>;
    })}
  </div>;
};

/** L'ÉCLAT. La carte naît pleine de lumière ; la lumière la traverse de gauche à droite et découvre son contenu (Commas 5,2 s ; Evey 0,2 s ; Spark 6,9 s). */
export const Eclat: React.FC<{ de: number; duree?: number; r?: number }> = ({ de, duree = 17, r = 24 }) => {
  const f = useT(), t = va(f, de, de + duree, COURBE.doux), p = t * 170;
  if (t >= 1) return null;
  const m = `linear-gradient(98deg, transparent ${p - 70}%, #000 ${p}%)`;
  return <div style={{ position: "absolute", inset: 0, borderRadius: r, background: `radial-gradient(90% 190% at ${-30 + p * 0.8}% ${70 - p * 0.3}%, #fff 0%, #ffe3d2 16%, #ff9a62 34%, #ff5a22 58%, #ff3a0c 100%)`, WebkitMaskImage: m, maskImage: m }} />;
};

/** LE DISQUE. S'ouvre depuis un point : il jaillit, puis finit d'ouvrir l'écran. Rend le rayon. */
export const disque = (f: number, de: number, max = 1320) => (f <= de ? 0 : max * va(f, de, de + 13, COURBE.passage));

/** Les anneaux qui tournent autour du logo ou du bouton : un dégradé conique flou, jamais un trait. Dessiné une seule fois, puis seulement tourné. */
const HALOS = new Map<number, HTMLCanvasElement>(), TH = 640;
const dessinHalo = (vide: number): HTMLCanvasElement => {
  const deja = HALOS.get(vide);
  if (deja) return deja;
  const a = document.createElement("canvas"), b = document.createElement("canvas"), m = TH / 2, c = a.getContext("2d")!, d = b.getContext("2d")!;
  a.width = a.height = b.width = b.height = TH;
  const g = c.createConicGradient(-Math.PI / 2, m, m);
  ([[0, "255,86,26,0"], [70, "255,110,48,.95"], [130, "255,170,120,.55"], [185, "255,86,26,0"], [265, "255,86,26,.8"], [320, "255,150,96,.35"], [360, "255,86,26,0"]] as [number, string][]).forEach(([t, k]) => g.addColorStop(t / 360, `rgba(${k})`));
  c.fillStyle = g; c.beginPath(); c.arc(m, m, m, 0, 7); c.fill();
  const r = c.createRadialGradient(m, m, 0, m, m, m * Math.SQRT2);
  r.addColorStop(vide * 0.7, "rgba(0,0,0,0)"); r.addColorStop(vide * 0.7 + 0.12, "#000"); r.addColorStop(0.62, "rgba(0,0,0,0)");
  c.globalCompositeOperation = "destination-in"; c.fillStyle = r; c.fillRect(0, 0, TH, TH);
  d.filter = `blur(${TH * 0.045}px)`; d.drawImage(a, 0, 0);
  HALOS.set(vide, b);
  return b;
};
export const Halo: React.FC<{ x: number; y: number; r: number; force?: number; tour?: number; vide?: number }> = ({ x, y, r, force = 1, tour = 0, vide = 0.42 }) => {
  const ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const c = ref.current?.getContext("2d"); c?.clearRect(0, 0, TH, TH); c?.drawImage(dessinHalo(vide), 0, 0); }, [vide]);
  return <canvas ref={ref} width={TH} height={TH} style={{ position: "absolute", left: x - r * 1.12, top: y - r * 1.12, width: 2.24 * r, height: 2.24 * r, opacity: force, transform: `rotate(${tour}deg)` }} />;
};
