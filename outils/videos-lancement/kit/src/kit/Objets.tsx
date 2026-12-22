import React from "react";
import { Img, staticFile } from "remotion";
import { alpha, C, Cle, E, GEANT, melange, mix, p, SERIF, suivre, useCharte, useF } from "./theme";

/** La tuile du logo : l'acteur des vidéos. Rouge UNI, à peine plus clair en haut, comme dans les références. `eclat` 0→1 : halo coloré. */
export const Tuile: React.FC<{ taille: number; eclat?: number; style?: React.CSSProperties }> = ({ taille, eclat = 0.5, style }) => {
  const r = useCharte().tuile;
  return (
    <div style={{ width: taille, height: taille, borderRadius: taille * 0.225, background: `linear-gradient(180deg,${melange(r, "#ffffff", 0.12)} 0%,${r} 34%,${r} 100%)`, position: "relative", flexShrink: 0, boxShadow: `0 ${taille * 0.09}px ${taille * 0.3}px ${alpha(r, 0.3 * eclat)}, 0 ${taille * 0.02}px ${taille * 0.06}px ${alpha(r, 0.22 * eclat)}`, ...style }}>
      <Img src={staticFile("logo/omega-blanc.png")} style={{ position: "absolute", inset: "17%", width: "66%", height: "66%" }} />
    </div>
  );
};
/** Tuile posée dans son écrin de verre (dernier plan de la référence 2). */
export const Ecrin: React.FC<{ taille: number }> = ({ taille }) => (
  <div style={{ padding: taille * 0.22, borderRadius: taille * 0.4, background: "linear-gradient(180deg,rgba(255,255,255,.42),rgba(255,255,255,.2))", border: "1.5px solid rgba(255,255,255,.55)", backdropFilter: "blur(20px)", boxShadow: "0 30px 70px rgba(10,40,55,.25)" }}><Tuile taille={taille} eclat={0.6} /></div>
);
/** Étiquette rouge : « NOUVEAU » en petites capitales devant un titre, ou « ERX » à côté du nom. `verre` sur fond sombre. */
export const Badge: React.FC<{ taille: number; verre?: boolean; children: React.ReactNode }> = ({ taille, verre, children }) => {
  const c = useCharte();
  return <span style={{ display: "inline-flex", alignItems: "center", height: taille * 1.55, padding: `0 ${taille * 0.52}px`, borderRadius: taille, background: verre ? "rgba(255,255,255,.2)" : `linear-gradient(180deg,${melange(c.badge, "#ffffff", 0.08)},${c.badge})`, color: "#fff", fontFamily: c.titre, fontWeight: 600, fontSize: taille, letterSpacing: "-0.02em", lineHeight: 1, whiteSpace: "nowrap" }}>{children}</span>;
};
/** Logo et nom, sans tuile (écrans du logiciel, signature). */
export const Marque: React.FC<{ taille: number; blanc?: boolean; nom?: boolean }> = ({ taille, blanc, nom = true }) => (
  <div style={{ display: "flex", alignItems: "center", gap: taille * 0.26, fontFamily: useCharte().titre, fontWeight: 600, fontSize: taille * 0.92, letterSpacing: "-0.045em", color: blanc ? "#fff" : C.encre, lineHeight: 1 }}>
    <Img src={staticFile(blanc ? "logo/omega-blanc.png" : "logo/omega-noir.png")} style={{ width: taille, height: taille }} />{nom ? "Omega" : null}
  </div>
);

/** Pilule posée dans une phrase ou seule. verre = translucide sur paysage ; sinon blanche sur papier. `reflet` : image où passe le reflet. */
export const Pilule: React.FC<{ h: number; w?: number; verre?: boolean; reflet?: number; halo?: number; children?: React.ReactNode; style?: React.CSSProperties }> = ({ h, w, verre, reflet, halo = 0, children, style }) => {
  const f = useF(), charte = useCharte();
  const r = reflet === undefined ? -1 : p(f, reflet, 26, E.doux);
  return (
    <div style={{ height: h, width: w, padding: w ? 0 : `0 ${h * 0.36}px`, borderRadius: h / 2, display: "inline-flex", alignItems: "center", justifyContent: "center", gap: h * 0.18, position: "relative", overflow: "hidden", whiteSpace: "nowrap", fontFamily: charte.titre, fontWeight: 600, letterSpacing: "-0.04em", lineHeight: 1, boxSizing: "border-box",
      ...(verre ? { background: "linear-gradient(180deg,rgba(255,255,255,.36),rgba(255,255,255,.2))", border: "1.5px solid rgba(255,255,255,.55)", backdropFilter: "blur(18px) saturate(1.25)", color: "#fff", boxShadow: "0 18px 44px rgba(10,40,55,.22), inset 0 1px 0 rgba(255,255,255,.5)" }
        : { background: "#fff", color: C.encre, boxShadow: `0 ${h * 0.1}px ${h * 0.3}px rgba(30,26,22,.1), 0 1px 3px rgba(30,26,22,.06), 0 ${h * 0.12}px ${h * 0.55}px ${alpha(charte.accent, 0.26 * halo)}` }), ...style }}>
      {children}
      {r > 0 && r < 1 ? <div style={{ position: "absolute", top: "-40%", bottom: "-40%", width: h * 1.1, left: `${mix(-30, 115, r)}%`, transform: "rotate(18deg)", background: "linear-gradient(90deg,transparent,rgba(255,255,255,.75),transparent)", filter: "blur(6px)" }} /> : null}
    </div>
  );
};

