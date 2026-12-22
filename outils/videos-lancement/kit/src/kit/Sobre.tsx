import { ChevronUp, ListTodo } from "lucide-react";
import React from "react";
import { E, INTER, melange, mix, p, useCharte, useF } from "./theme";

/**
 * LE DESSIN SOBRE. Relevé sur des composants 21st.dev (28423, 29394, 29951, 47459, 51755) et sur la roue envoyée par Teo le 22/12.
 * Un noir, deux gris, un filet, une seule couleur. Icônes au trait, jamais de tuile en dégradé, jamais d'ombre colorée,
 * jamais de petit graphique décoratif, jamais de case grise dans une carte. Une ligne : un signe, un nom, une valeur.
 */
export const S = { encre: "#0a0a0a", gris: "#737373", clair: "#a3a3a3", filet: "#e5e5e5", champ: "#f5f5f5", plein: "#f0f0f0", noir: "#171717" };
export const texte: React.CSSProperties = { fontFamily: INTER, letterSpacing: "-0.02em", color: S.encre };

/** Fond blanc, filet fin, rien d'autre. `pose` : une ombre courte, seulement sur un paysage. */
export const Carte: React.FC<{ w: number; r?: number; pose?: boolean; style?: React.CSSProperties; children: React.ReactNode }> = ({ w, r = 44, pose, style, children }) => (
  <div style={{ ...texte, width: w, boxSizing: "border-box", background: "#fff", borderRadius: r, border: pose ? "none" : `2px solid ${S.filet}`, boxShadow: pose ? "0 2px 6px rgba(10,20,30,.08), 0 30px 60px -24px rgba(10,20,30,.28)" : undefined, ...style }}>{children}</div>
);

/** Le signe d'une tâche : pointillé, puis anneau qui avance, puis coche. `debut` et `fin` en images (base 30). */
export const Signe: React.FC<{ taille: number; debut: number; fin: number; avancement?: number }> = ({ taille, debut, fin, avancement = 0.68 }) => {
  const f = useF(), a = useCharte().accent, cours = f >= debut && f < fin, fait = f >= fin;
  const t = p(f, fin, 8), n = 2 * Math.PI * 9;
  return (
    <svg width={taille} height={taille} viewBox="0 0 24 24" fill="none" strokeLinecap="round" strokeLinejoin="round" style={{ flex: "none", overflow: "visible" }}>
      <circle cx="12" cy="12" r="9" stroke={fait ? S.gris : cours ? S.filet : S.clair} strokeWidth="1.5" strokeDasharray={!fait && !cours ? "2 3" : undefined} />
      {cours ? <circle cx="12" cy="12" r="9" stroke={a} strokeWidth="2" strokeDasharray={`${n * avancement * p(f, debut, 20)} ${n}`} transform="rotate(-90 12 12)" /> : null}
      {fait ? <path d="M7.5 12.25 10.5 15.25 16.75 8.75" stroke={S.gris} strokeWidth="2" pathLength={1} strokeDasharray={`${t} 1`} /> : null}
    </svg>
  );
};

export type TacheSobre = { nom: string; valeur?: string; debut: number; fin: number; avancement?: number };
/** La liste de tâches (28423). Une ligne finie se barre et passe en gris, la ligne en cours est la seule en noir. */
export const Liste: React.FC<{ w: number; titre: string; taches: TacheSobre[]; k?: number }> = ({ w, titre, taches, k = 2.9 }) => {
  const f = useF(), faits = taches.filter((t) => f >= t.fin).length;
  return (
    <Carte w={w} r={16 * k} style={{ padding: `0 0 ${9 * k}px` }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10 * k, height: 48 * k, padding: `0 ${15 * k}px`, fontSize: 14 * k, fontWeight: 600 }}>
        <span style={{ width: 20 * k, display: "grid", placeItems: "center" }}><ListTodo size={16 * k} color={S.gris} strokeWidth={2} /></span><span style={{ flex: 1 }}>{titre}</span>
        <span style={{ color: S.gris, fontWeight: 500, fontSize: 13 * k }}>{faits}/{taches.length}</span><ChevronUp size={14 * k} color={S.clair} />
      </div>
      {taches.map((t) => {
        const fait = f >= t.fin, cours = f >= t.debut && !fait, b = p(f, t.fin + 1.5, 9);
        return (
          <div key={t.nom} style={{ display: "flex", alignItems: "center", gap: 10 * k, height: 37 * k, padding: `0 ${15 * k}px`, fontSize: 14 * k }}>
            <Signe taille={20 * k} debut={t.debut} fin={t.fin} avancement={t.avancement} />
            <span style={{ flex: 1, color: cours ? S.encre : S.clair, fontWeight: 500 }}><span style={{ position: "relative", whiteSpace: "nowrap" }}>{t.nom}{b > 0 ? <span style={{ position: "absolute", left: 0, top: "54%", height: 1 * k, width: `${b * 100}%`, background: S.clair }} /> : null}</span></span>
            <span style={{ color: cours ? S.gris : S.clair, opacity: fait || cours ? 1 : 0 }}>{t.valeur}</span>
          </div>
        );
      })}
    </Carte>
  );
};

