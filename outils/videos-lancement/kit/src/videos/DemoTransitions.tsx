import React from "react";
import { AbsoluteFill } from "remotion";
import { Boxes, Check, FileText, Landmark, Search } from "lucide-react";
import { Mots } from "../kit/Mots";
import { Curseur, Ecrin, Pilule, Rouleau, Tuile } from "../kit/Objets";
import { Grain, Papier, Paysage, Tache } from "../kit/Scene";
import { AutourDe, Chute, ClicQuiOuvre, CoupeEnVitesse, Derive, FlouMouvement, Iris, MiseAuPoint, MotQuiSOuvre, Naissance, RelaisFlou, vitesse } from "../kit/Transitions";
import { amorti, AvecCharte, C, CARTE, CHIFFRE, E, mix, MONO, ms, p, Plan, useCharte, useF } from "../kit/theme";

/**
 * BANDE D'ESSAI DES TRANSITIONS : dix gestes de 45 images (base 30), chacun calé sur la même horloge que la référence
 * citée dans TRANSITIONS.md. À comparer avec outils/cote-a-cote.py. À ne pas livrer.
 */
const centre: React.CSSProperties = { alignItems: "center", justifyContent: "center" };
const Plein: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) => <AbsoluteFill style={{ ...centre, ...style }}>{children}</AbsoluteFill>;

/** Une vraie carte : elle sert de matière aux transitions. */
const Factures: React.FC<{ w?: number; h?: number; nu?: boolean }> = ({ w = 1180, h = 700, nu }) => {
  const l = [["Menuiserie Lormont", "FA-2841", "4 280 €", "Rapprochée"], ["Atelier Brenne", "FA-2842", "1 960 €", "À valider"], ["Carrelages Vidal", "FA-2843", "12 400 €", "Rapprochée"], ["Garage Souchet", "FA-2844", "860 €", "Relance prête"], ["Domaine Artigue", "FA-2845", "3 115 €", "Rapprochée"]];
  return <div style={{ width: w, height: h, background: "#fff", borderRadius: 34, boxShadow: "0 40px 90px rgba(20,30,40,.18), 0 3px 10px rgba(20,30,40,.07)", fontFamily: CARTE, overflow: "hidden", color: C.encre }}>
    <div style={{ display: "flex", alignItems: "center", gap: 16, padding: "30px 40px 24px", fontSize: 32, fontWeight: 600 }}><Tuile taille={42} eclat={0} />Factures clients{nu ? null : <span style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 10, fontSize: 22, fontWeight: 500, color: C.gris, background: C.champ, borderRadius: 14, padding: "12px 20px" }}><Search size={22} />Rechercher</span>}</div>
    {l.map((r, i) => <div key={r[1]} style={{ display: "grid", gridTemplateColumns: "64px 1fr 190px 190px 220px", alignItems: "center", height: 104, margin: "0 40px", borderTop: `1.5px solid ${C.filet}`, fontSize: 27, fontWeight: 500 }}>
      <span style={{ width: 44, height: 44, borderRadius: 12, background: C.champ, display: "flex", ...centre }}><FileText size={23} color={C.gris2} /></span><span>{r[0]}</span><span style={{ color: C.gris, fontFamily: CHIFFRE, fontSize: 23 }}>{r[1]}</span><span style={{ fontFamily: CHIFFRE, fontWeight: 700 }}>{r[2]}</span>
      <span style={{ justifySelf: "end", fontSize: 21, fontWeight: 600, padding: "9px 17px", borderRadius: 12, color: i % 2 ? "#9a5b00" : C.vert, background: i % 2 ? "#fdf1dc" : C.vertFond }}>{r[3]}</span></div>)}
  </div>;
};

/** 1. Le nombre devient pilule, la phrase en sort. Réf. 2 à 0,75 s. */
const NombrePilule = () => {
  const f = useF(), k = p(f, ms(60), ms(600), E.milieu), s = mix(5.2, 1, k), v = p(f, ms(460), ms(130), (x) => x);
  return <><Paysage nom="calme" zoom={1.14 - 0.12 * p(f, 0, 32, E.milieu)} dy={mix(120, 0, p(f, 0, 32, E.milieu))} />
    <Plein style={{ paddingBottom: mix(0, 170, k) }}><AutourDe de={ms(545)} style={{ fontFamily: useCharte().titre, fontWeight: 600, fontSize: 54, letterSpacing: "-.045em", color: "#fff" }} gauche="Vous avez reçu" droite="cette nuit.">
      <div style={{ position: "relative", height: 88, width: 330, display: "flex", ...centre }}>
        <div style={{ position: "absolute", inset: 0, opacity: v, filter: v < 1 ? `blur(${(1 - v) * 12}px)` : undefined, transform: `scale(${mix(1.12, 1, v)})` }}><Pilule h={88} w={330} verre reflet={ms(830)} /></div>
        <div style={{ position: "relative", display: "flex", alignItems: "center", gap: 14, transform: `scale(${s})` }}><span style={{ display: "inline-flex", overflow: "hidden", width: 40 * p(f, ms(650), ms(200)), opacity: p(f, ms(690), ms(90)), filter: `blur(${(1 - p(f, ms(690), ms(120))) * 7}px)` }}><Tuile taille={40} eclat={0} /></span><Rouleau police={MONO} graisse={700} taille={44} couleur="#fff" chiffres={2} apres=" mails" valeur={(x) => mix(30, 48, p(x, 0, ms(730), E.jet))} /></div>
      </div></AutourDe></Plein></>;
};

