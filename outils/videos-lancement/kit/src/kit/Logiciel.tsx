import { Check, ChevronsUpDown, Search } from "lucide-react";
import React from "react";
import { Img, staticFile } from "remotion";
import { Avancee, base, Courbe, Encart, Fantome, Initiales, MENTION, Montant, OMBRE, Puce, TITRE, Ton, Variation } from "./Cartes";
import { Pilule, Tuile } from "./Objets";
import { alpha, C, E, melange, mix, p, useCharte, useF } from "./theme";

/** Fenêtre du logiciel : barre latérale + contenu. Écran NEUF, dessiné pour la vidéo (jamais une capture du site). `survol` : entrée sous le curseur. */
export const Fenetre: React.FC<{ w: number; h: number; menu: { icone: React.ReactNode; nom: string; n?: number }[]; actif: number; titre?: React.ReactNode; sous?: React.ReactNode; actions?: React.ReactNode; children?: React.ReactNode; survol?: number; compte?: string }> = ({ w, h, menu, actif, titre, sous, actions, children, survol, compte = "Votre entreprise" }) => {
  const a = useCharte().accent;
  return (
    <div style={{ ...base, width: w, height: h, borderRadius: 30, background: "#fff", overflow: "hidden", display: "flex", boxShadow: OMBRE.carte }}>
      <div style={{ width: w * 0.205, background: "linear-gradient(180deg,#fafafb,#f4f4f6)", boxShadow: "inset -1px 0 0 #e8e8ec", padding: "22px 18px", boxSizing: "border-box", display: "flex", flexDirection: "column" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 13, padding: "9px 12px", borderRadius: 16, background: "#fff", boxShadow: OMBRE.pouce }}><Tuile taille={42} eclat={0.2} /><div style={{ flex: 1, minWidth: 0 }}><div style={{ ...TITRE, fontSize: 23 }}>Omega</div><div style={{ fontSize: 17, color: C.gris, whiteSpace: "nowrap" }}>{compte}</div></div><ChevronsUpDown size={18} color={C.gris} /></div>
        <div style={{ display: "flex", alignItems: "center", gap: 11, height: 46, margin: "16px 0 14px", padding: "0 14px", borderRadius: 13, background: "#ebebef", color: C.gris, fontSize: 19 }}><Search size={19} strokeWidth={2.3} />Rechercher</div>
        {menu.map((m, i) => (<div key={m.nom} style={{ position: "relative", display: "flex", alignItems: "center", gap: 13, height: 50, padding: "0 14px", borderRadius: 13, fontSize: 21, fontWeight: i === actif ? 600 : 500, color: i === actif ? C.encre : C.gris2, background: i === actif ? "#fff" : i === survol ? "#eaeaee" : undefined, boxShadow: i === actif ? OMBRE.pouce : undefined, marginBottom: 4 }}><span style={{ display: "grid", color: i === actif ? a : undefined }}>{m.icone}</span><span style={{ flex: 1 }}>{m.nom}</span>{m.n ? <span style={{ fontSize: 17, fontWeight: 600, lineHeight: 1, padding: "6px 10px", borderRadius: 20, color: i === actif ? "#fff" : C.gris2, background: i === actif ? a : "#e6e6ea" }}>{m.n}</span> : null}</div>))}
        <div style={{ marginTop: "auto", display: "flex", alignItems: "center", gap: 13, padding: "14px 10px 2px", boxShadow: "inset 0 1px 0 #e8e8ec" }}><Initiales nom="Vous" taille={42} k={0} rond /><div><div style={{ fontSize: 20, fontWeight: 600 }}>Vous</div><div style={{ fontSize: 16, color: C.gris }}>Vous décidez</div></div></div>
      </div>
      <div style={{ flex: 1, padding: "28px 34px", boxSizing: "border-box", overflow: "hidden", position: "relative", background: "#fcfcfd" }}>{titre ? <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 24 }}><div><div style={{ ...TITRE, fontSize: 36 }}>{titre}</div>{sous ? <div style={{ fontSize: 21, color: C.gris, marginTop: 5 }}>{sous}</div> : null}</div>{actions}</div> : null}{children}</div>
    </div>
  );
};

