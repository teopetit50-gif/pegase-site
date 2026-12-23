import React from "react";
import { AbsoluteFill } from "remotion";
import { appui, Carte, chemin, Defile, Etat, Etiquette, Forme, Guide, mele, passe, plonge, Titres, trajet } from "../../kit/Suite";
import { arrive, borne, Clair, Curseur, Depart, Plan, Rond } from "../extrait/base";
import { Appel, Promesse } from "../film/final";
import { RETARD } from "../film/pieces";
import { Horloge, useT } from "../travail/base";
import { Accueil, Ajouter, Avatar, Bande, Compte, COTE, Descend, DOUX, Facture, HP, NOM as MAYA, Porte, RANG, TEXTE, Toutes, Trait } from "./pieces";

/**
 * FILM 8 · « L'ENTREPRISE GRANDIT. » Le texte : textes/8-l-entreprise-grandit.md. Le rythme : REGLES.md, § 0.
 * Une seule carte du début à la fin. Elle grandit avec l'entreprise : un nom, son équipe, deux sociétés, trois, un groupe, puis de nouveau un nom.
 * `t` : images à 30 i/s. Une noire = 15 images (120 à la minute) ; chaque plan commence sur une noire.
 * L'orange ne va qu'à ce qui vient d'arriver : Maya, Alpes Distribution, une ligne de plus, une troisième, Holding.
 */
export const F = { maison: 0, maya: 45, compte: 105, bouton: 148, combien: 180, rien: 240, forfait: 285, alpes: 360, deux: 420, ici: 480, menu: 537, garde: 600, troisieme: 717, tout: 777, holding: 870, meme: 945, logo: 1005, appel: 1095, fin: 1190 };
export const IMAGES = F.fin;
const N = 9999, forme = (x: number, y: number, l: number, h: number, r: number): Forme => ({ x, y, l, h, r });

/* ── Les formes de la carte ── */
const NOM = forme(220, 296, 840, 128, 64), Z = 1.3, PX = 640 - 270 * Z, PERS = forme(PX, 130, 540 * Z, HP * Z, 16), PLUS = { ...PERS, h: (HP + RANG) * Z }, RIEN = forme(300, 168, 680, 400, 44);
const MAISON = forme(46, 296, 574, 116, 58), ALPES = forme(660, 296, 574, 116, 58), PORTE1 = forme(82, 146, 500, 480, 20), PORTE2 = forme(698, 146, 500, 480, 20);
const FEN = forme(208, 132, 864, 564.8, 9), ATTEND = forme(1036, 330, 230, 50, 25), ligne = (y: number) => forme(FEN.x + 8, FEN.y + y * 0.8, 146 * 0.8, 24.6, 6);
const GRANDE = forme(140, 130, 1000, 1312, 12), FACTURE = forme(421, 130, 436.8, 573, 6), DISQUE = forme(444, 164, 392, 392, 196);
/* ── Les deux plongées : sur le bouton, puis sur le menu « Sociétés ». La seconde met la fenêtre à x = 560 et laisse la gauche à la phrase. ── */
const S = 4.6875, CX = FEN.x + 80 / S, CY = FEN.y + 543.4 * 0.8 + 20 / S, dedans = (x: number, y: number, l: number, h: number, r: number) => forme(CX + (x - 640) / S, CY + (y - 360) / S, l / S, h / S, r / S), dehors = (f: Forme) => forme(640 + (f.x - CX) * S, 360 + (f.y - CY) * S, f.l * S, f.h * S, f.r * S);
const grossi = (s: React.CSSProperties) => Number(/scale\(([^)]+)\)/.exec(String(s.transform))![1]);
const L2 = ligne(528), L3 = ligne(559.75), L2P = dehors(L2);