/** 2. Le ciel devient papier ; une phrase sort par le haut pendant que la suivante entre par le bas. Réf. 2 à 3,00 s. */
const CielPapier = () => {
  const f = useF(), t = p(f, ms(150), ms(350), E.milieu), g = (q: number) => 330 * p(q, 0, ms(420), E.milieu);
  return <><Paysage nom="calme" dy={g(f)} zoom={1.12 + 0.1 * p(f, 0, 15, E.milieu)} flou={14 * p(f, ms(100), ms(300))} /><AbsoluteFill style={{ opacity: t }}><Papier /></AbsoluteFill>
    <Plein style={{ paddingBottom: mix(230, 0, p(f, 0, ms(480), E.milieu)) }}><Mots de={-60} a={ms(170)} taille={60} couleur="#fff" morceaux={["Vous avez reçu 48 mails cette nuit."]} /></Plein>
    <Plein style={{ alignItems: "flex-start", paddingLeft: 505, paddingTop: mix(34, 0, p(f, ms(200), ms(300))) }}><Mots de={ms(232)} taille={78} aligne="left" morceaux={["Et vous"]} /></Plein>
    <Plein><div style={{ width: 5, height: 88, borderRadius: 3, background: useCharte().accent, transform: `translate(${mix(60, -155, p(f, ms(330), ms(200), E.milieu))}px,0) scaleY(${p(f, ms(240), ms(160))})` }} /></Plein></>;
};

/** 3. La phrase se défait, la tuile tombe, l'impact ouvre le paysage. Réf. 2 à 11,00 s. */
const ChuteTache = () => {
  const f = useF(), i = ms(334);
  return <><Papier /><Tache de={ms(334)} y={540}><Paysage nom="nuages" zoom={1.12 - 0.05 * amorti(f, i, ms(260)) + 0.0008 * f} /></Tache>
    <Plein><Mots de={-60} a={ms(100)} sortie="flou" taille={104} morceaux={["Tout arrive au même endroit."]} /></Plein>
    <Plein><Chute de={ms(-33)} hauteur={660}><Ecrin taille={mix(210, 250, amorti(f, i, ms(110)))} /></Chute></Plein></>;
};

/** 4. Le titre s'efface, la fenêtre pousse, on coupe dans la poussée. Réf. 2 à 14,25 s. */
const Detail = () => { const f = useF(), a = p(f, ms(700), ms(120), E.jet); return <AbsoluteFill style={{ fontFamily: CARTE, color: C.encre }}><div style={{ position: "absolute", inset: -500, background: "linear-gradient(180deg,#f3f3f1 42.5%,#fff 42.5%)" }} />
  <div style={{ position: "absolute", left: -500, right: -500, top: 300, height: 3, background: C.filet }} /><div style={{ position: "absolute", left: -500, right: -500, top: 820, height: 3, background: C.filet }} />
  <div style={{ position: "absolute", left: -190, top: 480, fontFamily: CHIFFRE, fontSize: 150, color: C.gris, whiteSpace: "nowrap" }}>FA-2842</div><div style={{ position: "absolute", left: 560, top: 478, fontFamily: CHIFFRE, fontWeight: 700, fontSize: 156, whiteSpace: "nowrap" }}>1 960 €</div>
  <div style={{ position: "absolute", left: 1290, top: 448, padding: "46px 70px", borderRadius: 58, fontSize: 116, fontWeight: 600, color: "#9a5b00", background: "#fdf1dc", boxShadow: `0 0 0 ${26 * a}px rgba(154,91,0,.1)`, whiteSpace: "nowrap" }}>À valider</div>
  <Curseur cles={[{ f: 0, x: 1760, y: 900 }, { f: 20, x: 1580, y: 650 }]} type="main" taille={130} /></AbsoluteFill>; };