/** Une ligne d'activité (29394) : icône au trait dans un carré clair, nom, précision, valeur à droite, filet dessous. */
export const Ligne: React.FC<{ icone: React.ReactNode; nom: React.ReactNode; sous?: React.ReactNode; droite?: React.ReactNode; filet?: boolean; h?: number }> = ({ icone, nom, sous, droite, filet, h = 138 }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 30, height: h, borderTop: filet ? `2px solid ${S.filet}` : undefined, boxSizing: "border-box" }}>
    <span style={{ width: 82, height: 82, borderRadius: 16, background: S.champ, border: `2px solid ${S.filet}`, boxSizing: "border-box", display: "grid", placeItems: "center", flex: "none" }}>{icone}</span>
    <div style={{ flex: 1 }}><div style={{ fontSize: 38, fontWeight: 500 }}>{nom}</div>{sous ? <div style={{ fontSize: 34, color: S.gris, marginTop: 6 }}>{sous}</div> : null}</div>
    <span style={{ fontSize: 32, color: S.gris }}>{droite}</span>
  </div>
);

/** Des initiales, grises. */
export const Rond: React.FC<{ nom: string; taille: number }> = ({ nom, taille }) => (
  <span style={{ width: taille, height: taille, borderRadius: taille, background: S.plein, color: S.gris, display: "grid", placeItems: "center", fontFamily: INTER, fontSize: taille * 0.36, fontWeight: 600, letterSpacing: "-0.01em", flex: "none" }}>{nom.split(" ").map((m) => m[0]).join("").slice(0, 2)}</span>
);

/** Un champ (29951) ; actif, il prend l'anneau gris de 51755 et un trait de saisie. */
export const Champ: React.FC<{ libelle: string; valeur: string; actif?: boolean }> = ({ libelle, valeur, actif }) => (
  <div style={{ flex: 1 }}><div style={{ fontSize: 32, fontWeight: 500, marginBottom: 18 }}>{libelle}</div>
    <div style={{ height: 100, borderRadius: 22, boxSizing: "border-box", padding: "0 30px", display: "flex", alignItems: "center", fontSize: 38, background: actif ? "#fff" : S.champ, color: actif ? S.encre : S.gris, border: `2px solid ${actif ? S.clair : S.champ}`, boxShadow: actif ? "0 0 0 7px rgba(163,163,163,.32)" : undefined }}>{valeur}{actif ? <span style={{ width: 3, height: 46, background: S.encre, marginLeft: 4 }} /> : null}</div></div>
);
export const BoutonNoir: React.FC<{ h?: number; r?: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ h = 100, r = 24, children, style }) => (
  <div style={{ ...texte, height: h, borderRadius: r, background: S.noir, color: "#fafafa", display: "flex", alignItems: "center", justifyContent: "center", gap: 18, fontSize: h * 0.36, fontWeight: 600, padding: "0 44px", whiteSpace: "nowrap", ...style }}>{children}</div>
);
/** La barre de la capture de Teo : un texte gris à gauche, un bouton noir à droite, un filet autour. */
export const Barre: React.FC<{ w: number; h?: number; gauche: React.ReactNode; bouton: React.ReactNode }> = ({ w, h = 130, gauche, bouton }) => (
  <div style={{ ...texte, width: w, height: h, boxSizing: "border-box", borderRadius: h * 0.24, border: `2px solid ${S.filet}`, background: "#fff", display: "flex", alignItems: "center", justifyContent: "space-between", padding: `0 ${h * 0.14}px 0 ${h * 0.36}px`, fontSize: h * 0.31, color: S.gris }}>{gauche}<BoutonNoir h={h * 0.72} r={h * 0.17} style={{ fontSize: h * 0.28, padding: `0 ${h * 0.3}px` }}>{bouton}</BoutonNoir></div>
);

