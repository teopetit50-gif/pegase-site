import React, { useId } from "react";
import { AbsoluteFill, useVideoConfig } from "remotion";
import { Forme } from "./Objets";
import { amorti, E, melange, mix, ms, p, useCharte, useF } from "./theme";

/**
 * LES TRANSITIONS, mesurées image par image (17 ms) sur les références. Voir archives/TRANSITIONS.md.
 * Trois lois : ce qui entre commence avant que ce qui sort ait fini ; un objet fait le pont ; une coupe tombe au pic de vitesse.
 */

/** Flou dans le sens du mouvement. vx, vy : vitesse en pixels par image à 60 i/s. */
export const FlouMouvement: React.FC<{ vx?: number; vy?: number; style?: React.CSSProperties; children: React.ReactNode }> = ({ vx = 0, vy = 0, style, children }) => {
  const id = `fm${useId().replace(/[^a-z0-9]/gi, "")}`, x = Math.min(60, Math.abs(vx) * 0.25), y = Math.min(60, Math.abs(vy) * 0.25), actif = x > 0.6 || y > 0.6;
  return (<>
    {actif ? <svg width="0" height="0" style={{ position: "absolute" }}><filter id={id} x="-25%" y="-25%" width="150%" height="150%"><feGaussianBlur stdDeviation={`${x.toFixed(2)} ${y.toFixed(2)}`} /></filter></svg> : null}
    <div style={{ ...style, filter: actif ? `url(#${id})` : undefined }}>{children}</div>
  </>);
};

/** Vitesse numérique d'une fonction de l'image (base 30), en pixels par image à 60 i/s. */
export const vitesse = (g: (f: number) => number, f: number) => g(f + 0.25) - g(f - 0.25);

/**
 * COUPE EN VITESSE. Le plan A accélère, on coupe au pic, le plan B arrive avec le même élan et se pose.
 * sens "zoom" : poussée vers un détail. La fenêtre grossit de 8 % en 250 ms, coupe, puis la macro continue de grossir de 75 à 100 % en 700 ms.
 * Le fond du détail doit déborder du cadre de 20 % de chaque côté : il arrive réduit.
 * Rien n'est immobile au moment de la coupe : c'est ce qui la rend invisible.
 */
export const CoupeEnVitesse: React.FC<{ coupe: number; sens?: "gauche" | "droite" | "haut" | "bas" | "zoom"; elan?: number; origine?: string; avant: React.ReactNode; apres: React.ReactNode }> = ({ coupe, sens = "zoom", elan, origine = "50% 50%", avant, apres }) => {
  const f = useF(), tau = ms(100);
  if (sens === "zoom") {
    const k = elan ?? 0.08, d = ms(250), t = p(f, coupe - d, d, E.chute), s = f < coupe ? 1 + k * t : 1 - 0.25 * (1 - amorti(f, coupe - 1, ms(290)));
    return <AbsoluteFill style={{ transform: `scale(${s})`, transformOrigin: origine }}>{f < coupe ? avant : apres}</AbsoluteFill>;
  }
  const A = elan ?? 260, d = ms(230), dir = sens === "gauche" || sens === "haut" ? -1 : 1, axe = sens === "gauche" || sens === "droite" ? "X" : "Y", V = (3 * A) / d;
  const g = (q: number) => (q < coupe ? dir * A * p(q, coupe - d, d, (x) => x ** 3) : -dir * V * tau * Math.exp(-(q - coupe) / tau));
  const v = f < coupe ? vitesse((q) => dir * A * Math.max(0, (q - coupe + d) / d) ** 3, f) : (dir * V * Math.exp(-(f - coupe) / tau)) / 2;
  return <FlouMouvement vx={axe === "X" ? v : 0} vy={axe === "Y" ? v : 0} style={{ position: "absolute", inset: 0, transform: `translate${axe}(${g(f)}px)` }}>{f < coupe ? avant : apres}</FlouMouvement>;
};

/** LE MOT S'OUVRE. Les lettres s'écartent (300 ms, de plus en plus vite), puis s'effacent du centre vers les bords (170 ms). À suivre d'une <Naissance> à de + 9. */
export const MotQuiSOuvre: React.FC<{ de: number; taille: number; ecart?: number; style?: React.CSSProperties; children: string }> = ({ de, taille, ecart = 0.09, style, children }) => {
  const f = useF(), t = p(f, de, ms(470), E.chute), v = p(f, de + ms(315), ms(190), (x) => x), r = v * 62;
  if (v >= 1) return null;
  const m = `linear-gradient(90deg,#000 ${50 - r - 9}%,transparent ${50 - r}%,transparent ${50 + r}%,#000 ${50 + r + 9}%)`;
  return <div style={{ fontSize: taille, whiteSpace: "nowrap", letterSpacing: `${-0.03 + ecart * t}em`, ...(v > 0 ? { maskImage: m, WebkitMaskImage: m } : {}), ...style }}>{children}</div>;
};

