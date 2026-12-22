import { CalendarCheck } from "lucide-react";
import React from "react";
import { AbsoluteFill } from "remotion";
import { Mots } from "../../kit/Mots";
import { Tuile } from "../../kit/Objets";
import { alpha, C, E, INTER, mix } from "../../kit/theme";
import { camera } from "./fil";
import { Flou, im, q, useT } from "./outils";
import { Voyage } from "./Voyage";

/** LE RECUL ET LA FIN : la fenêtre entière, puis de trois quarts, puis repliée dans le bouton rouge. */
export const TOURNE: [number, number] = [31.35, 32.3], REPLI: [number, number] = [33.55, 34.2];
/** La fenêtre est redressée : à partir d'ici c'est le bouton en devenir qui la contient. */
export const DEDANS = REPLI[0] + 0.2;
const BTN = { x: 118 + 372, y: 606, w: 744, h: 122 }, FW = 1744, FH = 822, derive = (t: number) => 1 + 0.006 * (t - 30.9);
/** Transformation de la fenêtre à l'écran (posée au centre par la caméra). */
export const fenetreA = (t: number) => { const a = q(t, TOURNE[0], TOURNE[1], E.recul), b = q(t, REPLI[0], REPLI[1], E.milieu); return { x: mix(500 * a, BTN.x - 960, b), y: mix(16 * a, BTN.y - 540, b), ry: -17 * a * (1 - q(t, REPLI[0] - 0.1, REPLI[0] + 0.2, E.doux)), s: mix(1 - 0.07 * a, BTN.w / FW, b), b }; };
export const styleFenetre = (t: number): React.CSSProperties => { if (t < TOURNE[0]) return {}; const g = fenetreA(t); return { transform: `perspective(2600px) translate(${g.x}px,${g.y}px) rotateY(${g.ry}deg) scale(${g.s})` }; };

export const PHRASES: { de: number; a: number; x: number; y: number; taille: number; texte: string; centre?: boolean }[] = [
  { de: 18.95, a: 20.24, x: 92, y: 226, taille: 96, texte: "Le stock\nest réservé." },
  { de: 21.24, a: 22.74, x: 1306, y: 366, taille: 90, texte: "La commande\npart chez le\nfournisseur." },
  { de: 23.4, a: 24.85, x: 92, y: 420, taille: 96, texte: "La facture\nest prête." },
  { de: 25.45, a: 26.62, x: 1344, y: 168, taille: 90, texte: "La banque\nla reconnaît." },
  { de: 27.55, a: 29.5, x: 92, y: 868, taille: 112, texte: "La comptabilité s’écrit." },
  { de: 32.0, a: 33.5, x: 104, y: 400, taille: 104, texte: "Une saisie.\nEt tout suit." },
];
export const Phrases: React.FC = () => { const t = useT(); return <>{PHRASES.map((p) => (t < p.de - 0.1 || t > p.a + 0.5 ? null : <div key={p.texte} style={{ position: "absolute", left: p.x, top: p.y, transform: p.centre ? "translateX(-50%)" : undefined }}><Mots morceaux={[p.texte]} de={im(p.de)} a={im(p.a)} sortie="flou" mode="mot" cadence={3} taille={p.taille} aligne={p.centre ? "center" : "left"} interligne={1.09} /></div>))}</>; };

export const Fin: React.FC = () => {
  const t = useT(); if (t < REPLI[0]) return null;
  // La fenêtre se referme comme un store sur la ligne où le trait s'arrête : son contenu reste là jusqu'à ce que le rouge, parti de la coche, le recouvre avec le texte du bouton.
  const g = fenetreA(t), d = derive(t), w = FW * g.s * mix(d, 1, g.b), k = w / (FW * d), h = mix(FH * d * k, BTN.h, q(t, REPLI[0] + 0.16, REPLI[1] + 0.03, E.milieu)), plein = q(t, REPLI[1] - 0.2, REPLI[1] + 0.12, E.milieu), px = 0.1635 * w, py = h - 0.132 * FH * d * k, o = camera(t).s * k, a0 = fenetreA(t - 1 / 120), a1 = fenetreA(t + 1 / 120);
  const net = Math.min(1, Math.max(0, (t - DEDANS) / 0.08)); const logo = q(t, 34.35, 34.8), url = q(t, 34.6, 35.05);
  return (<AbsoluteFill style={{ fontFamily: INTER }}>
    <div style={{ position: "absolute", left: 118, top: 92, display: "flex", alignItems: "center", gap: 18, fontSize: 50, fontWeight: 600, letterSpacing: "-0.045em", color: C.encre, opacity: logo, transform: `translateY(${(1 - logo) * 14}px)`, filter: logo < 0.97 ? `blur(${(1 - logo) * 8}px)` : undefined }}><Tuile taille={62} eclat={0.4} />Omega</div>
    <div style={{ position: "absolute", left: 112, top: 204 }}><Mots morceaux={["Toute votre entreprise.\nAu même endroit."]} de={im(34.05)} mode="mot" cadence={3.4} taille={136} aligne="left" interligne={1.07} chasse={-0.052} /></div>
    {t >= DEDANS ? <Flou sx={net * Math.min(7, Math.abs(a1.x - a0.x) * 0.12)} sy={net * Math.min(4, Math.abs(a1.y - a0.y) * 0.12)} style={{ position: "absolute", inset: 0 }}><div style={{ position: "absolute", left: 960 + g.x - w / 2, top: 540 + g.y - h / 2, width: w, height: h, borderRadius: mix(60 * o, 38, g.b), background: "#f3f4f6", boxShadow: `0 0 0 1px rgba(28,36,48,.05), 0 ${mix(140 * o, 30, g.b)}px ${mix(220 * o, 46, g.b)}px ${mix(-60 * o, -16, g.b)}px ${alpha("#1c2c30", 0.42 * (1 - plein))}, 0 30px 46px -16px ${alpha("#8c0b24", 0.55 * plein)}`, overflow: "hidden" }}>
      {plein < 1 ? <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080, transformOrigin: "0 0", transform: `translate(${-(960 - (FW * d) / 2) * k}px,${h - (540 + (FH * d) / 2) * k}px) scale(${k})` }}><Voyage /></div> : null}
      <div style={{ position: "absolute", inset: 0, clipPath: plein < 1 ? `circle(${(w + 20) * plein}px at ${px}px ${py}px)` : undefined, background: "linear-gradient(180deg,#e8304b,#dc1230)", boxShadow: "inset 0 2px 0 rgba(255,255,255,.34)", borderRadius: 38, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", gap: 18, fontSize: 46, fontWeight: 600, letterSpacing: "-0.04em", whiteSpace: "nowrap" }}><CalendarCheck size={48} strokeWidth={2.2} />Réserver un appel<span style={{ marginLeft: 16, background: "#fff", borderRadius: 40, height: 66, padding: "0 26px", display: "flex", alignItems: "center", fontSize: 36, color: "#c40f2b" }}>Offert</span></div>
    </div></Flou> : null}
    <div style={{ position: "absolute", right: 118, top: 92, height: 62, display: "flex", alignItems: "center", fontSize: 46, fontWeight: 600, letterSpacing: "-0.04em", color: C.encre, opacity: url, transform: `translateY(${(1 - url) * 14}px)`, filter: url < 0.97 ? `blur(${(1 - url) * 8}px)` : undefined }}>omegaai.fr</div>
  </AbsoluteFill>);
};
