import { Decor } from "../../kit/Decor";
import React from "react";
import { AbsoluteFill } from "remotion";
import { appui, Carte, chemin, Etat, Forme, Guide, mele, passe, plonge, Titres, trajet } from "../../kit/Suite";
import { arrive, borne, Clair, Curseur, Depart, O, Plan, Rond } from "../extrait/base";
import { RETARD } from "../film/pieces";
import { Horloge, useT } from "../travail/base";
import { AppelV, PromesseV, YA, YL } from "./fin";
import { Accueil, Ajouter, Avatar, Bande, Compte, COTE, Descend, Facture, HP, LARGEUR, LF, Montree, NOM as MAYA, Pastille, Porte, RANG, RANGEE, TEXTE, Toutes, Trait } from "./pieces";

/**
 * FILM 8 · « L'ENTREPRISE GRANDIT. », EN HAUTEUR (1080 × 1920). Mêmes phrases, mêmes instants que `../grandit` ; seules la place et la taille changent (REGLES.md, § 10).
 * Le texte : textes/8-l-entreprise-grandit.md. Le rythme : REGLES.md, § 0.
 * Une seule carte du début à la fin. Elle grandit avec l'entreprise : un nom, son équipe, deux sociétés, trois, un groupe, puis de nouveau un nom.
 * `t` : images à 30 i/s. Une noire = 15 images (120 à la minute) ; chaque plan commence sur une noire.
 * L'orange ne va qu'à ce qui vient d'arriver : Maya, Alpes Distribution, une ligne de plus, une troisième, Holding.
 */
export const F = { maison: 0, maya: 45, compte: 105, bouton: 148, combien: 180, rien: 240, forfait: 300, alpes: 375, deux: 435, ici: 510, menu: 567, garde: 630, troisieme: 747, tout: 807, holding: 900, meme: 975, logo: 1035, appel: 1125, fin: 1215 };
export const IMAGES = F.fin;
const N = 9999, forme = (x: number, y: number, l: number, h: number, r: number): Forme => ({ x, y, l, h, r });

/* ── La scène fait 720 × 1280, agrandie 1,5 fois. Marges de 48. La phrase est à HAUT (une ligne) ou 50 au-dessus et 7 au-dessous (deux lignes) ; l'objet commence à 300. ── */
const MX = 360, HAUT = 224, MILIEU = 500, SOUS = 62, NOM = forme(48, MILIEU + SOUS, 624, 108, 54);
const PY = 312, Z = 624 / LARGEUR, PX = 48, PERS = forme(PX, PY, 624, HP * Z, 20), PLUS = { ...PERS, h: (HP + RANG) * Z }, CHAMP = forme(PX + 26 * Z, PY + 62 * Z, (LARGEUR - 164) * Z, 44 * Z, 8 * Z), LUNDI = forme(396, PY - 42, 262, 68, 34), ENTRE = forme(322, PY + 50, 168, 62, 31);
/* Les deux sociétés s'empilent : la seconde arrive par le bas. Les deux cartes de connexion gardent cet ordre. */
const RACHAT = 447, MAISON = forme(90, RACHAT + SOUS + 7, 540, 100, 50), ALPES = { ...MAISON, y: MAISON.y + 120 }, PORTE1 = forme(48, 300, 624, 330, 24), PORTE2 = { ...PORTE1, y: 654 };
/* La fenêtre : la version téléphone de l'accueil, à 1,5. Cinq lignes pour Maison Laurent, sept pour le groupe. */
const FS = 624 / LF, FEN1 = forme(48, 300, 624, 331 * FS, 16), FEN3 = { ...FEN1, h: 410.5 * FS }, ATTEND = forme(MX - 131, FEN1.y + FEN1.h + 24, 262, 60, 30), ENTETE = forme(48, 300, 624, 189 * 624 / 336, 16), FACTURE = forme(95, 300, 530, 530 * 440.8 / 336, 8), DISQUE = forme(MX - 196, YL - 196, 392, 392, 196);
/* ── Le gros plan du menu : la fenêtre se resserre en une carte qui ne montre plus que « Sociétés ». GP : le grossissement ; YM : la hauteur, dans la fenêtre, où la carte commence. ── */
const GP = 3.25, YM = 461, MENU = forme(48, 300, 192 * GP, 143 * GP, 28), rang = (y: number) => forme(MENU.x + 10 * GP, MENU.y + (y - YM) * GP, 146 * GP, 30.75 * GP, 20), L2P = rang(528), L3P = rang(559.75);
/* Le groupe : le nom monte, ses trois sociétés dessous, l'une sous l'autre. */
const GROUPE = 340, NOMH = { ...NOM, y: GROUPE + SOUS }, TROIS = [0, 1, 2].map((k) => forme(126, 566 + k * 100, 480, 84, 42)), TRONC = 88;
/** La plongée de la suite, dont le point visé arrive en (cx, cy) au lieu du centre de l'image large. */
const plongeV = (t: number, de: number, a: number, x: number, y: number, s: number, cx: number, cy: number) => plonge(t, de, a, x + (640 - cx) / s, y + (360 - cy) / s, s);
const grossi = (s: React.CSSProperties) => Number(/scale\(([^)]+)\)/.exec(String(s.transform))![1]);

