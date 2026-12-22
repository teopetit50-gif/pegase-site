import React from "react";
import { Check } from "lucide-react";
import { Marque, Pilule, Tuile } from "./Objets";
import { alpha, C, CARTE, CHIFFRE, E, melange, mix, p, useCharte, useF } from "./theme";

const base: React.CSSProperties = { fontFamily: CARTE, color: C.encre, letterSpacing: "-0.012em" };

/** Fenêtre du logiciel : barre latérale + contenu. Écran NEUF, dessiné pour la vidéo (jamais une capture du site). */
export const Fenetre: React.FC<{ w: number; h: number; menu: { icone: React.ReactNode; nom: string; n?: number }[]; actif: number; titre?: React.ReactNode; children?: React.ReactNode; survol?: number }> = ({ w, h, menu, actif, titre, children }) => (
  <div style={{ ...base, width: w, height: h, borderRadius: 26, background: "#fff", overflow: "hidden", display: "flex", boxShadow: "0 50px 120px rgba(20,28,20,.25), 0 8px 26px rgba(20,28,20,.1), 0 0 0 1px rgba(0,0,0,.05)" }}>
    <div style={{ width: w * 0.2, background: "#f8f7f5", borderRight: `1px solid ${C.filet}`, padding: "26px 18px", boxSizing: "border-box" }}>
      <div style={{ padding: "0 10px 26px" }}><Marque taille={30} /></div>
      {menu.map((m, i) => (<div key={m.nom} style={{ display: "flex", alignItems: "center", gap: 13, height: 46, padding: "0 13px", borderRadius: 11, fontSize: 20, fontWeight: i === actif ? 600 : 450, color: i === actif ? C.encre : C.gris2, background: i === actif ? "#fff" : undefined, boxShadow: i === actif ? "0 2px 7px rgba(40,34,20,.09),0 0 0 1px rgba(0,0,0,.04)" : undefined, marginBottom: 3 }}>{m.icone}<span style={{ flex: 1 }}>{m.nom}</span>{m.n ? <span style={{ fontSize: 16, color: C.gris }}>{m.n}</span> : null}</div>))}
    </div>
    <div style={{ flex: 1, padding: "30px 38px", boxSizing: "border-box", overflow: "hidden", position: "relative" }}>{titre ? <div style={{ fontSize: 32, fontWeight: 600, letterSpacing: "-0.04em", marginBottom: 22 }}>{titre}</div> : null}{children}</div>
  </div>
);

