import { ArrowUp, ChevronDown, DraftingCompass, ListChecks, Package, ReceiptEuro, SlidersHorizontal, Warehouse, Zap } from "lucide-react";
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { base, Etat, Initiales, Niveau, Puce, TITRE, Ton, Verre } from "../kit/Cartes";
import { Mots, Morceau } from "../kit/Mots";
import { Curseur, Pilule, Tuile } from "../kit/Objets";
import { Papier, Paysage } from "../kit/Scene";
import { alpha, AvecCharte, C, melange, Plan, useCharte } from "../kit/theme";

/**
 * Vidéo 5, « Que faites-vous ? » : les dix images fixes, une par ligne du tableau de HISTOIRES.md, plus la signature.
 * Bâti sur Etalon.tsx. Deux clients, deux personnes, deux lumières : Julien (négoce) sur la colline au matin, Sarah (cabinet d'architectes) au bord de la mer le soir.
 * La pastille « votre façon de travailler » est la même à la première et à la neuvième image : c'est elle qui n'a pas bougé.
 */
const T = 80;
const Titre: React.FC<{ m: Morceau[]; y?: number; taille?: number; clair?: boolean; interligne?: number }> = ({ m, y = 62, taille = 96, clair = true, interligne }) => (
  <div style={{ position: "absolute", left: 0, right: 0, top: y, display: "flex", justifyContent: "center", filter: clair ? "drop-shadow(0 3px 18px rgba(8,36,52,.26))" : undefined }}><Mots de={0} taille={taille} interligne={interligne} couleur={clair ? "#ffffff" : C.encre} morceaux={m} /></div>
);
const Centre: React.FC<{ y: number; children: React.ReactNode }> = ({ y, children }) => <div style={{ position: "absolute", left: 0, right: 0, top: y, display: "flex", justifyContent: "center" }}>{children}</div>;
const Mot: React.FC<{ h: number; children: React.ReactNode }> = ({ h, children }) => <Pilule h={h} halo={0.5} style={{ fontSize: h * 0.75, padding: `0 ${h * 0.34}px 0` }}>{children}</Pilule>;
const Omega: React.FC<{ h: number }> = ({ h }) => <Pilule h={h} halo={0.5} style={{ fontSize: h * 0.75, padding: `0 ${h * 0.34}px 0 ${h * 0.17}px` }}><Tuile taille={h * 0.68} />Omega</Pilule>;
const Trait: React.FC<{ h?: number }> = ({ h = 56 }) => <span style={{ display: "inline-block", width: 4, height: h, borderRadius: 3, background: C.encre }} />;
/** Omega parle : sa tuile, puis ses mots. */
const Parle: React.FC<{ texte: string; y?: number; taille?: number }> = ({ texte, y = 74, taille = 84 }) => <Titre y={y} taille={taille} m={[{ el: <span style={{ display: "inline-flex", marginRight: taille * 0.3 }}><Tuile taille={taille * 1.06} eclat={0.3} /></span>, poids: 2 }, texte]} />;

/** Les deux lumières. */
/** La colline est plus proche que dans <Paysage> : floutée, elle doit encore se voir derrière la carte. */
const Colline: React.FC<{ net?: boolean; dx?: number }> = ({ net, dx = 0 }) => { const k = net ? 1.6 : 2.5, w = 1920 * k, h = w * 0.5625; return (
  <AbsoluteFill style={{ overflow: "hidden", background: "#6f9fb1" }}><AbsoluteFill style={{ filter: net ? "blur(.6px) saturate(.9)" : "blur(34px)", transform: net ? undefined : "scale(1.1)" }}>
    <Img src={staticFile("decor/calme-ciel.webp")} style={{ position: "absolute", inset: 0, width: 1920, height: 1080 }} />
    <Img src={staticFile("decor/calme-sol.webp")} style={{ position: "absolute", left: 960 - w * 0.54 + dx, bottom: 0, width: w, height: h, filter: net ? "hue-rotate(8deg) saturate(.78) brightness(1.06)" : "hue-rotate(12deg) saturate(.6) brightness(1.16)" }} />
  </AbsoluteFill></AbsoluteFill>); };