/* ── Les instants ── */
const FRAPPE = 119, PRET = FRAPPE + MAYA.length * 2 + 1, CLIC = 159, SORT = 167, SAMAYA = 173, DEMANDE = 222, POSE2 = F.menu + 17, OUVRE = F.garde - 3, ENTIERE = 677, PLIE = F.troisieme - 4, POSE3 = 742, REMONTE = F.tout - 6;
const VOIT = [808, 825, 842], RANGEES = [[0, 1, 3], [2, 5, 6], [4]], TROIS = [42, 447, 852].map((x) => forme(x, 548, 386, 80, 40)), PRIX = forme(PX + 540 * Z - 52, 130 + (166 + 4.5 * RANG) * Z - 40, 236, 80, 40);

/** « Elle garde son nom, ses numéros, son en-tête. » : trois morceaux ; celui qu'on dit est orange. */
const MORCEAUX = [F.garde + 3, F.garde + 29, F.garde + 54];
const Garde: React.FC<{ t: number }> = ({ t }) => { const fin = PLIE - 1; if (t < F.garde || t > fin + 8) return null; let k = 0; return <div style={{ position: "absolute", left: 0, width: 1280, top: 48.5, height: 59, display: "flex", alignItems: "center", justifyContent: "center", gap: 41 * 0.235, fontSize: 41, fontWeight: 520, letterSpacing: "-.045em", whiteSpace: "nowrap", color: "#111214", clipPath: "inset(-6% 0 -6% 0)" }}>
  {["Elle garde son nom,", "ses numéros,", "son en-tête."].map((m, p) => m.split(" ").map((w, i) => { const d = MORCEAUX[p] + i * 2, a = arrive(t, d, 9), q = borne((t - fin + 5 - k++ * 0.4) / 6), vif = t >= MORCEAUX[p] && t < (MORCEAUX[p + 1] ?? N) && !(p === 0 && i < 2); return <span key={m + w} style={{ display: "inline-block", color: vif ? "#ee6f26" : undefined, transform: `translateY(${((1 - a) * 1.25 - q * q * 1.35) * 41}px) rotate(${(1 - a) * 5}deg)`, opacity: Math.min(borne((t - d + 0.5) / 2), 1 - borne((q - 0.55) / 0.45)) }}>{w}</span>; }))}</div>; };
const Omega: React.FC<{ f: Forme; o: number; dy: number }> = ({ f, o, dy }) => o <= 0 ? null : <div style={{ position: "absolute", left: 0, top: 0, transform: `translate(${f.x}px,${f.y + dy}px)`, width: f.l, height: f.h, display: "flex", alignItems: "center", justifyContent: "center", gap: 17, fontSize: 50, fontWeight: 560, letterSpacing: "-.045em", color: "#111214", opacity: o }}><Rond r={29} signe="#fff" />Omega</div>;

export const Grandit: React.FC = () => <Clair.Provider value={true}><Depart.Provider value={-RETARD}><AbsoluteFill style={{ background: "#fff" }}>
  <Film />
  <Horloge i={(t) => { const n = t - F.logo + 1396; return n < 1453 ? n : n + 4; }}><Promesse lignes={[[["Changez", 1416.6], ["de", 1420.6], ["taille.", 1424]], [["Pas", 1431], ["de", 1434.4], ["logiciel.", 1437.4]]]} /></Horloge>
  <Horloge i={(t) => { const n = t - F.appel + 1490; return n < 1526 ? n : n < 1551 ? 1526 : n - 25; }}><Appel /></Horloge>
  <Dernier />
</AbsoluteFill></Depart.Provider></Clair.Provider>;

/** Le curseur vient appuyer sur « appel offert », par-dessous, sans passer sur la phrase. */
const Dernier: React.FC = () => { const t = useT(), A = F.appel; if (t < A + 26 || t > F.fin - 24) return null; const [x, y] = chemin(t, [[0, 0, 860, 760], [A + 26, A + 44, 716, 379]]); return <Plan de={-N} a={N} fond="transparent"><div style={{ position: "absolute", inset: 0, opacity: 1 - borne((t - F.fin + 32) / 8) }}><Curseur x={x} y={y} k={0.7 * (1 - 0.14 * appui(t, A + 48))} /></div></Plan>; };