/** Un seul objet qui change de forme : la pilule devient carte, la carte devient pilule. C'est LA transition de cette DA. */
export type Forme = { x: number; y: number; w: number; h: number; r: number };
export const Morph: React.FC<{ cles: Cle<Forme>[]; fond?: string; ombre?: number; bord?: number; style?: React.CSSProperties; children?: (g: Forme) => React.ReactNode }> = ({ cles, fond = "#fff", ombre = 1, bord = 0, style, children }) => {
  const f = useF(), g = suivre<Forme>(f, cles), a = suivre<Forme>(f - 1, cles);
  const v = Math.hypot(g.x - a.x, g.y - a.y, (g.w - a.w) / 2, (g.h - a.h) / 2);
  return (
    <div style={{ position: "absolute", left: g.x - g.w / 2 - bord, top: g.y - g.h / 2 - bord, width: g.w, height: g.h, borderRadius: g.r + bord, padding: 0, border: bord ? `${bord}px solid rgba(255,255,255,.5)` : undefined, boxShadow: `0 ${30 * ombre}px ${80 * ombre}px rgba(30,30,20,.16), 0 ${6 * ombre}px ${18 * ombre}px rgba(30,30,20,.08)`, filter: v > 14 ? `blur(${Math.min(7, v * 0.06)}px)` : undefined, ...style }}>
      <div style={{ position: "absolute", inset: 0, borderRadius: g.r, background: fond, overflow: "hidden" }}>{children?.(g)}</div>
    </div>
  );
};

/** Bulle d'explication à droite d'une carte : une idée, un point rouge, un second niveau en gris. */
export const Bulle: React.FC<{ de: number; a?: number; x: number; y: number; titre: React.ReactNode; texte?: React.ReactNode; taille?: number }> = ({ de, a, x, y, titre, texte, taille = 27 }) => {
  const f = useF(), charte = useCharte(), t = p(f, de, 16), s = a === undefined ? 0 : p(f, a, 8, E.sortie);
  return (
    <div style={{ position: "absolute", left: x, top: y, opacity: Math.min(1, t * 1.6) * (1 - s), transform: `translateX(${(1 - t) * 46 + s * 30}px)`, filter: 1 - t + s > 0.02 ? `blur(${(1 - t + s) * 14}px)` : undefined, background: "#fff", borderRadius: 20, padding: "20px 28px 21px 24px", fontFamily: charte.titre, letterSpacing: "-0.03em", boxShadow: "0 22px 54px rgba(20,30,25,.17), 0 2px 6px rgba(20,30,25,.07)", whiteSpace: "nowrap" }}>
      <div style={{ position: "absolute", left: -8, top: 27, width: 22, height: 22, background: "#fff", transform: "rotate(45deg)", borderRadius: 5 }} />
      <div style={{ position: "relative", display: "flex", alignItems: "center", gap: 12, fontSize: taille, fontWeight: 600, color: C.encre }}>
        <span style={{ width: 11, height: 11, borderRadius: 9, background: charte.clic, boxShadow: `0 0 0 ${4 + 3 * Math.sin(f / 5)}px ${alpha(charte.clic, 0.15)}` }} />{titre}
      </div>
      {texte ? <div style={{ position: "relative", marginTop: 7, marginLeft: 23, fontSize: taille * 0.76, fontWeight: 450, color: C.gris }}>{texte}</div> : null}
    </div>
  );
};