const Mer = () => <Paysage nom="mer" flou={18} zoom={1.04} dy={-60} nuance="brightness(1.2) saturate(.95)" teinte="linear-gradient(180deg, rgba(150,172,160,.30), rgba(206,158,140,.26) 48%, rgba(206,158,140,.10) 72%, rgba(52,92,98,.42) 84%, rgba(44,80,88,.5))" />;

const JULIEN = { nom: "Julien Mercier", prenom: "Julien", k: 0 }, SARAH = { nom: "Sarah Vidal", prenom: "Sarah", k: 3 };
type Qui = typeof JULIEN;

/** 1. */
const Un = () => (<><Colline net /><Titre y={286} taille={104} interligne={1.24} m={["Vous avez mis des années\nà trouver", { el: <span style={{ display: "inline-flex", marginLeft: 22 }}><Mot h={122}>votre façon de travailler.</Mot></span>, poids: 9 }]} /></>);

/** 2. La page de réglages. Elle sort de l'écran : on n'en voit pas la fin. */
const REGLAGES = ["Plan de comptes", "Codes des dépôts", "Familles d’articles", "Unités de vente", "Numérotation", "Règles d’arrondi", "Droits d’accès", "Modes de règlement"];
const Choix: React.FC<{ nom: string; valeur?: string; h?: number }> = ({ nom, valeur = "À définir", h = 92 }) => { const a = useCharte().accent; return <div><div style={{ fontSize: 27, fontWeight: 500, color: C.gris2, marginBottom: 12 }}>{nom} <span style={{ color: a }}>*</span></div><div style={{ height: h, borderRadius: 18, background: "#f4f4f5", boxShadow: "inset 0 0 0 1.5px #e9e9ec", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 26px", fontSize: 33, color: "#8d8c93" }}>{valeur}<ChevronDown size={34} strokeWidth={2.4} color="#a5a4aa" /></div></div>; };
const Deux = () => (<><Colline />
  <Titre y={62} taille={88} m={["Un logiciel voudrait que vous en changiez\nen une semaine."]} />
  <Centre y={326}><Verre w={1200} h={1000} bord={20} r={34}><div style={{ padding: "38px 74px 0 48px" }}>
    <div style={{ display: "flex", alignItems: "center", gap: 24, marginBottom: 38 }}><Puce taille={74} ton="noir"><SlidersHorizontal size={38} strokeWidth={2.3} /></Puce><div style={{ flex: 1, fontSize: 44, ...TITRE }}>Réglages obligatoires</div><Etat ton="gris" taille={28}>Page 2 sur 48</Etat></div>
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "30px 30px" }}>{REGLAGES.map((r) => <Choix key={r} nom={r} />)}</div>
  </div><div style={{ position: "absolute", right: 20, top: 26, bottom: 26, width: 12, borderRadius: 9, background: "#f0f0f2" }}><div style={{ width: 12, height: 74, borderRadius: 9, background: "#b9b8be", marginTop: 22 }} /></div></Verre></Centre><Curseur taille={58} cles={[{ f: 0, x: 1236, y: 594 }]} /></>);

/** 3. Sans texte : les réglages se replient les uns derrière les autres, il ne reste qu'un champ. */
const Trois = () => (<><Colline />
  {REGLAGES.slice(0, 5).map((r, i) => { const n = 5 - i, w = 1120 - n * 58; return <Centre key={r} y={520 - n * 88 + n * n * 3.6}><div style={{ ...base, width: w, height: 190, borderRadius: 34, background: melange("#ffffff", "#7fa6b6", (n - 1) * 0.2), boxShadow: "0 -2px 0 rgba(255,255,255,.35), 0 24px 50px -18px rgba(12,34,44,.34), 0 0 0 1px rgba(30,40,60,.06)", filter: n > 3 ? `blur(${(n - 3) * 1.6}px)` : undefined, boxSizing: "border-box", padding: `${21 - n * 0.8}px 44px`, display: "flex", justifyContent: "space-between", fontSize: 35 - n * 1.6, fontWeight: 500, color: melange("#66656c", "#5f8090", (n - 1) * 0.22) }}><span>{r}</span><ChevronDown size={30} style={{ opacity: 0.6 }} /></div></Centre>; })}
  <Centre y={520}><Verre w={1160} bord={20} r={34}><div style={{ height: 190, display: "flex", alignItems: "center", padding: "0 52px" }}><Trait h={76} /></div></Verre></Centre></>);

/** Le champ : la même carte pour la question, pour Julien et pour Sarah. */
const Question: React.FC<{ w?: number; qui?: Qui; heure?: string; children?: React.ReactNode; taille?: number }> = ({ w = 1160, qui, heure, children, taille = 60 }) => {
  const a = useCharte().accent;
  return (<Verre w={w} bord={20} r={34}><div style={{ padding: "40px 46px 40px" }}>
    <div style={{ display: "flex", alignItems: "center", gap: 24 }}><Tuile taille={74} eclat={0.25} /><span style={{ fontSize: qui ? 42 : 60, ...TITRE, color: qui ? C.gris2 : C.encre }}>Que faites-vous ?</span>{qui ? <span style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 16, fontSize: 32, fontWeight: 600, letterSpacing: "-0.02em" }}><Initiales nom={qui.nom} taille={58} k={qui.k} rond />{qui.prenom}<span style={{ color: C.gris, fontWeight: 500 }}>{heure}</span></span> : null}</div>
    <div style={{ marginTop: 32, minHeight: 148, borderRadius: 24, boxSizing: "border-box", background: "#fff", boxShadow: `inset 0 0 0 3px ${a}, 0 0 0 8px ${alpha(a, 0.1)}`, display: "flex", alignItems: "center", gap: 28, padding: children ? "34px 30px 34px 38px" : "0 30px 0 38px" }}>
      <div style={{ flex: 1, fontSize: taille, lineHeight: children ? 1.2 : 1, display: children ? undefined : "flex", fontWeight: 600, letterSpacing: "-0.03em" }}>{children}<span style={{ display: children ? "inline-block" : "flex", verticalAlign: "-0.16em", marginLeft: children ? 8 : 0 }}><Trait h={taille * 1.08} /></span></div>
      <Puce taille={92} rond ton={children ? "rouge" : undefined} couleurs={children ? undefined : ["#dedee2", "#d2d2d7"]} style={{ alignSelf: children ? "flex-end" : undefined, boxShadow: children ? undefined : "none" }}><ArrowUp size={48} strokeWidth={2.6} /></Puce>
    </div>
  </div></Verre>);
};
const Accent: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: useCharte().accent }}>{children}</span>;

