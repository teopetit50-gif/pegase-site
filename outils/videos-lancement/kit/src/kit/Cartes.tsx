import { ArrowDownRight, ArrowUpRight, Check } from "lucide-react";
import React, { useId } from "react";
import { FlouMouvement } from "./Transitions";
import { alpha, amorti, C, CARTE, CHIFFRE, E, melange, mix, ms, p, useCharte, useF } from "./theme";

/**
 * LES CARTES. Relevées en pleine résolution sur les références (ancien dessin, voir REGLES.md, § 7), complétées par des composants
 * étudiés sur 21st.dev : courbe monotone, ombres à étalement négatif, pastilles d'état, anneau à segments détachés.
 * Tout est redessiné ici et animé à l'image : un composant web (motion, recharts, transitions CSS) ne se rend pas dans Remotion.
 */

export const base: React.CSSProperties = { fontFamily: CARTE, color: C.encre, letterSpacing: "-0.014em", fontFeatureSettings: '"tnum" 1, "lnum" 1' };
/** Titre de carte. */ export const TITRE: React.CSSProperties = { fontWeight: 600, letterSpacing: "-0.028em", lineHeight: 1.1 };
/** Mention en petites capitales au-dessus d'un chiffre. */ export const MENTION: React.CSSProperties = { fontWeight: 500, letterSpacing: ".06em", textTransform: "uppercase", color: C.gris };
/** Ombres : toujours trois couches, l'étalement négatif garde la carte légère. */
export const OMBRE = {
  carte: "0 0 0 1px rgba(24,24,32,.045), 0 2px 5px rgba(24,24,32,.05), 0 44px 80px -28px rgba(24,24,32,.26)",
  case: "0 0 0 1px rgba(24,24,32,.05), 0 1px 2px rgba(24,24,32,.05), 0 10px 22px -12px rgba(24,24,32,.14), inset 0 1px 0 rgba(255,255,255,.9)",
  pouce: "0 0 0 1px rgba(24,24,32,.04), 0 2px 5px rgba(24,24,32,.12), 0 5px 12px -5px rgba(24,24,32,.16)",
};
/** Couleurs des puces : à la place des logos tiers des références, une matière par métier. [haut, bas] */
export const TONS = { noir: ["#3b3b40", "#121214"], rouge: ["#f2485c", "#cb0f2f"], vert: ["#35a877", "#187650"], bleu: ["#4c8bf5", "#1f5fd6"], ambre: ["#f7b04e", "#e27d10"], violet: ["#8d7ef2", "#5a47d3"], ciel: ["#52bddd", "#1789b2"], gris: ["#c9c8cd", "#98979e"] } as const;
export type Ton = keyof typeof TONS;

/** Cadre de verre des références 2 et 3 : la carte blanche posée dans une bordure translucide épaisse. Sur paysage flou. */
export const Verre: React.FC<{ w: number; h?: number; bord?: number; r?: number; style?: React.CSSProperties; children: React.ReactNode }> = ({ w, h, bord = 17, r = 22, style, children }) => (
  <div style={{ width: w, height: h, padding: bord, boxSizing: "border-box", borderRadius: r + bord * 0.85, background: "linear-gradient(180deg,rgba(255,255,255,.52),rgba(255,255,255,.34))", backdropFilter: "blur(16px) saturate(1.2)", boxShadow: "inset 0 0 0 1.5px rgba(255,255,255,.55), 0 50px 90px -30px rgba(12,34,44,.42), 0 10px 30px -8px rgba(12,34,44,.16)", ...style }}>
    <div style={{ ...base, height: "100%", boxSizing: "border-box", borderRadius: r, background: "#fff", boxShadow: "0 0 0 1px rgba(30,40,60,.07), 0 1px 3px rgba(30,40,60,.08)", overflow: "hidden", position: "relative" }}>{children}</div>
  </div>
);
/** Carte posée sur le papier ou les touches (références 1 et 5) : pas de verre, une ombre longue. */
export const Feuille: React.FC<{ w: number; h?: number; r?: number; style?: React.CSSProperties; children: React.ReactNode }> = ({ w, h, r = 38, style, children }) => (
  <div style={{ ...base, width: w, height: h, boxSizing: "border-box", borderRadius: r, background: "#fff", boxShadow: OMBRE.carte, overflow: "hidden", position: "relative", ...style }}>{children}</div>
);