/* ── Les instants ── */
const NOTE = F.compte + 18, PRET = 131, PRES = F.bouton - 4, PRES_Z = 1.43, CLIC = 159, SORT = 167, SAMAYA = 173, DEMANDE = 222, REVIENT = F.forfait - 6, POSE2 = F.menu + 27, OUVRE = F.garde - 3, ENTIERE = 707, PLIE = F.troisieme - 4, POSE3 = 772, REMONTE = F.tout - 10;
const VOIT = [838, 855, 872], RANGEES = [[0, 1, 3], [2, 5, 6], [4]], PRIX = forme(400, PY + (166 + 4.5 * RANG) * Z - 40, 236, 80, 40), FORFAIT = forme(306, PY + PLUS.h - 22, 334, 64, 32);

/** Les phrases du haut : chacune est entièrement sortie avant que la suivante entre (`Titres` met une image, plus une demie par mot, à faire sortir la fin). `|` : deux lignes. */
const C = 44, Phrases: React.FC<{ t: number; liste: [number, string | null, number?][] }> = ({ t, liste }) => <>{liste.map(([d, m, y = HAUT], k) => { if (!m) return null; const n = liste[k + 1], L = m.split("|"), mots = (l: string) => l.split(" ").length, fin = n[1] ? n[0] - 1.5 - 0.5 * (Math.max(...L.map(mots)) - 1) : n[0]; return L.map((l, j) => <Titres key={d + l} t={t} x={MX} c={C} y={L.length < 2 ? y : y - 50 + 57 * j} liste={[[d + (j ? 2 * mots(L[0]) : 0), l], [fin, null]]} />); })}</>;
/** « Elle garde son nom, ses numéros, son en-tête. » : trois morceaux ; celui qu'on dit est orange. */
const MORCEAUX = [F.garde - 2, F.garde + 29, F.garde + 54];
const Garde: React.FC<{ t: number }> = ({ t }) => { const fin = PLIE - 1; if (t < F.garde - 3 || t > fin + 8) return null; let k = 0; return <>{[[0], [1, 2]].map((P, j) => <div key={j} style={{ position: "absolute", left: 0, width: 2 * MX, top: HAUT - 50 + 57 * j - C * 0.72, height: C * 1.44, display: "flex", alignItems: "center", justifyContent: "center", gap: C * 0.235, fontSize: C, fontWeight: 520, letterSpacing: "-.045em", whiteSpace: "nowrap", color: "#111214", clipPath: "inset(-6% 0 -6% 0)" }}>
  {P.map((p) => ["Elle garde son nom,", "ses numéros,", "son en-tête."][p].split(" ").map((w, i) => { const d = MORCEAUX[p] + i * 2, a = arrive(t, d, 9), q = borne((t - fin + 5 - k++ * 0.4) / 6), vif = t >= MORCEAUX[p] && t < (MORCEAUX[p + 1] ?? N) && !(p === 0 && i < 2); return <span key={p + w} style={{ display: "inline-block", color: vif ? "#ee6f26" : undefined, transform: `translateY(${((1 - a) * 1.25 - q * q * 1.35) * C}px) rotate(${(1 - a) * 5}deg)`, opacity: Math.min(borne((t - d + 0.5) / 2), 1 - borne((q - 0.55) / 0.45)) }}>{w}</span>; }))}</div>)}</>; };