/** Liste que les agents parcourent : chaque ligne s'allume, tourne, se coche. `debuts` : image où l'agent arrive sur la ligne. */
export type Tache_ = { icone: React.ReactNode; nom: string; detail: React.ReactNode; vignette?: React.ReactNode; debut: number; fin: number };
export const ListeAgents: React.FC<{ w: number; titre: React.ReactNode; etiquette: string; etat: string; avancement: number; taches: Tache_[]; pas?: number; hLigne?: number }> = ({ w, titre, etiquette, etat, avancement, taches, pas = 118, hLigne = 100 }) => {
  const f = useF(), charte = useCharte();
  return (
    <div style={{ ...base, width: w, padding: "34px 36px 26px", boxSizing: "border-box" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: 30, fontWeight: 600 }}><span style={{ display: "flex", alignItems: "center", gap: 14 }}>{titre}</span><span style={{ fontSize: 21, fontWeight: 600, color: charte.accent, background: alpha(charte.accent, 0.09), borderRadius: 12, padding: "9px 16px" }}>{etat}</span></div>
      <div style={{ height: 4, borderRadius: 4, background: "#efeeeb", margin: "22px 0 18px", overflow: "hidden" }}><div style={{ height: 4, width: `${avancement * 100}%`, background: charte.accent, borderRadius: 4 }} /></div>
      <div style={{ fontSize: 17, fontWeight: 600, letterSpacing: ".06em", color: C.gris, marginBottom: 12 }}>{etiquette}</div>
      {taches.map((t) => {
        const on = p(f, t.debut, 9), ok = p(f, t.fin, 10), actif = on * (1 - ok), tour = ((f - t.debut) * 13) % 360;
        return (
          <div key={t.nom} style={{ height: hLigne, marginBottom: pas - hLigne, borderRadius: 20, padding: "0 24px", display: "flex", alignItems: "center", gap: 20, background: melange("#f7f6f3", "#ffffff", actif), boxShadow: `0 ${10 * actif}px ${30 * actif}px rgba(40,34,20,${0.14 * actif})`, transform: `scale(${1 + 0.012 * actif})`, opacity: mix(0.42, 1, on), position: "relative", overflow: "hidden" }}>
            <div style={{ width: 54, height: 54, borderRadius: 15, background: melange("#dedcd8", C.encre, on), color: "#fff", display: "grid", placeItems: "center" }}>{t.icone}</div>
            <div style={{ fontSize: 31, fontWeight: 600, letterSpacing: "-0.035em", minWidth: 210 }}>{t.nom}</div>
            <div style={{ flex: 1, opacity: on }}>{t.vignette}</div>
            <div style={{ fontSize: 25, fontWeight: 500, color: C.gris2, opacity: p(f, t.debut + 5, 9) }}>{t.detail}</div>
            <div style={{ width: 44, height: 44, position: "relative" }}>
              {on > 0 && ok < 1 ? <svg viewBox="0 0 44 44" style={{ position: "absolute", inset: 0, opacity: on * (1 - ok), transform: `rotate(${tour}deg)` }}><circle cx="22" cy="22" r="17" fill="none" stroke={charte.accent} strokeWidth="4.5" strokeLinecap="round" strokeDasharray={`${30 + 60 * p(f, t.debut, t.fin - t.debut, (x) => x)} 200`} /></svg> : null}
              <div style={{ position: "absolute", inset: 2, borderRadius: 40, background: C.encre, display: "grid", placeItems: "center", transform: `scale(${ok * (1 + 0.18 * Math.sin(Math.PI * ok))})` }}><Check size={24} color="#fff" strokeWidth={3.4} /></div>
            </div>
            {actif > 0 ? <div style={{ position: "absolute", top: 0, bottom: 0, width: 260, left: mix(-260, w, p(f, t.debut, 22, E.doux)), background: `linear-gradient(90deg,transparent,${alpha(charte.accent, 0.13)},transparent)` }} /> : null}
          </div>);
      })}
    </div>
  );
};