/** Icône pleine sur une tuile colorée. Jamais une icône grise au trait posée à nu. */
export const Puce: React.FC<{ taille?: number; ton?: Ton; couleurs?: readonly [string, string]; rond?: boolean; children: React.ReactNode; style?: React.CSSProperties }> = ({ taille = 50, ton = "noir", couleurs, rond, children, style }) => {
  const [a, b] = couleurs ?? TONS[ton];
  return <div style={{ width: taille, height: taille, borderRadius: rond ? taille : taille * 0.27, background: `linear-gradient(180deg,${a},${b})`, color: "#fff", display: "grid", placeItems: "center", flexShrink: 0, boxShadow: `inset 0 ${taille * 0.025}px 0 rgba(255,255,255,.3), inset 0 -${taille * 0.02}px 0 rgba(0,0,0,.14), 0 ${taille * 0.03}px ${taille * 0.07}px ${alpha(b, 0.3)}, 0 ${taille * 0.14}px ${taille * 0.26}px -${taille * 0.08}px ${alpha(b, 0.5)}`, ...style }}>{children}</div>;
};
/** Initiales d'un client : fond pastel, texte de la même teinte. */
const PASTELS = [["#e4eefe", "#2b62c9"], ["#fdebd3", "#a95f0b"], ["#e2f4ea", "#1b7a4b"], ["#efe9fd", "#6647c8"], ["#fde6ea", "#bd1f3e"], ["#dff3f8", "#177391"]];
export const Initiales: React.FC<{ nom: string; taille?: number; k?: number; rond?: boolean }> = ({ nom, taille = 52, k = 0, rond }) => {
  const [f, t] = PASTELS[k % PASTELS.length], m = nom.replace(/^(Sté|SARL|SAS)\s/, "").split(/\s+/);
  return <div style={{ width: taille, height: taille, borderRadius: rond ? taille : taille * 0.27, background: f, color: t, display: "grid", placeItems: "center", fontWeight: 600, fontSize: taille * 0.38, letterSpacing: "-0.01em", flexShrink: 0, boxShadow: `inset 0 0 0 1px ${alpha(t, 0.12)}` }}>{(m[0][0] + (m[1]?.[0] ?? "")).toUpperCase()}</div>;
};

/**
 * MONTANT. Fira Sans à chasse fixe pour les euros (le zéro pointé de Fira Mono fait « code » dès qu'il y en a trois) ; `mono` pour un chiffre court, comme « 1.2M » dans les références.
 * Espace des milliers réduite, centimes et unité en retrait.
 * `de` : les chiffres roulent jusqu'à leur valeur, de gauche à droite, avec un flou vertical. valeur="54 210,36" unite="€".
 */
export const Montant: React.FC<{ valeur: string; unite?: string; taille: number; de?: number; graisse?: number; couleur?: string; doux?: string; mono?: boolean; serre?: boolean; style?: React.CSSProperties }> = ({ valeur, unite, taille, de, mono, serre, graisse = mono ? 700 : 600, couleur = C.encre, doux = "#96959c", style }) => {
  const f = useF(), W = 0.535, H = 1.14; let n = 0, apres = false;
  return (
    <span style={{ fontFamily: mono ? CHIFFRE : CARTE, fontFeatureSettings: '"tnum" 1, "lnum" 1', fontWeight: graisse, fontSize: taille, lineHeight: `${H}em`, height: `${H}em`, color: couleur, display: "inline-flex", alignItems: "flex-start", letterSpacing: 0, whiteSpace: "pre", ...style }}>
      {[...valeur].map((c, i) => {
        if (c === ",") apres = true;
        const col = apres ? doux : undefined;
        if (/[\s\u00a0\u202f]/.test(c)) return <span key={i} style={{ width: "0.17em" }} />;
        if (!/\d/.test(c)) return <span key={i} style={{ width: /[.,]/.test(c) ? (serre ? "0.235em" : "0.3em") : /[MK]/.test(c) ? "0.6em" : "0.5em", textAlign: "center", display: "inline-block", opacity: de === undefined ? 1 : p(f, de + n * 1.3, 5), color: col, marginLeft: /[+−-]/.test(c) ? "-0.04em" : undefined, marginRight: /[+−-]/.test(c) ? "0.06em" : undefined }}><span style={{ marginLeft: /[.,]/.test(c) && !serre ? "-0.15em" : 0 }}>{c}</span></span>;
        const k = n++, d = Number(c), t0 = de === undefined ? 0 : de + k * 1.3, g = (x: number) => { const t = de === undefined ? 1 : amorti(x, t0, ms(120)); return t > 0.9975 ? 0 : (1 - t) * (7 + k * 2); }, r = g(f), v = (g(f - 0.5) - r) * taille * H;
        if (de !== undefined && f <= t0) return <span key={i} style={{ width: `${W}em` }} />;
        return (
          <span key={i} style={{ width: `${W}em`, height: `${H}em`, position: "relative", overflow: "hidden", color: col, opacity: de === undefined ? 1 : p(f, t0, 4), maskImage: r > 0.02 ? "linear-gradient(180deg,transparent 2%,rgba(0,0,0,.35) 20%,#000 36%,#000 64%,rgba(0,0,0,.35) 80%,transparent 98%)" : undefined }}>
            <FlouMouvement vy={v * 1.1}><span style={{ display: "block", position: "relative", height: `${H}em` }}>
              {(r === 0 ? [0] : [-1, 0, 1]).map((j) => { const e = Math.floor(r) + j; return <span key={j} style={{ position: "absolute", left: "-0.2em", right: "-0.2em", top: 0, textAlign: "center", transform: `translateY(${(e - r) * -H}em)` }}>{(((d - e) % 10) + 10) % 10}</span>; })}
            </span></FlouMouvement>
          </span>);
      })}
      {unite ? <span style={{ fontFamily: CARTE, fontWeight: 500, fontSize: "0.62em", color: doux, marginLeft: "0.24em", alignSelf: "flex-end", lineHeight: 1.6, opacity: de === undefined ? 1 : p(f, de + 4, 8) }}>{unite}</span> : null}
    </span>
  );
};