const Omega: React.FC<{ f: Forme; o: number; dy: number }> = ({ f, o, dy }) => o <= 0 ? null : <div style={{ position: "absolute", left: 0, top: 0, transform: `translate(${f.x}px,${f.y + dy}px)`, width: f.l, height: f.h, display: "flex", alignItems: "center", justifyContent: "center", gap: 17, fontSize: 58, fontWeight: 560, letterSpacing: "-.045em", color: "#111214", opacity: o }}><Rond r={34} signe="#fff" />Omega</div>;

export const GranditV: React.FC = () => <Clair.Provider value={true}><Depart.Provider value={-RETARD}><AbsoluteFill><Decor /><AbsoluteFill className="scene">
  {/* un fond de taille fixe, plus grand que tout : sinon le groupe change de taille quand la flèche entre, et les filets bougent d'une nuance */}
  <i style={{ position: "absolute", left: -900, top: -900, width: 2880, height: 3720, background: "rgba(255,255,255,.004)" }} />
  <style>{".scene > div { overflow: visible !important }" /* sans quoi ce qui entre, les ombres et les ronds du logo seraient coupés au milieu du blanc */}</style>
  <Film />
  <Horloge i={(t) => { const n = t - F.logo + 1396; return n < 1453 ? n : n + 4; }}><PromesseV lignes={[[["Changez", 1416.6], ["de", 1420.6], ["taille.", 1424]], [["Pas", 1431], ["de", 1434.4], ["logiciel.", 1437.4]]]} /></Horloge>
  <Horloge i={(t) => { const n = t - F.appel + 1490; return Math.min(n, 1526); }}><AppelV /></Horloge>
  <Dernier />
</AbsoluteFill></AbsoluteFill></Depart.Provider></Clair.Provider>;

/** Le curseur vient appuyer sur « appel offert », par la droite, sans passer sur la dernière ligne. Le film finit là, posé. */
const Dernier: React.FC = () => { const t = useT(), A = F.appel; if (t < A + 26) return null; const [x, y] = chemin(t, [[0, 0, 800, YA + 60], [A + 26, A + 44, 538, YA + 14]]); return <Plan de={-N} a={N} fond="transparent"><Curseur x={x} y={y} k={0.8 * (1 - 0.14 * appui(t, A + 48))} /></Plan>; };