/**
 * NAISSANCE D'UNE CARTE au centre de ce qui la précède. Hauteur presque fixe, largeur amortie (120 ms) : 63 % en 120 ms, 95 % en 360 ms.
 * Elle naît d'une teinte très claire, le blanc la gagne de gauche à droite en 450 ms ; son contenu suit le même balayage à partir de 200 ms.
 */
export const Naissance: React.FC<{ de: number; vers: Forme; depuis?: Partial<Forme>; teinte?: string; fond?: string; ombre?: string; style?: React.CSSProperties; children?: React.ReactNode }> = ({ de, vers, depuis, teinte, fond = "#ffffff", ombre = "0 30px 70px rgba(20,20,30,.16), 0 3px 10px rgba(20,20,30,.06)", style, children }) => {
  const f = useF(), charte = useCharte();
  if (f < de) return null;
  const a: Forme = { x: vers.x, y: vers.y, w: vers.w * 0.3, h: vers.h * 0.86, r: vers.r, ...depuis }, g = (k: keyof Forme) => (q: number) => mix(a[k], vers[k], amorti(q, de, k === "h" ? ms(90) : ms(120)));
  const w = g("w")(f), h = g("h")(f), vx = vitesse(g("w"), f) / 2 + vitesse(g("x"), f), clair = melange(teinte ?? charte.accent, fond, 0.9), b = p(f, de + ms(30), ms(420), (x) => x) * 160, c = p(f, de + ms(200), ms(360), E.jet), m = `linear-gradient(90deg,#000 ${c * 135 - 35}%,transparent ${c * 135}%)`;
  return (
    <FlouMouvement vx={vx * 0.6} style={{ position: "absolute", left: g("x")(f) - w / 2, top: g("y")(f) - h / 2, width: w, height: h, opacity: p(f, de, ms(45), (x) => x) }}>
      <div style={{ position: "absolute", inset: 0, borderRadius: g("r")(f), background: `linear-gradient(90deg,${fond} ${b - 60}%,${clair} ${b}%)`, boxShadow: ombre, overflow: "hidden", ...style }}>
        <div style={{ position: "absolute", left: "50%", top: "50%", width: vers.w, height: vers.h, transform: "translate(-50%,-50%)", ...(c < 1 ? { maskImage: m, WebkitMaskImage: m } : {}) }}>{children}</div>
      </div>
    </FlouMouvement>
  );
};

/**
 * IRIS. Un disque aux bords très flous, sans contour visible : il jaillit à la moitié de l'écran en 100 ms, puis s'élargit lentement pendant 500 ms.
 * L'objet précédent pâlit pendant les 130 ms d'avant. Le texte suivant est là, net, 80 ms après la naissance, un peu trop grand (1,2), et se pose en 300 ms.
 */
export const Iris: React.FC<{ de: number; x?: number; y?: number; children: React.ReactNode }> = ({ de, x = 960, y = 540, children }) => {
  const f = useF(), t = f - de;
  if (t <= 0) return null;
  const R = 480 * amorti(f, de, ms(40)) + (1.45 * t * 1000) / 30 + 500 * (t / ms(600)) ** 3, s = (k: number, a: number) => `rgba(0,0,0,${a}) ${(R * k).toFixed(1)}px`;
  const g = `radial-gradient(circle at ${x}px ${y}px, ${[s(0, 1), s(0.42, 0.99), s(0.62, 0.92), s(0.8, 0.75), s(1, 0.48), s(1.2, 0.22), s(1.4, 0.07), s(1.65, 0)].join(",")})`;
  return <AbsoluteFill style={{ opacity: p(f, de, ms(50), (q) => q), ...(R < 2700 ? { maskImage: g, WebkitMaskImage: g } : {}) }}>{children}</AbsoluteFill>;
};