const Macro = () => {
  const f = useF(), c = ms(250);
  return <><Paysage nom="calme" flou={34} voile={0.5} /><CoupeEnVitesse coupe={c} avant={<Plein style={{ paddingTop: 130 }}><Factures /></Plein>} apres={<Detail />} />
    {f < c ? <Plein style={{ paddingBottom: 850 }}><Mots de={-60} a={ms(50)} taille={84} morceaux={["Chaque facture est lue."]} /></Plein> : <Plein style={{ paddingBottom: 800 }}><Mots mode="mot" de={ms(530)} cadence={ms(67)} taille={76} morceaux={["Il ne reste qu’à ", { el: <Pilule h={92} style={{ fontSize: 56 }}><Check size={48} strokeWidth={2.8} color={useCharte().accent} />valider.</Pilule> }]} /></Plein>}</>;
};

/** 5. Clic, la tuile s'étire en panneau, la caméra recule et découvre la fenêtre. Réf. 2 à 15,20 s. */
const Clic = () => {
  const f = useF(), T = { x: 1428, y: 214 }, k = (q: number) => p(q, ms(180), ms(860), E.milieu), s = (q: number) => Math.exp(mix(Math.log(3.3), 0, k(q))), X = (q: number) => mix(960, T.x, k(q)), Y = (q: number) => mix(400, T.y, k(q));
  const vx = vitesse((q) => X(q) + (960 - T.x) * s(q), f), vy = vitesse((q) => Y(q) + (640 - T.y) * s(q), f);
  const l = [["Virement reçu", "+ 4 280 €"], ["Loyer atelier", "- 1 450 €"], ["Carte, fournitures", "- 212 €"], ["Virement reçu", "+ 860 €"]];
  return <><Paysage nom="calme" flou={34} voile={0.35} zoom={mix(1.2, 1, k(f))} />
    <FlouMouvement vx={vx * 0.55} vy={vy * 0.55} style={{ position: "absolute", inset: 0, transformOrigin: `${T.x}px ${T.y}px`, transform: `translate(${X(f) - T.x}px,${Y(f) - T.y}px) scale(${s(f)})` }}><div style={{ position: "absolute", left: 340, top: 160 }}><Factures w={1240} h={760} nu /></div></FlouMouvement>
    <div style={{ position: "absolute", inset: 0, transformOrigin: `${T.x}px ${T.y}px`, transform: `translate(${X(f) - T.x}px,${Y(f) - T.y}px) scale(${s(f)})` }}>
      <ClicQuiOuvre clic={ms(100)} tuile={{ x: T.x, y: T.y, w: 74, h: 74, r: 19 }} fenetre={{ x: T.x + 60, y: T.y + 240, w: 400, h: 560, r: 28 }} entete={86} symbole={<Landmark size={38} color="#fff" strokeWidth={2.2} />} tete={<div style={{ display: "flex", alignItems: "center", gap: 14, height: 86, padding: "0 26px", color: "#fff", fontFamily: CARTE, fontWeight: 600, fontSize: 27 }}><Landmark size={28} />Banque</div>}>
        <div style={{ padding: "22px 26px", fontFamily: CARTE, color: C.encre }}><div style={{ fontSize: 19, color: C.gris, fontWeight: 500 }}>Solde ce matin</div><div style={{ fontFamily: CHIFFRE, fontWeight: 700, fontSize: 46, margin: "4px 0 16px" }}>54 210 €</div>
          <svg width="348" height="96" style={{ display: "block", marginBottom: 14 }}><path d="M2 82 C50 78 70 60 110 62 S180 44 214 48 S300 14 346 8" fill="none" stroke={useCharte().accent} strokeWidth="4" strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p(f, ms(480), ms(520), E.milieu)} /></svg>
          {l.map((r, i) => <div key={i} style={{ display: "flex", justifyContent: "space-between", padding: "13px 0", borderTop: `1.5px solid ${C.filet}`, fontSize: 21, fontWeight: 500 }}><span>{r[0]}</span><span style={{ fontFamily: CHIFFRE, fontWeight: 700, color: r[1][0] === "+" ? C.vert : C.encre }}>{r[1]}</span></div>)}</div></ClicQuiOuvre>
      <Curseur cles={[{ f: -10, x: T.x + 60, y: T.y + 60 }, { f: 0, x: T.x + 22, y: T.y + 22 }, { f: 9, x: T.x + 22, y: T.y + 22 }, { f: 24, x: T.x + 190, y: T.y + 130 }]} a={17} type="main" taille={mix(34, 46, k(f))} />
    </div>
    <Plein style={{ paddingBottom: 900 }}><Mots mode="mot" de={ms(700)} cadence={ms(67)} taille={76} morceaux={["La banque est à jour."]} /></Plein></>;
};