const Film: React.FC = () => {
  const t = useT(); if (t >= F.logo) return null;
  const f = trajet(t, [[0, NOM], [F.maya - 3, PERS], [SAMAYA - 3, PLUS], [F.alpes - 4, MAISON], [F.deux - 4, PORTE1], [F.ici - 3, FEN1], [F.menu, MENU], [REMONTE, FEN3], [F.holding - 3, NOMH], [F.meme - 3, NOM]]);
  /* la fenêtre devient la carte du menu : `gp`, de 0 à 1 ; le tableau s'est effacé avant. Le menu est un tiroir, comme sur un téléphone : il entre par la gauche juste avant. L'étiquette d'Alpes attend dessous, entière, puis monte se poser sur sa ligne */
  const gp = passe(t, F.menu) * (1 - passe(t, REMONTE)), gs = FS + (GP - FS) * gp, dansFen = gp > 0 ? { ...f, y: f.y - YM * gs * gp, l: LF * gs } : f, tiroir = arrive(t, F.menu - 6, 9) * (1 - arrive(t, REMONTE + 3, 9));
  const g = trajet(t, [[0, { ...ALPES, y: 1400 }], [F.alpes + 12, ALPES], [F.deux - 4, PORTE2], [F.ici - 3, ATTEND], [POSE2 - 15, L2P]]), blanc = t < F.troisieme ? borne((t - F.menu + 3) / 5) : 0;
  const h = trajet(t, [[0, forme(MX - 165, 1400, 330, 76, 38)], [POSE3 - 15, L3P]]), doc = trajet(t, [[0, L2P], [OUVRE, ENTETE], [ENTIERE, FACTURE], [PLIE, L2P]]);
  const fin = passe(t, F.logo - 15), disque = mele(NOM, DISQUE, fin), or = borne((t - F.logo + 15) / 4), c = t >= F.logo - 15 ? disque : f;
  /* la seule caméra : un petit recul au départ, puis l'étiquette « + ? par mois » vue de près (les trois quarts de la largeur) */
  const vue = t < 200 ? plongeV(t, -30, 3, MX, NOM.y + 54, 1.08, MX, NOM.y + 54) : plongeV(t, DEMANDE, REVIENT, PRIX.x + 118, PRIX.y + 40, 2.35, MX, 600), z = grossi(vue), large = LARGEUR / (1 + (PRES_Z - 1) * passe(t, PRES) * (1 - passe(t, SORT)));
  const colonne = t < POSE2 ? 1 : t < POSE3 ? 2 : 3, menu = Math.max(1 - borne((t - OUVRE + 4) / 4), borne((t - PLIE - 10) / 4)), fenetre = Math.max(1 - borne((t - DEMANDE - 1) / 3), borne((t - F.forfait - 1.5) / 3));
  const clics = appui(t, 35) + appui(t, CLIC) + appui(t, F.deux + 37) + appui(t, F.deux + 66) + appui(t, F.garde - 5);
  const BX = PX + (LARGEUR - 76 * PRES_Z) * Z, BY = PY + 84 * PRES_Z * Z; // le bouton « Ajouter », vu de près
  const K: [number, number, number, number][] = [[0, 0, 740, 1340], [8, 29, 520, NOM.y + 90], [F.maya, F.maya + 14, 800, 1340], [128, PRES + 12, BX + 62, BY + 22], [SORT + 6, SORT + 24, 800, 1340], [F.deux + 14, F.deux + 15, 800, 620], [F.deux + 18, F.deux + 35, 596, PORTE1.y + 266], [F.deux + 41, F.deux + 59, 596, PORTE2.y + 266], [F.ici - 2, F.ici + 14, 800, 1340], [F.menu + 20, F.menu + 21, 740, 1340], [F.menu + 26, F.garde - 7, MENU.x + 152 * GP, L2P.y + 58], [OUVRE + 2, OUVRE + 3, 0, 1400]];
  const [mx, my] = chemin(t, K);
  /* Maya arrive en étiquette, au coin de la fenêtre. Elle se resserre sur son nom, passe entre le titre et le bouton sans les couvrir (ENTRE), puis s'ouvre à la taille du champ */
  const ma = passe(t, F.compte - 4), mv = passe(t, F.compte - 2.5), mp = passe(t, F.compte + 2), mt = (a: number, b: number) => a + (b - a) * mp, me = 1 - borne((t - NOTE - 1) / 2);
  const mi = { ...mele(LUNDI, ENTRE, ma), y: mele(LUNDI, ENTRE, mv).y, h: mele(LUNDI, ENTRE, mv).h }, m = t < F.compte - 4 ? trajet(t, [[0, { ...LUNDI, x: -480 }], [72, LUNDI]]) : mele(mi, CHAMP, mp);
  /* une seule étiquette pour toute la question : « + ? par mois », « Rien. », « Un forfait par société » */
  const pe = passe(t, F.combien + 4), pf = trajet(t, [[0, PRIX], [REVIENT, FORFAIT]]), pq = { ...pf, x: pf.x - (1 - pe) * 40, l: pf.h + (pf.l - pf.h) * pe }, pose = arrive(t, F.combien + 19, 9), rien = arrive(t, F.rien + 3, 9);
  const gris = (de: number, a: number) => borne((t - de) / 4) * (1 - borne((t - a) / 4)), nu = Math.max(1 - borne((t - F.maya + 1) / 4), gris(F.alpes, F.deux - 2), gris(F.holding + 2, F.logo)), fond = or > 0 ? `rgb(${255 - 8 * or},${255 - 140 * or},${255 - 205 * or})` : nu > 0.5 ? COTE : "#fff";
  const roule = passe(t, F.meme + 17);
  const societes = TROIS.map((p, k) => ({ k, p, v: passe(t, F.holding + 13 + k * 5) * (1 - passe(t, F.meme - 3 + [4, 2, 0][k])) })).filter(({ v }) => v > 0.02).reverse();
  /* l'étiquette de la société rachetée : elle devient une carte de connexion, puis une ligne du menu */
  const alpes = t > F.alpes + 8 && t < POSE2 + 4 && <Carte f={g} fond={t > F.deux && t < F.ici ? "#fff" : COTE} o={1 - borne((t - POSE2) / 4)} ombre={1 - borne((t - POSE2 + 9) / 6)} trait={1 - borne((t - POSE2 + 9) / 6)}>
        <Etat t={t} de={-9} a={F.deux}><Bande f={g} quoi="l2" etat={2} max={MAISON.h} /></Etat>
        <Etat t={t} de={F.deux + 4} a={F.ici + 1}><Porte f={g} t={t} quoi="l2" qui="a.morel" ouvre={F.deux + 8} de={F.deux + 42} /></Etat>
        <Etat t={t} de={F.ici + 6} a={N}><Bande f={g} quoi="l2" etat={2} max={56 + (30.75 * GP - 56) * passe(t, POSE2 - 15)} /></Etat></Carte>;
  return <Plan de={-N} a={N}>
    <div style={{ ...vue, opacity: menu }}>
      {/* les fils d'abord, puis les étiquettes, la première au-dessus : chacune sort de dessous la précédente */}
      {societes.map(({ k, p, v }) => <Descend key={k} x1={TRONC} y1={f.y + f.h} x2={p.x} y2={p.y + p.h / 2} p={borne((v - 0.25) / 0.75)} q={((t - F.holding - 20 - k * 5) / 17) % 1} />)}
      {societes.map(({ k, p, v }) => { const q = mele(forme(f.x + 60, f.y + 14, 480, 80, 40), p, v); return <Carte key={k} f={q} fond={COTE} o={borne(v * 5)}><Bande f={q} quoi={(["l1", "l2", "l3"] as const)[k]} etat={3} max={84} dx={0.1} o={borne((v - 0.72) / 0.24)} /></Carte>; })}
      <Carte f={c} fond={fond} o={fenetre} trait={1 - or} ombre={1 - or}>
        <Etat t={t} de={-9} a={F.maya + 1}><Bande f={f} quoi="nom" etat={1} dx={0.12} l={134} max={NOM.h} /><Compte f={f} t={t} de={10} vers={4} mot="personnes" /></Etat>
        <Etat t={t} de={F.maya + 4} a={DEMANDE + 13}><Ajouter large={large} qui={t < SORT ? 0 : 1} f={f} t={t} de={F.maya + 7} nom={t >= NOTE - 1 && t < SORT + 7} indice={t < 150 ? 1 - borne((t - F.compte + 3) / 3) : 1} barre={t >= NOTE + 2 && t < F.bouton + 4 && Math.floor((t - NOTE - 2) / 9) % 2 === 0} pret={borne((t - PRET) / 3) * (t < SORT + 7 ? 1 : 0)} ajoute={t >= CLIC + 2 && t < SORT + 7} appui={appui(t, CLIC)} maya={SAMAYA + 5} /></Etat>
        <Etat t={t} de={F.forfait + 5} a={F.alpes}><Toutes f={f} t={t} de={F.forfait + 14} pas={7} /></Etat>
        <Etat t={t} de={F.alpes + 4} a={F.deux}><Bande f={f} quoi="l1" etat={2} max={MAISON.h} /></Etat>
        <Etat t={t} de={F.deux + 4} a={F.ici + 1}><Porte f={f} t={t} quoi="l1" qui="alice" ouvre={F.deux + 5} de={F.deux + 13} /></Etat>
        <Etat t={t} de={F.ici + 5} a={F.holding + 1}><Accueil f={dansFen} t={t} groupe={t > F.menu + 20} colonne={colonne} de={t > F.menu + 20 ? REMONTE + 6 : F.ici + 9} tiroir={tiroir} blanc={blanc} menu={<>
          <Trait x={12} y={529} l={166} h={28.5} p={passe(t, POSE2 + 4)} o={1 - borne((t - F.garde - 6) / 3)} />{t > F.garde + 10 && <Trait x={12} y={561} l={166} h={28.5} p={passe(t, POSE3 + 3)} o={1 - borne((t - REMONTE - 16) / 4)} />}</>}>
          {VOIT.map((d, k) => RANGEES[k].map((r, j) => <Trait key={r} x={1.5} y={RANGEE(r) + 1.5} l={LF - 3} h={37.5} p={passe(t, d + 2 + j * 2)} o={1 - borne((t - (VOIT[k + 1] ?? N)) / 4)} r={4} />))}</Accueil></Etat>
        <Etat t={t} de={F.holding + 6} a={F.logo - 14}><div style={{ transform: `translateY(${-roule * NOM.h}px)` }}><Bande f={f} quoi="nom" etat={3} dx={0.12} l={134} max={NOM.h} /><Compte f={f} t={t} de={F.holding + 16} vers={3} mot="sociétés" o={borne((t - F.holding - 14) / 4)} /></div><Omega f={f} o={roule > 0 ? 1 : 0} dy={(1 - roule) * NOM.h} /></Etat>
        {fin > 0 && <div style={{ position: "absolute", left: 0, top: 0, transform: `translate(${MX - 54}px,${disque.y + disque.h / 2 - 54}px) scale(${disque.h / 108})` }}><Rond r={54} signe="#fff" fond="transparent" /></div>}
      </Carte>
      {alpes}
      {t > POSE3 - 16 && t < POSE3 + 4 && <Carte f={h} fond={COTE} o={1 - borne((t - POSE3) / 4)} ombre={1 - borne((t - POSE3 + 9) / 6)} trait={1 - borne((t - POSE3 + 9) / 6)}><Bande f={h} quoi="l3" etat={3} /></Carte>}
      {/* Maya, puis ce qu'elle coûte */}
      {t > 71 && me > 0 && <Carte f={m} o={me} ombre={1 - mp} trait={1 - mp} fond={`rgb(${mt(255, 246)},${mt(255, 245)},${mt(255, 243)})`}>
        <div style={{ position: "absolute", left: 0, top: 0, transform: `translate(${m.x + 14}px,${m.y + m.h / 2 - 22}px)`, opacity: 1 - borne((t - F.compte + 3) / 3) }}><Avatar i="MM" vif d={44} /></div>
        <div style={{ position: "absolute", left: 0, top: 0, height: 44, display: "flex", alignItems: "center", transformOrigin: "0 0", transform: `translate(${m.x + mt(74 - 55 * ma, 15 * Z)}px,${m.y + m.h / 2 - 22 * mt(1.46, Z)}px) scale(${mt(1.46, Z)})`, fontSize: 16.8, fontWeight: 480, letterSpacing: "-.01em", whiteSpace: "pre", color: TEXTE }}>{MAYA}</div></Carte>}
      {pe > 0.01 && t < F.alpes - 5 && <Carte f={pq} o={Math.min(borne(pe * 5), 1 - borne((t - F.alpes + 10) / 5))} trait={1 - 0.6 * borne((z - 1) / 2)}>
        <Etat t={t} de={F.combien + 11} a={F.rien + 1}><div style={{ position: "absolute", left: 0, top: 0, transform: `translate(${pq.x + 26}px,${pq.y}px)`, height: 80, display: "flex", alignItems: "center", gap: 9, fontSize: 31, fontWeight: 500, letterSpacing: "-.03em", color: TEXTE, whiteSpace: "nowrap" }}>+<b style={{ width: 21, color: "#ee6f26", fontSize: 38, fontWeight: 600, opacity: borne((t - F.combien - 18) / 2), transform: `translateY(${(pose - 1) * 46}px)` }}>?</b>par mois</div></Etat>
        <Etat t={t} de={F.rien + 3} a={REVIENT + 1}><div style={{ position: "absolute", left: 0, top: 0, transform: `translate(${pq.x}px,${pq.y + (1 - rien) * 12}px)`, width: pq.l, height: pq.h, display: "grid", placeItems: "center", fontSize: 50, fontWeight: 560, letterSpacing: "-.05em", color: "#111214" }}>Rien.</div></Etat>
        <Etat t={t} de={F.forfait + 8} a={N}><div style={{ position: "absolute", left: 0, top: 0, transform: `translate(${pq.x + 25}px,${pq.y}px)`, height: 64, display: "flex", alignItems: "center", gap: 13, fontSize: 27, fontWeight: 500, letterSpacing: "-.03em", color: TEXTE, whiteSpace: "nowrap" }}><i style={{ width: 11, height: 11, borderRadius: 6, background: O }} />Un forfait par société</div></Etat></Carte>}
      {/* le petit carré orange va d'une société à l'autre, sur le bord de la fenêtre */}
      <Guide t={t} de={VOIT[0] - 9} a={F.holding - 4} c={30} K={VOIT.map((d, k) => [k ? d - 6 : 0, k ? d : 0, FEN3.x, FEN3.y + (RANGEE(RANGEES[k][0]) + 20) * FS])} />
      <Montree t={t} de={VOIT[0] - 6} a={F.holding - 4} f={forme(MX - 240, FEN3.y + FEN3.h + 22, 480, 64, 32)} pas={[VOIT[1] - 2, VOIT[2] - 2]} factures={["3 factures", "3 factures", "1 facture"]} />
      <Pastille t={t} de={F.alpes + 24} a={F.deux - 4} f={forme(MX - 94, ALPES.y + ALPES.h + 26, 188, 60, 30)} c={24}>2 sociétés</Pastille>
      {my < 1330 && mx < 790 && <Curseur x={mx} y={my} k={0.84 * (1 - 0.14 * clics) } />}
    </div>
    {/* la ligne d'Alpes Distribution s'ouvre : c'est sa facture */}
    {t >= OUVRE && t < PLIE + 14 && <><Carte f={doc} fond={t < OUVRE + 4 || t > PLIE + 6 ? COTE : "#fff"} o={Math.min(borne((t - OUVRE + 1) / 2), 1 - borne((t - PLIE - 10) / 4))}>
      <Etat t={t} de={OUVRE - 9} a={OUVRE + 5}><Bande f={doc} quoi="l2" etat={2} max={30.75 * GP} /></Etat><Etat t={t} de={OUVRE + 7} a={PLIE + 4}><Facture f={doc} t={t} de={OUVRE + 9} etats={[MORCEAUX[0] + 9, MORCEAUX[1] + 3, MORCEAUX[2] + 3]} /></Etat><Etat t={t} de={PLIE + 7} a={N}><Bande f={doc} quoi="l2" etat={2} max={30.75 * GP} /></Etat></Carte></>}
    <Garde t={t} />
    <Phrases t={t} liste={[[0, "Voici Maison Laurent.", MILIEU], [F.maya, "Lundi, *Maya* arrive."], [F.compte, "Il lui faut un compte."], [F.bouton + 1, null], [F.combien - 4, "Combien de plus par mois\u00a0?"], [DEMANDE + 1, null], [F.forfait + 5, "Le forfait ne compte|pas les personnes."], [F.alpes - 3, null], [F.alpes + 7, "Puis vous rachetez|*Alpes* *Distribution.*", RACHAT], [F.deux, "D’habitude, ça fait|deux logiciels."], [F.ici, "Avec Omega, un seul suffit."], [F.menu, null], [F.menu + 9, "Ici, ça fait|*une* *ligne* *de* *plus.*"], [OUVRE - 2, null], [F.troisieme - 1, "Puis *une* *troisième.*"], [REMONTE - 2, null], [F.tout, "Vous voyez tout sur un écran."], [F.holding - 4, null], [F.holding + 8, "Voici *Holding* Laurent.", GROUPE], [F.meme - 0.5, null], [F.meme + 6, "C’est toujours le même logiciel.", MILIEU], [F.logo - 16, null]]} />
  </Plan>;
};