/** Le réseau : Omega au centre, les métiers autour, des impulsions qui courent sur les fils. */
export type Noeud = { nom: string; detail: string; x: number; y: number; de: number; icone?: React.ReactNode };
export const Reseau: React.FC<{ cx: number; cy: number; w?: number; h?: number; noeuds: Noeud[]; de: number; a?: number; onde?: number }> = ({ cx, cy, w = 560, h = 160, noeuds, de, a = 1e9, onde = 1e9 }) => {
  const f = useF(), charte = useCharte(), c = p(f, de, 16), s = p(f, a, 14, E.recul), o = p(f, onde, 26);
  return (
    <div style={{ position: "absolute", inset: 0 }}>
      <svg width="1920" height="1080" style={{ position: "absolute", inset: 0, overflow: "visible" }}>
        <defs><filter id="lueur" x="-300%" y="-300%" width="700%" height="700%"><feGaussianBlur stdDeviation="9" /></filter></defs>
        {noeuds.map((n) => {
          const g = n.x < cx ? -1 : 1, x0 = cx + (g * w) / 2 - g * 30, y0 = cy + Math.max(-1, Math.min(1, (n.y - cy) / 200)) * h * 0.34, d = `M ${x0} ${y0} C ${x0 + g * 95} ${mix(y0, n.y, 0.55)}, ${mix(x0, n.x, 0.55)} ${n.y}, ${n.x} ${n.y}`, t = p(f, n.de, 18) * (1 - s);
          return (<g key={n.nom}><path d={d} pathLength={1} fill="none" stroke={alpha(charte.accent, 0.45)} strokeWidth="2.4" strokeDasharray={`${t} 1`} />
            {t >= 1 ? [0, 0.5].map((k) => { const u = 1 - (((f - n.de - 18) / 44 + k) % 1); return <g key={k}><path d={d} pathLength={1} fill="none" stroke={charte.accent} strokeWidth="5" strokeLinecap="round" strokeDasharray={`0 ${Math.max(0, u - 0.03)} 0.13 2`} opacity={0.85} /><path d={d} pathLength={1} fill="none" stroke={charte.badge} strokeWidth="13" strokeLinecap="round" filter="url(#lueur)" strokeDasharray={`0 ${u} 0.02 2`} /></g>; }) : null}</g>);
        })}
      </svg>
      {noeuds.map((n) => { const t = p(f, n.de + 4, 16) * (1 - s); return (
        <div key={n.nom} style={{ ...base, position: "absolute", left: mix(cx, n.x, mix(0.7, 1, t)), top: mix(cy, n.y, mix(0.7, 1, t)), transform: `translate(${n.x < cx ? "-100%" : "0"},-50%) scale(${mix(0.8, 1, t)})`, opacity: Math.min(1, t * 1.7), filter: t < 0.97 ? `blur(${(1 - t) * 16}px)` : undefined, background: "#fff", borderRadius: 60, padding: "19px 38px 20px 22px", display: "flex", alignItems: "center", gap: 18, boxShadow: "0 18px 46px rgba(30,40,30,.14), 0 2px 5px rgba(30,40,30,.06)", whiteSpace: "nowrap" }}>
          <div style={{ width: 58, height: 58, borderRadius: 40, background: alpha(charte.badge, 0.1), color: charte.badge, display: "grid", placeItems: "center" }}>{n.icone ?? <span style={{ width: 14, height: 14, borderRadius: 9, background: charte.badge }} />}</div>
          <div><div style={{ fontSize: 30, fontWeight: 600, letterSpacing: "-0.04em", lineHeight: 1.1 }}>{n.nom}</div><div style={{ fontSize: 21, color: C.gris, marginTop: 3 }}>{n.detail}</div></div>
        </div>); })}
      {[0, 1].map((k) => { const t = Math.max(0, o - k * 0.22); return t > 0 && o < 1 ? <div key={k} style={{ position: "absolute", left: cx - w / 2 - 70 * t, top: cy - h / 2 - 70 * t, width: w + 140 * t, height: h + 140 * t, borderRadius: 200, border: `3px solid ${alpha(charte.badge, 0.5 * (1 - t))}` }} /> : null; })}
      <div style={{ position: "absolute", left: cx - w / 2, top: cy - h / 2, transform: `scale(${mix(0.86, 1, c)})`, opacity: c }}><Pilule h={h} w={w} halo={1} style={{ fontSize: h * 0.52, gap: h * 0.17 }}><Tuile taille={h * 0.62} eclat={0.7} />Omega</Pilule></div>
    </div>
  );
};