/** Une part d'anneau : bords parallèles à `g` d'écart, quatre coins ronds de rayon `c`. Centrée sur l'angle 0 (en haut). */
function part(R: number, r: number, ouverture: number, g: number, c: number) {
  const d = ouverture / 2, h = g / 2 + c;
  const pt = (rayon: number, angle: number) => `${(rayon * Math.sin(angle)).toFixed(2)} ${(-rayon * Math.cos(angle)).toFixed(2)}`;
  const bord = (le: number, s: number) => { const n = Math.atan2(g / 2, le); return pt(Math.hypot(le, g / 2), s * (d - n)); };
  const ext = d - Math.asin(h / (R - c)), int = d - Math.asin(h / (r + c)), le = Math.sqrt((R - c) ** 2 - h * h), li = Math.sqrt((r + c) ** 2 - h * h);
  return `M${pt(R, -ext)}A${R} ${R} 0 0 1 ${pt(R, ext)}A${c} ${c} 0 0 1 ${bord(le, 1)}L${bord(li, 1)}A${c} ${c} 0 0 1 ${pt(r, int)}A${r} ${r} 0 0 0 ${pt(r, -int)}A${c} ${c} 0 0 1 ${bord(li, -1)}L${bord(le, -1)}A${c} ${c} 0 0 1 ${pt(R, -ext)}Z`;
}
export type Secteur = { icone: (couleur: string, taille: number) => React.ReactNode; nom: string; sous: string };
/** La roue. `choix` est continu : 2,5 = à mi-chemin entre la troisième et la quatrième part. La part choisie passe toujours en haut, sous les traits colorés. */
export const Roue: React.FC<{ R: number; secteurs: Secteur[]; choix: number }> = ({ R, secteurs, choix }) => {
  const a = useCharte().accent, n = secteurs.length, pas = (2 * Math.PI) / n, k = R / 435, T = R * 1.14, ici = secteurs[((Math.round(choix) % n) + n) % n];
  const loin = Math.abs(choix - Math.round(choix)), net = 1 - E.doux(Math.min(1, loin * 2.4));
  const ordre = secteurs.map((s, i) => { let e = (i - choix) % n; if (e > n / 2) e -= n; if (e < -n / 2) e += n; return { s, e, v: Math.max(0, 1 - Math.abs(e) * 1.6) }; }).sort((x, y) => x.v - y.v);
  return (
    <div style={{ position: "relative", width: 2 * T, height: 2 * T }}>
      <svg width={2 * T} height={2 * T} viewBox={`${-T} ${-T} ${2 * T} ${2 * T}`}>
        {Array.from({ length: 90 }, (_, i) => { const g = i * 4, e = Math.min(g, 360 - g), v = e === 0 ? 1 : e === 4 ? 0.5 : e === 8 ? 0.15 : 0; return <line key={i} x1={0} x2={0} y1={-468 * k} y2={-491 * k} transform={`rotate(${g})`} stroke={melange("#d1d1d1", a, v)} strokeWidth={4 * k} strokeLinecap="round" />; })}
        {ordre.map(({ s, e, v }) => <path key={s.nom} d={part(R, 264 * k, pas, 15 * k, 28 * k)} transform={`rotate(${(e * 360) / n})`} fill={melange("#f0f0f0", melangeHex(a, 0.1), v)} stroke={melange("#d4d4d4", a, v)} strokeWidth={mix(2, 2.6, v) * k} />)}
      </svg>
      {ordre.map(({ s, e, v }) => { const t = e * pas, m = 352 * k; return <div key={s.nom} style={{ position: "absolute", left: T + m * Math.sin(t), top: T - m * Math.cos(t), transform: "translate(-50%,-50%)", display: "grid" }}>{s.icone(melange("#404040", a, v), 84 * k)}</div>; })}
      <div style={{ ...texte, position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", opacity: net, filter: net < 1 ? `blur(${(1 - net) * 10}px)` : undefined }}>
        <div style={{ fontSize: 88 * k, fontWeight: 600, letterSpacing: "-0.045em", lineHeight: 1.1 }}>{ici.nom}</div><div style={{ fontSize: 34 * k, color: S.gris, marginTop: 14 * k }}>{ici.sous}</div>
      </div>
    </div>
  );
};
/** L'accent posé à `t` sur du blanc, en hexadécimal (melange ne sait pas relire du rgb). */
const melangeHex = (h: string, t: number) => "#" + [1, 3, 5].map((i) => Math.round(255 + (parseInt(h.slice(i, i + 2), 16) - 255) * t).toString(16).padStart(2, "0")).join("");

/** L'appel en cours (47459) : une ligne pleine en tête, deux lignes, deux boutons ronds. */
export const AppelEnCours: React.FC<{ w: number; titre: string; sous: string; duree: string; icone: React.ReactNode; lignes: { icone: React.ReactNode; nom: string; valeur: string }[]; boutons: React.ReactNode }> = ({ w, titre, sous, duree, icone, lignes, boutons }) => (
  <Carte w={w} r={76} pose style={{ padding: 20 }}>
    <div style={{ height: 116, borderRadius: 58, background: S.plein, display: "flex", alignItems: "center", gap: 28, padding: "0 44px", fontSize: 40 }}>{icone}<span style={{ fontWeight: 600 }}>{titre}</span><span style={{ color: S.gris, flex: 1 }}>{sous}</span><span style={{ color: S.gris }}>{duree}</span></div>
    <div style={{ padding: "14px 0" }}>{lignes.map((l) => <div key={l.nom} style={{ height: 96, display: "flex", alignItems: "center", gap: 28, padding: "0 44px", fontSize: 38 }}>{l.icone}<span style={{ flex: 1, fontWeight: 500 }}>{l.nom}</span><span style={{ color: S.gris }}>{l.valeur}</span></div>)}</div>
    <div style={{ display: "flex", gap: 20 }}>{boutons}</div>
  </Carte>
);
export const BoutonRond: React.FC<{ icone: React.ReactNode; accent?: boolean; children: React.ReactNode }> = ({ icone, accent, children }) => {
  const a = useCharte().accent;
  return <div style={{ height: 108, borderRadius: 54, background: accent ? melangeHex(a, 0.12) : S.plein, color: accent ? a : S.encre, display: "flex", alignItems: "center", gap: 24, padding: "0 48px 0 42px", fontSize: 38, fontWeight: 600 }}>{icone}{children}</div>;
};

/** Le logiciel entier : un menu, une page. Le menu en gris, la page ouverte en noir. */
export const Ecran: React.FC<{ w: number; h: number; menu: { icone: React.ReactNode; nom: string }[]; ici: number; marque: React.ReactNode; titre: string; droite?: React.ReactNode; children: React.ReactNode }> = ({ w, h, menu, ici, marque, titre, droite, children }) => (
  <Carte w={w} r={36} style={{ height: h, display: "flex", overflow: "hidden", borderBottom: "none", borderRadius: "36px 36px 0 0" }}>
    <div style={{ width: 366, boxSizing: "border-box", padding: "36px 22px", background: "#fafafa", borderRight: `2px solid ${S.filet}` }}>
      <div style={{ padding: "0 20px 30px", fontSize: 38, fontWeight: 600, letterSpacing: "-0.035em", display: "flex", alignItems: "center", gap: 16 }}>{marque}</div>
      {menu.map((m, i) => <div key={m.nom} style={{ display: "flex", alignItems: "center", gap: 20, height: 74, borderRadius: 18, padding: "0 20px", fontSize: 32, fontWeight: 500, color: i === ici ? S.encre : S.gris, background: i === ici ? "#ededed" : undefined }}>{m.icone}{m.nom}</div>)}
    </div>
    <div style={{ flex: 1, padding: "42px 52px" }}><div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", fontSize: 48, fontWeight: 600, letterSpacing: "-0.035em", marginBottom: 20 }}>{titre}<span style={{ fontSize: 32, fontWeight: 400, letterSpacing: "-0.02em", color: S.gris }}>{droite}</span></div>{children}</div>
  </Carte>
);
/** Une tâche d'agent (53727) : chaque ligne dans son filet, le nom, une étiquette grise, l'état à droite. */
export const Agent: React.FC<{ nom: string; ou: string; etat: string; debut: number; fin: number; avancement?: number }> = ({ nom, ou, etat, debut, fin, avancement }) => {
  const f = useF(), attend = f < debut;
  return <div style={{ ...texte, height: 128, boxSizing: "border-box", borderRadius: 32, border: `2px solid ${S.filet}`, background: "#fff", display: "flex", alignItems: "center", gap: 28, padding: "0 40px", fontSize: 40 }}><Signe taille={54} debut={debut} fin={fin} avancement={avancement} /><span style={{ fontWeight: 600, color: attend ? S.clair : S.encre }}>{nom}</span><span style={{ fontSize: 30, color: S.gris, background: S.champ, borderRadius: 12, padding: "8px 16px" }}>{ou}</span><span style={{ marginLeft: "auto", fontSize: 36, color: attend ? S.clair : S.gris }}>{etat}</span></div>;
};
/** Une question à droite, dans une bulle grise ; la réponse à gauche, sans bulle. */
export const Question: React.FC<{ children: React.ReactNode }> = ({ children }) => <div style={{ ...texte, alignSelf: "flex-end", background: S.plein, borderRadius: 40, padding: "26px 40px", fontSize: 42 }}>{children}</div>;
export const BoutonGris: React.FC<{ h?: number; r?: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ h = 100, r = 24, children, style }) => <div style={{ ...texte, height: h, borderRadius: r, background: S.plein, display: "flex", alignItems: "center", justifyContent: "center", fontSize: h * 0.36, fontWeight: 600, padding: "0 44px", ...style }}>{children}</div>;