/** Variation : ↗ +28,2 %. `pastille` pour le coin d'une carte. */
export const Variation: React.FC<{ taille?: number; baisse?: boolean; pastille?: boolean; de?: number; children: React.ReactNode }> = ({ taille = 26, baisse, pastille, de, children }) => {
  const f = useF(), t = de === undefined ? 1 : p(f, de, 9), c = baisse ? "#c8203a" : "#148052", I = baisse ? ArrowDownRight : ArrowUpRight;
  return <span style={{ display: "inline-flex", alignItems: "center", gap: taille * 0.18, fontWeight: 600, fontSize: taille, lineHeight: 1, letterSpacing: "-0.02em", color: c, whiteSpace: "nowrap", opacity: t, transform: `translateX(${(1 - t) * -12}px)`, ...(pastille ? { background: alpha(c, 0.1), borderRadius: 99, padding: `${taille * 0.36}px ${taille * 0.6}px ${taille * 0.36}px ${taille * 0.46}px` } : {}) }}><I size={taille * 0.92} strokeWidth={2.7} />{children}</span>;
};
/** État d'une ligne : point et mot, dans la même teinte. */
export const Etat: React.FC<{ ton?: "vert" | "ambre" | "rouge" | "bleu" | "gris"; taille?: number; children: React.ReactNode }> = ({ ton = "vert", taille = 22, children }) => {
  const [c, f] = { vert: ["#177a4b", "#e3f5ea"], ambre: ["#99590a", "#fdf0d8"], rouge: ["#c01a38", "#fde7ea"], bleu: ["#2459c4", "#e6eefd"], gris: ["#66656c", "#f0f0f2"] }[ton];
  return <span style={{ display: "inline-flex", alignItems: "center", gap: taille * 0.4, background: f, color: c, fontSize: taille, fontWeight: 600, lineHeight: 1, letterSpacing: "-0.012em", borderRadius: 99, padding: `${taille * 0.44}px ${taille * 0.68}px ${taille * 0.44}px ${taille * 0.56}px`, whiteSpace: "nowrap", boxShadow: `inset 0 0 0 1px ${alpha(c, 0.1)}` }}><span style={{ width: taille * 0.38, height: taille * 0.38, borderRadius: 9, background: c }} />{children}</span>;
};
/** Sélecteur de période : le pouce blanc glisse. `actif` peut être fractionnaire (mix(0, 1, p(f, 20, 10))). */
export const Segments: React.FC<{ choix: string[]; actif: number; taille?: number; large?: number }> = ({ choix, actif, taille = 27, large }) => {
  const L = large ?? taille * 3.1, H = taille * 2.05;
  return <div style={{ position: "relative", display: "flex", boxSizing: "content-box", width: L * choix.length, height: H, padding: 5, borderRadius: 99, background: "#ededf0", boxShadow: "inset 0 1px 2px rgba(24,24,32,.06)", fontSize: taille, fontWeight: 600, letterSpacing: "-0.02em" }}>
    <div style={{ position: "absolute", top: 5, left: 5 + actif * L, width: L, height: H, borderRadius: 99, background: "#fff", boxShadow: OMBRE.pouce }} />
    {choix.map((c, i) => <span key={c} style={{ position: "relative", width: L, display: "grid", placeItems: "center", color: melange("#75747b", C.encre, 1 - Math.min(1, Math.abs(actif - i))) }}>{c}</span>)}
  </div>;
};
/** Onglets soulignés : le trait d'accent glisse sous l'onglet actif. */
export const Onglets: React.FC<{ choix: React.ReactNode[]; actif: number; taille?: number; w: number }> = ({ choix, actif, taille = 27, w }) => {
  const a = useCharte().accent, L = w / choix.length;
  return <div style={{ position: "relative", display: "flex", width: w, height: taille * 2.35, borderBottom: "2px solid #e7e7ea", fontSize: taille, fontWeight: 600, letterSpacing: "-0.02em" }}>
    {choix.map((c, i) => <span key={i} style={{ width: L, display: "flex", alignItems: "center", justifyContent: "center", gap: taille * 0.35, color: melange("#8a8990", C.encre, 1 - Math.min(1, Math.abs(actif - i))) }}>{c}</span>)}
    <div style={{ position: "absolute", left: actif * L, bottom: -2, width: L, height: 4, borderRadius: 4, background: a }} />
  </div>;
};
/** Petite case de mesure : dégradé à peine froid, contour fin, chiffre puis libellé. */
export const Case: React.FC<{ children: React.ReactNode; libelle: React.ReactNode; w?: number | string; style?: React.CSSProperties }> = ({ children, libelle, w, style }) => (
  <div style={{ width: w, flex: w ? undefined : 1, boxSizing: "border-box", borderRadius: 20, padding: "19px 22px 18px", background: "linear-gradient(150deg,#ffffff 20%,#f2f3f8)", boxShadow: "0 0 0 1.5px rgba(40,42,66,.075), 0 6px 14px -8px rgba(40,42,66,.16)", ...style }}>{children}<div style={{ fontSize: 23, lineHeight: 1.2, fontWeight: 500, color: "#66656c", marginTop: 5 }}>{libelle}</div></div>
);
/** Encart au bas d'une carte d'indicateur : c'est lui qui évite le vide. */
export const Encart: React.FC<{ libelle: React.ReactNode; children: React.ReactNode; style?: React.CSSProperties }> = ({ libelle, children, style }) => (
  <div style={{ borderRadius: 18, padding: "14px 20px 16px", boxShadow: "inset 0 0 0 1.5px #ececef", ...style }}><div style={{ fontSize: 22, fontWeight: 500, color: "#8a8990" }}>{libelle}</div><div style={{ fontSize: 26, fontWeight: 600, letterSpacing: "-0.02em", marginTop: 3, whiteSpace: "nowrap" }}>{children}</div></div>
);