/** Tableau de bord des références 1 et 5 : bandeau noir qui vire au bordeaux, rangée de cartes blanches, chiffres qui défilent, courbe rouge. */
export type Indicateur = { icone: React.ReactNode; nom: string; mention: string; valeur: React.ReactNode; variation?: string; points: number[]; pied?: React.ReactNode; de: number };
export const TableauDeBord: React.FC<{ w: number; titre: React.ReactNode; sous: React.ReactNode; indicateurs: Indicateur[]; hCarte?: number; droite?: React.ReactNode }> = ({ w, titre, sous, indicateurs, hCarte = 400, droite }) => {
  const f = useF(), charte = useCharte(), L = (w - 28 * 2 - 24 * (indicateurs.length - 1)) / indicateurs.length;
  return (
    <div style={{ ...base, width: w, borderRadius: 40, overflow: "hidden", background: "#f1f0f3", boxShadow: "0 50px 110px rgba(40,20,20,.2), 0 8px 24px rgba(40,20,20,.08)" }}>
      <div style={{ height: 212, position: "relative", background: `radial-gradient(60% 150% at 88% 40%, ${melange(charte.accent, "#000000", 0.22)} 0%, ${C.bordeaux} 42%, ${C.noir} 78%)`, color: "#fff", padding: "0 44px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div><div style={{ fontSize: 42, fontWeight: 600 }}>{titre}</div><div style={{ fontSize: 25, color: "rgba(255,255,255,.66)", marginTop: 10 }}>{sous}</div></div>
        {droite ?? <Tuile taille={124} eclat={1} />}
      </div>
      <div style={{ display: "flex", gap: 24, padding: 28 }}>
        {indicateurs.map((d, k) => {
          const t = p(f, d.de, 16), u = p(f, d.de + 8, 26), hx = L - 60, hy = 70, mn = Math.min(...d.points), mx = Math.max(...d.points), pt = d.points.map((v, i) => [(i / (d.points.length - 1)) * hx, hy - ((v - mn) / (mx - mn || 1)) * hy] as const);
          const ligne = pt.map(([x, y], i) => { if (!i) return `M${x} ${y}`; const [a, b] = pt[i - 1], m = (a + x) / 2; return `C${m} ${b} ${m} ${y} ${x} ${y}`; }).join(" "), dernier = pt[pt.length - 1];
          return (
            <div key={d.nom} style={{ width: L, height: hCarte, borderRadius: 24, background: "#fff", padding: "26px 30px", boxSizing: "border-box", position: "relative", opacity: t, transform: `translateY(${(1 - t) * 40}px)`, filter: t < 0.97 ? `blur(${(1 - t) * 12}px)` : undefined, boxShadow: "0 2px 6px rgba(40,30,30,.05)" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 28, fontWeight: 600 }}>{d.icone}<span style={{ flex: 1 }}>{d.nom}</span>{d.variation ? <span style={{ fontSize: 20, fontWeight: 600, color: C.vert, background: C.vertFond, borderRadius: 20, padding: "7px 13px" }}>{d.variation}</span> : null}</div>
              <div style={{ fontSize: 18, fontWeight: 500, letterSpacing: ".05em", color: C.gris, margin: "24px 0 6px" }}>{d.mention}</div>
              <div style={{ fontFamily: CHIFFRE, fontWeight: 700, fontSize: 62, letterSpacing: "-0.07em", wordSpacing: "-0.3em", lineHeight: 1.12, whiteSpace: "nowrap" }}>{d.valeur}</div>
              <svg width={hx} height={hy + 34} style={{ overflow: "visible", marginTop: 14, clipPath: `inset(-30px calc(${(1 - u) * 100}% - 24px) -10px -10px)` }}>
                <defs><linearGradient id={`courbe-${k}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={charte.accent} stopOpacity=".2" /><stop offset="1" stopColor={charte.accent} stopOpacity="0" /></linearGradient></defs>
                <path d={`${ligne} L${hx} ${hy + 34} L0 ${hy + 34}Z`} fill={`url(#courbe-${k})`} /><path d={ligne} fill="none" stroke={charte.accent} strokeWidth="4" strokeLinecap="round" />
                {u > 0.98 ? <><circle cx={dernier[0]} cy={dernier[1]} r={15 + 3 * Math.sin(f / 6)} fill={alpha(charte.accent, 0.16)} /><circle cx={dernier[0]} cy={dernier[1]} r="7" fill={charte.accent} /></> : null}
              </svg>
              {d.pied ? <div style={{ position: "absolute", left: 30, right: 30, bottom: 24, fontSize: 20, color: C.gris2, opacity: p(f, d.de + 26, 12) }}>{d.pied}</div> : null}
            </div>);
        })}
      </div>
    </div>
  );
};