/** 6. Les cartes partent dans le flou, la phrase est déjà là. Réf. 2 à 23,80 s. */
const Relais = () => <><RelaisFlou de={ms(-17)} fond={<Paysage nom="calme" flou={14} />}><Plein><Factures /></Plein></RelaisFlou>
  <Plein><Mots mode="mot" de={ms(150)} taille={104} morceaux={["Vous validez ", { el: <Pilule h={124} style={{ fontSize: 78 }}><Check size={64} strokeWidth={2.6} color={useCharte().accent} />29 actions</Pilule> }, " d’un coup."]} /></Plein></>;

/** 7. Le mot s'écarte et s'ouvre en fenêtre. Qasim, 4,30 s. */
const MotCarte = () => { const n = ms(366); return <><Papier /><Plein><MotQuiSOuvre de={0} taille={150} style={{ fontFamily: useCharte().titre, fontWeight: 600 }}>Vos factures</MotQuiSOuvre></Plein><Naissance de={n} vers={{ x: 960, y: 540, w: 1180, h: 700, r: 34 }} depuis={{ w: 360, h: 560 }}><Factures /></Naissance></>; };

/** 8. La carte part à gauche, on coupe au pic, la suivante arrive dans le même élan. Qasim, 6,60 s. */
const Elan = () => <><Papier /><CoupeEnVitesse coupe={ms(300)} sens="gauche" elan={330} avant={<Derive><Plein><Factures /></Plein></Derive>} apres={<Plein style={{ background: "#fff" }}><div style={{ fontFamily: CARTE, fontSize: 118, fontWeight: 600, letterSpacing: "-.03em", display: "flex", alignItems: "center", gap: 40 }}><Boxes size={120} color={useCharte().accent} />Stock : commande prête</div></Plein>} /></>;

/** 9. L'objet cliqué rétrécit, un cercle flou s'ouvre depuis lui. Qasim, 26,85 s. */
const IrisNuit = () => {
  const f = useF(), t = p(f, ms(50), ms(150), (x) => x), o = ms(175);
  return <><Papier /><Plein><div style={{ opacity: 1 - t, transform: `scale(${1 - 0.06 * t})` }}><Pilule h={150} style={{ fontSize: 84 }}><Tuile taille={92} eclat={0.2} />Omega</Pilule></div></Plein>
    <Iris de={o}><AbsoluteFill style={{ background: `radial-gradient(90% 80% at 50% 110%, ${C.bordeaux}, ${C.noir} 70%)` }} /></Iris><Plein><div style={{ transform: `scale(${mix(1.26, 1, amorti(f, o, ms(130)))})` }}><Mots mode="mot" de={o + ms(17)} cadence={ms(34)} taille={112} couleur="#fff" morceaux={["Vous décidez."]} /></div></Plein></>;
};

/** 10. La pilule se dissout, la fenêtre se met au point, le paysage se floute. Réf. 3 à 15,05 s. */
const Fenetre3 = () => {
  const f = useF(), o = p(f, ms(30), ms(130), (x) => x);
  return <><Paysage nom="collines" trame={1} flou={34 * p(f, ms(245), ms(230), E.doux)} voile={0.45 * p(f, ms(245), ms(300), E.doux)} zoom={1.06 + f * 0.0012} />
    {o < 1 ? <Plein><div style={{ opacity: 1 - o, filter: `blur(${o * 16}px)`, transform: `scale(${1 + 0.05 * o})` }}><Pilule h={150} style={{ fontSize: 84 }}><Tuile taille={92} eclat={0.2} />Omega</Pilule></div></Plein> : null}
    <Plein style={{ paddingTop: 110 }}><MiseAuPoint de={ms(215)} reste={3}><Factures /></MiseAuPoint></Plein><Plein style={{ paddingBottom: 880 }}><Mots mode="balaye" de={ms(215)} taille={76} morceaux={["Une seule fenêtre pour tout."]} /></Plein>
    </>;
};

const GESTES: [React.FC, "ref2" | "ref3" | "ref1"][] = [[NombrePilule, "ref2"], [CielPapier, "ref2"], [ChuteTache, "ref2"], [Macro, "ref2"], [Clic, "ref2"], [Relais, "ref2"], [MotCarte, "ref1"], [Elan, "ref1"], [IrisNuit, "ref1"], [Fenetre3, "ref3"]];
export const DUREE_TRANSITIONS = GESTES.length * 45;
export const DemoTransitions: React.FC = () => <AbsoluteFill>{GESTES.map(([G, c], i) => <Plan key={i} de={i * 45} duree={45}><AvecCharte charte={c}><G /></AvecCharte></Plan>)}<Grain force={0.03} /></AbsoluteFill>;