/** Interpolation monotone (Fritsch et Carlson) : lisse, sans palier ni dépassement. */
export const lisse = (pt: (readonly [number, number])[]) => {
  const n = pt.length, d: number[] = [], m: number[] = [];
  for (let i = 0; i < n - 1; i++) d.push((pt[i + 1][1] - pt[i][1]) / (pt[i + 1][0] - pt[i][0]));
  m.push(d[0]); for (let i = 1; i < n - 1; i++) m.push(d[i - 1] * d[i] <= 0 ? 0 : (d[i - 1] + d[i]) / 2); m.push(d[n - 2]);
  for (let i = 0; i < n - 1; i++) { if (d[i] === 0) { m[i] = m[i + 1] = 0; continue; } const a = m[i] / d[i], b = m[i + 1] / d[i], s = a * a + b * b; if (s > 9) { const t = 3 / Math.sqrt(s); m[i] = t * a * d[i]; m[i + 1] = t * b * d[i]; } }
  const y = (x: number) => { let i = 0; while (i < n - 2 && x > pt[i + 1][0]) i++; const h = pt[i + 1][0] - pt[i][0], t = Math.min(1, Math.max(0, (x - pt[i][0]) / h)), t2 = t * t, t3 = t2 * t; return (2 * t3 - 3 * t2 + 1) * pt[i][1] + (t3 - 2 * t2 + t) * h * m[i] + (-2 * t3 + 3 * t2) * pt[i + 1][1] + (t3 - t2) * h * m[i + 1]; };
  return { d: pt.map(([x, v], i) => { if (!i) return `M${x} ${v}`; const h = (x - pt[i - 1][0]) / 3; return `C${pt[i - 1][0] + h} ${pt[i - 1][1] + h * m[i - 1]} ${x - h} ${v - h * m[i]} ${x} ${v}`; }).join(" "), y };
};
/**
 * COURBE. Trait net, lueur dessous, dégradé qui s'éteint avant l'axe, dernier point cerclé. Se trace en 900 ms.
 * `axes` : graduations à gauche et dates en bas. `repere` : abscisse (0 à 1) du trait pointillé vertical, qui suit le curseur.
 */