/** CHUTE. Accélère pendant 367 ms, flou vertical, s'arrête net (aucun rebond). Ce que l'impact déclenche part 17 ms après : de + 11.5. */
export const Chute: React.FC<{ de: number; hauteur?: number; duree?: number; children: React.ReactNode }> = ({ de, hauteur = 640, duree = 11, children }) => {
  const f = useF(), g = (q: number) => -hauteur * (1 - p(q, de, duree, E.chute));
  if (f < de) return null;
  return <FlouMouvement vy={f < de + duree ? vitesse(g, f) : 0} style={{ display: "inline-block", transform: `translateY(${g(f)}px)` }}>{children}</FlouMouvement>;
};

/**
 * RELAIS PAR LE FLOU. Des cartes laissent la place à une phrase : tout se floute en 200 ms sur place, puis le papier monte lentement (650 ms) par-dessus.
 * La phrase suivante part à de + 4 (130 ms), bien avant que les cartes aient disparu. `fond` : le paysage, séparé des cartes pour que le flou ne creuse pas les bords.
 */
export const RelaisFlou: React.FC<{ de: number; papier?: string; fond?: React.ReactNode; children: React.ReactNode }> = ({ de, papier, fond, children }) => {
  const f = useF(), charte = useCharte(), t = p(f, de, ms(200), E.doux), v = p(f, de + ms(80), ms(660), E.doux), flou = t > 0.01 ? `blur(${t * 24}px)` : undefined;
  if (v >= 1) return <AbsoluteFill style={{ background: papier ?? charte.papier }} />;
  return <AbsoluteFill style={{ overflow: "hidden" }}>{fond ? <AbsoluteFill style={{ filter: flou, transform: `scale(${1 + 0.07 * Math.min(1, t * 8)})` }}>{fond}</AbsoluteFill> : null}<AbsoluteFill style={{ filter: flou, transform: `scale(${1 - 0.03 * t})` }}>{children}</AbsoluteFill><AbsoluteFill style={{ background: papier ?? charte.papier, opacity: v }} /></AbsoluteFill>;
};

/** MISE AU POINT. Une fenêtre arrive floue, inclinée et un peu plus bas, se précise en 230 ms ; le paysage derrière se floute 30 ms plus tard. Titre en mode "balaye", à la même image. `reste` : inclinaison gardée ensuite, en degrés. */
export const MiseAuPoint: React.FC<{ de: number; monte?: number; bascule?: number; reste?: number; style?: React.CSSProperties; children: React.ReactNode }> = ({ de, monte = 46, bascule = 9, reste = 0, style, children }) => {
  const f = useF(), o = p(f, de, ms(150), (x) => x), n = p(f, de, ms(230), E.jet), t = amorti(f, de, ms(130));
  if (f < de) return null;
  return <div style={{ ...style, opacity: o, filter: n < 1 ? `blur(${(1 - n) * 18}px)` : undefined, transform: `perspective(1800px) translateY(${(1 - t) * monte}px) rotateX(${reste + (1 - t) * bascule}deg) rotateZ(${reste * -0.35 - (1 - t) * 1.2}deg)` }}>{children}</div>;
};

/**
 * LE TEXTE SORT DE L'OBJET. Les mots glissent de derrière une pilule, flous puis nets (117 ms), à gauche d'abord, à droite 50 ms après.
 * L'objet peut encore être en train de rétrécir : lancer aux 85 % de son mouvement.
 */
export const AutourDe: React.FC<{ de: number; gauche?: React.ReactNode; droite?: React.ReactNode; ecart?: number; style?: React.CSSProperties; children: React.ReactNode }> = ({ de, gauche, droite, ecart = 22, style, children }) => {
  const f = useF();
  const cote = (n: React.ReactNode, d: number, s: number) => { const o = p(f, d, ms(125), (x) => x), t = amorti(f, d, ms(90)); return <span style={{ display: "inline-block", clipPath: s > 0 ? "inset(-40% -4% -40% -400%)" : "inset(-40% -400% -40% -4%)" }}><span style={{ display: "inline-block", opacity: o, filter: o < 1 ? `blur(${(1 - o) * 9}px)` : undefined, transform: `translateX(${s * (1 - t) * 60}px)` }}>{n}</span></span>; };
  return <div style={{ display: "inline-flex", alignItems: "center", gap: ecart, whiteSpace: "nowrap", ...style }}>{gauche ? cote(gauche, de, 1) : null}{children}{droite ? cote(droite, de + ms(50), -1) : null}</div>;
};