/** 4. */
const Quatre = () => (<><Colline /><Titre y={214} m={[{ el: <Omega h={120} />, poids: 4 }, "commence par une question."]} /><Centre y={452}><Question /></Centre></>);
/** 5. La phrase, c'est la réponse : elle est dans le champ, en grand. */
const Cinq = () => (<><Colline /><Centre y={316}><Question w={1420} qui={JULIEN} heure="9 h 10" taille={78}>Nous vendons du matériel électrique, depuis <Accent>deux dépôts.</Accent></Question></Centre><Curseur taille={62} cles={[{ f: 0, x: 1534, y: 686 }]} /></>);

/** Le logiciel : un menu à gauche, ce que le menu ouvre à droite. */
type Ligne = { nom: string; ton: Ton; icone: React.ReactNode; retrait?: boolean };
const Logiciel: React.FC<{ qui: Qui; lignes: Ligne[]; actif: number; pret?: boolean; neuf?: number; children: React.ReactNode }> = ({ qui, lignes, actif, pret, neuf, children }) => {
  const a = useCharte().accent;
  return (<Verre w={1200} h={640} bord={20} r={34}>
    <div style={{ height: 112, display: "flex", alignItems: "center", gap: 20, padding: "0 40px", borderBottom: "1.5px solid #ededf0" }}><Initiales nom={qui.nom} taille={62} k={qui.k} rond /><span style={{ flex: 1, fontSize: 40, ...TITRE }}>Le logiciel de {qui.prenom}</span>{pret ? <Etat taille={27}>Prêt</Etat> : <Etat ton="rouge" taille={27}>Se construit</Etat>}</div>
    <div style={{ display: "flex", height: 488 }}>
      <div style={{ width: 430, background: "#f8f8f9", borderRight: "1.5px solid #ededf0", padding: "30px 24px", boxSizing: "border-box" }}>{lignes.map((l, i) => <div key={l.nom} style={{ height: 104, marginBottom: 12, marginLeft: l.retrait ? 40 : 0, borderRadius: 24, display: "flex", alignItems: "center", gap: 20, padding: "0 20px", background: i === actif || i === neuf ? "#fff" : undefined, boxShadow: i === neuf ? `0 0 0 2.5px ${a}, 0 0 0 9px ${alpha(a, 0.1)}, 0 18px 34px -14px rgba(40,34,40,.3)` : i === actif ? "0 0 0 1.5px rgba(40,42,66,.07), 0 10px 22px -12px rgba(40,42,66,.24)" : undefined }}><Puce taille={62} ton={l.ton}>{l.icone}</Puce><span style={{ fontSize: 37, ...TITRE, fontWeight: 500 }}>{l.nom}</span></div>)}</div>
      <div style={{ flex: 1, padding: "38px 44px", boxSizing: "border-box" }}>{children}</div>
    </div>
  </Verre>);
};
const g = { size: 34, strokeWidth: 2.3 };
const NEGOCE: Ligne[] = [{ nom: "Stock", ton: "ambre", icone: <Package {...g} /> }, { nom: "Dépôt nord", ton: "bleu", icone: <Warehouse {...g} />, retrait: true }, { nom: "Dépôt sud", ton: "vert", icone: <Warehouse {...g} />, retrait: true }];
const CABINET: Ligne[] = [{ nom: "Projets", ton: "violet", icone: <DraftingCompass {...g} /> }, { nom: "Phases", ton: "bleu", icone: <ListChecks {...g} /> }, { nom: "Honoraires", ton: "vert", icone: <ReceiptEuro {...g} /> }];
const Depot: React.FC<{ n: number; nom: string; couleurs: readonly [string, string] }> = ({ n, nom, couleurs }) => <div style={{ flex: n }}><div style={{ height: 34, borderRadius: 12, background: `linear-gradient(180deg,${couleurs[0]},${couleurs[1]})` }} /><div style={{ fontSize: 54, ...TITRE, marginTop: 18 }}>{n}</div><div style={{ fontSize: 28, color: C.gris2, marginTop: 4 }}>{nom}</div></div>;
const Julien_: React.FC<{ pret?: boolean }> = ({ pret }) => (<Logiciel qui={JULIEN} lignes={NEGOCE} actif={0} pret={pret} neuf={pret ? undefined : 2}>
  <div style={{ display: "flex", alignItems: "center", gap: 20 }}><Puce taille={66} ton="ambre"><Zap size={36} strokeWidth={2.3} /></Puce><div style={{ fontSize: 40, ...TITRE }}>Disjoncteur 16 A</div></div>
  <div style={{ display: "flex", alignItems: "baseline", gap: 18, margin: "34px 0 34px" }}><span style={{ fontSize: 132, fontWeight: 600, letterSpacing: "-0.05em", lineHeight: 0.9 }}>12</span><span style={{ fontSize: 34, color: C.gris2 }}>en stock</span></div>
  <div style={{ display: "flex", gap: 12 }}><Depot n={8} nom="au nord" couleurs={["#4a8cf0", "#2563d6"]} /><Depot n={4} nom="au sud" couleurs={["#35a877", "#187650"]} /></div>
</Logiciel>);
/** Le plan : murs pleins, fenêtres au trait fin, deux portes. */
const Dessin = () => <svg width="248" height="164" viewBox="0 0 248 164" fill="none">
  <path d="M28 8H4M4 4v156M4 156h22M80 156h164M244 160V4M244 8H196M128 8H88M100 8v48M100 92v64M100 96h36M172 96h72" stroke="#2b2d3b" strokeWidth="8" />
  <path d="M28 5.5h60M28 10.5h60M128 5.5h68M128 10.5h68M26 153.5h54M26 158.5h54" stroke="#a3a5b3" strokeWidth="2.5" />
  <path d="M100 56h-34a36 36 0 0 0 34 36M136 96v-36a36 36 0 0 1 36 36" stroke="#a3a5b3" strokeWidth="2.5" /></svg>;