/** Curseur : points de passage + images de clic. type "main" pour un bouton. */
export const Curseur: React.FC<{ cles: Cle<{ x: number; y: number }>[]; clics?: number[]; de?: number; a?: number; type?: "fleche" | "main"; taille?: number }> = ({ cles, clics = [], de = cles[0].f, a = 1e9, type = "fleche", taille = 46 }) => {
  const f = useF(), charte = useCharte(), g = suivre(f, cles, E.recul), o = p(f, de, 7) * (1 - p(f, a, 7));
  const appui = clics.reduce((m, c) => Math.max(m, f < c ? p(f, c - 4, 4) : 1 - p(f, c, 8)), 0);
  if (o <= 0) return null;
  return (
    <>
      {clics.map((c) => { const t = p(f, c, 20); return t > 0 && t < 1 ? <div key={c} style={{ position: "absolute", left: g.x, top: g.y, width: 0, height: 0 }}>{[1, 0.62].map((k) => <div key={k} style={{ position: "absolute", left: -90 * k * t - 10, top: -90 * k * t - 10, width: 180 * k * t + 20, height: 180 * k * t + 20, borderRadius: 999, background: alpha(charte.clic, 0.2 * (1 - t * t)), border: `2.5px solid ${alpha(charte.clic, 0.72 * (1 - t * t))}` }} />)}</div> : null; })}
      <svg viewBox="0 0 24 24" style={{ position: "absolute", left: g.x - 4, top: g.y - 3, width: taille, height: taille, opacity: o, transform: `scale(${1 - 0.17 * appui})`, transformOrigin: "15% 12%", filter: "drop-shadow(0 5px 7px rgba(0,0,0,.28))" }}>
        {type === "fleche" ? <path d="M4 2.5 L4 19.2 L8.2 15.4 L11 21.6 L14.2 20.2 L11.4 14.2 L17.2 13.8 Z" fill="#111" stroke="#fff" strokeWidth="1.5" strokeLinejoin="round" />
          : <path d="M8.2 21.4c-1.6-1.9-3.5-4.8-4.5-6.6-.7-1.3.9-2.6 2.1-1.6l1.9 1.7V4.6c0-2.1 3-2.1 3 0v5.3c.2-1.4 2.7-1.4 2.8.2.4-1.2 2.6-1 2.7.6.6-1 2.6-.7 2.6 1v4.1c0 2.300-.8 4-1.700 5.600z" fill="#fff" stroke="#111" strokeWidth="1.3" strokeLinejoin="round" />}
      </svg>
    </>
  );
};

/** Compteur à rouleaux. `valeur(f)` rend la valeur à une image donnée. Flou vertical proportionnel à la vitesse. */
export const Rouleau: React.FC<{ valeur: (f: number) => number; chiffres: number; taille: number; couleur?: string; police?: string; graisse?: number; avant?: string; apres?: string; milliers?: boolean; /** largeur d'un chiffre, en cadratins */ largeur?: number }> = ({ valeur, chiffres, taille, couleur = C.encre, police, graisse = 600, avant = "", apres = "", milliers = true, largeur }) => {
  const f = useF(), titre = useCharte().titre, v = Math.max(0, valeur(f)), av = Math.max(0, valeur(f - 1)), H = taille * 1.12, W = taille * (largeur ?? (police === undefined ? 0.63 : police === SERIF ? 0.47 : 0.57));
  const pos = (x: number, k: number) => { const u = x / 10 ** k, b = Math.floor(u + 1e-9), fr = u - b; return k === 0 ? u : b + Math.max(0, (fr - (1 - 1 / 10 ** Math.min(k, 1))) * 10 ** Math.min(k, 1)); };
  const lead = Math.max(1, String(Math.floor(v)).length), cols: React.ReactNode[] = [];
  for (let k = chiffres - 1; k >= 0; k--) {
    const y = pos(v, k), vit = Math.min(9, Math.abs(y - pos(av, k))), o = k < lead ? 1 : 0;
    cols.push(
      <span key={k} style={{ display: "inline-block", position: "relative", width: o ? W : 0, height: H, overflow: "hidden", verticalAlign: "top", opacity: o, marginRight: milliers && k > 0 && k % 3 === 0 && o ? taille * 0.2 : 0, maskImage: "linear-gradient(180deg,transparent 0,#000 14%,#000 86%,transparent 100%)" }}>
        <span style={{ position: "absolute", left: 0, right: 0, top: 0, transform: `translateY(${-(y % 10) * H}px)`, filter: vit > 0.08 ? `blur(${Math.min(7, vit * 2.2)}px)` : undefined }}>
          {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map((d, i) => <span key={i} style={{ display: "block", height: H, lineHeight: `${H}px`, textAlign: "center" }}>{d}</span>)}
        </span>
      </span>,
    );
  }
  return <span style={{ display: "inline-flex", alignItems: "flex-start", ...(police === SERIF ? GEANT : {}), fontFamily: police ?? titre, fontWeight: graisse, fontSize: taille, color: couleur, letterSpacing: "-0.03em", lineHeight: `${H}px`, whiteSpace: "pre" }}>{avant}{cols}{apres}</span>;
};