/**
 * CLIC QUI OUVRE. Pression (la tuile s'écrase à 80 % en 50 ms, liseré et anneau), puis la tuile s'étire vers le bas en couleur, à sa propre largeur ;
 * la couleur se retire vers le haut et devient l'en-tête pendant que le contenu se découvre dessous.
 * `clic` : image du clic. `tuile`, `fenetre` : formes en pixels, centre et taille. Le panneau reste étroit : c'est la caméra qui recule en même temps (E.milieu, 27 images) et fait découvrir la fenêtre autour.
 */
export const ClicQuiOuvre: React.FC<{ clic: number; tuile: Forme; fenetre: Forme; entete: number; symbole?: React.ReactNode; tete?: React.ReactNode; children?: React.ReactNode }> = ({ clic, tuile, fenetre, entete, symbole, tete, children }) => {
  const f = useF(), charte = useCharte(), appui = p(f, clic, ms(50), E.jet) - p(f, clic + ms(80), ms(70), E.jet), o = clic + ms(110), e = f < o ? 0 : amorti(f, o, ms(85)), l = f < o ? 0 : amorti(f, o + ms(60), ms(210)), rouge = f < o + ms(70) ? 1 : 1 - amorti(f, o + ms(70), ms(62)), an = p(f, clic + ms(20), ms(190), E.jet);
  const haut0 = tuile.y - tuile.h / 2, haut1 = fenetre.y - fenetre.h / 2, h = mix(tuile.h, fenetre.h, e), w = mix(tuile.w, fenetre.w, l), top = mix(haut0, haut1, l), x = mix(tuile.x, fenetre.x, l), z = Math.max(0.42, w / fenetre.w), H = Math.max(entete * z, mix(entete * z, h, rouge));
  return (<>
    {an > 0 && an < 1 ? <><div style={{ position: "absolute", left: tuile.x - tuile.w * (0.7 + 1.5 * an), top: tuile.y - tuile.w * (0.7 + 1.5 * an), width: tuile.w * (1.4 + 3 * an), height: tuile.w * (1.4 + 3 * an), borderRadius: "50%", border: `${mix(4, 1.5, an)}px solid ${charte.clic}`, opacity: 0.75 * (1 - an) }} /><div style={{ position: "absolute", left: tuile.x - tuile.w * 0.76, top: tuile.y - tuile.h * 0.76, width: tuile.w * 1.52, height: tuile.h * 1.52, borderRadius: tuile.r * 1.5, border: `6px solid ${charte.clic}`, background: charte.clic + "18", opacity: 0.55 * (1 - an) }} /></> : null}
    <FlouMouvement vy={f > o ? vitesse((q) => mix(tuile.h, fenetre.h, amorti(q, o, ms(85))), f) * 0.35 : 0} style={{ position: "absolute", left: x - w / 2, top, width: w, height: h, transform: `scale(${1 - 0.2 * appui})` }}>
      <div style={{ position: "absolute", inset: 0, borderRadius: mix(tuile.r, fenetre.r, l), overflow: "hidden", background: "#fff", boxShadow: "0 40px 90px rgba(20,20,30,.24)" }}>
        <div style={{ position: "absolute", left: 0, top: entete * z, width: fenetre.w, height: fenetre.h - entete, transformOrigin: "0 0", transform: `scale(${z})` }}>{children}</div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: H, background: charte.tuile, overflow: "hidden" }}>
          {tete ? <div style={{ position: "absolute", left: 0, top: 0, width: fenetre.w, height: entete, transformOrigin: "0 0", transform: `scale(${z})`, opacity: p(f, o + ms(230), ms(170), (q) => q) }}>{tete}</div> : null}
          <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: mix(tuile.h, entete * z, l), display: "flex", alignItems: "center", justifyContent: "center", opacity: 1 - p(f, o + ms(200), ms(130), (q) => q), transform: `scale(${mix(1, 0.6, l)})` }}>{symbole}</div>
        </div>
      </div>
    </FlouMouvement>
  </>);
};

/** Dérive résiduelle : après s'être posé, un plan continue d'avancer d'environ 0,16 % par image. Jamais d'arrêt complet. */
export const Derive: React.FC<{ de?: number; force?: number; children: React.ReactNode }> = ({ de = 0, force = 0.0016, children }) => {
  const f = useF(), { width, height } = useVideoConfig();
  return <AbsoluteFill style={{ transformOrigin: `${width / 2}px ${height / 2}px`, transform: `scale(${1 + Math.max(0, f - de) * force})` }}>{children}</AbsoluteFill>;
};