const Sarah_: React.FC<{ pret?: boolean }> = ({ pret }) => (<Logiciel qui={SARAH} lignes={CABINET} actif={0} pret={pret} neuf={pret ? undefined : 2}>
  <div style={{ display: "flex", justifyContent: "space-between" }}><div><div style={{ fontSize: 46, ...TITRE }}>Maison Lemoine</div><div style={{ marginTop: 20 }}><Etat ton="bleu" taille={28}>Permis déposé</Etat></div></div><Dessin /></div>
  <div style={{ display: "flex", gap: 10, margin: "36px 0 40px" }}>{(["Esquisse", "Avant-projet", "Permis", "Chantier"] as const).map((n, i) => <div key={n} style={{ width: 153 }}><div style={{ height: 20, borderRadius: 10, background: "#ececef" }}>{i < 3 ? <Niveau w={i < 2 ? 153 : 98} h={20} v={1} de={-60} couleurs={["#4a8cf0", "#2563d6"]} /> : null}</div><div style={{ fontSize: 26, marginTop: 13, letterSpacing: "-0.02em", fontWeight: i === 2 ? 600 : 400, color: i === 2 ? C.encre : C.gris }}>{n}</div></div>)}</div>
  <div style={{ display: "flex", alignItems: "baseline", gap: 18 }}><span style={{ fontSize: 92, fontWeight: 600, letterSpacing: "-0.045em", lineHeight: 0.9 }}>6 800 €</span><span style={{ fontSize: 32, color: C.gris2 }}>d’honoraires</span></div>
</Logiciel>);