/** Liste que les agents parcourent : chaque ligne s'allume, tourne, se coche. `debut` : image où l'agent arrive sur la ligne. `vignette` : toujours un petit graphique (Batonnets, Courbe, Initiales), jamais du vide. */
export type Tache_ = { icone: React.ReactNode; nom: string; detail: React.ReactNode; vignette?: React.ReactNode; ton?: Ton; debut: number; fin: number };
export const ListeAgents: React.FC<{ w: number; titre: React.ReactNode; etiquette: string; etat: string; avancement: number; taches: Tache_[]; pas?: number; hLigne?: number; /** INTER sur les touches (réf. 1 et 5), Fira Sans par défaut */ police?: string }> = ({ w, titre, etiquette, etat, avancement, taches, pas = 118, hLigne = 104, police }) => {
  const f = useF(), charte = useCharte(), a = charte.accent, e = avancement < 1 ? a : "#148052";
  return (
    <div style={{ ...base, ...(police ? { fontFamily: police } : {}), width: w, padding: "32px 38px 26px", boxSizing: "border-box" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: 34, ...TITRE }}><span style={{ display: "flex", alignItems: "center", gap: 15 }}>{titre}</span><span style={{ display: "flex", alignItems: "center", gap: 11, fontSize: 23, letterSpacing: "-0.015em", color: e, background: alpha(e, 0.09), boxShadow: `inset 0 0 0 1px ${alpha(e, 0.12)}`, borderRadius: 14, padding: "10px 17px 10px 14px" }}>{avancement < 1 ? <svg width="22" height="22" viewBox="0 0 22 22" style={{ transform: `rotate(${f * 12}deg)` }}><circle cx="11" cy="11" r="8" fill="none" stroke={alpha(a, 0.25)} strokeWidth="3" /><circle cx="11" cy="11" r="8" fill="none" stroke={a} strokeWidth="3" strokeLinecap="round" strokeDasharray="15 60" /></svg> : <Check size={22} strokeWidth={3} />}{etat}</span></div>
      <div style={{ height: 5, borderRadius: 5, background: "#eeeef0", margin: "22px 0 20px" }}><div style={{ height: 5, width: `${avancement * 100}%`, background: a, borderRadius: 5, boxShadow: `0 0 12px ${alpha(a, 0.55)}` }} /></div>
      <div style={{ fontSize: 20, ...MENTION, marginBottom: 14 }}>{etiquette}</div>
      {taches.map((t) => {
        const on = p(f, t.debut, 9), ok = p(f, t.fin, 10), actif = on * (1 - ok), O = 0.38;
        return (
          <div key={t.nom} style={{ height: hLigne, marginBottom: pas - hLigne, borderRadius: 24, padding: "0 26px 0 22px", display: "flex", alignItems: "center", gap: 22, background: melange("#f5f4f2", "#ffffff", actif), boxShadow: actif > 0.01 ? `0 0 0 ${1.5 * actif}px ${alpha(a, 0.2 * actif)}, 0 ${20 * actif}px ${36 * actif}px -${12 * actif}px rgba(40,34,20,${0.24 * actif}), 0 2px 5px rgba(40,34,20,${0.05 * actif})` : undefined, transform: `scale(${1 + 0.014 * actif})`, position: "relative", overflow: "hidden" }}>
            <div style={{ opacity: mix(O, 1, on), filter: on < 1 ? `saturate(${on})` : undefined }}><Puce taille={62} ton={t.ton ?? "noir"}>{t.icone}</Puce></div>
            <div style={{ fontSize: 36, ...TITRE, fontWeight: 500, width: 320, whiteSpace: "nowrap", color: on < 1 ? melange("#b4b3b8", C.encre, on) : melange(C.encre, "#74737a", ok) }}>{t.nom}</div>
            <div style={{ flex: 1, opacity: p(f, t.debut + 3, 9), display: "flex", alignItems: "center" }}>{t.vignette}</div>
            <div style={{ fontSize: 31, fontWeight: 600, letterSpacing: "-0.025em", opacity: p(f, t.debut + 7, 9), transform: `translateX(${(1 - p(f, t.debut + 7, 11)) * 22}px)`, whiteSpace: "nowrap" }}>{t.detail}</div>
            <Avancee debut={t.debut} fin={t.fin} taille={50} />
            {actif > 0 ? <div style={{ position: "absolute", top: 0, bottom: 0, width: 300, left: mix(-300, w, p(f, t.debut, 22, E.doux)), background: `linear-gradient(90deg,transparent,${alpha(a, 0.1)},transparent)` }} /> : null}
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

/**
 * Tableau de bord des références 1 et 5 : bandeau noir qui vire au bordeaux, rangée de cartes blanches, chiffres qui roulent, courbe rouge, encart au pied.
 * La courbe prend la hauteur qui reste : une carte n'a jamais de bas vide. `valeur` en texte ("54 210 €") roule toute seule. `pied` : [libellé, valeur].
 */
export type Indicateur = { icone: React.ReactNode; ton?: Ton; nom: string; mention: string; valeur: React.ReactNode; variation?: string; baisse?: boolean; /** Pastille grise à droite du nom quand il n'y a pas de variation à montrer. */ compte?: string; points: number[]; pied?: React.ReactNode | [string, React.ReactNode]; de: number };
export const TableauDeBord: React.FC<{ w: number; titre: React.ReactNode; sous: React.ReactNode; indicateurs: Indicateur[]; hCarte?: number; droite?: React.ReactNode }> = ({ w, titre, sous, indicateurs, hCarte = 432, droite }) => {
  const f = useF(), charte = useCharte(), a = charte.accent, n = indicateurs.length, L = (w - 28 * 2 - 24 * (n - 1)) / n, l = L - 64;
  const lire = (v: React.ReactNode) => (typeof v === "string" ? /^([\d\s\u00a0,.+−-]+)\s*(.*)$/.exec(v) : null);
  const large = (v: RegExpExecArray) => [...v[1].trim()].reduce((s, c) => s + (/\d/.test(c) ? 0.535 : /\s/.test(c) ? 0.17 : 0.3), v[2] ? 0.26 + 0.62 * 0.58 * v[2].length : 0);
  /** Une seule taille de chiffre pour toute la rangée : celle du plus long. */
  const T = Math.min(88, ...indicateurs.map((d) => lire(d.valeur)).filter((v) => v !== null).map((v) => l / large(v)));
  return (
    <div style={{ ...base, width: w, borderRadius: 44, overflow: "hidden", background: "#f0f0f3", boxShadow: OMBRE.carte }}>
      <div style={{ height: 226, position: "relative", background: `radial-gradient(46% 170% at 90% 46%, ${melange(a, "#000000", 0.3)} 0%, ${melange(a, "#000000", 0.62)} 34%, ${C.bordeaux} 56%, ${C.noir} 88%), ${C.noir}`, boxShadow: "inset 0 1.5px 0 rgba(255,255,255,.14)", color: "#fff", padding: "0 48px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div><div style={{ display: "flex", alignItems: "center", gap: 17, fontSize: 34, ...TITRE }}><Tuile taille={56} eclat={0.9} />Omega</div><div style={{ display: "flex", alignItems: "baseline", gap: 20, marginTop: 20 }}><span style={{ fontSize: 48, ...TITRE, fontWeight: 700 }}>{titre}</span><span style={{ fontSize: 28, color: "rgba(255,255,255,.62)" }}>{sous}</span></div></div>
        {droite ?? <div style={{ width: 128, height: 128, borderRadius: 32, background: "linear-gradient(160deg,#232326,#0c0c0e)", transform: "rotate(5deg)", display: "grid", placeItems: "center", boxShadow: `0 0 0 3px ${melange(a, "#ffffff", 0.12)}, 0 0 34px ${alpha(a, 0.75)}, inset 0 2px 0 rgba(255,255,255,.18)` }}><Img src={staticFile("logo/omega-blanc.png")} style={{ width: 76, height: 76 }} /></div>}
      </div>
      <div style={{ display: "flex", gap: 24, padding: 28 }}>
        {indicateurs.map((d) => {
          const t = p(f, d.de, 14), v = lire(d.valeur), duo = Array.isArray(d.pied) && typeof d.pied[0] === "string" ? (d.pied as [string, React.ReactNode]) : null, hc = hCarte - 28 - 52 - 26 - 26 - 104 - 20 - (duo ? 122 : d.pied ? 62 : 14);
          return (
            <div key={d.nom} style={{ width: L, height: hCarte, borderRadius: 30, background: "#fff", padding: "28px 32px", boxSizing: "border-box", position: "relative", opacity: Math.min(1, t * 1.6), transform: `translateY(${(1 - t) * 46}px)`, filter: t < 0.97 ? `blur(${(1 - t) * 12}px)` : undefined, boxShadow: OMBRE.case }}>
              <div style={{ display: "flex", alignItems: "center", gap: 15, height: 52, fontSize: 32, ...TITRE }}><Puce taille={50} ton={d.ton ?? "noir"}>{d.icone}</Puce><span style={{ flex: 1, whiteSpace: "nowrap" }}>{d.nom}</span>{d.variation ? <Variation taille={22} pastille baisse={d.baisse} de={d.de + 12}>{d.variation}</Variation> : d.compte ? <span style={{ fontSize: 21, fontWeight: 600, lineHeight: 1, color: C.gris2, background: "#f0f0f3", borderRadius: 99, padding: "10px 14px", whiteSpace: "nowrap", opacity: p(f, d.de + 12, 10) }}>{d.compte}</span> : null}</div>
              <div style={{ fontSize: 21, lineHeight: "26px", ...MENTION, marginTop: 26 }}>{d.mention}</div>
              <div style={{ height: 104, display: "flex", alignItems: "center" }}>{v ? <Montant valeur={v[1].trim()} unite={v[2] || undefined} taille={T} de={d.de + 3} /> : <span style={{ fontSize: 80, fontWeight: 700 }}>{d.valeur}</span>}</div>
              <Fantome t={p(f, d.de + 9, 10)} formes={[[32, hCarte - (duo ? 122 : d.pied ? 62 : 14) - 28 - hc * 0.46, l, 16]]} />{duo ? <Fantome t={p(f, d.de + 18, 10)} formes={[[32, hCarte - 122, l, 94]]} /> : null}
              <div style={{ height: hc, display: "flex", alignItems: "flex-end" }}><Courbe w={l} h={Math.max(40, hc - 12)} points={d.points} de={d.de + 10} epais={4.5} min={Math.min(...d.points) - (Math.max(...d.points) - Math.min(...d.points)) * 0.28} /></div>
              {duo ? <Encart libelle={duo[0]} style={{ position: "absolute", left: 32, right: 32, bottom: 28, opacity: p(f, d.de + 18, 10), filter: p(f, d.de + 18, 10) < 0.97 ? `blur(${(1 - p(f, d.de + 18, 10)) * 8}px)` : undefined }}>{duo[1]}</Encart> : d.pied ? <div style={{ position: "absolute", left: 32, right: 32, bottom: 28, fontSize: 24, color: C.gris2, opacity: p(f, d.de + 24, 12) }}>{d.pied}</div> : null}
            </div>);
        })}
      </div>
    </div>
  );
};