const Film: React.FC = () => {
  const t = useT(); if (t >= F.logo) return null;
  const f = trajet(t, [[0, NOM], [F.maya - 3, PERS], [SAMAYA - 3, PLUS], [F.rien, RIEN], [F.forfait - 3, PLUS], [F.alpes - 3, MAISON], [F.deux - 3, PORTE1], [F.ici - 3, FEN], [F.holding - 3, NOM]]);
  const g = trajet(t, [[0, { ...ALPES, x: 1340 }], [F.alpes + 12, ALPES], [F.deux - 3, PORTE2], [F.ici - 3, ATTEND], [F.menu, L2]]);
  const h = trajet(t, [[0, { ...dedans(1300, 0, 520, 0, 40), y: L3.y - 1.2, h: 27 }], [POSE3 - 15, L3]]), doc = trajet(t, [[0, L2P], [OUVRE, GRANDE], [ENTIERE, FACTURE], [PLIE, L2P]]);
  const fin = passe(t, F.logo - 15), disque = mele(NOM, DISQUE, fin), or = borne((t - F.logo + 15) / 4), c = t >= F.logo - 15 ? disque : f;
  const vue = t < 100 ? plonge(t, -30, 3, 452, 360, 3.1) : t < 200 ? plonge(t, F.bouton, SORT, PX + 464 * Z, 130 + 84 * Z, 3.1) : t < 400 ? plonge(t, DEMANDE, F.rien, PRIX.x + 118, PRIX.y + 40, 4.7) : plonge(t, F.menu, REMONTE, CX, CY, S), z = grossi(vue), pres = t > 400 ? borne((z - 1) / 2) : 0;
  const colonne = t < POSE2 ? 1 : t < POSE3 ? 2 : 3, menu = Math.max(1 - borne((t - OUVRE - 1) / 5), borne((t - PLIE - 7) / 5));
  const clics = appui(t, 35) + appui(t, CLIC) + appui(t, 456) + appui(t, 476) + appui(t, F.garde - 5);
  const K: [number, number, number, number][] = [[0, 0, 1110, 780], [8, 29, 962, 404], [F.maya, F.maya + 14, 1240, 800], [128, 146, PX + 503 * Z, 130 + 97 * Z], [SORT + 6, SORT + 24, 1220, 800], [434, 435, 470, 780], [438, 454, 474, 552], [458, 474, 1090, 552], [F.ici - 2, F.ici + 14, 1240, 800], [F.menu + 20, F.menu + 21, dedans(1010, 800, 0, 0, 0).x, dedans(0, 800, 0, 0, 0).y], [F.menu + 26, F.garde - 7, dedans(1112, 356, 0, 0, 0).x, dedans(0, 356, 0, 0, 0).y], [OUVRE + 2, OUVRE + 3, 0, 900]];
  const [mx, my] = chemin(t, K), lettres = Math.max(0, Math.min(MAYA.length, Math.floor((t - FRAPPE) / 2) + 1));
  /* Maya arrive en étiquette, puis entre dans le champ */
  const m = trajet(t, [[0, forme(1330, 300, 300, 72, 36)], [74, forme(954, 300, 300, 72, 36)], [F.compte + 3, forme(PX + 26 * Z, 130 + 62 * Z, 376 * Z, 44 * Z, 10)]]), me = 1 - borne((t - F.compte - 9) / 4);
  const gris = (de: number, a: number) => borne((t - de) / 4) * (1 - borne((t - a) / 4)), nu = Math.max(1 - borne((t - F.maya + 1) / 4), gris(F.alpes, F.deux - 2), gris(F.holding + 2, F.logo - 40)), fond = or > 0 ? `rgb(${255 - 8 * or},${255 - 140 * or},${255 - 205 * or})` : nu > 0.5 ? COTE : "#fff";
  const roule = passe(t, F.meme + 19), prix = (() => { const e = passe(t, F.combien + 5) * (1 - passe(t, F.rien - 2)); return e <= 0.01 ? null : { e, f: { ...PRIX, x: PRIX.x - (1 - e) * 40, l: 80 + (PRIX.l - 80) * e } }; })();
  return <Plan de={-N} a={N}>
    <div style={{ ...vue, opacity: menu }}>
      {TROIS.map((p, k) => { const e = passe(t, F.holding + 13 + k * 5), r = passe(t, F.meme - 3 + k * 4), v = e * (1 - r), X = p.x + p.l / 2; if (e <= 0 || r >= 0.98) return null; const q = mele(forme(NOM.x + 230, NOM.y + 24, 380, 80, 40), p, v); return <React.Fragment key={k}><Descend x1={640} y1={NOM.y + 128} x2={X} y2={p.y} p={v} q={((t - F.holding - 20 - k * 5) / 17) % 1} /><Carte f={q} fond={COTE} o={borne(v * 5)}><Bande f={q} quoi={(["l1", "l2", "l3"] as const)[k]} etat={3} max={71} dx={0.1} /></Carte></React.Fragment>; })}
      <Carte f={c} fond={fond} trait={(1 - or) * (1 - pres)} ombre={(1 - or) * (1 - pres) * (t < 400 ? 1 - 0.85 * borne((z - 1) / 2) : 1)}>
        <Etat t={t} de={-9} a={F.maya + 1}><Bande f={f} quoi="nom" etat={1} dx={0.12} l={134} max={128} /><Compte f={f} t={t} de={10} vers={4} mot="personnes" /></Etat>
        <Etat t={t} de={F.maya + 4} a={F.rien + 3}><Ajouter f={f} t={t} de={F.maya + 7} lettres={t >= SORT + 7 ? 0 : lettres} barre={t > FRAPPE - 8 && t < PRET + 3} pret={t >= PRET && t < SORT + 7} ajoute={t >= CLIC + 2 && t < SORT + 7} appui={appui(t, CLIC)} maya={SAMAYA + 2} /></Etat>
        <Etat t={t} de={F.rien + 7} a={F.forfait + 1}><div style={{ position: "absolute", left: 0, top: 0, transform: `translate(${f.x}px,${f.y}px)`, width: f.l - 50, height: f.h, display: "grid", placeItems: "center", fontSize: 212, fontWeight: 560, letterSpacing: "-.055em", color: "#111214" }}>Rien</div></Etat>
        <Etat t={t} de={F.forfait + 5} a={F.alpes + 1}><Toutes f={f} t={t} de={F.forfait + 14} pas={7} /></Etat>
        <Etat t={t} de={F.alpes + 4} a={F.deux + 1}><Bande f={f} quoi="l1" etat={2} /></Etat>
        <Etat t={t} de={F.deux + 4} a={F.ici + 1}><Porte f={f} t={t} quoi="l1" qui="alice" ouvre={F.deux + 5} de={F.deux + 15} /></Etat>
        <Etat t={t} de={F.ici + 5} a={F.holding + 1}><Accueil f={f} t={t} groupe={t > F.menu + 20} colonne={colonne} de={t > F.menu + 20 ? REMONTE + 6 : F.ici + 9} trait={pres}>
          <Trait x={12} y={529} l={166} h={28.5} p={passe(t, POSE2 + 4)} o={1 - borne((t - F.garde - 6) / 3)} />{t > F.garde + 10 && <Trait x={12} y={561} l={166} h={28.5} p={passe(t, POSE3 + 3)} o={1 - borne((t - REMONTE - 16) / 4)} />}
          {VOIT.map((d, k) => <React.Fragment key={d}><Trait x={12} y={497.5 + k * 31.75} l={166} h={28.5} p={passe(t, d)} o={1 - borne((t - (VOIT[k + 1] ?? N)) / 4)} />{RANGEES[k].map((r, j) => <Trait key={r} x={197} y={156 + r * 44} l={880} h={40} p={passe(t, d + 2 + j * 2)} o={1 - borne((t - (VOIT[k + 1] ?? N)) / 4)} r={4} />)}</React.Fragment>)}</Accueil></Etat>
        <Etat t={t} de={F.holding + 6} a={F.logo - 14}><div style={{ opacity: 1 - borne((roule - 0.3) / 0.4), transform: `translateY(${-roule * 70}px)` }}><Bande f={f} quoi="nom" etat={3} dx={0.12} l={134} max={128} /><Compte f={f} t={t} de={F.holding + 14} vers={3} mot="sociétés" /></div><Omega f={f} o={borne((roule - 0.35) / 0.4)} dy={(1 - roule) * 70} /></Etat>
        {fin > 0 && <div style={{ position: "absolute", left: 0, top: 0, transform: `translate(${640 - 54}px,${360 - 54}px) scale(${(0.5 + 0.5 * fin) * 196 / 54})` }}><Rond r={54} signe="#fff" fond="transparent" /></div>}
      </Carte>
      {/* l'étiquette de la société rachetée : elle devient une carte de connexion, puis une ligne du menu */}
      {t > F.alpes + 8 && t < POSE2 + 4 && <Carte f={g} fond={t > F.deux && t < F.ici ? "#fff" : COTE} o={1 - borne((t - POSE2) / 4)} ombre={1 - borne((t - F.menu - 5) / 6)} trait={1 - borne((t - F.menu - 5) / 6)}>
        <Etat t={t} de={-9} a={F.deux + 1}><Bande f={g} quoi="l2" etat={2} /></Etat>
        <Etat t={t} de={F.deux + 4} a={F.ici + 1}><Porte f={g} t={t} quoi="l2" qui="a.morel" ouvre={F.deux + 8} de={F.deux + 35} /></Etat>
        <Etat t={t} de={F.ici + 4} a={N}><Bande f={g} quoi="l2" etat={2} /></Etat></Carte>}
      {t > POSE3 - 16 && t < POSE3 + 4 && <Carte f={h} fond={COTE} o={1 - borne((t - POSE3) / 4)} ombre={1 - borne((t - POSE3 + 9) / 6)} trait={1 - borne((t - POSE3 + 9) / 6)}><Bande f={h} quoi="l3" etat={3} /></Carte>}
      {/* Maya, puis ce qu'elle coûte */}
      {t > 72 && me > 0 && <Carte f={m} o={me} ombre={1 - borne((t - F.compte - 4) / 5)}><div style={{ position: "absolute", left: 0, top: 0, transform: `translate(${m.x + 14}px,${m.y}px)`, height: m.h, display: "flex", alignItems: "center", gap: 14, fontSize: 24, fontWeight: 500, letterSpacing: "-.02em", color: TEXTE, whiteSpace: "nowrap" }}><Avatar i="MM" vif d={44} />{MAYA}<span style={{ fontSize: 19, color: DOUX, fontWeight: 400, opacity: 1 - borne((t - F.compte - 3) / 3) }}>lundi</span></div></Carte>}
      {prix && <Carte f={prix.f} o={borne(prix.e * 5)}><div style={{ position: "absolute", left: 0, top: 0, transform: `translate(${prix.f.x + 28}px,${prix.f.y}px)`, height: 80, display: "flex", alignItems: "center", gap: 10, fontSize: 31, fontWeight: 500, letterSpacing: "-.03em", color: TEXTE, whiteSpace: "nowrap" }}>+<span style={{ position: "relative", width: 22, height: 40, overflow: "hidden", color: "#ee6f26", fontSize: 36, fontWeight: 600 }}>{[0, 1].map((k) => <b key={k} style={{ position: "absolute", left: 0, top: 0, lineHeight: "40px", fontWeight: 600, transform: `translateY(${(((t / 9) % 1) - k) * 40}px)` }}>?</b>)}</span>par mois</div></Carte>}
      {/* le petit carré orange : le point de « Rien. », puis d'une société à l'autre */}
      <Guide t={t} de={F.rien + 14} a={F.forfait - 4} c={42} K={[[0, 0, 1120, 120], [F.rien + 15, F.rien + 27, 846, 422]]} />
      <Guide t={t} de={VOIT[0] - 9} a={F.holding - 4} c={26} K={[[0, 0, 184, FEN.y + 511.6 * 0.8], [VOIT[1] - 6, VOIT[1], 184, FEN.y + 543.4 * 0.8], [VOIT[2] - 6, VOIT[2], 184, FEN.y + 575 * 0.8]]} />
      {VOIT.map((d, k) => <Etiquette key={d} t={t} de={d + 3} a={VOIT[k + 1] ? VOIT[k + 1] + 3 : F.holding} x={1050} y={FEN.y + (176 + 44 * RANGEES[k][0]) * 0.8} l={k === 2 ? 142 : 154}>{["3 factures", "3 factures", "1 facture"][k]}</Etiquette>)}
      <Etiquette t={t} de={F.forfait + 16} a={F.alpes} x={954} y={262} l={250} h={56}>Un forfait par société</Etiquette>
      <Etiquette t={t} de={F.forfait + 32} a={F.alpes} x={954} y={332} l={240} h={56}>Utilisateurs illimités</Etiquette>
      <Etiquette t={t} de={F.alpes + 28} a={F.deux} x={556} y={492} l={168} h={60}><span style={{ display: "flex", gap: 7, fontSize: 21 }}><Defile t={t} de={F.alpes + 34} depuis={1} vers={2} duree={14} /> sociétés</span></Etiquette>
      {my < 790 && <Curseur x={mx} y={my} k={0.78 * (1 - 0.14 * clics) * Math.pow(z, -0.72)} />}
    </div>
    {/* la ligne d'Alpes Distribution s'ouvre : c'est sa facture */}
    {t >= OUVRE && t < PLIE + 14 && <><Carte f={doc} fond={t < OUVRE + 4 || t > PLIE + 6 ? COTE : "#fff"} o={Math.min(borne((t - OUVRE + 1) / 2), 1 - borne((t - PLIE - 10) / 4))}>
      <Etat t={t} de={OUVRE - 9} a={OUVRE + 5}><Bande f={doc} quoi="l2" etat={2} /></Etat><Etat t={t} de={OUVRE + 7} a={PLIE + 4}><Facture f={doc} t={t} de={OUVRE + 9} etat={t < MORCEAUX[0] + 9 ? 0 : t < MORCEAUX[1] + 4 ? 1 : t < MORCEAUX[2] + 4 ? 2 : 3} /></Etat><Etat t={t} de={PLIE + 7} a={N}><Bande f={doc} quoi="l2" etat={2} /></Etat></Carte></>}
    <Garde t={t} />
    <Titres t={t} liste={[[0, "Voici Maison Laurent."], [F.maya, "Lundi, *Maya* arrive."], [F.compte, "Il lui faut un compte."], [F.bouton + 1, null], [F.combien, "Combien de plus par mois\u00a0?"], [DEMANDE + 1, null], [F.forfait, "Le forfait ne compte pas les personnes."], [F.alpes, "Puis vous rachetez *Alpes* *Distribution.*"], [F.deux, "D’habitude, ça fait deux logiciels."], [F.ici, "Ici, ça fait…"], [F.menu, null], [F.tout, "Vous voyez tout sur un écran."], [F.holding, "Voici *Holding* Laurent."], [F.meme, "C’est toujours le même logiciel."], [F.logo - 12, null]]} />
    <Titres t={t} x={296} y={356} c={53} liste={[[F.menu + 11, "*une* *ligne* *de* *plus.*"], [OUVRE - 2, null], [F.troisieme + 5, "Puis *une* *troisième.*"], [REMONTE - 2, null]]} />
  </Plan>;
};