/** 6. */
const Six = () => (<><Colline /><Parle texte="« Deux dépôts. Donc deux stocks. »" /><Centre y={262}><Julien_ /></Centre></>);
/** 7. Une autre personne, un autre lieu, une autre lumière. */
const Sept = () => (<><Mer /><Titre y={186} m={["Ailleurs, le même jour."]} /><Centre y={400}><Question qui={SARAH} heure="18 h 40" taille={66}>Nous sommes un cabinet <Accent>d’architectes.</Accent></Question></Centre></>);
/** 8. */
const Huit = () => (<><Mer /><Parle texte="« Des phases, des honoraires. Pas de stock. »"/><Centre y={262}><Sarah_ /></Centre></>);
/** 9. Les deux logiciels côte à côte. */
const Neuf = () => (<><Colline dx={-40} />
  <Titre y={70} taille={92} interligne={1.26} m={[{ el: <span style={{ display: "inline-flex", marginRight: 6 }}><Mot h={112}>Votre façon de travailler</Mot></span>, poids: 9 }, "n’a pas bougé.\nVotre logiciel, si."]} />
  {[<Julien_ key="j" pret />, <Sarah_ key="s" pret />].map((x, i) => <div key={i} style={{ position: "absolute", left: i ? 984 : 72, top: 412, width: 1200, transform: "scale(.72)", transformOrigin: "0 0" }}>{x}</div>)}</>);
/** 10. La signature de la série. */
const Dix = () => { const a = useCharte(); return (<><Papier />
  <Centre y={268}><div style={{ display: "flex", alignItems: "center", gap: 44, fontFamily: a.titre, fontWeight: 600, fontSize: 208, letterSpacing: "-0.055em", lineHeight: 1 }}><Tuile taille={196} />Omega</div></Centre>
  <Titre clair={false} y={518} taille={72} m={["Le logiciel qui travaille pour vous."]} />
  <Centre y={676}><Pilule h={112} halo={0.7} style={{ fontSize: 46, gap: 24, padding: "0 46px 0 26px" }}><Tuile taille={66} eclat={0.2} />Réserver un appel<span style={{ width: 2, height: 44, background: "#dedde1" }} /><span style={{ color: a.accent }}>Offert</span></Pilule></Centre>
  <Centre y={826}><span style={{ fontFamily: a.titre, fontSize: 32, color: C.gris, letterSpacing: "-0.02em" }}>omegaai.fr</span></Centre>
  <Curseur type="main" taille={58} cles={[{ f: 0, x: 1310, y: 756 }]} /></>); };

const P = [Un, Deux, Trois, Quatre, Cinq, Six, Sept, Huit, Neuf, Dix];
export const DUREE_CADRES5 = T * P.length;
export const Cadres5: React.FC = () => <AbsoluteFill><AvecCharte charte="ref1">{P.map((X, i) => <Plan key={i} de={i * T} duree={T}><X /></Plan>)}</AvecCharte></AbsoluteFill>;