export const Courbe: React.FC<{ w: number; h: number; points: number[]; de: number; duree?: number; min?: number; max?: number; ys?: [number, string][]; xs?: string[]; epais?: number; couleur?: string; repere?: number; point?: boolean; avant?: number[]; taille?: number }> = ({ w, h, points, de, duree = 27, min, max, ys, xs, epais = 6, couleur, repere, point = true, avant, taille = 22 }) => {
  const f = useF(), charte = useCharte(), id = `cb${useId().replace(/[^a-z0-9]/gi, "")}`, c = couleur ?? (charte.accent === "#ee3d33" ? "#cf1739" : charte.accent);
  const g = ys ? taille * 4 : 0, b = xs ? taille * 2.3 : 0, W = w - g - (point ? 18 : 0), H = h - b, mn = min ?? Math.min(...points), mx = max ?? Math.max(...points), Y = (v: number) => H - ((v - mn) / (mx - mn || 1)) * H;
  const pt = points.map((v, i) => [g + (i / (points.length - 1)) * W, Y(v)] as const), k = lisse(pt), u = p(f, de, duree, E.doux), xf = g + W * u, r = repere === undefined ? null : g + W * repere, fin = p(f, de + duree - 4, 8), xb = (i: number) => g + (i / ((xs?.length ?? 2) - 1)) * W;
  return (
    <svg width={w} height={h} style={{ overflow: "visible", display: "block", ...base }}>
      <defs>
        <linearGradient id={`${id}g`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={c} stopOpacity=".26" /><stop offset=".55" stopColor={c} stopOpacity=".1" /><stop offset="1" stopColor={c} stopOpacity="0" /></linearGradient>
        <filter id={`${id}f`} x="-10%" y="-60%" width="120%" height="260%"><feGaussianBlur stdDeviation={epais * 1.5} /></filter>
        <clipPath id={`${id}c`}><rect x={g - 10} y={-60} width={u > 0.002 ? xf - g + 10 : 0} height={h + 120} /></clipPath>
      </defs>
      {ys?.map(([v, t], i) => <g key={t} opacity={p(f, de - 6 + i, 8)}><text x={g - taille * 0.95} y={Y(v) + taille * 0.34} textAnchor="end" fontSize={taille} fontWeight={500} fill="#85848b">{t}</text><line x1={g} x2={g + W} y1={Y(v)} y2={Y(v)} stroke={i ? "#ececef" : "#dedee2"} strokeWidth={i ? 1.5 : 2.5} strokeDasharray={i ? "2 9" : undefined} strokeLinecap="round" /></g>)}
      {xs?.map((t, i) => <text key={t} x={xb(i)} y={h - taille * 0.25} textAnchor={i === 0 ? "start" : i === xs.length - 1 ? "end" : "middle"} fontSize={taille} fontWeight={500} fill="#85848b" opacity={p(f, de - 4 + i * 1.5, 8)}>{t}</text>)}
      {avant ? <path d={lisse(avant.map((v, i) => [g + (i / (avant.length - 1)) * W, Y(v)] as const)).d} fill="none" stroke="#b3b2b9" strokeWidth={epais * 0.55} strokeDasharray="3 10" strokeLinecap="round" opacity={p(f, de, 14)} /> : null}
      <g clipPath={`url(#${id}c)`}><path d={`${k.d} L${g + W} ${H} L${g} ${H}Z`} fill={`url(#${id}g)`} opacity={p(f, de + 5, 18)} /><path d={k.d} fill="none" stroke={c} strokeWidth={epais * 1.6} opacity={0.34} filter={`url(#${id}f)`} transform={`translate(0 ${epais})`} /><path d={k.d} fill="none" stroke={c} strokeWidth={epais} strokeLinecap="round" strokeLinejoin="round" /></g>
      {r !== null ? <><line x1={r} x2={r} y1={k.y(r) + epais * 2.4} y2={H} stroke={alpha(c, 0.55)} strokeWidth="2.5" strokeDasharray="7 8" strokeLinecap="round" /><circle cx={r} cy={k.y(r)} r={epais * 3} fill="#fff" stroke={alpha(c, 0.4)} strokeWidth={epais * 0.42} /><circle cx={r} cy={k.y(r)} r={epais * 1.7} fill={c} /></>
        : point && u > 0 ? <><circle cx={xf} cy={k.y(xf)} r={epais * (2.5 + 0.35 * Math.sin(f / 6)) * fin} fill={alpha(c, 0.17)} /><circle cx={xf} cy={k.y(xf)} r={epais * 1.5} fill={c} stroke="#fff" strokeWidth={epais * 0.55 * fin} /></> : null}
    </svg>
  );
};
/** Huit bâtonnets arrondis qui montent, du clair au franc. Pour une ligne de liste. */
export const Batonnets: React.FC<{ h: number; valeurs: number[]; de?: number; couleur?: string; large?: number }> = ({ h, valeurs, de = -99, couleur = "#22996a", large = 10 }) => {
  const f = useF(), M = Math.max(...valeurs);
  return <div style={{ display: "flex", alignItems: "flex-end", gap: large * 0.75, height: h }}>{valeurs.map((v, i) => <span key={i} style={{ width: large, height: Math.max(large, (v / M) * h) * p(f, de + i * 1.2, 11), borderRadius: 5, background: couleur, opacity: mix(0.5, 1, i / (valeurs.length - 1)) }} />)}</div>;
};
/** Histogramme : une seule barre franche, les autres pâles ; valeur au-dessus, libellé dessous. */
export const Barres: React.FC<{ w: number; h: number; valeurs: number[]; noms: string[]; textes?: string[]; actif: number; de: number; taille?: number; large?: number; couleur?: string }> = ({ w, h, valeurs, noms, textes, actif, de, taille = 22, large, couleur }) => {
  const f = useF(), c = couleur ?? useCharte().accent, M = Math.max(...valeurs), H = h - taille * 1.9 - (textes ? taille * 1.7 : 0), L = large ?? (w / valeurs.length) * 0.5;
  return <div style={{ display: "flex", width: w, height: h, alignItems: "flex-end", justifyContent: "space-between" }}>{valeurs.map((v, i) => { const t = p(f, de + i * 1.6, 16), on = Math.max(0, 1 - Math.abs(actif - i)); return (
    <div key={i} style={{ width: w / valeurs.length, display: "flex", flexDirection: "column", alignItems: "center" }}>
      {textes ? <span style={{ fontSize: taille, fontWeight: 600, height: taille * 1.7, color: melange("#8a8990", C.encre, on), opacity: t }}>{textes[i]}</span> : null}
      <div style={{ width: L, height: Math.max(6, (v / M) * H * t), borderRadius: Math.min(12, L * 0.18), background: melange(c, "#ffffff", 0.7 * (1 - on)), boxShadow: on > 0.5 ? `0 12px 22px -8px ${alpha(c, 0.5)}` : undefined }} />
      <span style={{ fontSize: taille, fontWeight: 500, height: taille * 1.9, display: "flex", alignItems: "flex-end", color: "#85848b" }}>{noms[i]}</span>
    </div>); })}</div>;
};
/** ANNEAU à segments séparés. `sorti` : segment qui se détache (0 à 1 par `ecart`). Le centre porte le total. */
export const Anneau: React.FC<{ taille: number; epais?: number; parts: { v: number; c: string }[]; de: number; sorti?: number; ecart?: number; children?: React.ReactNode }> = ({ taille, epais = taille * 0.15, parts, de, sorti, ecart = 1, children }) => {
  const f = useF(), S = parts.reduce((a, b) => a + b.v, 0), R = taille / 2, u = p(f, de, 26, E.arrivee); let a = -90;
  const P = (r: number, g: number) => `${R + r * Math.cos((g * Math.PI) / 180)} ${R + r * Math.sin((g * Math.PI) / 180)}`;
  return <div style={{ position: "relative", width: taille, height: taille, flexShrink: 0 }}><svg width={taille} height={taille} style={{ overflow: "visible" }}>{parts.map((s, i) => {
    const d = (s.v / S) * 360 * u, j = 340 / taille, a0 = a + j, a1 = Math.max(a0 + 0.1, a + d - j), m = ((a0 + a1) / 2) * (Math.PI / 180), e = sorti === i ? ecart * taille * 0.035 : 0; a += d;
    const L = a1 - a0 > 180 ? 1 : 0; return <path key={i} d={`M${P(R, a0)} A${R} ${R} 0 ${L} 1 ${P(R, a1)} L${P(R - epais, a1)} A${R - epais} ${R - epais} 0 ${L} 0 ${P(R - epais, a0)}Z`} fill={s.c} stroke={s.c} strokeWidth="3" strokeLinejoin="round" transform={`translate(${Math.cos(m) * e} ${Math.sin(m) * e})`} />; })}</svg>
    <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>{children}</div></div>;
};
/** Bande de répartition en segments soudés. */
export const Bande: React.FC<{ w: number; h?: number; parts: { v: number; c: string }[]; de: number }> = ({ w, h = 14, parts, de }) => {
  const f = useF(), S = parts.reduce((a, b) => a + b.v, 0);
  return <div style={{ width: w * p(f, de, 24), height: h, borderRadius: h, overflow: "hidden", display: "flex", gap: 3 }}>{parts.map((s, i) => <span key={i} style={{ width: (s.v / S) * w, flexShrink: 0, background: s.c }} />)}</div>;
};
/** Barre de niveau : piste claire, remplissage en dégradé, seuil éventuel. */
export const Niveau: React.FC<{ w: number; h?: number; v: number; de: number; couleurs?: readonly [string, string]; seuil?: number }> = ({ w, h = 14, v, de, couleurs, seuil }) => {
  const f = useF(), c = useCharte().accent, [a, b] = couleurs ?? [melange(c, "#ffffff", 0.18), c];
  return <div style={{ position: "relative", width: w, height: h, borderRadius: h, background: "#efeff2", boxShadow: "inset 0 1px 2px rgba(24,24,32,.07)" }}><div style={{ width: Math.max(h, w * v * p(f, de, 20)), height: h, borderRadius: h, background: `linear-gradient(90deg,${a},${b})`, boxShadow: "inset 0 1px 0 rgba(255,255,255,.35)" }} />{seuil !== undefined ? <span style={{ position: "absolute", left: w * seuil, top: -6, bottom: -6, width: 3, borderRadius: 3, background: "#b9b8bf", boxShadow: "0 0 0 2.5px #fff" }} /> : null}</div>;
};
/** Case à cocher : se remplit, puis la coche se trace. `t` de 0 à 1. */
export const Coche: React.FC<{ t: number; taille?: number; couleur?: string; rond?: boolean }> = ({ t, taille = 34, couleur = C.encre, rond }) => (
  <div style={{ width: taille, height: taille, borderRadius: rond ? taille : taille * 0.28, background: "#fff", boxShadow: `inset 0 0 0 2px #d6d5da, 0 1px 2px rgba(24,24,32,.05)`, position: "relative", flexShrink: 0 }}>
    {t > 0 ? <div style={{ position: "absolute", inset: 0, borderRadius: "inherit", background: couleur, display: "grid", placeItems: "center", transform: `scale(${mix(0.5, 1, Math.min(1, t * 1.8))})`, opacity: Math.min(1, t * 3), boxShadow: "inset 0 1px 0 rgba(255,255,255,.25)" }}><svg width={taille * 0.62} height={taille * 0.62} viewBox="0 0 24 24"><path d="M4.500 12.8l5 5L19.500 7" pathLength={1} fill="none" stroke="#fff" strokeWidth="3.900" strokeLinecap="round" strokeLinejoin="round" strokeDasharray={`${Math.max(0, (t - 0.35) / 0.65)} 2`} /></svg></div> : null}
  </div>
);
/** Fait : rond noir coché. En cours : arc qui tourne. À venir : anneau pointillé. */
export const Avancee: React.FC<{ debut: number; fin: number; taille?: number }> = ({ debut, fin, taille = 42 }) => {
  const f = useF(), a = useCharte().accent, on = p(f, debut, 6), ok = p(f, fin, 9);
  return <div style={{ position: "relative", width: taille, height: taille, flexShrink: 0 }}>
    {on < 1 ? <svg viewBox="0 0 42 42" width={taille} style={{ position: "absolute", inset: 0, opacity: 1 - on }}><circle cx="21" cy="21" r="16" fill="none" stroke="#d3d2d8" strokeWidth="3" strokeDasharray="3.200 5.180" strokeLinecap="round" /></svg> : null}
    {on > 0 && ok < 1 ? <svg viewBox="0 0 42 42" width={taille} style={{ position: "absolute", inset: 0, opacity: on * (1 - ok), transform: `rotate(${((f - debut) * 13) % 360}deg)` }}><circle cx="21" cy="21" r="16" fill="none" stroke={alpha(a, 0.16)} strokeWidth="4" /><circle cx="21" cy="21" r="16" fill="none" stroke={a} strokeWidth="4" strokeLinecap="round" strokeDasharray="34 200" /></svg> : null}
    {ok > 0 ? <div style={{ position: "absolute", inset: 1, borderRadius: 99, background: "linear-gradient(180deg,#36363b,#101012)", display: "grid", placeItems: "center", transform: `scale(${mix(0.4, 1, ok)})`, opacity: Math.min(1, ok * 2.5), boxShadow: "inset 0 1px 0 rgba(255,255,255,.25), 0 4px 9px -3px rgba(0,0,0,.4)" }}><Check size={taille * 0.52} color="#fff" strokeWidth={3.5} /></div> : null}
  </div>;
};
/** Bouton. `principal` : accent en relief. */
export const Bouton: React.FC<{ h?: number; principal?: boolean; appui?: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ h = 60, principal, appui = 0, children, style }) => {
  const a = useCharte().accent;
  return <div style={{ height: h, padding: `0 ${h * 0.44}px`, borderRadius: h * 0.32, display: "inline-flex", alignItems: "center", gap: h * 0.16, fontWeight: 600, fontSize: h * 0.42, letterSpacing: "-0.02em", whiteSpace: "nowrap", transform: `scale(${1 - 0.05 * appui})`, ...(principal ? { color: "#fff", background: `linear-gradient(180deg,${melange(a, "#ffffff", 0.14)},${a})`, boxShadow: `inset 0 1.5px 0 rgba(255,255,255,.32), 0 0 0 1px ${alpha(a, 0.9)}, 0 ${h * 0.2}px ${h * 0.4}px -${h * 0.12}px ${alpha(a, 0.6)}` } : { background: "#fff", boxShadow: OMBRE.pouce }), ...style }}>{children}</div>;
};
/** Contenu qui attend : barres grises, balayées par une lueur, remplacées par le vrai contenu à `de`. Référence 5 à 27 s. */
/** Squelette gris posé à la place exacte du contenu qui arrive (réf. 5) : une carte n'est jamais blanche en attendant. `t` : avancée du vrai contenu. `formes` : [x, y, largeur, hauteur], x négatif = depuis la droite. */
export const Fantome: React.FC<{ t: number; formes: readonly (readonly [number, number, number, number])[] }> = ({ t, formes }) => {
  const f = useF(), b = ((f * 4) % 130) - 15;
  return t >= 1 ? null : <div style={{ position: "absolute", inset: 0, opacity: Math.max(0, 1 - t * 1.6), pointerEvents: "none" }}>{formes.map(([x, y, w, h], i) => <span key={i} style={{ position: "absolute", ...(x < 0 ? { right: -x } : { left: x }), top: y, width: w, height: h, borderRadius: Math.min(h / 2, 14), background: `linear-gradient(100deg,#ededf0 ${b - 18}%,#f8f8fa ${b}%,#ededf0 ${b + 18}%)` }} />)}</div>;
};
export const Attente: React.FC<{ de: number; lignes?: number[]; h?: number; style?: React.CSSProperties; children: React.ReactNode }> = ({ de, lignes = [0.5, 0.85, 0.65], h = 18, style, children }) => {
  const f = useF(), t = p(f, de, 9);
  return <div style={{ position: "relative", ...style }}><div style={{ opacity: t, filter: t < 0.97 ? `blur(${(1 - t) * 9}px)` : undefined, transform: `translateY(${(1 - t) * 8}px)` }}>{children}</div>
    {t < 1 ? <div style={{ position: "absolute", inset: 0, opacity: 1 - t }}>{lignes.map((l, i) => <div key={i} style={{ width: `${l * 100}%`, height: h, borderRadius: 8, marginBottom: h * 0.8, background: `linear-gradient(90deg,#ececef 0%,#f8f8fa ${((f * 5 + i * 12) % 140) - 20}%,#ececef ${((f * 5 + i * 12) % 140) + 14}%)` }} />)}</div> : null}</div>;
};
