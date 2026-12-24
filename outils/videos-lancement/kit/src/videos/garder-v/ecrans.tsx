import React from "react";
import { Img, staticFile } from "remotion";
import { Ombre } from "../../kit/ombre";
import { B } from "./base";

/** LES VRAIS ÉCRANS D'OMEGA, en version téléphone : la page d'accueil ouverte dans 550 points de large (outils/ecrans.cjs, garderV et groupeV). Cinq points par pixel. */
const src = (n: string) => staticFile(`ecrans/garder-v/${n}.webp`);
/** Le bas d'une fenêtre qu'on ne voit pas en entier. */
export const Vue: React.FC<{ nom: string; o?: number; style?: React.CSSProperties }> = ({ nom, o = 1, style }) => { const b = B(nom); return o <= 0 ? null : <Img src={src(nom)} style={{ position: "absolute", left: 0, top: 0, width: b.l, height: b.h, opacity: o, clipPath: "inset(.7px round 11px)", ...style }} />; };
/** Un morceau d'un autre état de la même fenêtre, à sa place exacte. */
export const Zone: React.FC<{ nom: string; z: [number, number, number, number]; o?: number; dy?: number }> = ({ nom, z: [x, y, l, h], o = 1, dy = 0 }) => { const b = B(nom); return <Vue nom={nom} o={o} style={{ clipPath: `inset(${y}px ${b.l - x - l}px ${b.h - y - h}px ${x}px)`, transform: dy ? `translateY(${dy}px)` : undefined }} />; };
/** La fenêtre posée sur la scène ; `h` : sa hauteur, si ce n'est pas celle de l'image. */
export const Fenetre: React.FC<{ nom: string; x: number; y: number; s: number; h?: number; etats?: [string, number][]; children?: React.ReactNode }> = ({ nom, x, y, s, h, etats = [], children }) => { const b = B(nom), H = h ?? b.h; return (
  <div style={{ position: "absolute", left: 0, top: 0, width: b.l, height: H, borderRadius: 11, background: "#fff", transformOrigin: "0 0", transform: `translate(${x}px,${y}px) scale(${s})`, boxShadow: "0 0 0 1px rgba(20,18,16,.09), 0 2px 5px rgba(40,34,28,.05)" }}>
    <Ombre l={b.l} h={H} dy={24} flou={48} retrait={22} c="48,38,28" o={0.28} /><Vue nom={nom} />{etats.map(([n, o]) => <Vue key={n} nom={n} o={o} />)}{children}
  </div>); };
/** Le bandeau de l'accord, photographié à neuf points par pixel, pour rester net de tout près. */
export const Gros: React.FC<{ nom: string; o?: number }> = ({ nom, o = 1 }) => { const b = B("bloc"); return o <= 0 ? null : <Img src={src(nom)} style={{ position: "absolute", left: 0, top: 0, width: b.l, height: b.h, opacity: o }} />; };
